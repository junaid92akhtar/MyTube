const API_ROOT = "https://www.googleapis.com/youtube/v3";

export function hasPublicYouTubeKey() {
  return Boolean(process.env.NEXT_PUBLIC_YOUTUBE_API_KEY);
}

async function youtubeGet(endpoint, params = {}) {
  const key = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY?.trim();
  if (!key || key === "your_api_key_here") {
    throw new Error("YouTube API key is not configured for the static site");
  }

  const searchParams = new URLSearchParams({ ...params, key });
  Object.keys(Object.fromEntries(searchParams)).forEach((name) => {
    if (searchParams.get(name) === "undefined" || searchParams.get(name) === "") searchParams.delete(name);
  });

  const response = await fetch(`${API_ROOT}/${endpoint}?${searchParams.toString()}`);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.error?.message || "YouTube API request failed");
  }
  return data;
}

export async function getPopular(category = "0", pageToken = "") {
  const data = await youtubeGet("videos", {
    part: "snippet,statistics,contentDetails",
    chart: "mostPopular",
    regionCode: "US",
    videoCategoryId: category === "0" ? undefined : category,
    maxResults: 24,
    pageToken,
  });
  return {
    items: data.items.map((item) => ({
      id: item.id,
      title: item.snippet.title,
      description: item.snippet.description,
      channelTitle: item.snippet.channelTitle,
      channelId: item.snippet.channelId,
      publishedAt: item.snippet.publishedAt,
      thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
      duration: item.contentDetails?.duration,
      viewCount: item.statistics?.viewCount,
    })),
    nextPageToken: data.nextPageToken,
  };
}

export async function searchYouTube({ q, type = "video", date = "", duration = "", order = "relevance", live = "", maxResults = 24, pageToken = "" }) {
  const params = { part: "snippet", type, q, maxResults, pageToken, order };
  if (date) {
    const now = new Date();
    const days = { today: 1, week: 7, month: 30, year: 365 }[date];
    if (days) { now.setDate(now.getDate() - days); params.publishedAfter = now.toISOString(); }
  }
  if (["short", "medium", "long"].includes(duration)) params.videoDuration = duration;
  if (live === "live" || live === "upcoming") params.eventType = live;

  const data = await youtubeGet("search", params);
  return {
    items: data.items.map((item) => ({
      kind: item.id.kind,
      id: item.id.videoId || item.id.channelId || item.id.playlistId,
      title: item.snippet.title,
      description: item.snippet.description,
      channelTitle: item.snippet.channelTitle,
      channelId: item.snippet.channelId,
      publishedAt: item.snippet.publishedAt,
      thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url,
    })),
    nextPageToken: data.nextPageToken,
  };
}

export async function getVideos(ids) {
  const data = await youtubeGet("videos", { part: "snippet,statistics,contentDetails", id: ids.join ? ids.join(",") : ids });
  return data.items.map((item) => ({
    id: item.id,
    title: item.snippet.title,
    description: item.snippet.description,
    channelTitle: item.snippet.channelTitle,
    channelId: item.snippet.channelId,
    publishedAt: item.snippet.publishedAt,
    thumbnail: item.snippet.thumbnails?.maxres?.url || item.snippet.thumbnails?.high?.url,
    duration: item.contentDetails?.duration,
    viewCount: item.statistics?.viewCount,
    likeCount: item.statistics?.likeCount,
    tags: item.snippet.tags,
  }));
}

export async function getChannel(id, pageToken = "") {
  const channelData = await youtubeGet("channels", { part: "snippet,statistics,brandingSettings,contentDetails", id });
  const channel = channelData.items?.[0];
  if (!channel) throw new Error("Channel not found");
  const videos = await youtubeGet("search", { part: "snippet", channelId: id, type: "video", order: "date", maxResults: 24, pageToken });
  return {
    channel: {
      id: channel.id,
      title: channel.snippet.title,
      description: channel.snippet.description,
      avatar: channel.snippet.thumbnails?.high?.url,
      banner: channel.brandingSettings?.image?.bannerExternalUrl,
      subscriberCount: channel.statistics?.subscriberCount,
      videoCount: channel.statistics?.videoCount,
    },
    videos: {
      items: videos.items.map((item) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        channelTitle: item.snippet.channelTitle,
        channelId: item.snippet.channelId,
        publishedAt: item.snippet.publishedAt,
        thumbnail: item.snippet.thumbnails?.high?.url,
      })),
      nextPageToken: videos.nextPageToken,
    },
  };
}
