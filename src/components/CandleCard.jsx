import { useState } from 'react';
import CandleJar from './CandleJar';
import { useCart } from '../context/CartContext';
import './CandleCard.css';

export default function CandleCard({ candle }) {
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  function decrement() {
    setQty((q) => Math.max(1, q - 1));
  }
  function increment() {
    setQty((q) => Math.min(20, q + 1));
  }
  function handleChange(e) {
    const val = parseInt(e.target.value, 10);
    if (Number.isNaN(val)) return setQty(1);
    setQty(Math.min(20, Math.max(1, val)));
  }

  function handleAddToCart() {
    addItem({
      id: candle.id,
      name: candle.name,
      price: candle.price,
      quantity: qty,
    });
    setQty(1);
  }

  return (
    <div className="candle-card">
      <div className="candle-card-image">
        <CandleJar color={candle.color} tag={candle.tag} size={100} />
      </div>
      <h3 className="candle-card-name">{candle.name}</h3>
      <p className="candle-card-desc">{candle.description}</p>
      <p className="candle-card-price">${candle.price.toFixed(2)}</p>

      <div className="candle-card-controls">
        <div className="qty-stepper">
          <button onClick={decrement} aria-label="Decrease quantity">−</button>
          <input type="number" min="1" max="20" value={qty} onChange={handleChange} />
          <button onClick={increment} aria-label="Increase quantity">+</button>
        </div>
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}