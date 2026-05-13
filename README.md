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

## Credits

Built by **Team Tech Savvies (91)**: Harshith Nalla, Anishk K, Jishnu M,
Charan K, Shreeman, Sidharth, Venkat. Based on 23 primary-research interviews
and secondary research from BMC Public Health, the GBD Study (2021), and
clinical sources cited in the original report.

© 2025 · For everyone in temporary recovery.
