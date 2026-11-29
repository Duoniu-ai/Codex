# IPCECE DNSBL V43 最终验收报告

日期：2026-11-29

验收方式：只读证据核对

最终状态：**BLOCKED**

> 本报告仅记录当前源码、历史测试、差异审查及候选产物之间的证据关系。
>
> 本报告不构成业务代码提交、生产部署或生产发布授权。

## 1. 候选目录与验收对象

候选根目录：

```text
/home/ubuntu/ipcece-dnsbl-review/ipcece-dnsbl-v43-20261129
```

本轮验收对象：

- 当前候选源码 `_worker.js`
- 当前定向测试 `tests/dnsbl-candidate.test.mjs`
- 当前缓存基础设施 `lib/ip-cache.js`
- 候选目录内已有 bundle 与 source map
- V43 原始基线 bundle 与 source map
- `DIFF-REVIEW-20261129` 下的历史差异审查材料
- RR type 定向修复的 RED/GREEN、21/21 测试及独立复审结论

候选目录本身不是 Git 工作区。本报告作为独立 Markdown 文档进入文档仓库；未把候选目录中的业务代码、测试代码或构建产物提交到文档仓库。

## 2. 当前源码哈希核对

本轮重新计算的实际值如下：

| 文件 | 预期 SHA-256 | 实际 SHA-256 | 结果 |
| --- | --- | --- | --- |
| `_worker.js` | `988c751041b92ee5ab48832ad0563507375d312029b28a6a02ce5a340875c652` | `988c751041b92ee5ab48832ad0563507375d312029b28a6a02ce5a340875c652` | PASS |
| `tests/dnsbl-candidate.test.mjs` | `3a1c19d77efd5a3e0463b9e7fff2ff4044205469a4b992ddbc2301dae0a1602d` | `3a1c19d77efd5a3e0463b9e7fff2ff4044205469a4b992ddbc2301dae0a1602d` | PASS |

为使源码和缓存修复可追溯，另核对了当前 `lib/ip-cache.js`：

| 文件 | 实际 SHA-256 |
| --- | --- |
| `lib/ip-cache.js` | `28b73d797f9ea05ddd679bb909e10aacbfd06d498a3cd6d7d651580440af7ae1` |

当前源码状态确认：

- `_worker.js` 第 388 行包含 `answer?.type !== 1` 校验。
- 非法 Answer RR type 会进入既有 `unknown` 分支，不会进入 `listed`。
- `lib/ip-cache.js` 第 225 行包含 `cacheable && valueTtlSeconds > 0`。
- TTL 为 0 时不写缓存，仍返回上游值。

因此，当前源码层面同时包含 RR type 修复和零 TTL 修复。

## 3. Bundle、source map 与最终源码一致性

### 3.1 当前目录中的产物

| 产物 | SHA-256 | 大小 | 修改时间（Asia/Singapore） |
| --- | --- | ---: | --- |
| `.wrangler-dry-run/_worker.js` | `c08a08e1d916a0eecc5ebbe1d59fa7b412e1dfc2518edd971caa08936655e740` | 157204 bytes | 2026-11-29 16:53:29 |
| `.wrangler-dry-run/_worker.js.map` | `6ebfc82de8e7b16021b840b377b93aed7a60413c816f7fc0c51992cf7e02faed` | 340433 bytes | 2026-11-29 16:53:29 |

`.wrangler-dry-run/README.md` 记录该 pair 由 Wrangler 于
`2026-11-29T08:53:29.848Z` 生成为
`ipcece-dnsbl-review-candidate`。bundle 末尾存在：

```text
//# sourceMappingURL=_worker.js.map
```

source map 为 version 3，包含 12 个 source、完整 `sourcesContent` 和非空映射。该 map 内嵌的当前关键源码实际为：

| source map 中的源码 | 内嵌内容 SHA-256 | 与当前文件是否相同 |
| --- | --- | --- |
| `../_worker.js` | `d95e0e503bbe84377a8f046bc8f967fb49ed2b6576df17ca894c56bd3c6f887f` | 否 |
| `../lib/ip-cache.js` | `6e5ffe207521817d0cba162c09a69bc61aa077c8c9e37bb6523f4ff3ca1d6718` | 否 |

进一步做产物内容检查：

- dry-run bundle 仍是 `if (cacheable) {`，不包含零 TTL 的
  `valueTtlSeconds > 0` 条件。
- dry-run bundle 不包含 `answer?.type !== 1`。
- dry-run bundle 不包含“DoH 应答不包含有效 DNSBL A 记录”。
- dry-run source map 的内嵌 `_worker.js` 和 `lib/ip-cache.js` 均对应修复前版本。

### 3.2 一致性判定

```text
CURRENT_SOURCE -> CURRENT_BUNDLE: UNVERIFIED
CURRENT_SOURCE -> CURRENT_SOURCE_MAP: UNVERIFIED
CURRENT_BUNDLE -> CURRENT_SOURCE_MAP: HISTORICAL PRE-FIX PAIR
```

原因不是文件名不同，而是现有 map 的可读元数据直接给出了修复前源码哈希：

- map 的 `_worker.js` 内容为 `d95e0e50…f887f`，当前为
  `988c7510…c652`。
- map 的 `lib/ip-cache.js` 内容为 `6e5ffe20…1d6718`，当前为
  `28b73d79…7ae1`。
- bundle 中零 TTL 修复和 RR type 修复均不存在。

因此，现有 dry-run bundle/source map 能够说明它们在较早时间由修复前源码生成，但不能证明它们对应当前最终源码。候选目录内没有修复后的 bundle/source map，也没有构建记录把当前两个源码哈希与某个 bundle/map 哈希绑定。

### 3.3 V43 原始基线

V43 原始 bundle/map 仍可核验：

| 产物 | SHA-256 |
| --- | --- |
| `baseline/_worker.bundle.js` | `8abe9da61dbbb8029fc47ebc4944dc905c3381b369c3998315a320fc63665194` |
| `baseline/_worker.js.map` | `b99569fa08dff0493580446ca0c2d8953f0e6bfc802c1747a2e755e75f9517ee` |

V43 source map 的内嵌关键源码为：

| source map 中的源码 | 内嵌内容 SHA-256 |
| --- | --- |
| `_worker.js` | `3fa99f679a593f8457f04c5b65b1dea55692e8c9049e01477a9ba80e61a65807` |
| `lib/ip-cache.js` | `06e6420471f9d2f4e0df3b4c1fe97a87ef196c6db46df80f297110051aa99258` |

这与历史来源追溯资料一致，可用于证明 V43 原始基线，不可替代当前修复后候选 bundle。

## 4. 已有测试证据

本轮没有重新执行测试，也没有重新构建。以下均为已有执行记录，不能表述为本次重新测试。

### 4.1 RR type 定向测试

来源：

- `Duoniu-ai/Codex` commit
  `e89668dd5ed1e9f9d545e0e40a90fc8e840e6745`
- `IPCECE_DNSBL_V43_ANSWER_RR_TYPE_FIX_REVIEW_2026-11-29.md`
- 原始执行记录：
  `/home/ubuntu/.codex/sessions/2026/11/29/rollout-2026-11-29T19-33-20-01a22714-bcce-77a2-80fc-7be82418bd10.jsonl`

RED/GREEN 使用的已有命令：

```bash
node --test --test-name-pattern='a valid A record remains listed|a non-A record carrying 127.0.0.2 is unknown|an Answer missing type is unknown|invalid Answer RR types are not cached as valid DNSBL results' tests/dnsbl-candidate.test.mjs
```

RED 阶段：

```text
✔ a valid A record remains listed
✖ a non-A record carrying 127.0.0.2 is unknown
✖ an Answer missing type is unknown
✖ invalid Answer RR types are not cached as valid DNSBL results
tests 4
pass 1
fail 3
```

该结果证明测试能够捕获修复前缺陷：三个失败用例实际返回 `listed`，期望为 `unknown`。

GREEN 定向测试：

```text
tests 4
pass 4
fail 0
```

完整 DNSBL 定向测试：

```text
node --test tests/dnsbl-candidate.test.mjs
tests 21
pass 21
fail 0
```

`node --check _worker.js` 的已有执行记录为退出码 `0`，无输出。

### 4.2 非法 Answer RR type 与缓存

当前测试文件中已有的定向断言覆盖：

- 非 A 记录和缺失 `type` 均返回 `unknown`。
- 首次 `/blacklist` 响应为 `MISS`。
- `X-IP-Cache-TTL` 为 `0`。
- 缓存写入次数为 `0`。
- 第二次请求仍为 `MISS`。
- 第二次请求继续查询上游。

对应的测试名称为：

```text
invalid Answer RR types are not cached as valid DNSBL results
```

因此，已有执行记录支持“非法 Answer RR type 不得形成有效缓存，TTL 为 0，后续请求重新查询上游”的结论。

### 4.3 零 TTL 历史测试

`DIFF-REVIEW-20261129/DIFF-REPORT.md` 与
`SOURCE-TRACE.md` 记录了零 TTL 修复：

```diff
-    if (cacheable) {
+    if (cacheable && valueTtlSeconds > 0) {
```

其已有直接测试记录为 17/17 通过；此后的完整 DNSBL 定向测试记录为 21/21 通过。按照本轮边界，没有重新执行这两组历史测试。

## 5. 历史审查资料衔接

### 5.1 资料哈希

| 文件 | SHA-256 |
| --- | --- |
| `SOURCE-TRACE.md` | `df04332552b9564199d930234b600a25be5e452cc7af6b2a845fd0f11de643f7` |
| `FILE-MANIFEST.sha256` | `fb5ea7b7301c7c7dd92df2f289bdc88aa35fea019cac9c55893ab501ccf331a8` |
| `FULL-DIFF.patch` | `af0e25a87f2c71537fdefd65b81f3963cc9cfd955f8461e9cb345772cac1cf3c` |
| `DIFF-REPORT.md` | `48599d9f533de91ba023e78f9f334faa7294ea1d434eac7e299958830ce37b41` |

历史差异审查发布在：

```text
https://github.com/Duoniu-ai/IPcece.com/commit/3f47483e69210f3274a8d69cb954b2b023b4a261
```

该审查的完整性范围是：

```text
COMPLETE FOR THE 15-FILE V43 RUNTIME/CONFIG SCOPE
NOT A COMPLETE V43 SITE-WIDE SOURCE ARCHIVE
```

不得把该结论扩大为“全站源码完整”或完整站点历史快照。

### 5.2 差异审查的覆盖边界

此前差异审查材料形成于 RR type 修复之前：

- `FILE-MANIFEST.sha256` 记录的 `_worker.js` 为
  `d95e0e503bbe84377a8f046bc8f967fb49ed2b6576df17ca894c56bd3c6f887f`。
- 同一清单记录的测试为
  `0ac2c022a74d283938ca2b9ec11cdc6687ef455763a298f1d007100c735ae367`。
- 当前值分别为 `988c7510…c652` 和 `3a1c19d7…602d`。

本轮执行 `sha256sum -c FILE-MANIFEST.sha256` 的实际结果为：

```text
OK=44 FAILED=2
```

仅以下两项失败：

```text
_worker.js
tests/dnsbl-candidate.test.mjs
```

这与 RR type 修复只改变该两个文件的历史记录相符，也直接证明旧清单没有覆盖本次修复后的最终源码。

`FULL-DIFF.patch` 仍只覆盖历史 7 个变更/新增路径：

```text
_worker.js
docs/PLAN.md
docs/REQUIREMENTS.md
lib/ip-cache.js
scripts/restore-v43-baseline.mjs
tests/dnsbl-candidate.test.mjs
tests/verify-baseline.test.mjs
```

在该 patch 中定向检索 `type !== 1`、`non-a-answer`、
`missing-answer-type`、`invalid Answer RR types` 和
`有效 DNSBL A 记录` 均无结果。因此，此前差异审查没有覆盖 RR type 修复。

### 5.3 独立审查结论

RR type 定向修复的独立复审结论为 **PASS**。该结论由项目负责人作为本轮验收输入明确提供，并与此前修复记录中的 RED/GREEN、21/21 和语法检查结果一致。

需要注意：文档仓库中可访问的修复记录
`IPCECE_DNSBL_V43_ANSWER_RR_TYPE_FIX_REVIEW_2026-11-29.md` 本身以“等待独立复审”结束；其 Git commit 文件清单只有该 Markdown，不包含独立复审签署文件。因此，“独立复审 PASS”在当前任务上下文中可作为项目负责人确认的结论引用，但本轮未找到另一个可独立机读验证的 PASS 签字或验收对象。

该证据缺口不推翻 PASS 结论，但应在项目负责人独立复审时保留。

## 6. 未验证项、证据缺口与发布阻断

### 6.1 UNVERIFIED

- **当前最终源码到当前 bundle 的对应关系：UNVERIFIED。**
- **当前最终源码到当前 source map 的对应关系：UNVERIFIED。**
- **当前修复后候选 bundle 是否与源码逐字节等价：UNVERIFIED。**

缺失的具体证据：

- 修复后的候选 bundle。
- 修复后的候选 source map。
- 构建清单，记录两个源码输入 SHA-256、构建工具版本、配置、
  bundle SHA-256 和 map SHA-256。
- 构建日志或可复现命令及其输出哈希。

现有 `.wrangler-dry-run/**` 已被内容检查证明是修复前 pair，不能改为“当前产物”使用。

### 6.2 其他证据限制

- 本次没有重新执行 21/21、RED/GREEN 或 `node --check`，结论来自已有记录。
- 独立复审 PASS 的原始签署或独立报告未在候选目录中发现。
- V43 历史完整性只覆盖 source map 所含运行时载荷及已记录配置，不是全站源码快照。
- 测试使用本地 mock DoH/Cache，不等于生产环境验收。
- 本轮没有构建、部署、发布、生产请求或生产 Cache 操作。

### 6.3 发布阻断项

以下为明确的发布阻断项：

1. 当前候选没有包含 RR type 修复和零 TTL 修复的最终 bundle。
2. 当前候选没有与该最终 bundle 对应的 source map。
3. 当前没有构建记录把最终源码哈希与 bundle/map 哈希链接起来。

因此，当前源码可以继续供项目负责人复审，但当前目录不能作为已证明一致的发布产物使用。

## 7. 最终状态

```text
BLOCKED
```

判定说明：

- 当前两个源码哈希与预期一致。
- 当前源码内容包含 RR type 修复和零 TTL 修复。
- RR type RED/GREEN、21/21 和 `node --check` 的已有测试证据支持修复结论。
- 此前差异审查未覆盖 RR type 修复，本次已明确隔离其覆盖范围。
- 候选目录中的现有 bundle/source map 明确对应修复前源码，不能证明当前最终产物一致性。
- 修复后 bundle/source map 的缺失是发布级证据缺口，故不能给出 `ACCEPTED` 或
  `ACCEPTED_WITH_LIMITATIONS`。

本报告不构成业务代码提交、生产部署或生产发布授权。
