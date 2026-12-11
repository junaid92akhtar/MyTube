import Link from "next/link";
import styles from "./VideoCard.module.css";

function compactNumber(value) {
  if (!value) return null;
  const number = Number(value);
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(number);
}

function formatDuration(duration) {
  if (!duration) return null;
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return null;
  const [, hours, minutes, seconds] = match;
  const parts = hours ? [hours, minutes || "00", seconds || "00"] : [minutes || "0", seconds || "00"];
  return parts.join(":");
}

export default function VideoCard({ video, list = false }) {
  if (!video?.id) return null;
  const date = video.publishedAt ? new Date(video.publishedAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : null;
  const channelHref = `/channel?id=${encodeURIComponent(video.channelId || "")}`;
  return (
    <article className={`${styles.card} ${list ? styles.list : ""}`}>
      <Link href={`/watch?v=${encodeURIComponent(video.id)}`} className={styles.thumbnailLink} aria-label={`Watch ${video.title}`}>
        {video.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={video.thumbnail} alt="" loading="lazy" className={styles.thumbnail} />
        ) : <div className={styles.placeholder}>MyTube</div>}
        {formatDuration(video.duration) && <span className={styles.duration}>{formatDuration(video.duration)}</span>}
      </Link>
      <div className={styles.info}>
        {video.channelId && !list && (
          <Link href={channelHref} className={styles.avatar} aria-label={video.channelTitle}>{video.channelTitle?.[0] || "M"}</Link>
        )}
        <div className={styles.text}>
          <Link href={`/watch?v=${encodeURIComponent(video.id)}`}><h3 title={video.title}>{video.title}</h3></Link>
          {video.channelId ? <Link href={channelHref} className={styles.channel}>{video.channelTitle}</Link> : <span className={styles.channel}>{video.channelTitle}</span>}
          <p>{compactNumber(video.viewCount) && `${compactNumber(video.viewCount)} views`} {video.viewCount && date ? "• " : ""}{date}</p>
        </div>
      </div>
    </article>
  );
}
