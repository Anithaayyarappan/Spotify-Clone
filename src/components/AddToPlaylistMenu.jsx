import { useEffect, useRef, useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { DotsIcon, HeartIcon, PlusIcon, TrashIcon } from './Icons';

/**
 * "…" button that opens a small menu:
 * like/unlike, add to any playlist, create a new playlist, and (optionally) remove.
 */
export default function AddToPlaylistMenu({ song, onRemove, removeLabel }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { playlists, addToPlaylist, createPlaylist, isLiked, toggleLike } = useLibrary();

  // Close when clicking anywhere outside the menu or pressing Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onEsc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  const act = (fn) => (e) => {
    e.stopPropagation();
    fn();
    setOpen(false);
  };

  return (
    <div className="menu-wrap" ref={ref} onClick={(e) => e.stopPropagation()}>
      <button className="icon-btn row-action" title="More options" onClick={() => setOpen((o) => !o)}>
        <DotsIcon size={18} />
      </button>
      {open && (
        <div className="menu" role="menu">
          <button onClick={act(() => toggleLike(song.id))}>
            <HeartIcon filled={isLiked(song.id)} size={16} />
            {isLiked(song.id) ? 'Remove from Liked Songs' : 'Save to Liked Songs'}
          </button>
          {onRemove && (
            <button onClick={act(onRemove)}>
              <TrashIcon size={16} /> {removeLabel || 'Remove from this playlist'}
            </button>
          )}
          <div className="menu-label">Add to playlist</div>
          <button
            onClick={act(() => createPlaylist(song.title, [song.id]))}
          >
            <PlusIcon size={16} /> New playlist
          </button>
          {playlists.map((pl) => (
            <button key={pl.id} onClick={act(() => addToPlaylist(pl.id, song.id))}>
              <span className="menu-dot" /> {pl.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
