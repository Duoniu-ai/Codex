# WBS-PG-029 补丁文件清单

## Strict source patch

File: `FIX.patch`

SHA-256:

```text
5a60589496f74acc7447977399eeed6184b69d94b47438dde7ae1cd281d37c80  FIX.patch
```

Contains exactly:

| Status | Path | Current SHA-256 |
| --- | --- | --- |
| `M` | `app/pages/card.vue` | `9b2aa284b57aaeb512e53cab8ebc05b1a483fe46bd82714de4edc3cd019ea96e` |
| `M` | `shared/constants/card.ts` | `2d958dea469bac42f9889e8601e7205c181beeae8dc8fc13e4b8f10e4a327bdf` |
| `A` | `tests/wbs-pg-029-card-upgrade.test.ts` | `e71ea2cd53e4e97a78f130cf82c07a41eb68c985d2de80cfb412948837c9d073` |
| `A` | `scripts/ui/verify-wbs-pg-029-card.mjs` | `e3f085561c39b06eed23c19719b175b1d5f66a2afde83b11013c53ee92a8ba8f` |

The patch was checked and applied to a temporary extraction of source HEAD. The four resulting file SHA-256 values exactly match the current PG-029 source files above.

## State documents

File: `STATE_DOCUMENTS_NOT_FOR_APPLICATION.patch`

SHA-256:

```text
efb8e21afc1010cb8aa437546a96f9924c12bb05f995af8de57a43c1978bc4a7  STATE_DOCUMENTS_NOT_FOR_APPLICATION.patch
```

This is an audit-only diff for `PROJECT_STATE.md` and `tasks/current.md`. It is not part of the PG-029 implementation and must not be applied.

- `PROJECT_STATE.md`: `OWNERSHIP_MIXED`; pre-existing dirty content is `OWNERSHIP_NOT_VERIFIED`.
- `tasks/current.md`: `PG029_METADATA_VERIFIED`.

See `STATE_DOCUMENT_OWNERSHIP.md` for the snapshot, Git blob IDs, and generation-command evidence.
