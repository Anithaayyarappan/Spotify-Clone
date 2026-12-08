import { createContext, useCallback, useContext, useRef, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { uid } from '../utils/helpers';

const LibraryContext = createContext(null);

const DEFAULT_PLAYLISTS = [
  {
    id: 'chill',
    name: 'Chill Vibes',
    description: 'Slow down and breathe.',
    songIds: ['s3', 's8', 's14', 's11'],
  },
  {
    id: 'workout',
    name: 'Workout Mix',
    description: 'High energy tracks to keep you moving.',
    songIds: ['s4', 's9', 's10', 's13', 's16'],
  },
];

/**
 * Playlists + liked songs, persisted to localStorage.
 * Also owns a tiny toast message system for feedback ("Added to …").
 */
export function LibraryProvider({ children }) {
  const [playlists, setPlaylists] = useLocalStorage('library.playlists', DEFAULT_PLAYLISTS);
  const [liked, setLiked] = useLocalStorage('library.liked', ['s1', 's2', 's5']);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const notify = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setToast({ message, key: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  }, []);

  // ---- Playlists (CRUD) ----
  const createPlaylist = (name, songIds = []) => {
    const playlist = {
      id: uid(),
      name: name?.trim() || `My Playlist #${playlists.length + 1}`,
      description: '',
      songIds,
    };
    setPlaylists((p) => [...p, playlist]);
    notify(`Created "${playlist.name}"`);
    return playlist.id;
  };

  const updatePlaylist = (id, changes) =>
    setPlaylists((p) => p.map((pl) => (pl.id === id ? { ...pl, ...changes } : pl)));

  const deletePlaylist = (id) => {
    const pl = playlists.find((p) => p.id === id);
    setPlaylists((p) => p.filter((x) => x.id !== id));
    if (pl) notify(`Removed "${pl.name}" from Your Library`);
  };

  const addToPlaylist = (playlistId, songId) => {
    const pl = playlists.find((p) => p.id === playlistId);
    if (!pl) return;
    if (pl.songIds.includes(songId)) {
      notify(`Already in "${pl.name}"`);
      return;
    }
    updatePlaylist(playlistId, { songIds: [...pl.songIds, songId] });
    notify(`Added to "${pl.name}"`);
  };

  const removeFromPlaylist = (playlistId, songId) => {
    const pl = playlists.find((p) => p.id === playlistId);
    if (!pl) return;
    updatePlaylist(playlistId, { songIds: pl.songIds.filter((id) => id !== songId) });
    notify(`Removed from "${pl.name}"`);
  };

  // ---- Liked songs ----
  const isLiked = (songId) => liked.includes(songId);
  const toggleLike = (songId) => {
    const wasLiked = liked.includes(songId);
    setLiked((l) => (wasLiked ? l.filter((id) => id !== songId) : [songId, ...l]));
    notify(wasLiked ? 'Removed from Liked Songs' : 'Added to Liked Songs');
  };

  const value = {
    playlists,
    liked,
    toast,
    notify,
    createPlaylist,
    updatePlaylist,
    deletePlaylist,
    addToPlaylist,
    removeFromPlaylist,
    isLiked,
    toggleLike,
  };

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export const useLibrary = () => useContext(LibraryContext);
