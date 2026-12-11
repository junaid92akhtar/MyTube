"use client";

import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import styles from "./AppShell.module.css";

export default function AppShell({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setCollapsed(window.localStorage.getItem("mytube.sidebar") === "collapsed");
  }, []);

  function toggle() {
    if (window.innerWidth <= 760) {
      setMobileOpen((value) => !value);
    } else {
      setCollapsed((value) => {
        window.localStorage.setItem("mytube.sidebar", value ? "expanded" : "collapsed");
        return !value;
      });
    }
  }

  return (
    <div className={styles.app}>
      <Navbar onMenu={toggle} />
      <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <main className={`${styles.content} ${collapsed ? styles.contentCollapsed : ""}`}>{children}</main>
    </div>
  );
}
