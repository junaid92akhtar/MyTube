import VideoCard from "./VideoCard";
import styles from "./VideoGrid.module.css";

export default function VideoGrid({ videos = [] }) {
  if (!videos.length) return null;
  return (
    <div className={styles.grid}>
      {videos.map((video) => <VideoCard video={video} key={video.id} />)}
    </div>
  );
}
