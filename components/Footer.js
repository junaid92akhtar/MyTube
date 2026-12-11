import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <strong>MyTube</strong> is an independent video discovery interface powered by the YouTube Data API.
      <span>YouTube™ is a trademark of Google LLC.</span>
    </footer>
  );
}
