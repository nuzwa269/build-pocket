# BuildPocket

Offline field notebook for construction, carpentry, furniture and renovation work. One person, one device, no account, no server database, no tracking. The website only delivers the app; records stay on the device until they are exported or shared.

- Requirements: `BuildPocket-PRD.md`
- State of the work and feature map: `PROGRESS.md`
- Build, hosting, installing on a phone: `docs/SETUP.md`
- How to use it on site, backup and recovery: `docs/FIELD-GUIDE.md`
- Data format, versions and migrations: `docs/MIGRATIONS.md`
- Test record T01 to T37: `docs/TEST-RESULTS.md`

```
npm ci
npm run dev       # development
npm run check     # lint, build, all tests
npm run preview   # serves dist with the hosting rules, http://localhost:4173
```

Source layout: `src/core` exact numbers, units, money, record types. `src/media` the one admission policy for files and the temporary video session. `src/storage` SQLite (OPFS) and IndexedDB behind one contract, staged replacement, single writer across windows. `src/backup` .bpdb/.bpp container, validation, merge. `src/domain` business rules. `src/docs` one document model for screen, PDF, XLSX, CSV. `src/ui` screens. `src/sw` service worker. `src/i18n` Urdu texts; the English text is the key.
