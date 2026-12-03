# IPScopes V2 页面视觉差距评估报告

> 日期：2026-11-28（Asia/Singapore）
> 评估入口：`http://127.0.0.1:3000`
> 范围：`/`、`/assessment`、`/ip-types`、`/check`、`/ip-leak`、`/browser-tools`
> 性质：只读视觉与用户体验评估
> 状态：`COMPLETED · WAITING_INDEPENDENT_REVIEW`

## 1. 结论

用户觉得页面“经过很长时间升级，仍然没有明显变化”，这个感受有直接视觉证据支持，且不仅是主观印象。

核心原因不是所有页面都没有改动，而是：

1. **已有工程验收主要证明结构、路由、数据可用、响应式无溢出和交互可运行，没有证明视觉升级达到可感知标准。**
2. **首页和评估页仍保留旧版的主体布局；三个工具页继续沿用同一套灰底白卡、灰阶水印 Hero 的旧模板；浏览器工具页的真实入口甚至出现了明显布局失效。**
3. **升级中有大量“看不见的成果”**，例如真实数据语义、Unknown 状态、移动适配、V2 runtime、路由与交互完整性；这些提高了正确性，却没有形成用户一眼能认出的新设计。
4. **当前页面同时存在两套视觉基线**：首页/评估页为 16px 正文和偏暖灰背景，其余四页为 14px 正文和偏冷灰背景；Hero 圆角、页面首屏组织也不一致。

因此，当前状态更准确的描述是：

> **功能与结构升级了大量完成，视觉升级只完成了一部分，且没有形成统一、可感知、可验收的 V2 视觉结果。**

## 2. 为什么长期升级后仍不明显

### 2.1 “视觉迁移”曾被明确判定为尚未开始

2026-11-24 的 W0 视觉迁移决策记录明确写有：

```text
V2_EXACT_VISUAL_ACCEPTED = 0/108
FULL_SITE_TEMPLATE_MIGRATION = NOT_STARTED
W1_AUTHORIZATION = PENDING_USER_DECISION
```

同时还记录了 V1 Header / Footer / Navigation 冻结与 V2 公共壳之间的正式冲突。也就是说，后续即便完成了大量页面业务与运行时接入，也不能自动推导为“V2 全站视觉已经验收完成”。

来源：

- [`ipscopes-cleanip-v2-w0-visual-migration-decision-plan.md`](ipscopes-cleanip-v2-w0-visual-migration-decision-plan.md)

### 2.2 后续“全站完成”的验收口径主要是工程结构

2026-11-25 的页面完成记录为：

```text
Authorized completed pages: 92
Browser structure matrix: 105 routes × 6 viewports = 630/630 PASS
Page business/interaction matrix: 61/61 PASS
```

浏览器结构矩阵实际检查的是 HTTP、V2 runtime 是否存在、Header/Footer 是否存在、单 H1、横向溢出、移动 Dock、控制台错误和静态资源错误。它能证明页面可运行，不能证明布局已经产生明显视觉升级，也不能发现“工具入口被压成一段文字”这类只影响可读性与视觉层级的 DOM 塌缩。

来源：

- [`IPScopes_V2全站测试验收报告.md`](../IPScopes_V2全站测试验收报告.md)
- [`页面完成 Evidence README`](../evidence/ipscopes-v2-page-completion-20261125/README.md)
- [`browser/report.json`](../evidence/ipscopes-v2-page-completion-20261125/browser/report.json)

### 2.3 页面专项 `LOCAL_ACCEPTED` 明确不等于全站 UI 或视觉通过

`/check` 和 `/ip-types` 的相关批次确实完成了真实交互与结构升级，但报告本身也明确写下：

- 三页专项 PASS 不代表全站 UI 或其余页面完成。
- 结论只覆盖批准页面，不扩大为 UI-003、B2 或生产发布验收。

实际截图进一步显示，`/check` 的升级前后仍是相同的 Hero、准备卡、结果卡与长说明结构；`/ip-types` 也从相同的长文档骨架继续扩展。工程上它们是“新版”，用户感知上仍像同一版。

来源：

- [`ipscopes-d-fb-01-three-page-upgrade-acceptance-20261122.md`](ipscopes-d-fb-01-three-page-upgrade-acceptance-20261122.md)
- [`ipscopes-d-fb-02-three-page-upgrade-acceptance-20261124.md`](ipscopes-d-fb-02-three-page-upgrade-acceptance-20261124.md)

### 2.4 页面视觉语言仍由旧结构主导

当前六页没有形成一套可识别的 V2 视觉语法：

- 首页和评估页继续优先展示旧版广告行、标签工具条、白色信息卡和数据表。
- `/ip-types`、`/check`、`/ip-leak`、`/browser-tools` 使用同一灰阶水印 Hero；不同任务只换标题、说明、图标和下方内容。
- 重要操作、风险状态、历史内容和说明文字经常使用相近的白卡、细边框和轻阴影，用户第一眼很难识别“这页现在最重要的动作或结论是什么”。

## 3. 采集与证据说明

### 3.1 当前页面采集

桌面与移动各使用一轮独立的 Playwright Chromium 会话；每轮在会话内依次访问六个入口，所有截图均来自同一个 `http://127.0.0.1:3000` 服务实例。

- 桌面：1440 × 900 首屏 + 完整长图
- 移动：390 × 844 首屏 + 完整长图
- 等待：DOM 完成、字体就绪、2.5 秒动态内容稳定
- 当前 Nuxt build：`dev`
- 当前响应标识：`x-ipscopes-renderer: ipscopes-html-native-v1`

两个入口当前发生跳转：

- `/ip-types` → `/iptypes`
- `/ip-leak` → `/ipleak`

### 3.2 新旧对照与“无法对照”的边界

| 页面 | 旧版 IPScopes 实拍 | V2 静态参考实现 | 旧新对照结论 |
| --- | --- | --- | --- |
| `/` | 2026-11-16，1440×900 | 有 | 可对照；主体布局变化很小 |
| `/assessment` | 2026-11-16，1440×900 | 有 | 可对照；首屏结构延续旧版 |
| `/ip-types` | 2026-10-22，1440×4203 | 有 | 可对照；仍是长文档骨架 |
| `/check` | 2026-10-22，1280×3233 | 有 | 可对照但旧图宽度不同；视觉结构高度相似 |
| `/ip-leak` | 2026-10-30，1440×2438 | 有 | 可对照；核心 Hero 和检测入口几乎延续 |
| `/browser-tools` | 未找到 | 有 | **无法完成旧版 IPScopes 对照**；只能与 V2 参考实现比较 |

V2 静态参考截图不是旧版实拍，不能混作“升级前页面”。完整证据索引见：

- [`EVIDENCE_INDEX.md`](../evidence/ipscopes-v2-visual-gap-assessment-20261128/EVIDENCE_INDEX.md)

## 4. 六个页面当前截图

### `/`

[桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/home-1440x900.png) · [桌面长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/fullpage-desktop/home-1440-full.png) · [移动首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/home-390x844.png) · [移动长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/home-390-full.png)

![首页当前桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/home-1440x900.png)

### `/assessment`

[桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/assessment-1440x900.png) · [桌面长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/fullpage-desktop/assessment-1440-full.png) · [移动首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/assessment-390x844.png) · [移动长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/assessment-390-full.png)

![评估页当前桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/assessment-1440x900.png)

### `/ip-types`

[桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/ip-types-1440x900.png) · [桌面长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/fullpage-desktop/ip-types-1440-full.png) · [移动首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/ip-types-390x844.png) · [移动长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/ip-types-390-full.png)

![IP 类型页当前桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/ip-types-1440x900.png)

### `/check`

[桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/check-1440x900.png) · [桌面长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/fullpage-desktop/check-1440-full.png) · [移动首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/check-390x844.png) · [移动长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/check-390-full.png)

![综合检查页当前桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/check-1440x900.png)

### `/ip-leak`

[桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/ip-leak-1440x900.png) · [桌面长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/fullpage-desktop/ip-leak-1440-full.png) · [移动首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/ip-leak-390x844.png) · [移动长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/ip-leak-390-full.png)

![泄漏检查页当前桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/ip-leak-1440x900.png)

### `/browser-tools`

[桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/browser-tools-1440x900.png) · [桌面长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/fullpage-desktop/browser-tools-1440-full.png) · [移动首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/browser-tools-390x844.png) · [移动长图](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-mobile/browser-tools-390-full.png)

![浏览器工具页当前桌面首屏](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/current-desktop/browser-tools-1440x900.png)

## 5. 跨页面共同问题

### 5.1 没有统一的 V2 页面基线

| 项目 | `/`、`/assessment` | `/ip-types`、`/check`、`/ip-leak`、`/browser-tools` |
| --- | --- | --- |
| body 背景 | `rgb(244, 245, 244)` | `rgb(246, 248, 250)` |
| 正文 | 16px / 24px | 14px / 22.4px |
| 首屏组织 | 广告或报告 Hero + 工具条/输入区 | 灰阶水印 Hero + 白卡内容 |
| 主要视觉情绪 | 数据看板 | 技术文档/通用检测模板 |

这不一定是技术错误，但用户跨页浏览时会得到“几个不同时期拼起来的站点”的印象，而不是一次完整 V2 升级。

### 5.2 四个工具页共用同一模板，差异主要靠文案

四页的标题样式均约 `40px / 46px / 900`，右侧图标统一为 `0.18` 透明度的灰色大图。页面之间的差异主要来自标题、说明和下方表单/卡片，而不是布局语义：

- `/check` 是开始检测；
- `/ip-leak` 是泄漏检测；
- `/browser-tools` 是工具目录；
- `/ip-types` 是规则说明。

它们本应分别表现为“检测控制台”“风险路径视图”“工具选择器”和“规则图谱”，当前却更像同一张长页面模板换了文案。

### 5.3 可操作区与说明区权重失衡

- 浏览器工具页把最需要点击的六个入口渲染为普通行内文字，历史说明却成了完整卡片。
- 泄漏页把唯一的开始按钮放在大块留白中央，检测范围与本轮计划不可见。
- 类型页把大量规则平铺成长文，首屏的统计数字与后续章节层级相近。
- 首页首屏面积主要被广告和导航占用，真正的 IP 结论被推到首屏下半部。

## 6. 分页面视觉差距

### 6.1 `/` 首页

**旧版证据**：2026-11-16 的 [`1440-home-zh.png`](../evidence/ipscopes-wbs-ui-003-current-approved-20261116/screenshots/1440-home-zh.png)

**V2 参考**：[`home-v2-reference-1440x900.png`](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/old-reference/home-v2-reference-1440x900.png)

| 评估项 | 当前表现与差距 |
| --- | --- |
| 页面布局与结构 | 仍是“顶部广告四格 → 五段工具条 → IP 信息卡 → 风险表 → 广告/推广 → 页脚”。与 11 月 16 日旧图的主体结构一致。 |
| 视觉层次与信息组织 | H1 存在但为 1×1 隐藏状态；用户实际先看到广告、导航、标签和搜索。评分虽然巨大，但出现在首屏下半部，首个视觉焦点不是产品价值。 |
| 色彩、字体与间距 | 16px 正文和偏暖灰背景已经属于较新基线，但页面大面积仍是白卡、浅灰边线、低饱和文字；品牌绿只在评分刻度与局部状态中出现。与旧版相比没有新的主色层级或版式节奏。 |
| 卡片、表格及数据展示 | 分数刻度、风险矩阵和数据卡的信息完整，但四块广告占位、空白地图和多个同权重白卡削弱了结果的可读性。首屏中的地图区域当前为浅灰空块，容易被理解为页面未完成。 |
| 首屏视觉效果 | 首屏第一眼是广告和工具条，不是“IP 纯净度检测”这个产品动作。用户很难感知 V2 带来了新的首页体验。 |
| 交互体验与操作路径 | 搜索、tab、复制与分享路径存在，移动端导航可用；但用户要先越过广告、搜索和标签才能到达核心数据，升级感被长路径稀释。 |

**已有但不明显的升级成果**

- 真实来源数量、Unknown/检测中状态、风险分组和评分语义更清晰。
- 移动端横向溢出为 0，移动 Dock 与搜索/tab 路径可用。
- 新版品牌图形与 V2 runtime 已接入。

**尚未形成明显视觉变化的部分**

- 首页仍没有可见的主标题或强首屏叙事。
- 广告占位与业务信息争夺首屏。
- 地图空态与同质白卡没有形成一套专门的数据可视化语言。
- 页面除了品牌与字体以外，和旧版截图的总体印象非常接近。

### 6.2 `/assessment` IP 风险评估

**旧版证据**：2026-11-16 的 [`1440-assessment-result-zh.png`](../evidence/ipscopes-wbs-ui-003-current-approved-20261116/screenshots/1440-assessment-result-zh.png)

**V2 参考**：[`assessment-v2-reference-1440x900.png`](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/old-reference/assessment-v2-reference-1440x900.png)

| 评估项 | 当前表现与差距 |
| --- | --- |
| 页面布局与结构 | 采用 207px Hero、输入/面包屑、IP 摘要、风险格和说明长页；与旧版的白色报告卡骨架高度一致。 |
| 视觉层次与信息组织 | 标题和 100 分结果醒目，但主操作按钮使用浅绿底白字，视觉强度弱于页面标题和结果框；风险组是两张浅色网格，强调程度接近背景，缺少“危险/待核验/安全”的强中心。 |
| 色彩、字体与间距 | 与首页同属 16px 正文体系；Hero 为 22px 圆角，和 `/check` 等页面不同。浅色系统保证克制，但页面大面积中性白，缺少可识别的风险数据配色节奏。 |
| 卡片、表格及数据展示 | 风险信号以平铺列表/网格呈现，信息完整但首屏偏“表单结果”；页面后半部长文本和多个同权重区块让重点向下稀释。 |
| 首屏视觉效果 | 首访语言建议浮层在桌面和移动截图里都遮挡结果区。即使忽略浮层，首屏仍主要呈现标题、输入框、IP 和淡色结果块，升级前后的构图差异很小。 |
| 交互体验与操作路径 | 输入与“检测”路径直观；但按钮的弱视觉权重、自动结果摘要与下方完整风险报告之间缺少明确层级，用户不容易知道下一步应该看什么。 |

**已有但不明显的升级成果**

- 风险结论、IPv6/来源标识、四类风险分组和命中/待核验语义比旧版更清楚。
- 页面保留真实数据与 Unknown 语义，没有以视觉漂亮为由伪造结论。
- 移动端内容可用且无横向溢出。

**尚未形成明显视觉变化的部分**

- 首屏仍是旧式“Hero + 输入 + 摘要卡”。
- 风险结果没有形成强视觉中心或明确的阅读顺序。
- 浅色 CTA 与语言浮层持续削弱首屏完成度。
- 与旧版对照后，最可见的变化是文案和局部标签，而不是页面设计。

### 6.3 `/ip-types` IP 类型图谱

**旧版证据**：2026-10-22 的 [`residential-ip-ip-types-zh-1440.png`](../../output/playwright/residential-ip-ip-types-zh-1440.png)

**V2 参考**：[`ip-types-v2-reference-1440x900.png`](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/old-reference/ip-types-v2-reference-1440x900.png)

| 评估项 | 当前表现与差距 |
| --- | --- |
| 页面布局与结构 | 仍是 Hero + 规则章节 + 大量类型卡/表 + FAQ 的长文档。页面高 6157px，移动端高 10810px；新版增加顶部判定链，但没有改变长文骨架。 |
| 视觉层次与信息组织 | 顶部 6/5/9/6 四个统计与后续规则章节连续堆叠，章节编号、标签和正文维持相近字号，用户需要持续滚动才能建立全貌，缺少一眼可读的类型关系图。 |
| 色彩、字体与间距 | 14px 正文/22.4px 行高、灰阶水印、白卡和浅灰背景与 `/check`、`/ip-leak` 基本相同；S+/A/B/C、高风险、无数据源等关键语义分散在大量低饱和色块中。 |
| 卡片、表格及数据展示 | 类型卡、风险色条、评分映射表和规则列表都存在，但同圆角、同边框、同背景的卡过多；不同信息类型没有在视觉上拉开层级。 |
| 首屏视觉效果 | 首屏可读到“先看类型，再看评分”，但更像技术规格文档的开头，不像面向用户解释“我的 IP 是什么类型”的产品页面。 |
| 交互体验与操作路径 | 规则被拆成可展开区段，移动端可继续阅读；但缺少粘性目录、关系总览或快速定位，超长页面仍难浏览。 |

**已有但不明显的升级成果**

- 类型判定顺序、评分规则、数据源缺失与 Unknown 语义被系统化整理。
- 页面由同质卡片进一步组织为 6 个规则章节，并可折叠。
- 移动端没有页面级横向溢出。

**尚未形成明显视觉变化的部分**

- 缺少能代表“IP 类型图谱”的核心可视化。
- 规则页和检测工具页共用相同 Hero 与卡片语言。
- 大量等权内容让用户感知为“文档扩写”，而非视觉升级。
- 两个新旧版本都是长页，用户认知负担没有明显下降。

### 6.4 `/check` 环境一致性检查

**旧版证据**：2026-10-22 的 [`check-1280.png`](../../output/playwright/font-unification-20261022/check-1280.png)（旧证宽度不同）

**V2 参考**：[`check-v2-reference-1440x900.png`](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/old-reference/check-v2-reference-1440x900.png)

| 评估项 | 当前表现与差距 |
| --- | --- |
| 页面布局与结构 | Hero、准备就绪、评分摘要、出口 IP、六个维度、说明/FAQ 的顺序与旧版接近。新版把内容整理得更清楚，但没有建立新的检测控制台结构。 |
| 视觉层次与信息组织 | “开始检测”和 100 分是首屏两个焦点，但长页后部的多个卡、说明链接与风险结果彼此权重接近；用户不清楚应先看结论、证据还是解释。 |
| 色彩、字体与间距 | 14px 正文、20px Hero 圆角、绿色/黄色少量状态色、灰色图标，形成中性工具页。整体一致，但相较旧版只像一次排版整理。 |
| 卡片、表格及数据展示 | 六维证据、评分构成、出口摘要和风险计数都存在；大量白底细线卡压缩了状态差异。V2 参考中的横向状态摘要与更紧凑的模块关系没有完整保留。 |
| 首屏视觉效果 | 首屏整洁，CTA 明确，但视觉主角仍是灰色盾牌和文字说明；没有实时扫描的可视化承诺，也没有预览六维结果会如何呈现。 |
| 交互体验与操作路径 | 单一开始按钮减少选择成本；但检测前无法预知范围，检测中与检测后的视觉状态没有在首屏形成清晰的故事线。 |

**已有但不明显的升级成果**

- 11 步检查链、四类计数、六维证据、Unknown 语义与导出能力完整保留。
- 390px 下结果区组织比旧式多列压缩更可读。
- 真实扫描与失败状态没有被伪造。

**尚未形成明显视觉变化的部分**

- 旧版和新版都使用同一张 Hero + 白卡扫描面板，用户不容易看出“新版控制台”。
- 扫描前后的状态变化没有在首屏构成强视觉反馈。
- 结果、解释和推广入口仍然混在同一长页节奏中。

### 6.5 `/ip-leak` 代理路径泄漏检查

**旧版证据**：2026-10-30 的 [`ip-leak-1440.png`](../../output/playwright/ipscopes-release-candidate-20261030/ip-leak-1440.png)

**V2 参考**：[`ip-leak-v2-reference-1440x900.png`](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/old-reference/ip-leak-v2-reference-1440x900.png)

| 评估项 | 当前表现与差距 |
| --- | --- |
| 页面布局与结构 | 当前是 Hero、居中开始按钮、TLS 不可用卡、延伸阅读、使用说明长页；旧版已经采用几乎相同的核心结构，新版没有明显重排。 |
| 视觉层次与信息组织 | 首屏主体高度大于 400px，但只承载一个橙色按钮和少量说明；DNS、WebRTC、IPv6、多出口这四项用户最关心的检测范围没有以结构化的“待检测矩阵”出现。 |
| 色彩、字体与间距 | 橙色 CTA 与其余绿色品牌形成局部跳色，Hero 12px 圆角也和同组工具页不一致。大块留白让页面显得未加载完成，而不是刻意简洁。 |
| 卡片、表格及数据展示 | 检测前没有可扫描的数据结构，只有 TLS 不可用提示和链接卡；用户无法预览各检测维度、状态和证据来源。 |
| 首屏视觉效果 | 首屏有明显“中间一个大按钮、上下空”的未完成感。对比 V2 参考的 DNS 模式、WebRTC、DNS 路径、IPv6 和多出口模块，当前信息密度和目标感明显不足。 |
| 交互体验与操作路径 | 只能先整页开始检测，无法在启动前选择快速/深度或知道本轮会检查什么；结果出现前的状态变化空间也较弱。 |

**已有但不明显的升级成果**

- 真实检测与 `JA3/JA4 不可用` 的诚实状态保留。
- 页面没有用假数据填充未知能力。
- 移动端可访问且无横向溢出。

**尚未形成明显视觉变化的部分**

- 检测前首屏几乎与旧版相同。
- 缺少开始前的检测地图/矩阵，信息与操作权重失衡。
- V2 参考中的多块检测面板没有转化为当前的信息组织。
- 页面视觉完成度低于其实际功能完成度。

### 6.6 `/browser-tools` 浏览器与网络检测

**旧版 IPScopes 证据**：未找到。

**结论**：**无法完成新旧版 IPScopes 对照。**

**可验证设计对照**：V2 静态实现 [`browser-tools-v2-reference-1440x900.png`](../evidence/ipscopes-v2-visual-gap-assessment-20261128/screenshots/old-reference/browser-tools-v2-reference-1440x900.png)

| 评估项 | 当前表现与差距 |
| --- | --- |
| 页面布局与结构 | Hero 下方本应是工具索引的 48px 区块，实际把六个入口压成连续行内文字；历史快照区反而变成完整 2×2 卡片。 |
| 视觉层次与信息组织 | 当前实时工具被降级为正文，历史资料被升级为主卡，主次关系反转。用户第一眼看到的是一段没有分隔的混合文字。 |
| 色彩、字体与间距 | 六个链接直接继承 14px 正文，没有独立背景、边框、间距或图标视觉分隔；各链接包围盒高度约 20px。 |
| 卡片、表格及数据展示 | `.data-grid` 为 `display:block`，六张 `.data-card` 为 `display:inline`。这不是“卡片风格不佳”，而是预期的卡片/网格结构在当前渲染中没有成立。 |
| 首屏视觉效果 | 页面核心价值“打开真实检测”不可扫读，首屏明显像样式丢失或布局回归。下方历史卡渲染正常，进一步放大了主工具区的异常。 |
| 交互体验与操作路径 | 每个链接仍可点击，但没有稳定的独立热区：移动端部分单项为 20px 高，部分因折行为 44px；用户难以判断六个工具是六个独立操作。 |

**已有但不明显的升级成果**

- 六个实时检测路由已存在，相关数据面与业务矩阵在多份 Evidence 中为 PASS。
- 历史兼容说明、不可观测能力边界和 Unknown 语义清晰。
- 历史档案卡在本页是可读的。

**尚未形成明显视觉变化的部分**

- 主工具目录当前没有形成卡片或列表布局。
- 工具分组、任务导向、问题导向与优先级全部缺失。
- 与 V2 参考的两列工具行相比，当前首屏功能上存在、视觉上几乎不可用。

## 7. 已完成但没有产生明显感知的升级成果

| 页面/层面 | 已完成成果 | 用户为何仍不易感知 |
| --- | --- | --- |
| 全站 | V2 runtime、Header/Footer/Dock、响应式结构、路由与真实数据状态完整 | 大多属于运行基础，用户看到的是同一套版式 |
| 全站 | 6 视口、单 H1、无横向溢出、无页面脚本错误 | 证明页面可用，不证明视觉焦点、密度和美感 |
| `/` | 风险矩阵、真实来源、评分语义和移动适配 | 首屏仍被广告和工具条支配，结论位置较深 |
| `/assessment` | 四类风险、Unknown 语义、完整报告与真实 IP | 首屏构图仍是旧版 Hero + 输入 + 摘要 |
| `/ip-types` | 判定顺序、6 类用途、评分公式与折叠章节 | 仍表现为超长技术说明页 |
| `/check` | 11 步扫描、四类计数、六维证据、导出 | 旧扫描面板形态未变，状态故事线不明显 |
| `/ip-leak` | 真实 DNS/WebRTC/IPv6/多出口检测、能力边界 | 检测前大片空白，范围不可见 |
| `/browser-tools` | 六个工具路由、实时浏览器数据、历史边界 | 主入口布局失效，业务能力被视觉错误掩盖 |

## 8. 尚未形成明显视觉变化的部分

1. **没有新的首页首屏。** 用户看到的第一屏仍是旧式广告行、工具条和数据卡。
2. **没有统一的工具页视觉语法。** 四页只替换文案和灰色图标，没有按任务设计不同结构。
3. **没有形成强视觉中心。** 风险结论、扫描状态、类型关系和工具入口常与说明卡处于相近层级。
4. **没有明显的新数据可视化语言。** 除评分条和风险格以外，大部分仍是白卡、细边框和长表。
5. **没有把“真实数据完整性”转化为视觉信任。** Unknown、来源、检测时间和不可用状态存在，但呈现方式偏文字说明。
6. **没有解决旧版的长页问题。** `/ip-types` 与 `/check` 仍然通过长距离滚动承载核心信息。
7. **没有完成用户可感知的跨页统一。** 背景、正文基准、Hero 圆角和卡片节奏仍有差异。

## 9. 按用户感知影响排序的改进建议

以下优先级表示“用户感知与使用影响”，不是生产故障分级。当前任务只提出方向，不实施任何修改。

### P0：先修复浏览器工具首页的视觉塌缩

**问题**：六个实时工具入口渲染为连续行内文字，历史卡反而成为主视觉。

**方向**：

- 恢复为清晰的任务卡片或两列工具列表，每项至少有独立图标、名称、一句用途和明确点击区域。
- 触控热区至少 44px；桌面和移动都保证六个入口可扫读。
- 按“常用检测”“专项检测”分组，历史兼容说明继续次级化。
- 修复后用真实截图对照 V2 参考，而不只检查链接是否存在。

### P1：为工具页建立统一的“V2 产品页语法”

**问题**：`/ip-types`、`/check`、`/ip-leak`、`/browser-tools` 共用同一灰阶水印 Hero，任务差异只靠文案。

**方向**：

- 统一正文基准、背景、Hero 圆角、按钮和卡片的层级规则。
- Hero 不再只承担标题和灰阶图标，应直接展示本页最关键的信息结构：检测范围、当前状态、工具分类或类型关系。
- 每个页面保留一个最强视觉中心，例如：
  - `/check`：六维扫描控制台；
  - `/ip-leak`：DNS / WebRTC / IPv6 / 多出口路径图；
  - `/browser-tools`：任务型工具选择器；
  - `/ip-types`：类型关系与判定链。

### P1：重做首页首屏的视觉优先级

**问题**：H1 对用户不可见，广告与工具条先于核心结果；地图空块和占位广告进一步削弱完成度。

**方向**：

- 在不关闭现有广告决策的前提下，先明确区分广告区与产品结论区，避免两者使用相同的白卡强度。
- 增加可见的产品主标题或一句结论，让用户立即知道当前 IP、评分和下一步。
- 首屏应同时看到“IP 结论 + 评分/风险摘要 + 主操作”；不要只看到搜索和导航。
- 地图无有效数据时展示诚实、紧凑的空态，不使用大面积浅灰矩形占用主视觉。

### P1：强化评估页的结论与操作层级

**问题**：浅色 CTA、平铺风险格和语言浮层使首屏完成度不足。

**方向**：

- 提升“检测/重新评估”的视觉对比和固定位置。
- 将风险结论、有效证据、待核验项组织成单一强摘要，再向下展开四类信号和完整报告。
- 首访语言建议浮层避开结果区，桌面与移动都不要覆盖主结论。

### P1：让泄漏检测在启动前就“看得懂”

**问题**：当前首屏大块留白，只显示一个开始按钮，用户看不到检测范围。

**方向**：

- 检测前即展示 DNS、WebRTC、IPv6、多出口四项待检测矩阵。
- 用路径图或并列状态卡说明四类检测如何共同判断泄漏。
- 增加快速/深度模式或明确当前扫描范围；若产品行为未批准，至少静态预览检测维度。

### P2：压平类型页的长文负担

**问题**：桌面 6157px、移动 10810px，用户需要长滚动才能形成全貌。

**方向**：

- 增加首屏类型关系图或互斥判定地图，再进入规则详情。
- 增加章节导航或粘性目录，移动端优先折叠长段。
- 降低卡片数量，提升“类型”“风险”“评分”“数据源”四类内容的不同视觉语法。

### P2：把综合检查升级为状态驱动控制台

**问题**：当前更像旧扫描页面做了排版整理，检测前、中、后没有强视觉叙事。

**方向**：

- 首屏直接展示六维检测计划与当前状态，而不只是“准备就绪 + 按钮”。
- 用一条连续状态轴连接出口、泄漏、一致性、身份、指纹、可达性。
- 结果完成后，把异常、需注意、未测得和通过作为主视觉，而非继续平铺说明卡。

### P2：统一基线并建立可感知验收门禁

**问题**：当前两套正文基准、两套背景和多种 Hero 圆角让升级缺少整体感；现有结构 PASS 无法阻止布局塌缩和视觉回归。

**方向**：

- 统一正文基准、页面背景、Hero 与卡片的层级规则。
- 为每页建立用户感知验收项：首屏主任务是否在第一屏、主 CTA 是否清楚、卡片是否可扫读、工具链接是否形成独立操作、页面是否有唯一视觉中心。
- 在结构矩阵之外加入截图目检和目标参考页视觉评分；至少将“本应成卡的入口是否仍是 inline”列为阻断项。

## 10. 最终判断

### 已确认

- 六个页面都能从同一个 3000 实例正常渲染。
- 六页在桌面和移动证据中均无页面级横向溢出。
- 大多数升级成果集中在数据真实性、业务完整性、响应式、状态语义、可访问基础和运行时接入。
- 当前视觉结果没有形成与升级周期相匹配的整体变化。
- `/browser-tools` 存在明确的用户可见布局失效。

### 未确认或不应推断

- 不推断生产线上页面与本次本地开发实例完全一致。
- 不推断缺少旧版截图的 `/browser-tools` 在旧版中的视觉效果。
- 不把 V2 静态参考实现当作旧版 IPScopes 页面。
- 不把功能、业务、路由或测试 PASS 当作视觉验收 PASS。
- 不在本报告之外扩大为全站功能、架构、SEO 或测试审计。

### 本轮边界

- 未修改任何业务代码、Vue 文件、CSS、配置、页面内容、路由、API、数据库、SEO 或生产配置。
- 未执行 Git add、commit、push、reset、checkout、stash、clean。
- 未删除文件、工作树或构建产物。
- 未执行生产部署。

本报告完成后停止，等待独立审查。
