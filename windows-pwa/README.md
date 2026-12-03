# ChallengeHub on Windows (PWA)

Windows uses the same `public/app/` bundle and the same
`manifest.webmanifest` as iPhone and Android. Edge and Chrome install it as a
normal desktop app with its own window and Start menu entry.

## Install

1. Open `https://challengehub.com.ng/app/` in Microsoft Edge or Google Chrome.
2. Click the install icon in the address bar (a small screen with a down arrow).
3. Or open the browser menu → **Apps** → **Install this site as an app**.
4. Click **Install**.

## Uninstall

- **Windows 11:** Settings → Apps → Installed apps → ChallengeHub → Uninstall.
- **Edge:** `edge://apps` → ChallengeHub → Remove.
- **Chrome:** `chrome://apps` → right-click ChallengeHub → Remove.

## Notes

- The Windows tile colour and icon come from `index.html`
  (`msapplication-*` meta tags) and `browserconfig.xml`.
- Offline question caching uses the same IndexedDB-backed SQLite store as iOS.
- No Microsoft Store listing or developer account is required.
