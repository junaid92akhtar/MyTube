"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import VideoGrid from "@/components/VideoGrid";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { getChannel } from "@/lib/youtube-browser";
import styles from "./page.module.css";

function ChannelContent() {
  const params = useSearchParams();
  const id = params.get("id") || "";
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("videos");

  useEffect(() => {
    if (!id) { setError("Channel ID is missing."); return; }
    getChannel(id).then(setData).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <div className={styles.error}>{error}</div>;
  if (!data) return <LoadingSkeleton />;
  const { channel, videos } = data;

  return <section>
    {channel.banner && <img className={styles.banner} src={channel.banner} alt="" />}
    <header className={styles.profile}>
      {channel.avatar && <img className={styles.avatar} src={channel.avatar} alt="" />}
      <div><h1>{channel.title}</h1><p>{channel.subscriberCount ? Number(channel.subscriberCount).toLocaleString() : "Subscriber count unavailable"} subscribers • {channel.videoCount ? Number(channel.videoCount).toLocaleString() : "0"} videos</p></div>
    </header>
    <nav className={styles.tabs} aria-label="Channel sections">
      <button className={tab === "videos" ? styles.active : ""} onClick={() => setTab("videos")}>Videos</button>
      <button className={tab === "about" ? styles.active : ""} onClick={() => setTab("about")}>About</button>
    </nav>
    {tab === "videos" ? videos.items.length ? <VideoGrid videos={videos.items} /> : <p>No videos available.</p> : <div className={styles.about}><h2>About</h2><p>{channel.description || "No channel description is available."}</p></div>}
  </section>;
}

export default function ChannelPage() {
  return <Suspense fallback={<LoadingSkeleton />}><ChannelContent /></Suspense>;
}
