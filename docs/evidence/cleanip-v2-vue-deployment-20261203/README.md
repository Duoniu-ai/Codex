# CleanIP V2 Vue 全站迁移与公网部署验收

验收日期：2026-12-03  
公网入口：<http://158.220.75.243:3912>

## 结论

3912 已切换到由 CleanIP V2 母版迁移而来的 Nuxt/Vue release。当前运行的
Build ID 为 `58baab18-0670-4671-af1b-289868c89543`，不是原始 HTML 静态站，
也不是 2026-11-05 旧版或仅包含 GA4 开关修复的 `f55b6c43`。

公网入口继续使用 Basic Auth。未认证页面与静态资源都返回 401。首次认证成功后
Nginx 签发 HttpOnly 同源会话 Cookie，后续 JS/CSS/字体用 Cookie 校验并直接由
Nginx 提供；页面与 API 反代到 Nuxt/Nitro 应用 3913。Nginx 对文本资源启用 gzip。

## 输入与构建

| 项目 | 值 |
| --- | --- |
| 母版文件 | `cleanip全站复刻版_V2.zip` |
| 母版 SHA-256 | `c96ca37a44206f6238d8abd7205eb311e539ac1ee8285569cdbd21ebca411e37` |
| 参考 Build ID | `4a349169-6e16-458a-8437-edc959bf6718` |
| 当前 Build ID | `58baab18-0670-4671-af1b-289868c89543` |
| 源码 HEAD | `dffc3282ea014519133f73aa945e7c6ae8bb6045` |
| 客户端 JS | 2,821,965 bytes（私人测试关闭混淆） |
| GA4 | 构建期显式关闭，SSR 与浏览器请求均为 0 命中 |
| Release 归档 SHA-256 | `7a3c4905607ed3b606b1e159d5bae52e846edf8ae0c78ae0d5f26b91c4aa9c84` |
| 发布归档 | `builds/ipscopes-v2-cleanip-58baab18-final-20261203T090047Z/cleanip-v2-release.tar.gz` |

## 远端 Release

```text
/srv/ipscopes-private-test/current
  -> releases/ipscopes-v2-cleanip-58baab18-final-20261203T090047Z
```

两个回滚版本均保留：

```text
/srv/ipscopes-private-test/releases/ipscopes-v2-cleanip-5a242ae8-final-20261203T072806Z
/srv/ipscopes-private-test/releases/ipscopes-f55b6c4-private-test-20261203T050614Z
```

服务：

```text
ipscopes-private-test.service   -> Nuxt/Nitro app, 127.0.0.1:3913
ipscopes-private-auth.service   -> Nginx Basic Auth gateway, 0.0.0.0:3912
```

## 迁移实现

- 全站通用壳层由 `V2VisualRuntime.vue`、`V2VisualHeader.vue`、
  `V2VisualFooter.vue` 和 `V2VisualMobileDock.vue` 承载。
- `/`、IP 详情和 Assessment 使用 Nuxt 服务端文档壳，并由
  `app/islands/ipscopes-native.ts` 挂载 Vue 响应式状态和交互。
- 其余页面使用 Nuxt/Vue SFC 与现有 API、composable 和浏览器检测逻辑。
- V2 CSS 由母版组件依赖生成到 `public/ipscopes/v2-visual-runtime/`，
  每个路由加载对应页面 CSS。
- 页面、组件、API 和路由映射见 `PAGE_ROUTE_MATRIX.md` 与 `PAGE_API_MAP.md`。
- 没有 iframe 展示母版 HTML，没有把 `server.py` 直接作为新站后端，也没有用
  静态假数据替换 IPScopes 现有 API。

## 页面覆盖

母版物理 HTML 共 108 个，规范化后为 92 个 canonical 页面身份：

| 状态 | 数量 |
| --- | ---: |
| PASS | 92 |
| BLOCKED | 16 |
| 当前授权范围内 PARTIAL | 0 |

16 个 BLOCKED 仍因账号、MCP、历史工具合并、商业评价、住宅数据或专题范围未决
而阻断，明细见 `BLOCKED_AND_GAPS.md`。没有把阻断页伪造成完成页。

完整 108 项 HTML 到 Nuxt 路由映射在
[`PAGE_ROUTE_MATRIX.md`](./PAGE_ROUTE_MATRIX.md) 中逐项列出。

## 资源验收

147 项母版资源全部从指定 ZIP 重新校验：

| 类别 | 数量 |
| --- | ---: |
| Component CSS | 108 |
| Font | 28 |
| Vendor | 10 |
| Interaction CSS | 1 |

- ZIP 原始资源匹配：147/147。
- 公网实际请求：146/146 返回 HTTP 200。
- 其中 145 项字节级 SHA-256 一致，1 项（`entry.BPS12fPS.css`）经构建器
  正常变换。
- `assets/replica.css` 是唯一的 script-coupled interaction CSS，按既有 V2
  迁移方案未注入；对应交互由 Vue 状态与事件处理承接。
- 审计明细见 `resource-audit.json` 和 `PUBLIC_RESOURCE_LOAD.json`。

## 浏览器与交互

- 与最终发布同源码的功能构建本地全站矩阵：105 条路由 × 6 个视口，630/630 PASS。
  最终非混淆私人测试 bundle 另以生产模式完成页面与交互 smoke test。
- 公网核心页面：首页、AI、Browser Tools、HTTP/2、Claude China、Codex、
  Visitors、IP 详情、Assessment、ASN、DNS、WHOIS、Scoring、Status 、
  API 和 Build metadata 全部返回 200。
- 公网首页搜索 `8.8.8.8` 成功进入 `/8.8.8.8`。
- 公网 `browser-tools/http2` 成功渲染 5 条真实浏览器字段并可重新检测。
- 公网 Header 导航成功从 `/` 进入 `/claude`。
- 交互证据见 `interaction-report.json`。
- 本地精确构建的完整页面业务矩阵为 55/61；其中 6 项 Browser Tools 断言仍使用
  旧 `.data-row` 选择器。更新为新 `.tool-result-row` 后定向复测 6/6 PASS；
  其余 55 项未回归。

## 公网结果

`PUBLIC_VERIFICATION.json` 记录了认证前后的状态、响应字节数、耗时、Build ID
和关键页面结果；`REMOTE_RUNTIME.txt` 记录服务、PID、监听端口和回滚目录状态。

公网修复验证：

- 未认证 `/`：401。
- `-27.47_153.03.png`：200，SHA-256
  `c309546181fa5cdea551644cdf872af6caa2e93d36e09bad3a876616056371d2`。
- GA4：所有检查页面均为 0 命中。

## 截图与视觉对照

截图位于 `screenshots/`，包含 1440px 桌面和 390px 移动端关键页面。
母版与公网首页对照见
[`home-v2-reference-vs-public.png`](./screenshots/home-v2-reference-vs-public.png)。

## 已知问题

1. 远端 `IPATLAS_DB_PASS` 未配置，数据库持久化/历史数据仍显示降级；没有伪造
   缺失数据。
2. 16 个业务阻断页见 `BLOCKED_AND_GAPS.md`。
3. Basic Auth 下首次公网水合耗时存在网络波动；最终 58baab18 release 已关闭
   私人测试的非必要 JS 混淆，并已实测关键交互通过。
4. 外部地图/字体/平台探测仍受第三方网络与许可条件影响，按真实状态展示。
5. `tests/v2-seven-feature-consolidation.test.ts` 仍有一项文案断言期望旧词
   “历史快照”，当前页面使用“旧网页兼容性”，功能本身与 Browser Tools 交互测试
   通过；该非阻断测试未为发布而改写。
6. Git 未写入：既有工作树含大量非本任务改动，`main` 落后远端 11 个提交，
   且 §61 指定的独立文档仓未配置；约束与依据见 `GIT_SYNC.md`。

## 回滚

将 `current` 原子指回
`releases/ipscopes-v2-cleanip-5a242ae8-final-20261203T072806Z`，或更早指回
`releases/ipscopes-f55b6c4-private-test-20261203T050614Z`，然后重启
`ipscopes-private-test.service`。旧 Nginx 网关 unit 备份为
`/etc/systemd/system/ipscopes-private-auth.service.node-backup-20261203T092700Z`；
当前 Nginx 配置备份为
`/etc/ipscopes-private-test/nginx.conf.bak-before-public-static-20261203T0950Z`。
