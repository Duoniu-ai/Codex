# WBS-PG-029 状态文档归属核查

## 结论

- Task: `WBS-PG-029`
- Scope: CleanIP V2 `/card`、`/en/card`
- Final status: `EVIDENCE_COMPLETION_PENDING_INDEPENDENT_REVIEW`
- Source HEAD: `3552ceb624d29bce9a144c16c10ee43331bc6589`
- Source patch: `FIX.patch`，仅含 4 个 PG-029 源码、测试和验证脚本。
- State-only diff: `STATE_DOCUMENTS_NOT_FOR_APPLICATION.patch`，仅用于审计，不属于 PG-029 实现补丁，不得应用。

## 执行前快照

隔离构建快照：

- Path: `/home/ubuntu/IPScopes-builds/snapshots/20261213T070754608Z-wbs-pg-029-card-language-20261213-3552ceb624d2`
- Created: `2026-12-13T07:07:54.608Z`
- Branch: `docs/cleanip-v2-full-site-acceptance-20261210`
- `workingTreeClean=false`

快照证据文件 SHA-256：

```text
0049dbb342642c138b0eb39900b5d04a17671d9d78eb5fed8a9772caf153fbe8  SOURCE_META.json
2c3280ee71078a88d499cb158088505fe89620061799a2718fe90b254c92365a  SOURCE_FILES.sha256
5d032c4b307a4df482535a546be1460c9327fec4d06f81ace5aef6d20f9163e3  BUILD_LOG.txt
```

`SOURCE_META.json` 在快照时刻记录的相关 dirty 状态：

```text
 M PROJECT_STATE.md
 M app/pages/card.vue
 M shared/constants/card.ts
?? scripts/ui/verify-wbs-pg-029-card.mjs
?? tests/wbs-pg-029-card-upgrade.test.ts
```

`tasks/current.md` 未被列为 dirty。因此快照时点：

- `PROJECT_STATE.md` 已经处于修改状态，不能把整个文件差异归给 PG-029。
- `tasks/current.md` 当时与 HEAD 一致，之后的单行修改可以绑定到 PG-029 元数据更新。

## 文件归属

| File | Snapshot state | Current blob | HEAD blob | Ownership conclusion |
| --- | --- | --- | --- | --- |
| `PROJECT_STATE.md` | `M` | `eea85cfca3e2181202465e87e176ec7305ce87c4` | `15d9aae68d63ff64cbaddb5de74c3cef6582f129` | `OWNERSHIP_MIXED` |
| `tasks/current.md` | clean relative to HEAD | `42679d50f4a2dd4ba7747d6f9a41ef4c7a8ec513` | `d354af7668a1fe948ea4bbba2aef77cf413b2859` | `PG029_METADATA_VERIFIED` |

### `PROJECT_STATE.md`

该文件在 PG-029 本轮开始后的首次快照之前已经是 dirty 文件。当前差异包含两类内容：

1. 既有大量项目状态内容：`OWNERSHIP_NOT_VERIFIED`。
2. 2026-12-13 新增的 PG-029 英文 SVG 语言修复状态段落：可确认由 PG-029 执行过程追加。

由于一个 Git diff 无法安全拆出所有既有未提交内容，本轮不对该文件执行恢复、覆盖或回滚，也不把该文件纳入源码补丁。当前文件保持原样，SHA-256 为：

```text
7e3bc0a9bc8d3dac6280090568f75addf1cbd7c65e0f3e75759715ad54e39eac  PROJECT_STATE.md
```

### `tasks/current.md`

快照时该文件未处于 dirty 状态。后续只修改了 `WBS-PG-029` 一行，将状态更新为待独立复审并绑定本次归档报告。该变更属于 PG-029 归档元数据，不属于页面实现补丁。当前 SHA-256 为：

```text
f5f0a3f86a62867a7cc58ccd9e4789ddf8c552e407f5d5e681d967c92d8cd3e0  tasks/current.md
```

## 补丁生成过程

原执行会话中的实际命令按时间演进如下：

1. `2026-12-13T07:10:51Z` 首次生成 `FIX.patch`，命令只列出：
   - `app/pages/card.vue`
   - `shared/constants/card.ts`
   - `tests/wbs-pg-029-card-upgrade.test.ts`
   - `scripts/ui/verify-wbs-pg-029-card.mjs`
2. `2026-12-13T07:15:24Z` 重新生成时，命令显式加入 `PROJECT_STATE.md` 和 `tasks/current.md`，导致状态文档混入。
3. `2026-12-13T07:16:13Z` 和 `2026-12-13T07:20:23Z` 继续沿用上述混合文件列表。
4. 混合补丁曾以 SHA-256 `bd2c1609660677258445291e6f3139de4cbd276aa44f4d81168c8022b2ea9226` 归档在 Git 历史 Commit `6ee119c3fce942b314467c725fd47b105c3ae4e4`，未删除历史。
5. 本轮以相同的首版命令范围重新生成 `FIX.patch`，使用当前最终源码内容，并排除两个状态文档。

## 安全措施

- 未使用 `git checkout`、`git restore`、`git reset`、`git clean` 或 `git stash`。
- 未改写、删除或替换 `PROJECT_STATE.md` 中其他项目的历史状态。
- 未应用状态文档补丁。
- 未进入 `WBS-PG-015`。
- 未部署生产、重启服务、写数据库或修改 DNS/CDN。
