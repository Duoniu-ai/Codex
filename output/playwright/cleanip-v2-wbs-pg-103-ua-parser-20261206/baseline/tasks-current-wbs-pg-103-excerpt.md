- V2-04 未部署至 3912；本地结果不得写成线上完成。相关证据见 [V2-04 本地阶段报告](/home/ubuntu/worktrees/cleanip-v2-full-site-acceptance-20261205/ipscopes/output/playwright/cleanip-v2-full-site-acceptance-20261205/audit-20261205/CLEANIP_V2_FULL_SITE_ACCEPTANCE_20261205.md)。

### 1.3 V2-05 已完成输入

V2-05 已完成对 40 条低相似度差异的逐条复核和处置，不重复审计：

```text
40 = 18 REPAIRED_IMPROVED
   +  5 REPAIRED_PENDING_REVIEW
   + 12 BLOCKED_DECISION
   +  5 REFERENCE_NOT_COMPARABLE
```

- `REPAIRED_IMPROVED` 的 18 行覆盖 15 个唯一路由；只表示改善，不代表最终 PASS。
- `REPAIRED_PENDING_REVIEW` 覆盖 `/asn`、`/card`、`/fingerprint`、`/ip-calc`、`/ua-parser` 5 页，后续由 V2-06 复核。
- 12 条 `BLOCKED_DECISION` 是既有 16 页面决策阻断的子集，不计为额外 12 个缺口。
- 5 条 `REFERENCE_NOT_COMPARABLE` 覆盖 4 个唯一页面/路由情况：`/feedback`、`/8.8.8.8`、`/sitemap.xml`、`/tools`。
- V2-05 业务回归 18/18 PASS，Headers 追加回归 1/1 PASS；9 个相关 Vitest 文件共 162 项 PASS；TypeScript PASS。
- V2-05 归档说明：162 项 Vitest 结果只有原始报告记录，来源工作区未包含独立原始终端日志；本轮不补造该日志，也不声称已读取原始输出。
- 最新 V2-05 本地 Build ID：`a5e7ca45-7c45-42c0-b998-6e8797ff2310`。
- 3912 未部署；V2-05 报告状态为 `DEPLOYMENT_3912=BLOCKED_NETWORK`。

V2-04、V2-05 已归档，不重复归档。V2-05 原始证据与归档索引见 [ARCHIVE_INDEX.md](/home/ubuntu/Codex-cleanip-archive-20261205/output/playwright/cleanip-v2-05-repair-20261205/ARCHIVE_INDEX.md)、[V2-05 修复报告](/home/ubuntu/Codex-cleanip-archive-20261205/output/playwright/cleanip-v2-05-repair-20261205/evidence/output/playwright/cleanip-v2-full-gap-repair-20261205/v2-05-targeted-20261205/V2-05-REPAIR-REPORT.md)。

### 1.4 V2-06 五页复核输入及证据限制

本地仓库、当前工作树、V2-05 归档及 `/tmp` 中未找到 V2-06 原始报告或其归档标识。以下结论按任务负责人提供的 V2-06 输入记录，不声明已读取本地原件：

- 整体状态：`PARTIALLY_ACCEPTED`。
- 五页 1:1 PASS：0/5。
- `/asn`：真实数据能力已有，但母版完整模块层级不全；桌面/移动采集结果不一致。必须先建立稳定数据态等待，再恢复母版模块，不得伪造缺失数据。
- `/card`：基础功能和 44 主题、SVG 预览、嵌入代码已接通；配置字段分组、说明语义、印章字段、线路/趣味选项、预览与代码容器层级仍有差异。先核实 SVG 生成端能力，不得假造前端选项。
- `/fingerprint`：八维本地检测可运行，但 Canvas/WebGL/字体折叠模块和说明层级缺失。“组合少见度”启发式评分没有总体样本支持，必须由负责人决定移除，或保留并明确标记局限。
- `/ip-calc`：功能通过，剩余差异主要是表头密度、字段标签、详情区标题结构和摘要卡标签；自动探测预填值必须保留。
- `/ua-parser`：交互通过，仍缺母版说明模块；字段中文标签、按钮/输入标签、系统版本提示、Raw JSON 标题、设备摘要及顺序有差异。

必须保留的证据限制：

1. 当前可用截图仅覆盖 `1440×1000` 和 `390×844` 首屏。
2. 六视口 `1440/1280/1024/768/390/320` 与全页验收尚未完成。
3. `/asn/15169` 不能替代 `/asn` 入口验收。
| 任务 ID | 工作主线 | 页面/组件/范围 | 当前状态 | 已有证据来源 | 优先级 | 前置依赖或负责人决策 | 明确验收条件 | 下一步动作 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `WBS-PG-057` | 页面差异修复 | `/ip-calc` | 待实施 | V2-05 `REPAIRED_PENDING_REVIEW`；负责人提供的 V2-06 结论 | P1 | 无产品规则决策；必须保留自动探测预填值 | 六视口与全页；表头密度、字段标签、详情区标题结构、摘要卡标签与母版一致；计算、复制、自动预填真实可用；0 溢出、单 H1、0 真实页面错误 | 先按 V2-06 差异做最小修复，再进入六视口和全页定向验收 |
| `WBS-PG-103` | 页面差异修复 | `/ua-parser` | 待实施 | V2-05 `REPAIRED_PENDING_REVIEW`；负责人提供的 V2-06 结论 | P1 | 无产品规则决策 | 六视口与全页；补齐母版说明模块；字段中文标签、按钮/输入标签、系统版本提示、Raw JSON 标题、设备摘要和顺序正确；清空、恢复和解析交互保持通过 | 按 V2-06 清单恢复信息层级和标签，完成定向浏览器回归 |
| `WBS-PG-029` | 页面差异修复 | `/card` | 待实施 | V2-05 `REPAIRED_PENDING_REVIEW`；负责人提供的 V2-06 结论 | P1 | 先核实 SVG 生成端真实支持字段；不得假造前端选项 | 六视口与全页；配置字段分组、说明语义、印章字段、线路/趣味选项、预览/代码容器层级与母版一致；44 主题、SVG 预览和嵌入代码真实可用；不支持字段显示未知或不可用 | 先只读核实 SVG 生成契约和能力，形成可实施/不可实施字段表，再进入源码任务 |
| `WBS-PG-015` | 页面差异修复 | `/asn` 入口 | 待实施 | V2-05 `REPAIRED_PENDING_REVIEW`；负责人提供的 V2-06 结论；`/asn/15169` 结果不可替代入口 | P1 | 先建立稳定数据态等待和可重复采集；不得伪造缺失数据 | `/asn` 入口独立通过六视口与全页；真实数据 ready/loading/degraded/unavailable 稳定；母版完整模块层级恢复；`/asn/15169` 仅作详情回归，不替代入口验收 | 先复现并消除桌面/移动采集差异，建立稳定数据态门禁，再恢复模块顺序与内容 |
