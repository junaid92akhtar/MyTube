const API_ROOT = "https://www.googleapis.com/youtube/v3";

export class YouTubeApiError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = "YouTubeApiError";
    this.status = status;
  }
}

export function youtubeApiKey() {
  const key = process.env.YOUTUBE_API_KEY?.trim();
  if (!key || key === "your_api_key_here" || key.includes("API_KEY")) {
    throw new YouTubeApiError("YouTube API key is not configured", 503);
  }
  return key;
}

export async function youtubeFetch(path, params = {}) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== "")
  );
  const searchParams = new URLSearchParams({ ...cleanParams, key: youtubeApiKey() });
  const response = await fetch(`${API_ROOT}/${path}?${searchParams.toString()}`, {
    next: { revalidate: 300 },
  });
  const data = await response.json();

  if (!response.ok) {
    const reason = data?.error?.errors?.[0]?.reason;
    if (reason === "quotaExceeded" || response.status === 403) {
      throw new YouTubeApiError("YouTube API quota is unavailable or exceeded", 429);
    }
    throw new YouTubeApiError(data?.error?.message || "YouTube API request failed", response.status);
  }
  return data;
}

export function normalizeVideo(item) {
  const id = typeof item.id === "string" ? item.id : item.id?.videoId;
  const snippet = item.snippet || {};
  return {
    id,
    title: snippet.title,
    description: snippet.description,
    channelTitle: snippet.channelTitle,
    channelId: snippet.channelId,
    publishedAt: snippet.publishedAt,
    thumbnail:
      snippet.thumbnails?.maxres?.url ||
      snippet.thumbnails?.high?.url ||
      snippet.thumbnails?.medium?.url ||
      snippet.thumbnails?.default?.url ||
      "",
    duration: item.contentDetails?.duration,
    viewCount: item.statistics?.viewCount,
    likeCount: item.statistics?.likeCount,
  };
}
