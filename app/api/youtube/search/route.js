import { youtubeFetch, YouTubeApiError } from "@/lib/youtube";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();
  if (!q || q.length > 100) {
    return Response.json({ error: "A valid search query is required" }, { status: 400 });
  }

  const params = {
    part: "snippet",
    type: searchParams.get("type") || "video",
    q,
    maxResults: Math.min(Number(searchParams.get("maxResults") || 24), 50),
  };
  const pageToken = searchParams.get("pageToken");
  if (pageToken) params.pageToken = pageToken;
  const dateFilters = { today: "today", week: "week", month: "month", year: "year" };
  const date = searchParams.get("date");
  if (dateFilters[date]) {
    const now = new Date();
    const days = { today: 1, week: 7, month: 30, year: 365 }[date];
    now.setDate(now.getDate() - days);
    params.publishedAfter = now.toISOString();
  }
  const duration = searchParams.get("duration");
  if (["short", "medium", "long"].includes(duration)) params.videoDuration = duration;
  const order = searchParams.get("order");
  if (["date", "rating", "relevance", "title", "videoCount", "viewCount"].includes(order)) params.order = order;
  const live = searchParams.get("live");
  if (live === "live") params.eventType = "live";
  if (live === "upcoming") params.eventType = "upcoming";

  try {
    const data = await youtubeFetch("search", params);
    const items = data.items.map((item) => ({
      kind: item.id.kind,
      id: item.id.videoId || item.id.channelId || item.id.playlistId,
      title: item.snippet.title,
      description: item.snippet.description,
      channelTitle: item.snippet.channelTitle,
      channelId: item.snippet.channelId,
      publishedAt: item.snippet.publishedAt,
      thumbnail:
        item.snippet.thumbnails?.high?.url ||
        item.snippet.thumbnails?.medium?.url ||
        item.snippet.thumbnails?.default?.url,
    }));
    return Response.json({ items, nextPageToken: data.nextPageToken, prevPageToken: data.prevPageToken, totalResults: data.pageInfo?.totalResults });
  } catch (error) {
    const status = error instanceof YouTubeApiError ? error.status : 500;
    return Response.json({ error: error.message }, { status });
  }
}
