# IPCECE DNSBL V43 正式生产部署报告

部署日期：2026-11-29（Asia/Singapore）

最终状态：**DEPLOYED / VERIFIED**

## 1. 部署对象

- 候选目录：`/home/ubuntu/ipcece-dnsbl-review/ipcece-dnsbl-v43-20261129`
- 生产配置：`wrangler.production.jsonc`
- Cloudflare 账户：`Anoom@qq.com's Account`
- 账户 ID：`e87991d0709787dd73796cb3636ba0d5`
- 目标 Worker：`ipcece-api`
- 环境：`production`
- 生产自定义域：`api.ipcece.com`

部署前源码哈希已重新计算并与授权值一致：

| 文件 | SHA-256 | 结果 |
| --- | --- | --- |
| `_worker.js` | `988c751041b92ee5ab48832ad0563507375d312029b28a6a02ce5a340875c652` | PASS |
| `lib/ip-cache.js` | `28b73d797f9ea05ddd679bb909e10aacbfd06d498a3cd6d7d651580440af7ae1` | PASS |

## 2. 发布前闸门

- `node --check _worker.js`：退出码 `0`。
- `node --test tests/dnsbl-candidate.test.mjs`：`21/21` 通过，`0` 失败。
- 使用生产配置对最终源码执行 fresh dry-run 构建：退出码 `0`。
- fresh bundle 与 source map 均包含最终源码哈希。
- `answer?.type !== 1` 可追溯到 `_worker.js:388`。
- `cacheable && valueTtlSeconds > 0` 可追溯到 `lib/ip-cache.js:225`。
- 生产配置未指向 review/candidate Worker，也没有 `.wrangler/deploy/config.json` 配置重定向。
- 部署使用 Wrangler `4.152.0`。

Fresh production dry-run 产物：

| 产物 | SHA-256 |
| --- | --- |
| `build/_worker.js` | `858d1453abbc56805c132d845855a5538a613794c0b0ad9857377d7d817ad127` |
| `build/_worker.js.map` | `d5ac46c7ce7c26e12df6836d577f577f8f755089629d4da6872aa91f70828a03` |

这些 dry-run 产物只作为发布前一致性证据；正式部署由 Wrangler 再次从最终 `_worker.js` 构建，没有使用旧 bundle 替代。

## 3. 实际生产部署

从候选目录执行的正式命令：

```bash
set -a
source /home/ubuntu/.config/ipcece/cloudflare-v40-admin.env
set +a

CLOUDFLARE_ACCOUNT_ID=e87991d0709787dd73796cb3636ba0d5 \
./node_modules/.bin/wrangler deploy \
  --config wrangler.production.jsonc \
  --tag ipcece-dnsbl-v43-20261129 \
  --message 'IPCECE DNSBL V43: final reviewed source to production' \
  --keep-vars \
  --strict
```

实际退出码：`0`

Cloudflare 返回摘要：

```text
Total Upload: 153.59 KiB / gzip: 35.70 KiB
Uploaded ipcece-api (12.73 sec)
Deployed ipcece-api triggers (4.57 sec)
  api.ipcece.com (custom domain)
Current Version ID: 1529282c-e9b0-4be0-bc29-b4b75673e7db
```

部署标识：

| 项目 | 值 |
| --- | --- |
| Worker Version ID | `1529282c-e9b0-4be0-bc29-b4b75673e7db` |
| Worker Version 序号 | `44` |
| Version Tag | `ipcece-dnsbl-v43-20261129` |
| Deployment ID | `e7a160dc-b868-47cf-9f9f-503058c6cad3` |
| Version 创建时间（UTC） | `2026-11-29T12:35:34.507901Z` |
| 部署激活时间（UTC） | `2026-11-29T12:35:39.026982Z` |
| 部署激活时间（Asia/Singapore） | `2026-11-29T20:35:39.026982+08:00` |
| 部署后流量 | 新版本 `100%`，且为唯一活动版本 |

部署后绑定与部署前一致，`--keep-vars` 保留了现有 dashboard/secret 变量。绑定集合：

```text
ADS_DB, ADS_MEDIA, AD_STATS_SALT, AD_STATS_SALT_VERSION,
DEFAULT_DOH_PROVIDER, ENVIRONMENT, PUBLIC_SITE_URL, REPORTS
```

没有任何 `IP_CACHE_VERSION` 绑定覆盖；源码中全局值仍为 `IP_CACHE_VERSION='v1'`。

## 4. 部署前后版本对照

部署前：

- 活动 Deployment：`077f2c95-79d6-43aa-8d48-2ca814061b8c`
- `56c1bf03-41fd-479f-9159-5739d00565e6`：`100%`
- `c53e8ff1-20a1-4655-9457-88a6754e1e9f`：`0%`（V40 历史回滚候选，不承载流量）

部署后：

- 活动 Deployment：`e7a160dc-b868-47cf-9f9f-503058c6cad3`
- `1529282c-e9b0-4be0-bc29-b4b75673e7db`：`100%`

## 5. 生产只读验证

### 5.1 Unknown 修复

请求：

```text
GET https://api.ipcece.com/blacklist?ip=1.1.1.1
HTTP 200
x-ip-cache: MISS
x-ip-cache-ttl: 0
x-ip-upstream-calls: 1
```

关键原始响应：

```json
{
  "ip": "1.1.1.1",
  "checked": 3,
  "clean": 3,
  "listed": 0,
  "unknown": 3,
  "complete": false,
  "verdict": "unknown"
}
```

部署前旧版本对同一结果表现为 `checked=3, listed=0, verdict=clean`；部署后已正确变为 `verdict=unknown`。

重复请求同一 IP：

```text
HTTP 200
x-ip-cache: MISS
x-ip-cache-ttl: 0
x-ip-upstream-calls: 1
```

不完整 `/blacklist` 结果没有被缓存。

### 5.2 DNSBL 三态

请求：

```text
GET https://api.ipcece.com/blacklist?ip=127.0.0.2
HTTP 200
x-ip-cache: MISS
x-ip-cache-ttl: 0
```

同一生产响应中实际观察到：

```text
clean   -> dnsbl.sorbs.net
listed  -> bl.spamcop.net、b.barracudacentral.org
unknown -> 三个受公共解析器限制的 Spamhaus 查询
verdict -> listed
```

这确认 `clean`、`listed`、`unknown` 三种源状态都可在生产环境中正确区分。由于生产配置使用 Cloudflare DoH，三个 Spamhaus 查询当前持续返回受限码 `127.255.255.254`，因此本次生产实测未出现六个源全部 `clean` 的整体 verdict；该分支由本地 DNSBL 测试覆盖。

### 5.3 融合接口缓存

连续两次请求：

```text
GET https://api.ipcece.com/v2/ip/1.1.1.1
```

第一次：

```text
HTTP 200
x-ip-cache: MISS
x-ip-cache-ttl: 3600
x-ip-upstream-calls: 1
```

第二次：

```text
HTTP 200
x-ip-cache: HIT
x-ip-cache-ttl: 3600
x-ip-upstream-calls: 0
```

两次响应中的 `data.blacklist.verdict` 均为 `unknown`，缓存没有把 partial/unknown 结果降级为 `clean`。

### 5.4 基本接口

```text
GET https://api.ipcece.com/myip
HTTP 200
content-type: application/json
```

### 5.5 自动验证结论

`verify-production-deployment.mjs` 全量通过：

```text
RESULT=PASS IPCECE DNSBL V43 production deployment and read-only verification
```

验证器退出码：`0`

最终新鲜冒烟请求（`2026-11-29T12:38:37Z`）仍返回：

```text
HTTP 200
verdict=unknown
unknown=3
complete=false
x-ip-cache: MISS
x-ip-cache-ttl: 0
```

## 6. 回滚依据与可执行方式

立即回滚基线是部署前处于 `100%` 的 V43 生产版本：

```text
56c1bf03-41fd-479f-9159-5739d00565e6
```

其 metadata 已保存到：

```text
preflight/previous-version-view.json
```

项目负责人确认需要回滚时，可执行：

```bash
set -a
source /home/ubuntu/.config/ipcece/cloudflare-v40-admin.env
set +a

CLOUDFLARE_ACCOUNT_ID=e87991d0709787dd73796cb3636ba0d5 \
./node_modules/.bin/wrangler rollback \
  56c1bf03-41fd-479f-9159-5739d00565e6 \
  --name ipcece-api \
  --config wrangler.production.jsonc \
  --message 'Rollback IPCECE DNSBL V43 to prior 100% production version' \
  --yes
```

历史 V40 版本 `c53e8ff1-20a1-4655-9457-88a6754e1e9f` 仍保留在 Cloudflare Version 历史中，但本次部署前它仅为 `0%`，不是立即回滚目标。

回滚不会清理或批量修改生产缓存。本次未执行任何缓存清理；新 DNSBL schema 使用独立缓存键，V43 回滚版本仍可读取其原有 untagged `v1` DNSBL 缓存键。

## 7. 证据文件

- `deploy.log`
- `deploy.exit-code`
- `preflight/source-config-sha256.log`
- `preflight/wrangler.production.snapshot.jsonc`
- `preflight/whoami.log`
- `preflight/dnsbl-tests.log`
- `preflight/syntax-check.log`
- `preflight/dry-run.log`
- `preflight/build-verification.log`
- `preflight/deployment-status.json`
- `preflight/deployments-list.json`
- `preflight/previous-version-view.json`
- `preflight/blacklist-1.1.1.1.*`
- `postflight/deployment-status.json`
- `postflight/deployments-list.json`
- `postflight/version-view.json`
- `postflight/blacklist-1.1.1.1-first.*`
- `postflight/blacklist-1.1.1.1-second.*`
- `postflight/blacklist-127.0.0.2.*`
- `postflight/v2-ip-1.1.1.1-first.*`
- `postflight/v2-ip-1.1.1.1-second.*`
- `postflight/myip.*`
- `postflight/final-deployment-status.json`
- `postflight/final-smoke-blacklist.*`
- `postflight/production-verification.log`
- `postflight/production-verification.exit-code`
- `build/_worker.js`
- `build/_worker.js.map`
- `EVIDENCE.sha256`
- `EVIDENCE-CHECK.log`

## 8. 边界与结果

- 只部署了 `ipcece-api` Worker。
- 未清理或批量修改生产缓存。
- 未改变 `IP_CACHE_VERSION='v1'`。
- 未修改数据库、D1 migration、KV namespace 或其他业务服务。
- 未使用旧 bundle 或 source map 替代最终源码构建。
- 未执行自动回滚或额外修复。

本候选目录不是 Git 工作区，且未配置可直接确认的文档仓库 remote，因此本报告已保存本地但未执行 GitHub 推送。部署已完成并通过生产只读验证，等待项目负责人确认。
