import Link from 'next/link';
import { Bath, Bed, GraduationCap, MapPin, Maximize2 } from 'lucide-react';
import type { Listing } from '@/types/database';
import { formatNaira, getCategoryLabel, getPaymentPeriodLabel } from '@/lib/utils';
import PosterBadge from './PosterBadge';

interface PropertyCardProps {
  listing: Listing;
}

export default function PropertyCard({ listing }: PropertyCardProps) {
  const coverPhoto =
    listing.photos?.[0] ||
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80';
  const accountType = listing.profiles?.account_type || 'owner';
  const isVerified = listing.profiles?.is_verified || false;

  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-brand-600/40 hover:shadow-lg transition flex flex-col"
    >
      {/* Photo */}
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <img
          src={coverPhoto}
          alt={listing.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900/85 text-white backdrop-blur-sm">
            For {listing.purpose === 'rent' ? 'Rent' : 'Sale'}
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/95 text-slate-800">
            {getCategoryLabel(listing.category)}
          </span>
        </div>

        {listing.is_demo && (
          <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-900/80 text-amber-300 border border-amber-400/40">
            Demo Data
          </span>
        )}

        {listing.near_campus && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/85 text-white text-[11px] font-medium flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
            <span>Near {listing.near_campus}</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-xl font-bold text-slate-900">
              {formatNaira(listing.price)}
              {listing.purpose === 'rent' && listing.payment_period && (
                <span className="text-xs font-normal text-slate-500 ml-1">
                  {getPaymentPeriodLabel(listing.payment_period)}
                </span>
              )}
            </div>
            {listing.is_negotiable && (
              <span className="text-[11px] font-medium text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                Negotiable
              </span>
            )}
          </div>

          <h3 className="font-semibold text-slate-900 text-base leading-snug line-clamp-1 group-hover:text-brand-700 transition">
            {listing.title}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">
              {listing.landmark}, {listing.lga}, {listing.state}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <PosterBadge accountType={accountType} isVerified={isVerified} />

          <div className="flex items-center gap-3 text-xs text-slate-500">
            {listing.bedrooms != null && (
              <span className="inline-flex items-center gap-1">
                <Bed className="w-3.5 h-3.5" />
                {listing.bedrooms}
              </span>
            )}
            {listing.bathrooms != null && (
              <span className="inline-flex items-center gap-1">
                <Bath className="w-3.5 h-3.5" />
                {listing.bathrooms}
              </span>
            )}
            {listing.land_size && (
              <span className="inline-flex items-center gap-1">
                <Maximize2 className="w-3.5 h-3.5" />
                {listing.land_size}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
