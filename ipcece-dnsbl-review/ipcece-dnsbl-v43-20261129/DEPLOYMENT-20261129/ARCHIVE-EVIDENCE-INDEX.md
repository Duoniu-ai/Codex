# IPCECE DNSBL V43 Formal Deployment Archive Evidence Index

归档日期：2026-11-29

本索引用于说明本目录中的正式部署报告与证据归档边界。`DEPLOYMENT-REPORT.md` 按原始文件逐字节保留，未修改报告内容或验证结论。

## 正式身份

| 项目 | 值 |
| --- | --- |
| Worker | `ipcece-api` |
| Production Version ID | `1529282c-e9b0-4be0-bc29-b4b75673e7db` |
| Deployment ID | `e7a160dc-b868-47cf-9f9f-503058c6cad3` |
| Version 创建时间（UTC） | `2026-11-29T12:35:34.507901Z` |
| 生产验证 | `RESULT=PASS` |
| DNSBL 定向测试 | `21/21` |
| 原始证据清单校验 | `66/66 OK` |

## 报告完整性

| 文件 | SHA-256 |
| --- | --- |
| `DEPLOYMENT-REPORT.md` | `260b95fbdea1dec2845e7c9d469b3bdf19f8424cf2615475ebc8c012da87e315` |

## 已归档证据

- 原始证据清单：`EVIDENCE.sha256`
- 原始证据校验结果：`EVIDENCE-CHECK.log`、`EVIDENCE-CHECK.exit-code`
- 部署日志与退出码：`deploy.log`、`deploy.exit-code`
- 部署前证据：`preflight/`
- 部署后证据：`postflight/`
- 生产验证脚本：`verify-production-build.mjs`、`verify-production-deployment.mjs`
- 本归档中原始文件的 SHA-256 清单：`ARCHIVE-EVIDENCE.sha256`

`ARCHIVE-EVIDENCE.sha256` 覆盖本目录中的 66 个原始文件，不含本索引及校验清单自身。原始 `EVIDENCE.sha256` 保持未改写。

## 未归档证据

以下文件属于 dry-run 构建产物，按本次归档要求未提交。原始 SHA-256 保留在未改写的 `EVIDENCE.sha256` 中，并在下表再次记录，以便追溯：

| 未归档文件 | 原始 SHA-256 | 原因 |
| --- | --- | --- |
| `build/README.md` | `0ace3b0e31954641d7d4bbd94e1c0c7ac9fe183951a2079457c33cefa4976f27` | `build/` 为构建产物目录；本次不提交构建目录 |
| `build/_worker.js` | `858d1453abbc56805c132d845855a5538a613794c0b0ad9857377d7d817ad127` | 构建产物；本次不提交 |
| `build/_worker.js.map` | `d5ac46c7ce7c26e12df6836d577f577f8f755089629d4da6872aa91f70828a03` | 构建产物；本次不提交 |

因此，直接在本归档目录对原始 `EVIDENCE.sha256` 全量执行校验时，上述三项会因有意未归档而缺失。其余 63 项原始清单文件均在本目录中，并已包含在 `ARCHIVE-EVIDENCE.sha256` 中。

## 安全边界

- 已对拟归档内容执行凭据关键字扫描，未发现 API Key、Token、密码或私钥。
- 未归档环境变量文件或凭据。
- 未归档业务源码、dry-run 构建产物或源映射。
- 未执行部署、生产变更、回滚、缓存清理或额外审计。
