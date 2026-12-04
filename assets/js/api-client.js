import { DOWNALL_CONFIG } from "./config.js";

/**
 * Resolve media metadata and downloadable formats through the configured backend endpoint.
 * Never fabricates download links when no backend provider is configured.
 */
export async function resolveMediaViaApi(payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DOWNALL_CONFIG.requestTimeoutMs);

  try {
    const response = await fetch(DOWNALL_CONFIG.apiEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        url: payload.url,
        tool: payload.toolId,
        quality: payload.quality || "auto"
      }),
      signal: controller.signal
    });

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return buildUnconfiguredResult(payload, "No JSON backend API responded at " + DOWNALL_CONFIG.apiEndpoint + ".");
    }

    const data = await response.json();

    if (!response.ok) {
      return {
        status: "error",
        code: data.code || response.status,
        message: data.error || `The resolver service returned HTTP ${response.status}.`
      };
    }

    if (data.status === "ready" && Array.isArray(data.formats) && data.formats.length > 0) {
      return {
        status: "ready",
        title: data.title || payload.parsed.contentType,
        author: data.author || null,
        duration: data.duration || null,
        thumbnailUrl: data.thumbnailUrl || null,
        platformName: data.platformName || payload.parsed.platformName,
        contentType: data.contentType || payload.parsed.contentType,
        mediaId: data.mediaId || payload.parsed.mediaId,
        formats: data.formats
      };
    }

    return buildUnconfiguredResult(
      payload,
      data.message || "Backend media extraction provider is not connected yet."
    );
  } catch (err) {
    if (err && err.name === "AbortError") {
      return {
        status: "error",
        errorKey: "err.timeout",
        message: "The request timed out while contacting the media service. Please try again."
      };
    }
    return buildUnconfiguredResult(
      payload,
      "Static hosting mode detected or API endpoint unreachable (" + DOWNALL_CONFIG.apiEndpoint + ")."
    );
  } finally {
    clearTimeout(timeout);
  }
}

function buildUnconfiguredResult(payload, reason) {
  return {
    status: "integration_required",
    platformName: payload.parsed.platformName,
    contentType: payload.parsed.contentType,
    mediaId: payload.parsed.mediaId,
    normalizedUrl: payload.url,
    quality: payload.quality || "auto",
    reason
  };
}
