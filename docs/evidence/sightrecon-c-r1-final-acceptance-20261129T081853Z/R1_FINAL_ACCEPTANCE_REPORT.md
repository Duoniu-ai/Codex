# SightRecon C-R1 Final Acceptance Report

Revision: **C-R1-FINAL-R1**

Original recording: 2026-11-29T08:18:53Z

Revision recorded: 2026-12-05T11:47:42Z

Recorder working directory: `/home/ubuntu`

Formal acceptance result: **NOT GRANTED / HOLD**

Technical R1 validation status: **PASS, SUBJECT TO THE EVIDENCE LIMITATION IN SECTION 5**

## 1. Revised acceptance conclusion

The decoder-completion implementation now has complete technical validation
evidence for the recorded local R1 versions:

- final RED: 3/3 failed as expected on the unchanged Git-8C baseline source;
- final GREEN: 3/3 passed on the fixed source;
- four-stage decompression tail-sentinel validation: PASS;
- six unchanged Git-8C regression suites: 6 files / 88 tests passed;
- `pnpm db:generate`: exit 0, Prisma Client v6.19.3 generated;
- final `pnpm typecheck`: exit 0 with 0 diagnostics;
- production source and final test hashes were unchanged by generation and the
  final typecheck.

The 2026-11-29 typecheck failure remains preserved as historical evidence. It
was caused by the Prisma Client generation artifact not being present at that
time and is superseded for the final-version conclusion by the later R3C
successful revalidation. It is not deleted or reclassified as a pass.

Formal R1 acceptance is nevertheless not granted. The local final source and
test are still uncommitted/untracked and are not bound to an immutable Git
commit/tree. The VPS R1 duplicate remains different from the local final
version. The exact backpressure values observed in B02 also have a narrower
hash binding than the earlier report stated. Therefore, technical validation
PASS must not be represented as R1 overall PASS.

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

The following VPS observations are retained from the original 2026-11-29
read-only audit. The C-R1-FINAL-R1 revision did not access the VPS.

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

### Git-8C immutable candidate

The immutable candidate was not modified in this revision. Its current bundle
contains the same hash recorded by the pre-existing candidate checksum
manifest:

| Item | Observed value |
|---|---|
| Bundle | `/home/ubuntu/sightrecon-sr-edge-remediation-20261122/reports/phase-7r-git-8c-immutable-candidate-20261122T212709+0800/sightrecon-git8c-candidate.bundle` |
| SHA-256 | `28fa62f2a0b686c26cd26f8c3a31c4b569e8d15fcc46ba77a454172791a9c4c5` |
| Size | `2,883,003` bytes |
| Last modified | `2026-11-22T21:35:18.533230732+08:00` |

The manifest
`sightrecon-git8c-candidate.bundle.sha256` contains the same digest. This
revision only read and hashed the candidate.

## 3. Prisma generation and final typecheck

### 3.1 Final-version hashes

The final typecheck target was:

| Input | SHA-256 |
|---|---|
| `src/lib/security/safe-fetch.ts` | `b25cf80b8df2799b5a8ffd80882a6fc3e15819edb7401f6097b2249e96b44097` |
| `src/lib/security/safe-fetch.decoder-completion.test.ts` | `65d5e09a88c3100cbc9165174c1f2e83da1aa1884f99355de9d0affa31332d92` |
| `tsconfig.typecheck.json` | `1021ecdb0249318a4787bb4768299ee176a821f25a0a107f9d3991d29ddcab0b` |
| `tsconfig.json` | `eb4bc04d1a92ae9db303da15449db42b8421333ca876d54a2083945ea8909315` |

`tsconfig.typecheck.json` extends `tsconfig.json`. The inherited configuration
includes `**/*.ts`; the typecheck configuration excludes `backups`,
`lab-runtime`, and `node_modules`. The final test is inside typecheck scope.

### 3.2 Prisma Client generation

Session C-R1-R3 executed `pnpm db:generate` once on 2026-11-29 at
`17:48:26+08:00` with Node.js 20.20.2:

```text
Prisma schema loaded from prisma/schema.prisma
✔ Generated Prisma Client (v6.19.3) to
  ./node_modules/.pnpm/@prisma+client@6.19.3_.../node_modules/@prisma/client
  in 224ms
start_time=2026-11-29T17:48:26+08:00
end_time=2026-11-29T17:48:27+08:00
exit_code=0
```

The session recorded source `b25cf80b…` and test `65d5e09a…` both before and
after generation. Git status remained:

```text
 M src/lib/security/safe-fetch.ts
?? src/lib/security/safe-fetch.decoder-completion.test.ts
```

The original R3 stop condition expected the generated files at
`node_modules/.prisma/client`, which does not exist in this pnpm layout, so R3
did not run typecheck. The generation command itself succeeded.

### 3.3 R3B resolution of the generated path

R3B performed a read-only audit and established:

```text
actual package:
node_modules/.pnpm/@prisma+client@6.19.3_.../node_modules/@prisma/client

actual generated directory:
node_modules/.pnpm/@prisma+client@6.19.3_.../node_modules/.prisma/client
```

The generated directory is a sibling of `@prisma/client`, not a child of the
package. The type chain is:

```text
@prisma/client/package.json -> default.d.ts
default.d.ts -> .prisma/client/default
.prisma/client/default.d.ts -> ./index
.prisma/client/index.d.ts -> generated Prisma types
```

Generated declarations observed by R3B and R3C:

| File | Size | SHA-256 |
|---|---:|---|
| `default.d.ts` | 23 | `d5eb5865d4cbaa9985cc3cfb920b230cdcf3363f1e70903a08dc4baab80b0ce1` |
| `index.d.ts` | 3,119,601 | `23de7116989b6382c945003e3d5248519fa3298d50b520b25d0bccc5ae3c7f35` |

### 3.4 Historical typecheck failure

The original 2026-11-29T08:18:26Z run is retained as a superseded historical
failure:

- Exit code: **2**
- TypeScript diagnostics: **393**
- Diagnostic codes: TS7006 ×322, TS2305 ×38, TS2345 ×12, TS2322 ×10,
  TS2365 ×4, TS2339 ×4, TS18046 ×2, TS7053 ×1
- Directly visible failure source: missing `@prisma/client` generated types,
  followed by cascading implicit-`any` and related diagnostics.
- Source and test hashes remained `b25cf80b…` and `65d5e09a…`.

The complete historical output remains in `TYPE_CHECK_EVIDENCE.txt`.

### 3.5 Final typecheck success

After R3B established the actual generated path, C-R1-R3C ran exactly one
final `pnpm typecheck` at 2026-11-29T19:00:01+08:00:

```text
Command: pnpm typecheck
Node.js: 20.20.2
Exit code: 0
Stdout: 315 bytes
Stderr: 0 bytes
Diagnostics: 0
```

The complete stdout contained only the node-version precheck and
`tsc --noEmit -p tsconfig.typecheck.json`; stderr was empty. R3C recorded
`diagnostic_count=0`, with zero TS2305, TS7006, TS2345, and TS2322 diagnostics.

Immediately before and after the command, R3C recorded:

| Check | Before | After |
|---|---|---|
| Final source | `b25cf80b…44097` | `b25cf80b…44097` |
| Final test | `65d5e09a…32d92` | `65d5e09a…32d92` |
| Generated `default.d.ts` | `d5eb5865…b0ce1` | `d5eb5865…b0ce1` |
| Generated `index.d.ts` | `23de7116…c7f35` | `23de7116…c7f35` |
| Git status | one modified source; one untracked test | unchanged |

`tsconfig.typecheck.tsbuildinfo` changed from 335,656 bytes /
`7cba9ac8…4f4a4f` to 283,519 bytes /
`f05909929584b4268d11778d4bc32df19563338652de4ca133110e273729e7df`.
This is an allowed ignored incremental build artifact. No source, test,
configuration, schema, lockfile, or generated declaration changed.

The successful result supersedes the historical failure as the final-version
typecheck conclusion. The old failure remains recorded.

### 3.6 Evidence persistence

R3, R3B, and R3C raw execution records are preserved in their Codex session
JSONL files, with SHA-256 digests listed in the evidence index. The R3C
temporary `/tmp` capture files were no longer present during this revision;
the session itself preserves the complete 315-byte stdout, empty stderr,
command metadata, diagnostics count, and pre/post hashes.

## 4. Evidence status matrix

| Acceptance item | Result | Version binding and evidence |
|---|---|---|
| Production fix | Implemented; validation evidence present; not committed | Source `b25cf80b…`; one-line `finish` -> `end` diff; final GREEN and regression evidence below |
| Final RED | PASS as expected proof | Test `65d5e09a…` + original source `ceb3b692…`; 3/3 failed for the intended reasons |
| Final GREEN | PASS | Test `65d5e09a…` + fixed source `b25cf80b…`; 3/3 passed |
| Backpressure behavioral assertions | PASS on final test version | Final test `65d5e09a…` asserts pauses/resumes occur, counts match, all wire bytes are emitted, and four stages emit `finish,end` |
| Exact backpressure values | PASS with evidence limitation | `98,453` bytes and `6/6` pauses/resumes were printed on the immediately preceding diagnostic test version; B02 does not record that intermediate file's hash |
| Multilayer decompression tail sentinel | PASS | Four stages `gzip, br, deflate, gzip`; exact `\|final-readable-tail\|` retained |
| Six regression suites | PASS | Fixed source `b25cf80b…`; six unchanged Git-8C test files; 6 files / 88 tests passed |
| Prisma Client generation | PASS | `pnpm db:generate`; exit 0; v6.19.3 generated; source/test hashes unchanged |
| Final typecheck | **PASS** | Final source `b25cf80b…` + test `65d5e09a…`; exit 0; 0 diagnostics; hashes unchanged |
| Historical 2026-11-29 typecheck | **FAIL, superseded** | Exit 2; 393 diagnostics; retained unchanged as historical evidence |
| Overall R1 formal acceptance | **NOT GRANTED / HOLD** | Technical validation passes, but final source/test are not bound to an immutable commit/tree and VPS evidence uses different versions |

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

### B02 hash-binding audit

Session B02 SHA-256:
`425cc4e85e9706936994b3ad2e3a46de530c048155b08bac20303e5ca18b5cc6`.
Its command order shows:

1. At `2026-11-28T11:46:31.933Z`, the final test was copied to the isolated
   RED directory. The command printed baseline source `ceb3b692…` and final
   test `65d5e09a…`, then ran RED.
2. At `2026-11-28T11:46:40.847Z`, GREEN printed wire/emitted bytes `98,453`,
   pause/resume `6/6`, and four `finish,end` event pairs.
3. The session then states that the temporary diagnostic output was removed.
4. At `2026-11-28T11:47:03.916Z`, the session recorded source `b25cf80b…` and
   final test `65d5e09a…`.
5. The final GREEN run then passed 3/3 against that workspace state.

Binding conclusion:

- The final test hash is directly bound to the final RED evidence.
- The final source and final test hashes coexisted at the end of B02, and the
  final test then passed its built-in backpressure assertions.
- The exact `6/6` runtime values are not hash-bound to final test
  `65d5e09a…`: B02 does not print a hash immediately before step 2, and the
  file still contained temporary diagnostic output at that point.
- Therefore the final test's presence/equality bytes-emitted assertions are
  accepted, while `6 pauses / 6 resumes` remains a supporting observation
  from an unhashed intermediate diagnostic version. It must not be reported
  as a cryptographically or byte-for-byte hash-bound final-test value.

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
| B02: final RED/GREEN, backpressure, and tail evidence | `425cc4e85e9706936994b3ad2e3a46de530c048155b08bac20303e5ca18b5cc6` |
| R3: Prisma Client generation plus source/test integrity | `615c06423104fffaec87ae3f80cce8b0dfa3b967a5468a0e140fd01791980922` |
| R3B: generated path, type entry, and pnpm layout resolution | `748fd3b1d61d0e353af3e4a9d83fd872029f033a306c8f65e0e62fe95dc88162` |
| R3C: final typecheck exit 0 / 0 diagnostics / post-hash integrity | `ff097c7b0430ca99b4e0841c5f9ccefad84d0a838c94e8d1c63a1cbf65614736` |
| Historical final typecheck failure output | `dcb1d3387b93422a2590313bef29c009b9883848efee8876d2751fa24d8a9b96` |
| Original report before C-R1-FINAL-R1 revision | `cd0dd7ceb06c83dfbb42d178349d7c7410ddcc3e3d23472cf4435f14fd6fab4a` |
| Original evidence index before C-R1-FINAL-R1 revision | `4603da906fb0e7a197ff9279a0da842422cef32b7125ed00a1e3c28a4da86a48` |

Codex session paths:

```text
R3:
/home/ubuntu/.codex/sessions/2026/11/29/rollout-2026-11-29T17-47-09-01a226b3-88e8-76d2-813f-8f0169bf9f9d.jsonl

R3B:
/home/ubuntu/.codex/sessions/2026/11/29/rollout-2026-11-29T18-54-38-01a226f1-5067-7c51-87b8-62fed496662a.jsonl

R3C:
/home/ubuntu/.codex/sessions/2026/11/29/rollout-2026-11-29T18-57-30-01a226f3-ede5-7be2-97d1-721217f92328.jsonl
```

## 7. Revision record: added, corrected, and unresolved evidence

Added:

- successful `pnpm db:generate` evidence from R3;
- R3B's actual generated directory and type-entry resolution;
- final typecheck exit 0 with 0 diagnostics from R3C;
- pre/post source, test, generated-declaration, and build-artifact hashes;
- a direct B02 command-order audit for backpressure/version binding;
- current Git status and immutable-candidate hash verification.

Corrected:

- final typecheck changed from FAIL to PASS for the final recorded versions;
- the 2026-11-29 failure remains as a superseded historical event;
- C06 and G01 are updated without deleting the failure record;
- exact backpressure `6/6` is narrowed from a final-hash-bound value to an
  intermediate diagnostic observation;
- the report no longer treats the R3 stop at the nonexistent root-level Prisma
  path as evidence that generation failed.

Still not confirmed:

- the final local source/test pair is not sealed in an immutable Git
  commit/tree;
- the VPS R1 duplicate is not the local final version and was not rechecked in
  this revision;
- B02 did not hash the diagnostic test file version that printed `6/6`;
- this revision did not independently rerun any test, generation, or
  typecheck command.

## 8. Remaining limitations and acceptance blockers

1. Local production and test changes remain uncommitted/untracked:
   `M src/lib/security/safe-fetch.ts` and
   `?? src/lib/security/safe-fetch.decoder-completion.test.ts`. The pair is not
   bound to an immutable Git commit/tree.
2. The VPS R1 duplicate contains stale source/test versions and does not
   reproduce the local final hashes.
3. The VPS canonical project and local R1 workspace are different states; no
   synchronization or deployment was authorized or performed.
4. B02's exact `6/6` backpressure counts are not bound to the final test hash;
   only the final test's behavioral assertions are bound.
5. The prior typecheck blocker is closed for the recorded final local versions,
   but this does not remove the provenance blockers above.

## 9. Stop-condition compliance

This revision did not:

- modify production source or test source;
- rerun RED, GREEN, backpressure, multilayer decompression, or the six
  regression suites;
- rerun `pnpm db:generate` or `pnpm typecheck`;
- build, install dependencies, or alter the runtime;
- modify TypeScript configuration;
- commit, push, or merge source code;
- modify Git-7, the Git-8C immutable candidate, or formal-build source;
- modify the VPS project, production environment, database, Scrapling, or
  Cloudflare;
- deploy or execute a release;
- delete, move, or overwrite historical evidence.

Documentation commit/push is performed only for the revised report and evidence
index under the configured documentation repository.

