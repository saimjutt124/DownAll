# DownAll Backend Integration Guide

DownAll's frontend sends `POST /api/resolve` with:

```json
{
  "url": "https://www.instagram.com/reel/EXAMPLE/",
  "tool": "instagram-reel"
}
```

## Connecting a Licensed Media Provider

1. Deploy this folder to Vercel, Netlify, or your own Node.js server.
2. Configure two environment variables on your backend:
   - `MEDIA_PROVIDER_ENDPOINT`: HTTPS endpoint of your legitimate media extraction or transcoding API.
   - `MEDIA_PROVIDER_API_KEY`: API key / bearer token for that service.
3. Ensure your provider returns JSON in the normalized shape expected by `api/resolve.js`:

```json
{
  "title": "Public Video Title",
  "author": "@creator",
  "thumbnailUrl": "https://cdn.example.com/thumb.jpg",
  "formats": [
    {
      "format": "MP4",
      "quality": "1080p HD",
      "size": "14.2 MB",
      "downloadUrl": "https://cdn.example.com/video.mp4"
    }
  ]
}
```

## Policy & Safety

- When `MEDIA_PROVIDER_ENDPOINT` or `MEDIA_PROVIDER_API_KEY` is missing, `/api/resolve` returns `status: "integration_required"` so the UI clearly tells the user that no file was downloaded.
- Never configure providers that bypass private account authentication, login walls, or DRM protections.
