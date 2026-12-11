import { youtubeFetch, YouTubeApiError } from "@/lib/youtube";

export async function GET(request) {
  const ids = new URL(request.url).searchParams.get("ids")?.replace(/[^a-zA-Z0-9_-]/g, ",");
  if (!ids) return Response.json({ error: "Video IDs are required" }, { status: 400 });
  try {
    const data = await youtubeFetch("videos", { part: "snippet,statistics,contentDetails", id: ids });
    const items = data.items.map((item) => ({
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
    return Response.json({ items });
  } catch (error) {
    const status = error instanceof YouTubeApiError ? error.status : 500;
    return Response.json({ error: error.message }, { status });
  }
}
