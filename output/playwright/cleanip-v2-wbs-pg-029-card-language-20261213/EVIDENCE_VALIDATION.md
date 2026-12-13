# WBS-PG-029 现有证据静态核实

## 方法

本轮只核对已归档的 `MATRIX.json`、`FUNCTIONAL.json`、SVG 产物和 SHA-256 清单，没有重新运行浏览器矩阵或功能测试，也没有把静态核查写成重测结果。

## 开发实例证据

证据来源：

- `MATRIX.json`
- `FUNCTIONAL.json`
- `artifacts/matrix-*.svg`
- `artifacts/report-mist-zh-TW.svg`
- `artifacts/card-terminal-zh-TW.svg`

保留的原始测试结果：

- Matrix: `12/12 PASS`，`failed=0`。
- Functional checks: `17/17` 为 `true`。
- 固定 IP 输入框 computed font-size: `16px`。
- 所有 12 条记录的页面语言、预览路径语言和 SVG 实际语言断言均为 `true`。
- 所有 12 条记录的 SVG HTTP 状态均为 `200`。

语言断言：

| Locale | Document language | Preview language | Expected SVG label | SHA-256 |
| --- | --- | --- | --- | --- |
| English | `en` | `en` | `IP Report · IPSCOPES.COM` | `074c1fc07ba400cffe15d0c0a59f672a4c02bc367395a680f5e21a5181fe9473` |
| Simplified Chinese | `zh-CN` | `zh` | `IP 信息报告 · IPSCOPES.COM` | `5c5923defb31a6c157a617d29f5117a902d5807fb9244a836d59d83f88b3d5c0` |
| Traditional Chinese | `zh-TW` | `zh-TW` | `IP 資訊報告 · IPSCOPES.COM` | `31916bdb3bc41e309dbfae7b8829706761118e1963cd85e1222629317d71dfb6` |

繁体刷新后的信息卡继续断言 `IP 資訊卡 · IPSCOPES.COM`，SHA-256 为 `8a97bc01de5f7bb5286d1c6ec4bc197006695a43096fdb71ec5766c436574f93`。

## 构建产物证据

证据目录：

`../cleanip-v2-wbs-pg-029-card-language-built-20261213/`

保留的原始测试结果：

- Matrix: `12/12 PASS`，`failed=0`。
- Functional checks: `17/17` 为 `true`。
- 固定 IP 输入框 computed font-size: `16px`。
- 所有 12 条记录的页面语言、预览路径语言和 SVG 实际语言断言均为 `true`。
- 所有 12 条记录的 SVG HTTP 状态均为 `200`。

构建产物 Functional 证据同样覆盖：

- 简体中文：`IP 信息报告 · IPSCOPES.COM`
- 繁体中文：`IP 資訊報告 · IPSCOPES.COM`
- 英文：`IP Report · IPSCOPES.COM`
- 繁体信息卡刷新：`IP 資訊卡 · IPSCOPES.COM`
- `matches=true` 且 `expectedLabelsPresent=true`、`unexpectedLabelsAbsent=true`

## SHA-256 清单

开发证据目录和构建产物证据目录的现有 `SHA256SUMS` 均通过 `sha256sum -c`。本轮修改归档报告和补丁后只会更新开发证据目录的清单；构建产物原始证据文件保持不变。
