import { useState } from 'react';

// Shows the photo; if it is missing, shows initials instead.
export default function Avatar({ src, name, className = '' }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-navy to-navy-dark font-display text-5xl font-bold text-gold ${className}`}
        aria-label={name}
      >
        {initials}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  );
}
