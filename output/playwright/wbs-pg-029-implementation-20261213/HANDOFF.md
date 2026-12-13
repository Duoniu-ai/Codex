# WBS-PG-029 `/card` Implementation Handoff

## Status

```text
CODE_COMPLETE
FOCUSED_TESTS_PASS
FULL_TESTS_PASS
TYPECHECK_PASS
ISOLATED_BUILD_PASS
BUILT_ARTIFACT_PASS
VISUAL_EVIDENCE_COMPLETE_WITH_DOCUMENTED_DIFFERENCES
INDEPENDENT_REVIEW_PENDING
FORMAL_ACCEPTANCE_PENDING
DEPLOYMENT_NOT_PERFORMED
```

This handoff does not declare `WBS-PG-029 PASS`.

## Canonical Records

| Record | Location |
| --- | --- |
| Decision package | [`ce8b0d5`](https://github.com/Duoniu-ai/Codex/blob/ce8b0d5e7d57df76eb95a1909af3a6666627a9be/output/playwright/wbs-pg-029-product-decisions-and-implementation-plan-20261213/REPORT.md) |
| Previous gap report | [`af04e42`](https://github.com/Duoniu-ai/Codex/blob/af04e42ef140d7fafe0ac9c3983a63bce0fcbf45/output/playwright/wbs-pg-029-master-remaining-gap-20261213/REPORT.md) |
| Complete implementation report | [`IPScopes@b2c858c/REPORT.md`](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/output/playwright/wbs-pg-029-implementation-20261213/REPORT.md) |
| Evidence index | [`IPScopes@b2c858c/EVIDENCE_INDEX.md`](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/output/playwright/wbs-pg-029-implementation-20261213/EVIDENCE_INDEX.md) |
| Unresolved blockers | [`IPScopes@b2c858c/UNRESOLVED_BLOCKERS.md`](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/output/playwright/wbs-pg-029-implementation-20261213/UNRESOLVED_BLOCKERS.md) |
| Full evidence tree | [`IPScopes@b2c858c/output/playwright/wbs-pg-029-implementation-20261213`](https://github.com/Duoniu-ai/IPScopes/tree/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/output/playwright/wbs-pg-029-implementation-20261213) |

## Decision Record

The owner-approved core rules are frozen in:

[`IPScopes@b2c858c/docs/decisions/wbs-pg-029-card-product-rules.md`](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/docs/decisions/wbs-pg-029-card-product-rules.md)

The exact automatic priority, TTL values and provider-only interpretation remain engineering defaults pending independent review, as recorded there.

## Fresh Verification

| Gate | Result |
| --- | --- |
| Focused card tests | 11 files, 114 tests, 0 failed |
| Full repository tests | 332 files passed, 12 skipped; 4206 tests passed, 54 skipped, 0 failed |
| TypeScript | `tsc --noEmit`, exit 0 |
| Isolated build | Success, no `--skip-install`, no fallback |
| Built page matrix | 12/12 |
| Built functional flow | 21/21 |
| Built canonical SVG states | 60/60 |
| Built stamp modes | 27/27 |
| Built legacy routes | 6/6 |
| Built invalid/security cases | 6/6 |
| Built gallery demo stability | 44/44 |
| Long route == query route | Yes |
| Legacy route == long route | Yes |

Build identity:

```text
runId: 20261213T092132996Z-wbs-pg-029-card-380015191f4a
buildId: d2c545c6-ca0e-442d-8e07-9b578ee3ba89
fullArtifactSha256: 2de5240d5a1e9ac564cb206c43a19a021f1527b0c96d55972b6ec2b9cb752fda
verifiedOutputSha256: aa65144e77ece1a56761cf9fef15c5cba55c3390d802756da79a4bb5662641b4
```

## Visual Evidence

The IPScopes evidence commit contains:

- 12 master/V2 full-page pairs at `zh` and `en` across six viewports;
- 12 paired preview-card captures;
- 24 layout/language/width card pairs;
- 27 stamp modes and master/V2 contact sheets;
- auto unavailable and demo-clean states;
- 203 paired-evidence files with `SHA256SUMS`;
- 310 total evidence files with a verified top-level `SHA256SUMS`.

Direct manifest:

[`paired-evidence/MANIFEST.json`](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/output/playwright/wbs-pg-029-implementation-20261213/paired-evidence/MANIFEST.json)

## Commit Ledger

```text
3895bbf docs: freeze WBS-PG-029 card product rules
4db15af feat: add frozen legacy card codec
36941c0 feat: serve legacy card URLs
d197675 feat: add card query compatibility route
a84b764 feat: establish card stamp evidence rules
06f746a feat: render evidence-backed card stamps
68ccd89 feat: resolve automatic stamps deterministically
70786d2 feat: add truthful card stamp controls
ba5cdcb feat: isolate deterministic card demo data
cb0405a feat: render card gallery from demo fixtures
c9275ac feat: align card page hierarchy and controls
995f927 feat: align card language and embedding copy
a0deda4 fix: preserve canonical variant in card embeds
511e10c test: add card parity and isolation matrices
3800151 test: capture paired card evidence
410a0ff test: assert canonical card embed builder
b2c858c docs: archive WBS-PG-029 implementation evidence
```

## Required Independent Review

1. Verify the frozen owner rules and engineering defaults separately.
2. Reproduce or inspect the full test and isolated build evidence.
3. Review the built-artifact route/security matrices.
4. Review the paired screenshots and intentional-difference register.
5. Decide whether additional trusted route/transit/unlock evidence collectors are required for final acceptance.
6. Only then classify PG-029 for formal acceptance.

Failure to complete independent review remains a hard final-acceptance blocker.

