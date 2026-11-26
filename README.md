# DownAll – All-in-One Social Media Downloader

A modern, responsive, SEO-ready multi-page website for **DownAll**, featuring dedicated tools for Instagram videos, Instagram Reels, Snapchat videos, YouTube to MP3, and Instagram to MP3.

## Structure

- `index.html` — Homepage with Hero downloader, 5 Popular Tools cards, How to Download, Why Choose DownAll?, 8-item FAQ accordion, and Footer.
- `/instagram-video-downloader/` — Dedicated Instagram Video Downloader page
- `/instagram-reel-downloader/` — Dedicated Instagram Reel Downloader page
- `/snapchat-video-downloader/` — Dedicated Snapchat Video Downloader page
- `/youtube-to-mp3/` — Dedicated YouTube to MP3 converter page
- `/instagram-to-mp3/` — Dedicated Instagram to MP3 audio extractor page
- `/about/`, `/contact/`, `/privacy-policy/`, `/terms-of-service/`, `/login/`, `/get-started/` — Supporting pages
- `assets/css/` — Modular design tokens, base styles, layout, components, and section styles
- `assets/js/` — URL validator, clipboard paste handler, FAQ accordion, mobile navigation, and API client
- `api/resolve.js` — Integration-ready serverless backend handler (see `api/README.md`)
- `robots.txt` & `sitemap.xml` — Search engine directives and sitemap

## Local Preview (Windows PowerShell)

```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1 -Port 4173
```

Then open `http://localhost:4173/`.
