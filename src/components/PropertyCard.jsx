'use client';

import Link from 'next/link';
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  GraduationCap,
  MessageCircle,
  Briefcase,
  UserCheck,
} from 'lucide-react';
import { formatPrice, getCategoryLabel, getTransactionLabel } from '@/lib/utils';
import VerificationBadge from './VerificationBadge';

export default function PropertyCard({ property }) {
  if (!property) return null;

  const image = property.images?.[0]?.url || '/images/sample/placeholder.jpg';
  const districtName = property.district?.name || 'Central';
  const cityName = property.district?.city?.name || 'Ile-Ife';
  const stateName = property.district?.city?.state?.name || 'Osun';
  const lgaName = property.lga || districtName;
  const isAgent = property.posterType === 'AGENT';

  const whatsappText = encodeURIComponent(
    `Hello, I am interested in "${property.title}" in ${lgaName}, ${cityName} on DELproperties (Ref: #${property.slug}).`
  );
  const whatsappUrl = `https://wa.me/2348000000000?text=${whatsappText}`;

  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-slate-300 hover:shadow-lg transition flex flex-col">
      {/* Media Image */}
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <img
          src={image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500 ease-out"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80';
          }}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-900/80 text-white backdrop-blur-sm">
            {getTransactionLabel(property.transactionType)}
          </span>
          <span className="text-xs font-medium px-2 py-1 rounded bg-white/90 text-slate-800 backdrop-blur-sm">
            {getCategoryLabel(property.category)}
          </span>
        </div>

        {/* Poster Badge */}
        <div className="absolute top-3 right-3 z-10">
          {isAgent ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-slate-800 text-white shadow-sm">
              <Briefcase className="w-3 h-3 text-slate-300" />
              <span>Agent</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-emerald-700 text-white shadow-sm">
              <UserCheck className="w-3 h-3 text-emerald-200" />
              <span>Direct Owner</span>
            </span>
          )}
        </div>

        {/* Bottom verification badge */}
        {property.isVerified && (
          <div className="absolute bottom-3 left-3 z-10">
            <VerificationBadge
              method={property.verificationMethod || 'DOCUMENT'}
              verifiedAt={property.verifiedAt}
              size="sm"
            />
          </div>
        )}

        {property.category === 'STUDENT_APARTMENT' && property.campusProximity && (
          <div className="absolute bottom-3 right-3 bg-slate-900/80 text-white text-[11px] font-medium px-2 py-0.5 rounded flex items-center gap-1 backdrop-blur-sm z-10">
            <GraduationCap className="w-3 h-3 text-amber-400" />
            <span>Campus Area</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Price & Fee indicator */}
          <div className="flex items-baseline justify-between mb-1.5">
            <div className="text-xl font-bold text-slate-900 tracking-tight">
              {formatPrice(property.price)}
              {property.rentalTerms && (
                <span className="text-xs font-normal text-slate-500 ml-1">
                  / {property.rentalTerms.toLowerCase()}
                </span>
              )}
            </div>
            <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
              {isAgent ? 'Standard Escrow' : '5% Direct Escrow'}
            </span>
          </div>

          {/* Title */}
          <Link href={`/properties/${property.slug}`} className="block group-hover:text-emerald-700 transition">
            <h3 className="font-semibold text-slate-900 text-base leading-snug line-clamp-1">
              {property.title}
            </h3>
          </Link>

          {/* Location */}
          <div className="flex items-center gap-1 text-xs text-slate-500 mt-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">
              {lgaName}, {cityName}, {stateName}
            </span>
          </div>

          {/* Features */}
          <div className="flex items-center gap-4 text-xs text-slate-600 mt-3 pt-3 border-t border-slate-100">
            {property.bedrooms !== null && property.bedrooms !== undefined && (
              <div className="flex items-center gap-1">
                <Bed className="w-3.5 h-3.5 text-slate-400" />
                <span>{property.bedrooms} Bed</span>
              </div>
            )}
            {property.bathrooms !== null && property.bathrooms !== undefined && (
              <div className="flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-slate-400" />
                <span>{property.bathrooms} Bath</span>
              </div>
            )}
            {property.plotSize && (
              <div className="flex items-center gap-1">
                <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
                <span>{property.plotSize}</span>
              </div>
            )}
            {property.titleType && (
              <span className="text-[11px] font-medium text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
                {property.titleType}
              </span>
            )}
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
          <Link
            href={`/properties/${property.slug}`}
            className="flex-1 text-center text-xs font-semibold py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition"
          >
            View Details
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-slate-200 hover:border-emerald-600 text-slate-700 hover:text-emerald-700 transition"
            title="Chat with property desk"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
