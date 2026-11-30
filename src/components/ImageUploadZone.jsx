'use client';

import { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, X, Check, Loader2, Sparkles } from 'lucide-react';
import { compressImage, compressToThumbnail } from '@/lib/image-compression';

export default function ImageUploadZone({ onImagesCompressed, maxFiles = 6 }) {
  const [compressing, setCompressing] = useState(false);
  const [previews, setPreviews] = useState([]);
  const [stats, setStats] = useState(null); // original size vs compressed size
  const inputRef = useRef(null);

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList).slice(0, maxFiles - previews.length);
    if (!files.length) return;

    setCompressing(true);
    let originalTotal = 0;
    let compressedTotal = 0;
    const newItems = [];

    for (const file of files) {
      originalTotal += file.size;

      // Client-side auto-compression for low bandwidth networks
      let compressedFile;
      let thumbFile;
      try {
        compressedFile = await compressImage(file);
        thumbFile = await compressToThumbnail(file);
        compressedTotal += compressedFile.size;
      } catch (err) {
        console.warn('Compression skipped, using raw file', err);
        compressedFile = file;
        thumbFile = file;
        compressedTotal += file.size;
      }

      // Convert to local object URLs for immediate preview
      const previewUrl = URL.createObjectURL(compressedFile);
      const thumbUrl = URL.createObjectURL(thumbFile);

      newItems.push({
        file: compressedFile,
        thumbnail: thumbFile,
        previewUrl,
        thumbUrl,
        name: file.name,
        originalSize: (file.size / 1024).toFixed(0),
        compressedSize: (compressedFile.size / 1024).toFixed(0),
      });
    }

    const updated = [...previews, ...newItems];
    setPreviews(updated);
    setStats({
      savedPercent: Math.round(((originalTotal - compressedTotal) / originalTotal) * 100) || 0,
      originalMB: (originalTotal / (1024 * 1024)).toFixed(1),
      compressedMB: (compressedTotal / (1024 * 1024)).toFixed(1),
    });

    setCompressing(false);
    if (onImagesCompressed) {
      onImagesCompressed(updated.map((i) => i.file));
    }
  };

  const removeImage = (index) => {
    const updated = previews.filter((_, idx) => idx !== index);
    setPreviews(updated);
    if (onImagesCompressed) {
      onImagesCompressed(updated.map((i) => i.file));
    }
  };

  return (
    <div className="space-y-3">
      {/* Upload Drop Zone */}
      <div
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-2xl p-6 text-center cursor-pointer bg-emerald-50/30 hover:bg-emerald-50/70 transition group"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div className="flex flex-col items-center justify-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition">
            {compressing ? (
              <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
            ) : (
              <UploadCloud className="w-6 h-6" />
            )}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">
              {compressing ? 'Compressing photos client-side...' : 'Click or drop property photos here'}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Optimized for Nigerian 3G/4G networks • WebP auto-compression up to {maxFiles} images
            </p>
          </div>
        </div>
      </div>

      {/* Auto-Compression Stats Pill */}
      {stats && stats.savedPercent > 0 && (
        <div className="flex items-center justify-between bg-emerald-100/70 text-emerald-900 text-xs px-3.5 py-2 rounded-xl border border-emerald-200">
          <span className="flex items-center gap-1.5 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Low-Bandwidth Compression: {stats.savedPercent}% smaller</span>
          </span>
          <span className="text-[11px] text-emerald-800">
            {stats.originalMB}MB → {stats.compressedMB}MB
          </span>
        </div>
      )}

      {/* Preview Thumbnails */}
      {previews.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {previews.map((item, idx) => (
            <div
              key={idx}
              className="relative aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-100 group shadow-sm"
            >
              <img
                src={item.previewUrl}
                alt={`Preview ${idx + 1}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(idx);
                }}
                className="absolute top-1.5 right-1.5 p-1 bg-black/60 hover:bg-black/90 text-white rounded-full transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="absolute bottom-1 left-1 bg-slate-900/80 text-white text-[9px] px-1.5 py-0.5 rounded font-mono">
                {item.compressedSize} KB
              </div>
              {idx === 0 && (
                <div className="absolute top-1 left-1 bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  Primary
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
