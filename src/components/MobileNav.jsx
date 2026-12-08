import { NavLink } from 'react-router-dom';
import { HomeIcon, LibraryIcon, SearchIcon } from './Icons';

// Bottom tab bar – only visible on small screens (see CSS).
export default function MobileNav() {
  return (
    <nav className="mobile-nav">
      <NavLink to="/" end>
        <HomeIcon size={24} />
        <span>Home</span>
      </NavLink>
      <NavLink to="/search">
        <SearchIcon size={24} />
        <span>Search</span>
      </NavLink>
      <NavLink to="/library">
        <LibraryIcon size={24} />
        <span>Your Library</span>
      </NavLink>
    </nav>
  );
}
