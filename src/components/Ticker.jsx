import './Ticker.css';

export default function Ticker() {
  const text = '✦ MUJKart is live · Buy · Sell · Trade on campus · Jaipur ka apna bazaar · ';
  const repeated = text.repeat(6);
  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        <span>{repeated}</span>
        <span aria-hidden="true">{repeated}</span>
      </div>
    </div>
  );
}
