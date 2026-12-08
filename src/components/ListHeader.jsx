import { usePlayer } from '../context/PlayerContext';
import useDurations from '../hooks/useDurations';
import { formatTotal } from '../utils/helpers';
import Cover from './Cover';
import { PauseIcon, PlayIcon, ShuffleIcon } from './Icons';

/**
 * Big gradient header + action bar shared by Playlist, Liked Songs and Album pages.
 */
export default function ListHeader({ type, title, subtitle, hue, variant, songs, actions, onTitleClick }) {
  const { playList, togglePlay, isPlaying, currentSong, queue, shuffle, toggleShuffle } = usePlayer();
  const durations = useDurations();
  const total = songs.reduce((sum, s) => sum + (durations[s.id] || 0), 0);

  const isThisQueue =
    currentSong && songs.length === queue.length && songs.every((s, i) => s.id === queue[i]?.id);

  const onPlay = () => (isThisQueue ? togglePlay() : playList(songs));
  const bg = variant === 'liked' ? '#5038a0' : `hsl(${hue} 55% 38%)`;

  return (
    <>
      <header className="list-header" style={{ '--header-bg': bg }}>
        <div className="list-cover">
          <Cover hue={hue} label={title} variant={variant} />
        </div>
        <div className="list-info">
          <span className="eyebrow">{type}</span>
          <h1 onClick={onTitleClick} className={onTitleClick ? 'editable' : ''} title={onTitleClick ? 'Rename' : undefined}>
            {title}
          </h1>
          {subtitle && <p className="desc">{subtitle}</p>}
          <p className="stats">
            {songs.length} {songs.length === 1 ? 'song' : 'songs'}
            {total > 0 && <span>, {formatTotal(total)}</span>}
          </p>
        </div>
      </header>

      <div className="action-bar" style={{ '--header-bg': bg }}>
        <button className="play-btn big" onClick={onPlay} disabled={!songs.length} title="Play">
          {isThisQueue && isPlaying ? <PauseIcon size={24} /> : <PlayIcon size={24} />}
        </button>
        <button className={`icon-btn toggle ${shuffle ? 'on' : ''}`} onClick={toggleShuffle} title="Shuffle">
          <ShuffleIcon size={28} />
        </button>
        {actions}
      </div>
    </>
  );
}
