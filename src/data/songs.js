// Song catalogue.
// Audio comes from SoundHelix's free example MP3s (streamed, not bundled).
// To use your own music, drop .mp3 files into /public/songs and set
// src: '/songs/your-file.mp3' on a song.

const SOUNDHELIX = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-';

const raw = [
  { title: 'Midnight Drive', artist: 'Neon Coast', album: 'Night Lines', genre: 'Electronic', hue: 265 },
  { title: 'Golden Hour', artist: 'Sunny Avenue', album: 'Daydreams', genre: 'Pop', hue: 35 },
  { title: 'Ocean Breath', artist: 'Lumen', album: 'Still Waters', genre: 'Chill', hue: 195 },
  { title: 'Static Hearts', artist: 'The Wires', album: 'Overdrive', genre: 'Rock', hue: 0 },
  { title: 'Blue Smoke', artist: 'Miles Carter Trio', album: 'After Hours', genre: 'Jazz', hue: 220 },
  { title: 'City Lights', artist: 'Neon Coast', album: 'Night Lines', genre: 'Electronic', hue: 290 },
  { title: 'Paper Planes', artist: 'Sunny Avenue', album: 'Daydreams', genre: 'Pop', hue: 330 },
  { title: 'Forest Rain', artist: 'Lumen', album: 'Still Waters', genre: 'Chill', hue: 140 },
  { title: 'Concrete Kings', artist: 'MC Verse', album: 'Street Poetry', genre: 'Hip-Hop', hue: 45 },
  { title: 'Electric Avenue 9', artist: 'The Wires', album: 'Overdrive', genre: 'Rock', hue: 15 },
  { title: 'Late Night Talks', artist: 'Miles Carter Trio', album: 'After Hours', genre: 'Jazz', hue: 250 },
  { title: 'Rhythm of the Block', artist: 'MC Verse', album: 'Street Poetry', genre: 'Hip-Hop', hue: 60 },
  { title: 'Pulse', artist: 'Kairo', album: 'Frequencies', genre: 'Electronic', hue: 175 },
  { title: 'Weightless', artist: 'Kairo', album: 'Frequencies', genre: 'Chill', hue: 205 },
  { title: 'Summer Again', artist: 'Ivy Rose', album: 'Postcards', genre: 'Pop', hue: 350 },
  { title: 'Wildfire', artist: 'Ivy Rose', album: 'Postcards', genre: 'Rock', hue: 20 },
];

export const songs = raw.map((s, i) => ({
  ...s,
  id: `s${i + 1}`,
  src: s.src || `${SOUNDHELIX}${i + 1}.mp3`, // your own file wins if given
}));

export const songsById = Object.fromEntries(songs.map((s) => [s.id, s]));

export const genres = [
  { name: 'Electronic', hue: 265 },
  { name: 'Pop', hue: 330 },
  { name: 'Chill', hue: 190 },
  { name: 'Rock', hue: 5 },
  { name: 'Jazz', hue: 225 },
  { name: 'Hip-Hop', hue: 45 },
];

// Albums are derived from the song list so they always stay in sync.
export const albums = Object.values(
  songs.reduce((acc, s) => {
    if (!acc[s.album]) acc[s.album] = { name: s.album, artist: s.artist, hue: s.hue, songIds: [] };
    acc[s.album].songIds.push(s.id);
    return acc;
  }, {})
);
