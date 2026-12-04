# DownAll – All-in-One Social Media Downloader

A modern, responsive, SEO-ready multi-page website for **DownAll**, featuring dedicated tools for Instagram videos, Instagram Reels, Snapchat videos, YouTube to MP3, and Instagram to MP3.

## Structure

- `index.html` — Homepage with Hero downloader, quality selector, trust badges, 5 Popular Tools cards, 3-step How to Use, Why Choose DownAll?, 10-item FAQ accordion, and 4-column Footer.
- `/instagram-video-downloader/` — Dedicated Instagram Video Downloader page
- `/instagram-reel-downloader/` — Dedicated Instagram Reel Downloader page
- `/snapchat-video-downloader/` — Dedicated Snapchat Video Downloader page
- `/youtube-to-mp3/` — Dedicated YouTube to MP3 converter page
- `/instagram-to-mp3/` — Dedicated Instagram to MP3 audio extractor page
- `/features/`, `/how-it-works/`, `/faq/`, `/about/`, `/contact/`, `/privacy-policy/`, `/terms-of-service/`, `/login/`, `/get-started/` — Supporting pages
- `assets/css/` — Modular design tokens (light & dark themes, Urdu RTL support), base styles, layout, components, and section styles
- `assets/js/` — URL validator, clipboard paste handler, quality selector, Dark/Light theme toggle (`theme.js`), English/Urdu RTL i18n (`i18n.js`), FAQ accordion, mobile navigation, and API client
- `assets/img/` — Retina PNG favicons (`favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`) alongside `favicon.svg`
- `api/resolve.js` — Hardened serverless backend handler with rate limiting and input validation (see `api/README.md` and `.env.example`)
- `vercel.json` & `netlify.toml` — Deployment, caching, and security header configs
- `robots.txt` & `sitemap.xml` — Search engine directives and sitemap

## Local Preview (Windows PowerShell)

```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1 -Port 4173
```

Then open `http://localhost:4173/`.
