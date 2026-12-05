# CleanIP V2-05 targeted gap results

Generated: 2026-12-05T11:59:04.796Z

结论：`FULL_SITE_COMPLETE=FALSE`。本报告只复核既有审计中的 40 个低相似度条目，不重新执行全站基线审计。

| # | 母版文件 | 路由 | 差异类型 | 影响范围 | 修复前相似度 | 修复后相似度 | 处置 | 修复结果 |
| ---: | --- | --- | --- | --- | ---: | ---: | --- | --- |
| 4 | `AS15169.html` | `/asn/15169` | ASN 身份摘要与指标矩阵结构 | ASN 规模、邻居与注册信息首屏阅读顺序 | 0.106 | 0.1092 | REPAIRED_IMPROVED | 文本相似度 0.106 → 0.1092 |
| 5 | `AS4134.html` | `/asn/4134` | ASN 身份摘要与指标矩阵结构 | ASN 规模、邻居与注册信息首屏阅读顺序 | 0.1338 | 0.1442 | REPAIRED_IMPROVED | 文本相似度 0.1338 → 0.1442 |
| 8 | `account.html` | `/account` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0085 | — | BLOCKED_DECISION | 公共账户身份、会话与 API 未立项 |
| 15 | `asn.html` | `/asn` | 查询入口页面身份与信息层级 | ASN / 网段查询入口的发现与首屏理解 | 0.0267 | 0.0267 | REPAIRED_PENDING_REVIEW | 已完成页面结构与可见母版标题修复，等待最终逐页视觉复核 |
| 16 | `asn_residential.html` | `/asn/residential` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0016 | — | BLOCKED_DECISION | 缺少获批家宽 ASN 权威数据和判定责任 |
| 17 | `assessment.html` | `/assessment` | 风险评估入口标题与信息架构 | 风险结论、证据与场景建议的首屏理解 | 0.0335 | 0.0363 | REPAIRED_IMPROVED | 文本相似度 0.0335 → 0.0363 |
| 29 | `card.html` | `/card` | Hero 标题、配置卡层级与容器命名 | 版式配置与实时预览的扫描路径 | 0.2641 | 0.2625 | REPAIRED_PENDING_REVIEW | 已完成页面结构与可见母版标题修复，等待最终逐页视觉复核 |
| 30 | `cf-best-ip.html` | `/cloudflare` | 共享 canonical 路由的重复母版证据 | /cloudflare 采用统一页面身份 | 0.1901 | 0.1916 | REPAIRED_IMPROVED | 共享 canonical 路由已按统一入口修复；标题提升 已复核 |
| 32 | `check.html` | `/check` | Hero 文案、内容区层级与检测分组命名 | 一键检测的准备、结果与下一步阅读顺序 | 0.0809 | 0.0981 | REPAIRED_IMPROVED | 文本相似度 0.0809 → 0.0981 |
| 41 | `claude_status.html` | `/claude/status` | 通用 PageHeader 与母版 DetectHero 结构差异 | 官方状态、组件与历史采样的首屏层级 | 0.1201 | 0.1242 | REPAIRED_IMPROVED | 文本相似度 0.1201 → 0.1242 |
| 42 | `cloudflare.html` | `/cloudflare` | 共享 canonical 路由的重复母版证据 | /cloudflare 采用统一页面身份 | 0.1901 | 0.1916 | REPAIRED_IMPROVED | 共享 canonical 路由已按统一入口修复；标题提升 已复核 |
| 44 | `correction.html` | `/feedback` | 本地母版证据误归档为 About | 参考不可比；保留现有反馈提交能力 | 0.0141 | 0.0141 | REFERENCE_NOT_COMPARABLE | 既有本地 reference fixture 误归档为 About，不能据此覆盖现有反馈表单 |
| 45 | `detail.html` | `/8.8.8.8` | 母版为独立真实查询工具，不是动态 IP 详情页 | 参考不可比；保留现有实时 IP 详情和交互 | 0.02 | 0.02 | REFERENCE_NOT_COMPARABLE | 本地 detail.html 是独立真实查询工具，不是 /8.8.8.8 动态详情母版 |
| 46 | `dns-leak-test.html` | `/ip-leak` | 多个母版泄漏测试合并到单一 canonical 路由 | /ip-leak 使用统一泄漏检测入口 | 0.0362 | 0.0381 | REPAIRED_IMPROVED | 共享 canonical 路由已按统一入口修复；标题提升 已复核 |
| 51 | `feedback.html` | `/feedback` | 本地母版证据误归档为 About | 参考不可比；保留现有反馈提交与公开列表 | 0.0141 | 0.0141 | REFERENCE_NOT_COMPARABLE | 既有本地 reference fixture 误归档为 About，不能据此覆盖现有反馈表单 |
| 52 | `fingerprint.html` | `/fingerprint` | 检测启动区与能力折叠模块的层级差异 | 本地八维指纹检测的启动和结果阅读 | 0.1595 | 0.1595 | REPAIRED_PENDING_REVIEW | 已完成页面结构与可见母版标题修复，等待最终逐页视觉复核 |
| 54 | `geo.html` | `/geo` | 标题空格、报告壳和多源地理模块顺序 | IP 归属地及多源冲突信息的首屏理解 | 0.0284 | 0.1307 | REPAIRED_IMPROVED | 文本相似度 0.0284 → 0.1307 |
| 55 | `headers.html` | `/headers` | 缺少母版请求头用途说明模块 | 用户对客户端提示和代理转发字段的理解 | 0.1683 | 0.2098 | REPAIRED_IMPROVED | 文本相似度 0.1683 → 0.2098 |
| 57 | `ip-calc.html` | `/ip-calc` | 容器命名与计算结果标签差异 | CIDR 计算结果的阅读与复制 | 0.1798 | 0.1798 | REPAIRED_PENDING_REVIEW | 已完成页面结构与可见母版标题修复，等待最终逐页视觉复核 |
| 60 | `ipv6.html` | `/ipv6` | Hero 标题与检测说明文案差异 | 双栈出口和浏览器地址族选择的说明 | 0.1443 | 0.1482 | REPAIRED_IMPROVED | 文本相似度 0.1443 → 0.1482 |
| 72 | `knowledge_why-isp-ip-can-be-datacenter.html` | `/knowledge/why-isp-ip-can-be-datacenter` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0076 | — | BLOCKED_DECISION | 内容版权、独立 slug 与 SEO 去重未闭环 |
| 75 | `leak.html` | `/ip-leak` | 多个母版泄漏测试合并到单一 canonical 路由 | /ip-leak 使用统一泄漏检测入口 | 0.0988 | 0.1047 | REPAIRED_IMPROVED | 共享 canonical 路由已按统一入口修复；标题提升 已复核 |
| 77 | `login.html` | `/account/login` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0086 | — | BLOCKED_DECISION | 公共登录与身份体系未立项 |
| 78 | `mcp.html` | `/mcp` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0155 | — | BLOCKED_DECISION | MCP 鉴权、审计、限额与工具契约未确定 |
| 80 | `native-ip-check.html` | `/native-ip-check` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0075 | — | BLOCKED_DECISION | 原生 IP 专题范围与现有实体页去重未确定 |
| 81 | `net-check.html` | `/net-check` | 报告壳模块顺序与网络探测区块差异 | 全球延迟、丢包、路由与出口探测阅读 | 0.0285 | 0.0432 | REPAIRED_IMPROVED | 文本相似度 0.0285 → 0.0432 |
| 84 | `outbound.html` | `/outbound` | Hero 文案与分流结果布局密度差异 | 直连 / 代理出口和逐站分流的扫描效率 | 0.0939 | 0.0943 | REPAIRED_IMPROVED | 文本相似度 0.0939 → 0.0943 |
| 87 | `proxy-vpn-check.html` | `/proxy-vpn-check` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0016 | — | BLOCKED_DECISION | 代理/VPN 专题范围与现有检查页去重未确定 |
| 88 | `proxy.html` | `/proxy/reviews` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0221 | — | BLOCKED_DECISION | 代理评价审核、申诉、披露和附件安全模型未确定 |
| 89 | `proxy_board.html` | `/proxy/board` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0156 | — | BLOCKED_DECISION | 代理榜单商业披露、样本和纠错模型未确定 |
| 90 | `proxy_complain.html` | `/proxy-complaints` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0522 | — | BLOCKED_DECISION | 投诉身份核验、证据安全和审核流程未确定 |
| 91 | `residential-ip-check.html` | `/residential-ip-check` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0079 | — | BLOCKED_DECISION | 住宅判定缺少获批数据源和规则 |
| 94 | `sitemap.html` | `/sitemap.xml` | HTML 站点索引与 XML 机器端点被错误比较 | 参考不可比；/sitemap.xml 保持机器端点职责 | 0.0235 | 0.0235 | REFERENCE_NOT_COMPARABLE | 审计将 HTML 站点索引与 /sitemap.xml 机器端点比较，不能作为页面相似度门禁 |
| 97 | `status.html` | `/status` | 静态 37 服务母版与 51 服务动态中心结构差异 | 保留真实状态、筛选、历史和详情交互 | 0.2971 | 0.2986 | REPAIRED_IMPROVED | 文本相似度 0.2971 → 0.2986 |
| 101 | `top.html` | `/top` | 社区版排行榜壳与页面标题差异 | 对象类型、时间范围、空榜和样本阈值理解 | 0.0488 | 0.0742 | REPAIRED_IMPROVED | 文本相似度 0.0488 → 0.0742 |
| 103 | `ua-parser.html` | `/ua-parser` | UA 输入、字段标签与结果容器命名差异 | 浏览器、系统、设备与原始字段阅读 | 0.0687 | 0.0687 | REPAIRED_PENDING_REVIEW | 已完成页面结构与可见母版标题修复，等待最终逐页视觉复核 |
| 104 | `visitors.html` | `/visitors` | 通用 Hero 与社区访客壳、视图切换差异 | 实时访客、周围探索和地图留言入口 | 0.0042 | 0.0929 | REPAIRED_IMPROVED | 文本相似度 0.0042 → 0.0929 |
| 105 | `vps.html` | `/vps` | 负责人决策阻断 | 页面业务规则、数据源和责任边界 | 0.0326 | — | BLOCKED_DECISION | VPS 推荐商业合同、排序披露和审核模型未确定 |
| 106 | `webrtc-leak-test.html` | `/ip-leak` | 多个母版泄漏测试合并到单一 canonical 路由 | /ip-leak 使用统一泄漏检测入口 | 0.0489 | 0.0523 | REPAIRED_IMPROVED | 共享 canonical 路由已按统一入口修复；标题提升 已复核 |
| 108 | `样板索引.html` | `/tools` | 复刻归档索引被错误当作 /tools 产品母版 | 参考不可比；/tools 保持真实工具目录职责 | 0.05 | 0.05 | REFERENCE_NOT_COMPARABLE | 样板索引是复刻归档入口，不是 /tools 产品页母版 |

## Summary

- 低相似度条目：40
- 非阻断唯一路由：24
- BLOCKED_DECISION: 12
- REFERENCE_NOT_COMPARABLE: 5
- REPAIRED_IMPROVED: 18
- REPAIRED_PENDING_REVIEW: 5
- BLOCKED 页面未实施业务设计。
- 3912：`BLOCKED_NETWORK`，未尝试部署。
