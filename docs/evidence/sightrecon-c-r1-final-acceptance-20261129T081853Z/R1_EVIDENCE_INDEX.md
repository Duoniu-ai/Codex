# SightRecon C-R1 Evidence Index

Revision: **C-R1-FINAL-R1**

Original recording: 2026-11-29T08:18:53Z

Revision recorded: 2026-12-05T11:47:42Z

Formal result: **NOT GRANTED / HOLD**

Technical R1 validation: **PASS, with the B02 exact-count limitation recorded below**

Paths are absolute. Hashes are SHA-256 and were recomputed on the current local
files unless the row identifies a historical raw-session digest.

## A. Required identity and configuration

| ID | Evidence path | Hash / result | Proves |
|---|---|---|---|
| A01 | `/home/ubuntu/sightrecon-git8c-r1-safe-fetch-decompression-completion/src/lib/security/safe-fetch.ts` | `b25cf80b8df2799b5a8ffd80882a6fc3e15819edb7401f6097b2249e96b44097` | Final fixed production source version |
| A02 | `/home/ubuntu/sightrecon-git8c-r1-safe-fetch-decompression-completion/src/lib/security/safe-fetch.decoder-completion.test.ts` | `65d5e09a88c3100cbc9165174c1f2e83da1aa1884f99355de9d0affa31332d92` | Required final test version |
| A03 | Git-8C baseline source from `HEAD:src/lib/security/safe-fetch.ts` | `ceb3b6929809c45ebc37b0cfb2a410b7bf6230942ac9e05625b956345cf8bf8a` | Original `finish`-gated source used for RED |
| A04 | `/home/ubuntu/sightrecon-git8c-r1-safe-fetch-decompression-completion/tsconfig.typecheck.json` | `1021ecdb0249318a4787bb4768299ee176a821f25a0a107f9d3991d29ddcab0b` | Typecheck override; extends project config and does not exclude final test |
| A05 | `/home/ubuntu/sightrecon-git8c-r1-safe-fetch-decompression-completion/tsconfig.json` | `eb4bc04d1a92ae9db303da15449db42b8421333ca876d54a2083945ea8909315` | `**/*.ts` include makes final test part of typecheck scope |
| A06 | `/home/ubuntu/sightrecon-git8c-r1-safe-fetch-decompression-completion/package.json` | `e0cbe6eb4cb705de181eef4a7c08ca7155132ff446c8422f8ed9f801e8838ca1` | `typecheck` script is `tsc --noEmit -p tsconfig.typecheck.json` |

## B. Primary execution evidence

| ID | Evidence path | Hash / result | Proves |
|---|---|---|---|
| B01 | `/home/ubuntu/.codex/sessions/2026/11/28/rollout-2026-11-28T19-25-11-01a221e6-ec6a-75c3-b90a-9b3bd13488d5.jsonl` | `16f3118c847e6e9a54cb2c113b506b11ee91b686716c5e288ea47607c256bc6f` | Production change, initial GREEN, six regressions, old-version typecheck success |
| B02 | `/home/ubuntu/.codex/sessions/2026/11/28/rollout-2026-11-28T19-42-39-01a221f6-e89f-7401-9aca-1ace07c1273e.jsonl` | `425cc4e85e9706936994b3ad2e3a46de530c048155b08bac20303e5ca18b5cc6` | Final RED/GREEN, four-stage tail sentinel; exact `6/6` backpressure values come from the preceding unhashed diagnostic test version |
| B03 | `/home/ubuntu/sightrecon-reports/r1-final-acceptance-20261129T081853Z/TYPE_CHECK_EVIDENCE.txt` | `dcb1d3387b93422a2590313bef29c009b9883848efee8876d2751fa24d8a9b96` | Historical 2026-11-29 typecheck failure: exit 2; 393 diagnostics |
| B04 | `/home/ubuntu/.codex/sessions/2026/11/29/rollout-2026-11-29T17-47-09-01a226b3-88e8-76d2-813f-8f0169bf9f9d.jsonl` | `615c06423104fffaec87ae3f80cce8b0dfa3b967a5468a0e140fd01791980922` | R3: `pnpm db:generate` exit 0; v6.19.3; pre/post source and test hashes unchanged |
| B05 | `/home/ubuntu/.codex/sessions/2026/11/29/rollout-2026-11-29T18-54-38-01a226f1-5067-7c51-87b8-62fed496662a.jsonl` | `748fd3b1d61d0e353af3e4a9d83fd872029f033a306c8f65e0e62fe95dc88162` | R3B: actual pnpm generated path, declaration chain, and generated declaration hashes |
| B06 | `/home/ubuntu/.codex/sessions/2026/11/29/rollout-2026-11-29T18-57-30-01a226f3-ede5-7be2-97d1-721217f92328.jsonl` | `ff097c7b0430ca99b4e0841c5f9ccefad84d0a838c94e8d1c63a1cbf65614736` | R3C: final `pnpm typecheck` exit 0; 0 diagnostics; pre/post hash integrity |

## C. Test-version and result matrix

| ID | Test/version | Source version | Result | Raw record |
|---|---|---|---|---|
| C01 | Final test `65d5e09a…` | Baseline `ceb3b692…` | RED: 3/3 failed as expected; exit 1 | B02 |
| C02 | Final test `65d5e09a…` | Fixed `b25cf80b…` | GREEN: 3/3 passed; exit 0 | B02 |
| C03 | Final test `65d5e09a…` | Fixed `b25cf80b…` | PASS for pause/resume presence, count equality, all wire bytes emitted, and four `finish,end` pairs. Exact `98,453` / `6/6` values are not hash-bound to this test version | B02 |
| C04 | Final test `65d5e09a…` | Fixed `b25cf80b…` | Four decoder stages preserve `\|final-readable-tail\|` | B02 |
| C05 | Six Git-8C suites, hashes below | Fixed `b25cf80b…` | 6 files / 88 tests passed | B01 |
| C06 | Final test `65d5e09a…` | Fixed `b25cf80b…` | **PASS:** typecheck exit 0; 0 diagnostics; source/test/generated declaration hashes unchanged | B06 |
| C07 | Historical final test `65d5e09a…` | Fixed `b25cf80b…` | **FAIL, superseded:** exit 2; 393 diagnostics; retained unchanged as historical evidence | B03 |
| C08 | Final test `65d5e09a…` | Fixed `b25cf80b…` | Prisma Client generation exit 0; v6.19.3; source/test hashes unchanged before and after | B04 |

The earlier successful typecheck in B01 covers old test
`2b5b57c7f89811637f3b55062e1ca6df79a343c2862d1a081a64333ccb68736a`,
not the final test. C06 is the applicable final-version result; C07 preserves
the earlier failing run.

### B02 binding detail

- B02 directly binds baseline source `ceb3b692…` and final test `65d5e09a…`
  to the final RED run.
- B02 records the exact `98,453` bytes and `6/6` pause/resume values at
  `2026-11-28T11:46:40.847Z`.
- B02 then removes temporary diagnostic output, records source `b25cf80b…`
  and final test `65d5e09a…` at `2026-11-28T11:47:03.916Z`, and passes the
  final test at `11:47:04.653Z`.
- No hash is printed immediately before the `6/6` run, and that run used the
  diagnostic test version before cleanup. The exact count is therefore a
  supporting observation, not a final-hash-bound value.

## D. Six regression test file identities

| ID | Path | SHA-256 | Tests |
|---|---|---|---:|
| D01 | `src/lib/security/safe-fetch.test.ts` | `d519764d823a3eb68c1d6f70a014721a3c384638f7383a1a7da8f1aed1909f9e` | 34 |
| D02 | `src/lib/security/safe-fetch.webhook.integration.test.ts` | `8ea703a7af4bab68a8ff91937e8edb79640b9e0bbd883e6d9bc6a89b3481128d` | 3 |
| D03 | `src/lib/security/safe-fetch.tls-ip.test.ts` | `210110c8c86ff603b08f1f8c2fa6e80a64951eba3267f01cfea499a6ce15a796` | 3 |
| D04 | `src/lib/security/safe-fetch.decoding-chain.test.ts` | `c3a492319a0abde3db1c4b6305cc8896082cc540715295b5e225aac0f57ca340` | 20 |
| D05 | `src/lib/security/safe-fetch.decompression.test.ts` | `90b655656a0dc1a09d8e27e2f7a67368e2053a9c779f33ddad0c1b398661b200` | 13 |
| D06 | `src/lib/security/safe-fetch.lifecycle.integration.test.ts` | `446774725fe19b2d00516a01b3713b7a0d77e12702f1d4f2df0016f53fb0de1f` | 15 |

All six current worktree hashes equal the corresponding Git-8C `HEAD` blobs.

## E. Supporting R1 reports

| ID | Path | SHA-256 | Role |
|---|---|---|---|
| E01 | `/home/ubuntu/sightrecon-reports/phase-7r-git8c-r1-safe-fetch-decoder-completion-20261128T074912Z/SAFE_FETCH_DECODER_COMPLETION_FIX_PLAN.md` | `74659a573b7f2451712130d931ac45d19aaf72451ff469dd313dc0ebd0e0779d` | Read-only root-cause analysis and acceptance design |
| E02 | `/home/ubuntu/sightrecon-reports/phase-7r-git8c-r1-safe-fetch-decoder-completion-20261128T074912Z/READ_ONLY_EVIDENCE.txt` | `f173dd334b4481ce5fbf6d5bb0a002ecc2ca4271b145758abadc556d2cbfcf41` | Baseline identity, Node stream contract, isolated probe |
| E03 | `/home/ubuntu/sightrecon-reports/git-8c-r1-wp-workspace-preparation-20261128/GIT8C_R1_WP_WORKSPACE_AND_IMPLEMENTATION_PLAN.md` | `a1f0ca2029a364313a029f6e6be42ceb26f3e2ff8c9cda791515dd3c4f5b076c` | Isolated workspace identity and test requirements |
| E04 | `/home/ubuntu/C-R1-G03B-Local-Proxy-Egress-Diagnostic-Report.md` | `494e290cfbe2d0b1bc380c2f287b854b3178e7f1d13874e23ee126fa1d93985b` | Independent-review-approved local SOCKS5/Xray egress diagnostic; BLOCKED / INCONCLUSIVE |

## F. Version-separation observations

These VPS observations were recorded during the original 2026-11-29 audit and
were not rechecked by C-R1-FINAL-R1.

| ID | Location | Observed version | Meaning |
|---|---|---|---|
| F01 | VPS `vmi3756656:/home/ubuntu/sightrecon/src/lib/security/safe-fetch.ts` | `e35dd2d8e5a9d7265982906e97b95ddb74a68eeb43672679f462f391619121a7` | VPS canonical project is not the local R1 fixed source |
| F02 | VPS R1 workspace `safe-fetch.ts` | `ceb3b6929809c45ebc37b0cfb2a410b7bf6230942ac9e05625b956345cf8bf8a` | VPS R1 duplicate contains the baseline source |
| F03 | VPS R1 workspace decoder test | `da0e86a848eb981d05039629095ea581dfc191eead18ea9ce8bfa274410e60f9` | VPS R1 duplicate contains an older test |
| F04 | Local final test | `65d5e09a88c3100cbc9165174c1f2e83da1aa1884f99355de9d0affa31332d92` | Required final version exists locally and matches the task value |

## G. Acceptance status and blockers

| ID | Status | Evidence |
|---|---|---|
| G01 | **CLOSED for final local versions:** final typecheck previously failed | C06: exit 0 / 0 diagnostics; C07 retains the superseded exit 2 / 393-diagnostic event |
| G02 | **OPEN:** final source/test are not sealed to an immutable commit/tree | Local Git status remains one modified tracked source and one untracked final test; HEAD remains baseline `4ac06925…` |
| G03 | **OPEN:** VPS R1 duplicate is stale | F02/F03 versus A01/A02 |
| G04 | **OPEN evidence limitation:** exact B02 backpressure values are not final-hash-bound | B02 prints `6/6` before removing temporary diagnostics; no hash immediately precedes that run |

Status change:

- Formal acceptance remains blocked by G02–G04; technical validation PASS is
  not R1 overall PASS.

## H. Integrity and verification

- Existing evidence was read only and was not moved, deleted, or overwritten.
- Prisma generation left source `b25cf80b…` and test `65d5e09a…` unchanged.
- Final typecheck left source, test, `default.d.ts`, and `index.d.ts` hashes
  unchanged.
- The final typecheck updated the ignored
  `tsconfig.typecheck.tsbuildinfo` from SHA-256
  `7cba9ac880344d86da600bcf6b10e3c6f30c4870e484fe62ce52b8609c4f4a4f`
  to `f05909929584b4268d11778d4bc32df19563338652de4ca133110e273729e7df`.
- R3C's transient `/tmp` captures are no longer present; B06 preserves the
  complete 315-byte stdout, empty stderr, metadata, diagnostics count, and
  pre/post hashes.
- The archive checksum manifest is `SHA256SUMS`; its own digest is in
  `SHA256SUMS.sha256`.

## I. Immutable candidate and revision scope

| ID | Evidence | Hash / result | Meaning |
|---|---|---|---|
| I01 | Git-8C candidate bundle | `28fa62f2a0b686c26cd26f8c3a31c4b569e8d15fcc46ba77a454172791a9c4c5` | Matches its pre-existing `.sha256` manifest; mtime remains `2026-11-22T21:35:18.533230732+08:00` |
| I02 | Git-8C candidate manifest | `/home/ubuntu/sightrecon-sr-edge-remediation-20261122/reports/phase-7r-git-8c-immutable-candidate-20261122T212709+0800/sightrecon-git8c-candidate.bundle.sha256` | Records the same candidate digest |

C-R1-FINAL-R1 did not rerun RED, GREEN, backpressure, tail sentinel,
regressions, generation, or typecheck. It did not modify production or test
source, dependencies, runtime, VPS state, or the immutable candidate. Only the
acceptance report and this evidence index are revised for documentation
archival.

