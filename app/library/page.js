"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import VideoCard from "@/components/VideoCard";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import { getVideos } from "@/lib/youtube-browser";
import styles from "./page.module.css";

function LibraryContent() {
  const params = useSearchParams();
  const tabParam = params.get("tab") || "watch-later";
  const [tab, setTab] = useState(tabParam);
  const [videos, setVideos] = useState([]);
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => setTab(tabParam), [tabParam]);

  useEffect(() => {
    const key = tab === "liked" ? STORAGE_KEYS.liked : STORAGE_KEYS.watchLater;
    const ids = readStorage(key, []);
    setPlaylists(readStorage(STORAGE_KEYS.playlists, []));
    if (!ids.length) { setVideos([]); return; }
    getVideos(ids).then(setVideos).catch(() => setVideos([]));
  }, [tab]);

  function createPlaylist() {
    const name = window.prompt("Playlist name");
    if (!name?.trim()) return;
    const next = [...playlists, { id: crypto.randomUUID(), name: name.trim(), videos: [] }];
    setPlaylists(next); writeStorage(STORAGE_KEYS.playlists, next);
  }

  return <section>
    <h1>Your library</h1>
    <nav className={styles.tabs}>
      <button className={tab === "watch-later" ? styles.active : ""} onClick={() => setTab("watch-later")}>Watch later</button>
      <button className={tab === "liked" ? styles.active : ""} onClick={() => setTab("liked")}>Liked videos</button>
      <button className={tab === "playlists" ? styles.active : ""} onClick={() => setTab("playlists")}>Playlists</button>
    </nav>
    {tab === "playlists" ? <><button className={styles.create} onClick={createPlaylist}>+ Create playlist</button><div className={styles.playlists}>{playlists.length ? playlists.map((playlist) => <div className={styles.playlist} key={playlist.id}><strong>{playlist.name}</strong><span>{playlist.videos.length} videos · Local MyTube playlist</span></div>) : <p className={styles.empty}>No custom playlists yet.</p>}</div></> : videos.length ? <div className={styles.list}>{videos.map((video) => <VideoCard key={video.id} video={video} list />)}</div> : <div className={styles.empty}>No videos in this local list.</div>}
  </section>;
}

export default function LibraryPage() {
  return <Suspense fallback={<p>Loading library…</p>}><LibraryContent /></Suspense>;
}
