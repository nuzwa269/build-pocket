# Test results

Run on 2026-12-21, version 1.0.0. Synthetic data only.

**Environment.** Linux container, Node 22.24, Vitest 5, real SQLite WASM engine (in memory in place of OPFS), fake-indexeddb for IndexedDB, jsdom for the screens, a small stand-in for the service worker scope. Pictures on canvas are replaced by a stand-in in the screen tests; the file inspection code is the real one.

**What this environment is not.** It is not a browser and not a phone. This workspace's browser cannot open local addresses, and there is no https address yet. So nothing below proves OPFS, installation, offline relaunch, camera, share sheet, printing or layout in a real browser. Those are listed as untested or blocked. No simulated screen is called a phone.

Totals: 218 automated tests, 218 passed, 0 failed. Two benchmark tests run on request. Lint and type check clean. `npm audit`: 0 known vulnerabilities.

Repeat: `npm run check`. Benchmark: `BENCH=1 npx vitest run tests/bench.test.tsx`.

| ID | Status | What was run and seen | Evidence | Still open |
|---|---|---|---|---|
| T01 | **blocked** (partly checked live, see below) | Worker caches exactly the listed files and answers app addresses with the network gone; saved data returns after a restart of the engine | `sw.test.ts`, `storage.test.ts` | Install, network off, close and reopen in a real browser needs an https address |
| T02 | passed | Clipboard denied: message, typing and saving work; gallery file saved | `ui-basic.test.tsx` | Real permission prompts |
| T03 | passed | Two rooms, then Home: targets Kitchen, Bedroom, Inbox | `ui-basic.test.tsx` | |
| T04 | passed | Same id after assigning; one link; no copy | `ui-basic.test.tsx`, `domain.test.ts` | |
| T05 | passed | Urdu device starts in English; draft, records and choice survive switching and reopening; every page and dialog opened in Urdu with no English wording left | `ui-basic`, `ui-pages`, `crawl1-4`, `i18n` | Reopening offline in a browser (T01) |
| T06 | passed | 2 selected, 1 moves, 1 protected stays, restore works | `ui-basic.test.tsx` | |
| T07 | passed | Removing one link keeps the photo in the other project; bytes go only after the last reference is purged | `domain`, `storage` | |
| T08 | passed | Marks drawn before and after a 90° turn land on the turned positions; SHA-256 of the original unchanged | `ui-basic.test.tsx` | Look at a real exported picture |
| T09 | passed | B current until C is issued; nothing current after C is withdrawn | `domain`, `scenarios` | |
| T10 | passed | 5 ft 7½ in = 1714.5 mm, exact fraction 3429/2, round trip | `core`, `scenarios` | |
| T11 | passed | Area as length and marla without a named size refused with a hint | `core.test.ts` | |
| T12 | passed | Cutting list and estimate marked; old revisions unchanged | `domain`, `scenarios` | |
| T13 | passed | Older save refused; both texts kept; Compare and Save a copy used; two windows through one writer | `storage`, `host`, `ui-basic` | Two real browser tabs |
| T14 | passed | PDF stored; two videos (one named .jpg) not stored | `ui-basic`, `media` | |
| T15 | passed | 11 video formats under picture names refused at files, drop, share, engine and restore; paste and camera use the same check | `media`, `storage`, `sw`, `ui-shell` | |
| T16 | passed | Hidden page, leaving, expiry, sleep with a frozen clock, clock moved back: player removed, address revoked | `media`, `ui-basic` | Real lock and resume on a phone |
| T17 | passed | Stores, session and local storage, export and requests hold no video bytes or name | `storage`, `ui-basic`, `sw` | Browser developer tools check |
| T18 | passed | Backup with a video refused before any write; active data identical | `storage.test.ts` | |
| T19 | passed | SQLite to IndexedDB and back: counts, digests, settings, trash, links equal | `storage`, `scenarios` | OPFS file storage in a browser |
| T20 | passed | One-project file has no other project, price or private note | `storage.test.ts` | |
| T21 | passed | Damaged file, full storage, interruption, cancel: active data usable, no success message | `storage.test.ts` | |
| T22 | passed | Second merge changes nothing | `storage.test.ts` | |
| T23 | passed | Unsaved edit returns after reload; new version waits for permission and is held by edits and exports | `ui-basic`, `sw`, `offline` | Real update on a live site |
| T24 | passed | 18.7 m², 13 boxes | `domain`, `scenarios` | |
| T25 | passed | Issued quotation and rate unchanged | `domain.test.ts` | |
| T26 | passed | 115.50, steps listed | `domain.test.ts` | |
| T27 | passed | 400,000 and 90,000 shown apart | `domain.test.ts` | |
| T28 | passed | One cost, one payment | `domain.test.ts` | |
| T29 | passed | Three remain, whatever was paid | `domain.test.ts` | |
| T30 | passed | Not placed side by side with 3 mm saw cut | `domain.test.ts` | |
| T31 | passed | Turned placement refused by the layout and by the separate check | `domain.test.ts` | |
| T32 | passed | Screen, PDF, XLSX and CSV searched for costs, supplier, private notes, hidden design, ids, location data: none found | `ui-docs.test.tsx` | |
| T33 | passed | Mixed text identical after search, export and restore; direction and focus set | `ui-docs`, `ui-shell`, `look` | "No clipped actions" needs eyes on a real screen |
| T34 | **untested** | Both scenarios run through the screens and restored on the other storage type, but not on a phone | `scenarios.test.tsx` | A physical phone |
| T35 | passed | `dist` searched: no records, backups, maps, test data or outside addresses except Maps and WhatsApp links that open on request | `dist.test.ts` | |
| T36 | passed | Unsupported file explained, nothing half-saved; refused save is not counted as a backup | `ui-docs.test.tsx` | Real share sheet |
| T37 | passed | English by default under the Urdu interface, Urdu for one document, stored file byte-identical | `ui-docs.test.tsx` | |

## Also checked

- Every page in the narrow and the wide layout, in both languages: opens without an error, every control has a name.
- Every enabled control in the page area of the narrow layout, and every entry of the wide menus, pressed once: each one does something.
- Theme colors: at least 4.5:1 in light and dark, 7:1 in high contrast.
- Addresses, headers and missing files over HTTP with the rules of `vercel.json` on a local server. Vercel itself: not run.

## Adding a client (published 2026-12-22, commit 48a667d)

Automated, and looked at on the live address in a real browser: project and order form, Add, Clients and contacts, English and Urdu, a 500 px wide window. Client payment, New supplier and the PDF were not tried there. Not tried on a phone.

| Check | Result |
|---|---|
| New client from a new and an existing project: chosen at once, typed text kept, saved after a reload | passed |
| Cancel, Escape, a missing name, discard: the project form stays as it was | passed |
| From an order (starts with the client of the project, printed on the order) and from a client payment | passed |
| New supplier from a material | passed |
| From Add and from Clients and contacts | passed |
| Urdu, phone and wide screen: no English left, every control named | passed |
| A room inside a room: all characters are in the PDF fonts | passed |
| Live: the tops of tall Urdu letters in one-line fields | failed in 48a667d: cut off, a kaf reads as a lam. Passed in be73d2a for every word but the first |
| Live, be73d2a: a kaf or gaf that opens a one-line field or list | failed: its bar is cut at the side, English and Urdu, wide and 500 px. What is saved is right. Passed in e31f774: search, title, address, client name, client list, room name, room kind |
| Live, be73d2a: bold Urdu title in the first row of a list | failed: the very top is cut. Passed in e31f774, both languages, wide and 500 px |
| Live, e31f774: a list whose chosen entry mixes Latin and Urdu | untested |
| Live, recovery page: backup file right after a failed "Open the earlier copy" | failed once: StoreMissing. The same file opened after a reload |
| Same order in automated tests, SQLite and IndexedDB | failed before the fix, passed after it |
| Same order on the live address, fe89e85 | passed: backup opened without a reload; project, 6 library items with pictures, licence there after a reload |
| One database file busy at start, real SQLite file pool on an in-memory stand-in for OPFS | before: every file deleted. After: nothing deleted, the next start opens it. Published in fe89e85; in a real browser untested |
| Live, first load after a full restart of the test browser: error detail | StoreMissing: the files were gone before the app started |
| Live, be73d2a: update notice, test records, licence, room row at 500 px, Phone and Email heights, larger text box | passed |

## Trial and licence key (published 2026-12-22)

Automated only, with a throwaway key pair made in each run, and with BuildPocket's real public key. Files: `licence.test.ts`, `ui-licence.test.tsx`. Not yet seen in a browser or on a phone, and not yet tried with a key made by Key Studio itself.

| Checked | Result |
|---|---|
| Nothing counted, shown or locked when the product values are empty | passed |
| With the real public key: 14 days, then locked; keys signed by any other pair are refused | passed |
| 14 days from the first opening after the update, last day still open, then the licence screen | passed |
| Records of an app already in use are untouched; backup from the licence screen; everything opens again with a key | passed |
| Every reason for a refused key, in English and Urdu; a refused key changes nothing | passed |
| Check without internet and without the browser's own Ed25519 | passed |
| Restoring a backup or going back to the earlier copy changes neither trial nor key; the key is not in the backup file | passed |
| Clock turned back, clock wrong for a while, clock on an old date | passed |
| Site data cleared: new trial, new device code, old key refused | passed |
| Losing one of the two stored copies keeps the device code and key | passed |
| Unsaved work is never shut away | passed |

## Speed

On the container above, no browser, no phone (`docs/benchmark.json`): search in 10,000 text clips 3 ms, typing a search and drawing the page 68 ms, saving a note 6 ms (all p95). With 100,000 records: opening 0.8 s, search 148 ms, saving 21 ms, export 1.4 s. The targets of the requirements are for a real phone and a laptop browser and are **not measured** yet.

## Live check in a real browser, 2026-12-22

Address: https://build-pocket-sand.vercel.app/ (commit 1e78409). A desktop browser in the cloud, at 500 x 900 and 1280 x 800. This is not a phone. Made-up data only.

| Checked | Result |
|---|---|
| Opens at `/` and at direct `/app/...` addresses; a missing asset gives the "Not found" page | passed |
| Starts empty and in English; storage is SQLite on OPFS; the browser agreed to keep the data | passed |
| Project, note, photo and measurement are saved and still there after a full page load | passed |
| A video renamed to .jpg is refused | passed |
| Settings says "Offline ready" | passed |
| Switch to Urdu, narrow and wide layout | passed, with the faults below |
| Full backup is made and downloaded | passed |
| A damaged backup is refused; a good one from another data set is previewed, merged (59 records) and present after a page load | passed |
| Quotation in English and Urdu; its PDF downloads | passed (the downloaded PDF itself could not be opened there) |
| A PDF drawing opens inside the app | passed |
| Close and reopen with the network off (T01) | untested: this browser has no network switch |
| Restoring the very file that browser exported | untested: the file could not be taken out of that browser |
| Install, camera, sharing, physical phone (T34) | untested |

Faults found, all in how the page looks. Corrected in db2f66a and seen correct on the live address the same day, after the app itself offered the new version and kept its data: the Urdu page title was cut at the top; the back arrow and the arrow between two dates pointed the wrong way in Urdu; the date field ran past the edge of the measurement form.

Corrected in a09e618 and seen correct on the live address the same day, again after the app's own update notice with its data kept: in Urdu the sample reading under the measurement box was shown as "ft 7 1/2 in 5"; the selected project section could be out of view; the tick box covered the start of a text clip; for a moment Urdu pages opened left to right.

The app's update notice, seen twice on the live address: the new version waited until "Update now" was pressed, and the test records were still there afterwards (T23, live).

## Employees, 2026-12-25 (branch `employees`, not published)

254 automated tests pass, 3 run only on request; lint and build clean. New: sums for daily and monthly pay, short and long months, joining and leaving, raises, advances, reversals; one record per day on both storage types, backup, merge and restore; the screens in English and Urdu, narrow and wide. The page crawl presses every control of the new pages too.

Run once against the code of the live version fe89e85, not part of the suite: data made by it opens unchanged after the update (SQLite and IndexedDB, attachments included); its backup file restores with every record; it refuses a backup with employees with "Update the app first"; it still starts on data that holds employees. The backup file made by the live app on 2026-12-22 opens.

The look was checked only with a print renderer at 412 px, which is an approximation. Untested: a real browser, any phone.

## Devices

| Device | Browser mode | Installed | Notes |
|---|---|---|---|
| Android phone, Chrome | untested | untested | |
| iPhone, Safari | untested | untested | |
| Computer, Edge or Chrome | untested | untested | |

## Known limits

- PDF export draws Latin, Arabic script and Urdu. Chinese and some other scripts are named in a warning; Print uses the device's fonts instead.
- Receiving shares from other apps is switched off until it is tried on a phone (`docs/SETUP.md`).
- HEIC photos are converted only where the browser can open them. DWG and SketchUp files cannot be checked and are refused; add a PDF.
- XLSX and CSV give the figures, not live formulas.
