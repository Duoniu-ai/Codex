# CleanIP V2-05 Repair Evidence Archive

Archived: 2026-12-05

This archive preserves the original V2-05 reports, page-by-page results,
regression reports, test source, audit script, and screenshot evidence. No
report result was regenerated or reconstructed during archival.

## Source

- Canonical source workspace:
  `/home/ubuntu/worktrees/cleanip-v2-full-site-acceptance-20261205/ipscopes`
- Source evidence root:
  `output/playwright/cleanip-v2-full-gap-repair-20261205`
- Source test:
  `tests/cleanip-v2-low-similarity-repair.test.ts`
- Copy mode: byte-for-byte file copy with original relative structure under
  `evidence/`.

The relative links in the original repair report remain valid because the
source paths were preserved under `evidence/`. In particular,
`../../../../tests/cleanip-v2-low-similarity-repair.test.ts` resolves to
`evidence/tests/cleanip-v2-low-similarity-repair.test.ts`.

## Primary files

- [Repair report](evidence/output/playwright/cleanip-v2-full-gap-repair-20261205/v2-05-targeted-20261205/V2-05-REPAIR-REPORT.md)
- [40-item results](evidence/output/playwright/cleanip-v2-full-gap-repair-20261205/v2-05-targeted-20261205/GAP_RESULTS.md)
- [40-item CSV](evidence/output/playwright/cleanip-v2-full-gap-repair-20261205/v2-05-targeted-20261205/GAP_RESULTS.csv)
- [Machine-readable results](evidence/output/playwright/cleanip-v2-full-gap-repair-20261205/v2-05-targeted-20261205/gap-results.json)
- [Business regression report](evidence/output/playwright/cleanip-v2-full-gap-repair-20261205/v2-05-business-20261205/report.md)
- [Headers regression report](evidence/output/playwright/cleanip-v2-full-gap-repair-20261205/v2-05-business-headers-20261205/report.md)
- [New regression test source](evidence/tests/cleanip-v2-low-similarity-repair.test.ts)
- [Targeted audit script](evidence/output/playwright/cleanip-v2-full-gap-repair-20261205/v2-05-targeted-audit.mjs)

## Original result summary

- Reviewed rows: 40
- `REPAIRED_IMPROVED`: 18
- `REPAIRED_PENDING_REVIEW`: 5
- `REFERENCE_NOT_COMPARABLE`: 5
- `BLOCKED_DECISION`: 12
- Non-blocking unique routes: 24
- Non-blocking rows with post-repair screenshots: 28
- Post-repair screenshots: 56 total (28 desktop, 28 mobile)
- Business regression: 18 passed / 0 failed
- Headers follow-up regression: 1 passed / 0 failed
- `FULL_SITE_COMPLETE=FALSE`
- `DEPLOYMENT_3912=BLOCKED_NETWORK`

## Evidence limitations

- The repair report records that nine related Vitest files passed 162 tests,
  but the source workspace did not contain a separate raw terminal log for
  those test runs.
- This archive does not create or substitute a test log. It preserves the
  original statement and the new test source.
- Twelve blocked rows remain blocked by product/data/compliance decisions and
  are not represented as repaired.

## Integrity

`SHA256SUMS` covers every archived file. `SHA256SUMS.sha256` records the
digest of `SHA256SUMS` itself. Verification is performed with:

```text
sha256sum -c SHA256SUMS
sha256sum -c SHA256SUMS.sha256
```

This archive contains documentation and test evidence only. It does not include
CleanIP application source changes.
