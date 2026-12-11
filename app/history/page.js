"use client";

import { useEffect, useState } from "react";
import VideoCard from "@/components/VideoCard";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import styles from "./page.module.css";

export default function HistoryPage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const ids = readStorage(STORAGE_KEYS.history, []);
    if (!ids.length) { setLoading(false); return; }
    fetch(`/api/youtube/videos?ids=${ids.join(",")}`).then((r) => r.json()).then((data) => setVideos(data.items || [])).finally(() => setLoading(false));
  }, []);
  function clear() { writeStorage(STORAGE_KEYS.history, []); setVideos([]); }
  return <section><div className={styles.header}><h1>Watch history</h1><button onClick={clear}>Clear history</button></div>{loading ? <p>Loading…</p> : videos.length ? <div className={styles.list}>{videos.map((video) => <VideoCard key={video.id} video={video} list />)}</div> : <div className={styles.empty}>No watched videos yet.</div>}</section>;
}
