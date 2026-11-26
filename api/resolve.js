/**
 * Serverless API handler for DownAll (/api/resolve).
 * Compatible with Vercel Functions and adaptable to Netlify / Node HTTP servers.
 *
 * Connects to a legitimate, user-configured media provider via environment variables:
 *   - MEDIA_PROVIDER_ENDPOINT: HTTPS endpoint of your licensed media resolution service
 *   - MEDIA_PROVIDER_API_KEY:  Bearer or header API key for that service
 *
 * Never bypasses authentication, DRM, or platform access restrictions.
 * Returns status: "integration_required" when credentials are not configured.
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

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed. Use POST." });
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
  const tool = body && typeof body.tool === "string" ? body.tool : "all";

  if (!rawUrl) {
    return res.status(400).json({ error: "A valid media URL is required." });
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

  try {
    const upstream = await fetch(providerEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${providerApiKey}`,
        Accept: "application/json"
      },
      body: JSON.stringify({ url: parsed.toString(), tool })
    });

    if (!upstream.ok) {
      return res.status(502).json({
        error: `Media provider returned HTTP ${upstream.status}.`
      });
    }

    const data = await upstream.json();
    const formats = Array.isArray(data.formats)
      ? data.formats.filter((item) => item && typeof item.downloadUrl === "string" && item.downloadUrl.startsWith("https://"))
      : [];

    if (formats.length === 0) {
      return res.status(200).json({
        status: "integration_required",
        message: "Media provider did not return any downloadable formats for this URL."
      });
    }

    return res.status(200).json({
      status: "ready",
      title: data.title || "Media Ready",
      author: data.author || null,
      thumbnailUrl: data.thumbnailUrl || null,
      platformName: data.platformName || null,
      contentType: data.contentType || null,
      mediaId: data.mediaId || null,
      formats
    });
  } catch (err) {
    return res.status(502).json({
      error: "Failed to reach the configured media extraction provider."
    });
  }
}
