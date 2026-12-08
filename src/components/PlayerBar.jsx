import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import { formatTime } from '../utils/helpers';
import Cover from './Cover';
import {
  HeartIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PrevIcon,
  RepeatIcon,
  ShuffleIcon,
  VolumeIcon,
} from './Icons';

// A range input whose filled part is painted via a CSS variable.
function Slider({ value, max, onChange, label, className = '' }) {
  const pct = max ? (value / max) * 100 : 0;
  return (
    <input
      type="range"
      className={`slider ${className}`}
      min={0}
      max={max || 0}
      step="any"
      value={value}
      aria-label={label}
      style={{ '--fill': `${pct}%` }}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}

export default function PlayerBar() {
  const p = usePlayer();
  const { isLiked, toggleLike } = useLibrary();
  const song = p.currentSong;
  const volumeLevel = p.muted ? 0 : p.volume;

  return (
    <footer className={`player ${song ? '' : 'idle'}`}>
      {/* Left – now playing */}
      <div className="player-left">
        {song ? (
          <>
            <Cover hue={song.hue} label={song.title} size={56} />
            <div className="now-playing">
              <span className="title">{song.title}</span>
              <span className="artist">{song.artist}</span>
            </div>
            <button
              className={`icon-btn like ${isLiked(song.id) ? 'on' : ''}`}
              title={isLiked(song.id) ? 'Remove from Liked Songs' : 'Save to Liked Songs'}
              onClick={() => toggleLike(song.id)}
            >
              <HeartIcon filled={isLiked(song.id)} size={18} />
            </button>
          </>
        ) : (
          <span className="hint">Pick a song to start listening</span>
        )}
      </div>

      {/* Centre – transport controls + progress */}
      <div className="player-center">
        <div className="controls">
          <button
            className={`icon-btn toggle ${p.shuffle ? 'on' : ''}`}
            title="Shuffle"
            onClick={p.toggleShuffle}
          >
            <ShuffleIcon size={18} />
          </button>
          <button className="icon-btn" title="Previous (Shift+←)" onClick={p.prev} disabled={!song}>
            <PrevIcon size={18} />
          </button>
          <button
            className={`play-btn ${p.isLoading && p.isPlaying ? 'loading' : ''}`}
            title="Play / Pause (Space)"
            onClick={p.togglePlay}
            disabled={!song}
          >
            {p.isPlaying ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
          </button>
          <button className="icon-btn" title="Next (Shift+→)" onClick={p.next} disabled={!song}>
            <NextIcon size={18} />
          </button>
          <button
            className={`icon-btn toggle ${p.repeat !== 'off' ? 'on' : ''}`}
            title={`Repeat: ${p.repeat}`}
            onClick={p.cycleRepeat}
          >
            <RepeatIcon size={18} />
            {p.repeat === 'one' && <span className="repeat-one">1</span>}
          </button>
        </div>
        <div className="progress">
          <span className="time">{formatTime(p.currentTime)}</span>
          <Slider value={p.currentTime} max={p.duration} onChange={p.seek} label="Seek" />
          <span className="time">{formatTime(p.duration)}</span>
        </div>
      </div>

      {/* Right – volume */}
      <div className="player-right">
        <button className="icon-btn" title={p.muted ? 'Unmute' : 'Mute'} onClick={p.toggleMute}>
          <VolumeIcon level={volumeLevel} size={18} />
        </button>
        <Slider value={volumeLevel} max={1} onChange={p.changeVolume} label="Volume" className="volume" />
      </div>

      {/* Thin progress line shown only on mobile */}
      <div
        className="mobile-progress"
        style={{ width: `${p.duration ? (p.currentTime / p.duration) * 100 : 0}%` }}
      />
    </footer>
  );
}
