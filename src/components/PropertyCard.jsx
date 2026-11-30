'use client';

import Link from 'next/link';
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  ShieldCheck,
  GraduationCap,
  FileCheck,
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

  // Calculate traditional agency fee savings
  const estimatedSavings = Math.round(property.price * 0.1);

  // Pre-filled WhatsApp message
  const whatsappText = encodeURIComponent(
    `Hello, I saw "${property.title}" in ${lgaName}, ${cityName} on DELproperties (Ref: #${property.slug}). I want to connect with the ${isAgent ? 'listing Agent' : 'direct Owner'}.`
  );
  const whatsappUrl = `https://wa.me/2348000000000?text=${whatsappText}`;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 hover:border-emerald-500/60 hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Media Container */}
      <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-emerald-950 text-emerald-200 text-sm font-semibold">
            DELproperties Verified
          </div>
        )}

        {/* Top Left: Transaction Type & Category */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center z-10">
          <span className="text-[11px] font-black px-2.5 py-1 rounded-md bg-slate-950/85 text-white backdrop-blur-md shadow-sm">
            {getTransactionLabel(property.transactionType)}
          </span>
          <span className="text-[11px] font-bold px-2 py-1 rounded-md bg-white/95 text-slate-800 backdrop-blur-md shadow-sm">
            {getCategoryLabel(property.category)}
          </span>
        </div>

        {/* Top Right: Poster Type Badge (OWNER vs AGENT) */}
        <div className="absolute top-3 right-3 z-10">
          {isAgent ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-md bg-blue-700 text-white shadow-md backdrop-blur-md uppercase tracking-wider">
              <Briefcase className="w-3 h-3 text-blue-200" />
              <span>Agent</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-md bg-emerald-600 text-white shadow-md backdrop-blur-md uppercase tracking-wider">
              <UserCheck className="w-3 h-3 text-emerald-200" />
              <span>Direct Owner</span>
            </span>
          )}
        </div>

        {/* Bottom Left: Verification Hybrid Badge */}
        {property.isVerified && (
          <div className="absolute bottom-3 left-3 z-10">
            <VerificationBadge
              method={property.verificationMethod || 'DOCUMENT'}
              verifiedAt={property.verifiedAt}
              size="sm"
            />
          </div>
        )}

        {/* Bottom Right: Campus Proximity if applicable */}
        {property.category === 'STUDENT_APARTMENT' && property.campusProximity && (
          <div className="absolute bottom-3 right-3 bg-indigo-900/90 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow-sm backdrop-blur-sm z-10">
            <GraduationCap className="w-3 h-3" />
            <span>Near Campus</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Location & LGA Tag */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2 font-medium">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">
              {property.lga ? `${property.lga} LGA, ${cityName}` : `${districtName}, ${cityName}, ${stateName}`}
            </span>
          </div>

          {/* Title */}
          <Link href={`/properties/${property.slug}`}>
            <h3 className="font-extrabold text-slate-900 text-base leading-snug line-clamp-2 group-hover:text-emerald-700 transition">
              {property.title}
            </h3>
          </Link>

          {/* Poster Tag Pill inside content */}
          <div className="mt-2.5 mb-1 flex items-center gap-2">
            {isAgent ? (
              <span className="text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200/80 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                <Briefcase className="w-3 h-3 text-blue-600" />
                <span>Posted by Agent</span>
              </span>
            ) : (
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Posted by Direct Owner (0% Middleman Markups)</span>
              </span>
            )}
          </div>

          {/* Key Attributes */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 my-3 pt-2.5 border-t border-slate-100">
            {property.bedrooms !== null && property.bedrooms !== undefined && (
              <span className="flex items-center gap-1">
                <Bed className="w-3.5 h-3.5 text-slate-400" />
                <span>{property.bedrooms} Bed{property.bedrooms > 1 ? 's' : ''}</span>
              </span>
            )}
            {property.bathrooms !== null && property.bathrooms !== undefined && (
              <span className="flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-slate-400" />
                <span>{property.bathrooms} Bath{property.bathrooms > 1 ? 's' : ''}</span>
              </span>
            )}
            {property.plotSize && (
              <span className="flex items-center gap-1">
                <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
                <span>{property.plotSize} {property.plotUnit || ''}</span>
              </span>
            )}
            {property.titleType && (
              <span className="flex items-center gap-1 text-[11px] bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded font-medium border border-emerald-200/60">
                <FileCheck className="w-3 h-3 text-emerald-600" />
                <span>{property.titleType}</span>
              </span>
            )}
          </div>
        </div>

        {/* Pricing, Savings & Action Buttons */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-base sm:text-lg font-black text-slate-900 leading-tight">
              {formatPrice(property.price, property.currency)}
              {property.transactionType === 'RENT' && (
                <span className="text-xs font-normal text-slate-500">
                  {property.rentalTerms === 'YEARLY' ? ' /yr' : ' /term'}
                </span>
              )}
            </div>
            {!isAgent && (
              <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                <span>Save ~{formatPrice(estimatedSavings)} vs agents</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp inquiry"
              className="p-2 text-emerald-700 bg-emerald-50 hover:bg-emerald-600 hover:text-white rounded-lg border border-emerald-200 hover:border-emerald-600 transition"
              title={isAgent ? 'Chat with Agent' : 'Chat with Owner'}
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
            </a>
            <Link
              href={`/properties/${property.slug}`}
              className="text-xs font-bold bg-slate-900 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg transition"
            >
              View Listing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
