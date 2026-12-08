import { usePlayer } from '../context/PlayerContext';
import Cover from './Cover';
import { PauseIcon, PlayIcon } from './Icons';

/**
 * Square tile used on Home / Search (album, song or playlist).
 * - Clicking the card runs `onOpen` (navigate) or plays.
 * - The green button plays `songs` as a queue.
 */
export default function Card({ title, subtitle, hue, variant, songs, onOpen, round }) {
  const { playList, togglePlay, currentSong, isPlaying, queue } = usePlayer();

  // This card is "active" if its songs are the current queue
  const active =
    currentSong &&
    songs.length === queue.length &&
    songs.every((s, i) => s.id === queue[i]?.id);

  const handlePlay = (e) => {
    e.stopPropagation();
    if (active) togglePlay();
    else playList(songs);
  };

  return (
    <div className="card" onClick={onOpen || handlePlay} role="button" tabIndex={0}>
      <div className="card-art">
        <Cover hue={hue} label={title} variant={variant} round={round} />
        <button
          className={`card-play ${active && isPlaying ? 'visible' : ''}`}
          title={`Play ${title}`}
          onClick={handlePlay}
          disabled={!songs.length}
        >
          {active && isPlaying ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
        </button>
      </div>
      <h4>{title}</h4>
      <p>{subtitle}</p>
    </div>
  );
}
