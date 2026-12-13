# WBS-PG-029 `/card` Independent Review Closure Investigation

## Final Classification

| Gate | Result |
| --- | --- |
| Investigation scope | Four requested items completed |
| Source modification | `NONE` |
| Deployment / restart / DB / DNS / CDN operation | `NONE` |
| Protected files (`PROJECT_STATE.md`, `tasks/current.md`) | `NOT MODIFIED` |
| Auto-stamp implementation review | `COMPLETE_WITH_FINDINGS` |
| Recommended freeze | `PROVIDED / OWNER DECISION PENDING` |
| 14 line-stamp engine-vs-production matrix | `COMPLETE` |
| Screenshot and manifest hash integrity | `VERIFIED` |
| Visual parity | `NOT ACCEPTED` |
| Build/artifact hash integrity | `VERIFIED` |
| Clean-commit reproducibility | `NOT MET` |
| Overall WBS-PG-029 acceptance | `BLOCKED / PASS NOT DECLARED` |

This report closes the requested read-only investigation, not WBS-PG-029 acceptance.
It does not declare WBS-PG-029 PASS. Final verdict remains with the separate ChatGPT
review and the product owner.

## Baseline and Evidence Boundary

| Item | Value |
| --- | --- |
| IPScopes repository | `/home/ubuntu/IPScopes` |
| IPScopes remote | `https://github.com/Duoniu-ai/IPScopes.git` |
| Branch | `docs/cleanip-v2-full-site-acceptance-20261210` |
| Current HEAD / implementation baseline | `b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257` |
| Isolated-build source HEAD | `380015191f4aa67aed0584a7be526144ced28833` |
| Isolated-build Git tree | `12fbb9cf2a61eb56cd6957715459ef0f95b81e12` |
| Codex handoff | `Duoniu-ai/Codex@84e74002da43182d87331736cfa7feb4242fcccb` |
| Worktree | Pre-existing dirty worktree; preserved |

Primary records:

- [Implementation report](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/output/playwright/wbs-pg-029-implementation-20261213/REPORT.md)
- [Implementation evidence index](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/output/playwright/wbs-pg-029-implementation-20261213/EVIDENCE_INDEX.md)
- [Unresolved blockers](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/output/playwright/wbs-pg-029-implementation-20261213/UNRESOLVED_BLOCKERS.md)
- [Owner-frozen core rules](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/docs/decisions/wbs-pg-029-card-product-rules.md)
- [Codex handoff](https://github.com/Duoniu-ai/Codex/blob/84e74002da43182d87331736cfa7feb4242fcccb/output/playwright/wbs-pg-029-implementation-20261213/HANDOFF.md)

The three owner-frozen core product rules were treated as immutable:

1. Four-character codes are read-only `legacy-v0`; readable long links are canonical.
2. The 14 line stamps require verifiable evidence; automatic mode emits at most one;
   the 10 fun stamps remain freely selectable.
3. `ipscopes-demo-v1` is deterministic synthetic data and remains visibly and
   accessibly marked.

## Executive Findings

1. **Automatic-selection engine exists and is deterministic, but the current source
   qualification policy is too broad.** The engine accepts any item labelled class A/B
   unless it is explicitly a provider or declaration. It does not map each stamp to an
   approved source class, source identity, required evidence shape, or minimum source
   count.
2. **Only `clean` is connected to a normal-card verified evidence producer.** The current
   adapter can also create provider-only `home`/`native`, but those are C-class and never
   render. The other 11 line stamps have no card-connected production evidence producer.
3. **The normal adapter has two truth risks.** It assigns `observedAt = now` even when the
   underlying provider snapshot may be cached for up to 24 hours, and `clean` can be
   derived from a partial risk-flag vector because the adapter does not require the full
   purity input set or `network.complete`.
4. **Visual evidence files are intact, but visual parity is materially incomplete.**
   The report-card V2 omits the master's reference-factor, risk-check and use-case sections;
   the 720-wide card, bar and badge exports are visibly clipped/crowded; responsive gallery
   column rules differ at 320, 390 and 768; and the same `8.8.8.8` input renders a different
   score/classification (`84 / 非纯净IP` in V2 versus `73 / B / 机房IP` in the master).
5. **Build evidence is hash-complete but not reconstructible from Git alone.** The build
   used `3800151` plus a dirty input tree containing 783 untracked build-input files. The
   retained snapshot is internally reproducible and still matches the current input set,
   but WBS-PG-029 is not based on a clean, self-contained commit.
6. **Commit-boundary issue:** `410a0ff`, described as the card test correction, actually
   added the previously untracked `tests/d-fb-02-three-page-upgrade.test.ts`. That file also
   asserts `/faq` and `/iptypes`, and was present as `??` in the build manifest before the
   commit. The implementation report's assertion that only task-specific files were staged
   is therefore not fully supported.

## 1. Automatic Stamp Rules

### 1.1 Confirmed Current Behavior

Source:

- [`shared/constants/card-stamps.ts`](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/shared/constants/card-stamps.ts)
- [`server/services/card/stamp-evidence.ts`](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/server/services/card/stamp-evidence.ts)
- [`server/services/card/stamp-evidence-source.ts`](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/server/services/card/stamp-evidence-source.ts)
- [`server/utils/card-intel.ts`](https://github.com/Duoniu-ai/IPScopes/blob/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/server/utils/card-intel.ts)

Current automatic priority, highest first:

```text
gia > cn2 > cmin2 > 9929 > 4837 > iplc > iepl > sanwang
    > unlock > native > home > dual > clean > bgp
```

Confirmed flow:

1. `random` is normalized to `auto`.
2. `badge` returns no stamp.
3. `none` returns no stamp.
4. A fun stamp renders immediately as `user_fun`, with no factual evidence.
5. `auto` walks the priority list and selects the first stamp with at least one fresh,
   non-conflicting class A/B `verified` item. It emits at most one stamp.
6. A requested line stamp searches only matching evidence; selecting it never creates
   evidence.
7. Any matching `conflict` suppresses that stamp even if another source says verified.
8. If auto finds no verified candidate, its withheld state priority is
   `conflict > stale > provider_reported > unavailable`.
9. For equal stamp and class, candidate sources are sorted lexicographically by source ID.
   The implementation does not prefer the newest source or the highest confidence.

### 1.2 Confirmed Current TTLs

`validUntil`, when parseable, overrides the TTL. Otherwise the resolver uses
`observedAt + per-stamp TTL`.

| Evidence group | Stamps | Current TTL |
| --- | --- | ---: |
| Route/transit/quality | `gia`, `cn2`, `cmin2`, `9929`, `4837` | 24 h |
| Dedicated-circuit/optimized-route | `iplc`, `iepl`, `sanwang` | 24 h |
| Streaming unlock | `unlock` | 24 h |
| Provider/consensus classification | `native`, `home` | 7 d |
| Own dual-stack observation | `dual` | 24 h |
| Purity-derived clean | `clean` | 5 min |
| BGP RIB presence | `bgp` | 6 h |

An invalid/missing `validUntil` or `observedAt` fails closed as stale/unavailable. Future
timestamps are not clamped, and malformed `validUntil` silently falls back to `observedAt`.

### 1.3 Provider-Only Behavior

Current adapter behavior is:

- Provider classification strings `residential`, `hosting` and `native` are recognized.
- `residential` produces a C-class `home` item in `provider_reported` state.
- `hosting` produces a C-class `home` item in `provider_reported` state.
- Residential plus hosting produces `conflict` items for `home`.
- A provider `native` label produces a C-class `native` item in `provider_reported` state.
- Provider items are incompatible with verified selection because verification requires
  class A/B and rejects `sourceType = provider`.
- Therefore provider-only `home`/`native` never renders as a line stamp. They may only
  explain why a line stamp was withheld.

The adapter recognizes these classes only when the exact provider field is exposed at
`record.type` or `record.company.type`. The broader product statement
"provider consensus or authoritative evidence" is not enforced by this adapter.

### 1.4 Findings Requiring Closure

| ID | Finding | Factual basis | Effect |
| --- | --- | --- | --- |
| AS-01 | No per-stamp source allowlist | Resolver accepts any A/B `ipscopes_observation` or `authoritative_snapshot`; it does not ask whether that source can prove GIA, IPLC, unlock, etc. | A syntactically compatible but semantically wrong source can render a factual stamp. |
| AS-02 | `native`/`home` consensus is not enforced | One class A/B evidence item is enough; the runtime adapter supplies only provider C. | The advertised consensus rule is not implemented end-to-end. |
| AS-03 | Attestation handling is inconsistent | Resolver type permits `attestation`, but the sanitizer rejects it before resolution. | Valid IPLC/IEPL/3-NET attestations cannot enter through the documented sanitizer path. |
| AS-04 | Clean may be based on partial risk data | `clean` requires only `good + hitCount = 0`; `fetchIntel` does not require `network.complete` or all nine risk flags. | Missing fields can appear as “zero findings” and produce a verified `clean`. |
| AS-05 | Freshness timestamp is card-refresh time, not upstream observation time | `checkedAt = now`; provider snapshot cache is 24 h and `network.retrievedAt` is not passed into evidence. | A 24-hour-old provider snapshot can be relabelled as a fresh score observation every five minutes. |
| AS-06 | Equal-stamp tie-break is lexical | A/B then source ID; no newest/confidence preference. | Determinism is achieved, but source choice is not the strongest or newest evidence. |
| AS-07 | Conflict handling is per stamp, not global | A verified lower-priority stamp can still be selected when a higher-priority stamp conflicts. | This is defensible only if explicitly frozen; the current rule is not stated in the owner record. |
| AS-08 | Invalid future timestamps are accepted | `observedAt + TTL > now` accepts future timestamps indefinitely until TTL is consumed. | Clock skew or malformed evidence can extend validity. |

### 1.5 Recommended Freeze

This is a recommendation, not an owner decision and not an implementation claim.

#### Priority

Freeze the existing priority unchanged:

```text
gia > cn2 > cmin2 > 9929 > 4837 > iplc > iepl > sanwang
    > unlock > native > home > dual > clean > bgp
```

Basis: it prefers the most specific contracted/route identity before generic routing,
classification, purity or plain RIB presence. No new product behavior is implied.

#### Evidence and Freshness Policy

| Stamp(s) | Minimum accepted evidence | Freshness | Required treatment |
| --- | --- | --- | --- |
| `gia` | Approved route-quality collector proving a CN2 GIA-specific path/product | 24 h | A public RIB or ASN ownership alone is insufficient |
| `cn2` | Approved transit/path observation distinguishing CN2 from generic transit | 24 h | Keep separate from GIA |
| `cmin2` | Approved CMIN2 transit/path observation | 24 h | ASN ownership alone is insufficient |
| `9929` | Approved AS9929 transit/path observation | 24 h | ASN ownership alone is insufficient |
| `4837` | Approved AS4837 transit/path observation | 24 h | ASN ownership alone is insufficient |
| `iplc` | Operator/admin attestation with source, scope, issue time and mandatory `validUntil` | Contract window | No generic 24-hour fallback |
| `iepl` | Operator/admin attestation with source, scope, issue time and mandatory `validUntil` | Contract window | No generic 24-hour fallback |
| `sanwang` | Multi-vantage route evidence or attestation | 24 h for observation; contract window for attestation | One CN egress-IP echo is insufficient |
| `unlock` | Named platform probe with service, result, collector version and observation time | 24 h | Absence of a negative result is not an unlock |
| `native` | Two independent current authoritative classifications or one IPScopes-owned authoritative observation | 7 d | Single provider C-class never qualifies |
| `home` | Two agreeing current residential-access observations and no hosting conflict, or one approved authoritative access-type source | 7 d | ISP/ASN ownership and PeeringDB organization type are insufficient |
| `dual` | Same-host/endpoint IPv4 and IPv6 observations within the window | 24 h | Unrelated service probes are insufficient |
| `clean` | Complete current IPScopes purity input set; good policy result; zero disqualifying flags | 5 min from actual source observation | Require all nine risk fields/complete snapshot; no partial-vector clean |
| `bgp` | IP is covered by the current promoted approved RIB snapshot | 6 h | Generic prefix announcement only; no route-quality inference |

#### Selection Algorithm

Recommended frozen algorithm:

1. Map each evidence item through a stamp-and-source verifier; arbitrary A/B is not enough.
2. Reject future timestamps and timestamps older than source-specific freshness.
3. Suppress a candidate if the same stamp has conflicting accepted evidence.
4. Sort candidates by specificity priority.
5. Within one stamp, prefer class A, then the latest valid observation, then source ID for
   deterministic tie-breaking.
6. Emit at most one verified line stamp.
7. Do not let provider-only, declaration-only, stale, conflict or unknown evidence render.
8. Define whether a conflict in a higher-priority stamp globally blocks auto or merely
   suppresses that candidate. Recommendation: suppress only that candidate, but report
   the conflict in diagnostics.
9. Reject `attestation` unless it has trusted source identity and `validUntil`.

#### Impact

- Truthfulness improves because provider labels, ASN ownership and generic prefix
  presence cannot become route-quality claims.
- Automatic stamps become rarer until real collectors exist; this is the correct result,
  not a failure to fabricate.
- IPLC/IEPL/3-NET require an operational attestation system and owner-defined validity.
- `clean` requires a small implementation correction before it can be accepted as
  fresh/full-input evidence.

Detailed per-stamp availability is in [STAMP_EVIDENCE_MATRIX.md](STAMP_EVIDENCE_MATRIX.md).

## 2. Visual Difference Conclusion

All 12 page pairs, 24 card-layout pairs, 27 stamp SVG pairs and the two contact sheets are
present, decodable and hash-consistent with `paired-evidence/MANIFEST.json` and
`paired-evidence/SHA256SUMS`. This proves evidence integrity, not visual parity.

Visual parity is **not accepted** because:

- V2's report card omits the master's reference-factor, risk-check and use-case sections.
- V2's same-state data differs from the master: `8.8.8.8` shows `84 / 非纯净IP` versus
  `73 / B / 机房IP`.
- At 720 CSS-pixel output, the V2 `card`, `bar` and especially `badge` screenshots are
  clipped/crowded; `badge` is only 33 px high at 360 and 66 px at 720 versus 49/98 px.
- At 390 and 768 the gallery column rules differ materially, producing page-height changes
  as large as 12,919 px.
- At mobile/tablet widths, the persistent IPScopes navigation overlays the controls.
- Brand, page hierarchy, control order, FAQ count and footer are clearly different.

Every screenshot path, hash, dimensions, height delta and keep/modify recommendation is
recorded in [VISUAL_DIFF_MATRIX.md](VISUAL_DIFF_MATRIX.md).

## 3. Build Reproducibility Conclusion

The build is traceable through a retained dirty-worktree snapshot and complete manifests:

- Build input manifest: 2,269 files, 42,837,548 bytes.
- Full artifact manifest: 4,523 files, 116,498,339 bytes.
- Build-input verification: 2,269/2,269 match.
- Artifact verification: 4,523/4,523 match.
- Current build-input set: same 2,269 paths and hashes; no extra/missing input.
- `fullArtifactSha256`: `2de5240d5a1e9ac564cb206c43a19a021f1527b0c96d55972b6ec2b9cb752fda`.
- Verified `.output` SHA-256: `aa65144e77ece1a56761cf9fef15c5cba55c3390d802756da79a4bb5662641b4`.

Classification:

```text
TRACEABLE_FROM_RETAINED_SNAPSHOT
NOT_REPRODUCIBLE_FROM_GIT_ALONE
CLEAN_COMMIT_REPRODUCIBILITY_NOT_PROVEN
ONLY_ONE_SUCCESSFUL BUILD RECORDED
```

The blocking fact is that 783 of the 2,269 build inputs were untracked at build time and
remain outside the Git commit. The final `b2c858c` does not reconstruct the entire build
input set by itself. Detailed evidence and the minimum additional proof plan are in
[BUILD_REPRODUCIBILITY.md](BUILD_REPRODUCIBILITY.md).

## 4. Remaining Acceptance Blockers

| ID | Blocker | Required closure |
| --- | --- | --- |
| IR-01 | Exact auto priority/TTL/provider policy not owner-frozen | Approve or revise Section 1.5 |
| IR-02 | Only `clean` conditionally connected; 13 other line stamps lack real production evidence | Decide whether collectors are required for acceptance; implement as separate authorized work |
| IR-03 | V2 report/card/bar/badge visual mismatches | Remediate or explicitly re-scope parity |
| IR-04 | Responsive gallery, page order, FAQ/footer differences | Approve target design or remediate |
| IR-05 | Same-input score/data differ | Define intentional product difference or align |
| IR-06 | Clean build source not represented by a clean Git commit | Commit build inputs and reproduce twice |
| IR-07 | Card-related commit contains an untracked three-page test file | Record boundary exception or correct source/commit lineage |
| IR-08 | Visual stamp comparison not deterministic for master `home` and `random` | Capture stable same-semantic master states |
| IR-09 | Independent ChatGPT verdict | Perform final review after blockers are decided |

## Final State

```text
AUTO_RULE_REVIEW=COMPLETE_WITH_RECOMMENDED_FREEZE
STAMP_ENGINE_MATRIX=COMPLETE
REAL_PRODUCTION_EVIDENCE=MATERIALLY_INCOMPLETE
VISUAL_EVIDENCE_INTEGRITY=VERIFIED
VISUAL_PARITY=NOT_ACCEPTED
BUILD_HASH_INTEGRITY=VERIFIED
CLEAN_GIT_REPRODUCIBILITY=NOT_MET
FORMAL_PG_029_ACCEPTANCE=BLOCKED
PG_029_PASS=NOT_DECLARED
DEPLOYMENT=NONE
```
