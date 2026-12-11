"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";

const primary = [
  ["Home", "/", "⌂"], ["Shorts", "/shorts", "▶"], ["Subscriptions", "/subscriptions", "▣"],
];
const library = [
  ["History", "/history", "◷"], ["Your videos", "/library?tab=videos", "▱"], ["Liked videos", "/library?tab=liked", "♡"],
  ["Watch later", "/library?tab=watch-later", "◷"], ["Playlists", "/library?tab=playlists", "≡"],
];

export default function Sidebar({ collapsed, mobileOpen, onClose }) {
  const pathname = usePathname();
  const renderLinks = (items) => items.map(([label, href, icon]) => (
    <Link key={label} href={href} className={`${styles.link} ${pathname === href.split("?")[0] ? styles.active : ""}`} onClick={onClose}>
      <span className={styles.icon}>{icon}</span><span className={styles.label}>{label}</span>
    </Link>
  ));
  return (
    <>
      {mobileOpen && <button className={styles.backdrop} aria-label="Close sidebar" onClick={onClose} />}
      <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""} ${mobileOpen ? styles.mobileOpen : ""}`}>
        <nav aria-label="Main navigation">
          {renderLinks(primary)}
          <div className={styles.separator} />
          {renderLinks(library)}
          <div className={styles.separator} />
          <Link href="/settings" className={styles.link} onClick={onClose}><span className={styles.icon}>⚙</span><span className={styles.label}>Settings</span></Link>
          <Link href="/about" className={styles.link} onClick={onClose}><span className={styles.icon}>ⓘ</span><span className={styles.label}>About</span></Link>
        </nav>
      </aside>
    </>
  );
}
