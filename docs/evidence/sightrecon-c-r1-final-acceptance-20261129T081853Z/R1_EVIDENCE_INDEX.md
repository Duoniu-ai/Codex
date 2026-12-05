# SightRecon C-R1 Evidence Index

Recorded: 2026-11-29T08:18:53Z  
Formal result: **NOT PASSED / INCOMPLETE**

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
| B02 | `/home/ubuntu/.codex/sessions/2026/11/28/rollout-2026-11-28T19-42-39-01a221f6-e89f-7401-9aca-1ace07c1273e.jsonl` | `425cc4e85e9706936994b3ad2e3a46de530c048155b08bac20303e5ca18b5cc6` | Final RED, final GREEN, backpressure counters, four-stage tail sentinel |
| B03 | `/home/ubuntu/sightrecon-reports/r1-final-acceptance-20261129T081853Z/TYPE_CHECK_EVIDENCE.txt` | Recorded in `SHA256SUMS` | Complete final typecheck stdout/stderr and exit code |

## C. Test-version and result matrix

| ID | Test/version | Source version | Result | Raw record |
|---|---|---|---|---|
| C01 | Final test `65d5e09a…` | Baseline `ceb3b692…` | RED: 3/3 failed as expected; exit 1 | B02 |
| C02 | Final test `65d5e09a…` | Fixed `b25cf80b…` | GREEN: 3/3 passed; exit 0 | B02 |
| C03 | Final test `65d5e09a…` | Fixed `b25cf80b…` | Backpressure: 98,453 emitted bytes; 6 pause / 6 resume | B02 |
| C04 | Final test `65d5e09a…` | Fixed `b25cf80b…` | Four decoder stages preserve `\|final-readable-tail\|` | B02 |
| C05 | Six Git-8C suites, hashes below | Fixed `b25cf80b…` | 6 files / 88 tests passed | B01 |
| C06 | Final test `65d5e09a…` | Fixed `b25cf80b…` | Typecheck: exit 2; 393 diagnostics | B03 |

The earlier successful typecheck in B01 covers old test
`2b5b57c7f89811637f3b55062e1ca6df79a343c2862d1a081a64333ccb68736a`,
not the final test. Therefore C06 is the applicable final typecheck result.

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

## F. Version-separation observations

| ID | Location | Observed version | Meaning |
|---|---|---|---|
| F01 | VPS `vmi3756656:/home/ubuntu/sightrecon/src/lib/security/safe-fetch.ts` | `e35dd2d8e5a9d7265982906e97b95ddb74a68eeb43672679f462f391619121a7` | VPS canonical project is not the local R1 fixed source |
| F02 | VPS R1 workspace `safe-fetch.ts` | `ceb3b6929809c45ebc37b0cfb2a410b7bf6230942ac9e05625b956345cf8bf8a` | VPS R1 duplicate contains the baseline source |
| F03 | VPS R1 workspace decoder test | `da0e86a848eb981d05039629095ea581dfc191eead18ea9ce8bfa274410e60f9` | VPS R1 duplicate contains an older test |
| F04 | Local final test | `65d5e09a88c3100cbc9165174c1f2e83da1aa1884f99355de9d0affa31332d92` | Required final version exists locally and matches the task value |

## G. Acceptance blockers

| ID | Blocker | Evidence |
|---|---|---|
| G01 | Final typecheck failed | B03: exit 2, 393 diagnostics |
| G02 | Final changes are not bound to a commit/tree | Local Git status: one modified tracked source and one untracked final test |
| G03 | VPS R1 duplicate is stale | F02/F03 versus A01/A02 |
| G04 | Documentation was not synchronized to a remote repository | Explicit stop condition prohibited commit/push |

## H. Integrity and verification

- Existing evidence was read only and was not moved, deleted, or overwritten.
- Test and production source hashes remained unchanged across the one-time
  final typecheck.
- The final typecheck generated or updated the ignored artifact
  `tsconfig.typecheck.tsbuildinfo`, SHA-256
  `7cba9ac880344d86da600bcf6b10e3c6f30c4870e484fe62ce52b8609c4f4a4f`.
- The archive checksum manifest is `SHA256SUMS`; its own digest is in
  `SHA256SUMS.sha256`.

