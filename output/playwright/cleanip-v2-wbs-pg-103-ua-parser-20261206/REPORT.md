# WBS-PG-103 `/ua-parser` V2 页面修复与本地验收

## 任务范围与结论

状态：`IMPLEMENTED_LOCAL_ACCEPTANCE_PASS_PENDING_INDEPENDENT_REVIEW`

本任务仅处理 CleanIP V2 的 `/ua-parser` 页面，对应正式 canonical 页面为
`/uaparser`，英文为 `/en/uaparser`。`/ua-parser` 与 `/en/ua-parser` 继续作为
单跳 301 兼容入口，未改变既有路由设计。

已完成：

- 按正式 V2 母版恢复 Hero 文案、输入标签、按钮文案、说明卡、系统版本提示、
  汇总卡呈现、详情字段标签与顺序、设备摘要和原始 JSON 标题。
- 保留现有 UA 本地解析器、清空/恢复、异常输入、Raw JSON、FAQ、双语和路由行为。
- 完成中英文 × `1440/1280/1024/768/390/320` 六视口全页浏览器验收。
- 完成清空、恢复当前 UA、Android UA 解析、异常输入、Raw JSON 展开和真实语言切换回归。
- 完成定向 Vitest、相关页面回归、架构护栏和 TypeScript 检查。

未执行：IPScopes 源码提交/推送、3912 部署、生产环境操作、数据库、DNS、CDN、
Cloudflare 或其他项目修改。

## 基线、母版与证据限制

| 项目 | 实测值 |
| --- | --- |
| IPScopes 仓库 | `/home/ubuntu/IPScopes` |
| 分支 | `main` |
| HEAD | `dffc3282ea014519133f73aa945e7c6ae8bb6045` |
| 正式 V2 母版 | `IPScopes_V2/cleanip-replica-v2/ua-parser.html` |
| 母版 SHA-256 | `a50b532825da42db1a7d439cfd06f90c62351d4ddb6cb92c6428d4b959929258` |
| 本地候选 | `http://127.0.0.1:3000` |
| 母版本地静态服务 | `http://127.0.0.1:8941/ua-parser.html` |

母版 DOM 实测事实见 [reference.json](./metrics/reference.json)：

- 输入标签：`浏览器标识（User-Agent）`
- 按钮：`读取当前浏览器标识`、`清空`
- 说明卡：位于输入区之后、四张汇总卡之前
- 汇总卡：浏览器、内核、系统、设备四项；母版仅显示图标，不显示可见标签
- 系统提示：`怎样理解系统版本：...`
- 10 行字段顺序：浏览器名称、浏览器版本、网页渲染引擎、渲染引擎版本、
  系统名称、系统版本声明、设备厂商、设备型号、设备类型、处理器架构
- Raw JSON 标题：`原始解析数据（JSON，供排查）`

V2-05 差异证据见
[v2-05-difference-evidence.txt](./reference/v2-05-difference-evidence.txt)。
V2-05 已明确记录“字段标签和结果容器命名尚未完全统一到母版”。

V2-06 原始报告未在本地仓库、V2-05 归档或 `/tmp` 中找到。本任务只使用
`tasks/current.md` 中记录的负责人摘要，不声明已读取原始 V2-06 文件。

## 根因与修复边界

根因是此前页面复刻保留了通用工具页结构，但正文仍使用简化的英文/通用标签，
并缺少母版说明卡和系统版本解释层。现有解析函数、纯前端数据流、空态、异常输入
和 FAQ 均正常，因此修复限定在页面呈现与文案，不修改解析器、API、路由或数据语义。

保留项：

- 现有 `toUaView` / `parseUa` 本地解析逻辑。
- 当前 UA 自动填入、清空与恢复。
- 异常字符串不伪造浏览器或系统字段。
- 产品矩阵要求的 UA FAQ 模块。
- `/ua-parser` 到 `/uaparser` 的 301 兼容入口。

## 修复文件与变更摘要

| 文件 | 变更 |
| --- | --- |
| `app/pages/uaparser.vue` | 恢复母版可见结构、文案、字段标签、设备摘要和系统版本提示；不放宽输入或伪造结果。 |
| `tests/uaparser-url-migration.test.ts` | 更新旧英文标签断言，增加母版文案、字段顺序和模块顺序回归断言。 |

目标文件在开工前均已是未跟踪文件，因此不使用 Git diff 对比 HEAD；补丁以开工前
同内容快照为基线：

| 文件 | 修复前 SHA-256 | 修复后 SHA-256 |
| --- | --- | --- |
| `app/pages/uaparser.vue` | `a5d7170e1f7a4a222b9b9bb4a9f8cabf866157f967d7bd524219fe1a508e4f14` | `72e9f5841950d9ba3256d78b060f6043c63f99187cbc27b75019c9b1c96d6fb0` |
| `tests/uaparser-url-migration.test.ts` | `941e5a8bcecb53539cb1bfbac79d1d43932e55f22453ba1068312a20978b88dc` | `822edc623b4d49203c93fbd1abb5a3cef3251fba770bd5e9451d4ce246e2d091` |

精确补丁：

- [source-change.patch](./source-change.patch)
- [test-change.patch](./test-change.patch)

## 修复前后差异对照

| 已记录差异 | 母版证据 | 修复前 | 修复结果 |
| --- | --- | --- | --- |
| Hero 说明 | 母版 DOM 与截图 | “粘贴一条客户端标识…” | 恢复母版原文 |
| 输入标签 | `label[for=browser-identifier]` | `USER-AGENT 字符串` | `浏览器标识（User-Agent）` |
| 读取按钮 | 母版按钮 | `用我当前的 UA` | `读取当前浏览器标识` |
| 说明模块 | 输入区后第一张卡 | 缺失 | 新增两段母版说明卡 |
| 汇总卡标签 | 母版仅显示图标 | 可见“浏览器 / 内核 / 操作系统 / 设备” | 可见标签移除，保留 `sr-only` 可访问名称 |
| 系统版本提示 | OS 卡锁图标 + 短提示；其后橙色解释卡 | 提示更长且解释标题不同 | 恢复“标识中的版本可能被简化”及“怎样理解系统版本”说明 |
| 设备摘要 | 通用桌面 UA 显示未识别设备类型 | `Desktop / Unknown` | 中文 `未识别设备类型` / 英文 `Unidentified device type`；Raw JSON 仍保留 `Desktop` 解析值 |
| 设备厂商/型号 | `未识别到` | `—` | 中英文分别显示未识别说明 |
| 详情字段 | 10 行中文标签及顺序 | 英文字段标签 | 按母版恢复中英文标签和顺序 |
| 详情标题 | 图标 + 视觉空标题 | 可见“完整解析” | 标题仅保留 `sr-only`，视觉与母版一致 |
| Raw JSON 标题 | `原始解析数据（JSON，供排查）` | `Raw JSON` | 恢复中英文明确标题 |
| 双语标点 | 中文全角冒号 | 英文也继承全角冒号 | 英文使用半角冒号，中文保持全角 |

## 中英文六视口全页验收矩阵

所有行均为真实 Chromium 全页截图，等待页面水合、输入完成和结果模块出现后采集。

| Locale | 视口 | H1 | 全页高度 | 横向溢出 | 输入字号 | Console error | Page error | 结果 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| zh | 1440×1000 | 1 | 2352 | 0 | 12px | 0 | 0 | PASS |
| zh | 1280×1000 | 1 | 2345 | 0 | 12px | 0 | 0 | PASS |
| zh | 1024×900 | 1 | 2334 | 0 | 12px | 0 | 0 | PASS |
| zh | 768×1024 | 1 | 3069 | 0 | 12px | 0 | 0 | PASS |
| zh | 390×844 | 1 | 3341 | 0 | 16px | 0 | 0 | PASS |
| zh | 320×800 | 1 | 3560 | 0 | 16px | 0 | 0 | PASS |
| en | 1440×1000 | 1 | 2443 | 0 | 12px | 0 | 0 | PASS |
| en | 1280×1000 | 1 | 2436 | 0 | 12px | 0 | 0 | PASS |
| en | 1024×900 | 1 | 2427 | 0 | 12px | 0 | 0 | PASS |
| en | 768×1024 | 1 | 3183 | 0 | 12px | 0 | 0 | PASS |
| en | 390×844 | 1 | 3653 | 0 | 16px | 0 | 0 | PASS |
| en | 320×800 | 1 | 4003 | 0 | 16px | 0 | 0 | PASS |

结构化结果：

- [matrix.json](./metrics/matrix.json)
- [viewport-results.tsv](./logs/viewport-results.tsv)
- [console-summary.json](./logs/console-summary.json)
- [page-errors.json](./logs/page-errors.json)

中文候选截图：

- [1440](./screenshots/zh/zh-1440.png)
- [1280](./screenshots/zh/zh-1280.png)
- [1024](./screenshots/zh/zh-1024.png)
- [768](./screenshots/zh/zh-768.png)
- [390](./screenshots/zh/zh-390.png)
- [320](./screenshots/zh/zh-320.png)

英文候选截图：

- [1440](./screenshots/en/en-1440.png)
- [1280](./screenshots/en/en-1280.png)
- [1024](./screenshots/en/en-1024.png)
- [768](./screenshots/en/en-768.png)
- [390](./screenshots/en/en-390.png)
- [320](./screenshots/en/en-320.png)

母版六视口全页截图：

| 1440 | 1280 | 1024 |
| --- | --- | --- |
| [reference-1440.png](./reference/reference-1440.png) | [reference-1280.png](./reference/reference-1280.png) | [reference-1024.png](./reference/reference-1024.png) |

| 768 | 390 | 320 |
| --- | --- | --- |
| [reference-768.png](./reference/reference-768.png) | [reference-390.png](./reference/reference-390.png) | [reference-320.png](./reference/reference-320.png) |

V2-05 修复前候选截图：

- [1440](./before/zh-1440-v2-05.jpg)
- [390](./before/zh-390-v2-05.jpg)

## 功能回归

| Locale | 场景 | 实际结果 | 结果 |
| --- | --- | --- | --- |
| zh/en | 页面加载 | 自动填入当前浏览器 UA 并显示解析结果 | PASS |
| zh/en | 清空 | 输入为空，显示对应语言等待态 | PASS |
| zh/en | 恢复当前 UA | 点击“读取当前浏览器标识”后恢复输入、结果和系统版本提示 | PASS |
| zh/en | Android UA 解析 | Chrome / Blink / Mobile 正确显示 | PASS |
| zh/en | 异常字符串 | 浏览器、版本、系统版本显示 `—`，设备类型显示未识别；Raw JSON 不伪造浏览器 | PASS |
| zh/en | Raw JSON | 可展开，包含原始 UA 和解析字段 | PASS |
| zh/en | 实际语言切换 | `/uaparser ↔ /en/uaparser`，H1、标签和按钮同步切换 | PASS |
| HTTP | 旧路由 | 四条旧路径均 301 单跳到对应 canonical；两条 canonical 为 200 | PASS |

原始结果：

- [functional-results.tsv](./logs/functional-results.tsv)
- [http-route.log](./logs/http-route.log)

浏览器共记录 31 条 warning，全部为既有共享
`useLocale` middleware 的 `useRoute` 警告；Console error 与 page error 均为 0。

## 自动测试与类型检查

TDD 记录：

- 首次母版契约测试为 RED：`2 failed / 18 passed`。
- 双语冒号回归为 RED：`1 failed / 19 passed`。
- 设备摘要浏览器矩阵为 RED：中文与英文六视口均仅 `summaries`、`rows` 失败。
- 全部修复后为 GREEN。

| 命令 | 实际结果 | 原始日志 |
| --- | --- | --- |
| `npx vitest run tests/uaparser-url-migration.test.ts` | 20/20 PASS，exit 0 | [uaparser-vitest.log](./logs/uaparser-vitest.log) |
| `npx vitest run tests/phase6-p0-2-page-parity.test.ts tests/site-layout-navigation-contract.test.ts tests/browser-tools-cleanip-v2-faithful-migration.test.ts` | 45/45 PASS，exit 0 | [related-vitest.log](./logs/related-vitest.log) |
| `npx vitest run tests/phase2-architecture-guard.test.ts` | 18/18 PASS，exit 0 | [architecture-guard-vitest.log](./logs/architecture-guard-vitest.log) |
| `npm run typecheck` | PASS，exit 0 | [typecheck.log](./logs/typecheck.log) |
| `node .../scripts/verify.mjs` | 浏览器矩阵、功能、语言切换、路由全部 PASS，exit 0 | [browser-matrix.log](./logs/browser-matrix.log) |
| `node .../scripts/capture-reference.mjs` | 母版 6/6 截图 PASS，exit 0 | [reference-browser.log](./logs/reference-browser.log) |

RED 原始日志：

- [uaparser-vitest-red.log](./logs/uaparser-vitest-red.log)
- [uaparser-i18n-red.log](./logs/uaparser-i18n-red.log)
- [browser-matrix-device-red.log](./logs/browser-matrix-device-red.log)

## 工作区保护

开工与完成后的 `git status --short` 指纹一致，目标文件在开工前已处于未跟踪状态，
因此内容修改不改变 Git status：

| 项目 | 开工前 | 完成后 |
| --- | --- | --- |
| HEAD | `dffc3282ea014519133f73aa945e7c6ae8bb6045` | `dffc3282ea014519133f73aa945e7c6ae8bb6045` |
| Branch | `main` | `main` |
| normal status 数量 | 833 | 833 |
| normal status SHA-256 | `fe05ae38c16a3096ef0838ef498efa4aebe51fffb4fd5604ecdc41d1c356bb` | `fe05ae38c16a3096ef0838ef498efa4aebe51fffb4fd5604ecdc41d1c356bb` |
| all-files status 数量 | 51808 | 51808 |
| all-files status SHA-256 | `f79daa9d30e8bba071f58aa31750f7eda56b45011582385b5a2d90eb4692b50a` | `f79daa9d30e8bba071f58aa31750f7eda56b45011582385b5a2d90eb4692b50a` |

原始记录：[worktree-status-comparison.txt](./logs/worktree-status-comparison.txt)。

未执行 `git clean`、`git reset --hard`、`git add -A`、`git add .`、IPScopes 源码
commit/push 或部署。归档提交只包含本任务目录。

## 未解决、阻断与待决策

- `BLOCKED`：无。
- `NOT VERIFIED`：V2-06 原始报告文件不在本地可访问证据中；仅验证了负责人摘要、
  V2-05 差异记录和正式母版。该限制不阻止本页实施。
- 项目负责人待决策：本页无新增业务规则决策。
- 源码尚未提交或部署是任务明确边界，不是缺陷。
- 当前共享 middleware warning 在修复前已存在，未扩大范围处理。
- 正式独立复审尚未进行；本报告不自行宣告页面最终关闭。

本任务到此停止，不开始下一项 WBS。
