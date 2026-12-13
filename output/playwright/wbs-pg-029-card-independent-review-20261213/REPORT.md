# WBS-PG-029 Independent Review Evidence Supplement

## Status

- Task: `WBS-PG-029` / `/card`
- Evidence status: `EVIDENCE_COMPLETION_PENDING_INDEPENDENT_REVIEW`
- Independent ChatGPT review: **NOT PERFORMED / NOT CLAIMED**
- Local implementation status referenced by the archived report: `LOCAL_ACCEPTED`
- Production deployment: `NOT_PERFORMED`
- Server, database, DNS/CDN and Cloudflare writes: `NONE`
- Purpose: provide complete, reproducible source and verification evidence for independent review.

This supplement does not convert local acceptance into independent acceptance. It also does not authorize or describe a production release.

## Baseline and Workspace Reconstruction

The implementation baseline recorded by the original evidence is:

```text
dffc3282ea014519133f73aa945e7c6ae8bb6045
```

Observed repository facts at evidence extraction time:

| Item | Value |
| --- | --- |
| Repository | `/home/ubuntu/IPScopes` |
| Remote | `https://github.com/Duoniu-ai/IPScopes.git` |
| Current branch | `docs/cleanip-v2-full-site-acceptance-20261210` |
| Current HEAD | `3552ceb624d29bce9a144c16c10ee43331bc6589` |
| Baseline is an ancestor of current HEAD | `YES` |
| Worktree clean | `NO` |
| Baseline recorded by build manifest | `dffc3282ea014519133f73aa945e7c6ae8bb6045` |

The worktree contains many changes from later and unrelated tasks. A raw
`dffc3282...` to current-worktree diff would therefore be unsuitable as the
WBS-PG-029 change set. The patches in this archive are deliberately restricted
to the files enumerated by the archived WBS-PG-029 `SOURCE_HASHES.txt` and
`MODIFIED_FILES.txt`.

`tasks/current.md` and `PROJECT_STATE.md` are status/ledger files rather than
implementation source. They are excluded from the source patch because the
current worktree copies contain later task updates as well. The original
WBS-PG-029 report remains copied under `evidence/original/`.

## Source Patch

The complete source diff is:

- `WBS_PG_029_SOURCE.patch`
- Base: `dffc3282ea014519133f73aa945e7c6ae8bb6045`
- Target: current worktree content of the six WBS-PG-029 runtime source files

Files in the source patch:

1. `app/pages/card.vue`
2. `server/api/card/view.get.ts`
3. `server/routes/c/[code].get.ts`
4. `server/utils/card-intel.ts`
5. `server/utils/card-svg.ts`
6. `shared/constants/card.ts`

Diff summary:

```text
6 files changed, 673 insertions(+), 91 deletions(-)
```

The archived implementation report states that `app/pages/card.vue` already
contained pre-existing uncommitted user changes when WBS-PG-029 started. Those
changes are intentionally present because the requested base is the recorded
HEAD and the target is the final reviewed worktree content. The patch does not
add other page tasks or later worktree changes.

## Test and Verification Patch

The complete additions for tests and browser verification are:

- `WBS_PG_029_TESTS_AND_VERIFIER.patch`

Files in this patch:

1. `tests/wbs-pg-029-card-upgrade.test.ts` — 103 lines
2. `scripts/ui/verify-wbs-pg-029-card.mjs` — 409 lines

Both files are absent at baseline, so the patch is a full new-file addition.

## Patch Replay Check

The patches were tested against a clean archive export of the baseline, outside
the project worktree:

```text
git archive dffc3282ea014519133f73aa945e7c6ae8bb6045 | tar -x -C <temporary-directory>
git apply --check WBS_PG_029_SOURCE.patch
git apply --check WBS_PG_029_TESTS_AND_VERIFIER.patch
git apply WBS_PG_029_SOURCE.patch
git apply WBS_PG_029_TESTS_AND_VERIFIER.patch
```

Both checks and applications succeeded. SHA-256 hashes of all eight replayed
files matched the current worktree and the archived `SOURCE_HASHES.txt`.

## Archived Source Hash Verification

The archived `SOURCE_HASHES.txt` contains eight entries. Running:

```text
sha256sum -c evidence/original/SOURCE_HASHES.txt
```

from `/home/ubuntu/IPScopes` produced `OK` for every entry. There are no current
hash mismatches requiring per-file exception handling. Detailed baseline,
current and archived values are in:

- `SOURCE_HASH_COMPARISON.tsv`
- `SOURCE_HASH_VERIFICATION.md`

| File | Archived SHA-256 matches current |
| --- | --- |
| `app/pages/card.vue` | `YES` |
| `server/api/card/view.get.ts` | `YES` |
| `server/routes/c/[code].get.ts` | `YES` |
| `server/utils/card-intel.ts` | `YES` |
| `server/utils/card-svg.ts` | `YES` |
| `shared/constants/card.ts` | `YES` |
| `scripts/ui/verify-wbs-pg-029-card.mjs` | `YES` |
| `tests/wbs-pg-029-card-upgrade.test.ts` | `YES` |

The original and built-artifact `SHA256SUMS` manifests were also rechecked and
all listed files passed.

## Why MATRIX.json Has Empty inputFontSizes

All 12 rows in `MATRIX.json` contain `"inputFontSizes": []`, but this field does
not measure the fixed-IP input under the conditions used by the matrix:

1. The matrix script only attempts to collect font sizes when viewport width is
   at most 640 pixels. At 1440, 1280, 1024 and 768 pixels it deliberately
   assigns `[]`.
2. At the two mobile widths, it collects only currently visible
   `input`, `select` and `textarea` elements.
3. The page defaults to `source = 'visitor'`. The fixed-IP form has
   `v-if="source === 'fixed'"`, so the fixed-IP input is not in the DOM during
   the default matrix run.
4. No other visible form controls were present on the page, so the mobile
   collection also resulted in an empty array.
5. The matrix failure test uses `.some((size) => size < 16)`. `[].some(...)`
   is `false`, so the empty array is a vacuous pass and is not evidence that a
   16px font was measured.

The separate functional runner first clicks `指定 IP`, renders the fixed-IP
input, fills and submits it, then directly calls `getComputedStyle` on that
input. It records `fixedInputTouchFont: fixedInputFont >= 16`. The stored
functional result contains `"fixedInputTouchFont": true`.

The corresponding mobile CSS is explicit:

```css
@media (max-width: 640px) {
  .section-tools .fixed-ip__input {
    width: 100%;
    font-size: 16px;
  }
}
```

Therefore:

- The `MATRIX.json` empty arrays do not support the 16px claim and should not be
  cited as if they measured the input.
- The 16px claim is supported by the targeted `FUNCTIONAL.json` check and the
  explicit media-query rule.
- A future reviewer may require the functional check to store the measured
  numeric value, not only the boolean. That is an evidence-quality improvement,
  not a reason to relabel the existing result.

See `FONT_SIZE_MATRIX_ANALYSIS.md` for the detailed line-level explanation.

## Build Verification

The original isolated build command did **not** pass:

```text
npm run build:isolated -- --lane wbs-pg-029-card --skip-install
```

It stopped in `verify:native-island` with:

```text
native-island.js is stale:
current=dcb0eae85c9ac3999d44a92b024787ee59518896e5474319fd0471273d87550b
generated=bc5d2fc5fac2793648fd50933c86302c59a76ac0245f4eccf826364610dd09d5
```

The isolated build manifest records `status: failed`, the recorded baseline
HEAD and the exact run ID
`20261206T072628913Z-wbs-pg-029-card-dffc3282ea01`.

The alternative evidence path was:

1. Preserve the isolated source snapshot.
2. Run `npm run build:nuxt` in that same snapshot.
3. Run `npm run build:post` in that same snapshot.
4. Start the resulting `.output/server/index.mjs`.
5. Run the browser matrix and functional checks against port `3279`.

The fallback path has direct artifact evidence:

- `.output/nitro.json` was generated at
  `2026-12-06T07:27:39.587Z` and records Nuxt `3.17.5`, Nitro `2.13.4` and
  the `node-server` preset.
- `.output/public/_nuxt/builds/latest.json` records build ID
  `abd2f500-e9c7-4fd0-a217-99f7d2f76f76`, matching
  `BUILD_VERIFICATION.json`.
- The built SVG route chunk contains `linearGradient`, `card-pattern`,
  `card-glow` and `zh-TW`.
- The built chunk SHA-256 is
  `3b70941a3f13e0cd9d5a929f303048fc493d3dfbf241bdee1f52ee71f2935fc4`.
- The built runtime matrix is 12/12 with zero failed rows.
- The built runtime functional result has `pass: true`, with all 12 named checks
  true and zero page errors and zero HTTP errors.

This is fallback-build evidence only. It must not be described as the original
`build:isolated` command passing.

### Build Snapshot Fidelity Note

The six runtime source files in the isolated build snapshot match the current
archived source hashes exactly. One non-build-input difference exists:

- Snapshot verifier SHA-256:
  `7dc9f46c2fc170bc8cedd4b509e848d0ebd2d822f6b28a946cdf9a73e69d0091`
- Current/archived verifier SHA-256:
  `0b7d16cda491d965d2e9dc8b5a234ece1330cd586dbed310a41dddd88c4576a8`
- Difference: the functional assertion changed from a visitor-IP Traditional
  Chinese label to the fixed-IP label `固定展示指定的 IP`, matching the actual
  functional flow after the fixed-IP input was submitted.
- The test file is not present in the build snapshot; it was not part of the
  snapshot's build-input file list.

See `BUILD_EVIDENCE.md` and `evidence/` for the preserved source evidence files.

## Archive Contents

- `REPORT.md` — this review supplement
- `WBS_PG_029_SOURCE.patch` — complete runtime source change set
- `WBS_PG_029_TESTS_AND_VERIFIER.patch` — complete test and verifier additions
- `SOURCE_HASH_COMPARISON.tsv` — baseline/current/archive hash comparison
- `SOURCE_HASH_VERIFICATION.md` — hash-check output
- `FONT_SIZE_MATRIX_ANALYSIS.md` — explanation of empty input font arrays
- `BUILD_EVIDENCE.md` — original failure and fallback-build evidence
- `BASELINE.txt` — baseline/current repository identifiers
- `SOURCE_FILES.txt` and `TEST_AND_VERIFIER_FILES.txt` — exact scope lists
- `WORKSPACE_STATUS_BEFORE.txt` and `WORKSPACE_STATUS_AFTER.txt` — unchanged
  live worktree snapshots around evidence extraction and publication
- `evidence/original/` — copies of the original task evidence JSON and source hash list
- `evidence/built/` — copies of built-runtime matrix, functional and hash evidence
- `evidence/build-attempt/BUILD_LOG.txt` — original isolated-build failure log
- `SHA256SUMS` — hashes for every archive file except `SHA256SUMS` itself

## Reproduction Commands

Source hash check from `/home/ubuntu/IPScopes`:

```bash
sha256sum -c /path/to/archive/evidence/original/SOURCE_HASHES.txt
```

Patch replay from an extracted baseline:

```bash
git archive dffc3282ea014519133f73aa945e7c6ae8bb6045 | tar -x -C /tmp/wbs-pg-029-replay
cd /tmp/wbs-pg-029-replay
git apply --check /path/to/archive/WBS_PG_029_SOURCE.patch
git apply --check /path/to/archive/WBS_PG_029_TESTS_AND_VERIFIER.patch
git apply /path/to/archive/WBS_PG_029_SOURCE.patch
git apply /path/to/archive/WBS_PG_029_TESTS_AND_VERIFIER.patch
sha256sum app/pages/card.vue server/api/card/view.get.ts \
  server/routes/c/'[code]'.get.ts server/utils/card-intel.ts \
  server/utils/card-svg.ts shared/constants/card.ts \
  scripts/ui/verify-wbs-pg-029-card.mjs tests/wbs-pg-029-card-upgrade.test.ts
```

## Final Classification

`EVIDENCE_COMPLETION_PENDING_INDEPENDENT_REVIEW`

No source file was modified, formatted, staged, reset, cleaned, switched or
deployed by this evidence-completion task.
