import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './SellModal.css';

export default function SellModal({ open, onClose, onAdd }) {
  const [form, setForm] = useState({ title: '', price: '', phone: '', section: 'common', condition: 'New', imageUrl: '' });
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.title || !form.price || !form.phone) return;
    const accents = ['#F4C6C6','#F5E6A3','#D4C6F0','#B8E8D4'];
    onAdd({
      id: Date.now(),
      ...form,
      price: Number(form.price),
      image: form.imageUrl || `https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80`,
      accent: accents[Math.floor(Math.random() * accents.length)],
      seller: 'You',
      posted: 'Just now',
      phone: form.phone.replace(/\D/g,'').startsWith('91') ? form.phone.replace(/\D/g,'') : '91' + form.phone.replace(/\D/g,''),
    });
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); onClose(); setForm({ title:'',price:'',phone:'',section:'common',condition:'New',imageUrl:'' }); }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="modal"
            initial={{ y: 80, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22,1,0.36,1] }}
            onClick={e => e.stopPropagation()}
          >
            {submitted ? (
              <div className="modal-success">
                <div className="modal-success-icon">✓</div>
                <div>Listing added!</div>
              </div>
            ) : (
              <>
                <div className="modal-header">
                  <div className="modal-title">Sell something</div>
                  <button className="modal-close" onClick={onClose}>✕</button>
                </div>
                <div className="modal-body">
                  <label>Item name *</label>
                  <input placeholder="What are you selling?" value={form.title} onChange={e => set('title', e.target.value)} />

                  <label>Price (₹) *</label>
                  <input type="number" placeholder="500" value={form.price} onChange={e => set('price', e.target.value)} />

                  <label>Your WhatsApp number *</label>
                  <input placeholder="98xxxxxxxx" value={form.phone} onChange={e => set('phone', e.target.value)} />

                  <label>Image URL (optional)</label>
                  <input placeholder="https://..." value={form.imageUrl} onChange={e => set('imageUrl', e.target.value)} />

                  <label>Section</label>
                  <div className="modal-tabs">
                    {['girls','boys','common'].map(s => (
                      <button key={s} className={`modal-tab ${form.section === s ? 'active' : ''}`} onClick={() => set('section', s)}>
                        {s === 'girls' ? '👩 Girls' : s === 'boys' ? '👦 Boys' : '🌐 Common'}
                      </button>
                    ))}
                  </div>

                  <label>Condition</label>
                  <div className="modal-tabs">
                    {['New','Like New','Good','Service'].map(c => (
                      <button key={c} className={`modal-tab ${form.condition === c ? 'active' : ''}`} onClick={() => set('condition', c)}>{c}</button>
                    ))}
                  </div>

                  <button className="modal-submit" onClick={handleSubmit}>Post Listing →</button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
