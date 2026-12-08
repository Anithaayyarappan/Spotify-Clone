import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import Cover from '../components/Cover';
import { CloseIcon, EditIcon, SearchIcon, TrashIcon } from '../components/Icons';
import ListHeader from '../components/ListHeader';
import SongTable from '../components/SongTable';
import { useLibrary } from '../context/LibraryContext';
import { songs as allSongs, songsById } from '../data/songs';
import { hueFromString } from '../utils/helpers';

// Modal for renaming a playlist / editing its description
function EditDialog({ playlist, onSave, onClose }) {
  const [name, setName] = useState(playlist.name);
  const [description, setDescription] = useState(playlist.description || '');

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({ name: name.trim(), description: description.trim() });
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <form className="modal" onSubmit={submit} onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>Edit details</h2>
          <button type="button" className="icon-btn" onClick={onClose}>
            <CloseIcon size={20} />
          </button>
        </div>
        <label>
          Name
          <input autoFocus value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Description
          <textarea
            rows={3}
            value={description}
            maxLength={200}
            placeholder="Add an optional description"
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <button className="pill-btn" type="submit" disabled={!name.trim()}>
          Save
        </button>
      </form>
    </div>
  );
}

export default function Playlist() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { playlists, updatePlaylist, deletePlaylist, removeFromPlaylist, addToPlaylist } = useLibrary();
  const [editing, setEditing] = useState(false);
  const [finder, setFinder] = useState('');

  const playlist = playlists.find((p) => p.id === id);
  const list = useMemo(
    () => (playlist ? playlist.songIds.map((sid) => songsById[sid]).filter(Boolean) : []),
    [playlist]
  );

  // "Let's find something for your playlist" – songs not yet in the playlist
  const suggestions = useMemo(() => {
    if (!playlist) return [];
    const q = finder.trim().toLowerCase();
    return allSongs
      .filter((s) => !playlist.songIds.includes(s.id))
      .filter((s) => !q || `${s.title} ${s.artist} ${s.album}`.toLowerCase().includes(q))
      .slice(0, 8);
  }, [finder, playlist]);

  if (!playlist) return <Navigate to="/" replace />;

  const handleDelete = () => {
    if (window.confirm(`Delete "${playlist.name}"? This can't be undone.`)) {
      deletePlaylist(playlist.id);
      navigate('/');
    }
  };

  return (
    <div className="page list-page">
      <ListHeader
        type="Playlist"
        title={playlist.name}
        subtitle={playlist.description}
        hue={list[0]?.hue ?? hueFromString(playlist.id)}
        variant={list.length ? undefined : 'empty'}
        songs={list}
        onTitleClick={() => setEditing(true)}
        actions={
          <>
            <button className="icon-btn" title="Edit details" onClick={() => setEditing(true)}>
              <EditIcon size={24} />
            </button>
            <button className="icon-btn" title="Delete playlist" onClick={handleDelete}>
              <TrashIcon size={24} />
            </button>
          </>
        }
      />

      <div className="page-body">
        {list.length > 0 ? (
          <SongTable songs={list} onRemove={(songId) => removeFromPlaylist(playlist.id, songId)} />
        ) : (
          <p className="sub empty-note">This playlist is empty. Add some songs below.</p>
        )}

        <section className="finder">
          <h2>Let's find something for your playlist</h2>
          <div className="search-box small">
            <SearchIcon size={18} />
            <input
              type="search"
              placeholder="Search for songs"
              value={finder}
              onChange={(e) => setFinder(e.target.value)}
            />
          </div>
          <ul className="suggestions">
            {suggestions.map((s) => (
              <li key={s.id}>
                <Cover hue={s.hue} label={s.title} size={40} />
                <span className="meta">
                  <span className="name">{s.title}</span>
                  <span className="sub">{s.artist}</span>
                </span>
                <span className="sub hide-sm">{s.album}</span>
                <button className="pill-btn outline" onClick={() => addToPlaylist(playlist.id, s.id)}>
                  Add
                </button>
              </li>
            ))}
            {!suggestions.length && <li className="sub">No more songs to add.</li>}
          </ul>
        </section>
      </div>

      {editing && (
        <EditDialog
          playlist={playlist}
          onClose={() => setEditing(false)}
          onSave={(changes) => {
            updatePlaylist(playlist.id, changes);
            setEditing(false);
          }}
        />
      )}
    </div>
  );
}
