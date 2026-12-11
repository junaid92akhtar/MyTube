import { youtubeFetch, YouTubeApiError } from "@/lib/youtube";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.replace(/[^a-zA-Z0-9_-]/g, "");
  if (!id) return Response.json({ error: "Channel ID is required" }, { status: 400 });
  try {
    const channelData = await youtubeFetch("channels", {
      part: "snippet,statistics,brandingSettings,contentDetails",
      id,
    });
    const channel = channelData.items?.[0];
    if (!channel) return Response.json({ error: "Channel not found" }, { status: 404 });

    const videos = await youtubeFetch("search", {
      part: "snippet",
      channelId: id,
      type: "video",
      order: "date",
      maxResults: 24,
      pageToken: searchParams.get("pageToken") || undefined,
    });

    return Response.json({
      channel: {
        id: channel.id,
        title: channel.snippet.title,
        description: channel.snippet.description,
        avatar: channel.snippet.thumbnails?.high?.url,
        banner: channel.brandingSettings?.image?.bannerExternalUrl,
        subscriberCount: channel.statistics?.subscriberCount,
        videoCount: channel.statistics?.videoCount,
        uploads: channel.contentDetails?.relatedPlaylists?.uploads,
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
    });
  } catch (error) {
    const status = error instanceof YouTubeApiError ? error.status : 500;
    return Response.json({ error: error.message }, { status });
  }
}
