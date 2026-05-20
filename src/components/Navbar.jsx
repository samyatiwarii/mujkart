import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

export default function Navbar({ search, setSearch, onSell }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">MUJ<span>KART</span></div>
      <div className="nav-right">
        <AnimatePresence>
          {searchOpen && (
            <motion.input
              key="search"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 220, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="nav-search-input"
              placeholder="Search listings..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              autoFocus
            />
          )}
        </AnimatePresence>
        <button className="nav-icon-btn" onClick={() => setSearchOpen(v => !v)} aria-label="Search">
          {searchOpen ? '✕' : '⌕'}
        </button>
        <button className="nav-sell-btn" onClick={onSell} data-hover>
          + Sell Now
        </button>
      </div>
    </nav>
  );
}
