const INSTAGRAM_HOSTS = new Set(["instagram.com", "www.instagram.com", "m.instagram.com", "instagr.am"]);
const SNAPCHAT_HOSTS = new Set(["snapchat.com", "www.snapchat.com", "story.snapchat.com", "t.snapchat.com", "share.snapchat.com"]);
const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be"]);

/**
 * Parse and validate a social media URL for a specific DownAll tool.
 * @param {string} rawInput
 * @param {string} toolId
 */
export function validateMediaUrl(rawInput, toolId = "all") {
  const trimmed = (rawInput || "").trim();

  if (!trimmed) {
    return {
      valid: false,
      error: "Please paste a valid social media link before clicking Download."
    };
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      error: "That does not look like a complete URL. Make sure it starts with https:// (for example, https://www.instagram.com/reel/...)."
    };
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return {
      valid: false,
      error: "Only standard http:// or https:// web links are supported."
    };
  }

  const host = parsed.hostname.toLowerCase();
  const path = parsed.pathname.replace(/\/+$/, "");

  if (INSTAGRAM_HOSTS.has(host)) {
    return validateInstagramUrl(parsed, path, toolId);
  }

  if (SNAPCHAT_HOSTS.has(host)) {
    return validateSnapchatUrl(parsed, path, toolId);
  }

  if (YOUTUBE_HOSTS.has(host)) {
    return validateYouTubeUrl(parsed, host, path, toolId);
  }

  return {
    valid: false,
    error: "Unsupported domain. DownAll currently supports public Instagram, Snapchat, and YouTube URLs."
  };
}

function validateInstagramUrl(parsed, path, toolId) {
  const reelMatch = path.match(/^\/(?:reel|reels)\/([A-Za-z0-9_-]+)/i);
  const postMatch = path.match(/^\/(?:p|tv)\/([A-Za-z0-9_-]+)/i);

  if (!reelMatch && !postMatch) {
    return {
      valid: false,
      error: "Please enter a direct Instagram post, Reel, or video URL (such as /reel/... or /p/...). Profile and login pages cannot be downloaded."
    };
  }

  const isReel = Boolean(reelMatch);
  const mediaId = (reelMatch || postMatch)[1];
  const contentType = isReel ? "Instagram Reel" : "Instagram Video";

  if (toolId === "snapchat-video") {
    return {
      valid: false,
      error: "This looks like an Instagram link, not a Snapchat URL.",
      suggestedRoute: isReel ? "/instagram-reel-downloader/" : "/instagram-video-downloader/",
      suggestedLabel: isReel ? "Open Instagram Reel Downloader" : "Open Instagram Video Downloader"
    };
  }

  if (toolId === "youtube-mp3") {
    return {
      valid: false,
      error: "This is an Instagram link. To extract audio from Instagram videos, use the Instagram to MP3 tool.",
      suggestedRoute: "/instagram-to-mp3/",
      suggestedLabel: "Open Instagram to MP3"
    };
  }

  if (toolId === "instagram-reel" && !isReel) {
    return {
      valid: false,
      error: "This appears to be a standard Instagram post (/p/ or /tv/) rather than a Reel.",
      suggestedRoute: "/instagram-video-downloader/",
      suggestedLabel: "Open Instagram Video Downloader"
    };
  }

  return {
    valid: true,
    platform: "instagram",
    platformName: "Instagram",
    contentType: toolId === "instagram-mp3" ? `${contentType} (Audio Extraction)` : contentType,
    mediaId,
    normalizedUrl: parsed.toString()
  };
}

function validateSnapchatUrl(parsed, path, toolId) {
  const isShortHost = parsed.hostname.toLowerCase() === "t.snapchat.com";
  const match = path.match(/^\/(?:spotlight|p|s|o|t)\/([A-Za-z0-9_-]+)/i) || (isShortHost && path.match(/^\/([A-Za-z0-9_-]+)/i));

  if (!match) {
    return {
      valid: false,
      error: "Please enter a valid public Snapchat Spotlight, Story, or share URL (for example, https://www.snapchat.com/spotlight/... or https://t.snapchat.com/...)."
    };
  }

  if (toolId !== "all" && toolId !== "snapchat-video") {
    return {
      valid: false,
      error: "This is a Snapchat link. Switch to the Snapchat Video Downloader to process it.",
      suggestedRoute: "/snapchat-video-downloader/",
      suggestedLabel: "Open Snapchat Video Downloader"
    };
  }

  return {
    valid: true,
    platform: "snapchat",
    platformName: "Snapchat",
    contentType: "Snapchat Public Video",
    mediaId: match[1],
    normalizedUrl: parsed.toString()
  };
}

function validateYouTubeUrl(parsed, host, path, toolId) {
  let videoId = null;

  if (host === "youtu.be") {
    const shortMatch = path.match(/^\/([A-Za-z0-9_-]{6,})/);
    videoId = shortMatch ? shortMatch[1] : null;
  } else if (path === "/watch") {
    videoId = parsed.searchParams.get("v");
  } else {
    const altMatch = path.match(/^\/(?:shorts|live|embed)\/([A-Za-z0-9_-]{6,})/);
    videoId = altMatch ? altMatch[1] : null;
  }

  if (!videoId) {
    return {
      valid: false,
      error: "Please enter a direct YouTube video or Shorts URL containing a valid video ID (e.g., https://www.youtube.com/watch?v=... or https://youtu.be/...)."
    };
  }

  if (toolId !== "all" && toolId !== "youtube-mp3") {
    return {
      valid: false,
      error: "This is a YouTube link. Use the YouTube to MP3 converter to process supported YouTube audio.",
      suggestedRoute: "/youtube-to-mp3/",
      suggestedLabel: "Open YouTube to MP3"
    };
  }

  return {
    valid: true,
    platform: "youtube",
    platformName: "YouTube",
    contentType: toolId === "youtube-mp3" ? "YouTube Audio (MP3)" : "YouTube Video / Audio",
    mediaId: videoId,
    normalizedUrl: parsed.toString()
  };
}
