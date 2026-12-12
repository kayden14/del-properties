import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Bath,
  Bed,
  CheckCircle2,
  Droplets,
  GraduationCap,
  MapPin,
  Maximize2,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getApprovedListings, getListingById } from '@/lib/listings';
import {
  formatNaira,
  getCategoryLabel,
  getPaymentPeriodLabel,
  getTotalMoveInCost,
} from '@/lib/utils';
import PosterBadge from '@/components/PosterBadge';
import ListingActions from '@/components/ListingActions';
import PropertyCard from '@/components/PropertyCard';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const listing = await getListingById(params.id);
  if (!listing) return { title: 'Property Not Found' };

  const location = `${listing.landmark}, ${listing.lga}, ${listing.state}`;
  const priceText = formatNaira(listing.price);
  const image = listing.photos?.[0];

  return {
    title: `${listing.title} — ${priceText}`,
    description: `${getCategoryLabel(listing.category)} for ${listing.purpose} in ${location}.`,
    openGraph: {
      title: `${listing.title} (${priceText})`,
      description: `${location} • ${SITE_CONFIG.name}`,
      images: image ? [{ url: image, width: 1200, height: 630 }] : [],
    },
  };
}

export default async function ListingDetailPage({ params }: { params: { id: string } }) {
  const listing = await getListingById(params.id);
  if (!listing) notFound();

  const { listings: similarPool } = await getApprovedListings(
    { state: listing.state, category: listing.category },
    4
  );
  const similar = similarPool.filter((item) => item.id !== listing.id).slice(0, 3);

  const accountType = listing.profiles?.account_type || 'owner';
  const isVerified = listing.profiles?.is_verified || false;
  const totalMoveIn = getTotalMoveInCost(listing);
  const photos =
    listing.photos?.length > 0
      ? listing.photos
      : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80'];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Breadcrumb */}
      <div className="text-xs text-slate-500 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-brand-700">Home</Link>
        <span>/</span>
        <Link href={`/listings?state=${encodeURIComponent(listing.state)}`} className="hover:text-brand-700">
          {listing.state}
        </Link>
        <span>/</span>
        <Link
          href={`/listings?state=${encodeURIComponent(listing.state)}&lga=${encodeURIComponent(listing.lga)}`}
          className="hover:text-brand-700"
        >
          {listing.lga}
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Gallery & Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Gallery */}
          <div className="space-y-2">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <img
                src={photos[0]}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            </div>
            {photos.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {photos.slice(1).map((url, i) => (
                  <div key={url} className="aspect-video rounded-xl overflow-hidden border border-slate-200">
                    <img
                      src={url}
                      alt={`${listing.title} photo ${i + 2}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Title & Badges */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900 text-white">
                For {listing.purpose === 'rent' ? 'Rent' : 'Sale'}
              </span>
              <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-800">
                {getCategoryLabel(listing.category)}
              </span>
              <PosterBadge accountType={accountType} isVerified={isVerified} />
              {listing.is_demo && (
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-900">
                  Demo Data
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{listing.title}</h1>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
              <span>
                {listing.landmark}, {listing.lga}, {listing.state} State
              </span>
            </div>

            {listing.near_campus && (
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-800 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
                <GraduationCap className="w-4 h-4" />
                <span>Near {listing.near_campus}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="pt-4 border-t border-slate-200 space-y-2">
            <h2 className="font-bold text-slate-900">Description</h2>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {listing.description}
            </p>
          </div>

          {/* Category Specs */}
          {(listing.category === 'house' || listing.category === 'room') && (
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h2 className="font-bold text-slate-900 text-sm">Property Features</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-700">
                {listing.bedrooms != null && (
                  <div className="flex items-center gap-2">
                    <Bed className="w-4 h-4 text-slate-500" />
                    <span>{listing.bedrooms} Bedroom(s)</span>
                  </div>
                )}
                {listing.bathrooms != null && (
                  <div className="flex items-center gap-2">
                    <Bath className="w-4 h-4 text-slate-500" />
                    <span>{listing.bathrooms} Bathroom(s)</span>
                  </div>
                )}
                {listing.has_water && (
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-sky-600" />
                    <span>Water Available</span>
                  </div>
                )}
                {listing.has_electricity && (
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-600" />
                    <span>Electricity Available</span>
                  </div>
                )}
                {listing.is_furnished && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-700" />
                    <span>Furnished</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Land Documents */}
          {listing.category === 'land' && (
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="font-bold text-slate-900 text-sm">Land Details &amp; Documents</h2>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                    listing.documents_verified
                      ? 'bg-brand-100 text-brand-900'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {listing.documents_verified ? 'Checked by Admin' : 'Stated by poster'}
                </span>
              </div>
              {listing.land_size && (
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <Maximize2 className="w-4 h-4 text-slate-500" />
                  <span>Size: {listing.land_size}</span>
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                {listing.land_documents?.length > 0 ? (
                  listing.land_documents.map((doc) => (
                    <span
                      key={doc}
                      className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-medium text-slate-700"
                    >
                      {doc}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-500">None stated</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right: Price, Move-In Breakdown, Contact & Safety */}
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 sticky top-24">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {formatNaira(listing.price)}
                </span>
                {listing.is_negotiable && (
                  <span className="text-xs font-semibold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full">
                    Negotiable
                  </span>
                )}
              </div>
              {listing.purpose === 'rent' && listing.payment_period && (
                <p className="text-xs text-slate-500 mt-0.5">
                  {getPaymentPeriodLabel(listing.payment_period)}
                </p>
              )}
            </div>

            {/* Rent Total Move-In Cost */}
            {listing.purpose === 'rent' && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="font-bold text-slate-800 uppercase tracking-wide text-[11px]">
                  Total Move-In Cost
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Base Rent</span>
                  <span>{formatNaira(listing.price)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Agency Fee</span>
                  <span>{formatNaira(listing.agency_fee)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Agreement Fee</span>
                  <span>{formatNaira(listing.agreement_fee)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Caution Fee</span>
                  <span>{formatNaira(listing.caution_fee)}</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900 text-sm">
                  <span>Total Move-In</span>
                  <span>{formatNaira(totalMoveIn)}</span>
                </div>
              </div>
            )}

            {/* Poster */}
            <div className="pt-3 border-t border-slate-100 space-y-1.5">
              <div className="text-xs text-slate-500">Posted by</div>
              <div className="font-semibold text-slate-900 text-sm">
                {listing.profiles?.full_name || 'Property Poster'}
              </div>
              <PosterBadge accountType={accountType} isVerified={isVerified} />
            </div>

            <ListingActions
              listingId={listing.id}
              title={listing.title}
              phone={listing.phone}
              whatsapp={listing.whatsapp}
              isDemo={listing.is_demo}
            />

            {/* Safety Warning */}
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Safety Warning</p>
                <p className="text-amber-900 mt-0.5">
                  Always inspect the property in person and verify documents before making any payment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Listings */}
      {similar.length > 0 && (
        <section className="pt-8 border-t border-slate-200 space-y-5">
          <h2 className="text-xl font-bold text-slate-900">Similar Properties</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similar.map((item) => (
              <PropertyCard key={item.id} listing={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
