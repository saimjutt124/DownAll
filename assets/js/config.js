export const DOWNALL_CONFIG = {
  brandName: "DownAll",
  apiEndpoint: window.DOWNALL_API_ENDPOINT || "/api/resolve",
  requestTimeoutMs: 15000,
  tools: {
    all: {
      id: "all",
      label: "All-in-One Downloader",
      route: "/",
      actionLabel: "Download",
      sampleUrls: [
        { label: "Instagram Reel", url: "https://www.instagram.com/reel/C8xSample123/" },
        { label: "Snapchat Spotlight", url: "https://www.snapchat.com/spotlight/W7_sampleSpot456" },
        { label: "YouTube Video", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }
      ]
    },
    "instagram-video": {
      id: "instagram-video",
      label: "Instagram Video Downloader",
      route: "/instagram-video-downloader/",
      actionLabel: "Download",
      sampleUrls: [
        { label: "Sample Post Video", url: "https://www.instagram.com/p/C8xVideoSample1/" },
        { label: "Sample IGTV / Video", url: "https://www.instagram.com/tv/C8xTvSample2/" }
      ]
    },
    "instagram-reel": {
      id: "instagram-reel",
      label: "Instagram Reel Downloader",
      route: "/instagram-reel-downloader/",
      actionLabel: "Download",
      sampleUrls: [
        { label: "Sample Reel Link", url: "https://www.instagram.com/reel/C8xReelSample1/" },
        { label: "Sample Reels Link", url: "https://www.instagram.com/reels/C8xReelSample2/" }
      ]
    },
    "snapchat-video": {
      id: "snapchat-video",
      label: "Snapchat Video Downloader",
      route: "/snapchat-video-downloader/",
      actionLabel: "Download",
      sampleUrls: [
        { label: "Spotlight Link", url: "https://www.snapchat.com/spotlight/W7_sampleSpot456" },
        { label: "Short Snap Link", url: "https://t.snapchat.com/sampleSnap789" }
      ]
    },
    "youtube-mp3": {
      id: "youtube-mp3",
      label: "YouTube to MP3",
      route: "/youtube-to-mp3/",
      actionLabel: "Convert to MP3",
      sampleUrls: [
        { label: "YouTube Watch URL", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
        { label: "Youtu.be Short URL", url: "https://youtu.be/dQw4w9WgXcQ" }
      ]
    },
    "instagram-mp3": {
      id: "instagram-mp3",
      label: "Instagram to MP3",
      route: "/instagram-to-mp3/",
      actionLabel: "Convert to MP3",
      sampleUrls: [
        { label: "Instagram Reel Audio", url: "https://www.instagram.com/reel/C8xAudioSample1/" },
        { label: "Instagram Video Audio", url: "https://www.instagram.com/p/C8xAudioSample2/" }
      ]
    }
  }
};
