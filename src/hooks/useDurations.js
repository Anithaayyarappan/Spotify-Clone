import { useEffect, useReducer } from 'react';

// Reads each song's real length by loading only its metadata (not the whole file).
// Results are cached at module level so every component shares them.
const cache = {};
const listeners = new Set();

export function loadDurations(songList) {
  songList.forEach((song) => {
    if (song.id in cache) return;
    cache[song.id] = null; // mark as "loading"
    const probe = new Audio();
    probe.preload = 'metadata';
    probe.addEventListener('loadedmetadata', () => {
      cache[song.id] = probe.duration;
      listeners.forEach((notify) => notify());
    });
    probe.src = song.src;
  });
}

export default function useDurations() {
  const [, rerender] = useReducer((x) => x + 1, 0);
  useEffect(() => {
    listeners.add(rerender);
    return () => listeners.delete(rerender);
  }, []);
  return cache;
}
