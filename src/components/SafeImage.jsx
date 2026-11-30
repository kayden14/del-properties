'use client';

export default function SafeImage({ src, alt, className, fallbackSrc }) {
  const defaultFallback = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80';

  return (
    <img
      src={src}
      alt={alt || 'DELproperties'}
      className={className}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.src = fallbackSrc || defaultFallback;
      }}
    />
  );
}

