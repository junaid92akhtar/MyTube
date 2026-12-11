"use client";

import { useCallback, useEffect, useState } from "react";
import CategoryBar from "@/components/CategoryBar";
import VideoGrid from "@/components/VideoGrid";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import Footer from "@/components/Footer";

export default function Home() {
  const [category, setCategory] = useState("0");
  const [videos, setVideos] = useState([]);
  const [nextToken, setNextToken] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(
    async (token = "", reset = false) => {
      reset ? setLoading(true) : setLoadingMore(true);
      setError("");
      try {
        const params = new URLSearchParams({ category });
        if (token) params.set("pageToken", token);
        const response = await fetch(`/api/youtube/popular?${params}`);
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.error || "Unable to load popular videos");
        setVideos((current) =>
          reset ? data.items : [...current, ...data.items]
        );
        setNextToken(data.nextPageToken || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [category]
  );

  useEffect(() => {
    setVideos([]);
    load("", true);
  }, [load]);

  useEffect(() => {
    function onScroll() {
      if (
        nextToken &&
        !loadingMore &&
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 700
      ) {
        load(nextToken);
      }
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [load, loadingMore, nextToken]);

  return (
    <>
      <CategoryBar active={category} onChange={setCategory} />
      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <div
          role="alert"
          style={{
            padding: 32,
            border: "1px solid #333",
            borderRadius: 12,
            color: "#ddd",
          }}
        >
          <strong>Unable to load videos</strong>
          <p>{error}</p>
          <p>
            Configure YOUTUBE_API_KEY in <code>.env.local</code>, then restart the
            server.
          </p>
        </div>
      ) : videos.length ? (
        <VideoGrid videos={videos} />
      ) : (
        <p>No videos are available.</p>
      )}
      {loadingMore && (
        <div style={{ paddingTop: 24 }}>
          <LoadingSkeleton count={4} />
        </div>
      )}
      <Footer />
    </>
  );
}
