import { youtubeFetch, YouTubeApiError } from "@/lib/youtube";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const region = searchParams.get("region") || "US";
  const category = searchParams.get("category") || "0";
  const pageToken = searchParams.get("pageToken") || undefined;
  try {
    const data = await youtubeFetch("videos", {
      part: "snippet,statistics,contentDetails",
      chart: "mostPopular",
      regionCode: region,
      videoCategoryId: category === "0" ? undefined : category,
      maxResults: 24,
      pageToken,
    });
    const items = data.items.map((item) => ({
      id: item.id,
      title: item.snippet.title,
      description: item.snippet.description,
      channelTitle: item.snippet.channelTitle,
      channelId: item.snippet.channelId,
      publishedAt: item.snippet.publishedAt,
      thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
      duration: item.contentDetails?.duration,
      viewCount: item.statistics?.viewCount,
    }));
    return Response.json({ items, nextPageToken: data.nextPageToken, prevPageToken: data.prevPageToken });
  } catch (error) {
    const status = error instanceof YouTubeApiError ? error.status : 500;
    return Response.json({ error: error.message }, { status });
  }
}
