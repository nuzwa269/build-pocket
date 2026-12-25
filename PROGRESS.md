# Progress

Last updated 2026-12-22. Version 1.0.0. **R1, R2 and R3 are built. 180 automated tests pass. Live at https://build-pocket-sand.vercel.app/ from commit a09e618 of the owner's GitHub repository (Vercel builds every push to `main`). Checked in a desktop browser; no phone has run it yet.**

## Employees, built 2026-12-25, NOT published (branch `employees`)

Asked for by the owner: any number of employees with name, work, first and last day, pay, attendance by date, days worked and absent, earned, payments by date and month, still to pay. Needs the owner's yes before it goes to `main`.

- Where: Home, Employees and attendance; also More, Add, the File and Tools menus and the side list. Code: `src/domain/staff.ts` (all sums), `src/ui/screens/staff.tsx`.
- Rules: daily pay = marked days x wage, half day = half, no mark = not paid. Monthly = salary x paid days / days of that month, until today; no mark = paid; absent days taken off or not, chosen per employee. A new pay counts from its own day. Each stretch of pay is rounded once per month.
- Kept apart from project money and from contacts with the role Worker, so nothing is counted twice. Payments are corrected by a reversal, like the other money entries.
- One record per person and day (`attendanceId`), so a merge cannot count a day twice.
- Storage: see `docs/MIGRATIONS.md`. Checked with the code of the live version (fe89e85): its data opens unchanged after the update on both storage types, its backup files open here, and it refuses a file with employees with "Update the app first".
- Results: see `docs/TEST-RESULTS.md`. Not seen in a real browser or on a phone.

## Trial and licence key, published 2026-12-22

14 days free, then a key from Coachpro Key Studio. Commit 17a4acf is live. Seen on the live address: update notice, records kept, 14 days left, a key for another device and a changed key refused, English and Urdu. A real Key Studio key for that browser's own device code was accepted and stayed accepted after a reload. Untested: everything on a phone.



Open: when the test browser was fully restarted its database file was gone while the small pointer to it remained, and the app showed the recovery page. Closing and reopening the window kept everything. Probably the test browser's own storage, not proven. To be checked on a real phone before real records. The recovery page then has no way to start empty when there is no backup.

## Adding a client, published 2026-12-22 (48a667d)

New client beside every client field, in Add, in the File menu and on the page Clients and contacts. Seen on the live address.

Published the same day (be73d2a): room for tall Urdu letters in one-line fields, room rows on a narrow screen, even heights for Phone and Email. Seen on the live address: words in the middle of a line are whole, the row and the heights are right, records and licence kept.

Then (e31f774): room at the side for a first kaf or gaf, the same height for text that mixes Latin and Urdu, room at the top of list rows. Seen whole on the live address in English and Urdu, wide and 500 px.

Published 2026-12-23 (fe89e85), two storage fixes. The first was seen working on the live address: earlier copy fails, the backup file then opens without a reload, records and licence there after a reload. The second is proven only in the automated test:
1. Recovery page: after a failed "Open the earlier copy" a backup file did not open either, until a reload. The failed attempt was kept as the start result and every later call repeated its error (`src/storage/host.ts`).
2. Found on the way: by default the SQLite library deletes the whole database folder when one file cannot be opened at that moment, for example while a closing page still holds it. Shown with the real library on a stand-in for the browser's file storage; never seen happening live. Now switched off (`src/storage/sqliteDriver.ts`).

Neither explains the missing database in the test browser: on the first load after a restart the detail is StoreMissing, so the file pool opened normally and was already empty. Fault 2 would have shown a file access error there. The test browser not keeping these files stays the likely cause, not proven.

Open: the recovery page never shows the update notice, so someone who sees it on an old version gets the new one only after closing every window of the app and opening it again.

## Next runnable action

1. On the owner's phone: install, camera and gallery, share, close and reopen with the internet off (T01), then T34 and the device table. Write results into `docs/TEST-RESULTS.md`.
2. Not checked live yet: two tabs at once (T13), print, developer tools check for T17, restoring the very file a browser exported.
3. Every push to `main` changes the live app, so it needs the owner's yes. Never deploy to a second host.
4. Only after the phone check consider switching on share reception.

## Files

`release/BuildPocket-site.zip` is the finished site of commit a09e618. `release/BuildPocket-source.zip` is the exact source of that commit. This page and the pages in `docs/` were updated after it and are not on GitHub yet. The shared folder that holds this project adds data to loose pictures and videos, so the icons and test pictures lying in it differ from the originals: build and test from the source package.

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
| Employees, attendance, wages | `employees`, `employees/attendance`, `employee/:id` | staff, ui-staff, crawl |
| Offline, updates, sharing in | service worker, `share` | sw, offline, dist |

Out of scope by the requirements: synchronization between devices, CAD rendering, AI, remote collaboration.
