# CleanIP V2-05 全站页面还原差距修复报告

## 结论

`FULL_SITE_COMPLETE=FALSE`

本轮只处理既有审计中的 40 个低相似度条目，没有重新执行全站基线审计。

- 40/40 条目已有差异类型、影响范围、修复结果和证据路径。
- 40 条对应 24 条非阻断唯一路由和 12 条低相似度 BLOCKED 路由。
- 24 条非阻断唯一路由中：15 条文本相似度上升，5 条已完成结构和母版标题修复但仍有视觉细节待复核，4 条既有参考不可比。
- 18 个定向浏览器业务场景全部 PASS。
- 9 个相关 Vitest 文件共 162 项全部 PASS。
- TypeScript 检查 PASS。
- `npm run build:nuxt` PASS，Build ID `a5e7ca45-7c45-42c0-b998-6e8797ff2310`。
- 未部署 3912，未访问或修改生产环境、数据库、DNS、CDN、Cloudflare。
- 未执行 Git commit、push 或清理。

## 已完成修复

1. 统一 `DetectHero` 的母版层级：补充 `section-cleanip`、`container-cleanip`、`detect-hero__brand` 和品牌挂点。
2. 恢复低相似度页面可见母版 H1：Card、Check、Claude Status、Cloudflare、Geo、IPv6、Outbound、Status、Top 等。
3. ASN 详情新增基于实时数据的 `asn-hd` 身份摘要、元数据、类型标签和四项 KPI，同时保留 WHOIS、拓扑、历史和 IPAtlas 关系数据。
4. Status、Top、Visitors 接入母版 community 容器和标题结构，同时保留状态筛选、服务详情、排行切换、访客范围切换。
5. Claude Status 从通用 `PageHeader` 切换到共享母版 `DetectHero`，保留官方状态、自采样范围、组件与事件数据。
6. Check、IPv6、IP Leak 恢复母版可见标题和说明。
7. Headers 补回母版“这些信息有什么用？”说明模块，保留实时请求头与复制交互。
8. Card、Headers、IP Calc、IPv6、Outbound、UA Parser、Fingerprint、IP Leak 接入母版内容区类名。
9. Feedback 使用当前有效母版标题“反馈板”；既有本地 About 误归档不用于覆盖现有反馈表单。
10. 保留 IPAtlas、服务状态中心、真实 IP 情报、英文路由、实时浏览器检测和无数据/降级状态。

## 40 项结果

| 状态 | 条目数 | 含义 |
| --- | ---: | --- |
| `REPAIRED_IMPROVED` | 18 | 文本相似度较修复前上升；截图与交互已复核 |
| `REPAIRED_PENDING_REVIEW` | 5 | 结构/标题已修，仍有局部视觉细节待负责人验收 |
| `BLOCKED_DECISION` | 12 | 属于既有 16 个 BLOCKED 页面范围，未设计业务规则 |
| `REFERENCE_NOT_COMPARABLE` | 5 | 既有参考映射不成立，不能据此伪造还原结论 |

逐项记录见 [GAP_RESULTS.md](./GAP_RESULTS.md)、[GAP_RESULTS.csv](./GAP_RESULTS.csv) 和
[gap-results.json](./gap-results.json)。

## 仍未完成

### 视觉待复核

1. `/asn`：入口页尚未复现母版在当前出口结果下完整的 ASN / 号码段内容层级。
2. `/card`：配置区仍使用项目 `ResultCard` 包装，与母版的裸字段分组不完全一致。
3. `/fingerprint`：检测启动区和能力折叠模块顺序仍与母版不同。
4. `/ip-calc`：结果表保留了更明确的中英字段标签，与母版表头密度存在差异。
5. `/ua-parser`：字段标签和结果容器命名尚未完全统一到母版。

### 参考不可比

1. `feedback.html` / `correction.html`：本地 fixture 被误归档为 About 页面；已保留真实反馈表单和公开列表。
2. `detail.html`：fixture 是独立真实查询工具，不是 `/8.8.8.8` 动态详情母版。
3. `sitemap.html`：HTML 站点索引不是 `/sitemap.xml` XML 机器端点的视觉母版。
4. `样板索引.html`：复刻归档入口不是 `/tools` 产品页母版。

### BLOCKED

以下 16 个页面仍须负责人先完成业务、数据或合规决策：

`account.html`、`asn_residential.html`、`browser-tools_legacy-firefox.html`、
`browser-tools_legacy-flash.html`、`browser-tools_legacy-java.html`、
`browser-tools_legacy-silverlight.html`、
`knowledge_why-isp-ip-can-be-datacenter.html`、`login.html`、`mcp.html`、
`native-ip-check.html`、`proxy-vpn-check.html`、`proxy.html`、
`proxy_board.html`、`proxy_complain.html`、`residential-ip-check.html`、`vps.html`。

### 外部阻塞

- 3912 `158.220.75.243` 网络状态未恢复，本轮没有部署，也没有把本地构建当作线上完成。
- 本地环境中目标站点 favicon 和无障碍安全策略可产生外部 404 / `NotSameOrigin` 控制台消息；它们是真实外部失败，不是本页资源缺失。

## 验证证据

- 定向差距复核：[GAP_RESULTS.md](./GAP_RESULTS.md)
- 机器结果：[gap-results.json](./gap-results.json)
- 修复后截图：[current](./current)
- 母版截图：[reference](./reference)
- 业务回归：[V2-05 business report](../v2-05-business-20261205/report.md)
- Headers 追加回归：[headers report](../v2-05-business-headers-20261205/report.md)
- 新增回归测试：[cleanip-v2-low-similarity-repair.test.ts](../../../../tests/cleanip-v2-low-similarity-repair.test.ts)

## 复核结果

- 28 个非阻断条目的桌面/移动修复截图均已重新采集。
- 24 个非阻断唯一路由均为单 H1。
- 24 个非阻断唯一路由均无页面级横向溢出。
- 整改后页面无同源资源 4xx/5xx；Outbound 的控制台消息来自外部站点 favicon / 安全策略。

## 最终状态

```text
FULL_SITE_COMPLETE=FALSE
V2_05_REVIEWED=40/40
V2_05_UNIQUE_ROUTE_PRESENT=24
V2_05_IMPROVED=18 rows / 15 unique routes
V2_05_VISUAL_PENDING=5
V2_05_REFERENCE_NOT_COMPARABLE=5
BLOCKED_DECISION=12 of reviewed rows
DEPLOYMENT_3912=BLOCKED_NETWORK
GIT_WRITE=NONE
```
