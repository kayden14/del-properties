import type { LandDocumentType, Listing, ListingCategory, PaymentPeriod } from '@/types/database';

export const CAMPUS_OPTIONS = [
  'OAU (Ile-Ife)',
  'UNIOSUN (Osogbo)',
  'Federal Poly (Ede)',
  'Bowen University (Iwo)',
  'Adeleke University (Ede)',
  'Osun State Poly (Iree)',
];

export const LAND_DOCUMENT_OPTIONS: LandDocumentType[] = [
  'C of O',
  "Governor's Consent",
  'Deed of Assignment',
  'Survey Plan',
  'Family Receipt',
  'None',
];

export function formatNaira(amount: number | string | null | undefined): string {
  const num = Number(amount || 0);
  if (Number.isNaN(num)) return '₦0';
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(num);
}

export function getCategoryLabel(category: ListingCategory): string {
  switch (category) {
    case 'land':
      return 'Land';
    case 'house':
      return 'House';
    case 'room':
      return 'Room';
    case 'other':
      return 'Other';
    default:
      return category;
  }
}

export function getPaymentPeriodLabel(period: PaymentPeriod | null): string {
  switch (period) {
    case 'monthly':
      return 'per month';
    case 'quarterly':
      return 'per quarter';
    case 'yearly':
      return 'per year';
    case '2_years':
      return 'for 2 years';
    default:
      return 'per year';
  }
}

export function getTotalMoveInCost(listing: Pick<Listing, 'purpose' | 'price' | 'agency_fee' | 'agreement_fee' | 'caution_fee'>): number {
  if (listing.purpose !== 'rent') return Number(listing.price || 0);
  return (
    Number(listing.price || 0) +
    Number(listing.agency_fee || 0) +
    Number(listing.agreement_fee || 0) +
    Number(listing.caution_fee || 0)
  );
}

export function formatWhatsAppUrl(whatsapp: string, message: string): string {
  const digits = (whatsapp || '').replace(/\D/g, '');
  const normalized = digits.startsWith('0') ? `234${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function daysUntilExpiry(expiresAt: string): number {
  const diff = new Date(expiresAt).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function isExpiringSoon(expiresAt: string): boolean {
  const days = daysUntilExpiry(expiresAt);
  return days <= 5 && days >= 0;
}
