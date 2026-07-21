// A small SVG illustration of a candle jar, colored by wax color.
// Keeps the app self-contained with no external image dependencies.
export default function CandleJar({ color = '#C97D5D', tag, size = 120 }) {
  return (
    <div style={{ position: 'relative', width: size, height: size * 1.25 }}>
      {tag && (
        <span
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            background: tag === 'Sale' ? '#8A9A7B' : '#3B2A22',
            color: '#F1E4D3',
            fontSize: 10,
            fontWeight: 700,
            padding: '2px 6px',
            borderRadius: 3,
            zIndex: 2,
            letterSpacing: '0.03em',
          }}
        >
          {tag.toUpperCase()}
        </span>
      )}
      <svg viewBox="0 0 120 150" width={size} height={size * 1.25}>
        {/* lid */}
        <rect x="30" y="8" width="60" height="14" rx="3" fill="#3B2A22" />
        <rect x="34" y="20" width="52" height="8" rx="2" fill="#7d6a5d" />
        {/* jar body */}
        <rect x="22" y="28" width="76" height="104" rx="8" fill="white" stroke="#e4d9cb" strokeWidth="2" />
        {/* wax fill */}
        <rect x="26" y="32" width="68" height="96" rx="6" fill={color} opacity="0.85" />
        {/* label */}
        <rect x="34" y="62" width="52" height="36" rx="3" fill="#F1E4D3" stroke="#3B2A22" strokeWidth="1.2" />
        <line x1="40" y1="74" x2="80" y2="74" stroke="#3B2A22" strokeWidth="1.2" />
        <line x1="40" y1="82" x2="72" y2="82" stroke="#3B2A22" strokeWidth="1" />
        {/* wick */}
        <line x1="60" y1="32" x2="60" y2="22" stroke="#3B2A22" strokeWidth="2" />
      </svg>
    </div>
  );
}