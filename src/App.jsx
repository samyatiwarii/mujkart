import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Cursor from './components/Cursor';
import Ticker from './components/Ticker';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Card from './components/Card';
import SellModal from './components/SellModal';
import { listings as initialListings } from './data/listings';
import './App.css';

const SECTIONS = [
  { key: 'all', label: '✦ All' },
  { key: 'girls', label: '👩 Girls' },
  { key: 'boys', label: '👦 Boys' },
  { key: 'common', label: '🌐 Common' },
];

export default function App() {
  const [section, setSection] = useState('all');
  const [search, setSearch] = useState('');
  const [listings, setListings] = useState(initialListings);
  const [sellOpen, setSellOpen] = useState(false);

  const filtered = listings.filter(l => {
    const matchSection = section === 'all' || l.section === section;
    const matchSearch = !search || l.title.toLowerCase().includes(search.toLowerCase()) || l.seller.toLowerCase().includes(search.toLowerCase());
    return matchSection && matchSearch;
  });

  const addListing = (item) => setListings(prev => [item, ...prev]);

  return (
    <>
      <Cursor />
      <Ticker />
      <Navbar search={search} setSearch={setSearch} onSell={() => setSellOpen(true)} />
      <Hero />
      <main className="main">
        <div className="section-tabs">
          {SECTIONS.map(s => (
            <button key={s.key} className={`section-tab ${section === s.key ? 'active' : ''}`} onClick={() => setSection(s.key)} data-hover>
              {s.label}
              {section === s.key && <motion.div className="tab-underline" layoutId="underline" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={section + search} className="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {filtered.length === 0 ? (
              <motion.div className="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="empty-title">Kuch nahi mila 😅</div>
                <div className="empty-sub">Try a different search or section</div>
              </motion.div>
            ) : (
              filtered.map((item, i) => <Card key={item.id} item={item} index={i} />)
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="footer">
        <div className="footer-logo">MUJKART</div>
        <div className="footer-sub">Manipal University Jaipur · Campus Marketplace</div>
        <div className="footer-sub" style={{ marginTop: 4, fontSize: 12, opacity: 0.4 }}>Built with ❤️ by MUJ students</div>
      </footer>
      <SellModal open={sellOpen} onClose={() => setSellOpen(false)} onAdd={addListing} />
    </>
  );
}
