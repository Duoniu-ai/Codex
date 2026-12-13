# WBS-PG-029 `/card` 英文 SVG 语言一致性修复与独立复审补充

## 状态

- Task: `WBS-PG-029`
- Scope: `/card`, `/en/card`
- Final status: `EVIDENCE_COMPLETION_PENDING_INDEPENDENT_REVIEW`
- Source HEAD: `3552ceb624d29bce9a144c16c10ee43331bc6589`
- Production deployment: `NOT_PERFORMED`
- Database writes: `NONE`
- Service restart: `NONE`
- DNS/CDN/Cloudflare changes: `NONE`

## 根因

`/en/card` 的页面语言由英文路由正确设为 `en`，但卡片语言初始化只读取
`?lang=en`，没有把英文路由作为默认值。因此页面文字为英文时，样式码和预览
仍为 `report-clean-480-zh`，实际 SVG 也返回简体中文。

原浏览器矩阵只检查预览地址包含 `/c/`，没有断言：

- 样式码语言段；
- 预览 SVG 路径语言段；
- 页面 `html lang`；
- SVG 响应头；
- SVG 实际文本语言。

## 修复

- 新增 `resolveCardLanguage(requested, routeLocale)`，统一解析显式语言和路由默认语言。
- `/card` 默认 `zh`；`/en/card` 默认 `en`。
- 用户仍可主动选择 `zh`、`zh-TW`、`en`。
- 当语言与当前路由默认值不同时，URL 保留 `?lang=...`，因此英文路由上的简体中文选择也可保留。
- 浏览器脚本现在同时校验页面语言、样式码、预览 SVG 地址、响应头和实际 SVG 文本。
- 每条矩阵记录保存对应 SVG 产物及 SHA-256，不再只保存“包含 `/c/`”的布尔判断。
- 固定 IP 输入框的实际 computed font-size 以数值 `16` 写入 `FUNCTIONAL.json`。
- 嵌入代码必须保留当前 `zh-TW` SVG 路径；刷新后必须仍请求并返回繁体中文 SVG。

## 修改文件

- `app/pages/card.vue`
- `shared/constants/card.ts`
- `tests/wbs-pg-029-card-upgrade.test.ts`
- `scripts/ui/verify-wbs-pg-029-card.mjs`
- `PROJECT_STATE.md`
- `tasks/current.md`

修复补丁：`FIX.patch`

## CleanIP V2 母版能力核实

母版归档：

- `cleanip全站复刻版_V2.zip`
- SHA-256: `c96ca37a44206f6238d8abd7205eb311e539ac1ee8285569cdbd21ebca411e37`

已观察到的母版证据：

- `cleanip-replica-v2/card.html` 展示四字符样式码 `RHEK`，预览和 Markdown 嵌入均使用 `/c/RHEK.svg`。
- `cleanip-replica-v2/c/RHEK.svg` 是实际存在的 480 × 443 SVG 产物。
- 母版页面列出“不盖 / 按数据自动”、14 个线路印章和 10 个趣味印章。
- 44 个图库请求均带 `demo=1`；`cleanip-replica-v2/card.svg` 是使用示例地址 `203.0.113.42` 的静态 demo 产物。

边界：

- 四字符完整映射、所有组合兼容性：`NOT_VERIFIED`。
- 印章参数、自动选择算法和真实 SVG 绘制：`NOT_VERIFIED`。
- `demo=1` 的动态服务端语义：`NOT_VERIFIED`。

因此本任务只确认母版存在上述 UI 和静态产物，不把任何未验证能力判定为“符合要求”。
详细矩阵见 `CAPABILITY_MATRIX.json`。

## 自动化验证

- WBS-PG-029 + D-FB-02 + 架构护栏：`38/38 PASS`
- TypeScript：`PASS`
- `git diff --check`：`PASS`
- 固定 IP 输入框 computed font-size：`16px`

## 浏览器矩阵

开发实例 `http://127.0.0.1:3001`：

- 12/12 视口矩阵 PASS
- 功能门禁 PASS
- `/card` 默认 `report-clean-480-zh`，SVG 文本为简体中文
- `/en/card` 默认 `report-clean-480-en`，SVG 文本为英文
- 繁体切换请求 `report-mist-480-zh-TW`，SVG 文本为繁体中文
- 英文和简体中文往返切换均 PASS
- HTML 嵌入代码保留 `card-terminal-480-zh-TW.svg`
- 刷新后仍请求 `card-terminal-480-zh-TW.svg`，SVG 文本仍为繁体中文
- 0 页面错误、0 HTTP 错误、0 横向溢出、单 H1

构建产物实例 `http://127.0.0.1:3280`：

- 12/12 视口矩阵 PASS
- 功能门禁 PASS

证据：

- `MATRIX.json`
- `FUNCTIONAL.json`
- `artifacts/matrix-*.svg`
- `screenshots/`
- 构建产物独立证据目录：`../cleanip-v2-wbs-pg-029-card-language-built-20261213/`

## 构建结果

原始命令：

```bash
npm run build:isolated -- --lane wbs-pg-029-card-language-20261213 --skip-install
```

结果：`FAIL`，exit 1。失败发生在 Nuxt 编译前，仓库既有
`native-island.js is stale` 门禁阻止构建。原始日志：
`BUILD_ISOLATED_RAW.log`。

备用构建：

```bash
npm run build:nuxt
npm run build:post
```

结果：`PASS`。

- Build ID: `51ab3d96-9d77-44dc-9501-4587cf809616`
- Build tag: `7e5bb4ffd4`
- `.output` aggregate SHA-256: `5125bebf263e474cfb7e83e85b8eea7f2b9ed27de4d97820e2dce38d2dcc9f23`
- 文件数：`2249`

日志：

- `BUILD_NUXT_FALLBACK.log`
- `BUILD_POST_FALLBACK.log`

## 风险与未处理项

- 四字符旧样式码的完整映射仍为 `NOT_VERIFIED`。
- 印章真实参数、自动规则和 SVG 绘制仍为 `NOT_VERIFIED`。
- `demo=1` 的动态数据语义仍为 `NOT_VERIFIED`。
- 本任务未进入 `WBS-PG-015 /asn`。
- 本任务不代表生产或 3912 环境验收通过。

## 结论

英文路由默认 SVG 语言错误已修复，页面语言、样式码、预览请求和 SVG 实际内容
现在由浏览器矩阵联合校验。实现、开发实例、备用构建和构建产物实例均已通过；
等待独立复审。
