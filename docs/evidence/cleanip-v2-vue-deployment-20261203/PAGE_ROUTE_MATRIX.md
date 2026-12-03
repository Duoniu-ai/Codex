# IPScopes_V2 全站页面清单

> 验收时间：2026-11-25（Asia/Singapore）<br>
> 输入目录：`/home/ubuntu/IPScopes/IPScopes_V2/cleanip-replica-v2`<br>
> 物理 HTML：108；canonical 身份：92；重复 canonical：13；无 canonical 辅助页：3。

## 状态汇总

| PASS | PARTIAL | BLOCKED | NOT_IMPLEMENTED | NOT_VERIFIED | FAIL |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 92 | 0 | 16 | 0 | 0 | 0 |

PASS 表示该行已完成当前路由承接、保留 V2 视觉结构、通过六视口浏览器矩阵；动态数据页还通过对应真实 API、加载/空数据/降级状态和页面交互验证。BLOCKED 仍由账号、授权、商业审核、MCP 或未批准数据源等业务决策阻断，不以静态占位页冒充完成。

当前汇总：页面 108；完成 92；部分完成 0；阻断 16；真实业务页 62（54 个唯一路由族）。

## 108 项页面清单

| # | 原始 HTML | canonical | 当前路由 / 路由族 | 类型 | V2 CSS | 实施状态 | 验收状态 |
| ---: | --- | --- | --- | --- | ---: | --- | --- |
| 1 | `1.1.1.1.html` | https://cleanip.io/1.1.1.1 | `/1.1.1.1` | DIRECT | 17 | PASS | PASS（六视口 + 页面功能） |
| 2 | `43.139.19.236_assessment.html` | https://cleanip.io/assessment | `/assessment?ip=8.8.8.8` | DIRECT | 24 | PASS | PASS（六视口 + 页面功能） |
| 3 | `8.8.8.8.html` | https://cleanip.io/8.8.8.8 | `/8.8.8.8` | DIRECT | 17 | PASS | PASS（六视口 + 页面功能） |
| 4 | `AS15169.html` | https://cleanip.io/AS15169 | `/asn/15169` | DIRECT | 21 | PASS | PASS（六视口 + 页面功能） |
| 5 | `AS4134.html` | https://cleanip.io/AS4134 | `/asn/4134` | DIRECT | 22 | PASS | PASS（六视口 + 页面功能） |
| 6 | `ROOT.html` | https://cleanip.io/ | `/` | DIRECT | 17 | PASS | PASS（六视口 + 页面功能） |
| 7 | `about.html` | https://cleanip.io/about | `/about` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 8 | `account.html` | https://cleanip.io/ | `无页 → /account 候选` | NO_DEDICATED_ROUTE | 17 | BLOCKED | BLOCKED |
| 9 | `advertise.html` | https://cleanip.io/advertise | `/advertise` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 10 | `ai.html` | https://cleanip.io/ai | `/ai` | SHARED_OR_MERGED | 16 | PASS | PASS（六视口 + 页面功能） |
| 11 | `aliexpress.html` | https://cleanip.io/aliexpress | `/aliexpress` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 12 | `amazon.html` | https://cleanip.io/amazon | `/amazon` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 13 | `asn-graph.html` | https://cleanip.io/asn-graph | `/asn/graph` | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 14 | `asn-history.html` | https://cleanip.io/asn-history | `/asn/history` | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 15 | `asn.html` | https://cleanip.io/asn | `/asn` | DIRECT | 28 | PASS | PASS（六视口 + 页面功能） |
| 16 | `asn_residential.html` | https://cleanip.io/asn/residential | `无页 → /asn/residential 候选` | NO_DEDICATED_ROUTE | 13 | BLOCKED | BLOCKED |
| 17 | `assessment.html` | https://cleanip.io/assessment | `/assessment` | DIRECT | 24 | PASS | PASS（六视口 + 页面功能） |
| 18 | `browser-tools.html` | https://cleanip.io/browser-tools | `/browser-tools` | SHARED_OR_MERGED | 14 | PASS | PASS（六视口 + 页面功能） |
| 19 | `browser-tools_clientrects.html` | https://cleanip.io/browser-tools/clientrects | `/browser-tools/clientrects` | NO_DEDICATED_ROUTE | 14 | PASS | PASS（六视口 + 页面功能） |
| 20 | `browser-tools_content-filters.html` | https://cleanip.io/browser-tools/content-filters | `/browser-tools/content-filters` | NO_DEDICATED_ROUTE | 15 | PASS | PASS（六视口 + 页面功能） |
| 21 | `browser-tools_css.html` | https://cleanip.io/browser-tools/css | `/browser-tools/css` | NO_DEDICATED_ROUTE | 15 | PASS | PASS（六视口 + 页面功能） |
| 22 | `browser-tools_extensions.html` | https://cleanip.io/browser-tools/extensions | `/browser-tools/extensions` | NO_DEDICATED_ROUTE | 15 | PASS | PASS（六视口 + 页面功能） |
| 23 | `browser-tools_geolocation.html` | https://cleanip.io/browser-tools/geolocation | `/browser-tools/geolocation` | NO_DEDICATED_ROUTE | 15 | PASS | PASS（六视口 + 页面功能） |
| 24 | `browser-tools_http2.html` | https://cleanip.io/browser-tools/http2 | `/browser-tools/http2` | NO_DEDICATED_ROUTE | 15 | PASS | PASS（六视口 + 页面功能） |
| 25 | `browser-tools_legacy-firefox.html` | https://cleanip.io/browser-tools | `无产品映射 → /browser-tools 合并` | SHARED_OR_MERGED | 14 | BLOCKED | BLOCKED |
| 26 | `browser-tools_legacy-flash.html` | https://cleanip.io/browser-tools | `无产品映射 → /browser-tools 合并` | SHARED_OR_MERGED | 14 | BLOCKED | BLOCKED |
| 27 | `browser-tools_legacy-java.html` | https://cleanip.io/browser-tools | `无产品映射 → /browser-tools 合并` | SHARED_OR_MERGED | 14 | BLOCKED | BLOCKED |
| 28 | `browser-tools_legacy-silverlight.html` | https://cleanip.io/browser-tools | `无产品映射 → /browser-tools 合并` | SHARED_OR_MERGED | 14 | BLOCKED | BLOCKED |
| 29 | `card.html` | https://cleanip.io/card | `/card` | DIRECT | 13 | PASS | PASS（六视口 + 页面功能） |
| 30 | `cf-best-ip.html` | https://cleanip.io/cloudflare | `/cloudflare` | SHARED_OR_MERGED | 15 | PASS | PASS（六视口 + 页面功能） |
| 31 | `changelog.html` | https://cleanip.io/about | `/changelog` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 32 | `check.html` | https://cleanip.io/check | `/check` | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 33 | `claude.html` | https://cleanip.io/claude | `/claude` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 34 | `claude_china.html` | https://cleanip.io/claude/china | `/claude/china` | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 35 | `claude_claudecode.html` | https://cleanip.io/claude/claudecode | `/claude/claudecode` | DIRECT | 12 | PASS | PASS（六视口 + 页面功能） |
| 36 | `claude_errors.html` | https://cleanip.io/claude/errors | `/claude/errors` | DIRECT | 13 | PASS | PASS（六视口 + 页面功能） |
| 37 | `claude_identity.html` | https://cleanip.io/claude/identity | `/claude/identity` | DIRECT | 13 | PASS | PASS（六视口 + 页面功能） |
| 38 | `claude_ipv6.html` | https://cleanip.io/claude/ipv6 | `/claude/ipv6` | DIRECT | 13 | PASS | PASS（六视口 + 页面功能） |
| 39 | `claude_login.html` | https://cleanip.io/claude/login | `/claude/login` | DIRECT | 12 | PASS | PASS（六视口 + 页面功能） |
| 40 | `claude_site.html` | https://cleanip.io/claude/site | `/claude/site` | DIRECT | 13 | PASS | PASS（六视口 + 页面功能） |
| 41 | `claude_status.html` | https://cleanip.io/claude/status | `/claude/status` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 42 | `cloudflare.html` | https://cleanip.io/cloudflare | `/cloudflare` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 43 | `codex.html` | https://cleanip.io/codex | `/codex` | SHARED_OR_MERGED | 16 | PASS | PASS（六视口 + 页面功能） |
| 44 | `correction.html` | https://cleanip.io/about | `/feedback` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 45 | `detail.html` | 无 | `/8.8.8.8` | SHARED_OR_MERGED | 5 | PASS | PASS（六视口 + 页面功能） |
| 46 | `dns-leak-test.html` | https://cleanip.io/dns-leak-test | `/ipleak`（旧 `/ip-leak` 301） | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 47 | `dns-tools.html` | https://cleanip.io/dns-tools | `/dns` | DIRECT | 17 | PASS | PASS（六视口 + 页面功能） |
| 48 | `ebay.html` | https://cleanip.io/ebay | `/ebay` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 49 | `facebook.html` | https://cleanip.io/facebook | `/facebook` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 50 | `faq.html` | https://cleanip.io/faq | `/faq` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 51 | `feedback.html` | https://cleanip.io/about | `/feedback` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 52 | `fingerprint.html` | https://cleanip.io/fingerprint | `/fingerprint` | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 53 | `gemini.html` | https://cleanip.io/gemini | `/gemini` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 54 | `geo.html` | https://cleanip.io/geo | `/geo` | DIRECT | 26 | PASS | PASS（六视口 + 页面功能） |
| 55 | `headers.html` | https://cleanip.io/headers | `/headers` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 56 | `index.html` | https://cleanip.io/ | `/` | DIRECT | 17 | PASS | PASS（六视口 + 页面功能） |
| 57 | `ip-calc.html` | https://cleanip.io/ip-calc | `/ip-calc` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 58 | `ip-risk-check.html` | https://cleanip.io/ip-risk-check | `/assessment` | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 59 | `ip-types.html` | https://cleanip.io/ip-types | `/ip-types` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 60 | `ipv6.html` | https://cleanip.io/ipv6 | `/ipv6` | DIRECT | 20 | PASS | PASS（六视口 + 页面功能） |
| 61 | `knowledge.html` | https://cleanip.io/knowledge | `/knowledge` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 62 | `knowledge_bgp-asn-routing-explained.html` | https://cleanip.io/knowledge/bgp-asn-routing-explained | `/knowledge/bgp-asn-routing-explained` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 63 | `knowledge_dns-resolution-walkthrough.html` | https://cleanip.io/knowledge/dns-resolution-walkthrough | `/knowledge/dns-resolution-walkthrough` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 64 | `knowledge_how-to-find-my-public-ip.html` | https://cleanip.io/knowledge/how-to-find-my-public-ip | `/knowledge/how-to-find-my-public-ip` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 65 | `knowledge_ipv6-complete-guide.html` | https://cleanip.io/knowledge/ipv6-complete-guide | `/knowledge/ipv6-complete-guide` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 66 | `knowledge_native-ip-vs-broadcast-ip.html` | https://cleanip.io/knowledge/native-ip-vs-broadcast-ip | `/knowledge/native-ip-vs-broadcast-ip` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 67 | `knowledge_private-ip-and-gateway.html` | https://cleanip.io/knowledge/private-ip-and-gateway | `/knowledge/private-ip-and-gateway` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 68 | `knowledge_public-dns-resolvers.html` | https://cleanip.io/knowledge/public-dns-resolvers | `/knowledge/public-dns-resolvers` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 69 | `knowledge_vpn-tracing-and-anti-tracking.html` | https://cleanip.io/knowledge/vpn-tracing-and-anti-tracking | `/knowledge/vpn-tracing-and-anti-tracking` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 70 | `knowledge_why-13-root-nameservers.html` | https://cleanip.io/knowledge/why-13-root-nameservers | `/knowledge/why-13-root-nameservers` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 71 | `knowledge_why-ai-tools-ban-your-ip.html` | https://cleanip.io/knowledge/why-ai-tools-ban-your-ip | `/knowledge/why-ai-tools-ban-your-ip` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 72 | `knowledge_why-isp-ip-can-be-datacenter.html` | https://cleanip.io/knowledge/why-isp-ip-can-be-datacenter | `无同 slug → /knowledge/why-isp-ip-can-be-datacenter` | NO_DEDICATED_ROUTE | 14 | BLOCKED | BLOCKED |
| 73 | `knowledge_why-some-ips-have-no-asn.html` | https://cleanip.io/knowledge/why-some-ips-have-no-asn | `/knowledge/why-some-ips-have-no-asn` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 74 | `lazada.html` | https://cleanip.io/lazada | `/lazada` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 75 | `leak.html` | https://cleanip.io/leak | `/ipleak`（旧 `/ip-leak` 301） | DIRECT | 17 | PASS | PASS（六视口 + 页面功能） |
| 76 | `leak_guide.html` | https://cleanip.io/leak/guide | `/leak/guide` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 77 | `login.html` | https://cleanip.io/ | `无页 → /account/login 候选` | NO_DEDICATED_ROUTE | 17 | BLOCKED | BLOCKED |
| 78 | `mcp.html` | https://cleanip.io/mcp | `无页 → /mcp 候选` | NO_DEDICATED_ROUTE | 14 | BLOCKED | BLOCKED |
| 79 | `my-ip.html` | https://cleanip.io/my-ip | `/my-ip` | DIRECT | 20 | PASS | PASS（六视口 + 页面功能） |
| 80 | `native-ip-check.html` | https://cleanip.io/native-ip-check | `相关页 → /native-ip-check 候选` | NO_DEDICATED_ROUTE | 16 | BLOCKED | BLOCKED |
| 81 | `net-check.html` | https://cleanip.io/net-check | `/netcheck` | DIRECT | 25 | PASS | PASS（六视口 + 页面功能） |
| 82 | `network.html` | https://cleanip.io/network | `/pulse` | SHARED_OR_MERGED | 13 | PASS | PASS（六视口 + 页面功能） |
| 83 | `openai.html` | https://cleanip.io/openai | `/openai` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 84 | `outbound.html` | https://cleanip.io/outbound | `/outbound` | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 85 | `partners.html` | https://cleanip.io/partners | `/partners` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 86 | `privacy.html` | https://cleanip.io/privacy | `/privacy` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 87 | `proxy-vpn-check.html` | https://cleanip.io/proxy-vpn-check | `相关页 → /proxy-vpn-check 候选` | NO_DEDICATED_ROUTE | 16 | BLOCKED | BLOCKED |
| 88 | `proxy.html` | https://cleanip.io/proxy | `无页 → /proxy/reviews 候选` | NO_DEDICATED_ROUTE | 15 | BLOCKED | BLOCKED |
| 89 | `proxy_board.html` | https://cleanip.io/proxy/board | `无页 → /proxy/board 候选` | NO_DEDICATED_ROUTE | 15 | BLOCKED | BLOCKED |
| 90 | `proxy_complain.html` | https://cleanip.io/proxy/complain | `无页 → /proxy-complaints 候选` | NO_DEDICATED_ROUTE | 14 | BLOCKED | BLOCKED |
| 91 | `residential-ip-check.html` | https://cleanip.io/residential-ip-check | `相关页 → /residential-ip-check 候选` | NO_DEDICATED_ROUTE | 16 | BLOCKED | BLOCKED |
| 92 | `scoring.html` | https://cleanip.io/scoring | `/scoring` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 93 | `shopee.html` | https://cleanip.io/shopee | `/shopee` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 94 | `sitemap.html` | 无 | `/sitemap.xml 为唯一承接，不建 HTML 产品页` | SHARED_OR_MERGED | 1 | PASS | PASS（六视口 + 页面功能） |
| 95 | `spam-test.html` | https://cleanip.io/spam-test | `/spamtest` | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 96 | `speedtest.html` | https://cleanip.io/speedtest | `/speedtest` | DIRECT | 13 | PASS | PASS（六视口 + 页面功能） |
| 97 | `status.html` | https://cleanip.io/status | `/status` | DIRECT | 13 | PASS | PASS（六视口 + 页面功能） |
| 98 | `temu.html` | https://cleanip.io/temu | `/temu` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 99 | `terms.html` | https://cleanip.io/privacy | `/terms` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 100 | `tiktok.html` | https://cleanip.io/tiktok | `/tiktok` | DIRECT | 15 | PASS | PASS（六视口 + 页面功能） |
| 101 | `top.html` | https://cleanip.io/top | `/top` | DIRECT | 14 | PASS | PASS（六视口 + 页面功能） |
| 102 | `traffic.html` | https://cleanip.io/traffic | `/pulse` | SHARED_OR_MERGED | 13 | PASS | PASS（六视口 + 页面功能） |
| 103 | `ua-parser.html` | https://cleanip.io/ua-parser | `/uaparser` | DIRECT | 13 | PASS | PASS（六视口 + 页面功能） |
| 104 | `visitors.html` | https://cleanip.io/visitors | `/visitors` | SHARED_OR_MERGED | 15 | PASS | PASS（六视口 + 页面功能） |
| 105 | `vps.html` | https://cleanip.io/vps | `无页 → /vps 候选` | NO_DEDICATED_ROUTE | 14 | BLOCKED | BLOCKED |
| 106 | `webrtc-leak-test.html` | https://cleanip.io/webrtc-leak-test | `/ipleak`（旧 `/ip-leak` 301） | DIRECT | 16 | PASS | PASS（六视口 + 页面功能） |
| 107 | `whois.html` | https://cleanip.io/whois | `/whois` | DIRECT | 17 | PASS | PASS（六视口 + 页面功能） |
| 108 | `样板索引.html` | 无 | `/tools` | SHARED_OR_MERGED | 1 | PASS | PASS（六视口 + 页面功能） |

## 路由族说明

- DIRECT 76 项：现行路由或动态实体页承接。
- SHARED_OR_MERGED 14 项：由现有聚合页、实体页或 API 承接，不能伪造独立页面。
- NO_DEDICATED_ROUTE 18 项：新增 7 个真实可执行浏览器工具路由；其余 12 项因账号、授权、商业审核、MCP、家宽数据等业务决策未闭环而保持 BLOCKED。
- 重复 canonical 文件不作为第二套设计；统一由唯一宿主模板与路由承接。
