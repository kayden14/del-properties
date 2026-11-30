import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount, currency = 'NGN') {
  if (currency === 'NGN') {
    return '₦' + new Intl.NumberFormat('en-NG').format(amount);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatRelativeTime(date) {
  const now = new Date();
  const diff = now - new Date(date);
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);

  if (seconds < 60) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  if (weeks < 4) return `${weeks}w ago`;
  if (months < 12) return `${months}mo ago`;
  return formatDate(date);
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 100);
}

export function generateReference(prefix = 'DEL') {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

export function truncateText(text, maxLength = 150) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength).trimEnd() + '...';
}

export function getCategoryLabel(category) {
  const labels = {
    LAND: 'Land',
    RESIDENTIAL: 'House / Flat',
    STUDENT_APARTMENT: 'Room / Self-Contain',
    COMMERCIAL: 'Commercial Space',
    HOUSE: 'House',
    ROOM: 'Room',
    OTHER: 'Other Property',
  };
  return labels[category] || category;
}

export function getTransactionLabel(type) {
  const labels = {
    SALE: 'For Sale',
    RENT: 'For Rent',
    LEASE: 'For Lease',
  };
  return labels[type] || type;
}

export function getStatusColor(status) {
  const colors = {
    ACTIVE: 'bg-green-100 text-green-800',
    FEATURED: 'bg-amber-100 text-amber-800',
    PENDING: 'bg-yellow-100 text-yellow-800',
    ARCHIVED: 'bg-gray-100 text-gray-800',
    SOLD: 'bg-blue-100 text-blue-800',
    RENTED: 'bg-purple-100 text-purple-800',
    VERIFIED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
    IN_REVIEW: 'bg-blue-100 text-blue-800',
    OPEN: 'bg-green-100 text-green-800',
    MATCHED: 'bg-blue-100 text-blue-800',
    CLOSED: 'bg-gray-100 text-gray-800',
    INITIATED: 'bg-yellow-100 text-yellow-800',
    FUNDED: 'bg-blue-100 text-blue-800',
    IN_PROGRESS: 'bg-indigo-100 text-indigo-800',
    RELEASED: 'bg-green-100 text-green-800',
    DISPUTED: 'bg-red-100 text-red-800',
    REFUNDED: 'bg-orange-100 text-orange-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

export const CONSTRUCTION_RATES = {
  BUNGALOW: { min: 35000, max: 65000, unit: 'per sqm' },
  DUPLEX: { min: 55000, max: 95000, unit: 'per sqm' },
  STUDENT_HOSTEL: { min: 30000, max: 50000, unit: 'per sqm' },
  PERIMETER_FENCING: { min: 15000, max: 30000, unit: 'per linear meter' },
  COMMERCIAL: { min: 45000, max: 80000, unit: 'per sqm' },
};

export function estimateConstructionCost(projectType, area) {
  const rates = CONSTRUCTION_RATES[projectType];
  if (!rates) return null;
  return {
    low: Math.round(rates.min * area),
    high: Math.round(rates.max * area),
    unit: rates.unit,
    breakdown: {
      foundation: Math.round(rates.min * area * 0.2),
      structure: Math.round(rates.min * area * 0.35),
      roofing: Math.round(rates.min * area * 0.15),
      finishing: Math.round(rates.min * area * 0.2),
      mep: Math.round(rates.min * area * 0.1), // Mechanical, Electrical, Plumbing
    },
  };
}

