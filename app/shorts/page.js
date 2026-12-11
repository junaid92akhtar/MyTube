"use client";

import { useEffect, useState } from "react";
import { searchYouTube } from "@/lib/youtube-browser";

export default function ShortsPage() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    searchYouTube({ q: "shorts", type: "video", duration: "short", maxResults: 12 }).then((data) => setItems(data.items || [])).catch(() => setItems([]));
  }, []);
  return <section><h1>Shorts</h1><p style={{ color: "#aaa" }}>A MyTube vertical discovery feed from YouTube search; it is not a claim of the complete official Shorts feed.</p>{items.length ? <div style={{ maxWidth: 440, margin: "0 auto", display: "grid", gap: 14 }}>{items.map((item) => <article key={item.id} style={{ aspectRatio: "9/16", borderRadius: 14, overflow: "hidden", background: "#000" }}><iframe src={`https://www.youtube.com/embed/${item.id}`} title={item.title} style={{ width: "100%", height: "100%", border: 0 }} allowFullScreen /></article>)}</div> : <p>Loading vertical videos…</p>}</section>;
}
