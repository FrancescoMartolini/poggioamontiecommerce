// Read-only star rating. Fractions are drawn by clipping a filled row over an empty one.
export default function Stars({ rating = 0, count = 0, label }) {
  if (!count) return null;
  const r = Math.max(0, Math.min(5, rating));
  return (
    <div className="stars" role="img" aria-label={label || `${r.toFixed(1)} / 5`}>
      <span className="st" aria-hidden="true">★★★★★<span className="stf" style={{ width: `${(r / 5) * 100}%` }}>★★★★★</span></span>
      <span className="sm" aria-hidden="true">{r.toFixed(1)} ({count})</span>
    </div>
  );
}
