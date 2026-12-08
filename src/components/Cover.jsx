import { HeartIcon, MusicIcon } from './Icons';

/**
 * Generated album art: a colour gradient + initials.
 * No image files needed, and every song/playlist still looks unique.
 */
export default function Cover({ hue = 200, label = '', variant, size, round = false }) {
  const style = {
    background:
      variant === 'liked'
        ? 'linear-gradient(135deg, #450af5, #8e8ee5)'
        : `linear-gradient(135deg, hsl(${hue} 70% 58%), hsl(${(hue + 40) % 360} 65% 28%))`,
    width: size,
    height: size,
    borderRadius: round ? '50%' : undefined,
  };

  const initials = label
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className="cover" style={style}>
      {variant === 'liked' ? (
        <HeartIcon filled size="40%" />
      ) : variant === 'empty' ? (
        <MusicIcon size="40%" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
