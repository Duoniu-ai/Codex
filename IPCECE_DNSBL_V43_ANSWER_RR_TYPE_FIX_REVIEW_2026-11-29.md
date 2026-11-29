# IPCECE DNSBL V43 Answer RR Type 定向修复与审查记录

日期：2026-11-29

## 1. 结论

DNSBL DoH `Answer` 的 RR 类型校验缺陷已在本地候选工作区完成最小修复。

当前状态：

**READY FOR INDEPENDENT REVIEW**

本次仅修改业务判断代码和定向测试，未部署、未访问生产环境、未重新构建整个项目，
也未提交或推送业务代码。零 TTL 修复和历史基线未重新审计。

候选目录：

`/home/ubuntu/ipcece-dnsbl-review/ipcece-dnsbl-v43-20261129`

## 2. 缺陷与根因

修复前，`checkDnsbl()` 只校验 `Answer[].data` 是否为合法 IPv4：

```js
const codes = data.Answer.map((answer) => answer?.data);
if (codes.some((code) => typeof code !== 'string' || !isValidIPv4(code))) {
    // unknown
}
```

因此 `{ type: 16, data: '127.0.0.2' }` 或 `{ data: '127.0.0.2' }` 也会
进入 DNSBL 返回码判断，并被错误归类为 `listed`。

修复后，来源内的任一 Answer 必须同时满足：

- `answer.type === 1`
- `answer.data` 是字符串且为合法 IPv4

否则整个来源进入既有 `unknown` 分支，不得误判为 `listed` 或 `clean`。

## 3. 行为与缓存边界

保持不变的现有语义：

- 三态仍为 `clean | listed | unknown`。
- `listed` 字段仍为 `false | true | null`。
- 任一 listed 来源使聚合 verdict 为 `listed`。
- 无 listed 且存在 unknown 时聚合 verdict 为 `unknown`。
- 六源全部已知且无 listed 时聚合 verdict 为 `clean`。
- `/blacklist` 仅缓存六源完整结果。
- `/v2/ip` 的完整、部分已知、零已知缓存 TTL 策略未修改。
- 其他 DNSBL 来源行为、缓存键和 schema 参数未修改。

对于本次异常 Answer，`/blacklist` 的定向测试确认结果保持 `unknown`，
`X-IP-Cache-TTL` 为 `0`，缓存写入次数为 `0`，第二次请求仍为 cache miss
并重新查询上游，不会把异常结果缓存为有效的 complete DNSBL 结果。

## 4. 完整代码 diff

### 4.1 `_worker.js`

```diff
--- a/_worker.js
+++ b/_worker.js
@@ -384,7 +384,10 @@ async function checkDnsbl(ip, providerKey = 'cloudflare') {
             }

             const codes = data.Answer.map((answer) => answer?.data);
-            if (codes.some((code) => typeof code !== 'string' || !isValidIPv4(code))) {
+            if (
+                data.Answer.some((answer) => answer?.type !== 1)
+                || codes.some((code) => typeof code !== 'string' || !isValidIPv4(code))
+            ) {
                 return {
                     id: z.id,
                     name: z.name,
@@ -392,7 +395,7 @@ async function checkDnsbl(ip, providerKey = 'cloudflare') {
                     listed: null,
                     code: '',
                     label: '查询异常',
-                    reason: 'DoH 应答不包含有效 DNSBL 返回码',
+                    reason: 'DoH 应答不包含有效 DNSBL A 记录',
                 };
             }
```

### 4.2 `tests/dnsbl-candidate.test.mjs`

```diff
--- a/tests/dnsbl-candidate.test.mjs
+++ b/tests/dnsbl-candidate.test.mjs
@@ -96,6 +96,18 @@ function dnsblResponse(state) {
   if (state === 'malformed-answer') {
     return jsonResponse({ Status: 0, Answer: [{ type: 1, data: '127.0.0' }] });
   }
+  if (state === 'non-a-answer') {
+    return jsonResponse({
+      Status: 0,
+      Answer: [{ type: 16, data: '127.0.0.2' }],
+    });
+  }
+  if (state === 'missing-answer-type') {
+    return jsonResponse({
+      Status: 0,
+      Answer: [{ data: '127.0.0.2' }],
+    });
+  }
   if (state === 'non-array-answer') {
     return jsonResponse({ Status: 0, Answer: '127.0.0.2' });
   }
@@ -328,6 +340,78 @@ test('malformed DNSBL answers are unknown', async () => {
     },
   );
 });
+
+test('a valid A record remains listed', async () => {
+  await withDnsblFetch(
+    ['clean', 'listed', 'clean', 'clean', 'clean', 'clean'],
+    async () => {
+      const body = await (await requestBlacklist(createRecordingStore())).json();
+
+      assert.equal(body.sources[1].status, 'listed');
+      assert.equal(body.sources[1].listed, true);
+      assert.equal(body.sources[1].code, '127.0.0.2');
+      assert.equal(body.listed, 1);
+      assert.equal(body.verdict, 'listed');
+    },
+  );
+});
+
+test('a non-A record carrying 127.0.0.2 is unknown', async () => {
+  await withDnsblFetch(
+    ['clean', 'non-a-answer', 'clean', 'clean', 'clean', 'clean'],
+    async () => {
+      const body = await (await requestBlacklist(createRecordingStore())).json();
+
+      assert.equal(body.sources[1].status, 'unknown');
+      assert.equal(body.sources[1].listed, null);
+      assert.equal(body.listed, 0);
+      assert.equal(body.unknown, 1);
+      assert.equal(body.verdict, 'unknown');
+    },
+  );
+});
+
+test('an Answer missing type is unknown', async () => {
+  await withDnsblFetch(
+    ['clean', 'missing-answer-type', 'clean', 'clean', 'clean', 'clean'],
+    async () => {
+      const body = await (await requestBlacklist(createRecordingStore())).json();
+
+      assert.equal(body.sources[1].status, 'unknown');
+      assert.equal(body.sources[1].listed, null);
+      assert.equal(body.listed, 0);
+      assert.equal(body.unknown, 1);
+      assert.equal(body.verdict, 'unknown');
+    },
+  );
+});
+
+test('invalid Answer RR types are not cached as valid DNSBL results', async () => {
+  await withDnsblFetch(
+    ['clean', 'non-a-answer', 'missing-answer-type', 'clean', 'clean', 'clean'],
+    async (calls) => {
+      const store = createRecordingStore();
+      const first = await requestBlacklist(store);
+      const firstBody = await first.json();
+      const firstCalls = calls.dnsbl;
+      const second = await requestBlacklist(store);
+      const secondBody = await second.json();
+
+      assert.equal(firstBody.sources[1].status, 'unknown');
+      assert.equal(firstBody.sources[2].status, 'unknown');
+      assert.equal(firstBody.checked, 4);
+      assert.equal(firstBody.unknown, 2);
+      assert.equal(firstBody.verdict, 'unknown');
+      assert.equal(first.headers.get('X-IP-Cache'), 'MISS');
+      assert.equal(Number(first.headers.get('X-IP-Cache-TTL')), 0);
+      assert.equal(store.writes.length, 0);
+
+      assert.equal(second.headers.get('X-IP-Cache'), 'MISS');
+      assert.deepEqual(secondBody.sources, firstBody.sources);
+      assert.ok(calls.dnsbl > firstCalls);
+    },
+  );
+});

 test('complete IPv4 fusion DNSBL results are cached for 86400 seconds', async () => {
   await withDnsblFetch(Array(6).fill('clean'), async () => {
```

## 5. TDD RED

命令：

```bash
node --test --test-name-pattern='a valid A record remains listed|a non-A record carrying 127.0.0.2 is unknown|an Answer missing type is unknown|invalid Answer RR types are not cached as valid DNSBL results' tests/dnsbl-candidate.test.mjs
```

实际结果摘要：

```text
✔ a valid A record remains listed
✖ a non-A record carrying 127.0.0.2 is unknown
✖ an Answer missing type is unknown
✖ invalid Answer RR types are not cached as valid DNSBL results
ℹ tests 4
ℹ pass 1
ℹ fail 3
```

失败原因符合预期：非 A 和缺少 `type` 的三条用例实际值均为 `listed`，
期望值为 `unknown`。修复前已证明测试能捕获该缺陷。

## 6. TDD GREEN

定向测试命令与实际输出：

```bash
node --test --test-name-pattern='a valid A record remains listed|a non-A record carrying 127.0.0.2 is unknown|an Answer missing type is unknown|invalid Answer RR types are not cached as valid DNSBL results' tests/dnsbl-candidate.test.mjs
```

```text
✔ a valid A record remains listed (19.956918ms)
✔ a non-A record carrying 127.0.0.2 is unknown (1.31423ms)
✔ an Answer missing type is unknown (1.581392ms)
✔ invalid Answer RR types are not cached as valid DNSBL results (1.531506ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 77.685722
```

相关 DNSBL 三态与缓存测试文件：

```bash
node --test tests/dnsbl-candidate.test.mjs
```

```text
✔ zero TTL skips the cache write and still returns the upstream value (1.205835ms)
✔ all six DNSBL sources clean yields a complete clean verdict (20.311401ms)
✔ one listed source dominates clean and unknown DNSBL sources (1.916783ms)
✔ partial unknown DNSBL sources yield unknown rather than clean (1.036272ms)
✔ all six unknown DNSBL sources stay unknown (2.0174ms)
✔ DoH HTTP failures are unknown (1.20892ms)
✔ DNS Status other than 0 or 3 is unknown (1.143424ms)
✔ restricted 127.255.255.x answers are unknown (1.185698ms)
✔ malformed DNSBL answers are unknown (1.266625ms)
✔ a valid A record remains listed (0.676587ms)
✔ a non-A record carrying 127.0.0.2 is unknown (0.565866ms)
✔ an Answer missing type is unknown (0.480331ms)
✔ invalid Answer RR types are not cached as valid DNSBL results (0.791197ms)
✔ complete IPv4 fusion DNSBL results are cached for 86400 seconds (1.486866ms)
✔ partial IPv4 fusion DNSBL results are cached for 3600 seconds (1.064078ms)
✔ zero-known IPv4 fusion DNSBL results are not cached (1.37298ms)
✔ /blacklist does not cache a partial DNSBL result (0.874115ms)
✔ fusion and blacklist cache keys contain the same DNSBL schema parameter (1.048181ms)
✔ non-DNSBL cache types retain their V43 key (0.472196ms)
✔ old untagged V43 and new DNSBL schema keys are isolated (0.571121ms)
✔ V43 rollback still reads its original untagged v1 cache key (1.613918ms)
ℹ tests 21
ℹ suites 0
ℹ pass 21
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 104.218978
```

语法检查：

```bash
node --check _worker.js
```

实际结果：退出码 `0`，无输出。

## 7. 修改文件与 SHA-256

| 文件 | 修改前 SHA-256 | 修改后 SHA-256 |
| --- | --- | --- |
| `_worker.js` | `d95e0e503bbe84377a8f046bc8f967fb49ed2b6576df17ca894c56bd3c6f887f` | `988c751041b92ee5ab48832ad0563507375d312029b28a6a02ce5a340875c652` |
| `tests/dnsbl-candidate.test.mjs` | `0ac2c022a74d283938ca2b9ec11cdc6687ef455763a298f1d007100c735ae367` | `3a1c19d77efd5a3e0463b9e7fff2ff4044205469a4b992ddbc2301dae0a1602d` |

业务代码和测试文件仅以上两个文件发生变化。

## 8. 边界确认

- 未提交或推送业务代码。
- 未部署。
- 未访问生产环境或 Cloudflare API。
- 未重新构建整个项目。
- 未重新审计零 TTL 修复。
- 未重复历史基线审计。
- 仅运行 DNSBL 定向测试文件及 `_worker.js` 语法检查。

本记录只代表本地定向实现与测试结果，等待独立复审。
