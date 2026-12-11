export const STORAGE_KEYS = {
  history: "mytube.watchHistory",
  watchLater: "mytube.watchLater",
  liked: "mytube.liked",
  searches: "mytube.searchHistory",
  playlists: "mytube.playlists",
  theme: "mytube.theme",
};

export function readStorage(key, fallback = []) {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function toggleInList(key, id) {
  const list = readStorage(key, []);
  const exists = list.includes(id);
  writeStorage(key, exists ? list.filter((item) => item !== id) : [id, ...list]);
  return !exists;
}
