import { youtubeFetch, YouTubeApiError } from "@/lib/youtube";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.replace(/[^a-zA-Z0-9_-]/g, "");
  if (!id) return Response.json({ error: "Playlist ID is required" }, { status: 400 });
  try {
    const data = await youtubeFetch("playlists", {
      part: "snippet,contentDetails",
      id,
    });
    const playlist = data.items?.[0];
    if (!playlist) return Response.json({ error: "Playlist not found" }, { status: 404 });

    const items = await youtubeFetch("playlistItems", {
      part: "snippet,contentDetails",
      playlistId: id,
      maxResults: 24,
      pageToken: searchParams.get("pageToken") || undefined,
    });

    return Response.json({
      playlist: {
        id: playlist.id,
        title: playlist.snippet.title,
        description: playlist.snippet.description,
        thumbnail: playlist.snippet.thumbnails?.high?.url,
        itemCount: playlist.contentDetails?.itemCount,
      },
      items: {
        items: items.items.map((item) => ({
          id: item.contentDetails?.videoId,
          title: item.snippet.title,
          description: item.snippet.description,
          channelTitle: item.snippet.channelTitle,
          channelId: item.snippet.channelId,
          publishedAt: item.snippet.publishedAt,
          thumbnail: item.snippet.thumbnails?.high?.url,
        })),
        nextPageToken: items.nextPageToken,
      },
    });
  } catch (error) {
    const status = error instanceof YouTubeApiError ? error.status : 500;
    return Response.json({ error: error.message }, { status });
  }
}
