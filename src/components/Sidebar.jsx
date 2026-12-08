import { NavLink, useNavigate } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import { songsById } from '../data/songs';
import { hueFromString } from '../utils/helpers';
import Cover from './Cover';
import { HomeIcon, LibraryIcon, LogoIcon, PlusIcon, SearchIcon } from './Icons';

export default function Sidebar() {
  const { playlists, liked, createPlaylist } = useLibrary();
  const { currentSong, isPlaying } = usePlayer();
  const navigate = useNavigate();

  const handleCreate = () => {
    const id = createPlaylist();
    navigate(`/playlist/${id}`);
  };

  // Is the currently playing song part of this list? (to show a green dot)
  const playingIn = (ids) => isPlaying && currentSong && ids.includes(currentSong.id);

  return (
    <aside className="sidebar">
      <nav className="panel sidebar-nav">
        <div className="brand">
          <LogoIcon size={30} /> <span>Melodify</span>
        </div>
        <NavLink to="/" end className="nav-link">
          <HomeIcon size={24} /> Home
        </NavLink>
        <NavLink to="/search" className="nav-link">
          <SearchIcon size={24} /> Search
        </NavLink>
      </nav>

      <section className="panel library">
        <div className="library-head">
          <span className="nav-link static">
            <LibraryIcon size={24} /> Your Library
          </span>
          <button className="icon-btn" title="Create playlist" onClick={handleCreate}>
            <PlusIcon size={18} />
          </button>
        </div>

        <ul className="library-list">
          <li>
            <NavLink to="/liked" className="library-item">
              <Cover variant="liked" size={48} />
              <div className="meta">
                <span className={`name ${playingIn(liked) ? 'active' : ''}`}>Liked Songs</span>
                <span className="sub">Playlist • {liked.length} songs</span>
              </div>
            </NavLink>
          </li>
          {playlists.map((pl) => {
            const first = songsById[pl.songIds[0]];
            return (
              <li key={pl.id}>
                <NavLink to={`/playlist/${pl.id}`} className="library-item">
                  <Cover
                    size={48}
                    hue={first ? first.hue : hueFromString(pl.id)}
                    label={pl.name}
                    variant={pl.songIds.length ? undefined : 'empty'}
                  />
                  <div className="meta">
                    <span className={`name ${playingIn(pl.songIds) ? 'active' : ''}`}>{pl.name}</span>
                    <span className="sub">Playlist • {pl.songIds.length} songs</span>
                  </div>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}
