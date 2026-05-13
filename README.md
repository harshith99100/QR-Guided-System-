# ReCover — QR-Guided Recovery System

A working website for the Team Tech Savvies (Group 91) Design Thinking project.
A QR-based smart hygiene guidance system with recovery tutorials, voice guidance,
injury-specific instructions, and emergency support.

## What's inside

```
recovery-site/
├── index.html      ← The page
├── styles.css      ← The aesthetic
├── script.js       ← Modal routing, voice guidance, page logic
├── qrcode.js       ← Bundled QR code generator (MIT, no CDN)
└── README.md       ← This file
```

**Zero external dependencies.** No CDN, no API, no build step.
The QR library is bundled locally and renders crisp SVG QR codes
client-side. The site works fully offline once loaded.

## How the QR codes work

Every QR code on the page is **generated at runtime** by JavaScript using
a bundled copy of Kazuhiko Arase's qrcode-generator (MIT-licensed,
included as `qrcode.js`). QR codes are rendered as inline SVG for
maximum crispness at any size — no images, no canvas, no network.

Each QR encodes the **live URL** of the page plus a hash route, e.g.
`https://your-site.com/#guide/hip-fracture`.

When someone scans it with their phone camera:
1. The phone opens that URL in a browser.
2. The page loads.
3. The hash router (`handleHash` in `script.js`) detects `#guide/hip-fracture`.
4. The matching tutorial modal opens automatically — with steps, safety tips,
   voice guidance, and a one-tap call to 108 (ambulance).

This means **the QR codes will only work fully once the site is published online**.
If you open `index.html` locally with `file://`, the QR codes will encode a
`file://` URL which most phones can't open.

## Publishing the site (free, no signup for some)

### Option A · GitHub Pages (recommended)

1. Create a new GitHub repo (e.g. `recover-site`).
2. Upload all 5 files.
3. Settings → Pages → Source: `main` branch, `/root` folder → Save.
4. Your site is live at `https://<your-username>.github.io/recover-site/`.
5. Refresh the page once — the QR codes regenerate using the live URL.

### Option B · Netlify Drop (zero signup, fastest)

1. Go to https://app.netlify.com/drop
2. Drag the entire `recovery-site` folder into the page.
3. You get a live URL in ~10 seconds (e.g. `https://random-name.netlify.app`).

### Option C · Vercel

1. Push to GitHub.
2. Import the repo at https://vercel.com.
3. Deploy with default settings.

### Option D · Any static host

Upload the 5 files to any web server (cPanel, AWS S3, Cloudflare Pages,
Firebase Hosting, etc.). No build step needed.

## Testing locally (with working QR codes)

Static `file://` paths break QR scanning. Run a tiny local server instead:

```bash
# Python (most computers already have this)
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

QR codes scanned with a phone on the **same Wi-Fi network** can be made to
work by replacing `localhost` with your computer's local IP
(e.g. `http://192.168.1.5:8000`) — but for the demo presentation it's much
easier to just deploy once and scan the live site.

## Voice guidance

Uses the browser's built-in `SpeechSynthesis` API. No API key, no internet
after page load. Works offline on any phone or laptop that supports Web Speech
(virtually every modern browser).

## Emergency numbers

The emergency section uses `tel:` links so a phone tapping any card dials
directly:

- **108** — Ambulance (India, free, 24/7)
- **102** — Pregnancy & Child Helpline (India)
- **14416** — Tele-MANAS (Mental Health, India)
- **14567** — Elder-Line (Senior citizens, India)

Change these in `index.html` (search for `tel:`) if deploying outside India.

## Customization quick-reference

| Want to change... | Edit |
|--|--|
| Tutorial content for an injury | `script.js` → `GUIDES` object |
| Which QR cards appear on the page | `script.js` → `QR_CARDS` array |
| Colors | `styles.css` → `:root` CSS variables |
| Fonts | `index.html` → Google Fonts link + `:root` font variables |
| Team member names | `index.html` → `.team-grid` block |
| Emergency numbers | `index.html` → `.emergency-grid` block |

## Credits

Built by **Team Tech Savvies (91)**: Harshith Nalla, Anishk K, Jishnu M,
Charan K, Shreeman, Sidharth, Venkat. Based on 23 primary-research interviews
and secondary research from BMC Public Health, the GBD Study (2021), and
clinical sources cited in the original report.

© 2025 · For everyone in temporary recovery.
