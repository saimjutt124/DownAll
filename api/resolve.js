/**
 * Serverless API handler for DownAll (/api/resolve).
 * Compatible with Vercel Functions and adaptable to Netlify / Node HTTP servers.
 *
 * Environment variables:
 *   - MEDIA_PROVIDER_ENDPOINT: HTTPS endpoint of your licensed media resolution service
 *   - MEDIA_PROVIDER_API_KEY:  Bearer or header API key for that service
 *   - RATE_LIMIT_MAX_PER_MIN:  Optional max requests per minute per IP (default: 30)
 */

const ALLOWED_HOSTS = new Set([
  "instagram.com",
  "www.instagram.com",
  "m.instagram.com",
  "instagr.am",
  "snapchat.com",
  "www.snapchat.com",
  "story.snapchat.com",
  "t.snapchat.com",
  "share.snapchat.com",
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be"
]);

const ALLOWED_TOOLS = new Set([
  "all",
  "instagram-video",
  "instagram-reel",
  "snapchat-video",
  "youtube-mp3",
  "instagram-mp3"
]);

const ALLOWED_QUALITIES = new Set(["auto", "720p", "1080p", "mp3"]);

// In-memory sliding-window rate limiter per IP (warm serverless instance protection)
const rateBuckets = new Map();
const WINDOW_MS = 60_000;

function checkRateLimit(ip) {
  const maxReq = Number(process.env.RATE_LIMIT_MAX_PER_MIN) || 30;
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);

  if (timestamps.length >= maxReq) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

export default async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed. Use POST." });
  }

  const forwarded = req.headers["x-forwarded-for"];
  const clientIp = (typeof forwarded === "string" ? forwarded.split(",")[0] : req.socket?.remoteAddress || "unknown").trim();
  const limit = checkRateLimit(clientIp);
  if (!limit.allowed) {
    res.setHeader("Retry-After", String(limit.retryAfterSec));
    return res.status(429).json({
      error: `Too many requests. Please wait ${limit.retryAfterSec} seconds and try again.`
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON payload." });
    }
  }

  const rawUrl = (body && typeof body.url === "string" ? body.url : "").trim();
  const tool = body && typeof body.tool === "string" && ALLOWED_TOOLS.has(body.tool) ? body.tool : "all";
  const quality = body && typeof body.quality === "string" && ALLOWED_QUALITIES.has(body.quality) ? body.quality : "auto";

  if (!rawUrl || rawUrl.length > 2048) {
    return res.status(400).json({ error: "A valid media URL (under 2048 characters) is required." });
  }

  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return res.status(400).json({ error: "Malformed URL provided." });
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return res.status(400).json({ error: "Only http and https URLs are accepted." });
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_HOSTS.has(host)) {
    return res.status(400).json({ error: "Unsupported domain. Only Instagram, Snapchat, and YouTube URLs are supported." });
  }

  const providerEndpoint = process.env.MEDIA_PROVIDER_ENDPOINT;
  const providerApiKey = process.env.MEDIA_PROVIDER_API_KEY;

  if (!providerEndpoint || !providerApiKey) {
    return res.status(200).json({
      status: "integration_required",
      message: "No licensed media extraction provider is configured. Set MEDIA_PROVIDER_ENDPOINT and MEDIA_PROVIDER_API_KEY in your environment."
    });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);

  try {
    const upstream = await fetch(providerEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${providerApiKey}`,
        Accept: "application/json"
      },
      body: JSON.stringify({ url: parsed.toString(), tool, quality }),
      signal: controller.signal
    });

    if (upstream.status === 401 || upstream.status === 403) {
      return res.status(403).json({
        error: "This media is private or restricted and cannot be downloaded."
      });
    }

    if (upstream.status === 404 || upstream.status === 410) {
      return res.status(404).json({
        error: "Media not found or may have been deleted."
      });
    }

    if (upstream.status === 429) {
      return res.status(429).json({
        error: "Media provider rate limit reached. Please try again shortly."
      });
    }

    if (!upstream.ok) {
      return res.status(502).json({
        error: `Media provider returned HTTP ${upstream.status}.`
      });
    }

    const data = await upstream.json();
    const formats = Array.isArray(data.formats)
      ? data.formats.filter((item) => item && typeof item.downloadUrl === "string" && /^https:\/\//i.test(item.downloadUrl))
      : [];

    if (formats.length === 0) {
      return res.status(404).json({
        error: "No downloadable formats are available for this media URL."
      });
    }

    return res.status(200).json({
      status: "ready",
      title: data.title || "Media Ready",
      author: data.author || null,
      duration: data.duration || null,
      thumbnailUrl: typeof data.thumbnailUrl === "string" && /^https:\/\//i.test(data.thumbnailUrl) ? data.thumbnailUrl : null,
      platformName: data.platformName || null,
      contentType: data.contentType || null,
      mediaId: data.mediaId || null,
      formats
    });
  } catch (err) {
    if (err && err.name === "AbortError") {
      return res.status(504).json({ error: "Upstream media service timed out." });
    }
    return res.status(502).json({
      error: "Failed to reach the configured media extraction provider."
    });
  } finally {
    clearTimeout(timer);
  }
}
