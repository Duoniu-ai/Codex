# WBS-PG-029 `/card` Product Rule Recommendations and Implementation Plan

> **For agentic workers:** This report is a decision package and implementation plan, not an authorization to implement it. After owner decisions are recorded, use `superpowers:executing-plans` or an equivalent reviewed execution workflow, one independently testable task at a time.

**Goal:** Close the remaining `/card` parity gaps without misrepresenting user declarations as verified network facts, while preserving demonstrably useful legacy links and isolating deterministic demo data from real visitor data.

**Architecture:** Keep the readable `/c/<layout>-<theme>-<width>-<lang>.svg` form as the canonical V2 protocol. Treat the mother's four-character form as a frozen, read-only `legacy-v0` decoder; put stamp selection behind an evidence-backed resolver; and render all gallery examples from a versioned IPScopes fixture rather than live IP intelligence.

**Tech Stack:** Nuxt 3, Vue 3, TypeScript, Nitro/H3 server routes, Vitest, Playwright, server-generated SVG.

**Spec:** This report plus the latest read-only gap report at [`Duoniu-ai/Codex@af04e42...`](https://github.com/Duoniu-ai/Codex/blob/af04e42ef140d7fafe0ac9c3983a63bce0fcbf45/output/playwright/wbs-pg-029-master-remaining-gap-20261213/REPORT.md).

## Status

`DECISION_RECOMMENDATIONS_AND_IMPLEMENTATION_PLAN_READY`

This turn did not implement source, change tests or configuration, deploy, restart services, query or modify databases, or change DNS/CDN. WBS-PG-029 remains on HOLD pending owner approval of the three product rules below and separate implementation authorization.

## 1. Executive Recommendations

### Decision 1: Four-character compatibility

**Recommendation: retain four-character URLs as strict read compatibility, but do not make them the new canonical output.**

The V2 encoder/decoder should share one pure `legacy-v0` codec. `/c/RHEK.svg` and all other valid legacy codes should render through the same card resolver and SVG renderer as long-format URLs. New page copy, embedding code and gallery links should continue to use the long, readable format. `/card.svg?...` should be added as a compatibility endpoint because the mother uses it for gallery and layout-default requests.

Reasons:

- The legacy encoding is fully recoverable and collision-free for every currently addressable value.
- It preserves existing external references without forcing the fragile, ambiguous four-character form back into all new links.
- Freezing the old tables prevents a future theme reorder or stamp addition from silently changing old URLs.
- It keeps the long format available for explicit `zh-TW`, future fields and unambiguous diagnostics.

This recommendation requires owner confirmation. It does not silently freeze legacy support.

### Decision 2: Stamps

**Recommendation: the 14 line stamps are factual assertions and require evidence; the 10 fun stamps are expressions and may be selected freely.**

“Auto” chooses at most one line stamp from verified evidence. If evidence is missing, stale or conflicting, the system renders no stamp. A user-selected line stamp requests verification; it does not itself become evidence. An optional future “self-declared” feature would need a separate visual and accessible treatment and must never be counted as verified.

Reasons:

- A public card carrying “CN2 GIA”, “IPLC” or “流媒体解锁” can be read as a measured network property.
- Provider labels, ASN ownership and prefix announcement are not sufficient proof of a specific optimized route or streaming unlock.
- The image format has limited room for explanatory caveats; the safest product rule is not to draw an unverified factual stamp.
- Fun stamps such as `VIP`, `666` and `来了老弟` are visibly playful and carry no technical claim.

This recommendation requires owner confirmation. It does not freeze an automatic-stamp algorithm.

### Decision 3: Demo fixture

**Recommendation: keep `203.0.113.42` only as the reserved documentation address of a new IPScopes-owned fixture, not as the mother's copied real-data record.**

Create `ipscopes-demo-v1` with deterministic synthetic location, organization, ASN, score, evidence and stamp data. Mark every demo SVG visibly as “示例数据” or “DEMO”, include the marker in accessible text, and exclude demo requests from upstream lookup, real-intelligence cache and statistics. Gallery images use demo mode; previews and embed code do not.

Reasons:

- `203.0.113.42` is in RFC 5737 TEST-NET-3 and is suitable for documentation without pretending it is a routable customer address.
- Reusing the mother's address preserves a familiar visual fixture while replacing unverifiable provenance with IPScopes-controlled data.
- A versioned fixture makes screenshots stable and prevents 44 gallery requests from causing 44 live upstream lookups.
- Explicit labels and namespace isolation prevent demo values from being mistaken for real detection results.

This recommendation requires owner confirmation. It does not freeze fixture content or visual rules.

## 2. Evidence Boundary

Three evidence sources were deliberately kept distinct:

| Source | Identity observed in this turn | What it can prove | What it cannot prove |
| --- | --- | --- | --- |
| Frozen mother ZIP | `cleanip全站复刻版_V2.zip`, SHA-256 `c96ca37a44206f6238d8abd7205eb311e539ac1ee8285569cdbd21ebca411e37` | Exact archived files, static HTML/SVG bytes, archived UI labels and asset hashes | Dynamic server behavior not present in `server.py`; live data or later algorithm changes |
| Current production mother | `https://cleanip.io`, build commit `71ed62da9448`, build ID `9e7a04b4-7841-460f-947f-971dcd622b3b`, observed 2026-12-13 | Current live behavior, response bytes, headers and executable front-end chunk at observation time | That the frozen ZIP was generated by exactly this build; long-term stability |
| IPScopes V2 source | HEAD `3552ceb624d29bce9a144c16c10ee43331bc6589`, branch `docs/cleanip-v2-full-site-acceptance-20261210`, dirty worktree | Current V2 implementation and local behavior of the running development instance | Production behavior; that dirty changes belong only to PG-029 |

Important distinctions:

- The frozen ZIP contains a static `c/RHEK.svg` for `43.139.19.236`, but its `server.py` delegates card assets to a generic static file server. It cannot prove dynamic four-character decoding or `demo=1`.
- Current production proves those dynamic behaviors through live executable code and HTTP observations. It does not retroactively prove the frozen ZIP contained the same code.
- Current V2 is a separate candidate. A successful V2 response cannot be used as evidence that the production mother behaves differently or vice versa.
- The file `public/ipscopes/c/RHEK.svg` is an archived static asset under `/ipscopes/c/`, not a working root `/c/RHEK.svg` dynamic route. Its title and data are mother artifacts, so it must not be presented as V2's implemented codec.

### Evidence hashes

| Artifact | SHA-256 / result |
| --- | --- |
| Frozen ZIP | `c96ca37a44206f6238d8abd7205eb311e539ac1ee8285569cdbd21ebca411e37` |
| Frozen `card.html` | `a371876090dc7b0f98003c772940cdc741ab475a445ff584a182515740b7a74b` |
| Frozen `c/RHEK.svg` | `1a0e07ff4ba30546a8db068299540e902ff28700f31188b79900d65ee49b980c` |
| Frozen `card.svg` | `96253804fd42778673efb2bf1355f2df96d53d816c817012334b3921994e8032` |
| Current production `/card` HTML observation | `43983b72c0e02e7b8e61bbd6290f48f8985d4d38773e4fa6006ff984e8e62ee7` |
| Current production `page-card.qgil4vaR.js` | `6bc2b123476893f0f31326f1e1b62bf59d8e3693eb47abd5149c7892913c8a39` |
| Current production `demo=1` SVG observation | `9d0adbeb63efa80a2f34a1d8dc3e7f10f939d8072f5c71ddd2d85be0342bb285` |
| Current production `/c/RHEK.svg` observation | `d9d0c1be83bf8a55351ee44f683e1b4e7dbb4f9b55e1eecfbcac8c91ea32db11` |

Production SVG hashes that contain the requester's address are request-specific observations, not permanent canonical hashes. The `demo=1` hash is expected to be stable only until the fixture or renderer version changes.

### V2 target source hashes observed before this report

| File | SHA-256 |
| --- | --- |
| `app/pages/card.vue` | `9b2aa284b57aaeb512e53cab8ebc05b1a483fe46bd82714de4edc3cd019ea96e` |
| `shared/constants/card.ts` | `2d958dea469bac42f9889e8601e7205c181beeae8dc8fc13e4b8f10e4a327bdf` |
| `shared/constants/card-themes.ts` | `57d759f29da49755c630c6eb0e83cf86710886b34418f80fc434f35848281962` |
| `server/utils/card-svg.ts` | `6daf67d8db3dd686e6681c943c0acae1eb6cfd8eb90ca47d7b46fd82d3a5b2e2` |
| `server/utils/card-intel.ts` | `bccb050e32a0880def489906090f6d2115b0f235eae0bf1e34de5bfa3af82b88` |
| `server/api/card/view.get.ts` | `505f32a778be3e54cf0970e2f841797a80e890c56c618bd5f23f12058b319ec6` |
| `server/routes/c/[code].get.ts` | `a581b83675558d14906f246bc3c47c6fc5d02f19eeb0a06843e67596d7de0bf3` |
| `tests/wbs-pg-029-card-upgrade.test.ts` | `e71ea2cd53e4e97a78f130cf82c07a41eb68c985d2de80cfb412948837c9d073` |
| `scripts/ui/verify-wbs-pg-029-card.mjs` | `e3f085561c39b06eed23c19719b175b1d5f66a2afde83b11013c53ee92a8ba8f` |

These V2 hashes describe the dirty candidate assessed here. They are not a freeze and must be rechecked when implementation begins.

## 3. Decision 1: Four-character Code Compatibility

### 3.1 What is verified

The current production front-end and black-box responses establish the following legacy-v0 layout:

| Field | Bits / valid values |
| --- | --- |
| Layout | 3 bits; `[card, report, bar, badge]` |
| Theme | 7 bits; 44 current themes by frozen order, plus `127 = random` |
| Stamp | Bits 10-14; `[none, auto, random, native, home, dual, clean, cn2, gia, 9929, cmin2, 4837, bgp, iplc, iepl, sanwang, unlock, vip, boss, passed, verified, 666, good, laodi, secret, lowkey, stable]` |
| Reserved payload bit | Bit 15; observed as zero and must remain reserved for legacy-v0 |
| Width | 3 bits; index `0 = layout default`, then `240/360/480/560/720` |
| Language | 1 bit; `1 = en`, `0 = zh` |
| Checksum | 3 high bits derived from the 20-bit payload |

The algorithm is:

```text
N = 2^23
mask = N - 1
F = 6017509
I = 2921079

xorShiftRight(x, s) = (x ^ (x >>> s)) & mask
permute(x) = xorShiftRight(
  ((xorShiftRight(((xorShiftRight(x, 12) * F) % N), 11) * I) % N),
  12,
)
checksum(payload) = (Math.imul(payload ^ 15450, 2654435761) >>> 29) & 7
encodedNumber = permute(payload | (checksum(payload) << 20))
code = base62(encodedNumber), exactly four characters, left-padded with 0
alphabet = 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz
```

The permutation is bijective over all 23-bit integers: right-xor is invertible from the high bit toward the low bit, and both multipliers are odd and therefore invertible modulo `2^23`. A full independent enumeration of the 58,320 combinations addressable by the current slot tables produced:

- `58,320` unique four-character codes;
- `0` collisions;
- `0` encode/decode identity failures.

The four current layouts have independently observed/default gold vectors:

| Configuration | Four-character code |
| --- | --- |
| `report + clean + none + 480 + zh` | `RHEK` |
| `card + clean + none + 480 + zh` | `RQRy` |
| `bar + clean + none + 480 + zh` | `RwD8` |
| `badge + clean + none + default-width + zh` | `1ImS` |
| `report + clean + auto + 480 + zh` | `1jD7` |
| `report + clean + random-stamp + 480 + zh` | `Txle` |

Production also accepted width-slot zero as layout-default: `/c/SBNK.svg` produced a 560-wide report, `/c/2dFB.svg` produced the 540-wide bar, and `/c/1ImS.svg` produced the 300-wide badge. This explains how legacy codes cover layout defaults even though `540` and `300` are not members of the five explicit width values.

### 3.2 Reversibility, collisions and malformed input

The encoding itself is complete and reversible, but a correct decoder must validate more than numeric reversibility:

1. Require exactly four ASCII base62 characters.
2. Preserve case; `RHEK` and `rhek` are different strings.
3. Parse the base62 number and require it to be less than `2^23`.
4. Invert the permutation and verify the three high checksum bits.
5. Require reserved payload bit 15 to be zero.
6. Reject theme values 44-126 and stamp indices 27-31.
7. Require layout 0-3 and width index 0-5.
8. Reject unsupported product combinations, including a badge with a non-`none` stamp if that rule is approved.
9. Re-encode the decoded value and require it to equal the original token exactly.
10. Map `bar` to V2 `banner`; keep `banner` as the canonical V2 ID.

The three-bit checksum is typo detection, not authentication. It must not be described as secure. Because the structural field values are sparse, a random corrupted value is usually rejected; it still can decode to another structurally valid code. That residual rate is acceptable for a style selector but not for authorization or signed content.

### 3.3 Reserved values and version evolution

The current namespace has substantial unused space:

- `62^4 = 14,776,336` possible four-character strings;
- only `2^23 = 8,388,608` are numerically in the permutation domain;
- only the current field tables are semantically acceptable.

The following must be reserved in `legacy-v0`:

- payload bit 15;
- theme values 44-126, other than the explicit `127 = random` sentinel;
- stamp indices 27-31;
- width indices 6-7;
- every numerically out-of-domain or checksum-invalid token;
- every product-invalid field combination.

`legacy-v0` has no explicit version marker. Once published as compatibility, unused bits and field values must not be repurposed. New layouts, stamps, fields or semantics require a new long-format version or a separately versioned endpoint/query, not silent reuse of an old invalid range.

Two more evolution hazards must be prevented:

- Do not derive legacy theme or stamp arrays from mutable current catalog order. Copy the frozen v0 arrays into an immutable module.
- Do not add a theme to the middle of the legacy table. New themes belong only to the current ID-based format.

### 3.4 `zh-TW`, random values and layout defaults

The four-character code has only one language bit:

- `zh` and `zh-TW` share the same code;
- `zh-TW` is selected with `?lang=zh-tw`;
- `en` changes the language bit.

Valid legacy random sentinels mean:

- theme slot `127` requests per-render random theme;
- stamp slot `random` requests random stamping.

The stamp-random sentinel conflicts with the truthful-stamp recommendation: a random gesture must not randomly assert `CN2 GIA` or `IPLC`. Recommended interpretation for V2 compatibility is:

- the `random` slot resolves to `auto`, which can only choose a verified line stamp;
- if product wants a visible random action in the new UI, randomize only among `none` and the 10 fun stamps;
- this semantic difference requires explicit owner confirmation because it is not byte-for-byte behavioral parity with the mother.

### 3.5 Recommendation and co-existence contract

Recommended public routes:

| Route | Role | New UI emits it |
| --- | --- | --- |
| `/c/<layout>-<theme>-<width>-<lang>.svg` | Canonical V2 card | Yes |
| `/c/<four-character>.svg` | Frozen legacy-v0 compatibility | No |
| `/card.svg?layout=...&theme=...&stamp=...&w=...&lang=...&ip=...` | Query compatibility, especially gallery and layout-default widths | No, except deterministic demo generation may use it |

Both `/c/...` forms must enter the same resolver and renderer. A legacy route must not be a front-end redirect or a static archived image. Query `ip` behavior must match the canonical route, and all output must be generated by current IPScopes truth rules.

Recommended response policy:

- invalid token: HTTP 404 with SVG error body;
- valid visitor-IP card: `Cache-Control: private, no-store, no-cache, must-revalidate, max-age=0`;
- deterministic demo card: public caching is allowed only when the fixture ID/version is in the URL;
- all card responses: `Content-Type: image/svg+xml; charset=utf-8`, `X-Robots-Tag: noindex`, `X-Content-Type-Options: nosniff`, restrictive CSP, no cookies and no third-party resources;
- return legacy diagnostics through `X-IPScopes-Card-Codec: legacy-v0` for observability, not by exposing a redirect.

### 3.6 Pros, risks and external-link impact

| Option | Advantages | Risks |
| --- | --- | --- |
| Reject four-character URLs | Simpler codec and no frozen table maintenance | Breaks every still-live `/c/<four-character>.svg` reference; contradicts a proven mother capability |
| Make four-character canonical again | Short embeds; exact mother-like URL | No explicit version, 3-bit checksum, case-sensitive opaque token, weak room for future fields, theme order becomes permanent contract |
| Read legacy, emit long canonical | Compatible and evolvable; easy diagnostics | Requires strict frozen tables and compatibility tests; two formats must share one resolver |

External impact cannot be quantified from source inspection. The repository contains an archived `/ipscopes/c/RHEK.svg` asset and historical evidence, but no request logs or a complete external-link inventory were provided. Links already pointing at `https://cleanip.io/c/RHEK.svg` are controlled by the current mother domain and are unaffected by an IPScopes-only implementation. Any domain migration or redirect from the mother domain is a separate production/DNS decision outside this turn.

## 4. Decision 2: Stamp Rules

### 4.1 Verified catalogue

The frozen UI proves the presence of “不盖”, “按数据自动”, 14 line stamps and 10 fun stamps. Current production proves that all 24 explicit stamps return SVG 200 and add a corresponding drawn stamp layer. The codes below use `report + clean + <stamp> + 480 + zh`.

| Group | Stamp | ID | English label | Legacy code | Recommended evidence class | Auto eligible |
| --- | --- | --- | --- | --- | --- | --- |
| control | 不盖 | `none` | None | `RHEK` | No claim | N/A |
| control | 按数据自动 | `auto` | Auto | `1jD7` | Resolver decides | N/A |
| control | 随机 | `random` | Random | `Txle` | Must not create unverified line claims | No |
| line | 原生IP | `native` | NATIVE | `U9ze` | Provider consensus or authoritative ownership/nativeness evidence | Yes |
| line | 家宽 | `home` | HOME | `UeSe` | Residential access evidence, not merely an ISP-owned ASN | Yes |
| line | 双栈 | `dual` | DUAL | `8OeV` | Same-host IPv4+IPv6 connectivity evidence | Yes |
| line | 纯净 | `clean` | CLEAN | `TNxl` | Current IPScopes purity policy, available with zero disqualifying risks | Yes |
| line | CN2 | `cn2` | CN2 | `DIgN` | Verified transit/route evidence | Yes, when exact evidence exists |
| line | CN2 GIA | `gia` | CN2 GIA | `1gQ3` | Verified route-quality evidence stronger than ordinary CN2 | Yes, when exact evidence exists |
| line | 9929 | `9929` | 9929 | `WyH8` | Verified AS9929 transit evidence | Yes, when exact evidence exists |
| line | CMIN2 | `cmin2` | CMIN2 | `8YTt` | Verified CMIN2 transit evidence | Yes, when exact evidence exists |
| line | AS4837 | `4837` | AS4837 | `3nXS` | Verified AS4837 transit evidence | Yes, when exact evidence exists |
| line | BGP | `bgp` | BGP | `0935` | Current prefix present in an approved BGP RIB snapshot | Low priority |
| line | IPLC | `iplc` | IPLC | `5NtN` | Operator/admin attestation with validity window; public RIB is insufficient | Only with approved attestation source |
| line | IEPL | `iepl` | IEPL | `4JP9` | Operator/admin attestation with validity window; public RIB is insufficient | Only with approved attestation source |
| line | 三网优化 | `sanwang` | 3-NET | `EhDY` | Provider-specific route evidence or admin attestation; ASN ownership is insufficient | Only with approved attestation source |
| line | 流媒体解锁 | `unlock` | UNLOCKED | `Uxar` | Fresh platform probe evidence with named services and result | Yes |
| fun | VIP | `vip` | VIP | `4rd7` | No factual evidence needed | No |
| fun | BOSS | `boss` | BOSS | `QLmR` | No factual evidence needed | No |
| fun | PASSED | `passed` | PASSED | `P97H` | No factual evidence needed | No |
| fun | 已认证 | `verified` | VERIFIED | `9HK1` | Descriptive fun label only; must not imply account verification | No |
| fun | 666 | `666` | 666 | `DWRJ` | No factual evidence needed | No |
| fun | 好评+1 | `good` | LIKE+1 | `El6Q` | No factual evidence needed | No |
| fun | 来了老弟 | `laodi` | HEY BRO | `R300` | No factual evidence needed | No |
| fun | 绝密 | `secret` | TOP SECRET | `MgXm` | No factual evidence needed | No |
| fun | 低调 | `lowkey` | LOW-KEY | `SUPx` | No factual evidence needed | No |
| fun | 稳 | `stable` | STABLE | `J7SG` | No factual evidence needed | No |

The fun stamp `verified` is an expression. It must never be represented internally as a verification result, account badge or proof of identity.

### 4.2 User request versus system decision

Use a two-stage model:

```text
StampRequest
  none | auto | one explicit stamp ID

StampDecision
  requested
  rendered: stamp ID | null
  origin: none | user_fun | user_line_verified | auto_verified | demo
  evidenceState: verified | provider_reported | declared | unavailable |
                 conflict | stale | invalid | not_applicable
  evidenceSources: string[]
  observedAt: ISO timestamp | null
  reasonCode: stable machine-readable code
```

Rules:

- `user_fun`: render the selected fun stamp and record origin as user expression.
- `user_line_verified`: render only when the resolver returns matching verified evidence.
- A user selecting a line stamp without evidence requests verification; it does not mark the stamp verified.
- `auto`: render only a system-verified line stamp. A missing result renders `none`.
- `demo`: may render any catalogue stamp only because the complete card is visibly synthetic; origin remains `demo`, never `verified`.
- An optional “self-declared line stamp” is outside the recommendation. If later authorized, it needs a distinct visual marker, accessible description and API origin. It cannot be enabled by the initial evidence-gated implementation.

### 4.3 Evidence levels and minimum gates

Recommended evidence levels:

| Level | Example | May produce a line stamp? |
| --- | --- | --- |
| A: own observation | Active dual-stack probe; fresh streaming probe; approved route collector observation | Yes |
| B: authoritative registry/snapshot | RIR delegation, RPKI/BGP snapshot, provider attestation with source/date | Yes, if the stamp definition matches the evidence |
| C: provider-reported classification | One upstream says “residential” or “native” without corroboration | Not as generic verification; use only if owner explicitly accepts provider-reported semantics |
| D: user declaration | User checks “家宽” or “IPLC” | No |
| E: missing/conflict/stale | No source, contradictory sources, expired source | No |

Recommended definitions:

- `native`: at least two independent current sources agree, or one authoritative IPScopes-owned observation establishes it. A single provider label is not enough for a “verified” stamp.
- `home`: current residential classification agrees across sources and does not conflict with an active datacenter/hosting determination. ISP ownership alone is not home broadband.
- `dual`: same destination name or explicitly associated endpoint is observed over both IPv4 and IPv6. The presence of unrelated A and AAAA records is insufficient.
- `clean`: `purityValue` is available and the active purity policy classifies the IP as clean with zero unresolved disqualifying flags. Do not hard-code an independent “clean” score.
- `cn2`, `gia`, `9929`, `cmin2`, `4837`: require an approved route/transit observation. An ASN appearing in ownership or registry data is insufficient. `gia` requires stronger route evidence than `cn2`.
- `bgp`: requires the current prefix to be present in an approved BGP RIB snapshot. This is a generic routability fact and therefore has lower auto priority.
- `iplc`, `iepl`, `sanwang`: require an owner/operator evidence record containing issuing source, scope, validity and observation time. Public DNS, WHOIS or ASN data must not be used to infer them.
- `unlock`: require a named platform probe, result, observed time and freshness window. “No negative result” is not an unlock.

### 4.4 Automatic selection

Recommended resolver behavior:

1. Reject automatic line stamps for `badge`; the mother hides stamp controls for badge and current production renders badge without a stamp.
2. Resolve all available candidate evidence before drawing.
3. Drop candidates that are stale or unverified.
4. If two sources contradict the same candidate fact, mark the candidate `conflict` and do not render it.
5. Select at most one candidate using a fixed specificity priority.
6. If no candidate survives, render no stamp; do not substitute a default stamp.
7. Return the decision and reason even when `rendered = null`, so the page can explain the absence.

Recommended candidate priority after owner confirmation:

| Priority | Candidate |
| --- | --- |
| 1 | `gia` |
| 2 | `cn2` |
| 3 | `cmin2` |
| 4 | `9929` |
| 5 | `4837` |
| 6 | `iplc` |
| 7 | `iepl` |
| 8 | `sanwang` |
| 9 | `unlock` |
| 10 | `native` |
| 11 | `home` |
| 12 | `dual` |
| 13 | `clean` |
| 14 | `bgp` |

This priority favors the most specific verified route identity. The owner must confirm cross-category precedence; no automatic algorithm can claim full mother parity because the mother's complete trigger table is not observable.

Recommended freshness defaults, stored per source rather than as one global TTL:

| Evidence | Proposed default |
| --- | --- |
| BGP RIB | 6 hours |
| Transit/route observation | 24 hours |
| Streaming unlock probe | 24 hours |
| Native/residential provider consensus | 7 days, with source timestamps retained |
| IPLC/IEPL/三网 attestation | Explicit validity window |
| Purity-derived `clean` | Reuse the active purity result's expiry |

These are engineering defaults for approval, not frozen product constants.

### 4.5 Explicit line selection and failure behavior

| Situation | Page/API behavior | SVG behavior |
| --- | --- | --- |
| Verified evidence matches request | Enable copy and embed | Draw requested line stamp |
| Evidence missing | Show “不足以验证，不生成该印章”; do not generate embed code for the selected line candidate | If already embedded, omit stamp; return decision metadata to page |
| Evidence conflicts | Show conflict explanation and source categories | Omit stamp |
| Evidence stale | Show stale status and last observation time | Omit stamp |
| User chooses fun stamp | Allow immediately | Draw fun stamp; mark origin as user expression |
| Auto finds no candidate | Explain “当前数据未满足自动盖章条件” | Omit stamp |
| Badge layout | Hide stamp controls and force `none` | Never draw stamp |

An image request should remain renderable after data changes; an embedded image must not turn into a broken image merely because a previously valid evidence item expired. The visible stamp is withheld and the accessible description states that the stamp is withheld.

### 4.6 Layout, theme, language and width rules

| Axis | Rule |
| --- | --- |
| `report` | Allow a single stamp in a reserved safe region; it must not overlap score, grade, IP or footer metadata |
| `card` | Allow a single stamp in the right or upper-right safe region; preserve score prominence |
| `banner` / `bar` | Allow only compact labels that fit after the score; long strings may use approved abbreviation |
| `badge` | Force `none` and hide stamp controls, matching observed mother behavior |
| Width `240` | Abbreviate or suppress nonessential stamp pixel size only if the accessible stamp remains; never turn an abbreviated verified label into a different claim |
| Width `360/480/560/720` | Full approved label if it fits; otherwise use approved language-specific short label |
| Light/dark themes | Derive stamp colors from semantic theme tokens and enforce text/background and outline contrast |
| High-texture themes | Use a backing panel or outline so the stamp remains legible without hiding the user's theme |
| `zh` / `zh-TW` / `en` | Use complete language tables. Do not silently show a Chinese factual label in an English card unless `en` is explicitly allowed for that label |
| Accessibility | Include the resolved stamp and evidence origin in SVG `<title>`/`<desc>` or equivalent metadata; visual shape alone is insufficient |

The mother's color names and double-outline shapes are useful visual references, but exact mother colors must not override contrast and theme legibility. Any intentional visual deviation belongs in the acceptance exception list.

### 4.7 No-data, conflict and unknown states

- `none` is a valid successful state, not an error.
- Missing data must not be converted to `clean`, `home`, `native` or `BGP`.
- `auto` with missing data must not select the first catalogue item.
- `random` must not select an unverified line stamp.
- Conflict or staleness must never be hidden behind a positive stamp.
- The page must show a status and reason code; the API must preserve the requested stamp and resolved decision separately.
- Demo evidence is valid only inside the visibly marked demo namespace.

## 5. Decision 3: Demo Fixture

### 5.1 Observed mother behavior

Frozen ZIP:

- all 44 gallery thumbnail URLs include `demo=1`;
- the archive contains one static `card.svg` with fixed `203.0.113.42` data;
- `server.py` contains no `/card.svg` or `demo` handler, so dynamic semantics cannot be inferred from the ZIP.

Current production:

- `/card.svg?layout=report&theme=clean&w=480&demo=1` returns deterministic `203.0.113.42` demo data;
- the same request without `demo=1`, or with `demo=0`, returns the requester's IP;
- `demo=1&ip=8.8.8.8` currently still returns the demo IP;
- invalid demo theme/width values currently fall back instead of returning a strict error;
- demo responses use public cache headers while non-demo responses use private/no-store;
- `/c/RHEK.svg?demo=1` does not activate demo in current production.

Those observed fallback behaviors are facts, not recommendations.

### 5.2 Recommended fixture

Use the following logical fixture:

```json
{
  "fixtureId": "ipscopes-demo-v1",
  "ip": "203.0.113.42",
  "family": "IPv4",
  "locationZh": "美国 · 加利福尼亚 · 洛杉矶",
  "locationEn": "US · California · Los Angeles",
  "organization": "IPScopes Demo Broadband",
  "asn": 64500,
  "asnName": "IPScopes Documentation Network",
  "purityValue": 92,
  "purityCategory": "Example data",
  "purityGrade": "A",
  "purityTone": "good",
  "riskFlags": 0,
  "checkedAt": "2026-12-13T00:00:00.000Z",
  "note": "DEMO / 示例数据"
}
```

`203.0.113.42` remains because it is reserved for documentation under RFC 5737 and provides stable visual parity. The organization, ASN name, score provenance and evidence are IPScopes fixture values, not copied claims about the mother or a real subscriber. AS64500 is documentation-reserved space, but implementation must confirm the reserved-AS notation against the project's standards before freezing the fixture.

The exact field values are proposals for owner approval.

### 5.3 Separate data paths

```text
demo=1
  -> load ipscopes-demo-v1 constant
  -> no request-IP read
  -> no lookupNetworkProviders call
  -> no real-intelligence cache read/write
  -> no scoring/statistics event
  -> renderer

visitor card
  -> request IP
  -> normal per-IP intelligence path
  -> normal no-store response

fixed-IP card
  -> validated explicit IP
  -> normal per-IP intelligence path
  -> no demo fallback
```

Recommended isolation gates:

1. Accept only literal `demo=1`; `true`, `yes`, empty and other values are not demo.
2. If `demo=1` and `ip` are both present, return HTTP 400 rather than silently choosing one.
3. Demo must not call GeoIP, ASN, WHOIS, purity, risk, route, unlock or other upstream providers.
4. Demo must not read or write the real intelligence cache, per-IP counters, ranking, visitor history, card-usage statistics or analytics.
5. Access logs may record a request fact, but any product statistic must exclude `demo=1` through an explicit `is_demo=false` filter.
6. The page readiness metric or tool-use event may record page generation, but gallery image fetches and demo SVG renders must not increment real-card usage counters.
7. Reject unknown fixture IDs rather than silently falling back to real data.
8. The response must include `X-IPScopes-Demo: ipscopes-demo-v1` and `X-Robots-Tag: noindex`.
9. Demo content must remain deterministic for a fixed renderer version and fixture version.

### 5.4 Visible and accessible demo labeling

Every demo SVG must state that it is example data:

- `report`, `card`, `banner`: visible `示例数据 / DEMO` label in a low-priority but legible corner;
- `badge`: use a compact `DEMO` segment or prefix; do not rely on surrounding page copy;
- SVG `aria-label`, `<title>` and `<desc>`: begin with or explicitly include “示例数据 / Demo data”;
- gallery tile alt text and adjacent caption: mark the card as example data;
- page preview using demo: show the same visible marker;
- customer preview and embed code: never use demo mode by default.

The label is part of the product behavior and must appear in the SVG bytes, not only as a surrounding HTML annotation.

### 5.5 Gallery and cache rules

Gallery requests:

```text
/card.svg?layout=<layout>&theme=<44-theme-id>&w=<width>&demo=1&fixture=ipscopes-demo-v1&v=<renderer-version>
```

Rules:

- exactly one image per theme, in mother order;
- no per-user request IP;
- no upstream lookup;
- no live score;
- no usage/statistics increment;
- stable width appropriate to the current layout, with `gallery=1` if a separate compact composition becomes necessary;
- stable output hash for the same `fixture + theme + layout + width + language + stamp + renderer` state.

Cache policy:

- deterministic demo without user input may use `public, max-age=14400, s-maxage=86400, immutable` only when the URL contains the fixture/renderer version;
- any route that can read a real visitor IP or mutable real intelligence remains `private, no-store`;
- errors are not publicly cached.

## 6. Current Capability Inventory and Gap Matrix

| Capability | Frozen ZIP | Current production mother | Current V2 | Status / gap |
| --- | --- | --- | --- | --- |
| Four layouts | Present | Present | Four layouts, `bar` mapped to `banner` | Implemented, protocol differs |
| 44 themes / 5 groups | Present | Present | Present with full color/gradient/pattern rendering | Implemented |
| Five widths plus layout default | Present | Present, including width slot 0 | Five explicit widths | Implemented; legacy default semantics missing |
| Card language `zh/zh-TW/en` | Present | Present; `zh-TW` uses query on legacy code | Present; English route default fixed | Implemented |
| Canonical long code | No | Not primary | Yes | Keep as V2 canonical |
| Legacy `/c/<four>.svg` | Static example only in ZIP | Verified dynamic | Returns 404 | Missing |
| `/card.svg?...` | Static fallback asset in ZIP | Verified dynamic | Returns 404 | Missing |
| 24 explicit stamps | UI only in ZIP | SVG drawing verified | Catalogue only | Missing protocol + renderer + UI |
| Auto stamping | Not executable in ZIP | Changes by data in sampled cases | Missing | Rule and implementation missing |
| 44 deterministic demo thumbnails | URLs present; static server cannot prove semantics | Verified | Uses live queries | Missing |
| Preview / embed / four code formats | Present | Present | Present | Need URL/stamp/demo updates and visual alignment |
| Visitor vs fixed IP | Present | Present | Present | Semantically present; URL form differs |
| Usage statistics | Present in mother UI | Present | Absent | Separate product/privacy decision, not assumed in this plan |
| Full-state paired visual acceptance | No V2 pair | Reference can be captured | Current matrices only | Missing |

### Existing V2 implementation points

- Page/UI: `app/pages/card.vue`
- Theme/layout catalog: `shared/constants/card-themes.ts`
- Public card constants and view types: `shared/constants/card.ts`
- Long-code parsing and intelligence resolution: `server/utils/card-intel.ts`
- SVG renderer: `server/utils/card-svg.ts`
- Canonical SVG route: `server/routes/c/[code].get.ts`
- Preview data API: `server/api/card/view.get.ts`
- Existing focused test: `tests/wbs-pg-029-card-upgrade.test.ts`
- Existing browser verifier: `scripts/ui/verify-wbs-pg-029-card.mjs`

No source file listed above was changed by this report.

## 7. Visual and Interaction Gaps

| Area | Mother reference | Current V2 | Required decision / work |
| --- | --- | --- | --- |
| Hero title | “IP 信息卡片” | “IP 信息卡片生成器” | Owner decides exact IPScopes copy; acceptance masks only after approval |
| Main workspace | One `.gen` panel with compact option groups | Nested `ResultCard`s, extra kickers and explanatory cards | Restore mother hierarchy or record intentional IPScopes deviation |
| Configuration density | Compact one-panel flow | More vertical spacing and headings | Align at 1440/390 without reducing touch targets |
| Preview header | Style code + W×H | Style code + W×H + extra raw-output label | Decide whether extra label remains |
| Preview state | Full card stage and truthful visitor note | Working; no data still renders 127.0.0.1 locally | Add deterministic full-data fixture state |
| Stamp area | “不盖 / 自动 / 14 line / 10 fun” | “Not connected” note | Implement after rules |
| Gallery | Deterministic `demo=1` cards | 44 live query images | Replace with fixture and visible demo label |
| Embed code | Four tabs and character count | Four tabs present | Update canonical/legacy/demo address rules |
| FAQ | Six mother questions including stamps | Seven IPScopes questions, no stamp answer | Define IPScopes-specific FAQ, then add stamp/evidence wording |
| Mobile | Hero + single-column options; gallery continues below | Structurally similar; page is much taller and preview may compress | Pair full-page states and test text legibility |
| 240-width card | Supported | Renderer supports | Add stamps without clipping; do not rely on a 480-only preview |
| Badge | Compact, no stamp controls | Renderer supports badge | Hide stamps and force none |

V2 screenshots inspected in this turn were from the archived 2026-12-13 evidence, not newly recaptured. The master reference screenshots cover only `1440 × 1000` and `390 × 844` first viewports. They establish broad layout differences but cannot prove full-page parity.

## 8. Coverage Matrix Design

### 8.1 Axes

| Axis | Values |
| --- | --- |
| Layout | `report`, `card`, `bar`/`banner`, `badge` |
| Theme | 44 IDs in five groups: 6 minimal + 11 tech + 13 nature + 7 retro + 7 vivid |
| Explicit width | `240`, `360`, `480`, `560`, `720`; plus legacy layout-default slot |
| Card language | `zh`, `zh-TW`, `en` |
| Page locale | `/card` = zh, `/en/card` = en |
| Stamp | `none`, `auto`, 24 explicit stamps |
| Source state | visitor, fixed IP, demo fixture |
| Evidence state | verified, provider-reported, unavailable, conflict, stale, invalid, demo |
| Viewport | `320`, `390`, `768`, `1024`, `1280`, `1440` |

### 8.2 Planned matrix counts

| Matrix | Population | Purpose |
| --- | ---: | --- |
| Legacy codec valid-slot enumeration | 58,320 | Unique/reversible/no-collision proof |
| Semantic codec round trip | 4 layouts × 45 theme slots × 27 stamp slots × 6 width slots × 2 language bits | Full addressable legacy space |
| Canonical render smoke | 4 layouts × 5 widths × 3 languages | 60 baseline SVG states |
| Theme render sweep | 44 themes × 4 layouts × 5 widths × 3 languages | 2,640 cells with `none` |
| Stamp contract sweep | 26 modes × 4 layouts × 5 widths × 3 languages | 1,560 cells on a contrast-safe fixed theme |
| Stamp × theme contact sheet | 26 modes × 44 themes | 1,144 images at one approved layout/width/language |
| Auto evidence matrix | 7 states × 4 layouts × 3 representative widths × 3 languages | 252 resolver/render checks |
| Gallery state | 44 themes × 2 page locales | 88 gallery thumbnail expectations |
| Page responsive matrix | 2 page locales × 6 viewports | 12 browser states |
| Card-language responsive smoke | 3 card languages × 2 viewports | 6 browser states |
| Paired master/V2 page screenshots | 2 page locales × 6 viewports | 12 same-state page pairs |
| Paired card screenshots | 4 layouts × 3 languages × 2 representative widths | 24 same-state card pairs |

The full cross-product of every axis is not required if pairwise and boundary coverage is documented. In particular, the 44-theme sweep covers geometry and tokens, while the stamp × theme contact sheet covers theme-specific stamp contrast. The full combinatorial count must not be claimed as executed unless it is actually run.

### 8.3 Mandatory representative states

- default light theme and at least three dark/high-contrast themes;
- longest Chinese and English stamp labels;
- each layout at 240 and 720;
- `badge` confirms no stamp controls and no stamp layer;
- no-data, stale, conflict, auto-hit, auto-miss, explicit verified hit and explicit unverified request;
- visitor IP, fixed IP and demo fixture;
- `zh`, `zh-TW`, `en`;
- 320/390 touch layout and 1440 full-page desktop;
- hover, focus-visible, selected, disabled and error states;
- light/dark system preference only if the page supports it independently of card themes.

## 9. API, SVG, Gallery and Response Contract

### 9.1 Proposed endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/card` and `/en/card` | Page generator |
| `GET` | `/api/card/view` | Preview facts and stamp decision for the page |
| `GET` | `/c/<long-code>.svg` | Canonical SVG |
| `GET` | `/c/<four-character>.svg` | Legacy-v0 SVG compatibility |
| `GET` | `/card.svg` | Query-based compatibility and deterministic demo |

No new write endpoint is required. Counters/statistics are out of scope until separately approved.

### 9.2 Canonical query fields

| Field | Allowed values | Rule |
| --- | --- | --- |
| `layout` | `card/report/bar/badge` or canonical `banner` alias | Required for query endpoint; invalid is 400 |
| `theme` | 44 IDs or approved `random` sentinel | Invalid is 400 |
| `stamp` | `none/auto` or 24 IDs | Invalid is 400 |
| `w` | five widths or approved default sentinel | Invalid is 400 |
| `lang` | `zh/zh-tw/en` with case normalization | Invalid is 400 |
| `ip` | one syntactically valid IPv4/IPv6 address | Bounded and escaped; never a hostname |
| `demo` | literal `1` only | Mutually exclusive with `ip` |
| `fixture` | approved fixture ID when demo is on | Unknown fixture is 400 |
| `v` / `fresh` | cache-busting only | Must not alter semantic content |

### 9.3 SVG contract

- Root has explicit `width`, `height`, `viewBox`, `role="img"`.
- `aria-label`, `<title>` and `<desc>` identify IP, layout, language, stamp origin/evidence and demo state when applicable.
- All data strings go through XML escaping and control-character removal.
- No external fonts, images, scripts, styles or tracking pixels.
- A stamp layer has a stable `data-stamp-id` and `data-stamp-origin`.
- A withheld stamp is absent from pixels but represented in response/API decision metadata and accessible description.
- Intentional logo/brand differences are explicit, not accidental raster differences.
- Error SVG is bounded, localized where feasible, and does not include stack traces.

### 9.4 Response headers and status

| Case | Status | Cache | Required headers |
| --- | ---: | --- | --- |
| Successful visitor/fixed card | 200 | private/no-store | SVG content type, noindex, nosniff, CSP, no cookies |
| Successful versioned demo | 200 | public only with explicit fixture/version | SVG content type, demo header, noindex, nosniff, CSP |
| Invalid code/query | 400 or 404 by route contract | no-store | SVG content type for SVG routes; no stack trace |
| Upstream missing | 200 with truthful unavailable card | private/no-store | reason code and no fabricated score |
| Stamp unverifiable | 200 card without stamp | follows data-source policy | stamp decision/reason metadata |

A malformed legacy token should return 404, while a syntactically valid `/card.svg` request with an unsupported field should return 400. The final contract should be frozen before tests are written.

### 9.5 Embed code

- Markdown, HTML, BBCode and URL use the same canonical long address.
- `lang=zh-TW` remains explicit in the URL.
- Fixed-IP embeds use one correctly encoded `ip` query parameter.
- Preview-only cache busting (`v`, `fresh`) is never copied into embed code.
- Demo parameters are never copied into production embed code.
- HTML keeps width and height to prevent layout shift.
- Page explains the distinction between canonical and legacy forms without exposing internal codec details.

## 10. Implementation WBS

No task below is authorized by this report. Each task starts only after the owner decisions in section 13 are recorded.

### Task PG29-00: Freeze decisions and implementation baseline

**Files:**

- Create: `docs/decisions/wbs-pg-029-card-product-rules.md`
- Reference: `PROJECT_STATE.md`, `tasks/current.md`, latest PG-029 reports

**Interfaces:**

- Consumes: owner-approved versions of the three decisions
- Produces: immutable decision IDs, fixture version, legacy compatibility scope and accepted intentional deviations

- [ ] Record Decision 1, Decision 2 and Decision 3 as accepted, rejected or revised with exact constraints.
- [ ] Re-run `git status`, record the V2 HEAD and target-file hashes, and separate pre-existing dirty changes before implementation.
- [ ] Freeze the `legacy-v0` layout/theme/stamp/width order and the `ipscopes-demo-v1` fixture schema.
- [ ] Define master-domain compatibility separately from IPScopes-origin compatibility.
- [ ] Commit the decision record alone.
- [ ] Expected result: implementation agents have no unresolved product semantics.

### Task PG29-01: Implement the pure legacy-v0 codec

**Files:**

- Create: `shared/utils/card-code.ts`
- Create: `shared/constants/card-legacy-v0.ts`
- Test: `tests/card-codec.test.ts`
- Modify: `shared/constants/card.ts`

**Interfaces:**

- Consumes: frozen v0 tables and `CardCode`
- Produces: `encodeLegacyV0(code: CardCode): string | null`
- Produces: `decodeLegacyV0(token: string): LegacyDecodedCard | CardCodecError`
- Produces: canonical parse/serialize helpers shared by client and server

- [ ] Write failing tests for `RHEK`, `RQRy`, `RwD8`, `1ImS`, auto `1jD7`, and all 24 stamp gold vectors.
- [ ] Write failing tests for uppercase/lowercase distinction, invalid length, invalid alphabet, out-of-domain number, checksum failure, reserved bit, invalid theme/stamp/width and noncanonical re-encode.
- [ ] Write a round-trip test over all 58,320 addressable slot combinations and assert zero collisions.
- [ ] Run `npx vitest run tests/card-codec.test.ts` and confirm the tests fail because the codec does not exist.
- [ ] Implement inverse permutation and strict field validation using frozen arrays only.
- [ ] Map legacy `bar` to canonical `banner` and `zh`-family `lang=zh-tw` at the request layer.
- [ ] Re-run the focused test and require all tests to pass.
- [ ] Commit with `feat: add frozen legacy card codec`.

### Task PG29-02: Integrate legacy route compatibility

**Files:**

- Modify: `server/utils/card-intel.ts`
- Modify: `server/routes/c/[code].get.ts`
- Test: `tests/wbs-pg-029-card-upgrade.test.ts`
- Test: `tests/card-route-contract.test.ts`

**Interfaces:**

- Consumes: `decodeLegacyV0`, existing `resolveCard`, `renderCard`
- Produces: one parsed `CardCode` for long and legacy forms
- Produces: `format: canonical | legacy-v0` decision metadata

- [ ] Add failing route tests for `/c/RHEK.svg`, a card-layout code, a bar code and a badge default code.
- [ ] Assert invalid/mismatched case tokens return SVG 404 and never fall through to static `public/ipscopes/c/...`.
- [ ] Assert legacy and long routes use identical renderer/view inputs for equivalent fields.
- [ ] Implement shared dispatch without duplicating resolution logic.
- [ ] Add `X-IPScopes-Card-Codec: legacy-v0` to legacy responses.
- [ ] Run focused route tests and `npx tsc --noEmit`.
- [ ] Commit with `feat: serve legacy card URLs`.

### Task PG29-03: Add `/card.svg` query compatibility

**Files:**

- Create: `server/routes/card.svg.get.ts`
- Modify: `server/utils/card-intel.ts`
- Test: `tests/card-route-contract.test.ts`

**Interfaces:**

- Consumes: canonical query parser
- Produces: the same `CardCode`/`ResolvedCard` path used by `/c/`

- [ ] Add failing tests for all four layouts, five widths, default-width sentinel, three card languages and both `bar`/`banner` spellings.
- [ ] Add failing tests for duplicate/conflicting parameters and invalid values.
- [ ] Implement strict parsing; reject unknown fields rather than copying the mother's silent fallback behavior.
- [ ] Assert `/card.svg` and `/c/<long>.svg` produce equivalent semantic SVG for identical fields.
- [ ] Commit with `feat: add card query compatibility route`.

### Task PG29-04: Add stamp domain and evidence contract

**Files:**

- Create: `shared/constants/card-stamps.ts`
- Create: `shared/types/card-stamps.ts`
- Create: `server/services/card/stamp-evidence.ts`
- Modify: `server/types/intel-contract.ts`
- Test: `tests/card-stamp-rules.test.ts`

**Interfaces:**

- Consumes: frozen 24-stamp catalogue and truthful source records
- Produces: `StampRequest`, `StampEvidence`, `StampDecision`
- Produces: `resolveCardStamp(request, evidence): StampDecision`

- [ ] Write failing table tests proving 14 line stamps require verified evidence and 10 fun stamps do not.
- [ ] Write failing tests for missing, provider-only, conflict, stale and invalid evidence.
- [ ] Add source, observed-at, validity and confidence fields to each technical evidence item.
- [ ] Implement at most one resolved stamp and explicit origin/reason output.
- [ ] Require badge to return `rendered=null`, `reasonCode=layout_forbids_stamp`.
- [ ] Run focused tests and commit with `feat: establish card stamp evidence rules`.

### Task PG29-05: Render stamps in SVG

**Files:**

- Create: `server/utils/card-stamps.ts`
- Modify: `server/utils/card-svg.ts`
- Modify: `shared/constants/card-stamps.ts`
- Test: `tests/card-stamp-renderer.test.ts`
- Test: `tests/card-stamp-visual-matrix.test.ts`

**Interfaces:**

- Consumes: `StampDecision`
- Produces: `drawStamp(theme, decision, layout, width, lang): string`
- Produces: stable `data-stamp-id`, `data-stamp-origin`, accessible description

- [ ] Write failing snapshot tests for all 24 explicit stamps in `zh`, `zh-TW` and `en`.
- [ ] Write failing geometry tests for report/card/bar at 240/360/480/560/720 and badge at approved default/widths.
- [ ] Implement shape, outline, color and text drawing from the catalogue.
- [ ] Add theme-safe palette resolution and backing treatment for high-texture/low-contrast themes.
- [ ] Ensure no stamp is drawn for `rendered=null` and badge.
- [ ] Run focused tests plus `npx tsc --noEmit`.
- [ ] Commit with `feat: render evidence-backed card stamps`.

### Task PG29-06: Implement automatic stamp selection

**Files:**

- Modify: `server/services/card/stamp-evidence.ts`
- Modify: `server/utils/card-intel.ts`
- Test: `tests/card-stamp-auto.test.ts`

**Interfaces:**

- Consumes: verified candidate list and approved freshness policy
- Produces: deterministic one-stamp decision or explicit `none` reason

- [ ] Write failing fixtures for single hits, multi-hit priority, same-tier tie, stale evidence, disagreement and no-data.
- [ ] Confirm badge, fun stamps and random mode never enter auto.
- [ ] Implement the approved precedence and per-source TTLs.
- [ ] Assert the resolver returns identical output for identical evidence regardless of input object order.
- [ ] Run focused tests and commit with `feat: resolve automatic stamps deterministically`.

### Task PG29-07: Build stamp controls and truthful status UX

**Files:**

- Modify: `app/pages/card.vue`
- Create: `app/content/card.ts` if page copy is externalized during this task
- Modify: `server/api/card/view.get.ts`
- Test: `tests/wbs-pg-029-card-upgrade.test.ts`
- Extend: `scripts/ui/verify-wbs-pg-029-card.mjs`

- [ ] Write failing UI assertions for “不盖 / 自动 / line / fun”, selected and disabled states.
- [ ] Add an explicit evidence status next to requested line stamps.
- [ ] Prevent embed-code generation when a requested line stamp is unverified.
- [ ] Keep fun stamps immediately selectable.
- [ ] Hide the stamp fieldset for badge and force URL state to no stamp.
- [ ] Add localized explanations for missing, stale and conflicting evidence.
- [ ] Run focused Vitest and the browser verifier.
- [ ] Commit with `feat: add truthful stamp controls`.

### Task PG29-08: Add the deterministic demo fixture and API isolation

**Files:**

- Create: `server/services/card/demo-fixture.ts`
- Create: `server/services/card/card-data-source.ts`
- Modify: `server/utils/card-intel.ts`
- Modify: `server/api/card/view.get.ts`
- Create/Modify: `server/routes/card.svg.get.ts`
- Test: `tests/card-demo-isolation.test.ts`

**Interfaces:**

- Consumes: `ipscopes-demo-v1`
- Produces: `resolveCardDataSource({demo,ip,event}): fixture | fixed | visitor`
- Produces: `CardView` plus evidence with `origin=demo`

- [ ] Write failing tests proving demo never calls upstreams, request-IP, real caches or statistics.
- [ ] Test `demo=1&ip=...` as 400 and unknown fixture IDs as 400.
- [ ] Test identical repeated demo outputs and theme-responsive determinism.
- [ ] Implement visible/accessibility demo labels in SVG.
- [ ] Add demo isolation headers and versioned public cache policy.
- [ ] Run focused tests and commit with `feat: isolate deterministic card demo data`.

### Task PG29-09: Convert gallery to demo mode

**Files:**

- Modify: `app/pages/card.vue`
- Modify: `shared/constants/card.ts`
- Test: `tests/card-gallery.test.ts`
- Extend: `scripts/ui/verify-wbs-pg-029-card.mjs`

- [ ] Write failing tests asserting all 44 tile URLs include `demo=1`, fixture and renderer version.
- [ ] Assert gallery requests do not increment real-card usage/evidence counters.
- [ ] Assert selected theme interaction still updates the live non-demo preview correctly.
- [ ] Replace live tile queries and add visible “示例数据” copy/alt text.
- [ ] Verify 44 tiles are stable across two captures with identical hashes.
- [ ] Commit with `feat: render card gallery from demo fixtures`.

### Task PG29-10: Restore page visual hierarchy and interaction parity

**Files:**

- Modify: `app/pages/card.vue`
- Modify: only the page-scoped styles in that file unless an approved shared component is demonstrably required
- Extend: `scripts/ui/verify-wbs-pg-029-card.mjs`

- [ ] Capture the current V2 and current production mother at a fixed matched state before editing.
- [ ] Map each mother block: hero, options, stamp fieldset, preview, embed, gallery, FAQ.
- [ ] Preserve IPScopes tokens and brand while matching hierarchy, spacing and interaction order.
- [ ] Fix narrow-screen preview fit so text does not become illegibly compressed or overflow.
- [ ] Verify keyboard order, focus-visible, `aria-pressed`, fieldset legends, live status and reduced motion.
- [ ] Require 320/390/768/1024/1280/1440 with zero horizontal overflow.
- [ ] Commit visual layout separately from behavior changes.

### Task PG29-11: Align copy, languages, FAQ and embedding

**Files:**

- Modify: `app/pages/card.vue`
- Create/Modify: `app/content/card.ts`
- Modify: `tests/en-page-copy.test.ts` if the page contract requires it
- Extend: `scripts/ui/verify-wbs-pg-029-card.mjs`

- [ ] Write failing assertions for `/card` default `zh`, `/en/card` default `en`, and explicit `zh-TW`.
- [ ] Ensure SVG title/description language matches page state and embed URL.
- [ ] Add truthful stamp and demo FAQ entries.
- [ ] Ensure page locale and card language are described as separate axes.
- [ ] Remove “not connected” copy only after the full backend path is live.
- [ ] Verify embed code never includes `v`, `fresh` or `demo`.
- [ ] Commit with `feat: align card language and embedding copy`.

### Task PG29-12: Add full automated matrix and security gates

**Files:**

- Create: `scripts/ui/verify-wbs-pg-029-matrix.mjs`
- Extend: `scripts/ui/verify-wbs-pg-029-card.mjs`
- Create: CI-facing JSON manifests under the approved evidence directory

- [ ] Implement the codec, renderer, stamp, demo, API and gallery matrix sets defined in section 8.
- [ ] Assert SVG well-formedness and absence of external resources/tracking URLs.
- [ ] Assert XML escaping with quote, ampersand, angle bracket and Unicode test values in every user-controlled text path.
- [ ] Assert status, content type, cache, CSP, noindex, demo and codec headers.
- [ ] Assert no sensitive values appear in SVG, logs or evidence.
- [ ] Run focused tests, architecture guard, typecheck and zero-inline-CSS gate.
- [ ] Record exact command, exit code, date and hashes.
- [ ] Commit with `test: add card parity and isolation matrices`.

### Task PG29-13: Produce paired master/V2 visual evidence

**Files:**

- Create: `scripts/ui/capture-wbs-pg-029-paired.mjs`
- Create: evidence manifest and screenshot directories under the report archive

- [ ] Capture 12 page pairs at two page locales and six viewports.
- [ ] Capture 24 layout/language/width card pairs.
- [ ] Capture the 26 stamp-mode contact sheet and auto evidence states.
- [ ] Store viewport, DPR, timezone, locale, color scheme, font state, source URL/build, fixture ID and response hashes with each image.
- [ ] Separate frozen-ZIP static captures, current-production interactive captures and V2 candidate captures.
- [ ] Mask only owner-approved intentional brand differences; document every masked region.
- [ ] Reject unexplained clipping, overlap, overflow, missing state or broken text.
- [ ] Commit screenshots and manifest with hashes.

### Task PG29-14: Independent review and final acceptance gate

**Files:**

- Create: final acceptance report and evidence index
- Do not modify `PROJECT_STATE.md` or `tasks/current.md` without a separately authorized status-sync task

- [ ] Verify all three decisions have an owner-approved record.
- [ ] Verify every mandatory matrix has raw results and hashes.
- [ ] Verify `npm run build:isolated` passes, or record an owner-approved explicit blocker rather than claiming a pass.
- [ ] Verify canonical, legacy and `/card.svg` routes from the real built artifact.
- [ ] Verify demo isolation by negative tests, not only output appearance.
- [ ] Verify paired screenshots and intentional-difference register.
- [ ] Obtain independent review.
- [ ] Only then classify `WBS-PG-029` for final acceptance.

## 11. Dependency and Execution Order

```text
PG29-00 owner decisions
    |
    +--> PG29-01 codec --> PG29-02 legacy route
    |                         |
    |                         +--> PG29-03 query route
    |
    +--> PG29-04 evidence contract --> PG29-05 renderer --> PG29-06 auto
    |                                      |
    |                                      +--> PG29-07 controls/status
    |
    +--> PG29-08 demo isolation --> PG29-09 gallery
                                      |
PG29-02 + PG29-07 + PG29-09 --------+--> PG29-10 visual layout
                                           |
                                           +--> PG29-11 copy/embed
                                           +--> PG29-12 matrices/security
                                                   |
                                                   +--> PG29-13 paired evidence
                                                           |
                                                           +--> PG29-14 review
```

Hard gates:

- Do not implement UI buttons before the evidence contract and renderer contract are settled.
- Do not emit `/card.svg?demo=1` gallery traffic before demo isolation exists.
- Do not declare visual parity before same-state paired captures exist.
- Do not treat a unit test or browser matrix as proof of production deployment.
- Do not use frozen-ZIP evidence to fill a live-behavior gap or live evidence to rewrite the ZIP's historical boundary.

## 12. Acceptance Matrix

| Gate | Required evidence | Current turn |
| --- | --- | --- |
| Owner decision record | Signed/accepted D1-D3 with open sub-decisions | BLOCKED_BY_OWNER |
| Legacy codec | 58,320 zero-collision/round-trip + malformed tokens | NOT_IMPLEMENTED |
| Legacy route | `/c/RHEK.svg` and representative layout/default codes from built artifact | NOT_IMPLEMENTED |
| Query route | `/card.svg?...` strict contract | NOT_IMPLEMENTED |
| Stamp catalogue | 14 line + 10 fun in one shared catalogue | PARTIAL_CATALOGUE_ONLY |
| Stamp truth | No unverified line stamp can render or enter embed code | NOT_IMPLEMENTED |
| Auto resolver | Deterministic priority, conflicts, staleness and no-data | NOT_IMPLEMENTED |
| 24 stamp renderer | All layouts/languages/widths and badge exclusion | NOT_IMPLEMENTED |
| Demo fixture | `ipscopes-demo-v1`, visible marker, upstream/cache/stats isolation | NOT_IMPLEMENTED |
| Gallery | 44 deterministic demo tiles, no live queries | NOT_IMPLEMENTED |
| Canonical embed | Long URL, correct language/IP, no demo/cache-bust params | PARTIAL |
| Responsive page | 12 page states and 6 card-language states | PARTIAL_OLD_EVIDENCE_ONLY |
| Security | XML escape, CSP, headers, no secrets, no external resources | PARTIAL |
| Build | Isolated build plus built-artifact route tests | NOT_RUN_THIS_TURN |
| Pair screenshots | 12 page + 24 card + stamp/states, same-state manifest | NOT_RUN |
| Independent review | Evidence-backed final review | NOT_PERFORMED |

## 13. Owner Decisions Still Required

### OD-PG029-01: Legacy compatibility

- [ ] Confirm `/c/<four>.svg` read compatibility: recommended **YES**.
- [ ] Confirm long format remains canonical: recommended **YES**.
- [ ] Confirm `/card.svg?...` compatibility route is required: recommended **YES**.
- [ ] Confirm `zh-TW` remains `?lang=zh-tw`: recommended **YES**.
- [ ] Confirm legacy random stamp resolves to `auto`, not arbitrary factual stamps: product decision required.
- [ ] Confirm whether any migration/redirect from `cleanip.io/c/...` to IPScopes is in scope. It is **NO** in this turn.

### OD-PG029-02: Stamp truth

- [ ] Confirm line stamps require verified evidence: recommended **YES**.
- [ ] Confirm fun stamps remain freely selectable: recommended **YES**.
- [ ] Confirm a user declaration alone cannot produce a “verified” line stamp: recommended **YES**.
- [ ] Approve or revise the automatic priority list and freshness defaults in section 4.4.
- [ ] Decide whether provider-only “native/home” evidence may ever justify a stamp; current recommendation is **NO** unless explicitly treated as provider-reported.
- [ ] Confirm badge hides stamps and forces `none`.
- [ ] Decide whether a visibly marked self-declaration feature is desired later. If yes, it is a separate product feature, not part of the initial implementation.

### OD-PG029-03: Demo data

- [ ] Approve `203.0.113.42` as the reserved display address inside an IPScopes-owned fixture.
- [ ] Approve synthetic organization, ASN, score and evidence values.
- [ ] Approve the visible `示例数据 / DEMO` marker on every layout.
- [ ] Confirm `demo=1&ip=...` is rejected rather than silently prioritized.
- [ ] Confirm demo excludes all real cache, score, ranking, history and usage statistics.
- [ ] Confirm gallery uses demo mode while preview and embeds do not.

### Additional visual decisions

- [ ] Is the IPScopes title “IP 信息卡片生成器” intentional, or must it become the mother’s “IP 信息卡片”?
- [ ] Are extra V2 preview facts, raw-output labels, explanatory cards and seventh FAQ item intentional product differences?
- [ ] Which logo/brand/color differences are approved in paired visual masks?
- [ ] Is the mother’s usage-statistics block in scope? It is excluded from this plan pending a separate privacy/database decision.

## 14. Options, Benefits and Risks

### Four-character code options

| Option | Benefits | Risks / consequences |
| --- | --- | --- |
| No compatibility | Lowest maintenance | Immediate 404s for valid legacy URLs; fails a proven mother capability |
| Permanent canonical four-character | Short links, mother-like presentation | Opaque, case-sensitive, only 3 checksum bits, theme order becomes API, no future fields |
| Dual format with legacy read | Compatibility plus evolvability | Needs frozen tables, robust validation and dual-format route tests |

### Stamp options

| Option | Benefits | Risks / consequences |
| --- | --- | --- |
| All stamps freely selectable | Maximum expression and parity | Produces misleading verified-looking route/unlock claims |
| Evidence-only line, free fun | Truthful and low abuse risk | Some users cannot show every claimed line; needs clear status |
| Freely declared line with visible “自述” | More flexible | Requires extra visual semantics and still risks screenshots cropping the caveat |

### Demo options

| Option | Benefits | Risks / consequences |
| --- | --- | --- |
| Keep mother record as-is | Highest visual familiarity | Unclear provenance and could imply the mother data is IPScopes verified data |
| Live visitor IP in gallery | No fixture code | Unstable images, API load, local loopback display, data/statistics pollution |
| Versioned reserved-address fixture | Stable, safe, reproducible | Requires visible demo labeling and exclusion tests |

## 15. Read-Only Scope and Not Checked

### Checked in this turn

- IPScopes Git status, branch, HEAD, remote and V2 target-file hashes.
- Latest `Duoniu-ai/Codex@af04e42...` PG-029 remaining-gap report.
- Frozen ZIP SHA-256, `card.html`, `card.svg`, `c/RHEK.svg`, `server.py` behavior and archive references.
- Current production `/card`, page-card JavaScript chunk, `/c/RHEK.svg`, `/card.svg?...demo=1`, layout-default and malformed-code responses.
- Legacy codec gold vectors, invertibility, addressable-space uniqueness and checksum/field boundaries.
- Current V2 long-code parser, renderer, preview API, stamp placeholder UI, gallery source and focused tests.
- Existing archived V2/master screenshots for broad visual structure.
- Current V2 development instance for `/c/RHEK.svg` (404), canonical long SVG (200) and `/card.svg` (404).

### Not checked or not performed

- No complete mother request log, CDN log or external-link census.
- No complete reverse-engineering of the mother's automatic-stamp trigger thresholds or priorities.
- No byte-level inspection of all 44 mother themes × four layouts × all languages/widths.
- No fresh interaction capture against all mother locales or stamp combinations.
- No database, production service, DNS, CDN, cache or statistics inspection.
- No source, test, config or existing project-document modification.
- No isolated build or full regression suite in this turn.
- No deployment, restart, propagation, health check or production acceptance.
- No URL ownership/migration decision for the `cleanip.io` origin.

## 16. Evidence Collection Rules for the Implementation Phase

- Save raw HTTP headers and bodies separately from screenshots.
- Record observation time and whether the source was frozen ZIP, live production or V2.
- Save the production HTML and referenced executable chunk hashes with every capture batch.
- Label request-IP-dependent SVG hashes as observations, not fixtures.
- Keep intentional brand diffs in a machine-readable exception list.
- Do not overwrite prior evidence; create a new timestamped run.
- Verify `SHA256SUMS` before publishing.

## 17. Final Classification

`DECISION_RECOMMENDATIONS_AND_IMPLEMENTATION_PLAN_READY`

Recommended next action: owner confirms or revises the three product decisions and the listed sub-decisions. After that, authorize PG29-00 and the codec/evidence tasks as separate implementation closures.

No source implementation was performed. No feature PASS, PG-029 acceptance, production deployment or full parity claim is made.
