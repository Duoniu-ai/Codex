# WBS-PG-029 Build Evidence

## A. Original Isolated Build Attempt

Command:

```text
npm run build:isolated -- --lane wbs-pg-029-card --skip-install
```

Recorded result: `FAILED`

Recorded baseline:

```text
dffc3282ea014519133f73aa945e7c6ae8bb6045
```

Run ID:

```text
20261206T072628913Z-wbs-pg-029-card-dffc3282ea01
```

The original log shows that the outer `npm run build` reached the repository's
native-island gate and stopped before Nuxt compilation:

```text
> duoniu-new-vue@0.1.0 verify:native-island
> node scripts/ui/build-native-island.mjs --check

native-island.js is stale:
current=dcb0eae85c9ac3999d44a92b024787ee59518896e5474319fd0471273d87550b
generated=bc5d2fc5fac2793648fd50933c86302c59a76ac0245f4eccf826364610dd09d5

[exit 1]
[isolated-build-error] Error: npm run build failed with exit 1
```

The isolated build manifest records `status: failed`.

This original command must be recorded as failed. It did not pass.

## B. Fallback Build Path

The fallback used the same isolated source snapshot:

```text
/home/ubuntu/IPScopes-builds/snapshots/20261206T072628913Z-wbs-pg-029-card-dffc3282ea01/src
```

Commands recorded in the original evidence:

```text
npm run build:nuxt
npm run build:post
```

The original evidence records both as `PASS`. There is no retained raw stdout
log for those two fallback commands in the inspected artifact directory. The
following generated-artifact observations support that they completed:

1. Nuxt/Nitro output exists at `.output`.
2. `.output/nitro.json` was written at `2026-12-06T07:27:39.587Z` and reports:
   - Nuxt `3.17.5`
   - Nitro `2.13.4`
   - preset `node-server`
3. `.output/public/_nuxt/builds/latest.json` records:

   ```json
   {
     "id": "abd2f500-e9c7-4fd0-a217-99f7d2f76f76",
     "timestamp": 1796542027663
   }
   ```

   This matches the build ID in `BUILD_VERIFICATION.json`.
4. The built SVG route chunk
   `.output/server/chunks/routes/c/_code_.get.mjs`:
   - SHA-256:
     `3b70941a3f13e0cd9d5a929f303048fc493d3dfbf241bdee1f52ee71f2935fc4`
   - size: 23,854 bytes
   - timestamp: `2026-12-06T15:27:39.555303481+08:00`
   - contains `linearGradient`, `card-pattern`, `card-glow` and `zh-TW`.
5. The generated public JavaScript is obfuscated, consistent with
   `build:post` running `scripts/obfuscate-client.mjs`.

## C. Built Artifact Runtime

The resulting production server was exercised on:

```text
http://127.0.0.1:3279
```

Evidence:

| Check | Result |
| --- | --- |
| Generated at | `2026-12-06T07:29:25.982Z` |
| Matrix rows | 12 |
| Matrix passed | 12 |
| Matrix failed | 0 |
| Functional generated at | `2026-12-06T07:29:28.865Z` |
| Functional `pass` | `true` |
| Functional named checks true | 12/12 |
| Page errors | 0 |
| HTTP errors | 0 |

The server was not listening on ports `3278` or `3279` at evidence extraction
time, so the preserved JSON files and generated artifacts are the reproducible
runtime records. The evidence extractor did not restart either service.

## D. Build Snapshot Fidelity

The six runtime source files in the isolated build snapshot have the same
SHA-256 values as the current archived source:

| File | Match |
| --- | --- |
| `app/pages/card.vue` | `YES` |
| `server/api/card/view.get.ts` | `YES` |
| `server/routes/c/[code].get.ts` | `YES` |
| `server/utils/card-intel.ts` | `YES` |
| `server/utils/card-svg.ts` | `YES` |
| `shared/constants/card.ts` | `YES` |

Two non-build-input caveats:

1. The snapshot's verifier script hash is
   `7dc9f46c2fc170bc8cedd4b509e848d0ebd2d822f6b28a946cdf9a73e69d0091`.
   The current/archived verifier script hash is
   `0b7d16cda491d965d2e9dc8b5a234ece1330cd586dbed310a41dddd88c4576a8`.
   The only difference is one functional assertion string: the earlier
   visitor-IP Traditional Chinese phrase was replaced with
   `固定展示指定的 IP`, matching the fixed-IP path used by the runner.
2. `tests/wbs-pg-029-card-upgrade.test.ts` is not present in the build
   snapshot. It is a Vitest source file and was not part of the snapshot's
   build-input list.

## E. Classification

- Original isolated command: `FAILED`
- Fallback Nuxt build: `PASS` per original evidence and generated `.output`
- Fallback post-build: `PASS` per original evidence and generated obfuscated output
- Built artifact browser matrix: `12/12 PASS` per preserved evidence
- Built artifact functional checks: `PASS` per preserved evidence
- Production deployment: `NOT_PERFORMED`

The fallback path must not be represented as the original isolated build command
passing.
