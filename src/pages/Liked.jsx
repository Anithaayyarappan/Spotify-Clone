import { Link } from 'react-router-dom';
import ListHeader from '../components/ListHeader';
import SongTable from '../components/SongTable';
import { useLibrary } from '../context/LibraryContext';
import { songsById } from '../data/songs';

export default function Liked() {
  const { liked, toggleLike } = useLibrary();
  const list = liked.map((id) => songsById[id]).filter(Boolean);

  return (
    <div className="page list-page">
      <ListHeader type="Playlist" title="Liked Songs" variant="liked" songs={list} />
      <div className="page-body">
        {list.length ? (
          <SongTable songs={list} onRemove={toggleLike} removeLabel="Remove from Liked Songs" />
        ) : (
          <div className="empty">
            <h2>Songs you like will appear here</h2>
            <p>Save songs by tapping the heart icon.</p>
            <Link to="/search" className="pill-btn">
              Find songs
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
