# IPScopes Worktree State

## Repository

- Path: `/home/ubuntu/IPScopes`
- Branch: `docs/cleanip-v2-full-site-acceptance-20261210`
- HEAD: `3552ceb624d29bce9a144c16c10ee43331bc6589`
- Task baseline ancestry: `dffc3282ea014519133f73aa945e7c6ae8bb6045` is an ancestor of HEAD

## Status Before and After Evidence Extraction

The status snapshots are byte-identical:

```text
8aa51e63c70d42675e228b581f89d94de81b08340fa58046b0ec4391521f2fd6  WORKSPACE_STATUS_BEFORE.txt
8aa51e63c70d42675e228b581f89d94de81b08340fa58046b0ec4391521f2fd6  WORKSPACE_STATUS_AFTER.txt
```

Porcelain status counts:

| Category | Count |
| --- | ---: |
| Tracked modified | 231 |
| Tracked deleted | 84 |
| Tracked added | 0 |
| Renamed | 0 |
| Conflicted | 0 |
| Untracked | 540 |

The large dirty state is pre-existing and includes later/unrelated work. The
evidence extraction did not modify, format, stage, reset, clean or switch the
IPScopes worktree.

## WBS-PG-029 Target Status

```text
 M app/pages/card.vue
 M server/api/card/view.get.ts
 M server/routes/c/[code].get.ts
 M server/utils/card-intel.ts
 M server/utils/card-svg.ts
 M shared/constants/card.ts
?? scripts/ui/verify-wbs-pg-029-card.mjs
?? tests/wbs-pg-029-card-upgrade.test.ts
```

The two `??` files are the intended new test/verifier files and are included in
the test-and-verifier patch.
