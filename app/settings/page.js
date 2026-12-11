"use client";

import { useEffect, useState } from "react";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import styles from "./page.module.css";

export default function SettingsPage() {
  const [theme, setTheme] = useState("dark");
  const [notices, setNotices] = useState(true);
  useEffect(() => {
    setTheme(readStorage(STORAGE_KEYS.theme, "dark"));
  }, []);
  function changeTheme(value) { setTheme(value); writeStorage(STORAGE_KEYS.theme, value); document.documentElement.style.colorScheme = value; }
  function clearLocal() {
    [STORAGE_KEYS.history, STORAGE_KEYS.searches, STORAGE_KEYS.watchLater, STORAGE_KEYS.liked, STORAGE_KEYS.playlists].forEach((key) => writeStorage(key, []));
  }
  return <section className={styles.settings}><h1>Settings</h1><div className={styles.row}><div><strong>Theme</strong><p>Choose the appearance of MyTube.</p></div><select value={theme} onChange={(e) => changeTheme(e.target.value)}><option value="dark">Dark</option><option value="light">Light</option></select></div><div className={styles.row}><div><strong>Interface updates</strong><p>Show local interface notices.</p></div><button className={styles.toggle} onClick={() => setNotices((value) => !value)}>{notices ? "On" : "Off"}</button></div><div className={styles.row}><div><strong>Local data</strong><p>Clear MyTube history, lists, searches, and custom playlists.</p></div><button className={styles.danger} onClick={clearLocal}>Clear local data</button></div><div className={styles.notice}><strong>Google account</strong><p>No Google account is connected. Account connection requires OAuth configuration and is separate from local MyTube preferences.</p></div></section>;
}
