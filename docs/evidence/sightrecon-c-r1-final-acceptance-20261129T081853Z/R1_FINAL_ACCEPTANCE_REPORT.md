# SightRecon C-R1 Final Acceptance Report

Recorded: 2026-11-29T08:18:53Z  
Recorder working directory: `/home/ubuntu`  
Acceptance result: **NOT PASSED / INCOMPLETE**

## 1. Acceptance conclusion

The implemented decoder-completion fix has reproducible final RED/GREEN evidence,
explicit backpressure evidence, multilayer decompression evidence, and six
regression suites with 88 passing tests.

Formal R1 acceptance cannot be granted in this round because the only typecheck
run against the final test version failed with exit code 2 and 393 TypeScript
diagnostics. The test file and production source hashes did not change during
that run.

This report records the result as an evidence-backed failure gate. It does not
claim that the R1 fix is unusable or that the failed diagnostics originate in
the R1 files. The observed failure prevents a formal PASS.

## 2. Actual workspace and version scope

### Local Ubuntu-Pc R1 workspace

| Item | Observed value |
|---|---|
| Host | `Ubuntu-Pc` |
| Workspace | `/home/ubuntu/sightrecon-git8c-r1-safe-fetch-decompression-completion` |
| Branch | `work/git-8c-r1-safe-fetch-decompression-completion` |
| HEAD | `4ac06925b84ebf9f9600e850022f0e14cec1a179` |
| Remote | `immutable-bundle` -> Git-8C candidate bundle used as the base |
| Worktree state | `M src/lib/security/safe-fetch.ts`; `?? src/lib/security/safe-fetch.decoder-completion.test.ts` |
| Production source SHA-256 | `b25cf80b8df2799b5a8ffd80882a6fc3e15819edb7401f6097b2249e96b44097` |
| Final test SHA-256 | `65d5e09a88c3100cbc9165174c1f2e83da1aa1884f99355de9d0affa31332d92` |
| Git-8C baseline source SHA-256 | `ceb3b6929809c45ebc37b0cfb2a410b7bf6230942ac9e05625b956345cf8bf8a` |

The production change is exactly one line:

```diff
-    limiter.once("finish", markStageComplete);
+    limiter.once("end", markStageComplete);
```

`git diff --check` completed successfully. No commit, push, merge, deployment,
database operation, Scrapling operation, or Cloudflare operation was performed.

### VPS observations

The intended VPS was reached read-only as `ubuntu` on host `vmi3756656`
(`158.220.75.243`) through the existing SSH key/configuration.

| VPS path | Observed identity |
|---|---|
| `/home/ubuntu/sightrecon` | Detached HEAD, dirty worktree; `safe-fetch.ts` SHA-256 `e35dd2d8e5a9d7265982906e97b95ddb74a68eeb43672679f462f391619121a7` |
| `/home/ubuntu/sightrecon-git8c-r1-safe-fetch-decompression-completion` | HEAD `4ac069…a179`; `safe-fetch.ts` `ceb3b69…bf8a`; decoder test `da0e86a…e60f9` |

The VPS R1 duplicate is not synchronized to the local final version:

- VPS source `ceb3b692…` is the baseline, not the fixed `b25cf80b…`.
- VPS test `da0e86a8…` is not the required final `65d5e09a…`.
- Therefore, the final RED/GREEN and typecheck evidence in this report are
  bound to the local Ubuntu-Pc R1 workspace, not the VPS duplicate.

No VPS project, candidate, formal-build source, production service, database,
deployment, or release state was modified.

## 3. Final typecheck coverage and result

`tsconfig.typecheck.json` extends `tsconfig.json`. The inherited configuration
includes `**/*.ts` and excludes only `node_modules`; the typecheck configuration
additionally excludes `backups`, `lab-runtime`, and `node_modules`. The final
test path `src/lib/security/safe-fetch.decoder-completion.test.ts` is therefore
inside the configured typecheck scope.

| Configuration input | SHA-256 |
|---|---|
| `tsconfig.typecheck.json` | `1021ecdb0249318a4787bb4768299ee176a821f25a0a107f9d3991d29ddcab0b` |
| `tsconfig.json` | `eb4bc04d1a92ae9db303da15449db42b8421333ca876d54a2083945ea8909315` |

The earlier successful typecheck evidence belongs to an earlier test file,
SHA-256 `2b5b57c7f89811637f3b55062e1ca6df79a343c2862d1a081a64333ccb68736a`.
It does not cover the final test hash.

The required one-time typecheck for the final version was run at
2026-11-29T08:18:26Z with Node.js 20.20.2:

```bash
pnpm typecheck
```

Result:

- Exit code: **2**
- TypeScript diagnostics: **393**
- Diagnostic codes: TS7006 ×322, TS2305 ×38, TS2345 ×12, TS2322 ×10,
  TS2365 ×4, TS2339 ×4, TS18046 ×2, TS7053 ×1
- Directly visible failure source: `@prisma/client` does not expose the
  generated Prisma types expected by the project, followed by cascading
  implicit-`any` and related diagnostics.
- No diagnostic explicitly names the final decoder-completion test file.
- A global typecheck PASS cannot be inferred from that absence because the
  command itself failed.
- Test hash before and after: `65d5e09a…32d92` (unchanged).
- Source hash after: `b25cf80b…44097` (unchanged).
- The ignored incremental artifact
  `tsconfig.typecheck.tsbuildinfo` has SHA-256
  `7cba9ac880344d86da600bcf6b10e3c6f30c4870e484fe62ce52b8609c4f4a4f`.

The complete captured stdout/stderr and exit state are preserved in
`TYPE_CHECK_EVIDENCE.txt`.

## 4. Evidence status matrix

| Acceptance item | Result | Version binding and evidence |
|---|---|---|
| Production fix | Implemented; validation evidence present; not committed | Source `b25cf80b…`; one-line `finish` -> `end` diff; final GREEN and regression evidence below |
| Final RED | PASS as expected proof | Test `65d5e09a…` + original source `ceb3b692…`; 3/3 failed for the intended reasons |
| Final GREEN | PASS | Test `65d5e09a…` + fixed source `b25cf80b…`; 3/3 passed |
| Backpressure fixture | PASS | Same final GREEN version; 98,453 bytes emitted, 6 pauses, 6 resumes |
| Multilayer decompression tail sentinel | PASS | Four stages `gzip, br, deflate, gzip`; exact `\|final-readable-tail\|` retained |
| Six regression suites | PASS | Fixed source `b25cf80b…`; six unchanged Git-8C test files; 6 files / 88 tests passed |
| Final typecheck | **FAIL** | Final test `65d5e09a…`; exit 2; 393 diagnostics; complete output archived |

## 5. Detailed test evidence

### Final RED

The final test was copied unchanged into isolated directory
`/tmp/sightrecon-git8c-r1-red.ucnEyV`, with the Git-8C baseline source.

```text
source: ceb3b6929809c45ebc37b0cfb2a410b7bf6230942ac9e05625b956345cf8bf8a
test:   65d5e09a88c3100cbc9165174c1f2e83da1aa1884f99355de9d0affa31332d92
result: 3 failed / 3
```

Observed failures:

- Premature settlement: `expected 'fulfilled' to be 'pending'`.
- Late decompression error ignored: `expected 'resolved' to be 'rejected'`.
- Multilayer tail mismatch: `expected false to be true`.

The RED run returned exit code 1. The isolated directory was temporary and is
not required to reconstruct the result because the raw command and output are
preserved in the final RED/GREEN session.

### Final GREEN

Against the fixed source in the local R1 workspace:

```text
source: b25cf80b8df2799b5a8ffd80882a6fc3e15819edb7401f6097b2249e96b44097
test:   65d5e09a88c3100cbc9165174c1f2e83da1aa1884f99355de9d0affa31332d92
result: 1 file passed; 3/3 tests passed
exit:   0
```

### Backpressure fixture

The final test fixture uses a stateful source pump. `pause()` stops the source,
`resume()` restarts it, and the final test asserts:

- `pauseCount > 0`
- `resumeCount > 0`
- `resumeCount === pauseCount`
- `bytesEmitted === wire.byteLength`
- all four limiter stages emit both `finish` and `end`
- the complete decoded body exactly equals prefix plus final sentinel

Observed runtime values:

```text
wireBytes: 98453
emittedBytes: 98453
pauseCount: 6
resumeCount: 6
stageEvents: [[finish,end],[finish,end],[finish,end],[finish,end]]
```

### Multilayer decompression tail sentinel

The final test uses four decoder stages and a deterministic 96 KiB
pseudorandom prefix. The exact final sentinel is `|final-readable-tail|`. The
assertion compares the complete Buffer and byte length, then verifies all stage
events and backpressure counters.

### Six regression suites

Command evidence shows these six Git-8C test files running against the fixed
source:

| Test file | SHA-256 | Tests |
|---|---|---:|
| `safe-fetch.test.ts` | `d519764d823a3eb68c1d6f70a014721a3c384638f7383a1a7da8f1aed1909f9e` | 34 |
| `safe-fetch.webhook.integration.test.ts` | `8ea703a7af4bab68a8ff91937e8edb79640b9e0bbd883e6d9bc6a89b3481128d` | 3 |
| `safe-fetch.tls-ip.test.ts` | `210110c8c86ff603b08f1f8c2fa6e80a64951eba3267f01cfea499a6ce15a796` | 3 |
| `safe-fetch.decoding-chain.test.ts` | `c3a492319a0abde3db1c4b6305cc8896082cc540715295b5e225aac0f57ca340` | 20 |
| `safe-fetch.decompression.test.ts` | `90b655656a0dc1a09d8e27e2f7a67368e2053a9c779f33ddad0c1b398661b200` | 13 |
| `safe-fetch.lifecycle.integration.test.ts` | `446774725fe19b2d00516a01b3713b7a0d77e12702f1d4f2df0016f53fb0de1f` | 15 |

Result: `6 passed (6)` files, `88 passed (88)` tests.

These six files match their Git-8C `HEAD` content byte-for-byte. The six-suite
command deliberately excludes the new final test file, so it verifies
regression compatibility of the fixed source but does not replace final test
or typecheck evidence.

## 6. Existing reports and raw evidence

| Evidence | SHA-256 |
|---|---|
| `phase-7r-git8c-r1-safe-fetch-decoder-completion-20261128T074912Z/SAFE_FETCH_DECODER_COMPLETION_FIX_PLAN.md` | `74659a573b7f2451712130d931ac45d19aaf72451ff469dd313dc0ebd0e0779d` |
| `phase-7r-git8c-r1-safe-fetch-decoder-completion-20261128T074912Z/READ_ONLY_EVIDENCE.txt` | `f173dd334b4481ce5fbf6d5bb0a002ecc2ca4271b145758abadc556d2cbfcf41` |
| `git-8c-r1-wp-workspace-preparation-20261128/GIT8C_R1_WP_WORKSPACE_AND_IMPLEMENTATION_PLAN.md` | `a1f0ca2029a364313a029f6e6be42ceb26f3e2ff8c9cda791515dd3c4f5b076c` |
| Codex session with implementation, six regressions, and old-version typecheck | `16f3118c847e6e9a54cb2c113b506b11ee91b686716c5e288ea47607c256bc6f` |
| Codex session with final RED/GREEN, backpressure, and tail evidence | `425cc4e85e9706936994b3ad2e3a46de530c048155b08bac20303e5ca18b5cc6` |

## 7. Remaining limitations and open items

1. Final typecheck is not passing. This is a formal acceptance blocker.
2. The successful old typecheck covered test `2b5b57c…`, not final test
   `65d5e09a…`.
3. Local production and test changes remain uncommitted/untracked and are
   therefore not bound to an immutable commit or tree.
4. The VPS R1 duplicate contains stale source/test versions and does not
   reproduce the local final hashes.
5. The VPS canonical project and local R1 workspace are different states; no
   synchronization or deployment was authorized or performed.
6. This archive is local only. Per the explicit task stop condition, nothing
   was committed or pushed to the documentation repository.

## 8. Stop-condition compliance

This round did not:

- modify production source or test source;
- rerun RED, GREEN, backpressure, multilayer decompression, or the six
  regression suites;
- modify TypeScript configuration;
- commit, push, or merge;
- modify Git-7, the Git-8C immutable candidate, or formal-build source;
- modify the VPS project, production environment, database, Scrapling, or
  Cloudflare;
- deploy or execute a release;
- delete, move, or overwrite historical evidence.

