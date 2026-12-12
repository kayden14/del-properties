'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

interface PhotoGalleryProps {
  photos: string[];
  title: string;
}

export default function PhotoGallery({ photos, title }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safePhotos =
    photos.length > 0
      ? photos
      : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80'];

  const prev = () => setActiveIndex((i) => (i === 0 ? safePhotos.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === safePhotos.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-2.5">
      {/* Main Image */}
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 group">
        <img
          src={safePhotos[activeIndex]}
          alt={`${title} photo ${activeIndex + 1}`}
          onClick={() => setLightboxOpen(true)}
          className="w-full h-full object-cover cursor-zoom-in"
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-slate-900/80 text-white text-xs font-medium inline-flex items-center gap-1.5"
        >
          <Expand className="w-3.5 h-3.5" />
          <span>
            {activeIndex + 1} / {safePhotos.length}
          </span>
        </button>

        {safePhotos.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-slate-900 shadow hover:bg-white transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-slate-900 shadow hover:bg-white transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {safePhotos.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {safePhotos.map((url, idx) => (
            <button
              key={`${url}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`aspect-video rounded-xl overflow-hidden border-2 transition ${
                idx === activeIndex ? 'border-brand-700' : 'border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              <img
                src={url}
                alt={`${title} thumbnail ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close gallery"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </button>

          {safePhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                className="absolute left-4 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={next}
                className="absolute right-4 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <img
            src={safePhotos[activeIndex]}
            alt={`${title} fullscreen ${activeIndex + 1}`}
            className="max-h-[85vh] max-w-full object-contain rounded-lg"
          />
        </div>
      )}
    </div>
  );
}
