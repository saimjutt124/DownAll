# DownAll Backend Integration Guide

DownAll's frontend sends `POST /api/resolve` with:

```json
{
  "url": "https://www.instagram.com/reel/EXAMPLE/",
  "tool": "instagram-reel",
  "quality": "1080p"
}
```

## Environment Variables

See `.env.example` in the project root:

- `MEDIA_PROVIDER_ENDPOINT`: HTTPS endpoint of your legitimate media extraction or transcoding API.
- `MEDIA_PROVIDER_API_KEY`: API key / bearer token for that service (kept server-side only).
- `RATE_LIMIT_MAX_PER_MIN`: Optional per-IP rate limit (default `30`).

## Expected Provider Response

```json
{
  "title": "Public Video Title",
  "author": "@creator",
  "duration": "0:42",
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

## Security & Policy

- When `MEDIA_PROVIDER_ENDPOINT` or `MEDIA_PROVIDER_API_KEY` is missing, `/api/resolve` returns `status: "integration_required"` so the UI clearly tells the user that no file was downloaded.
- Private/restricted (`401`/`403`) and deleted (`404`/`410`) upstream responses are mapped to clear, safe error messages.
- Never configure providers that bypass private account authentication, login walls, or DRM protections.
