import prisma from '@/lib/prisma';
import PropertyCard from '@/components/PropertyCard';
import { Filter, SlidersHorizontal, MapPin, Building, Search, ShieldCheck, Briefcase } from 'lucide-react';
import { OSUN_LGAS, NIGERIAN_STATES, getLgasForState } from '@/lib/locations-data';
import { filterFallbackProperties } from '@/lib/fallback-properties';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Browse Verified Direct Properties in Osun & Lagos',
  description:
    'Find land for sale, student hostels near OAU Ile-Ife, residential flats in Osogbo, and duplexes in Lekki-Ajah directly from title-holding owners with capped 5%–10% fees.',
};

export default async function PropertiesPage({ searchParams }) {
  const type = searchParams.type || '';
  const category = searchParams.category || '';
  const citySlug = searchParams.city || '';
  const stateSlug = searchParams.state || '';
  const lgaSlug = searchParams.lga || '';
  const posterType = searchParams.posterType || '';
  const verifiedOnly = searchParams.verified === 'true';
  const minPrice = searchParams.minPrice ? Number(searchParams.minPrice) : undefined;
  const maxPrice = searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined;
  const sort = searchParams.sort || 'newest';

  // Build Prisma where filter
  const where = {
    status: { in: ['ACTIVE', 'FEATURED'] },
  };

  if (type) where.transactionType = type;
  if (category) where.category = category;
  if (verifiedOnly) where.isVerified = true;
  if (posterType) where.posterType = posterType;

  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = minPrice;
    if (maxPrice) where.price.lte = maxPrice;
  }

  if (lgaSlug) {
    where.OR = [
      { lga: { contains: lgaSlug.replace(/-/g, ' ') } },
      { district: { slug: { contains: lgaSlug } } },
      { district: { name: { contains: lgaSlug.replace(/-/g, ' ') } } },
    ];
  } else if (citySlug) {
    where.district = {
      city: {
        slug: citySlug,
      },
    };
  } else if (stateSlug) {
    where.district = {
      city: {
        state: {
          slug: stateSlug,
        },
      },
    };
  }

  // Sorting
  let orderBy = { createdAt: 'desc' };
  if (sort === 'price_asc') orderBy = { price: 'asc' };
  if (sort === 'price_desc') orderBy = { price: 'desc' };

  let properties = [];
  let cities = [];
  let dbFailed = false;

  try {
    [properties, cities] = await Promise.all([
      prisma.property.findMany({
        where,
        include: {
          district: {
            include: {
              city: {
                include: {
                  state: true,
                },
              },
            },
          },
          images: true,
        },
        orderBy,
      }),
      prisma.city.findMany({
        include: { state: true },
        orderBy: { name: 'asc' },
      }),
    ]);
  } catch (err) {
    console.error('Failed querying properties:', err);
    dbFailed = true;
  }

  if (dbFailed || (properties.length === 0 && cities.length === 0)) {
    properties = filterFallbackProperties({
      type,
      category,
      citySlug,
      stateSlug,
      lgaSlug,
      posterType,
      verifiedOnly,
      minPrice,
      maxPrice,
      sort,
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full mb-2">
            <Building className="w-3.5 h-3.5 text-emerald-600" />
            <span>Direct Owner Marketplace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            {citySlug
              ? `Properties in ${citySlug.replace('-', ' ').toUpperCase()}`
              : 'Direct Properties Across Osun & Lagos'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Browse {properties.length} verified listings with Danethicals Escrow Guard protection.
          </p>
        </div>

        {/* Post Property Quick CTA */}
        <Link
          href="/properties/new"
          className="self-start md:self-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition"
        >
          + List Your Property (Direct)
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* ─── FILTERS SIDEBAR (Desktop & Mobile-friendly) ───────── */}
        <div className="lg:col-span-1">
          <form
            method="GET"
            action="/properties"
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5 sticky top-20"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                <span>Filters</span>
              </span>
              <Link href="/properties" className="text-xs text-slate-400 hover:text-emerald-600">
                Reset
              </Link>
            </div>

            {/* Poster Tag Filter: Owner vs Agent */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Listed By (Poster Tag)
              </label>
              <div className="grid grid-cols-3 gap-1 text-[11px] font-bold">
                {[
                  { val: '', label: 'All' },
                  { val: 'OWNER', label: '🏷️ Owner' },
                  { val: 'AGENT', label: '👔 Agent' },
                ].map((item) => (
                  <label
                    key={item.val}
                    className={`text-center py-2 px-1 rounded-xl border cursor-pointer transition ${
                      posterType === item.val
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name="posterType"
                      value={item.val}
                      defaultChecked={posterType === item.val}
                      className="hidden"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* State Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                State
              </label>
              <select
                name="state"
                defaultValue={stateSlug || 'osun'}
                className="w-full text-xs font-medium px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All States</option>
                {NIGERIAN_STATES.map((st) => (
                  <option key={st.code} value={st.code}>
                    {st.name} {st.isAnchor ? '⭐️' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Local Government Area (LGA) */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-emerald-800 uppercase tracking-wide">
                  Local Govt Area (LGA)
                </label>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 rounded font-bold">
                  {getLgasForState(stateSlug || 'osun').length} LGAs
                </span>
              </div>
              <select
                name="lga"
                defaultValue={lgaSlug}
                className="w-full text-xs font-medium px-3 py-2 border border-emerald-300 rounded-lg bg-emerald-50/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All LGAs / Areas</option>
                {getLgasForState(stateSlug || 'osun').map((lga) => (
                  <option key={lga.slug} value={lga.slug}>
                    {lga.name}{lga.headquarters ? ` (${lga.headquarters})` : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* City Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                City / Town Hub
              </label>
              <select
                name="city"
                defaultValue={citySlug}
                className="w-full text-xs font-medium px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Cities</option>
                <optgroup label="Osun State (Anchor)">
                  <option value="ile-ife">Ile-Ife (OAU, Mayfair, Modakeke)</option>
                  <option value="osogbo">Osogbo (GRA, Oke Fia)</option>
                  <option value="ede">Ede (Poly Axis)</option>
                  <option value="ilesa">Ilesa</option>
                </optgroup>
                <optgroup label="Lagos State (Corridor)">
                  <option value="lekki">Lekki (Phase 1, Chevron, VGC)</option>
                  <option value="ajah">Ajah (Sangotedo Corridor)</option>
                </optgroup>
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Property Type
              </label>
              <select
                name="category"
                defaultValue={category}
                className="w-full text-xs font-medium px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Property Types</option>
                <option value="RESIDENTIAL">🏡 House (Duplex / Flat / Bungalow)</option>
                <option value="STUDENT_APARTMENT">🚪 Room (Self-Contain / Hostel)</option>
                <option value="LAND">📜 Land (Plots / Farmland)</option>
                <option value="COMMERCIAL">🏬 Commercial (Shop / Office)</option>
              </select>
            </div>

            {/* Transaction Type */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Transaction Type
              </label>
              <div className="grid grid-cols-3 gap-1.5 text-xs font-medium">
                {['', 'RENT', 'SALE'].map((t) => (
                  <label
                    key={t}
                    className={`text-center py-1.5 px-2 rounded-lg border cursor-pointer transition ${
                      type === t
                        ? 'bg-emerald-600 text-white border-emerald-600 font-bold'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name="type"
                      value={t}
                      defaultChecked={type === t}
                      className="hidden"
                    />
                    <span>{t === '' ? 'All' : t === 'RENT' ? 'Rent' : 'Buy'}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Verified Badge Checkbox */}
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="verified"
                  value="true"
                  defaultChecked={verifiedOnly}
                  className="rounded text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <span className="text-xs font-semibold text-slate-800">
                  Direct Verified Only (Badge)
                </span>
              </label>
            </div>

            {/* Sort Order */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Sort Order
              </label>
              <select
                name="sort"
                defaultValue={sort}
                className="w-full text-xs font-medium px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow transition"
            >
              Apply Filters
            </button>
          </form>
        </div>

        {/* ─── LISTINGS GRID ───────────────────────────────────────── */}
        <div className="lg:col-span-3">
          {properties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
              <Building className="w-12 h-12 text-slate-300 mx-auto" />
              <div>
                <h3 className="text-base font-bold text-slate-800">No properties match your filter</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  Try clearing some filter criteria, or post what you need on our Property Request Board so landlords can match you!
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 pt-2">
                <Link
                  href="/properties"
                  className="text-xs font-bold text-slate-700 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  Clear All Filters
                </Link>
                <Link
                  href="/requests"
                  className="text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 px-4 py-2 rounded-lg shadow-sm"
                >
                  Post on Request Board
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
