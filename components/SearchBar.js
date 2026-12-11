"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import styles from "./SearchBar.module.css";

export default function SearchBar({ compact = false }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const [listening, setListening] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    setHistory(readStorage(STORAGE_KEYS.searches, []));
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function submit(value = query) {
    const term = value.trim();
    if (!term) return;
    const next = [term, ...history.filter((item) => item !== term)].slice(0, 10);
    setHistory(next);
    writeStorage(STORAGE_KEYS.searches, next);
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(term)}`);
  }

  function startVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setQuery(text);
      submit(text);
    };
    recognition.start();
  }

  function clearHistory() {
    setHistory([]);
    writeStorage(STORAGE_KEYS.searches, []);
  }

  return (
    <div className={`${styles.wrap} ${compact ? styles.compact : ""}`} ref={rootRef}>
      <div className={styles.searchBox}>
        {query && (
          <button className={styles.clear} type="button" aria-label="Clear search" onClick={() => setQuery("")}>×</button>
        )}
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => event.key === "Enter" && submit()}
          placeholder="Search"
          aria-label="Search MyTube"
        />
        <button className={styles.voice} type="button" aria-label="Voice search" onClick={startVoice}>
          {listening ? "●" : "◉"}
        </button>
        <button className={styles.submit} type="button" aria-label="Submit search" onClick={() => submit()}>
          ⌕
        </button>
      </div>
      {open && history.length > 0 && (
        <div className={styles.suggestions}>
          <div className={styles.suggestionHeader}>
            <span>Recent searches</span>
            <button type="button" onClick={clearHistory}>Clear</button>
          </div>
          {history.map((item) => (
            <button type="button" key={item} onMouseDown={() => submit(item)}>
              <span>↶</span>{item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
