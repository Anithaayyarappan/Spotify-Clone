# Melodify – Spotify Clone (React)

A responsive, Spotify-style music player built with **React 18**, **React Router**, **Vite** and plain **CSS**.

## Features
- 🎵 **Audio playback**: play/pause, next/previous, seek bar, volume and mute, shuffle, and repeat (off / all / one)
- 📋 **Playlist management**: create, rename, add a description, delete, add songs, and remove songs
- ❤️ **Liked Songs**: save songs with the heart button
- 🔍 **Search**: songs, artists, albums, genres and playlists. Typing is debounced and the query is kept in the URL (`/search?q=rock`)
- 💾 **Persistence**: playlists, liked songs, volume, shuffle/repeat and recently played are saved in `localStorage`
- ⌨️ **Keyboard shortcuts**: `Space` play/pause, `Shift+→` next, `Shift+←` previous
- 📱 **Responsive**: sidebar layout on desktop, narrower sidebar on tablet, and a bottom tab bar with a compact player on mobile

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Project structure
```
src/
  main.jsx                 # Entry: Router + context providers
  App.jsx                  # Layout grid + routes
  index.css                # All styles (CSS Grid, Flexbox, media queries)
  data/songs.js            # Song catalogue; albums are derived from it
  context/
    PlayerContext.jsx      # The single <audio> element + all playback logic
    LibraryContext.jsx     # Playlists, liked songs, toast messages
  hooks/
    useLocalStorage.js     # useState that persists to localStorage
    useDurations.js        # Loads each song's real length (metadata only)
  components/              # Sidebar, PlayerBar, SongTable, Card, Cover, menus…
  pages/                   # Home, Search, Playlist, Liked, Album, Library
```

## Using your own music
Put `.mp3` files in `public/songs/` and change the `src` of a song in `src/data/songs.js`:
```js
{ title: 'My Song', artist: 'Me', album: 'Demo', genre: 'Pop', hue: 120, src: '/songs/my-song.mp3' }
```
By default the app streams free sample tracks from soundhelix.com, so it needs an internet connection.
