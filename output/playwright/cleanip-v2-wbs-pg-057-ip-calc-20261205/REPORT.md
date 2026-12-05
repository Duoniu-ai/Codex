# WBS-PG-057 `/ip-calc` 页面修复与定向验收

## 结论

- 建议状态：`IMPLEMENTED_LOCAL_ACCEPTANCE_PASS_PENDING_INDEPENDENT_REVIEW`
- 四项已记录差异均已按母版 DOM 和六视口证据修复。
- IPv4 / IPv6 计算、查询预填、自动探测、示例、空态和错误态通过。
- 六视口页面级横向溢出为 0，`<h1>` 均为 1，console / page error 为 0。
- 本地候选位于 `http://127.0.0.1:3100`；未部署 3912，未接触生产环境。
- 本报告不代表 108 页全站完成，也不替代 ChatGPT 独立复审。

## 基线

- 权威仓库：`/home/ubuntu/IPScopes`
- 任务基线：`tasks/current.md`
- HEAD：`dffc3282ea014519133f73aa945e7c6ae8bb6045`
- 母版：`IPScopes_V2/cleanip-replica-v2/ip-calc.html`
- V2-06 原始报告在本地未找到；只使用 `tasks/current.md` 记录的负责人摘要及其明确证据限制。

## 修改文件

| 文件 | 目的 |
| --- | --- |
| `app/pages/ipcalc.vue` | 将摘要卡标签、详情区标题、字段标签列和表格密度对齐母版；计算与探测逻辑未改。 |
| `docs/evidence/ipscopes-wbs-pg-057-ip-calc-20261205/**` | 保存源码补丁、母版与候选截图、六视口指标、功能结果和测试日志。 |

`/ip-calc` 仍是 301 入口壳，实际计算页仍为 `/ipcalc`。没有修改路由、计算函数、API 或数据语义。

源码变化：

- 修复前 SHA-256：`fe4828609baf0ad448c94ccb8bc0bc5f591301db470c78c50e1787fb71b2c392`
- 修复后 SHA-256：`cff1cc088d05d8caf8c77f835b5d2924e0ad9f07a84a5bf2a0e640fc314f3d71`
- 精确补丁：[source-change.patch](./source-change.patch)

由于 `ipcalc.vue` 在任务开始前已经是未跟踪文件，补丁以开工时读到的原内容为基线；该基线快照的 SHA-256 与 `/home/ubuntu/IPScopes-cleanip-full-site-fix-20261203/app/pages/ipcalc.vue` 一致。

## 母版差异修复对照

| 已记录差异 | 母版事实 | 修复结果 |
| --- | --- | --- |
| 摘要卡标签 | 只有 CIDR 卡有文本标签；其余三卡标签节点为空 | 保持四卡结构；标签序列为 `["CIDR", "", "", ""]` |
| 字段标签 | 11 行详情表的第一列保留但文本为空 | 11 个字段标签均为空；每行通过 `aria-label` 保留行的可访问名称 |
| 详情区标题结构 | 图标后存在空 `<h3>` | 保持图标 + 空 `<h3>`，不再渲染“详细信息” |
| 表头/表格密度 | 首列 `116px / 8px 12px`，`>=640px` 为 `200px / 8px 16px` | 六视口均与母版计算值一致；仅复用现有 640px 断点 |

六视口逐项对照结果：[parity-summary.json](./parity-summary.json)。

## 六视口全页验收

全页截图使用稳定查询 `?cidr=114.132.152.0%2F24`，等待水合和结果出现后采集。

| 视口 | 全页高度 | H1 | 页面横向溢出 | 输入字号 | 字段列 | 结果 |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| 1440×1000 | 1874 | 1 | 0 | 14px | 200px / 8px 16px | PASS |
| 1280×1000 | 1867 | 1 | 0 | 14px | 200px / 8px 16px | PASS |
| 1024×900 | 1733 | 1 | 0 | 14px | 200px / 8px 16px | PASS |
| 768×1024 | 2471 | 1 | 0 | 14px | 200px / 8px 16px | PASS |
| 390×844 | 2394 | 1 | 0 | 16px | 116px / 8px 12px | PASS |
| 320×800 | 2472 | 1 | 0 | 16px | 116px / 8px 12px | PASS |

候选截图：

- [1440](./after/ipcalc-1440.png)
- [1280](./after/ipcalc-1280.png)
- [1024](./after/ipcalc-1024.png)
- [768](./after/ipcalc-768.png)
- [390](./after/ipcalc-390.png)
- [320](./after/ipcalc-320.png)

母版全页截图：

- [1440](./reference/ip-calc-1440.png)
- [1280](./reference/ip-calc-1280.png)
- [1024](./reference/ip-calc-1024.png)
- [768](./reference/ip-calc-768.png)
- [390](./reference/ip-calc-390.png)
- [320](./reference/ip-calc-320.png)

修复前候选截图：

- [1440 before](./before/ipcalc-1440-before.png)
- [390 before](./before/ipcalc-390-before.png)

## 功能回归

| 场景 | 实际结果 | 证据 |
| --- | --- | --- |
| `/ip-calc?cidr=8.8.8.0%2F24` | 301 到 `/ipcalc`，保留查询；预填并算出 `8.8.8.0/24` | [JSON](./metrics/function-redirect-prefill.json), [HTTP](./logs/http-route.log) |
| 自动探测 | 无查询进入 `/ipcalc` 后自动预填 `218.0.87.0/24` 并生成四张摘要卡 | [JSON](./metrics/function-auto-probe.json) |
| 空态 | 输入为空时结果消失、计算按钮禁用、四个示例出现 | [JSON](./metrics/function-empty.json) |
| 示例按钮 | 点击首个示例得到 `192.168.1.0/24` | [JSON](./metrics/function-sample.json) |
| IPv4 输入/计算 | `192.168.1.10/24` 得到网络、广播和 11 行详情 | [JSON](./metrics/function-ipv4.json) |
| IPv6 输入/计算 | `2001:db8::1/48` 得到规范网络、末端地址和 `2^80 ≈ 1.209e+24` | [JSON](./metrics/function-ipv6.json) |
| 非法输入 | `192.168.1.999/24` 显示 0–255 校验错误，旧结果清除 | [JSON](./metrics/function-invalid.json) |
| Console / page error | 0 个 error；2 个既有 middleware `useRoute` warning | [console](./logs/console-evidence.log) |

母版和当前页面均没有复制按钮；SEO 文案提到“可复制”，但页面不存在已实现的复制控件，因此本任务没有新增业务交互。

## 自动测试

| 命令 | 结果 |
| --- | --- |
| `npx vitest run tests/ipcalc-url-migration.test.ts` | 18/18 PASS |
| `npx vitest run tests/phase2-architecture-guard.test.ts` | 18/18 PASS |
| `npm run typecheck` | PASS |

日志：

- [ipcalc-vitest.log](./logs/ipcalc-vitest.log)
- [architecture-guard-vitest.log](./logs/architecture-guard-vitest.log)
- [typecheck.log](./logs/typecheck.log)

## 工作区前后对照

| 项目 | 开始前 | 完成后 |
| --- | --- | --- |
| HEAD | `dffc328...` | `dffc328...` |
| 全工作区状态数 | 832 | 833 |
| 状态指纹 | `5d28e782...` | `fe05ae38...` |
| 排除本任务证据目录后的状态 | 832 / `5d28e782...` | 832 / `5d28e782...` |

`app/pages/ipcalc.vue` 在开工前已经是未跟踪文件，本轮只修改其内容，没有把它加入 Git index。新增的 1 条状态是本任务证据目录。没有执行 commit、push、merge、reset、clean、部署或生产写入。

## 未解决与边界

- 未处理 `/ua-parser` 或其他页面，未重新执行全站审计。
- 未运行或部署 3912，网络阻断任务保持原状态。
- 两条 middleware `useRoute` warning 属于共享既有行为，本页修复前同样存在；不扩大范围处理。
- 当前页与母版仍保留项目页壳、品牌和容器宽度的既有差异；这些不属于 V2-06 为本任务记录的四个修复项，本次未擅自改壳。
- 等 ChatGPT 独立复审后再决定是否将 `WBS-PG-057` 更新为正式完成。
