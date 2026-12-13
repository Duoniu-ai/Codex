# WBS-PG-029 母版剩余能力差距核查

## 1. 结论

状态：`NOT_ACCEPTED_FOR_FULL_PARITY / INDEPENDENT_REVIEW_REQUIRED`

本轮只读核查确认：

1. 母版四字符样式码不是静态别名。当前生产母版前端 chunk 包含完整编码实现；默认
   `report + clean + none + 480 + zh` 可复算为 `RHEK`。
2. 当前生产母版 `/c/RHEK.svg` 与
   `/card.svg?layout=report&theme=clean&w=480` 的响应字节完全一致，证明四字符码和
   可读参数入口进入同一服务端生成链。
3. 母版确实存在 14 个线路印章、10 个趣味印章，以及“不盖 / 按数据自动”。24 个
   显式印章均逐项实测为 HTTP 200，且实际 SVG 中出现对应印文和印章图层。
4. “按数据自动”至少会随数据改变：同一母版对 `8.8.8.8` 不盖自动印章，对本次
   请求的住宅 IP 自动盖“家宽”。但仅凭响应无法证明完整触发条件、优先级和引用槽位中
   哪些数据，因此不能把任何完整自动规则写成已实现。
5. 母版图库 44 个请求全部带 `demo=1`。冻结 ZIP 的服务端只是静态文件服务，不能
   证明动态语义；当前生产母版则实测得到固定示例 `203.0.113.42`，无 `demo=1` 时
   返回请求者 IP，因此动态 demo 语义在母版存在。
6. V2 当前只接受“版式-主题-宽度-语言”长格式，不支持 `RHEK`；没有印章请求参数、
   自动规则或绘制实现；没有 `/card.svg`、`demo=1` 或等价的确定性示例数据语义。
7. 现有截图只能证明首屏总体结构和部分响应式组织相近，不能证明母版全页、所有关键状态
   或像素/样式一致性。

因此，已有的中英文 SVG 语言修复可以继续视为已验证，但 WBS-PG-029 不得据此判定
“母版剩余功能完整”。四字符兼容、印章和动态 demo 都是用户可感知能力差距；视觉验收
证据也仍不充分。

## 2. 基线与可复现证据

| 项目 | 实测值 |
| --- | --- |
| 母版 ZIP | `cleanip全站复刻版_V2.zip` |
| ZIP SHA-256 | `c96ca37a44206f6238d8abd7205eb311e539ac1ee8285569cdbd21ebca411e37` |
| 当前 `IPScopes` HEAD | `3552ceb624d29bce9a144c16c10ee43331bc6589` |
| 当前分支 | `docs/cleanip-v2-full-site-acceptance-20261210` |
| 复审归档 HEAD | `7ad0cae0cf66528f6ac4f8e634a76dc98e2db7b0` |
| `card.html` SHA-256 | `a371876090dc7b0f98003c772940cdc741ab475a445ff584a182515740b7a74b` |
| 母版 `c/RHEK.svg` SHA-256 | `1a0e07ff4ba30546a8db068299540e902ff28700f31188b79900d65ee49b980c` |
| 母版静态 `card.svg` SHA-256 | `96253804fd42778673efb2bf1355f2df96d53d816c817012334b3921994e8032` |

冻结 ZIP 解压目录只用于本轮临时只读核查。当前生产母版线上 chunk 作为补充证据使用，
其构建时间晚于 ZIP，不能替代 ZIP 自身证据；它用于补足 ZIP 没有收录的可执行前端逻辑。

线上母版 cross-check 时间：`2026-12-13`（Asia/Singapore）。

- `https://cleanip.io/card` 当期引用的 page chunk：
  `page-card.qgil4vaR.js`
- 该 chunk SHA-256：
  `6bc2b123476893f0f31326f1e1b62bf59d8e3693eb47abd5149c7892913c8a39`
- 当期 `/card` HTML 字节数：`198969`

## 3. 四字符样式码

### 3.1 冻结 ZIP 可确认的事实

`card.html` 中：

- 预览显示“样式码 `RHEK`”；
- 预览请求为 `c/RHEK.svg?v=1&fresh=1`；
- Markdown 嵌入代码为
  `[![](https://cleanip.io/c/RHEK.svg)](https://cleanip.io)`；
- 页面提示该码由“版式、主题、印章、宽度和语言”压成四位；
- 默认页面选择为综合报告、CleanIP 主题、不盖、480 宽、简体中文。

冻结产物 `c/RHEK.svg` 是 480 像素宽的综合报告 SVG，`viewBox` 为
`0 0 720 664`，标题对应 `43.139.19.236`。它证明 `RHEK` 对应一个真实旧格式产物，
但 ZIP 没有收录生成它的 JavaScript，也没有 `/c/*` 动态服务实现。因此单凭 ZIP 不能
独立证明完整算法。

状态：

- `RHEK`、`/c/RHEK.svg` 及默认界面选择对应关系：`VERIFIED`
- ZIP 内完整的 encode/decode 算法：`NOT_VERIFIED`

### 3.2 当前生产母版的可执行算法

线上 `page-card.qgil4vaR.js` 中的 `Te` 函数给出以下确定规则：

```text
layout  = index of [card, report, bar, badge]                       bits 0..2
theme   = index of 44 themes, or 127 for random                     bits 3..9
stamp   = index of [none, auto, random, native, ... stable]         bits 10..15
width   = index of [0, 240, 360, 480, 560, 720]                    bits 16..18
lang    = 1 when en, otherwise 0                                   bit 19
check   = H(value)                                                 bits 20..22

encode = base62(V(value | (H(value) << 20))).padStart(4, "0")
```

其中：

```js
const N = 2 ** 23
const P = N - 1
const F = 6017509
const I = 2921079
const z = (e, t) => e * t % N
const B = (e, t) => (e ^ e >>> t) & P
const V = (e) => B(z(B(z(B(e, 12), F), 11), I), 12)
const H = (e) => Math.imul(e ^ 15450, 2654435761) >>> 29 & 7
```

base62 字母表为：

```text
0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz
```

默认配置复算：

| 字段 | 值 | 索引/位值 |
| --- | --- | --- |
| layout | `report` | `1` |
| theme | `clean` | `0` |
| stamp | `none` | `0` |
| width | `480` | `3` |
| lang | `zh` | `0` |

合并后的输入为 `196609`，校验值为 `5`，置换结果为 `6501092`，四位 base62 编码为
`RHEK`。这与冻结页面显示值完全一致。

同时实测：

```text
https://cleanip.io/c/RHEK.svg
https://cleanip.io/card.svg?layout=report&theme=clean&w=480
```

两次响应均为 `26933` 字节，SHA-256 均为
`d9d0c1be83bf8a55351ee44f683e1b4e7dbb4f9b55e1eecfbcac8c91ea32db11`，
`cmp` 差异为零。该结果证明四字符入口和可读参数入口进入同一生成语义。

四种默认版式编码也按同一算法复算：

| 母版版式 | 四位码 |
| --- | --- |
| `card` | `RQRy` |
| `report` | `RHEK` |
| `bar` | `RwD8` |
| `badge` | `1vMm` |

### 3.3 语言和随机主题的重要边界

母版四位码只直接编码 `en` / 非 `en` 一位，不直接编码 `zh-TW`：

- 简体中文和繁体中文使用同一个四位主体；
- 繁体中文在 URL 后附加 `?lang=zh-tw`；
- 当前线上源码明确以
  `lang===en ? en : zh` 编码四位码，并为繁体中文追加查询参数。

主题“每次随机”使用 `127` 哨兵而不是当场固化成某个主题。冻结 ZIP 没有可执行逻辑，
因此 ZIP 时代的随机行为不能被进一步断言；当前生产母版则确实保留随机主题哨兵。

状态：

- 位段组成、编码函数、base62 结果和默认 `RHEK`：`VERIFIED`
- 当前生产母版 `/c/RHEK.svg` 的解析等价性：`VERIFIED`
- ZIP 冻结构建是否逐位使用同一算法：`NOT_VERIFIED`
- 是否要求 V2 保持旧 URL 永久兼容：`OWNER_DECISION_REQUIRED`
- 解码器逆变换、旧码碰撞/保留空间和错误码契约：`NOT_VERIFIED`

### 3.4 当前 V2

当前 V2 的页面样式码为：

```text
${variant}-${theme}-${width}-${lang}
```

证据：

- `app/pages/card.vue:323`
- `app/pages/card.vue:341-344`
- `app/pages/card.vue:172`
- `server/utils/card-intel.ts:152-184`
- `server/routes/c/[code].get.ts:11-16`

当前解析器要求尾部语言段和标准宽度，并只接受：

- `report`、`card`、`banner`、`badge`
- 44 个现有主题
- `240/360/480/560/720`
- `zh`、`zh-TW`、`en`

运行时实测：

| 请求 | 开发实例 `3001` | 构建产物 `3280` |
| --- | --- | --- |
| `/c/RHEK.svg` | `404 image/svg+xml` | `404 image/svg+xml` |
| `/card.svg?...&demo=1` | `404 application/json` | `404 application/json` |
| `/c/report-clean-480-zh.svg` | `200 image/svg+xml` | `200 image/svg+xml` |

当前 V2 与母版存在字段级可证明映射，但尚未实现：

| V2 字段 | 母版字段/规则 |
| --- | --- |
| `report` | `report` |
| `card` | `card` |
| `banner` | `bar` |
| `badge` | `badge`；母版隐藏印章选择并强制 `none` |
| 44 个 theme ID | 44 个 theme ID，顺序与集合完全相同 |
| 当前无 stamp | `none`；其他值目前无映射实现 |
| 相同五档宽度 | 相同五档宽度 |
| `zh` / `en` | 编入四位码 |
| `zh-TW` | 复用 `zh` 四位码并附 `?lang=zh-tw` |

已验证 V2 与当前生产母版的 44 个 theme ID 集合和顺序逐项相同；当前 V2 常量也包含
同一组 25 个项目（`auto` + 14 line + 10 fun），但印章目录目前只是“目录”，没有接到
请求协议或 SVG renderer。

结论：长格式与旧格式之间**存在可证明的映射**，不是未知编码；但 V2 尚无旧格式
encode/decode 路径，`/c/RHEK.svg` 当前确定返回 404。负责人需要先决定是否把旧 URL
兼容列为验收要求。若要求兼容，应使用冻结金向量和往返测试接入，不得按外观猜测。

## 4. 印章

### 4.1 母版目录

冻结 `card.html` 明确显示：

- “不盖”
- “按数据自动”
- 线路 14 项
- 趣味 10 项

当前线上母版目录字段还包含 `id/text/en/color/shape/group`，并与 V2
`shared/constants/card-themes.ts:109-135` 的 25 项目录逐项同名同序。

### 4.2 逐项能力核对

以下四位码均按母版算法以
`report + clean + <stamp> + 480 + zh` 生成。每个 URL 使用
`/c/<code>/8.8.8.8.svg` 实测；24 个显式印章全部为 HTTP 200，SVG 中出现对应印文，
且文件均大于无印章基线。

| 组 | 印章 | ID | 母版四位码 | 冻结 ZIP UI | 当前生产母版 SVG 实测 | V2 参数/绘制 |
| --- | --- | --- | --- | --- | --- | --- |
| 线路 | 原生IP | `native` | `U9ze` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | 家宽 | `home` | `UeSe` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | 双栈 | `dual` | `8OeV` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | 纯净 | `clean` | `TNxl` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | CN2 | `cn2` | `DIgN` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | CN2 GIA | `gia` | `1gQ3` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | 9929 | `9929` | `WyH8` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | CMIN2 | `cmin2` | `8YTt` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | AS4837 | `4837` | `3nXS` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | BGP | `bgp` | `0935` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | IPLC | `iplc` | `5NtN` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | IEPL | `iepl` | `4JP9` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | 三网优化 | `sanwang` | `EhDY` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 线路 | 流媒体解锁 | `unlock` | `Uxar` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | VIP | `vip` | `4rd7` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | BOSS | `boss` | `QLmR` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | PASSED | `passed` | `P97H` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | 已认证 | `verified` | `9HK1` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | 666 | `666` | `DWRJ` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | 好评+1 | `good` | `El6Q` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | 来了老弟 | `laodi` | `R300` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | 绝密 | `secret` | `MgXm` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | 低调 | `lowkey` | `SUPx` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |
| 趣味 | 稳 | `stable` | `J7SG` | `VERIFIED` | `VERIFIED` 200 + 印文 | 无 |

实际绘制不是静态文字猜测。以 `native` 为例，SVG 新增旋转印章层：

```xml
<g transform="translate(424 286) rotate(-10)" opacity=".9">
  <g mask="url(#sm-native)">
    <rect x="-40" y="-15.2" width="80.1" height="30.4" rx="4"
          fill="none" stroke="#15803d" stroke-width="3"/>
    <rect x="-35" y="-10.2" width="70.1" height="20.4" rx="2"
          fill="none" stroke="#15803d" stroke-width="1"/>
    <text ...>原生IP</text>
  </g>
</g>
```

“不盖”四位码为 `RHEK`，以 `8.8.8.8` 请求时 SVG 为 `27012` 字节；
`native` 为 `28922` 字节，并包含上述图层。其余显式印章同样实际返回印文图层。

### 4.3 “按数据自动”

“自动”四位码为 `1jD7`。已确认的离散行为：

- 对 `8.8.8.8` 使用自动码时，响应为 `27012` 字节，SHA-256
  `3329099d7cc0e64604b75c9ba66fca0c1995dd851f5dbfb9ed6a34ebdb557082`，
  与同一 IP 的 `RHEK` 不盖响应完全相同；
- 对本次请求出口的住宅 IP 使用自动码时，SVG 从 `26933` 字节变为 `28761` 字节，
  末尾出现印文“家宽”。

这只能证明自动印章会根据数据选择“无印章”或至少“家宽”。以下内容仍不能从黑盒产物
断言：

- 原生/双栈/纯净等各触发条件的阈值；
- 多条件同时成立时的优先级与冲突解决；
- “CN2/GIA/9929/CMIN2/AS4837”等线路标签是否必须来自可核验路由证据；
- 流媒体解锁是否必须来自真实解锁探测；
- 自动印章最多盖几枚、放在哪个槽位；
- 无上游数据或检测超时时是留空、降级还是禁止自动；
- `badge` 以外各版式的适用规则；
- 多语言印文的字体、形状和对比度。

冻结 ZIP 的静态服务器也没有执行自动选择。ZIP 仅能证明控件存在；当前生产母版能证明
条件行为存在但不能证明完整规则。

状态：

- 14 + 10 目录、母版 UI 与显式 SVG 绘制：`VERIFIED`
- 当前生产母版自动选择“会随数据变化”：`VERIFIED`（仅离散样本）
- 完整自动选择算法与证据门槛：`NOT_VERIFIED`
- 线路印章是否表示真实线路证据、自动优先级及版式适用范围：`OWNER_DECISION_REQUIRED`

### 4.4 当前 V2

当前 V2 明确没有印章能力：

- `app/pages/card.vue:85-93` 显示“尚未接入”，不渲染按钮；
- `server/utils/card-intel.ts:19-24` 的 `CardCode` 只有
  `variant/theme/width/lang`，没有 stamp；
- `server/routes/c/[code].get.ts:18-23` 只读取 `q.ip`；
- `server/api/card/view.get.ts:23-24` 只额外读取 `uiLang`；
- `server/utils/card-svg.ts:506-518` 只按版式/主题/宽度/语言绘制；
- `CARD_STAMP_SOURCES` 被导入和导出，但没有请求解析或 renderer 消费点；
- `CardView` 不含检测线路、解锁、原生化等印章可能依赖的证据字段。

因此当前不是“印章按钮隐藏但后端可用”，而是从页面、协议、数据契约到 SVG renderer
都未接入。该缺失本身为 `VERIFIED`。

## 5. `demo=1`

### 5.1 冻结 ZIP

`card.html` 中 44 个图库主题 URL 全部带 `demo=1`，每个 URL 都指向同目录
`card.svg`，参数携带 `layout/theme/w/demo/v`。

冻结静态 `card.svg`：

- `360 × 364`
- `viewBox="0 0 720 728"`
- 固定标题：
  `203.0.113.42 · 住宅 IP · 美国 · 加利福尼亚 · 洛杉矶 · CleanIP 评分 92`

但 ZIP 的 `server.py`：

- 只对 `/api/*` 做动态处理；
- 其他 GET 全部交给 `SimpleHTTPRequestHandler`；
- 没有 `/card.svg`、`/c/*`、`demo` 的解析逻辑。

因此冻结 ZIP 能证明：

- 页面发出 44 个 `demo=1` 请求；
- 归档中存在一个固定示例 SVG。

不能仅凭 ZIP 证明：

- 服务端是否真读取 `demo=1`；
- 示例数据来自哪个 upstream/数据库/常量；
- 主题参数和 demo 参数如何共同渲染；
- 非 demo 时是否切换到请求者 IP。

上述 ZIP 项状态：`NOT_VERIFIED`。

### 5.2 当前生产母版

当前生产母版 page chunk 的图库 URL 构造显式设置：

```js
demo: true
v: "redesign-20261117"
```

只读 HTTP 实测：

| 请求 | 结果 |
| --- | --- |
| `/card.svg?layout=report&theme=clean&w=360&demo=1&v=redesign-20261117` | 固定示例 `203.0.113.42`，住宅 IP、美国/洛杉矶、评分 92 |
| `/card.svg?layout=report&theme=clean&w=360` | 本次请求者 IP |
| 同上并附 `demo=0` | 仍为本次请求者 IP |

`demo=1` 与无 demo 的标题、内容和哈希均不同；`demo=1` 的固定示例为
`203.0.113.42`。这证明当前母版具有确定性演示数据语义，且不是单纯忽略查询参数的
静态文件。

示例数据的来源只能确认到“服务端为 demo 请求使用固定示例记录”。该记录是否来自生产
数据库、代码常量或独立 fixture，无法从响应判定，仍为 `NOT_VERIFIED`。

### 5.3 当前 V2

当前 V2 没有对应语义：

- `/card.svg` 在开发实例和构建产物均为 404；
- `app/pages/card.vue:330` 的图库缩略图为
  `/c/${variant}-${id}-360-${lang}.svg`，没有 `demo=1`；
- `server/routes/c/[code].get.ts` 不读取 `demo`；
- `server/api/card/view.get.ts` 不读取 `demo`；
- `resolveCard` 只会使用显式 IP 或请求者 IP，没有示例 fixture 分支；
- 当前图库缩略图会走真实数据查询，和母版“稳定示例数据”的用途不同。

状态：

- 当前 V2 缺少动态 demo 语义：`VERIFIED`
- demo 固定地址、fixture 内容、是否允许使用保留示例 IP、是否复用母版记录：
  `OWNER_DECISION_REQUIRED`

## 6. 视觉与交互一致性

### 6.1 源码结构

| 区域 | 母版 | 当前 V2 | 状态 |
| --- | --- | --- | --- |
| 页面标题 | “IP 信息卡片”、生成可嵌入卡片说明 | “IP 信息卡片生成器”、动态 IP 卡片说明 | 品牌/文案不同；是否接受需产品口径 |
| 主工作区 | `.gen` 左配置、右预览与嵌入代码 | `card-studio` 左配置卡、右预览与嵌入代码 | 桌面两级结构相近，CSS/容器层级未 1:1 |
| 版式 | 4 种 | 4 种 | 集合一致 |
| 主题 | 44 个、5 组、带图库 | 44 个、5 组、带图库 | 集合/顺序一致 |
| 宽度 | 240/360/480/560/720 | 同左 | `VERIFIED` |
| 卡片语言 | zh / zh-TW / en | 同左，且已做 `/en/card` 默认英文修复 | 基础能力 `VERIFIED` |
| 随机主题 | 母版当前有随机哨兵语义 | V2 在浏览器内选具体主题 | 动态语义不同，需决策 |
| 印章 | 不盖、自动、14+10 | “尚未接入”说明，无控件 | 明确差距 |
| IP 来源 | 访客 / 指定 | 访客 / 指定 | 能力一致，URL 形态不同 |
| 预览 | 母版旧四位路径或 `/card.svg` | 长格式 `/c/...svg` + 可选 `?ip=` | 可工作但协议不一致 |
| 嵌入格式 | Markdown / HTML / BBCode / URL | 同四类 | 集合一致，代码形态不同 |
| 图库 | 44 个确定性 demo 缩略图 | 44 个真实查询缩略图 | 功能和稳定性语义不同 |
| FAQ | 6 项，含印章说明 | 7 项，增加隐私/缓存说明，未含印章 | 内容未 1:1 |

证据：

- 母版：冻结 `card.html` 的 `.gen`、`.opt`、`.gallery`、`.faq`
- V2：`app/pages/card.vue:13-242`
- V2 FAQ：`app/pages/card.vue:493-543`
- V2 图库：`app/pages/card.vue:218-224,330`
- V2 随机主题：`app/pages/card.vue:397-423`

### 6.2 现有截图能证明什么

已存在的母版参考截图只有：

| 截图 | 尺寸 | SHA-256 |
| --- | --- | --- |
| `reference/029-card-desktop.jpg` | `1440 × 1000` | `3e1f7c8d922adfceb7c4e21649755458be5613e8c8827015f09e2b4e32941de2` |
| `reference/029-card-mobile.jpg` | `390 × 844` | `a8b4bcbb695f2a3e06a78055138ee2026649967d4063d1cbeeb67632e04e1b49` |

当前 2026-12-13 截图：

- `/card` 和 `/en/card` 各有
  `320/390/768/1024/1280/1440` 六视口全页截图；
- 另有 390 宽度功能流程截图；
- `zh-1440.png` 为 `1440 × 6085`；
- `zh-390.png` 为 `390 × 8780`；
- 浏览器矩阵 12/12 完成、`failed=0`，功能 JSON 通过。

这些截图可以证明：

- 当前页面在六个宽度可加载、无横向溢出；
- 中英文语言切换、长格式预览、嵌入代码、复制和基础功能当前可运行；
- 桌面首屏和移动首屏都保留“左侧配置/右侧预览”及窄屏纵向堆叠的总体关系；
- 44 主题目录与当前页面主题按钮存在。

这些截图不能证明：

- 母版全页结构、gallery 和 FAQ 的视觉一致性，因为参考截图只有单个首屏；
- 印章区域、14+10 选项、自动印章和实际盖章状态；
- demo 缩略图的确定性、示例 IP/评分呈现；
- 公共 IP 有完整评分时的预览、嵌入代码和 FAQ 全页；
- 每个主题的母版/V2 逐项对照；
- 相同内容状态下的像素差、间距差、字号差、颜色差和换行差；
- hover、focus、error、loading、no-data 状态；
- 桌面与移动点击交互的最终对等。

原因包括：

1. 参考截图只覆盖 `1440` 和 `390` 首屏；
2. 当前最新全页截图覆盖六视口，但没有对应的母版同状态全页截图；
3. 当前测试环境预览显示 `127.0.0.1` 且“情报不可用”，不能证明完整数据卡；
4. V2 已明确移除印章 UI，无法以现有截图证明该区域；
5. 没有配对状态矩阵或量化视觉差异报告。

状态：

- 首屏总体结构和六视口基础可用性：`VERIFIED`
- 母版页面结构、控件、主题展示、预览、嵌入代码与 FAQ 的全页一致：`NOT_VERIFIED`
- 品牌差异、FAQ 内容差异、随机主题语义差异是否属于允许的产品适配：
  `OWNER_DECISION_REQUIRED`

## 7. 建议的最小闭环

本轮不实施任何代码。建议按以下顺序闭环，避免先做 UI、后改协议造成返工。

### 闭环 A：负责人先冻结三项产品语义

形成一份简短决策记录：

1. 是否必须长期兼容母版旧四位 URL；若必须，`zh-TW` 继续使用
   `?lang=zh-tw`，`badge` 继续强制不盖，随机主题是否保留哨兵。
2. 14 个线路印章是“用户自选声明”还是必须绑定可核验线路证据；自动印章的触发
   条件、优先级、最大数量、超时/缺数据策略。
3. `demo=1` 是否继续使用母版固定示例 `203.0.113.42`，还是建立 IPScopes 自有
   确定性 fixture；谁批准其归属/评分/场景数据，以及页面是否必须显著标注“示例”。

### 闭环 B：旧样式码契约

仅在负责人批准兼容后实施：

- 新增 encode/decode 单一实现，不复刻多份前端/服务端逻辑；
- 使用 `RHEK` 和各版式码作为冻结金向量；
- 验证 4 版式 × 44 主题 × 支持宽度 × 语言 × 印章状态的编码唯一性；
- 验证长格式与旧格式解码到同一内部 `CardCode`；
- 验证无效码、错误校验位、未知主题、未知印章返回明确错误；
- 旧 URL 保持 canonical/embed 语义，不能仅做前端别名跳转。

### 闭环 C：印章

负责人批准语义后：

- 将 stamp 纳入统一 `CardCode`/API 契约；
- 从现有 `CARD_STAMP_SOURCES` 生成 UI 和服务端白名单，避免双份目录漂移；
- 为 `none`、`auto` 和 24 个显式印章建立渲染快照；
- 为自动印章建立确定性证据 fixture，覆盖命中、无命中、多条件、超时和缺字段；
- 验证四个版式、三语言、五宽度下的图层位置、对比度、遮挡和移动端；
- `badge` 的印章隐藏/强制无印章必须由负责人确认后测试。

### 闭环 D：demo

负责人批准 fixture 后：

- 建立明确的 demo 分支，优先返回确定性数据，跳过实时 upstream；
- 增加数据来源标识和版本参数，保证同一主题多次请求稳定；
- 验证 `demo=1` 固定示例、无 demo 访客 IP、显式 `ip` 固定 IP 三者互不串联；
- 图库应只发确定性 demo 请求，预览/嵌入不得误带 demo；
- 若沿用母版 IP，必须同时保留“示例”语义，不得伪装为实时检测。

### 闭环 E：最终视觉验收

在 A-D 完成后，用母版和 V2 的同状态配对截图验收：

- 视口：320/390/768/1024/1280/1440
- 语言：zh、zh-TW、en
- 状态：none、auto、24 个显式印章的代表性接触表、固定公共 IP、无数据
- 区域：Hero、配置、预览、嵌入四个 Tab、图库首尾、FAQ
- 同时记录几何、字号、颜色、换行、遮挡、溢出、焦点和控制语义

## 8. 最终验收影响

| 事项 | 对最终验收的影响 |
| --- | --- |
| 四字符旧 URL 未接入 | 旧嵌入代码 `/c/RHEK.svg` 当前 404；若不要求兼容，必须有负责人书面排除 |
| 印章完全缺失 | 母版 24 个显式印章、自动模式和“不盖”中有 25 个用户选项未实现，属于实质功能差距 |
| 自动规则未定义 | 即使补按钮，也无法安全实现线路/自动印章，必须先决策 |
| `demo=1` 缺失 | 图库语义与母版不同，缩略图依赖实时数据，稳定性和示例一致性问题未解决 |
| 配对视觉证据不足 | 六视口矩阵只能证明当前页面可用，不能证明与母版关键区域一致 |
| 中英文 SVG 修复 | 可作为已通过的局部能力保留，不能覆盖以上未实现项 |
| 生产状态 | 本轮未部署、未重启、未写数据库、未改 DNS/CDN，不能给出生产验收或上线结论 |

最终建议：

- WBS-PG-029 继续保持 `NOT_ACCEPTED_FOR_FULL_PARITY`，等待独立复审；
- 不得把当前 12/12 视口矩阵或“页面可工作”写成母版功能完整；
- 优先完成负责人决策，再进入四字符、印章和 demo 的最小实现闭环；
- 完成实现后再补齐母版/V2 配对全页视觉证据，之后才具备最终验收条件。

## 9. 本轮安全边界

本轮：

- 未修改 `IPScopes` 源码；
- 未执行 `git reset`、`git clean`、`git checkout`、`git restore` 或 `git stash`；
- 未清理或覆盖任何既有工作区改动；
- 未部署、未重启服务、未写数据库；
- 未修改 DNS/CDN/Cloudflare；
- 未进入 WBS-PG-015；
- 未自行决定四字符编码、印章或 demo 产品规则。

冻结 ZIP 仅解压到 `/tmp` 做只读分析。线上母版仅做 GET/HEAD 只读请求。
