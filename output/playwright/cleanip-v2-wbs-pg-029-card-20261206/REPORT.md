# WBS-PG-029 `/card` Implementation and Local Acceptance

## Status

- Task: `WBS-PG-029`
- Page: `/card` and `/en/card`
- Status: `LOCAL_ACCEPTED`
- Source HEAD: `dffc3282ea014519133f73aa945e7c6ae8bb6045`
- Production deployment: `NOT_PERFORMED`
- Server/database/DNS/CDN/Cloudflare changes: `NONE`

This implementation uses the previously confirmed SVG contract report and its independent review:

- Original report body SHA256: `1e6ab6dbdb7328f4fa5d4626ece148290903aac2e690708ff6d5b8f9e836d5fa`
- Source session log SHA256: `287b4e061c3f7571bd95aa261519c6efa1dc96094e475a38ceae9c3e840ff4a8`
- Review result: all eight source findings were `CONFIRMED`.

## Implemented

- Preserved the existing user changes in `app/pages/card.vue`.
- Restored grouped card configuration and explicit capability states.
- Added connected Traditional Chinese card output (`zh-TW`) across parser, API view data, labels and SVG rendering.
- Connected all declared theme properties to SVG output: multi-stop gradients, textures, frame variants, radii, fonts and glow.
- Aligned the default report preview geometry to the V2 reference (`480 × 443` at width 480).
- Corrected preview data semantics: generation time is no longer labelled as observation time; unavailable risk counts display as unknown.
- Completed random combination across layout, theme, width and language; refresh now fetches both new SVG and current preview metadata.
- Added HTML embed dimensions so the copied markup reserves layout space.
- Added an explicit stamp capability notice. No stamp parameter, automatic algorithm or decorative control is shown because the generator has no real implementation and the business semantics remain undecided.
- Improved SVG image load failure feedback, tab labels and narrow-screen configuration layout.
- Changed `/api/card/view` default theme from legacy `slate` to the page's public default `clean`.

The detailed field matrix is in `CAPABILITY_MATRIX.json`.

## Changed Files

- `app/pages/card.vue`
- `server/api/card/view.get.ts`
- `server/routes/c/[code].get.ts`
- `server/utils/card-intel.ts`
- `server/utils/card-svg.ts`
- `shared/constants/card.ts`
- `scripts/ui/verify-wbs-pg-029-card.mjs`
- `tests/wbs-pg-029-card-upgrade.test.ts`
- `tasks/current.md`

`app/pages/card.vue` already contained uncommitted user changes when this task began. Those changes were kept and extended in place.

## Verification

### Automated

- WBS-PG-029 and D-FB-02 targeted Vitest: 18/18 PASS.
- Phase 2 architecture guard: 18/18 PASS.
- TypeScript: PASS.
- `git diff --check`: PASS for all WBS-PG-029 files.
- Nuxt build in an isolated source snapshot: PASS.
- Static asset post-processing in the same snapshot: PASS.
- Production build runtime on `127.0.0.1:3279`: matrix 12/12 PASS; functional checks all PASS.
- Development runtime on `127.0.0.1:3278`: matrix 12/12 PASS; functional checks all PASS.

The normal `npm run build:isolated -- --lane wbs-pg-029-card --skip-install` command stopped before Nuxt compilation because the repository's existing `native-island.js` hash is stale. This is unrelated to WBS-PG-029 and was not modified. The same isolated snapshot was then built with `npm run build:nuxt` and `npm run build:post`; both passed, and the resulting production server passed the complete browser matrix.

An additional broader interaction batch ran 78/79 tests successfully. The only failure was the pre-existing Font Awesome subset check for `bluesky`, `github`, `mastodon`, `microscope`, `ruler-combined` and `shield-check`; WBS-PG-029 does not modify the icon registry or font subset.

### Browser

Each locale (`zh`, `en`) was checked at `1440 / 1280 / 1024 / 768 / 390 / 320`:

- exactly one H1;
- zero page-level horizontal overflow;
- no page errors or unexpected HTTP errors;
- report preview geometry `480 × 443`;
- readable long style code;
- visible stamp capability state and zero enabled stamp buttons;
- mobile fixed-IP input at least 16px.

Functional checks passed for:

- fixed IPv4 unavailable-data semantics;
- `zh-TW` selection and SVG labels;
- theme gradient and texture output;
- terminal theme glow, mono font and radius output;
- HTML width/height embed attributes;
- refreshed SVG request;
- random combination;
- copy confirmation.

Evidence:

- `MATRIX.json`
- `FUNCTIONAL.json`
- `screenshots/` (12 full-page matrix captures plus one functional capture)
- `artifacts/report-mist-zh-TW.svg`
- `artifacts/card-terminal-zh-TW.svg`
- `SHA256SUMS`

The same matrix and functional runner also passed against the built production artifact in `../cleanip-v2-wbs-pg-029-card-built-20261206/`.

## Remaining Owner Decisions

1. Are line stamps purely decorative, or must each stamp be supported by real network/line evidence?
2. What algorithm should choose an automatic stamp, and from which real fields?
3. Must the V2 four-character code such as `RHEK` remain compatible? If yes, the complete mapping must be approved. This implementation does not invent one.
4. Should the theme gallery use an explicit example-data mode (`demo=1`) instead of each visitor's real SVG data?

Stamps remain unsupported and are displayed as `Not connected / 尚未接入`. No placeholder stamp UI is exposed.

## Next Task

The next executable page task in `tasks/current.md` is `WBS-PG-015` `/asn`; it requires a stable data-state wait and repeatable collection before module restoration.
