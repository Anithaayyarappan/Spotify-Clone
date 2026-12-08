import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Card from '../components/Card';
import Cover from '../components/Cover';
import { CloseIcon, PlayIcon, SearchIcon } from '../components/Icons';
import SongTable from '../components/SongTable';
import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import { albums, genres, songs, songsById } from '../data/songs';
import { hueFromString } from '../utils/helpers';

export default function Search() {
  // The query lives in the URL (?q=...) so searches are shareable and survive refresh.
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get('q') || '';
  const [input, setInput] = useState(urlQuery);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { playlists } = useLibrary();
  const { playSong } = usePlayer();

  useEffect(() => {
    setInput(urlQuery);
  }, [urlQuery]);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Debounce: update the URL 250ms after the user stops typing
  useEffect(() => {
    const t = setTimeout(() => {
      if (input !== urlQuery) setParams(input ? { q: input } : {}, { replace: true });
    }, 250);
    return () => clearTimeout(t);
  }, [input, urlQuery, setParams]);

  const q = urlQuery.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return null;
    const match = (...fields) => fields.some((f) => f.toLowerCase().includes(q));
    return {
      songs: songs.filter((s) => match(s.title, s.artist, s.album, s.genre)),
      albums: albums.filter((a) => match(a.name, a.artist)),
      playlists: playlists.filter((p) => match(p.name)),
    };
  }, [q, playlists]);

  const toSongs = (ids) => ids.map((id) => songsById[id]).filter(Boolean);
  const top = results?.songs[0];
  const nothing = results && !results.songs.length && !results.albums.length && !results.playlists.length;

  return (
    <div className="page search">
      <div className="search-box">
        <SearchIcon size={20} />
        <input
          ref={inputRef}
          type="search"
          placeholder="What do you want to listen to?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        {input && (
          <button className="icon-btn" onClick={() => setInput('')} title="Clear">
            <CloseIcon size={18} />
          </button>
        )}
      </div>

      {!results && (
        <section className="shelf">
          <h2>Browse all</h2>
          <div className="genre-grid">
            {genres.map((g) => (
              <button
                key={g.name}
                className="genre-tile"
                style={{ background: `hsl(${g.hue} 60% 42%)` }}
                onClick={() => setInput(g.name)}
              >
                <span>{g.name}</span>
                <span className="genre-art">
                  <Cover hue={g.hue} label={g.name} />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {nothing && (
        <div className="empty">
          <h2>No results found for "{urlQuery}"</h2>
          <p>Please make sure your words are spelled correctly, or use fewer or different keywords.</p>
        </div>
      )}

      {results && results.songs.length > 0 && (
        <div className="search-top">
          <section className="top-result">
            <h2>Top result</h2>
            <div className="top-card" onClick={() => playSong(top, results.songs)}>
              <Cover hue={top.hue} label={top.title} size={92} />
              <h3>{top.title}</h3>
              <p>
                <span className="pill">Song</span> {top.artist}
              </p>
              <button className="card-play visible" title="Play">
                <PlayIcon size={22} />
              </button>
            </div>
          </section>
          <section className="top-songs">
            <h2>Songs</h2>
            <SongTable songs={results.songs.slice(0, 5)} showAlbum={false} />
          </section>
        </div>
      )}

      {results && results.songs.length > 5 && (
        <section className="shelf">
          <h2>All matching songs</h2>
          <SongTable songs={results.songs} />
        </section>
      )}

      {results?.albums.length > 0 && (
        <section className="shelf">
          <h2>Albums</h2>
          <div className="card-row">
            {results.albums.map((a) => (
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
      )}

      {results?.playlists.length > 0 && (
        <section className="shelf">
          <h2>Playlists</h2>
          <div className="card-row">
            {results.playlists.map((p) => (
              <Card
                key={p.id}
                title={p.name}
                subtitle="Your playlist"
                hue={songsById[p.songIds[0]]?.hue ?? hueFromString(p.id)}
                songs={toSongs(p.songIds)}
                onOpen={() => navigate(`/playlist/${p.id}`)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
