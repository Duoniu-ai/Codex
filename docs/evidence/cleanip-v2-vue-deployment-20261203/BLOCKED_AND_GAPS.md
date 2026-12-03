# IPScopes_V2 未完成事项与阻断清单

> 本清单只记录实际阻断，不用“后续优化”掩盖未实现功能。

## BLOCKED

| 页面 | 阻断原因 | 需要决定 / 外部条件 |
| --- | --- | --- |
| `account.html`, `login.html` | 公共账号与身份系统未立项，无真实 API | 账号体系、隐私、会话与权限决策 |
| `asn_residential.html` | 缺少可授权的家宽 ASN 权威数据与更新责任 | 数据源、许可、更新策略 |
| `knowledge_why-isp-ip-can-be-datacenter.html` | 内容来源、版权与独立 slug 策略未闭环 | 内容授权与 SEO 去重决定 |
| `mcp.html` | MCP 鉴权、审计、限额、工具契约未定 | MCP 产品与安全决策 |
| `native-ip-check.html` | 原生 IP 独立专题与现有实体页去重未定 | 专题范围与 canonical |
| `proxy-vpn-check.html` | 代理/VPN 专题范围与现有检查页去重未定 | 专题范围与 canonical |
| `proxy.html`, `proxy_board.html`, `proxy_complain.html` | 评价、红黑榜、投诉缺少审核、申诉、披露和附件安全模型 | 商业、法务、审核决策 |
| `residential-ip-check.html` | 住宅判定缺少已批准独立数据源，禁止由 ASN 推断 | 住宅数据源与判定规则 |
| `vps.html` | 商业合同、排序披露与审核模型未定 | 商务与合作披露 |
| `browser-tools_legacy-firefox.html`, `browser-tools_legacy-flash.html`, `browser-tools_legacy-java.html`, `browser-tools_legacy-silverlight.html` | 产品决定仅合并到现代浏览器工具目录，不建立历史兼容重复页 | 仅在未来明确兼容入口决策后处理 |

## PARTIAL

- 当前授权范围内 PARTIAL 为 0 个。
- `network.html` / `traffic.html` 由 Pulse 的实际数据面承接，不另建语义不同的独立产品页。
- 4 个 legacy browser-tools 快照合并到现代浏览器工具目录，不创建历史兼容产品页。
- `sitemap.html` 不建 HTML 产品页，唯一产品入口为 Sitemap XML。

## 环境依赖与 NOT_VERIFIED

- 隔离构建未配置 `IPATLAS_DB_PASS`，数据库持久化/历史健康结论不可验证；页面与 API 必须显示降级。
- 隔离构建缺少 Cloudflare 优选 IP 快照，`/api/cloudflare/preferred-ips` 返回结构化 503；页面显示不可用，不伪造优选节点。
- 外部站点 favicon、平台可达性、地图瓦片和上游 API 受网络策略影响；失败结果以真实状态显示。
- 生产部署、外网访问、Cloudflare/DNS 变更未执行。

## 风险

- V2 字体、Font Awesome Pro、第三方 Logo/旗帜/地图素材的再分发许可仍沿用历史 `WBS-GOV-003 PARTIAL`，未因本地代码接入而自动闭合。
- 完整业务验收需要数据库、上游 Provider 与发布许可环境，当前本地隔离结果不能扩大为生产 NO-GO 解除。
