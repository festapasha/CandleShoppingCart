import { useState } from 'react';
import CandleCard from '../components/CandleCard';
import candles from '../data/candles';
import './Shop.css';

export default function Shop() {
  const [showAll, setShowAll] = useState(false);
  const visibleCandles = showAll ? candles : candles.slice(0, 12);

  return (
    <div className="shop-page">
      <h1 className="shop-title">Shop All Candles</h1>
      <div className="shop-grid">
        {visibleCandles.map((candle) => (
          <CandleCard key={candle.id} candle={candle} />
        ))}
      </div>
      {!showAll && (
        <div className="more-candles-wrap">
          <button className="more-candles-btn" onClick={() => setShowAll(true)}>
            More Candles
          </button>
        </div>
      )}
    </div>
  );
}