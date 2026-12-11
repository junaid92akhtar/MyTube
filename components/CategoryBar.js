"use client";

import styles from "./CategoryBar.module.css";

const categories = [
  ["0", "All"], ["10", "Music"], ["20", "Gaming"], ["17", "Sports"], ["24", "Entertainment"],
  ["25", "News"], ["28", "Science & Tech"], ["26", "How-to"], ["1", "Film"], ["22", "People"],
];

export default function CategoryBar({ active, onChange }) {
  return (
    <div className={styles.bar} role="toolbar" aria-label="Video categories">
      {categories.map(([id, label]) => (
        <button type="button" key={id} className={active === id ? styles.active : ""} onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}
