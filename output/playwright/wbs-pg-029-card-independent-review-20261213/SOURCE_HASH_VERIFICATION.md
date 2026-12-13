# WBS-PG-029 archived source hash verification

Archived manifest: `evidence/original/SOURCE_HASHES.txt`
Repository: `/home/ubuntu/IPScopes`
Command: `sha256sum -c /tmp/wbs-pg-029-evidence.UXbwa9/evidence/original/SOURCE_HASHES.txt`

```text
app/pages/card.vue: OK
server/api/card/view.get.ts: OK
server/routes/c/[code].get.ts: OK
server/utils/card-intel.ts: OK
server/utils/card-svg.ts: OK
shared/constants/card.ts: OK
scripts/ui/verify-wbs-pg-029-card.mjs: OK
tests/wbs-pg-029-card-upgrade.test.ts: OK
```

All eight archived entries match the current files. No mismatch requires item-by-item exception handling.
