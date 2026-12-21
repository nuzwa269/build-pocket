# Progress

Last updated 2026-12-21. Version 1.0.0. **R1, R2 and R3 are built. 178 automated tests pass. Nothing is deployed. No real browser or phone has run it yet.**

## Next runnable action

1. Get the owner's yes to publish on Vercel (host chosen by the owner; the choice was not a go-ahead). Never deploy to a second host.
2. `npm ci && npm run check && npm run pack`, then `docs/SETUP.md`, Host.
3. On the https address run: T01, two tabs (T13), page layout in both languages and widths, camera and gallery, PDF, print, storage type in Backup and storage (SQLite (OPFS) expected), backup and restore, developer tools check for T17. Write results into `docs/TEST-RESULTS.md`.
4. On a phone: T34 and the device table. Only then consider switching on share reception.

## Files

`release/BuildPocket-site.zip` is the finished site for upload. `release/BuildPocket-source.zip` is the exact source. The shared folder that holds this project adds data to loose pictures and videos, so the icons and test pictures lying in it differ from the originals: build and test from the source package.

## Decisions

- Documents, tests and code are in English; the interface is English first, Urdu in Settings.
- SQLite in OPFS first, IndexedDB otherwise; same tests run on both.
- One admission check for every entry, and a second one inside the storage engine. This is what keeps video out.
- PDF fonts are embedded whole, because cutting them down lost letters. Files are larger.
- Share reception is off by default (`docs/SETUP.md`).
- `netlify.toml` exists only because the requirements ask for both files.

## Feature map

| Item | Route under /app | Tests |
|---|---|---|
| F01 Home, first launch | `home`, `pending/:kind` | ui-basic, ui-pages, crawl |
| F02 Projects | `projects` | ui-basic, scenarios, crawl |
| F03 Project | `project/:id/:tab` | scenarios, ui-pages, crawl |
| F04 Inbox | `inbox` | ui-basic (T04, T06) |
| F05 Capture | Add on every page | ui-basic (T02, T03, T14), ui-docs (T36) |
| F06 Library | `library`, project `clips`, `files` | ui-basic, ui-docs (T33), bench |
| F07 Clip detail | `clip/:id` | ui-basic (T13), domain, crawl |
| F08 Designs | `designs`, `design/:id` | scenarios, crawl |
| F09 Annotate | `annotate/:clip/:id` | ui-basic (T08), scenarios |
| F10 Drawings | project `drawings`, `drawing/:id` | domain (T09), scenarios |
| F11 Measurement book | project `measurements`, `measurement/:id` | core (T10, T11), domain (T12), scenarios |
| F12 Order | project `orders`, `order/:id` | domain (T29), scenarios |
| F13 Client, F15 Supplier | `people`, `party/:id` | scenarios, crawl |
| F14 Materials | `materials`, `material/:id` | domain (T25), scenarios, crawl |
| F16 Trash | `trash` | ui-basic (T06), domain |
| F17 Data center | `data` | storage, scenarios, ui-docs (T36) |
| F18 Settings | `settings`, `help` | ui-basic (T05), ui-shell |
| F19 Temporary video | `video` | media, ui-basic (T16), ui-shell |
| R2 Worksheets, BOQ, quotations | project `estimates`, `estimate/:id`, `boq/:id`, `quote/:id` | domain (T24 to T26), scenarios, ui-docs |
| R2 Money, deliveries, site diary | project `money`, `diary`, `order/:id` | domain (T27 to T29), scenarios, crawl |
| R2 Cutting lists | project `workshop`, `cutlist/:id` | domain (T30), scenarios |
| R3 Client view, before and after, portfolio | project `present` | ui-docs (T32), crawl |
| R3 Sheet layouts | `cutlist/:id` | domain (T30, T31), scenarios |
| R3 Reports | project `reports` | ui-docs (T37), crawl |
| Offline, updates, sharing in | service worker, `share` | sw, offline, dist |

Out of scope by the requirements: synchronization between devices, CAD rendering, AI, remote collaboration.
