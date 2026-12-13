# WBS-PG-029 14 Line-Stamp Evidence Matrix

## Status Definitions

- `ENGINE`: `server/services/card/stamp-evidence.ts` can render the stamp when a matching
  accepted A/B item is supplied.
- `ADAPTER`: the normal `/card` data adapter can produce evidence for the stamp.
- `REAL`: currently observable production evidence may render the stamp without synthetic
  or test injection.
- `DEMO`: all 14 stamps are visibly renderable only because demo mode is marked synthetic.

`ENGINE = YES` is not evidence that the factual claim is available in production.

## Matrix

| Stamp | Required factual evidence | Engine | Current card collector / adapter | Real-production stamp now | Missing closure |
| --- | --- | --- | --- | --- | --- |
| `native` | Two independent authoritative nativeness observations, or one IPScopes-owned observation | YES | Provider exact label `native` becomes C-class `provider_reported`; it does not verify | **NO** | Authoritative nativeness collector/consensus and per-source verifier |
| `home` | Two agreeing residential-access observations with no hosting conflict, or one approved access-type source | YES | Provider `residential`/`hosting` becomes C-class `home`; provider-only is withheld | **NO** | Residential-access evidence, consensus rules; ASN/PeeringDB organization type is insufficient |
| `dual` | Same-host IPv4 and IPv6 observations | YES | Existing v4/v6 browser probes and server trace/ping helpers, but no card evidence adapter | **NO** | Card-connected same-host dual-stack evidence with source timestamp |
| `clean` | Complete active IPScopes purity input, good policy result, zero unresolved flags | YES | `deriveCardStampEvidence()` creates A-class `clean` from purity result | **CONDITIONAL** | Enforce complete flag vector and actual source freshness; currently partial/stale input can qualify |
| `cn2` | Trusted route/path evidence proving CN2 | YES | None connected | **NO** | CN2 path/transit collector and source-specific parser |
| `gia` | Trusted evidence stronger than ordinary CN2 proving CN2 GIA | YES | None connected | **NO** | GIA-specific route/quality collector |
| `9929` | Trusted AS9929 transit/path observation | YES | Generic provider/ASN data is insufficient and not adapted | **NO** | AS9929 path/transit collector |
| `cmin2` | Trusted CMIN2 transit/path observation | YES | Generic provider/ASN data is insufficient and not adapted | **NO** | CMIN2 path/transit collector |
| `4837` | Trusted AS4837 transit/path observation | YES | Generic provider/ASN data is insufficient and not adapted | **NO** | AS4837 path/transit collector |
| `bgp` | IP covered by current approved BGP RIB snapshot | YES | System has CAIDA `pfx2as` collector and canonical prefix store/API, but `/card` does not read them | **NO** | Card adapter from promoted RIB snapshot, current-run/no-stale checks and capacity validation |
| `iplc` | Operator/admin attestation with scope and mandatory validity | YES* | No trusted attestation source or card adapter | **NO** | Attestation store/workflow; `attestation` currently rejected by sanitizer |
| `iepl` | Operator/admin attestation with scope and mandatory validity | YES* | No trusted attestation source or card adapter | **NO** | Same as IPLC |
| `sanwang` | Multi-vantage optimized-route evidence or operator attestation | YES | CN probe only echoes a client IP; it does not measure three-network routing | **NO** | Three-carrier route/latency observations or trusted attestation |
| `unlock` | Named platform probe with result and timestamp | YES | No card-connected streaming unlock probe | **NO** | Per-service unlock collector with fresh observations |

`YES*` means the generic resolver type can carry `attestation`, but the current sanitizer
does not accept it. There is no supported normal production ingestion path.

## Existing System Capability vs Card Availability

| Existing capability | What it can prove | Why it does not currently prove a line stamp |
| --- | --- | --- |
| `lookupNetworkProviders()` | ASN, organization, location and provider classifications | Provider classification is C-class; ASN ownership cannot prove home, native, route product or unlock |
| `computePurity()` | IPScopes-derived purity score from provider risk flags | It can help `clean`, but current card evidence does not require a complete risk vector |
| CAIDA `pfx2as` + canonical prefix store | Prefix announcement and origin ASN from a promoted RIB snapshot | Generic BGP availability only; no card adapter; cannot prove CN2 GIA, IPLC or streaming unlock |
| `probeDualStack()` / v4-v6 echo endpoints | The requesting browser/network can reach both families | No same-host server evidence is passed into `/card`; unrelated probe success is insufficient |
| `selfprobeTrace()` | A route trace from the application host | One host/vantage and no persistence/card adapter; insufficient for route product or three-carrier optimization |
| `ops/cn-probe` | Mainland-China client egress IP readback | It is an echo endpoint, not a route, latency or optimization measurement |
| Demo fixture | All 14 stamps can be rendered as explicitly synthetic examples | Demo origin is not verified evidence and cannot satisfy real-production stamp availability |

## Evidence Conclusions

1. The engine contract supports all 14 stamp IDs.
2. The normal runtime adapter can produce verified evidence only for `clean`.
3. `home` and `native` can be described only as provider-reported and withheld.
4. No route-specific, private-circuit, three-network or unlock evidence is connected to
   `/card`.
5. A system-wide BGP collector exists, but it is not a card stamp collector until an
   adapter uses the current promoted snapshot and maps it to the `bgp` claim.
6. The 14-stamp demo contact sheet proves renderer/demo behavior only.

## Fresh Targeted Test Recheck

Command:

```text
npx vitest run tests/card-stamp-rules.test.ts tests/card-stamp-auto.test.ts
```

Result:

```text
Test Files  2 passed (2)
Tests       17 passed (17)
Failures    0
```

These tests prove resolver behavior for injected evidence. They do not create production
network evidence for any missing collector.
