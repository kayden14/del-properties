'use client';

import imageCompression from 'browser-image-compression';

const defaultOptions = {
  maxSizeMB: 1,
  maxWidthOrHeight: 1920,
  useWebWorker: true,
  fileType: 'image/webp',
};

const thumbnailOptions = {
  maxSizeMB: 0.1,
  maxWidthOrHeight: 400,
  useWebWorker: true,
  fileType: 'image/webp',
};

export async function compressImage(file, options = {}) {
  try {
    const compressed = await imageCompression(file, {
      ...defaultOptions,
      ...options,
    });
    return compressed;
  } catch (error) {
    console.error('Image compression failed:', error);
    return file;
  }
}

export async function compressToThumbnail(file) {
  try {
    return await imageCompression(file, thumbnailOptions);
  } catch (error) {
    console.error('Thumbnail compression failed:', error);
    return file;
  }
}

export async function compressMultipleImages(files, onProgress) {
  const results = [];
  for (let i = 0; i < files.length; i++) {
    const compressed = await compressImage(files[i]);
    const thumbnail = await compressToThumbnail(files[i]);
    results.push({ original: compressed, thumbnail });
    if (onProgress) {
      onProgress(((i + 1) / files.length) * 100);
    }
  }
  return results;
}

