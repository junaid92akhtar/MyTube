"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import VideoGrid from "@/components/VideoGrid";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { searchYouTube } from "@/lib/youtube-browser";
import styles from "./page.module.css";

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const [type, setType] = useState("video");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [order, setOrder] = useState("relevance");
  const [live, setLive] = useState("");
  const [items, setItems] = useState([]);
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function run(nextToken = "") {
    if (!q) return;
    setLoading(true); setError("");
    try {
      const data = await searchYouTube({ q, type, date, duration, order, live, maxResults: 24, pageToken: nextToken });
      setItems(nextToken ? [...items, ...data.items] : data.items);
      setToken(data.nextPageToken || "");
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  useEffect(() => { setItems([]); run(""); }, [q, type, date, duration, order, live]);

  return (
    <section>
      <h1 className={styles.heading}>Search results for “{q}”</h1>
      <div className={styles.filters}>
        <select aria-label="Result type" value={type} onChange={(e) => setType(e.target.value)}><option value="video">Videos</option><option value="channel">Channels</option><option value="playlist">Playlists</option></select>
        {type === "video" && <><select aria-label="Upload date" value={date} onChange={(e) => setDate(e.target.value)}><option value="">Any time</option><option value="today">Today</option><option value="week">This week</option><option value="month">This month</option><option value="year">This year</option></select><select aria-label="Duration" value={duration} onChange={(e) => setDuration(e.target.value)}><option value="">Any duration</option><option value="short">Under 4 minutes</option><option value="medium">4–20 minutes</option><option value="long">Over 20 minutes</option></select><select aria-label="Live status" value={live} onChange={(e) => setLive(e.target.value)}><option value="">All videos</option><option value="live">Live</option><option value="upcoming">Upcoming</option></select></>}
        <select aria-label="Sort order" value={order} onChange={(e) => setOrder(e.target.value)}><option value="relevance">Relevance</option><option value="date">Upload date</option><option value="viewCount">View count</option><option value="rating">Rating</option></select>
      </div>
      {loading && !items.length ? <LoadingSkeleton /> : error ? <div className={styles.message}>{error}</div> : items.length ? (
        type === "video" ? <VideoGrid videos={items} /> : <div className={styles.results}>{items.map((item) => <a className={styles.result} href={item.kind?.includes("channel") ? `/MyTube/channel/?id=${encodeURIComponent(item.id)}` : `/MyTube/watch/?v=${encodeURIComponent(item.id)}`} key={`${item.kind}-${item.id}`}><img src={item.thumbnail} alt="" /><div><h3>{item.title}</h3><p>{item.channelTitle}</p><p>{item.description}</p></div></a>)}</div>
      ) : <div className={styles.message}>No search results found.</div>}
      {token && !loading && <button className={styles.more} onClick={() => run(token)}>Load more</button>}
    </section>
  );
}

export default function SearchPage() {
  return <Suspense fallback={<LoadingSkeleton />}><SearchContent /></Suspense>;
}
