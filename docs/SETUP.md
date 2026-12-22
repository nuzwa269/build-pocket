# Setup

## Build

Node 20.19 or newer. `npm ci`, then `npm run check`. The static site is in `dist/`. No environment variable or secret is needed.

`npm run build` type-checks, builds, creates the service worker with an explicit list of public files, and stops if anything unexpected is in `dist`.

## Host: Vercel (chosen)

`vercel.json` holds the build command, output folder, routes, security headers, caching and the WASM type. Live since 2026-12-22 on the owner's Vercel account, built from the `main` branch on GitHub.

What a deployment needs from the owner: their go-ahead, and a Vercel account of their own to keep the site. Three ways:

1. **Vercel Drop, simplest.** `npm run build && npm run pack` makes `release/BuildPocket-site.zip`. Drop it on vercel.com/drop. Signed in, it goes live in the account. Without an account the address is temporary and expires unless the project is claimed (Vercel's documentation, read 2026-12-21). Later versions: drop the new file onto the same project so the address stays the same. Not tried yet.
2. **Git import.** Put this folder in a private Git repository. In Vercel choose Add New, Project, import the repository, keep the detected settings, Deploy.
3. **Command line.** In this folder run `npx vercel login`, then `npx vercel --prod`.

`netlify.toml` describes the same rules for Netlify, because the requirements ask for both files. Use one host only. **Each web address has its own separate data.** Moving to another address later means: save a backup on the old address, open it on the new one. Decide on the final address (own domain or the Vercel one) before real records are entered. Do not use preview addresses for real records.

After the first deployment, check: `/app/projects` opens the app; `/assets/none.js` is a 404; the response has the `Content-Security-Policy` header; Settings shows Offline ready; then the device list in `docs/TEST-RESULTS.md`.

## Trial and licence key

All settings are in `src/licence/config.ts`. While `prefix` or `publicKey` is empty the app has no trial, no key and no lock.

The values are those of BuildPocket's licence kit from Coachpro Key Studio (prefix `BPK`, fingerprint F3E1-4E10-1B13). The public key can only check keys. Never put a private key into this repository.

Before a release that starts the trial: set `since` to the day of release, run `npm run check`, and afterwards enter one real key on the live address.

| Setting | Meaning |
|---|---|
| `trialDays: 14` | Free days, counted from the first opening of a version that has the two values. `0` asks for a key at once |
| `afterTrial: 'lock'` | The licence screen stands in for the app. `'remind'` leaves the app open with a reminder |
| `contact` | Name or number shown beside the device code. Public |

Make keys of the kind **device** in Key Studio, with the code the customer sends. A key without a device works for everyone who gets hold of it.

The check runs on the device, without internet. On browsers without Ed25519 it uses the file `noble-ed25519` (MIT), which is part of the offline files. The files in `src/licence/vendor/` come from Key Studio unchanged.

## Install

- Android Chrome: open the address, menu, Install app or Add to Home screen.
- iPhone Safari: Share, Add to Home Screen. The installed app has its own data, separate from Safari. Install first, then start working.
- Edge or Chrome on a computer: the install symbol in the address bar.
- Without installing, it works in the ordinary browser.

Wait for **Offline ready** in Settings before the first use without a connection.

## Receiving shares from other apps (off)

The handler exists and is tested without a browser: it filters files in memory, stores nothing and never puts content in an address. It stays off until it was tried on a real Android phone, as the requirements ask. To try it, build with `BUILDPOCKET_SHARE_TARGET=1 npm run build`, install, share a photo, a text and a video from other apps. Expected: the photo and the text arrive in Add, the video does not.

## Updates

A new version downloads in the background and waits. It starts when the person presses Update now, and that is blocked while an edit is unsaved or an export runs. If a download is incomplete, the working version stays.
