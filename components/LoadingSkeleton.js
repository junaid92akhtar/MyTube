import styles from "./LoadingSkeleton.module.css";

export default function LoadingSkeleton({ count = 12 }) {
  return (
    <div className={styles.grid} aria-label="Loading videos">
      {Array.from({ length: count }, (_, index) => (
        <div className={styles.card} key={index}>
          <div className={styles.thumbnail} />
          <div className={styles.line} />
          <div className={`${styles.line} ${styles.short}`} />
        </div>
      ))}
    </div>
  );
}
