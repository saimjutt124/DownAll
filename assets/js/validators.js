const INSTAGRAM_HOSTS = new Set(["instagram.com", "www.instagram.com", "m.instagram.com", "instagr.am"]);
const SNAPCHAT_HOSTS = new Set(["snapchat.com", "www.snapchat.com", "story.snapchat.com", "t.snapchat.com", "share.snapchat.com"]);
const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be"]);

/**
 * Parse and validate a social media URL for a specific DownAll tool.
 * Returns structured errorKey for i18n along with English fallback text.
 */
export function validateMediaUrl(rawInput, toolId = "all") {
  const trimmed = (rawInput || "").trim();

  if (!trimmed) {
    return {
      valid: false,
      errorKey: "err.empty",
      error: "Please paste a valid social media link before clicking Download."
    };
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      errorKey: "err.malformed",
      error: "That does not look like a complete URL. Make sure it starts with https://."
    };
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return {
      valid: false,
      errorKey: "err.protocol",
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
    errorKey: "err.unsupportedDomain",
    error: "Unsupported domain. DownAll currently supports public Instagram, Snapchat, and YouTube URLs."
  };
}

function validateInstagramUrl(parsed, path, toolId) {
  const reelMatch = path.match(/^\/(?:reel|reels)\/([A-Za-z0-9_-]+)/i);
  const postMatch = path.match(/^\/(?:p|tv)\/([A-Za-z0-9_-]+)/i);

  if (!reelMatch && !postMatch) {
    return {
      valid: false,
      errorKey: "err.igPath",
      error: "Please enter a direct Instagram post, Reel, or video URL (such as /reel/... or /p/...). Profile and login pages cannot be downloaded."
    };
  }

  const isReel = Boolean(reelMatch);
  const mediaId = (reelMatch || postMatch)[1];
  const contentType = isReel ? "Instagram Reel" : "Instagram Video";

  if (toolId === "snapchat-video") {
    return {
      valid: false,
      errorKey: "err.wrongToolIg",
      error: "This looks like an Instagram link, not a Snapchat URL.",
      suggestedRoute: isReel ? "/instagram-reel-downloader/" : "/instagram-video-downloader/",
      suggestedLabel: isReel ? "Instagram Reel Downloader" : "Instagram Video Downloader"
    };
  }

  if (toolId === "youtube-mp3") {
    return {
      valid: false,
      errorKey: "err.wrongToolIgAudio",
      error: "This is an Instagram link. To extract audio from Instagram videos, use the Instagram to MP3 tool.",
      suggestedRoute: "/instagram-to-mp3/",
      suggestedLabel: "Instagram to MP3"
    };
  }

  if (toolId === "instagram-reel" && !isReel) {
    return {
      valid: false,
      errorKey: "err.wrongToolIgPost",
      error: "This appears to be a standard Instagram post (/p/ or /tv/) rather than a Reel.",
      suggestedRoute: "/instagram-video-downloader/",
      suggestedLabel: "Instagram Video Downloader"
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
      errorKey: "err.snapPath",
      error: "Please enter a valid public Snapchat Spotlight, Story, or share URL."
    };
  }

  if (toolId !== "all" && toolId !== "snapchat-video") {
    return {
      valid: false,
      errorKey: "err.wrongToolSnap",
      error: "This is a Snapchat link. Switch to the Snapchat Video Downloader to process it.",
      suggestedRoute: "/snapchat-video-downloader/",
      suggestedLabel: "Snapchat Video Downloader"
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
      errorKey: "err.ytPath",
      error: "Please enter a direct YouTube video or Shorts URL containing a valid video ID."
    };
  }

  if (toolId !== "all" && toolId !== "youtube-mp3") {
    return {
      valid: false,
      errorKey: "err.wrongToolYt",
      error: "This is a YouTube link. Use the YouTube to MP3 converter to process supported YouTube audio.",
      suggestedRoute: "/youtube-to-mp3/",
      suggestedLabel: "YouTube to MP3"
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
