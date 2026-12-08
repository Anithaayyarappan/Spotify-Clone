import { Navigate, useParams } from 'react-router-dom';
import ListHeader from '../components/ListHeader';
import SongTable from '../components/SongTable';
import { albums, songsById } from '../data/songs';

export default function Album() {
  const { name } = useParams();
  const album = albums.find((a) => a.name === name);
  if (!album) return <Navigate to="/" replace />;

  const list = album.songIds.map((id) => songsById[id]);

  return (
    <div className="page list-page">
      <ListHeader type="Album" title={album.name} subtitle={album.artist} hue={album.hue} songs={list} />
      <div className="page-body">
        <SongTable songs={list} showAlbum={false} />
      </div>
    </div>
  );
}
