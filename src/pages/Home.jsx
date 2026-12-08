import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Cover from '../components/Cover';
import { PauseIcon, PlayIcon } from '../components/Icons';
import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import { albums, songs, songsById } from '../data/songs';
import { greeting, hueFromString } from '../utils/helpers';

// Wide "quick pick" tile at the top of Home
function QuickPick({ title, hue, variant, list, to }) {
  const navigate = useNavigate();
  const { playList, togglePlay, currentSong, isPlaying, queue } = usePlayer();
  const active = currentSong && list.length === queue.length && list.every((s, i) => s.id === queue[i]?.id);

  return (
    <div className="quick-pick" onClick={() => navigate(to)}>
      <Cover hue={hue} label={title} variant={variant} size={64} />
      <span>{title}</span>
      <button
        className={`card-play small ${active && isPlaying ? 'visible' : ''}`}
        disabled={!list.length}
        onClick={(e) => {
          e.stopPropagation();
          active ? togglePlay() : playList(list);
        }}
      >
        {active && isPlaying ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
      </button>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { playlists, liked } = useLibrary();
  const { recent } = usePlayer();
  const toSongs = (ids) => ids.map((id) => songsById[id]).filter(Boolean);

  const recentSongs = toSongs(recent);
  const artists = [...new Set(songs.map((s) => s.artist))];

  return (
    <div className="page home">
      <h1 className="page-title">{greeting()}</h1>

      <div className="quick-grid">
        <QuickPick title="Liked Songs" variant="liked" list={toSongs(liked)} to="/liked" />
        {playlists.slice(0, 5).map((pl) => (
          <QuickPick
            key={pl.id}
            title={pl.name}
            hue={songsById[pl.songIds[0]]?.hue ?? hueFromString(pl.id)}
            variant={pl.songIds.length ? undefined : 'empty'}
            list={toSongs(pl.songIds)}
            to={`/playlist/${pl.id}`}
          />
        ))}
      </div>

      {recentSongs.length > 0 && (
        <section className="shelf">
          <h2>Recently played</h2>
          <div className="card-row">
            {recentSongs.map((s) => (
              <Card key={s.id} title={s.title} subtitle={s.artist} hue={s.hue} songs={[s]} />
            ))}
          </div>
        </section>
      )}

      <section className="shelf">
        <h2>Popular albums</h2>
        <div className="card-row">
          {albums.map((a) => (
            <Card
              key={a.name}
              title={a.name}
              subtitle={a.artist}
              hue={a.hue}
              songs={toSongs(a.songIds)}
              onOpen={() => navigate(`/album/${encodeURIComponent(a.name)}`)}
            />
          ))}
        </div>
      </section>

      <section className="shelf">
        <h2>Popular artists</h2>
        <div className="card-row">
          {artists.map((name) => {
            const list = songs.filter((s) => s.artist === name);
            return (
              <Card
                key={name}
                title={name}
                subtitle="Artist"
                hue={list[0].hue}
                songs={list}
                round
                onOpen={() => navigate(`/search?q=${encodeURIComponent(name)}`)}
              />
            );
          })}
        </div>
      </section>

      <section className="shelf">
        <h2>Trending songs</h2>
        <div className="card-row">
          {songs.slice(0, 10).map((s) => (
            <Card key={s.id} title={s.title} subtitle={s.artist} hue={s.hue} songs={[s]} />
          ))}
        </div>
      </section>
    </div>
  );
}
