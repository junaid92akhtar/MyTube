"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import VideoGrid from "@/components/VideoGrid";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { readStorage, writeStorage, toggleInList, STORAGE_KEYS } from "@/lib/storage";
import styles from "./page.module.css";

export default function WatchPage() {
  const params = useSearchParams();
  const id = params.get("v")?.replace(/[^a-zA-Z0-9_-]/g, "") || "";
  const [video, setVideo] = useState(null);
  const [related, setRelated] = useState([]);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [watchLater, setWatchLater] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (!id) return;
    setWatchLater(readStorage(STORAGE_KEYS.watchLater, []).includes(id));
    setLiked(readStorage(STORAGE_KEYS.liked, []).includes(id));
    const history = readStorage(STORAGE_KEYS.history, []);
    writeStorage(STORAGE_KEYS.history, [id, ...history.filter((value) => value !== id)].slice(0, 100));

    (async () => {
      try {
        const detailResponse = await fetch(`/api/youtube/videos?ids=${encodeURIComponent(id)}`);
        const detail = await detailResponse.json();
        if (!detailResponse.ok) throw new Error(detail.error);
        setVideo(detail.items?.[0]);
        const searchResponse = await fetch(`/api/youtube/search?q=${encodeURIComponent(detail.items?.[0]?.title || "music")}&type=video&maxResults=12`);
        const search = await searchResponse.json();
        setRelated(search.items?.filter((item) => item.id !== id) || []);
      } catch (err) { setError(err.message); }
    })();
  }, [id]);

  useEffect(() => {
    if (!id) return;
    const scriptId = "youtube-iframe-api";
    if (!document.getElementById(scriptId)) {
      const tag = document.createElement("script");
      tag.id = scriptId; tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
    }
  }, [id]);

  function copyLink() {
    navigator.clipboard?.writeText(`${window.location.origin}/watch?v=${id}`);
  }

  if (!id) return <div className={styles.error}>Missing video ID.</div>;

  return (
    <div className={styles.layout}>
      <section className={styles.primary}>
        {error ? <div className={styles.error}>{error}</div> : <div className={styles.player}><iframe src={`https://www.youtube.com/embed/${id}`} title={video?.title || "YouTube video player"} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>}
        {video ? <>
          <h1 className={styles.title}>{video.title}</h1>
          <div className={styles.actions}>
            <Link href={`/channel/${video.channelId}`} className={styles.channel}><span>{video.channelTitle?.[0]}</span><div><strong>{video.channelTitle}</strong></div></Link>
            <div className={styles.buttons}>
              <button onClick={() => setLiked(toggleInList(STORAGE_KEYS.liked, id))}>{liked ? "♥" : "♡"} Like</button>
              <button onClick={() => setWatchLater(toggleInList(STORAGE_KEYS.watchLater, id))}>{watchLater ? "✓" : "+"} Watch later</button>
              <button onClick={copyLink}>Share</button>
            </div>
          </div>
          <div className={styles.description}>
            <p className={styles.meta}>{video.viewCount ? Number(video.viewCount).toLocaleString() : "View count unavailable"} views • {video.publishedAt ? new Date(video.publishedAt).toLocaleDateString() : ""}</p>
            <p className={expanded ? styles.expanded : styles.clamped}>{video.description || "No description is available."}</p>
            {video.description?.length > 180 && <button onClick={() => setExpanded((value) => !value)}>{expanded ? "Show less" : "...more"}</button>}
          </div>
        </> : !error && <LoadingSkeleton count={1} />}
      </section>
      <aside className={styles.related}><h2>Related videos</h2>{related.length ? <VideoGrid videos={related} /> : <p className={styles.noRelated}>No related videos available.</p>}</aside>
    </div>
  );
}
