import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import useDurations from '../hooks/useDurations';
import { formatTime } from '../utils/helpers';
import AddToPlaylistMenu from './AddToPlaylistMenu';
import Cover from './Cover';
import { ClockIcon, HeartIcon, PauseIcon, PlayIcon } from './Icons';

// Animated bars shown next to the song that is playing.
const Equalizer = () => (
  <span className="eq" aria-label="Now playing">
    <i /> <i /> <i />
  </span>
);

/**
 * Track list used by playlists, liked songs, search results and albums.
 * Clicking a row plays it and makes the whole list the play queue.
 */
export default function SongTable({ songs, onRemove, removeLabel, showAlbum = true }) {
  const { currentSong, isPlaying, playSong } = usePlayer();
  const { isLiked, toggleLike } = useLibrary();
  const durations = useDurations();

  return (
    <div className={`song-table ${showAlbum ? '' : 'no-album'}`} role="table">
      <div className="song-row head" role="row">
        <span className="col-num">#</span>
        <span>Title</span>
        {showAlbum && <span className="col-album">Album</span>}
        <span />
        <span className="col-time">
          <ClockIcon size={16} />
        </span>
        <span />
      </div>

      {songs.map((song, i) => {
        const isCurrent = currentSong?.id === song.id;
        return (
          <div
            key={song.id}
            role="row"
            className={`song-row ${isCurrent ? 'current' : ''}`}
            onClick={() => playSong(song, songs)}
          >
            <span className="col-num">
              <span className="num">{isCurrent && isPlaying ? <Equalizer /> : i + 1}</span>
              <span className="hover-play">
                {isCurrent && isPlaying ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
              </span>
            </span>

            <span className="col-title">
              <Cover hue={song.hue} label={song.title} size={40} />
              <span className="meta">
                <span className="name">{song.title}</span>
                <span className="sub">{song.artist}</span>
              </span>
            </span>

            {showAlbum && <span className="col-album sub">{song.album}</span>}

            <span>
              <button
                className={`icon-btn like row-like ${isLiked(song.id) ? 'on' : ''}`}
                title="Like"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike(song.id);
                }}
              >
                <HeartIcon filled={isLiked(song.id)} size={16} />
              </button>
            </span>

            <span className="col-time sub">{durations[song.id] ? formatTime(durations[song.id]) : '--:--'}</span>

            <AddToPlaylistMenu
              song={song}
              onRemove={onRemove ? () => onRemove(song.id) : undefined}
              removeLabel={removeLabel}
            />
          </div>
        );
      })}
    </div>
  );
}
