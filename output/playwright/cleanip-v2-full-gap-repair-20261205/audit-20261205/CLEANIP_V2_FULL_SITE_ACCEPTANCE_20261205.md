# CleanIP V2 全站差距修复与验收 · 本地阶段报告

## 结论

`FULL_SITE_COMPLETE=FALSE`

本轮完成了可独立验证的基础设施和交互修复，但仍有 16 个负责人决策阻断页、
40 个文本相似度低于 0.3 的页面，以及 3912
环境不可达导致的部署/线上验收缺口，因此不能宣布全站完成。

## 已完成

- 建立独立 Git worktree：`/home/ubuntu/worktrees/cleanip-v2-full-site-acceptance-20261205/ipscopes`，保留审计 commit `dffc328` 基线与既有迁移差异。
- 当前 3912 Build ID `58baab18-0670-4671-af1b-289868c89543` 对应的原始
  Release 与源码保护包 SHA-256 保持可用。
- 修复 Nuxt 运行时数据库变量别名：同时识别 `NUXT_IPATLAS_*` 与既有
  `IPATLAS_DB_*`，不在日志或客户端暴露凭据。
- IPAtlas 真实查询、实体历史、位置历史与受控重启保留已验证。
- 服务状态中心接回测试数据库并执行真实 51 服务探测；当前结果为
  41 正常、1 degraded、1 partial、1 maintenance、7 Unknown。
- `/traffic` 与 `/network` 使用独立页面身份；Traffic 范围切换与真实数据验证通过。
- `/en/visitors` 返回 200。
- `/advertise` 在 JavaScript 关闭时表单控件全部禁用，水合前不可提交。
- Traffic/Network 参考运行时补齐标题品牌、遥测心跳、观察请求与 token 首次竞态的
  受控兼容；未伪造业务数据。
- 未接入的聊天/AI 浮层在参考运行时中移除，避免 401 和虚假可用控件。
- 原生参考路由浏览器门禁：87/87 PASS。
- 英文真 URL：84/84 PASS；`/en/network`、`/en/traffic` 使用英文母版，
  `/en/visitors` 返回 200。
- 业务交互矩阵：62/62 PASS。
- 108 页双视口截图：216 张当前页 + 216 张母版页。

## 108 页审计

- 路由可访问：92
- BLOCKED：16
- 路由错误：0
- 内容级 404：0
- 页面级横向溢出：0
- 文本中位相似度：0.5044
- 文本相似度 <0.3：40
- 文本相似度 <0.5：53

## 16 个 BLOCKED 页面

| # | 页面 | 当前路由 | 处置 |
| ---: | --- | --- | --- |
| 8 | `account.html` | `/account` | 公共账户身份、会话与 API 未立项。 |
| 16 | `asn_residential.html` | `/asn/residential` | 缺少获批的家宽 ASN 权威数据和判定责任。 |
| 25 | `browser-tools_legacy-firefox.html` | `/browser-tools` | 按既有 OD-18/D3=U0 合并到 /browser-tools。 |
| 26 | `browser-tools_legacy-flash.html` | `/browser-tools` | 按既有 OD-18/D3=U0 合并到 /browser-tools。 |
| 27 | `browser-tools_legacy-java.html` | `/browser-tools` | 按既有 OD-18/D3=U0 合并到 /browser-tools。 |
| 28 | `browser-tools_legacy-silverlight.html` | `/browser-tools` | 按既有 OD-18/D3=U0 合并到 /browser-tools。 |
| 72 | `knowledge_why-isp-ip-can-be-datacenter.html` | `/knowledge/why-isp-ip-can-be-datacenter` | 内容版权、独立 slug 与 SEO 去重未闭环。 |
| 77 | `login.html` | `/account/login` | 公共登录与身份体系未立项。 |
| 78 | `mcp.html` | `/mcp` | MCP 鉴权、审计、限额与工具契约未确定。 |
| 80 | `native-ip-check.html` | `/native-ip-check` | 原生 IP 专题范围与现有实体页去重未确定。 |
| 87 | `proxy-vpn-check.html` | `/proxy-vpn-check` | 代理/VPN 专题范围与现有检查页去重未确定。 |
| 88 | `proxy.html` | `/proxy/reviews` | 代理评价审核、申诉、披露和附件安全模型未确定。 |
| 89 | `proxy_board.html` | `/proxy/board` | 代理榜单商业披露、样本和纠错模型未确定。 |
| 90 | `proxy_complain.html` | `/proxy-complaints` | 投诉身份核验、证据安全和审核流程未确定。 |
| 91 | `residential-ip-check.html` | `/residential-ip-check` | 住宅判定缺少获批数据源和规则，不能由 ASN 推断。 |
| 105 | `vps.html` | `/vps` | VPS 推荐商业合同、排序披露和审核模型未确定。 |

## 外部阻塞与未完成

1. 当前执行环境访问 `158.220.75.243:3912` 与 SSH 22 端口均超时，无法部署或实测 3912。
2. Cloudflare 优选 IP 快照路径不存在；`/api/cloudflare/preferred-ips` 保持结构化 503
   `snapshot_missing`，Speedtest 页面明确显示降级。未访问或修改 Cloudflare 账户配置。
3. `/outbound` 的外部目标 404/连接失败属于真实探测结果，不是应用伪成功。
4. 仍有 40 页低于 0.3 文本相似度，不能按“页面可访问”标记完成。
5. 本轮未 commit、未 push、未部署、未修改生产数据库/DNS/CDN/Cloudflare。

## 本地构建

- `npm run build:nuxt`：PASS
- Build ID：`176163a9-681f-4f6a-9886-e5c77b0df2b2`
- 构建文件：2,266 个，69 MB
- 本地构建实例 `127.0.0.1:3942` 冒烟：首页、Traffic、Network、英文 Visitors、
  Advertise、IP 详情、Assessment、Status、About、AI、Browser Tools HTTP2 均返回 200；
  Service Status 与 IPAtlas 历史在构建实例中可读取。
- 该 Build ID 未部署到 3912，不能替代线上 Build ID
  `58baab18-0670-4671-af1b-289868c89543`。

## 数据与持久化证据

- IP `8.8.8.8`：实体存在，历史时间线 555 条，位置历史 4 条；重启后仍可读取。
- 服务状态：51/51 fresh；历史起点 2026-09-30；当日聚合写入 51 行。
- 数据库凭据未写入报告、客户端或构建配置。

## 验证

- `npm run typecheck`：PASS
- 定向 Vitest：PASS
- 原生参考页浏览器：87/87 PASS
- 英文真 URL：84/84 PASS
- 业务交互矩阵：62/62 PASS
- 108 页矩阵：见 `GAP_MATRIX.md` / `GAP_MATRIX.csv`

## 回滚

- 源码前基线：Git commit `dffc3282ea014519133f73aa945e7c6ae8bb6045`。
- 当前隔离 worktree：`/home/ubuntu/worktrees/cleanip-v2-full-site-acceptance-20261205/ipscopes`。
- 3912 原 Release 安全副本：
  `/home/ubuntu/cleanip-v2-restore-bundle-20261203T113904Z/cleanip-v2-release.tar.gz`。
- 源码保护包：
  `/home/ubuntu/cleanip-v2-restore-bundle-20261203T113904Z/source-protection.tar.gz`。
