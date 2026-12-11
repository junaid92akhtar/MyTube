"use client";

import Link from "next/link";
import SearchBar from "./SearchBar";
import styles from "./Navbar.module.css";

export default function Navbar({ onMenu }) {
  return (
    <header className={styles.navbar}>
      <div className={styles.brandArea}>
        <button className={styles.menu} type="button" aria-label="Toggle sidebar" onClick={onMenu}>☰</button>
        <Link href="/" className={styles.logo} aria-label="MyTube home">
          <span className={styles.mark}><span /></span>
          <span>MyTube</span>
        </Link>
      </div>
      <SearchBar />
      <div className={styles.actions}>
        <Link className={styles.iconLink} href="/settings" aria-label="Settings">⚙</Link>
        <Link className={styles.avatar} href="/library" aria-label="Library">M</Link>
      </div>
    </header>
  );
}
