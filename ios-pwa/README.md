# ChallengeHub on iPhone / iPad (PWA)

iOS users install ChallengeHub from the website. No App Store, TestFlight or
Apple Developer account is needed.

## Where it lives

- Public URL: `https://challengehub.com.ng/app/`
- Built from: `C:\Users\Ajoku Great\Desktop\challengehub-app`
- Output folder: `public/app/` in this repository
- Manifest: `public/app/manifest.webmanifest`
- Service worker: `public/app/sw.js`

The same build is used for Android (inside the APK), iPhone/iPad and Windows.
Only the install instructions differ.

## Rebuild the PWA

```bash
cd "C:\Users\Ajoku Great\Desktop\challengehub-app"
npx vite build --minify false --base=/app/ --outDir "../challengehub-website/marketing-website-/public/app"
```

Then redeploy the marketing website. `vercel.json` rewrites `/app/*` to
`/app/index.html` and leaves `/app/assets/*` alone.

## Install on iPhone / iPad

1. Open `https://challengehub.com.ng/app/` in Safari.
2. Tap the Share button.
3. Tap **Add to Home Screen**.
4. Tap **Add**.

The app opens full screen from the Home Screen. Questions opened online are
cached in IndexedDB (through jeep-sqlite) so they can be read offline.

## Offline notes

- `sql-wasm.wasm` is served from `/app/sql-wasm.wasm` and precached by the
  service worker.
- Cached questions are saved with `sqliteConnection.saveToStore(...)`, which
  writes the SQLite database into the browser's IndexedDB store.
- API calls are never cached by the service worker.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No **Add to Home Screen** option | The link must be open in Safari. Open the browser menu and choose **Open in Safari** first. |
| App shows the marketing site | Make sure the URL ends with `/app/`. |
| Questions not available offline | Open the subject once while online, then wait for the "saved" state before going offline. |
| Old version still opens | Delete the Home Screen icon and add it again, or refresh Safari once. |
