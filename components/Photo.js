// Real photo when the product has one, otherwise the olive gradient placeholder.
export default function Photo({ src, alt = '', className = '' }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`photo ${className}`} />;
  return <div className={`ph ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined} />;
}
