import { Link, useNavigate } from 'react-router-dom';
import Cover from '../components/Cover';
import { PlusIcon } from '../components/Icons';
import { useLibrary } from '../context/LibraryContext';
import { songsById } from '../data/songs';
import { hueFromString } from '../utils/helpers';

// Mobile-only page (desktop shows the library in the sidebar).
export default function Library() {
  const { playlists, liked, createPlaylist } = useLibrary();
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="library-page-head">
        <h1 className="page-title">Your Library</h1>
        <button className="icon-btn" title="Create playlist" onClick={() => navigate(`/playlist/${createPlaylist()}`)}>
          <PlusIcon size={24} />
        </button>
      </div>
      <ul className="library-list big">
        <li>
          <Link to="/liked" className="library-item">
            <Cover variant="liked" size={64} />
            <div className="meta">
              <span className="name">Liked Songs</span>
              <span className="sub">Playlist • {liked.length} songs</span>
            </div>
          </Link>
        </li>
        {playlists.map((pl) => (
          <li key={pl.id}>
            <Link to={`/playlist/${pl.id}`} className="library-item">
              <Cover
                size={64}
                hue={songsById[pl.songIds[0]]?.hue ?? hueFromString(pl.id)}
                label={pl.name}
                variant={pl.songIds.length ? undefined : 'empty'}
              />
              <div className="meta">
                <span className="name">{pl.name}</span>
                <span className="sub">Playlist • {pl.songIds.length} songs</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
