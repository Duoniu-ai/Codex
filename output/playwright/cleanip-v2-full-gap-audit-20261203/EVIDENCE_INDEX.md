# CleanIP V2 全站差距核查 · 证据索引

## 核心产物

- [完整报告](./CLEANIP_V2_FULL_SITE_GAP_AUDIT.md)
- [108 页可读矩阵](./GAP_MATRIX.md)
- [108 页机器可读矩阵](./GAP_MATRIX.csv)
- [完整审计数据](./audit.json)
- [本轮业务交互复测](./business/report.md) / [JSON](./business/report.json)
- [英文路由审计](./language-audit.json)

## 本轮采集

- 母版桌面/移动首屏：`screenshots/reference/`
- 当前精确 release 桌面/移动首屏：`screenshots/current/`
- 采集脚本：[audit.mjs](./audit.mjs)
- 报告生成脚本：[render-report.mjs](./render-report.mjs)

## 构建与部署身份

- [原部署验收](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/README.md)
- [部署清单](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/DEPLOYMENT_MANIFEST.json)
- [公网验证](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/PUBLIC_VERIFICATION.json)
- [资源审计](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/resource-audit.json)
- [公网资源加载](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/PUBLIC_RESOURCE_LOAD.json)
- [本地六视口结构矩阵](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/LOCAL_BROWSER_MATRIX.json)

## 历史证据

- [初版 108 页映射](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/PAGE_ROUTE_MATRIX.md)
- [初版 API 映射](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/PAGE_API_MAP.md)
- [阻断与差距](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/BLOCKED_AND_GAPS.md)
- [61 项历史业务交互](../../../docs/evidence/ipscopes-v2-page-completion-20261125/business/report.md)
- [六页视觉差距专项](../../../docs/reports/ipscopes-v2-visual-gap-assessment-20261128.md)
- [母版 V2 验收状态表](../../../IPScopes_V2/V2验收报告/CleanIP全站复刻V2验收状态表.md)

## 统计

- 完整还原：1
- 部分还原：22
- 明显不完整：68
- 设计性替换：1
- BLOCKED：16
- 当前业务交互复测：61 PASS / 1 FAIL
