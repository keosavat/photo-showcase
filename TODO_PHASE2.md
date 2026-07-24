# Phase 2 TODO (Claude)

See **PHASE2_INTEGRATION.md** for the delivered interface.

Done (per HANDOFF.md):
- [x] Refactor into reusable `<PhotoShowcaseModule />` (props/callbacks)
- [x] Data inputs: `initialBrandData`, `templates` props
- [x] Data outputs: `onSaveBrand`, `onExportImage` callbacks
- [x] Logo upload via ImgBB (`VITE_IMGBB_KEY`), URL passed to `onSaveBrand`
- [x] Remove mock JSON + Supabase client & dependency
- [x] State management: module Context + existing zustand editor store
- [x] Export engine wired to `onExportImage`

Deferred (host-side / future):
- [ ] Authentication — handled by the host app (out of module scope)
- [ ] Actual Google Sheets read/write — implemented in the host, not this module
- [ ] AI Processing hooks — not part of this handoff
