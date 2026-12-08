import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import MobileNav from './components/MobileNav';
import PlayerBar from './components/PlayerBar';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import { songs } from './data/songs';
import { loadDurations } from './hooks/useDurations';
import Album from './pages/Album';
import Home from './pages/Home';
import Library from './pages/Library';
import Liked from './pages/Liked';
import Playlist from './pages/Playlist';
import Search from './pages/Search';

export default function App() {
  const mainRef = useRef(null);
  const { pathname } = useLocation();

  // Fetch real song lengths once
  useEffect(() => {
    loadDurations(songs);
  }, []);

  // Scroll the main panel back to top on page change.
  // (Block body on purpose: newer browsers make scrollTo() return a Promise,
  //  and an effect must only ever return a cleanup function.)
  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <Sidebar />
      <main className="panel main" ref={mainRef}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/library" element={<Library />} />
          <Route path="/liked" element={<Liked />} />
          <Route path="/playlist/:id" element={<Playlist />} />
          <Route path="/album/:name" element={<Album />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <PlayerBar />
      <MobileNav />
      <Toast />
    </div>
  );
}
