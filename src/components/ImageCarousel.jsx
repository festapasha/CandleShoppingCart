import { useState } from 'react';
import CandleJar from './CandleJar';
import './ImageCarousel.css';

const slides = [
  { color: '#e07a3e', name: 'Fresh Orange' },
  { color: '#d9702b', name: 'Pumpkin Parade' },
  { color: '#f2e2c4', name: 'Vanilla Bean' },
  { color: '#8A9A7B', name: 'Cedar & Sage' },
  { color: '#b8a1c9', name: 'Lavender Fields' },
  { color: '#c1502e', name: 'Cinnamon Spice' },
];

export default function ImageCarousel() {
  const [index, setIndex] = useState(0);

  function prev() {
    setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  }
  function next() {
    setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));
  }

  const slide = slides[index];

  return (
    <div className="carousel">
      <button className="carousel-arrow" onClick={prev} aria-label="Previous image">
        &#8249;
      </button>
      <div className="carousel-frame">
        <div className="carousel-image">
          <CandleJar color={slide.color} size={180} />
          <p className="carousel-caption">{slide.name}</p>
        </div>
      </div>
      <button className="carousel-arrow" onClick={next} aria-label="Next image">
        &#8250;
      </button>
      <div className="carousel-dots">
        {slides.map((s, i) => (
          <span
            key={s.name}
            className={`dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}