import { useState } from 'react';

// Graceful fallback: if a photograph fails to load, show a warm stone panel
// instead of a broken-image icon.
export default function SmartImage({ src, alt, className = '', imgClassName = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full items-end p-4">
          <span className="label">{alt}</span>
        </div>
      )}
    </div>
  );
}
