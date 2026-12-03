# IPScopes_V2 页面功能与 API 映射

> 本表以指定目录实际 HTML 和 IPScopes 现行业务代码为准。页面有静态营销内容不代表存在伪造业务数据；所有动态结果必须来自 API、浏览器实测或本地计算。
> 当前 92 个授权页面完成，16 个页面阻断；其中 62 个源页面条目（54 个唯一路由）接入真实业务数据、浏览器本地检测或明确 API 状态，静态内容页不伪造动态结果。

| # | 页面 | 业务功能 | 真实 API / 服务 | 关键数据字段 | 当前实现 |
| ---: | --- | --- | --- | --- | --- |
| 1 | `1.1.1.1.html` | 现有 IP 详情聚合情报、风险/纯净度、地理、ASN/BGP/RPKI 与历史；真实字段/降级语义须保留 | `/api/intel/profile`, `/api/intel/ip`, `/api/intel/internetdb` | ASN/BGP/RPKI | PASS |
| 2 | `43.139.19.236_assessment.html` | 现有 Assessment 风险模型、证据矩阵、建议、轨迹与真实 IP 情报 | `/api/intel/profile` (`score`, `riskVerdicts`, `scenarioFit`) | Assessment | PASS |
| 3 | `8.8.8.8.html` | 现有 IP 详情聚合情报、风险/纯净度、地理、ASN/BGP/RPKI 与历史；真实字段/降级语义须保留 | `/api/intel/profile`, `/api/intel/ip`, `/api/intel/internetdb` | ASN/BGP/RPKI | PASS |
| 4 | `AS15169.html` | 现有 ASN 详情、前缀、BGP/RPKI、PeeringDB/IXP、历史与关系字段 | `/api/intel/asn`, `/api/intel/bgp`, `/api/intel/relations` | ASN, BGP/RPKI, PeeringDB/IXP | PASS |
| 5 | `AS4134.html` | 现有 ASN 详情、前缀、BGP/RPKI、PeeringDB/IXP、历史与关系字段 | `/api/intel/asn`, `/api/intel/bgp`, `/api/intel/relations` | ASN, BGP/RPKI, PeeringDB/IXP | PASS |
| 6 | `ROOT.html` | 现有首页访客出口、IP 情报、评分、地图和监测；不得以静态 V2 快照覆盖真实状态 | `/api/intel/profile`, IPv4 / IPv6 echo endpoints, browser-local probes, `/api/live/online` | 见业务说明 | PASS |
| 7 | `about.html` | 真实静态内容与站点壳配置；无业务写入或虚构实时数据 | Static content; `/api/site-config` shell config | 见业务说明 | PASS |
| 8 | `account.html` | 公共账户业务未立项，无真实数据/API 可接 | No dynamic business API identified | API | BLOCKED |
| 9 | `advertise.html` | 现有广告申请与后台广告配置；不得使用虚构受众统计 | `/api/pulse/traffic`, `/api/advertise/search-stats` | 见业务说明 | PASS |
| 10 | `ai.html` | AI 平台入口与适用性说明，实际实时检测由对应平台页及 Claude 检测页执行 | Static platform directory; no live measurement on this page | Claude | PASS |
| 11 | `aliexpress.html` | 现有平台环境/适用性判断、真实 IP 情报与平台阈值；不得宣称官方结论 | `/api/intel/profile`, browser-local platform reachability | 见业务说明 | PASS |
| 12 | `amazon.html` | 现有平台环境/适用性判断、真实 IP 情报与平台阈值；不得宣称官方结论 | `/api/intel/profile`, browser-local platform reachability | 见业务说明 | PASS |
| 13 | `asn-graph.html` | 现有 ASN/BGP/RPKI/PeeringDB 与历史数据能力，按现有 API 契约展示 | `/api/intel/asn`, `/api/intel/bgp`, `/api/intel/relations` | ASN/BGP/RPKI/PeeringDB, API | PASS |
| 14 | `asn-history.html` | 现有 ASN/BGP/RPKI/PeeringDB 与历史数据能力，按现有 API 契约展示 | `/api/intel/asn`, `/api/intel/bgp`, `/api/intel/relations` | ASN/BGP/RPKI/PeeringDB, API | PASS |
| 15 | `asn.html` | 现有 ASN/BGP/RPKI/PeeringDB 与历史数据能力，按现有 API 契约展示 | `/api/intel/asn`, `/api/intel/bgp`, `/api/intel/relations` | ASN/BGP/RPKI/PeeringDB, API | PASS |
| 16 | `asn_residential.html` | 家宽 ASN 权威数据与更新责任未定，不能用静态名录冒充事实 | `/api/intel/asn`, `/api/intel/bgp`, `/api/intel/relations` | ASN | BLOCKED |
| 17 | `assessment.html` | 现有 Assessment 风险模型、证据矩阵、建议、轨迹与真实 IP 情报 | `/api/intel/profile` (`score`, `riskVerdicts`, `scenarioFit`) | Assessment | PASS |
| 18 | `browser-tools.html` | 现有 `/tools` 与浏览器本地检测页的聚合入口 | Browser APIs through linked `/browser-tools/*` pages | tools | PASS |
| 19 | `browser-tools_clientrects.html` | 浏览器本地实时检测；仅展示当前浏览器可观测字段，无法观测项保持 Unknown | Browser APIs: DOM, CSS media queries, Resource Timing, content-filter bait elements and Geolocation permission | Unknown | PASS |
| 20 | `browser-tools_content-filters.html` | 浏览器本地实时检测；仅展示当前浏览器可观测字段，无法观测项保持 Unknown | Browser APIs: DOM, CSS media queries, Resource Timing, content-filter bait elements and Geolocation permission | Unknown | PASS |
| 21 | `browser-tools_css.html` | 浏览器本地实时检测；仅展示当前浏览器可观测字段，无法观测项保持 Unknown | Browser APIs: DOM, CSS media queries, Resource Timing, content-filter bait elements and Geolocation permission | Unknown | PASS |
| 22 | `browser-tools_extensions.html` | 浏览器本地实时检测；仅展示当前浏览器可观测字段，无法观测项保持 Unknown | Browser APIs: DOM, CSS media queries, Resource Timing, content-filter bait elements and Geolocation permission | Unknown | PASS |
| 23 | `browser-tools_geolocation.html` | 浏览器本地实时检测；仅展示当前浏览器可观测字段，无法观测项保持 Unknown | Browser APIs: DOM, CSS media queries, Resource Timing, content-filter bait elements and Geolocation permission | Unknown | PASS |
| 24 | `browser-tools_http2.html` | 浏览器本地实时检测；仅展示当前浏览器可观测字段，无法观测项保持 Unknown | Browser APIs: DOM, CSS media queries, Resource Timing, content-filter bait elements and Geolocation permission | Unknown | PASS |
| 25 | `browser-tools_legacy-firefox.html` | V2 工具索引回退内容；应合并到当前 `/tools`，不建重复页 | Browser APIs: DOM, CSSOM, Resource Timing, Geolocation where permitted | tools | BLOCKED |
| 26 | `browser-tools_legacy-flash.html` | V2 工具索引回退内容；应合并到当前 `/tools`，不建重复页 | Browser APIs: DOM, CSSOM, Resource Timing, Geolocation where permitted | tools | BLOCKED |
| 27 | `browser-tools_legacy-java.html` | V2 工具索引回退内容；应合并到当前 `/tools`，不建重复页 | Browser APIs: DOM, CSSOM, Resource Timing, Geolocation where permitted | tools | BLOCKED |
| 28 | `browser-tools_legacy-silverlight.html` | V2 工具索引回退内容；应合并到当前 `/tools`，不建重复页 | Browser APIs: DOM, CSSOM, Resource Timing, Geolocation where permitted | tools | BLOCKED |
| 29 | `card.html` | 现有 `/api/card/view`、动态 SVG、主题/宽度/语言/IP 选择与真实字段账本 | `/api/card/view`, `/api/intel/profile` | api/card/view, SVG | PASS |
| 30 | `cf-best-ip.html` | 现有 Cloudflare 环境检测与 Speedtest 能力；优选 IP 不另立承诺 | `/api/cloudflare/probe`, `/api/cloudflare/preferred-ips`, `/cdn-cgi/trace` | Cloudflare, Speedtest | PASS |
| 31 | `changelog.html` | 真实静态内容与站点壳配置；无业务写入或虚构实时数据 | Static content; `/api/site-config` shell config | 见业务说明 | PASS |
| 32 | `check.html` | 现有 `/api/intel/profile`、11 步浏览器/网络检测、问题清单与导出 | `/api/intel/profile`, `/api/intel/batch`, browser-local probes | api/intel/profile | PASS |
| 33 | `claude.html` | 现有 Claude 场景内容/平台判断；不得伪造官方封禁或地区结论 | `/api/intel/profile`, `/api/claude/status`, browser-local probes | Claude | PASS |
| 34 | `claude_china.html` | 双语 Claude 专题指南；提供真实排查路径并链接到现有实时检测页，不伪造平台官方结论 | Static article; links to `/claude` live check, `/ip-leak`, `/check` and related tools | Claude | PASS |
| 35 | `claude_claudecode.html` | 双语 Claude 专题指南；提供真实排查路径并链接到现有实时检测页，不伪造平台官方结论 | Static article; links to `/claude` live check, `/ip-leak`, `/check` and related tools | Claude | PASS |
| 36 | `claude_errors.html` | 双语 Claude 专题指南；提供真实排查路径并链接到现有实时检测页，不伪造平台官方结论 | Static article; links to `/claude` live check, `/ip-leak`, `/check` and related tools | Claude | PASS |
| 37 | `claude_identity.html` | 双语 Claude 专题指南；提供真实排查路径并链接到现有实时检测页，不伪造平台官方结论 | Static article; links to `/claude` live check, `/ip-leak`, `/check` and related tools | Claude | PASS |
| 38 | `claude_ipv6.html` | 双语 Claude 专题指南；提供真实排查路径并链接到现有实时检测页，不伪造平台官方结论 | Static article; links to `/claude` live check, `/ip-leak`, `/check` and related tools | Claude | PASS |
| 39 | `claude_login.html` | 双语 Claude 专题指南；提供真实排查路径并链接到现有实时检测页，不伪造平台官方结论 | Static article; links to `/claude` live check, `/ip-leak`, `/check` and related tools | Claude | PASS |
| 40 | `claude_site.html` | 双语 Claude 专题指南；提供真实排查路径并链接到现有实时检测页，不伪造平台官方结论 | Static article; links to `/claude` live check, `/ip-leak`, `/check` and related tools | Claude | PASS |
| 41 | `claude_status.html` | 现有 Claude 状态来源/时间语义；不得用旧快照冒充实时 | `/api/services/status`, `/api/claude/status` | Claude | PASS |
| 42 | `cloudflare.html` | 现有 Cloudflare 环境、Turnstile/网络观测与真实风险状态 | `/api/cloudflare/probe`, `/api/cloudflare/preferred-ips`, `/cdn-cgi/trace` | Cloudflare, Turnstile/ | PASS |
| 43 | `codex.html` | 复用现有平台环境/风险检测，不宣称 Codex 独立产品或官方判定 | `/api/intel/profile`, browser-local platform reachability | Codex | PASS |
| 44 | `correction.html` | 现有反馈流程；不得复用管理员认证或伪造提交成功 | `/api/feedback` | 见业务说明 | PASS |
| 45 | `detail.html` | 现有搜索实体识别后跳转 IP/ASN/Domain/CIDR 真实页面 | No dynamic business API identified | IP/ASN/Domain/CIDR | PASS |
| 46 | `dns-leak-test.html` | 现有 DNS/WebRTC/IPv6/时区泄漏本地检测能力与真实不可测状态 | `/api/intel/dns`, `/api/intel/whois`, `/api/rdomains/:ip` | DNS/WebRTC/IPv6/ | PASS |
| 47 | `dns-tools.html` | 现有 DNS 查询/DoH 结果；Passive DNS History 无数据源 | `/api/intel/dns`, `/api/intel/whois`, `/api/rdomains/:ip` | DNS, DoH, Passive, DNS, History | PASS |
| 48 | `ebay.html` | 现有平台环境/适用性判断、真实 IP 情报与平台阈值；不得宣称官方结论 | `/api/intel/profile`, browser-local platform reachability | 见业务说明 | PASS |
| 49 | `facebook.html` | 现有平台环境/适用性判断、真实 IP 情报与平台阈值；不得宣称官方结论 | `/api/intel/profile`, browser-local platform reachability | 见业务说明 | PASS |
| 50 | `faq.html` | 真实静态内容与站点壳配置；无业务写入或虚构实时数据 | Static content; `/api/site-config` shell config | 见业务说明 | PASS |
| 51 | `feedback.html` | 现有反馈流程；不得复用管理员认证或伪造提交成功 | `/api/feedback` | 见业务说明 | PASS |
| 52 | `fingerprint.html` | 现有 8 维浏览器本地指纹计算；不生成假哈希、不上传原始指纹 | No dynamic business API identified | 见业务说明 | PASS |
| 53 | `gemini.html` | 现有平台环境/适用性判断、真实 IP 情报与平台阈值；不得宣称官方结论 | `/api/intel/profile`, browser-local platform reachability | 见业务说明 | PASS |
| 54 | `geo.html` | 现有多源 IP 地理比较与真实冲突/缺失语义 | `/api/intel/geo`, `/api/intel/geo-recent` | 见业务说明 | PASS |
| 55 | `headers.html` | 现有请求头读取能力；不得冒充 TLS/HTTP2 连接指纹 | No dynamic business API identified | TLS/HTTP2 | PASS |
| 56 | `index.html` | 现有首页访客出口、IP 情报、评分、地图和监测；不得以静态 V2 快照覆盖真实状态 | `/api/intel/profile`, IPv4 / IPv6 echo endpoints, browser-local probes, `/api/live/online` | 见业务说明 | PASS |
| 57 | `ip-calc.html` | 现有 IPv4/IPv6/CIDR 本地纯计算能力 | No dynamic business API identified | IPv4/IPv6/CIDR | PASS |
| 58 | `ip-risk-check.html` | 现有 Assessment 风险模型、证据矩阵、建议、轨迹与真实 IP 情报 | `/api/intel/profile`, `/api/intel/batch`, browser-local probes | Assessment | PASS |
| 59 | `ip-types.html` | IP 类型与评分规则说明；数值与证据通过现有 IP 档案 API 展示 | Static rule content; linked `/api/intel/profile` (`score`, `riskVerdicts`, `scenarioFit`) | API | PASS |
| 60 | `ipv6.html` | 现有 IPv4/IPv6 双栈与连通性检测；不可测保持 Unknown | `/api/intel/profile`, `/api/intel/batch`, browser-local probes | IPv4/IPv6, Unknown | PASS |
| 61 | `knowledge.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 62 | `knowledge_bgp-asn-routing-explained.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 63 | `knowledge_dns-resolution-walkthrough.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 64 | `knowledge_how-to-find-my-public-ip.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 65 | `knowledge_ipv6-complete-guide.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 66 | `knowledge_native-ip-vs-broadcast-ip.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 67 | `knowledge_private-ip-and-gateway.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 68 | `knowledge_public-dns-resolvers.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 69 | `knowledge_vpn-tracing-and-anti-tracking.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 70 | `knowledge_why-13-root-nameservers.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 71 | `knowledge_why-ai-tools-ban-your-ip.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 72 | `knowledge_why-isp-ip-can-be-datacenter.html` | 现有双语知识内容/SEO；不接动态情报数据时不得填充伪值 | Static content; `/api/site-config` shell config | SEO | BLOCKED |
| 73 | `knowledge_why-some-ips-have-no-asn.html` | 双语知识内容与 SEO；动态查询通过文中链接进入现有 IP / DNS / ASN / 工具页 | Static content; related tool links only; `/api/site-config` shell config | SEO, DNS, ASN | PASS |
| 74 | `lazada.html` | 现有平台环境/适用性判断、真实 IP 情报与平台阈值；不得宣称官方结论 | `/api/intel/profile`, browser-local platform reachability | 见业务说明 | PASS |
| 75 | `leak.html` | 现有 DNS/WebRTC/IPv6/时区泄漏本地检测能力与真实不可测状态 | No dynamic business API identified | DNS/WebRTC/IPv6/ | PASS |
| 76 | `leak_guide.html` | 泄漏检测技术说明；检测能力由 `/ip-leak` 使用真实浏览器与网络探测承接 | Static guide; `/ip-leak`, `/check`, `/my-ip` | ip-leak | PASS |
| 77 | `login.html` | 公共登录身份系统未立项，无真实业务能力 | No dynamic business API identified | 见业务说明 | BLOCKED |
| 78 | `mcp.html` | MCP 工具、鉴权、审计与限额未定，不得暴露内部 API | No dynamic business API identified | MCP, API | BLOCKED |
| 79 | `my-ip.html` | 现有访客出口 IP、Geo/ASN 与请求头能力 | No dynamic business API identified | Geo/ASN | PASS |
| 80 | `native-ip-check.html` | 原生 IP 专题结论依赖现有 IP 情报；独立页范围未决 | `/api/intel/profile`, `/api/intel/batch`, browser-local probes | 见业务说明 | BLOCKED |
| 81 | `net-check.html` | 现有网络/Ping/Trace/多地区检测；Trace 安全门禁仍开放；规范路由 `/netcheck` | `/api/intel/profile`, `/api/intel/batch`, browser-local probes | Ping/Trace/, Trace | PASS |
| 82 | `network.html` | 现有 Pulse 仅部分相邻能力；全球网络图层与事件语义未定 | `/api/pulse/traffic`, `/api/pulse/outages`, `/api/pulse/anomalies` | Pulse | PASS |
| 83 | `openai.html` | 现有 OpenAI 平台适用性与真实 IP 情报 | `/api/intel/profile`, browser-local platform reachability | OpenAI | PASS |
| 84 | `outbound.html` | 现有出口/分流检测；外部失败需如实显示 | `/api/intel/profile`, `/api/intel/batch`, browser-local probes | 见业务说明 | PASS |
| 85 | `partners.html` | 真实静态内容与站点壳配置；无业务写入或虚构实时数据 | Static content; `/api/site-config` shell config | 见业务说明 | PASS |
| 86 | `privacy.html` | 真实静态内容与站点壳配置；无业务写入或虚构实时数据 | Static content; `/api/site-config` shell config | 见业务说明 | PASS |
| 87 | `proxy-vpn-check.html` | 相关 IP/风险能力存在；代理/VPN 独立专题范围未定 | `/api/intel/profile`, `/api/intel/batch`, browser-local probes | IP/, VPN | BLOCKED |
| 88 | `proxy.html` | 评价/红黑榜/投诉缺少审核、申诉、披露与附件安全模型 | No dynamic business API identified | 见业务说明 | BLOCKED |
| 89 | `proxy_board.html` | 评价/红黑榜/投诉缺少审核、申诉、披露与附件安全模型 | No dynamic business API identified | 见业务说明 | BLOCKED |
| 90 | `proxy_complain.html` | 评价/红黑榜/投诉缺少审核、申诉、披露与附件安全模型 | No dynamic business API identified | 见业务说明 | BLOCKED |
| 91 | `residential-ip-check.html` | 住宅判定依赖未决数据源；不得由现有 ASN 字段推断 | `/api/intel/profile`, `/api/intel/batch`, browser-local probes | ASN | BLOCKED |
| 92 | `scoring.html` | IP 类型与评分规则说明；数值与证据通过现有 IP 档案 API 展示 | Static rule content; linked `/api/intel/profile` (`score`, `riskVerdicts`, `scenarioFit`) | API | PASS |
| 93 | `shopee.html` | 现有平台环境/适用性判断、真实 IP 情报与平台阈值；不得宣称官方结论 | `/api/intel/profile`, browser-local platform reachability | 见业务说明 | PASS |
| 94 | `sitemap.html` | 动态 XML sitemap；不建立语义重复的 HTML sitemap 产品页 | Nuxt dynamic `/sitemap.xml` | XML, sitemap, HTML, sitemap | PASS |
| 95 | `spam-test.html` | 现有 DNSBL/邮件信誉真实查询；未接入列表保持 Unknown | `/api/intel/profile`, `/api/intel/batch`, browser-local probes | DNSBL/, Unknown | PASS |
| 96 | `speedtest.html` | 现有测速能力、节点与测量方向；未测量不显示数值 | No dynamic business API identified | 见业务说明 | PASS |
| 97 | `status.html` | 现有服务状态 API、时间窗与历史来源 | `/api/services/status`, `/api/claude/status` | API | PASS |
| 98 | `temu.html` | 现有平台环境/适用性判断、真实 IP 情报与平台阈值；不得宣称官方结论 | `/api/intel/profile`, browser-local platform reachability | 见业务说明 | PASS |
| 99 | `terms.html` | 真实静态内容与站点壳配置；无业务写入或虚构实时数据 | Static content; `/api/site-config` shell config | 见业务说明 | PASS |
| 100 | `tiktok.html` | 现有平台环境/适用性判断、真实 IP 情报与平台阈值；不得宣称官方结论 | No dynamic business API identified | 见业务说明 | PASS |
| 101 | `top.html` | 现有 `/api/rank` 聚合；空榜、K 门限和去重必须真实 | `/api/rank`, `/api/rank-ip-country` | api/rank | PASS |
| 102 | `traffic.html` | 现有 Pulse/广告数据与全站查询统计语义不等价 | `/api/pulse/traffic`, `/api/pulse/outages`, `/api/pulse/anomalies` | Pulse/ | PASS |
| 103 | `ua-parser.html` | 现有本地 User-Agent 解析；不推断未提供字段 | No dynamic business API identified | User-Agent | PASS |
| 104 | `visitors.html` | 现有 Nearby/Wall/Pulse 为不同匿名面；访客聚合与保留未定 | `/api/nearby`, `/api/nearby/map`, `/api/nearby/wall`, `/api/live/online` | Nearby/Wall/Pulse | PASS |
| 105 | `vps.html` | VPS 推荐缺少商业合同、排序披露和审核模型 | No dynamic business API identified | VPS | BLOCKED |
| 106 | `webrtc-leak-test.html` | 现有 DNS/WebRTC/IPv6/时区泄漏本地检测能力与真实不可测状态 | No dynamic business API identified | DNS/WebRTC/IPv6/ | PASS |
| 107 | `whois.html` | 现有 `/api/intel/whois`、权威 RDAP 来源、字段 Unknown 与原始响应 | `/api/intel/dns`, `/api/intel/whois`, `/api/rdomains/:ip` | api/intel/whois, RDAP, Unknown | PASS |
| 108 | `样板索引.html` | 现有工具目录与通用查询；不暴露 V2 QA 或内部索引 | No dynamic business API identified | 见业务说明 | PASS |

## 数据诚实性规则

1. `true` 为明确命中，`false` 为明确非命中，`null / unknown / conflict` 表示本轮证据不足。
2. 无数据不能显示成阴性、正常或“未检测到风险”。
3. 浏览器不可见的扩展清单、平台官方判定和实时风控结论不得推测。
4. API 缺失、超时、降级和部分返回分别保留状态，不以空字符串或示例 IP 填充。
5. 同一 IP / ASN 使用唯一实体模板，不因多个静态快照建立重复业务页。
