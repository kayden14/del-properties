import Link from 'next/link';
import { Building2, Info } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getApprovedListings } from '@/lib/listings';
import { createClient } from '@/lib/supabase/server';
import PropertyCard from '@/components/PropertyCard';
import ListingsFilters from '@/components/ListingsFilters';
import type { AccountType, ListingCategory, ListingPurpose } from '@/types/database';

export const dynamic = 'force-dynamic';

interface ListingsPageProps {
  searchParams: {
    state?: string;
    lga?: string;
    category?: string;
    purpose?: string;
    posterType?: string;
    nearCampus?: string;
    negotiable?: string;
    minPrice?: string;
    maxPrice?: string;
    q?: string;
    sort?: string;
  };
}

export default async function ListingsPage({ searchParams }: ListingsPageProps) {
  const state = searchParams.state || 'Osun';
  const lga = searchParams.lga || '';
  const category = (searchParams.category || '') as ListingCategory | '';
  const purpose = (searchParams.purpose || '') as ListingPurpose | '';
  const posterType = (searchParams.posterType || '') as AccountType | '';
  const nearCampus = searchParams.nearCampus || '';
  const negotiableOnly = searchParams.negotiable === 'true';
  const minPrice = searchParams.minPrice ? Number(searchParams.minPrice) : undefined;
  const maxPrice = searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined;
  const q = searchParams.q || '';
  const sort = (searchParams.sort || 'newest') as 'newest' | 'price_asc' | 'price_desc';

  const { listings, isDemo } = await getApprovedListings({
    state,
    lga,
    category,
    purpose,
    posterType,
    nearCampus,
    negotiableOnly,
    minPrice,
    maxPrice,
    q,
    sort,
  });

  if (lga || category || purpose || nearCampus) {
    try {
      const supabase = await createClient();
      if (supabase) {
        await supabase.from('search_logs').insert({
          state,
          lga: lga || null,
          category: category || null,
          purpose: purpose || null,
          near_campus: nearCampus || null,
        });
      }
    } catch {
      // non-blocking analytics log
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Browse Properties
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {listings.length} {listings.length === 1 ? 'property' : 'properties'} found
            {lga ? ` in ${lga}, ${state}` : ` in ${state}`}
          </p>
        </div>
        <Link
          href="/requests"
          className="text-xs font-semibold text-brand-700 hover:underline"
        >
          Nothing matches? Request a property →
        </Link>
      </div>

      <ListingsFilters
        initialState={state}
        initialLga={lga}
        initialCategory={category}
        initialPurpose={purpose}
        initialPosterType={posterType}
        initialNearCampus={nearCampus}
        initialNegotiable={negotiableOnly}
        initialMinPrice={minPrice}
        initialMaxPrice={maxPrice}
        initialQ={q}
        initialSort={sort}
      />

      {isDemo && (
        <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
          <Info className="w-4 h-4 text-amber-700 shrink-0" />
          <span>{SITE_CONFIG.demoBannerText}</span>
        </div>
      )}

      {listings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((item) => (
            <PropertyCard key={item.id} listing={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-14 border border-slate-200 rounded-2xl bg-slate-50 space-y-3">
          <Building2 className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="font-semibold text-slate-800">No matching properties</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try clearing some filters or submit a property request so verified owners and agents can reach out.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/listings"
              className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 bg-white"
            >
              Reset Filters
            </Link>
            <Link
              href="/requests"
              className="px-4 py-2 rounded-lg bg-brand-700 text-white text-xs font-semibold"
            >
              Request a Property
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
