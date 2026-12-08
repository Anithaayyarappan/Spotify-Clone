import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const PlayerContext = createContext(null);

/**
 * Owns the single <audio> element for the whole app and exposes
 * play / pause / next / prev / seek / volume / shuffle / repeat.
 */
export function PlayerProvider({ children }) {
  // One Audio object for the app's whole life (created lazily once).
  const audioRef = useRef(null);
  if (!audioRef.current) audioRef.current = new Audio();
  const audio = audioRef.current;

  const [queue, setQueue] = useState([]); // array of song objects
  const [index, setIndex] = useState(-1); // position in queue
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [shuffle, setShuffle] = useLocalStorage('player.shuffle', false);
  const [repeat, setRepeat] = useLocalStorage('player.repeat', 'off'); // off | all | one
  const [volume, setVolume] = useLocalStorage('player.volume', 0.7);
  const [muted, setMuted] = useState(false);
  const [recent, setRecent] = useLocalStorage('player.recent', []);

  const currentSong = queue[index] ?? null;

  // ---- Load a new source whenever the current song changes ----
  useEffect(() => {
    if (!currentSong) return;
    audio.src = currentSong.src;
    setCurrentTime(0);
    setDuration(0);
    audio.play().catch(() => setIsPlaying(false));
    setRecent((r) => [currentSong.id, ...r.filter((id) => id !== currentSong.id)].slice(0, 8));
    document.title = `${currentSong.title} • ${currentSong.artist}`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSong?.id, index]);

  // ---- Keep volume in sync ----
  useEffect(() => {
    audio.volume = volume;
    audio.muted = muted;
  }, [audio, volume, muted]);

  // ---- Next / previous ----
  const goTo = useCallback(
    (newIndex) => {
      if (newIndex === index) {
        // Same song (e.g. a one-song queue) – just restart it.
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        setIndex(newIndex);
      }
    },
    [audio, index]
  );

  const next = useCallback(
    (auto = false) => {
      if (!queue.length) return;
      if (shuffle && queue.length > 1) {
        let r;
        do r = Math.floor(Math.random() * queue.length);
        while (r === index);
        return goTo(r);
      }
      if (index < queue.length - 1) return goTo(index + 1);
      // Reached the end of the queue
      if (auto && repeat === 'off') {
        audio.pause();
        audio.currentTime = 0;
        return;
      }
      goTo(0);
    },
    [queue.length, shuffle, index, repeat, goTo, audio]
  );

  const prev = useCallback(() => {
    if (!queue.length) return;
    // Like Spotify: if more than 3s in, "previous" restarts the song.
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    goTo(index > 0 ? index - 1 : queue.length - 1);
  }, [queue.length, audio, index, goTo]);

  // Event handlers registered once need the latest values -> keep them in refs.
  const nextRef = useRef(next);
  const repeatRef = useRef(repeat);
  nextRef.current = next;
  repeatRef.current = repeat;

  // ---- Wire up <audio> events once ----
  useEffect(() => {
    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => setDuration(audio.duration);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onWaiting = () => setIsLoading(true);
    const onCanPlay = () => setIsLoading(false);
    const onEnded = () => {
      if (repeatRef.current === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else {
        nextRef.current(true);
      }
    };
    const events = {
      timeupdate: onTime,
      loadedmetadata: onMeta,
      play: onPlay,
      pause: onPause,
      waiting: onWaiting,
      loadstart: onWaiting,
      canplay: onCanPlay,
      ended: onEnded,
    };
    Object.entries(events).forEach(([e, fn]) => audio.addEventListener(e, fn));
    return () => Object.entries(events).forEach(([e, fn]) => audio.removeEventListener(e, fn));
  }, [audio]);

  // ---- Public actions ----
  /** Play `song`; `list` becomes the queue (defaults to just that song). */
  const playSong = useCallback(
    (song, list = [song]) => {
      if (currentSong?.id === song.id) {
        // Clicking the current song toggles it
        audio.paused ? audio.play() : audio.pause();
        return;
      }
      const i = list.findIndex((s) => s.id === song.id);
      setQueue(list);
      setIndex(i === -1 ? 0 : i);
    },
    [audio, currentSong?.id]
  );

  /** Play a whole list from the start (or a random track if shuffle is on). */
  const playList = useCallback(
    (list) => {
      if (!list.length) return;
      const start = shuffle ? Math.floor(Math.random() * list.length) : 0;
      setQueue(list);
      if (start === index && list[start]?.id === currentSong?.id) {
        audio.currentTime = 0;
        audio.play();
      } else setIndex(start);
    },
    [shuffle, index, currentSong?.id, audio]
  );

  const togglePlay = useCallback(() => {
    if (!currentSong) return;
    audio.paused ? audio.play().catch(() => {}) : audio.pause();
  }, [audio, currentSong]);

  const seek = useCallback(
    (time) => {
      audio.currentTime = time;
      setCurrentTime(time);
    },
    [audio]
  );

  const toggleShuffle = () => setShuffle((s) => !s);
  const cycleRepeat = () => setRepeat((r) => (r === 'off' ? 'all' : r === 'all' ? 'one' : 'off'));
  const toggleMute = () => setMuted((m) => !m);
  const changeVolume = (v) => {
    setVolume(v);
    if (v > 0 && muted) setMuted(false);
  };

  // ---- Keyboard shortcuts: Space = play/pause, Shift+→ / Shift+← = next / prev ----
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.shiftKey && e.key === 'ArrowRight') next();
      else if (e.shiftKey && e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [togglePlay, next, prev]);

  const value = {
    currentSong,
    queue,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    volume,
    muted,
    shuffle,
    repeat,
    recent,
    playSong,
    playList,
    togglePlay,
    next: () => next(false),
    prev,
    seek,
    changeVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export const usePlayer = () => useContext(PlayerContext);
