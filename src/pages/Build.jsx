import { useState, useMemo } from 'react';
import { scents, jars, wickTypes, labelTypes, stickers } from '../data/buildOptions';
import { useCart } from '../context/CartContext';
import './Build.css';

const SCENT_PRICE = 3;
const STICKER_PRICE = 2;
const MAX_SCENTS = 3;
const MAX_WICKS = 3;

export default function Build() {
  const [selectedScents, setSelectedScents] = useState([]);
  const [scentWarning, setScentWarning] = useState(false);

  const [jarId, setJarId] = useState(jars[1].id);
  const [wickId, setWickId] = useState(wickTypes[0].id);
  const [wickCount, setWickCount] = useState(1);
  const [labelId, setLabelId] = useState(labelTypes[0].id);
  const [selectedStickers, setSelectedStickers] = useState([]);

  const { addItem } = useCart();
  const [addedMessage, setAddedMessage] = useState(false);

  const jar = jars.find((j) => j.id === jarId);
  const label = labelTypes.find((l) => l.id === labelId);
  const wick = wickTypes.find((w) => w.id === wickId);

  function handleAddScent(e) {
    const value = e.target.value;
    if (!value) return;
    if (selectedScents.includes(value)) {
      e.target.value = '';
      return;
    }
    if (selectedScents.length >= MAX_SCENTS) {
      setScentWarning(true);
      e.target.value = '';
      return;
    }
    setSelectedScents((prev) => [...prev, value]);
    e.target.value = '';
  }

  function removeScent(scent) {
    setSelectedScents((prev) => prev.filter((s) => s !== scent));
  }

  function toggleSticker(id) {
    setSelectedStickers((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  const scentTotal = selectedScents.length * SCENT_PRICE;
  const stickerTotal = selectedStickers.length * STICKER_PRICE;
  const labelTotal = label ? label.price : 0;
  const jarTotal = jar ? jar.price : 0;

  const total = useMemo(
    () => jarTotal + scentTotal + labelTotal + stickerTotal,
    [jarTotal, scentTotal, labelTotal, stickerTotal]
  );

  function handleAddToCart() {
    const name = `Custom Candle (${selectedScents.join(', ') || 'No scent'})`;
    addItem({
      id: `custom-${Date.now()}`,
      name,
      price: total,
      quantity: 1,
      details: {
        jar: jar?.name,
        wick: `${wick?.name} x${wickCount}`,
        label: label?.name,
        stickers: selectedStickers.map((id) => stickers.find((s) => s.id === id)?.name),
      },
    });
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2500);
  }

  return (
    <div className="build-page">
      <h1 className="build-title">Customize your own Candle!</h1>

      <div className="build-layout">
        <div className="build-options">
          <div className="build-field">
            <label>Pick your scents (up to 3)</label>
            <select onChange={handleAddScent} defaultValue="">
              <option value="" disabled>
                Choose a scent&hellip;
              </option>
              {scents.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <div className="chip-row">
              {selectedScents.map((s) => (
                <span key={s} className="chip">
                  {s} <button onClick={() => removeScent(s)}>&times;</button>
                </span>
              ))}
            </div>
          </div>

          <div className="build-field">
            <label>Pick your Jar</label>
            <select value={jarId} onChange={(e) => setJarId(e.target.value)}>
              {jars.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.name} &mdash; ${j.price.toFixed(2)}
                </option>
              ))}
            </select>
          </div>

          <div className="build-field">
            <label>Pick your Wick</label>
            <div className="wick-row">
              <select value={wickId} onChange={(e) => setWickId(e.target.value)}>
                {wickTypes.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
              <select
                value={wickCount}
                onChange={(e) => setWickCount(Number(e.target.value))}
              >
                {Array.from({ length: MAX_WICKS }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    x{n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="build-field">
            <label>Pick your label</label>
            <select value={labelId} onChange={(e) => setLabelId(e.target.value)}>
              {labelTypes.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} &mdash; ${l.price.toFixed(2)}
                </option>
              ))}
            </select>
          </div>

          <div className="build-field">
            <label>Pick your stickers</label>
            <div className="sticker-grid">
              {stickers.map((s) => (
                <button
                  key={s.id}
                  className={`sticker-btn ${selectedStickers.includes(s.id) ? 'selected' : ''}`}
                  onClick={() => toggleSticker(s.id)}
                  type="button"
                >
                  <span className="sticker-emoji">{s.emoji}</span>
                  <span className="sticker-name">{s.name}</span>
                  <span className="sticker-price">${s.price}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="build-summary">
          <div className="price-row">
            <span>Base Jar</span>
            <span>${jarTotal.toFixed(2)}</span>
          </div>
          <div className="price-row">
            <span>Scents ({selectedScents.length})</span>
            <span>${scentTotal.toFixed(2)}</span>
          </div>
          <div className="price-row">
            <span>Label</span>
            <span>${labelTotal.toFixed(2)}</span>
          </div>
          <div className="price-row">
            <span>Stickers ({selectedStickers.length})</span>
            <span>${stickerTotal.toFixed(2)}</span>
          </div>
          <div className="price-row total-row">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="add-to-cart-btn build-add-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
          {addedMessage && <p className="added-msg">Added to cart!</p>}
        </div>
      </div>

      {scentWarning && (
        <div className="modal-overlay" onClick={() => setScentWarning(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <p>You can only choose up to {MAX_SCENTS} scents.</p>
            <button onClick={() => setScentWarning(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}