import type { Metadata } from 'next';
import Link from 'next/link';
import { OSUN_LGAS } from '@/data/locations';
import { getApprovedListings } from '@/lib/listings';
import { getCategoryLabel } from '@/lib/utils';
import PropertyCard from '@/components/PropertyCard';
import type { ListingCategory } from '@/types/database';

export const dynamic = 'force-dynamic';

function matchLgaName(slug: string): string {
  const normalized = slug.toLowerCase();
  const found = OSUN_LGAS.find(
    (item) => item.toLowerCase().replace(/\s+/g, '-') === normalized || item.toLowerCase() === normalized
  );
  return found || slug.replace(/-/g, ' ');
}

export async function generateMetadata({
  params,
}: {
  params: { lga: string; category: string };
}): Promise<Metadata> {
  const lgaName = matchLgaName(params.lga);
  const catLabel = getCategoryLabel(params.category as ListingCategory);
  return {
    title: `${catLabel}s in ${lgaName}, Osun State`,
    description: `Browse verified ${catLabel.toLowerCase()} listings for rent and sale in ${lgaName}, Osun State.`,
  };
}

export default async function OsunLgaCategoryPage({
  params,
}: {
  params: { lga: string; category: string };
}) {
  const lgaName = matchLgaName(params.lga);
  const category = params.category as ListingCategory;
  const catLabel = getCategoryLabel(category);

  const { listings } = await getApprovedListings({
    state: 'Osun',
    lga: lgaName,
    category,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="space-y-1">
        <div className="text-xs text-slate-500">
          <Link href="/" className="hover:text-brand-700">Home</Link> / Osun / {lgaName}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {catLabel}s in {lgaName}, Osun State
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          {listings.length} approved listing(s) found.
        </p>
      </div>

      {listings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((item) => (
            <PropertyCard key={item.id} listing={item} />
          ))}
        </div>
      ) : (
        <div className="p-10 text-center border border-slate-200 rounded-2xl bg-slate-50 space-y-3">
          <p className="text-sm text-slate-600">
            No {catLabel.toLowerCase()} listings in {lgaName} yet.
          </p>
          <Link
            href="/requests"
            className="inline-block px-4 py-2 rounded-lg bg-brand-700 text-white text-xs font-semibold"
          >
            Request a Property in {lgaName}
          </Link>
        </div>
      )}
    </div>
  );
}
