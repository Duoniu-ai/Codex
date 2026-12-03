# CleanIP V2 全站页面与功能完整性差距核查

> 审计日期：2026-12-03（Asia/Singapore）  
> 目标：`http://158.220.75.243:3912/`  
> Build ID：`58baab18-0670-4671-af1b-289868c89543`  
> 只读结论：`NO_GO · FULL_SITE_NOT_COMPLETE`

## 结论

当前 3912 不是“完整还原 CleanIP V2 全站”的完成态。

严格按“母版页面 + 母版内容/模块 + 视觉层级 + 实际业务交互 + 真实数据状态”共同验收：

| 判定 | 数量 |
| --- | ---: |
| 完整还原 | 1 |
| 部分还原 | 22 |
| 明显不完整 | 68 |
| 设计性替换 | 1 |
| 业务阻断 | 16 |
| **合计** | **108** |

另一个关键口径是：108 个源 HTML 只转化为 92 个“非阻断路由身份”；这不等于
92 个页面完成了母版内容与视觉等价。现有 630/630 矩阵只证明页面可渲染、壳层存在、
无横向溢出等结构事实，不能证明内容、模块或视觉完成。

### 量化汇总

- **缺失页面 / 产品入口：16 个页面条目**，其中 12 个候选入口为 404，4 个 legacy
  浏览器快照仅有合并入口。
- **页面不完整：90 个页面条目**（22 个部分还原 + 68 个明显不完整）。另有 1 个
  sitemap 属既有决策下的设计性 XML 替换，1 个页面达到本轮严格完整门槛。
- **可量化确认的功能缺陷：18 个页面/能力级条目**（16 个阻断能力 + 1 个
  `/advertise` 水合前表单缺陷 + 1 个 `/en/visitors` 404）。这不是对母版所有控件
  的逐按钮数量统计；剩余功能差距主要随 90 个不完整页面的模块缺失计入。
- **真实 API / 数据问题：3 组**：IPAtlas 持久化与历史不可用、Cloudflare 优选 IP
  快照缺失、51 个服务状态全部无法判定；DNS/RDAP 等真实查询链仍可用。
- **视觉还原问题：90 个不完整页面**，其中 68 个母版正文/模块明显偏离，22 个只有
  部分层级或关键模块接近。

## 已确认的完整/部分证据

- 唯一达到本轮严格完整门槛的是 `browser-tools.html`（文本、标题、类名及主布局均匹配；
  六个实时子工具均通过重跑 smoke）。
- IP 风险页、IP 详情、首页、My IP、Speedtest 等有接近的壳层或核心数据链，但其评分、
  历史、地图、广告、未知态和完整母版模块并不等价，因此只计部分还原。
- 92 条非阻断路径在精确 release 隔离实例中均返回页面；但大量页面只是 IPScopes
  相邻模板或重写内容，不等于母版页面还原。
- 16 条阻断项仍为真正缺口：12 个候选入口实际 404，4 个 legacy 浏览器快照仅合并到
  `/browser-tools`，没有独立承接。

## 功能实测

使用与 3912 相同的不可变 release 在 `127.0.0.1:3941` 隔离启动后，重跑现有页面业务矩阵：

- 业务/交互场景：**61 PASS / 1 FAIL**。
- PASS 覆盖首页搜索、IP/ASN 查询、DNS、WHOIS、网络检测、漏洞/泄漏、平台检查、
  浏览器工具和多数工具页。
- FAIL：`/advertise` 在水合前表单控件处于可操作状态，未满足“水合前不可提交”守卫。
- 这些 PASS 证明现有 IPScopes 业务链可运行，不证明对应的 108 份 CleanIP V2 视觉页面都完整。

## 导航与语言

- 导航与搜索：首页搜索跳转、Header 导航、移动 Dock 在既有 105 × 6 结构矩阵及本轮
  首页搜索 smoke 中可用。
- 英文入口：对 92 条非阻断路由去重后的 83 个中文入口逐一请求
  `/en` 对应地址，82/83
  最终到达 200；其中 11 个先做 301 canonical 跳转。
- 失败：`/en/visitors` 为 404，语言切换并非全站等价。

## 数据与 API

- `/api/status` 中 IP/ASN/DNS/WHOIS/Route/Reverse DNS/Search 为 operational。
- IPAtlas 数据库历史与持久化仍为 `unknown`，原因：
  `IPATLAS_DB_PASS` 未配置。IP 详情、评估和状态页已显示 Unknown/降级，而不是伪造成功。
- `/api/cloudflare/preferred-ips` 仍以结构化 503 降级；Speedtest 页面能展示失败状态，
  但没有优选 IP 数据。
- DNS A 查询与 RDAP WHOIS 实测返回真实记录，不是静态模拟。
- `/api/services/status?range=90d` 返回 `DB_NOT_CONFIGURED`，状态页因此把 51 个服务
  全部显示为无法判定；这不是母版要求的正常/异常历史状态。
- 直接查询 `/api/intel/ip?ip=8.8.8.8` 能返回基础网络与风险事实及 7 个来源，但
  `degraded` 同时明确列出前缀、本地 GeoIP、Tor 批量退出、数据中心、已知基础设施等
  数据库能力未配置。
- 当前问题不能全部归因于后端：多数 108 页的正文、模块和交互在母版层面就未承接。

## 视觉差距

- 大量页面加载了母版 CSS，但 DOM 类名/模块并不匹配；加载 CSS 文件不等于视觉还原。
- 代表性明显差异：`traffic.html → /pulse`、`network.html → /pulse`、
  `status.html → /status`、`AS15169.html → /asn/15169`、`claude_errors.html →
  /claude/errors`，均已用桌面截图并排确认。
- 文件名映射、HTTP 200、单个 H1 和 no-overflow 均不足以关闭页面。

## 当前 16 个 BLOCKED 页面

| # | 页面 | 类别 / 当前结果 | 逐项原因 |
| ---: | --- | --- | --- |
| 8 | `account.html` | 404 | 公共账户业务未立项，无身份/会话/API；候选 /account 返回 404。 |
| 16 | `asn_residential.html` | 404 | 缺少可授权、可维护的家宽 ASN 权威数据与判定责任；候选 /asn/residential 返回 404。 |
| 25 | `browser-tools_legacy-firefox.html` | 200 合并页（无独立页） | 历史 Firefox 快照仅约定合并到 /browser-tools，无独立产品或重定向决定。 |
| 26 | `browser-tools_legacy-flash.html` | 200 合并页（无独立页） | Flash 已无真实浏览器检测语义；仅约定合并到 /browser-tools。 |
| 27 | `browser-tools_legacy-java.html` | 200 合并页（无独立页） | Java 插件式浏览器检测已无稳定语义；仅约定合并到 /browser-tools。 |
| 28 | `browser-tools_legacy-silverlight.html` | 200 合并页（无独立页） | Silverlight 已退出主流浏览器；仅约定合并到 /browser-tools。 |
| 72 | `knowledge_why-isp-ip-can-be-datacenter.html` | 404 | 内容来源/版权、独立 slug 与 SEO 去重未闭环；候选路由返回 404。 |
| 77 | `login.html` | 404 | 公共登录与身份体系未立项；候选 /account/login 返回 404。 |
| 78 | `mcp.html` | 404 | MCP 鉴权、审计、限额与工具契约未定；候选 /mcp 返回 404。 |
| 80 | `native-ip-check.html` | 404 | 原生 IP 独立专题范围与现有实体页去重未定；候选路由返回 404。 |
| 87 | `proxy-vpn-check.html` | 404 | 代理/VPN 专题范围与现有检查页去重未定；候选路由返回 404。 |
| 88 | `proxy.html` | 404 | 代理评价缺审核、申诉、披露与附件安全模型；候选路由返回 404。 |
| 89 | `proxy_board.html` | 404 | 代理榜单缺商业披露、样本与纠错模型；候选路由返回 404。 |
| 90 | `proxy_complain.html` | 404 | 投诉缺身份核验、证据安全与审核流程；候选路由返回 404。 |
| 91 | `residential-ip-check.html` | 404 | 住宅判定缺批准的数据源与规则，不能由 ASN 推断；候选路由返回 404。 |
| 105 | `vps.html` | 404 | VPS 推荐缺商业合同、排序披露与审核模型；候选 /vps 返回 404。 |

## 可直接复用的既有证据

- 108 页母版路径/初版矩阵：
  `docs/evidence/cleanip-v2-vue-deployment-20261203/PAGE_ROUTE_MATRIX.md`
- 147 项母版资源 ZIP 校验与公网加载：
  `resource-audit.json`、`PUBLIC_RESOURCE_LOAD.json`
- 公网 Build、核心页面、地图资源与 Basic Auth：
  `PUBLIC_VERIFICATION.json`、`DEPLOYMENT_MANIFEST.json`
- 105 路由 × 6 视口结构矩阵：`LOCAL_BROWSER_MATRIX.json`
- 61 项历史业务/交互矩阵：
  `docs/evidence/ipscopes-v2-page-completion-20261125/business/report.json`
- 既有视觉异常专项：
  `docs/reports/ipscopes-v2-visual-gap-assessment-20261128.md`
- 母版真实接口与 864 次静态回归：
  `IPScopes_V2/V2验收报告/全站回归数据.json`、`真实接口实测.json`

这些证据可复用为“部署完整性、资源完整性、真实业务链、旧视觉异常”输入，但都不能替代
当前 108 页对母版的最终视觉和交互等价验收。

## 修复优先级

1. **P1**：首页、IP 详情、Assessment、ASN/BGP、DNS/WHOIS、Check、Status、
   Traffic/Network、Visitors、Tools 等核心入口先做母版 DOM/模块对齐，再接真实业务。
2. **P1**：完成 IPAtlas 数据库和生产数据源验收；解除评分/历史/覆盖度 Unknown。
3. **P2**：平台页与 Claude/Knowledge 内容页逐页恢复母版标题、模块、说明和交互。
4. **P2**：逐项作出账号、MCP、住宅、代理/VPN、VPS、代理评价等产品决策。
5. **P3**：重复 canonical、legacy 浏览器快照、sitemap/辅助页按明确 canonical/redirect
   策略收口，不伪造独立页。
6. 修复 `/advertise` 水合前表单可操作问题，并把视觉/模块等价纳入发布门禁。

## 边界

- 本轮未修改业务代码、数据库、DNS、Cloudflare、Nginx 或生产 release。
- 3912 的页面只读公网复核受 Basic Auth 约束；为完成 108 页全量核验，使用了与 3912
  完全相同的不可变 release 归档，并先核对 Build ID 与归档 SHA-256。
- 相似度数值来自 DOM 可见文本/标题/类名，仅用于发现差异；视觉结论另以桌面前屏截图
  和代表页面人工并排检查支撑。
- 最终状态：`AUDIT_COMPLETE`、`FULL_SITE_COMPLETE=FALSE`、
  `WAITING_INDEPENDENT_REVIEW`。
