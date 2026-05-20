import { motion } from 'framer-motion';
import './Hero.css';

const letters = ['M','U','J','K','A','R','T'];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-blobs">
        <div className="blob blob-pink" />
        <div className="blob blob-yellow" />
        <div className="blob blob-lavender" />
      </div>
      <div className="hero-title">
        {letters.map((l, i) => (
          <motion.span
            key={i}
            className="hero-letter"
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {l}
          </motion.span>
        ))}
      </div>
      <motion.p
        className="hero-sub"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        MUJ ka apna bazaar · Buy & sell on campus
      </motion.p>
      <div className="hero-pills">
        {['👩 Girls Section','👦 Boys Section','🌐 Common Space'].map((t, i) => (
          <motion.div
            key={i}
            className="hero-pill"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + i * 0.1, duration: 0.4 }}
          >
            {t}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
