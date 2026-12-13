# WBS-PG-029 Build Reproducibility Recheck

## Conclusion

```text
RETAINED_SNAPSHOT_TRACEABILITY=VERIFIED
CURRENT_INPUT_MATCH=VERIFIED
ARTIFACT_HASH_INTEGRITY=VERIFIED
GIT_COMMIT_ONLY_REPRODUCIBILITY=NOT_MET
TWO_BUILD_BYTE_REPRODUCIBILITY=NOT_PROVEN
```

Do not describe the existing build as a clean-commit build. It was a deterministic-input
snapshot build over a pre-existing dirty worktree.

## Recorded Build Identity

| Item | Value |
| --- | --- |
| Run ID | `20261213T092132996Z-wbs-pg-029-card-380015191f4a` |
| Build ID | `d2c545c6-ca0e-442d-8e07-9b578ee3ba89` |
| Build tag | `ca0e4cad9e` |
| Source HEAD | `380015191f4aa67aed0584a7be526144ced28833` |
| Source tree | `12fbb9cf2a61eb56cd6957715459ef0f95b81e12` |
| Working tree clean | `false` |
| Build started | `2026-12-13T09:21:32.996Z` |
| Build finished | `2026-12-13T09:23:09.166Z` |
| Node | `v24.21.0` |
| npm | `11.19.0` |
| Nuxt | `3.17.5` |
| Nitro | `2.13.4` |
| Preset | `node-server` |

Commands recorded by the build:

```text
npm ci --ignore-scripts
npm run build
locked build:nuxt + build:post
```

## Source Inputs

| Item | Value |
| --- | --- |
| Source snapshot | `/home/ubuntu/IPScopes-builds/snapshots/20261213T092132996Z-wbs-pg-029-card-380015191f4a` |
| Source manifest | `SOURCE_FILES.sha256` |
| Input files | 2,269 |
| Input bytes | 42,837,548 |
| Source fingerprint | `34d667703c0545f0c9010a5094dcbc303981feb3ce4dbd29f8c2ea67145fe6c2` |
| Build-time input status | 156 modified, 2 deleted, 783 untracked |
| Tracked build inputs | 1,486 |
| Untracked build inputs | 783 |

The build script intentionally includes tracked and untracked files under
`app`, `server`, `shared`, `public`, `types`, `db`, `scripts`, `ops`, plus
`nuxt.config.ts`, `package.json`, `package-lock.json` and `tsconfig.json`.

### Verification Performed

From the retained source snapshot:

```text
sha256sum -c --quiet ../SOURCE_FILES.sha256
```

Result: zero failures, 2,269/2,269.

Current working-tree build-input set:

```text
recorded=2269
current_existing_inputs=2269
extra=0
missing=0
```

Every recorded current input hash also matches. However, Git still does not contain the
783 untracked inputs, so a fresh checkout of `b2c858c` cannot recreate the build source.

## Artifact

| Item | Value |
| --- | --- |
| Artifact root | `/home/ubuntu/IPScopes-builds/artifacts/20261213T092132996Z-wbs-pg-029-card-380015191f4a` |
| File manifest | `ARTIFACT_FILES.sha256` |
| File count | 4,523 |
| Bytes | 116,498,339 |
| Full artifact SHA-256 | `2de5240d5a1e9ac564cb206c43a19a021f1527b0c96d55972b6ec2b9cb752fda` |
| `.output` files | 2,253 |
| `.output` bytes | 73,647,482 |
| Verified `.output` SHA-256 | `aa65144e77ece1a56761cf9fef15c5cba55c3390d802756da79a4bb5662641b4` |
| Client SHA-256 | `ab7dd8620fd0d22e66ead3fab7136ff19e292aa685e8e8bffba582f5f51b35a3` |
| Server SHA-256 | `0b315c0b64c3620da4722a9453eefd49c2f39c375639f4531232c5d055b3d41e` |
| Collector runtime SHA-256 | `dc39387b00e9cff0d496188a79afcd2ed0a2b2487455102ce98ce16eb6c8688b` |

Verification:

```text
sha256sum -c --quiet ARTIFACT_FILES.sha256
```

Result: zero failures, 4,523/4,523.

## Source Delta at Final Archive Commit

From build source `3800151` to archive baseline `b2c858c`:

- Runtime source under `app/`, `server/`, `shared/`, `scripts/` or decision docs:
  byte-identical in the compared scope.
- Only tracked source-side addition: `tests/d-fb-02-three-page-upgrade.test.ts`.
- That test was `??` in the build manifest before `410a0ff` committed it.
- The file includes `/faq` and `/iptypes` assertions in addition to `/card` assertions.

This does not change the built runtime artifact, but it weakens the statement that only
task-specific files were staged and that all test evidence was captured by a clean,
pre-existing test set.

## Why Bit-for-Bit Rebuild Is Not Yet Proven

1. Only one successful isolated build is recorded.
2. The artifact contains a generated build ID, which can vary by build.
3. 783 build inputs are outside Git.
4. No second independent build from the retained snapshot is recorded.
5. Git-only reconstruction from `b2c858c` is therefore impossible without the external
   snapshot or a supplement containing all 783 untracked inputs.

## Minimum Additional Proof

1. Create one source-only commit containing all 2,269 build inputs, including the 783
   currently untracked files and required deletions; exclude unrelated generated archives.
2. Archive or otherwise preserve the exact source-only commit and build environment:
   OS/architecture, Node/npm, lockfile, npm registry, timezone/locale and relevant env.
3. Build twice from two clean `git archive` exports of that commit with `npm ci` and no
   `--skip-install`.
4. Verify both source manifests and report whether full artifact hashes are byte-identical.
5. If full bytes differ only because of build IDs/timestamps, define and verify a normalized
   reproducibility contract listing excluded volatile files.
6. Archive both logs and both artifact manifests, then run the relevant built-runtime
   smoke/route matrices against at least one artifact.

This is the minimum needed to change the conclusion from “traceable snapshot build” to
“clean-commit reproducible build.”
