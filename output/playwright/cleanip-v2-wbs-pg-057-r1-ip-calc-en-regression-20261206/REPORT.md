# WBS-PG-057-R1 `/ipcalc` 英文标签回归修复与双语复验

## 状态

`IMPLEMENTED_LOCAL_ACCEPTANCE_PENDING_INDEPENDENT_REVIEW`

本任务已完成源码修复、本地定向测试、中英文真实浏览器功能复验、六视口全页验收、报告与证据归档。尚未部署 3912，未访问或修改生产环境，未开始 WBS-PG-103。

## 任务边界

- 授权任务：WBS-PG-057-R1。
- 唯一业务源码目标：`app/pages/ipcalc.vue`。
- 允许的测试调整：`tests/ipcalc-url-migration.test.ts`。
- 本地候选：`http://127.0.0.1:3000`。
- 未修改 IPv4/IPv6 计算、自动探测、查询预填、路由、API 或错误处理逻辑。
- `/ip-calc` 仍为 301 入口壳；实际计算页仍为 `/ipcalc`。

## 执行前基线

| 项目 | 实测值 |
| --- | --- |
| IPScopes 仓库 | `/home/ubuntu/IPScopes` |
| 分支 | `main` |
| HEAD | `dffc3282ea014519133f73aa945e7c6ae8bb6045` |
| 工作区状态 | 215 modified / 84 deleted / 534 untracked，共 833 |
| 状态指纹 | `fe05ae38cdc16a3096ef0838ef498efa4aebe51fffb4fd5604ecdc41d1c356bb` |
| 目标文件 Git 状态 | `?? app/pages/ipcalc.vue`，开工前已是未跟踪文件 |
| 目标文件修复前 SHA-256 | `cff1cc088d05d8caf8c77f835b5d2924e0ad9f07a84a5bf2a0e640fc314f3d71` |

`tasks/current.md` 记录的开工状态为 831 条，本次实测为 833 条；差异来自 2 个既有未跟踪项。目标文件 SHA-256 与 WBS-PG-057 报告记录的修复后源码完全一致，因此不是目标状态冲突，未清理或覆盖任何既有未提交、未跟踪或历史文件。

## 根因

此前 WBS-PG-057 为对齐中文 CleanIP 母版，将摘要卡、详情标题和字段首列的可见文本统一清空。该修改同时作用于英文 locale，导致英文页面只剩 `aria-label` 而缺少可见标签。

本次修复保留原有 DOM、列宽、间距和响应式规则，仅在这些既有节点中恢复英文条件内容：

- `isEn === true`：显示英文标签。
- `isEn === false`：继续渲染原空节点，文字保持为空。
- 行级 `:aria-label="row.label"` 保持原样。

## 源码变更

- 文件：`app/pages/ipcalc.vue`
- 精确源码补丁：[source-change.patch](./source-change.patch)
- 修复后 SHA-256：`6f9a1a4d597f7355552248858efe59999b193119116daf4148bd11c537356c1b`

恢复内容：

- 摘要卡：`Network address`、`Broadcast address` / `Last address`、`Total addresses`。
- 详情标题：`Details`。
- 详情字段首列：按 locale 显示 11 个英文标签；中文仍显示空文本。

定向回归测试新增见 [test-change.patch](./test-change.patch)。

## 可见 DOM

### 英文 `/en/ipcalc`

摘要标签：

```text
CIDR
Network address
Broadcast address
Total addresses
```

详情标题：`Details`

11 行首列实际可见文本：

```text
Network address
Broadcast address
Prefix
Total addresses
Usable hosts
First usable
Last usable
Netmask
Hostmask
Binary mask
Network address (hex)
```

每行 `aria-label` 与首列可见文本逐行一致。

### 中文 `/ipcalc`

- 摘要标签仍为 `["CIDR", "", "", ""]`。
- 详情标题节点仍存在且文本为空。
- 11 行首列节点仍存在且文本为空。
- 11 行 `aria-label` 仍为对应的中文可访问名称。
- 列宽、间距和响应式表现与此前中文验收基准一致。

完整机器可读证据：[matrix.json](./metrics/matrix.json)。

## 中英文六视口全页验收

验收查询：`?cidr=114.132.152.0%2F24`。

| Locale | 视口 | H1 | 页面高度 | 横向溢出 | 输入字号 | 字段列 | 结果 |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| zh | 1440×1000 | 1 | 1874 | 0 | 14px | 200px / 8px 16px | PASS |
| zh | 1280×1000 | 1 | 1867 | 0 | 14px | 200px / 8px 16px | PASS |
| zh | 1024×900 | 1 | 1733 | 0 | 14px | 200px / 8px 16px | PASS |
| zh | 768×1024 | 1 | 2471 | 0 | 14px | 200px / 8px 16px | PASS |
| zh | 390×844 | 1 | 2394 | 0 | 16px | 116px / 8px 12px | PASS |
| zh | 320×800 | 1 | 2472 | 0 | 16px | 116px / 8px 12px | PASS |
| en | 1440×1000 | 1 | 1874 | 0 | 14px | 200px / 8px 16px | PASS |
| en | 1280×1000 | 1 | 1880 | 0 | 14px | 200px / 8px 16px | PASS |
| en | 1024×900 | 1 | 1733 | 0 | 14px | 200px / 8px 16px | PASS |
| en | 768×1024 | 1 | 2471 | 0 | 14px | 200px / 8px 16px | PASS |
| en | 390×844 | 1 | 2530 | 0 | 16px | 116px / 8px 12px | PASS |
| en | 320×800 | 1 | 2609 | 0 | 16px | 116px / 8px 12px | PASS |

所有视口同时通过：页面身份、单一 H1、模块顺序、摘要标签、摘要值、详情标题、11 行标签、`aria-label`、列宽、单元格 padding、输入字号、横向溢出、Console error、page error 和全页截图检查。

### 中文全页截图

- [1440](./screenshots/zh/zh-1440.png)
- [1280](./screenshots/zh/zh-1280.png)
- [1024](./screenshots/zh/zh-1024.png)
- [768](./screenshots/zh/zh-768.png)
- [390](./screenshots/zh/zh-390.png)
- [320](./screenshots/zh/zh-320.png)

### 英文全页截图

- [1440](./screenshots/en/en-1440.png)
- [1280](./screenshots/en/en-1280.png)
- [1024](./screenshots/en/en-1024.png)
- [768](./screenshots/en/en-768.png)
- [390](./screenshots/en/en-390.png)
- [320](./screenshots/en/en-320.png)

人工全页检查确认：中英文页面身份和模块层级正确，英文标签在 6 个视口均可见，中文空标签节点保持，页面无横向拖动，移动端输入控件字号为 16px。

此前英文基准截图：[previous-en-1440.png](./reference/previous-en-1440.png)。

## 功能复验

| Locale | 场景 | 实际结果 | 结果 |
| --- | --- | --- | --- |
| zh/en | IPv4 `192.168.1.10/24` | 规范化 `192.168.1.0/24`，网络 `192.168.1.0`，广播 `192.168.1.255`，11 行详情 | PASS |
| zh/en | IPv6 `2001:db8::1/48` | 规范化 `2001:db8::/48`，网络 `2001:db8::`；英文摘要使用 `Last address` | PASS |
| zh/en | 查询预填 `?cidr=8.8.8.0%2F24` | 输入和结果均为 `8.8.8.0/24` | PASS |
| zh/en | 自动探测 | 自动得到 `218.0.87.0/24` 并生成结果 | PASS |
| zh/en | 非法 IPv4 `192.168.1.999/24` | 显示本轮 locale 对应错误，旧结果清除 | PASS |
| zh/en | 旧地址跳转及 query 保留 | `/ip-calc` → `/ipcalc`；`/en/ip-calc` → `/en/ipcalc`；`cidr` 预填和结果保留 | PASS |

原始结果：[functional-results.tsv](./logs/functional-results.tsv)。

HTTP 原始记录：

- `/ip-calc?cidr=8.8.8.0%2F24` → `301`，`Location: /ipcalc?cidr=8.8.8.0%2F24`。
- `/en/ip-calc?cidr=8.8.8.0%2F24` → `301`，`Location: /en/ipcalc?cidr=8.8.8.0%2F24`。
- 两个规范地址均为 `200`。
- 原始日志：[http-route.log](./logs/http-route.log)。

浏览器最终 URL 会把 path 中可读的 `%2F` 规范为 `/`，但 query 值和计算结果均保留；301 `Location` 原始字节由 HTTP 日志确认保留了 `%2F`。

## Console 与溢出

- 12/12 视口：Console error `0`，page error `0`。
- 12/12 视口：页面级横向溢出 `0`。
- 共记录 36 条重复 warning，全部来自既有共享 `useRoute` middleware 提示；该行为不在本任务范围，未修改。
- 原始 Console 摘要：[console-summary.json](./logs/console-summary.json)。
- 完整矩阵包含每次导航的 Console 条目：[matrix.json](./metrics/matrix.json)。

## 自动验证

| 命令 | 结果 | 原始日志 |
| --- | --- | --- |
| `npx vitest run tests/ipcalc-url-migration.test.ts` | 20/20 PASS | [ipcalc-vitest.log](./logs/ipcalc-vitest.log) |
| `npx vitest run tests/phase2-architecture-guard.test.ts` | 18/18 PASS | [architecture-guard-vitest.log](./logs/architecture-guard-vitest.log) |
| `npm run typecheck` | PASS，exit 0 | [typecheck.log](./logs/typecheck.log) |

新增 locale 测试先以 2 项失败证明 RED，修复后为 20/20 GREEN。

## 工作区与范围确认

- IPScopes HEAD 未改变：`dffc3282ea014519133f73aa945e7c6ae8bb6045`。
- 工作区状态指纹未因本任务源码和测试修改而变化，因为两者开工前均已处于未跟踪状态。
- 未暂存、提交或推送 IPScopes 源码。
- 未修改 `app/pages/ip-calc.vue` 以外任何业务入口；本次业务源码只修改 `app/pages/ipcalc.vue`。
- 未修改数据库、DNS、CDN、Cloudflare、AdMarket、SiteIntel 或其他项目。
- 未部署 3912，未访问或修改生产环境。
- 未开始 WBS-PG-103 `/ua-parser`。

## 未解决与后续

本任务范围内无未解决验收失败。既有共享 middleware warning 保持记录，未扩大范围修复。

当前状态为 `IMPLEMENTED_LOCAL_ACCEPTANCE_PENDING_INDEPENDENT_REVIEW`，立即停止并等待 ChatGPT 独立复审。
