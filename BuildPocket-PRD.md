# BuildPocket | Product requirements
Version 1.1 • 22 December 2026 • Proposed working name • English implementation specification

**Product promise.** A contractor standing in a half-finished room can save a client instruction, photograph the space and record a measurement offline. Back at the workshop, the contractor can identify the current drawing, price the work and show only the approved designs to the client.

## 1. Product decisions

BuildPocket is a new, standalone, installable mobile-first PWA for civil construction, furniture production, carpentry, home and office renovation. One operator owns a local dataset. No mandatory account, password, cloud database, subscription, analytics or AI service. The host serves the application. Project records stay on the device unless the operator explicitly exports or shares them.

The clipboard is the fastest entrance into the project library. A user can save first and organize later. Core capture must remain accessible even when optional business modules are enabled.

| Milestone | Deliverable | Exit condition |
|---|---|---|
| R1 • Field notebook | Install, offline capture, projects, drawings, gallery, annotations, measurements, basic orders, parties, material catalogue, search, backup and recovery | Both field scenarios below pass through backup and restore |
| R2 • Estimating and workshop | Quantity tools, BOQ, rates, cutting lists, quotations, expenses, receipts, deliveries and site diary | Reproducible calculations and printable documents agree with saved inputs |
| R3 • Presentation and planning | Client selection, before/after, portfolio, sheet layouts, detailed progress reports | No private data in client exports, every proposed layout passes geometric validation |
| Separate decision | Cross-device synchronization, CAD rendering, AI and remote collaboration | Require separate scope and consent before transmitting data |

R1–R3 form the planned product. Each must be independently usable. A phase label must never hide an unfinished control. Record unavailable capabilities explicitly.

## 2. Field scenarios

### House construction

1. Create House 07, select Construction, add Ground floor → Kitchen. Record an address as text. Location permission is optional.
2. In airplane mode, save a copied instruction and two site photos. Associate one photo with an opening and type its measured width. Keep the original unchanged.
3. Import a drawing as sheet A-02 revision B. Record source, issue date and status. A revision C received later remains a draft until explicitly issued. Continue showing B as current.
4. Issue C and flag measurements and estimates referencing B for review. A site worker opening B sees a superseded banner. Preserve the earlier quantity breakdown.
5. Export one backup. On a second device, restore offline and verify both photos, the instruction, current C, historic B and the review flags.
6. In R2 prepare a room-based BOQ, issue a quote and record the deposit once. Compare planned and actual spending independently.

### Wardrobe order

1. On a phone, share a design into the Inbox where supported. Otherwise select the photo from the gallery. Assign it to Bedroom 2, order W-14.
2. Enter opening widths at top, center and bottom. If values differ, show all three. Require an explicit working dimension and reason before finalization. Never silently pick an average.
3. Annotate the photo, link the board finish and hinge supplier and mark the design selected. Distinguish aesthetic selection from authorization to manufacture.
4. Save a portable project file and reopen it elsewhere. Preserve the marked-up image, source, unit precision, notes and material references.
5. In R2 enter finished part sizes and explicit cutting allowances. Review grain and edging. Issue a cut list tied to the measurement revision.
6. A revised opening dimension flags the list for review. After reissue, record partial delivery, installation and remaining balance independently.

## 3. Navigation and trade presets

### Language and user content (required from R1)

- English is mandatory on first launch regardless of device language. In English mode, all app-generated menus, buttons, forms, validation messages, notifications, settings, reports, quotations, printouts and PDF content must be fully in English.
- Provide Settings > Language with English and Urdu. Switch the interface immediately, remember the choice offline and allow switching back without losing drafts. Default new reports, quotations and PDFs to English even when the interface is Urdu. Allow an explicit document language override before generation. Preserve previously issued documents.
- Accept Unicode notes, names, addresses, descriptions and other user-entered text in any language, including mixed scripts. Preserve original content through editing, search, copy, export, backup and restore. Never translate or transliterate it automatically. Use per-field text direction, bidirectional isolation and script-aware font fallback. Embed suitable fonts for PDFs and warn before export if a script cannot render correctly.

### Layouts

**Phone:** Home / Projects / Add / Library / More. Keep Add reachable with one hand. Open Paste, Camera, Gallery, File, Measurement, Note and Order in a bottom sheet. In a room, prefill that room. On Home show Inbox by default and offer the last project visibly. Never silently reuse a previous client.

**Wide browser layout:** File, Edit, View, Clipboard, Organize, Tools, Settings and Help above a collapsible project tree, results pane and inspector. Support drag and drop, keyboard navigation and adjustable panes. In-app shortcuts must respect text inputs and browser shortcuts.

**First launch:** Choose Construction, Carpentry, Furniture, Home renovation, Office renovation, Interior design, General contractor or Mixed. Allow Skip. Offer language, units, currency and business details later. Default to English. Suggested currency and unit presets are PKR and metric plus feet/inches. Switching presets hides tools without deleting records. Seed folders once with stable identifiers.

| Preset | Suggested folders |
|---|---|
| Construction | Plans, elevations, structural sheets, foundations, concrete, steel, masonry, plaster, flooring, electrical, plumbing, finishes, site visits, approvals |
| Furniture | Sofas, beds, chairs, tables, doors, wardrobes, kitchens, cabinets, shelves, wood, fabrics, foam, polish, hardware, cut lists, delivery |
| Renovation | Before, demolition, repairs, ceilings, wall finish, lighting, flooring, bathrooms, kitchen, installation, progress, after |
| Shared | Instructions, measurements, design options, materials, suppliers, orders, quotes, receipts, handover |

Allow rooms, floors, zones and furniture pieces as nested locations independent of folders. A cabinet can belong to a kitchen and appear in an order and a gallery without duplicating its file.

## 4. R1 screen contracts

| ID | Surface | Primary behavior and edge case |
|---|---|---|
| F01 | Home | Show last active jobs, pending measurements, deliveries and backup age. Every count opens the filtered records. Empty state offers capture and new project. |
| F02 | Projects | Search number, client, location or status. Create with title only. Generate a unique local number. Archive, reopen or duplicate structure without copying private details. |
| F03 | Project | Header shows client, site, trade, dates and state. Tabs for overview, rooms, clips, designs, drawings, measurements, materials, orders and files. Flag overdue open work separately. |
| F04 | Inbox | Collect unassigned items without forced naming. Batch assign, tag, favorite, protect, move or trash. Show exact selection count across filtered pages. |
| F05 | Capture | Preview type, destination and Save. Offer Paste manually after permission denial. A failed write retains the draft in memory with Retry and Export where possible. |
| F06 | Library | Grid, compact list and detailed rows. Filter projects, room, date, material, color, type, approval or supplier. Sort by recent, title or usage. Preserve scroll position. |
| F07 | Clip detail | Copy, edit, rename, pin, favorite, tag, protect, share, archive, duplicate or inspect history. Restore edits as a new revision. |
| F08 | Designs | Photos with name, category, source, project, dimensions, material, shade, supplier, estimated cost and selection state. Show full-screen zoom and comparison shortlist. |
| F09 | Annotate | Label, arrow, line, circle, rectangle, freehand, numbered marker, dimension and color. Undo, redo and export flattened derivative. Original remains intact. |
| F10 | Drawings | Group by project and sheet. Show current issue first, revision history, status, date, source, linked observations and review flags. |
| F11 | Measurement book | Group by room and item. Add, revise, finalize, compare and print. A missing dimension is distinct from zero. |
| F12 | Order | Lines contain piece, quantity, design, finish, measurement revision, due date, notes, amount and status. Permit partial fulfillment. |
| F13 | Client | Name, international contact, site, projects, instructions, selected designs and approval log. Maps and messaging open only on request. |
| F14 | Materials | Catalogue, photos, grades, thickness, pack size, units, suppliers, price observations and project usage. Preserve old prices. |
| F15 | Supplier | Trade, business card, location, contact, quotes and purchases. Compare equivalent units and display quote dates. |
| F16 | Trash | Restore to original location or Inbox if missing. Protected records require explicit unprotect. Show dependencies before permanent purge. |
| F17 | Data center | Device storage, persistence status, pending changes, export, verify, merge, restore, recover and backup reminders. |
| F18 | Settings | Trade modules, units, currency, themes, language, size, layout, shortcuts, privacy and installation help. |
| F19 | Temporary video | Session-only preview and supported handoff. Show expiration and Clear now. No permanent actions or recent entries. |

### Capture and reuse

- Read only following an intentional action. Support native paste events, a visible text field, drag/drop and file selection. Where supported, register as a share target for text, links and still images. Keep a manual route on every platform.
- Limit clipboard interactions to user actions in the active web app. For reuse, copy the selected text and let the operator paste at the destination. Offer download/share for unsupported formats. Never report a failed copy as successful.
- For incoming shares use a local handler that rejects unsupported payloads before persistence. Do not encode private content into a URL or send it to hosting logs. Disable share reception if safe local handling cannot be verified.
- Classify text, links, instructions, measurements, prices, still images and documents. Suggested classifications are editable. Never silently turn a price mentioned in a note into a committed transaction.
- Support pinned items, favorites, archive, protection, tags, edit history, bulk actions, undo and permanent purge. Preserve formatting on request, default to plain text for unknown sources. Offer ordered merge with newline, bullets or a separator and a manual next-item copy queue.
- Detect repeated content within a project. Offer Link existing or Save separately. A shared attachment survives until all references including trash are removed. Distinct orders, payments and instructions retain their own identity.
- Search titles, notes, labels, project codes, order numbers and tags. Keep source spelling. Normalize whitespace, case and Urdu/Arabic letter variants in the search index only. Search file contents only if actually indexed. Support saved filters and include archived items on request.
- Provide light, dark, system and high-contrast themes, adjustable text, category colors and density. Pair color with labels. Support Urdu RTL, English LTR and mixed measurements. Render phone numbers on a separate LTR line with international prefix and English digits. Preserve leading zeros in identifiers.
- Target 44 CSS pixel touch controls, visible focus, screen-reader labels and alternatives to swipes. No essential action requires hover. Confirm irreversible bulk changes with a preview.

## 5. Drawings, measurements and production safeguards

Store each drawing revision as an immutable attachment with a sheet ID, revision label, date, issuer, status, remarks and optional evidence. States are Draft, Submitted, Client selected, Issued for work, Superseded and Withdrawn. Only explicit issue changes the current pointer. At most one current revision per project and sheet. Withdrawing the current revision leaves no current drawing until a replacement is issued. Never auto-promote an older file. Mark any previously issued exported copies with revision and issue date at export time.

Support PDF, JPEG, PNG and static WebP previews. Keep approved CAD and office formats as opaque attachments only after passing the media policy. Do not run macros, embedded scripts or external references. Where available, let the operator pair a DWG, DXF or SKP with a manually supplied PDF preview. An unsupported preview still permits authorized download of a validated file.

Measurement records include item, zone, dimension label, source entry, unit, normalized exact value, quantity, author label, observed date, image marker, tolerance if entered and revision. Use decimal or rational arithmetic. Support mm, cm, m, inches, feet, mixed fractions, yards, running feet, area and volume. Keep original input and precision. Require a named local conversion for marla and kanal and snapshot it per record. Reject ambiguous input and incompatible units. Never infer real dimensions from pixels.

Store annotation geometry relative to the orientation-corrected source. Zooming or rotating the viewport must not shift marks. Save drawing edits as layers. Clearly identify an approximate sketch. A photo label links to the exact measurement revision and shows a warning after revision.

Order stages include inquiry, awaiting measurement, design review, deposit pending, procurement, production, finishing, ready, partially delivered, installed, completed or cancelled. Allow trades to omit stages. Require verified dimensions for dimension-dependent production and record approval evidence, date and scope. Mark changes after approval for renewed review. A client's selection is a recorded preference, not engineering certification. Delivery and payment remain independent.

## 6. R2 estimating and workshop

### Materials and takeoff

Seed editable categories for cement, steel, bricks, blocks, aggregate, sand, tile, stone, paint, pipes, cable, glass, aluminum, timber, plywood, MDF, HDF, laminates, veneer, foam, upholstery, adhesive, hinges, runners and handles. A rate observation stores grade, brand, dimensions, supplier, purchase unit, pack conversion, price, currency, tax treatment, transport basis and effective date. Show missing rates as unknown. Never assume a missing rate is free.

Every quantity worksheet must show formula, source dimensions, units, openings, deductions, coverage or yield, waste, rounding and result. Save parameters and formula version with each estimate. Display both calculated requirement and purchasing quantity. Apply waste once and round up only at the purchasing boundary. Do not mix different grades or colors to reduce pack counts.

| Tool | Calculation contract |
|---|---|
| Area, flooring and plaster | Sum measured faces minus explicit non-overlapping deductions. Reject negative net area. Separate each finish and thickness. |
| Tile | Net area × waste factor divided by usable coverage per box, rounded up. Allow manual layout allowance. |
| Paint | Net area × coats divided by stated per-coat coverage, then waste and pack conversion. Record primer separately. |
| Excavation and concrete | Sum entered geometric volumes. Keep excavation, ordered concrete and compacted quantities distinct. |
| Bricks, cement, sand and aggregate | Apply operator-supplied verified unit yields or approved mix schedule to measured work. Missing yield blocks the estimate. |
| Steel | Sum entered scheduled lengths × count × approved mass per unit length. Never generate reinforcement designs. |
| Timber, doors and boards | Multiply entered dimensions and counts with matching units. Show solid volume and face area separately. |
| Fabric, foam and upholstery | Use specified piece sizes, usable roll width, repeats, directional pattern, seam allowance and counts. Area-only totals are lower bounds. |
| Cabinet, kitchen and polish | Use entered parts and exposed faces. Include edging, fittings, labor and explicit rate basis. Distinguish running length from area. |

No load-bearing design, code compliance, foundation sizing or structural safety recommendations. Only compute quantities from supplied inputs. Flag missing inputs instead of inventing construction constants.

### BOQ and quotations

A BOQ line contains work section, location, description, specification, source revision, quantity, unit, rate snapshot, amount and notes. Record material, labor, waste, transport, loading, overhead and contingency separately. Avoid duplicating bundled labor. Offer CSV/XLSX and PDF with project, issue date, revision and totals.

For the default commercial template, sum rounded line amounts and explicit charges, add markup on the stated cost basis, subtract discount, then apply operator-entered tax to the chosen taxable base. Display the order of operations. Store money in minor units with decimal arithmetic and explicit half-up rounding at line level. Keep markup on cost distinct from margin on selling price. Reject mixed currencies without an explicit conversion snapshot.

Quote fields include logo, business details, client, reference, revision, issue and expiry dates, scope, quantities, selling prices, exclusions, delivery, payment terms, warranty and signature area. Hide internal cost, supplier details and private notes. Issue freezes prices and render inputs. Revisions supersede prior offers only on explicit action. Accepted scope plus approved priced changes forms the agreement. Record scope changes with reason, cost, time effect and approval evidence. Never overwrite the accepted original.

### Payments, costs and fulfillment

- Record client receipts including advances once, refunds, supplier payments, incurred expenses and outstanding supplier bills separately. Link a settlement to its bill. A settlement does not create another expense.
- Net received = receipts minus refunds. Contract balance = approved contract total minus net received. Label a negative balance as credit. Cash movement = net received minus actual cash paid. Show committed costs and forecast remaining costs separately. Do not label available cash as profit.
- Record delivery lines, delivered units, accepted quantity, outstanding items, defects, handover date and acknowledgement. Prevent over-delivery beyond approved quantities. Record cancellation and adjustments through traceable reversals.
- A site diary entry records visit date, zone, progress, crew count, material arrivals and usage, photos, defects, instructions, responsible person and next visit. Add due dates and in-app reminders. Show missed visits on next launch. Voice entry is optional and requires disclosure if processing leaves the device.

### Cutting lists

Every part references a job, assembly and source revision. Capture finished length, width, thickness, count, stock, edge treatment per side, allowance, grain, allowed rotation and machining notes. Keep finished sizes and saw sizes distinct. Require the operator to confirm how edging changes cut size. List offcuts with usable dimensions. Group by thickness, finish and stock. Include revision, units and a review banner on drafts. Export PDF and XLSX.

## 7. R3 presentation and planning

- Generate a client-safe selection from an explicit allowlist of designs, descriptions, finishes, size options and optional selling prices. Create a sanitized derivative without location metadata. Exclude contact lists, purchase prices, private notes and other projects. Preview the actual shared artifact. A display mode alone cannot secure an unlocked phone. Recommend sharing the limited export.
- Record Like, Reject or Request changes with date, note and design revision. A change request creates a review task. Never treat a selection as automatic approval for production.
- Pair Before, During and After images by room and viewpoint. Offer a slider, side-by-side export and optional logo. Require recorded client permission before portfolio inclusion. No automatic publishing.
- Generate candidate sheet layouts by stock group. Respect usable boundaries, trim, grain, rotation and saw kerf. Validate every placement and count independently. Show unused stock and unplaced parts. Never claim mathematical optimality. Block release if any piece is missing or overlaps.
- Reports include work due, order progress, material demand, site diary, rate comparisons, outstanding payments and handover summary. Each total drills down to source entries. Support date filters, per-project export and printable Urdu and English.

## 8. Local data architecture

Proposed stack: React, TypeScript, Vite, a service worker and an installable manifest. Run storage work outside the UI thread. Prefer SQLite WASM with OPFS after a capability probe performs a real write, read and cleanup. Use IndexedDB through an equivalent repository adapter where required. Ship all fonts, workers, icons, translations and dependencies locally. Avoid hosting requirements that prevent static deployment.

A device's working store is private to that installation context. The user-visible single file is a portable snapshot of all persistent records and attachments. No permanent file handle is required. Offer explicit Save to existing file only after access and safe replacement have been verified. Otherwise create a fresh download. Never imply a download updates itself.

| Entity group | Required relationships and invariants |
|---|---|
| Dataset, settings, presets | Stable dataset ID, schema version, change counter, units, language and module visibility |
| Party, project, zone, order, line | Stable IDs independent of display numbers. Parent cycle checks. A party may have multiple roles. |
| Clip, folder, tag, link, asset | Many-to-many links, attachment digest, media type, byte length and ownership. Original plus generated derivatives. |
| Drawing, measurement, annotation, decision | Immutable revisions, source references, supersession and explicit current pointers |
| Material, supplier rate, estimate, part, cut list | Frozen unit conversions, rate source, working dimensions and formula version |
| Quote, change, payment, expense, delivery, visit | Dated records, currency, line references, status events and correction links |

Use stable random IDs, revision counters, UTC timestamps and local calendar dates for deadlines. Record a change only after commit. Use a single writer or revision checks across tabs. Reject stale edits with Compare, Reload or Save a copy. On backend failure never silently create a second empty dataset. Offer recovery and retain the original. Stage major migrations and validate before switching. Keep storage use visible. Request persistence where supported and report the actual outcome.

### One-file backup contract

1. Export a consistent snapshot as BuildPocket-YYYY-MM-DD.bpdb. Use a versioned ZIP container with manifest.json, structured records, settings and deduplicated asset bytes. Include revisions, annotations, links and restorable trash. Exclude caches, transient sessions, permission handles and all videos. A .bpp contains one project and its necessary dependencies only. Both formats must round-trip on both storage adapters.
2. Include schema and format versions, dataset ID, revision, export scope, timestamps, counts, byte lengths and per-entry SHA-256 digests. Integrity checks detect damage. A plain archive is readable by anyone who obtains it. Warn before sharing. No default credentials.
3. Stream large exports where possible. Preflight storage and memory. Abort cleanly if a device cannot finish a single file. Offer project exports. Never mark a partial transfer as a verified backup.
4. Verify by reopening the selected file. Reject unsafe paths, duplicate members, unsupported schemas, unexpected payloads, excessive expansion, invalid relationships, missing assets, disguised videos and mismatched digests. Validate actual file signatures and decoded content. Do not trust filename extensions.
5. Preview source, scope, counts and conflicts. Merge identical ID and revision only if content agrees. Keep divergent records for explicit resolution, including deletions. Remap dependent references when duplicating. Never silently double a receipt. Resolve human-readable number collisions separately.
6. Before replacement, preserve a recoverable copy. Stage the new store separately, check all links and counts, then switch atomically. Cancellation, corruption, interruption and insufficient space leave the active store intact. Rebuild derived indexes after restore. Verify search results.
7. Show last export and last independently verified backup as separate dates. Remind after seven days or 50 changes by default. Explain device loss, site-data removal and origin changes. Export before moving between hosting domains. No automatic synchronization.

## 9. Temporary video is a release blocker

Accept supported video only via an explicit foreground session in memory. Use a transient object URL and short-lived reference. Default expiry is 15 minutes from selection, adjustable from 1 to 60 minutes. No renewal on playback. Clear on manual action, expiry, pagehide, reload or loss of visibility as a conservative lock safeguard. Check the deadline again before every use and on return from suspension. Stop playback, release references, revoke URLs and discard drafts. No recovery after restart.

Never persist video bytes, filenames, paths, video links derived from the temporary session, thumbnails, fingerprints, metadata or usage events in any app store, queue, crash report, search index, log, cache, export, trash or backup. Never upload them. Do not modify original files. A browser or OS may manage its own storage outside app control. Do not promise OS-wide erasure.

Apply the same eligibility check at every entry point including paste, files, camera, share, drag/drop, duplicate, restore and historical import. Separate mixed selections before writing. Reject ambiguous formats and containers that cannot be checked for embedded video. Reject motion photos unless a verified still-only derivative can be generated in memory. Block active or opaque embedded media in documents. Unsupported CAD files may require an externally exported, validated PDF. Never route video through a persistent service-worker inbox.

## 10. Deployment and quality

Deploy the static build to either Netlify or Vercel using HTTPS and one stable production origin. Provide configuration for both. Serve WASM with its proper type. Route navigation to the app shell without rewriting actual files, missing scripts, worker requests or incoming shares to HTML. Cache only a versioned allowlist of public build assets. Keep uploads, backups, local data and sample client records out of builds and source control. Render arbitrary text safely. Block remote previews by default.

First online load prepares offline use. Show Offline ready only after the shell and data adapter are tested. Defer updates while edits or exports are pending. Preserve the previous working version through migration failure. Provide browser-specific installation guidance with ordinary browser fallback. Test installed and browser modes separately on Android Chrome, iPhone Safari and Edge or Chrome on a computer. Record exact devices, versions, permission behavior and untested paths.

Proposed targets on a recorded reference phone: reach capture within two taps from Home, save plain text within 500 ms at p95, return indexed results within 500 ms at p95 across 10,000 text clips, and avoid loading full-resolution originals during grid scrolling. Benchmark a separate 100,000-record dataset in a laptop browser. Report actual measurements. No universal storage or performance guarantee.

## 11. Acceptance checklist

Each row is an independent test. Record environment, fixture, steps, expected result, actual result and evidence. Use synthetic data only.

| ID | Exercise | Pass criterion |
|---|---|---|
| T01 | Install, complete setup, disable network, close and reopen | Shell, settings, media and saved edits work offline |
| T02 | Deny clipboard and camera | Manual paste and gallery import still work |
| T03 | Open Add from two different rooms and then Home | Correct visible targets, Home defaults to Inbox |
| T04 | Save a note without a project, assign later | Same stable record, no orphan or duplicate |
| T05 | Launch on a non-English device, change trade, switch to Urdu offline, reopen and switch back | English first, complete localized controls and settings, preference retained, no lost drafts or records |
| T06 | Filter and batch delete with protected items | Preview counts match, protected items survive, restore works |
| T07 | Save one image in two projects, remove one link | Other project still opens the original |
| T08 | Rotate annotated photo and export | Marks align, original digest unchanged |
| T09 | Issue A-02 B, draft C, issue C, withdraw C | B remains current until C issued, then no current issue after withdrawal |
| T10 | Enter 5 ft 7½ in | Converts to 1714.5 mm and round-trips exactly |
| T11 | Enter area as length or marla without local scale | Helpful correction required, no silent conversion |
| T12 | Revise a finalized opening | Dependent cut list and estimate flagged, old versions preserved |
| T13 | Two tabs edit the same record | Stale save cannot overwrite the newer edit silently |
| T14 | Import PDF plus video together | PDF persists, video exists only in temporary view |
| T15 | Rename a video as an image, try every import route | No video or identifying metadata persisted |
| T16 | Hide page, reload, advance clock and resume suspended app | Temporary content inaccessible, original unchanged |
| T17 | Inspect cache, stores, export and network after temporary preview | No video bytes or identifying artifacts |
| T18 | Restore older backup containing embedded video | Block before commit, active dataset unchanged |
| T19 | Round-trip full file between both adapters | Counts, asset digests, settings, trash and links match |
| T20 | Export one project containing a shared supplier | No other project records, prices or private notes leak |
| T21 | Corrupt archive, fill storage or interrupt replacement | Active dataset fully usable, no false success |
| T22 | Merge the same project twice | No duplicate clips, receipts or totals |
| T23 | Reload after update with an unsaved edit | No forced restart or lost draft |
| T24 | Tile area 17 m², waste 10%, box 1.5 m² | 18.7 m² required, 13 boxes purchased |
| T25 | Change a supplier price after quote issue | Original quote and rate unchanged |
| T26 | Cost 100, markup 20%, discount 10, tax 5% on remainder | Total 115.50, calculation visible |
| T27 | Contract 1,000,000, paid in 600,000, cash costs 510,000 | Balance 400,000 and net cash 90,000 shown separately |
| T28 | Record bill and settle it later | One cost and one payment, no duplicate expense |
| T29 | Deliver two of five items | Three remain regardless of payment status |
| T30 | Two 500 mm pieces across 1,000 mm stock with 3 mm kerf | Cannot place side by side across that width |
| T31 | Try rotating a grain-locked part | Disallowed placement rejected |
| T32 | Open and export Client View | Only permitted fields and sanitized images appear |
| T33 | Enter mixed Urdu, English, Arabic and Chinese notes, search by keyboard, export and restore | Exact text survives, correct direction, visible focus and no clipped actions |
| T34 | Rehearse both field scenarios on a physical phone | Evidence covers offline capture, export and independent restore |
| T35 | Inspect static output and offline requests | No private records, backup files or external runtime dependencies |
| T36 | Share unsupported file or deny file-write access | Clear fallback, no phantom attachment or false backup status |
| T37 | With Urdu UI, preview a new report, quotation and PDF, then explicitly select Urdu for one document | Generated labels default to English, selected override works, multilingual entries and previously issued files remain unchanged |

## 12. Definition of done

For each milestone, deliver source, dependency lockfile, reproducible build steps, static output, deployment configuration, field guide, migration notes and test results. Map each feature to a working route and test. Block release on loss of data, persisted video, private information in shared exports, erroneous issued totals or unmarked superseded work. Record unverified device behavior as unverified. Keep the next milestone separate from claims about the current release.
