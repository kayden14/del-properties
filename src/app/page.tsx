import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  DoorOpen,
  Home,
  Info,
  MapPin,
  ShieldAlert,
  Store,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { OSUN_LGAS } from '@/data/locations';
import { getApprovedListings } from '@/lib/listings';
import HeroSearch from '@/components/HeroSearch';
import PropertyCard from '@/components/PropertyCard';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { listings, isDemo } = await getApprovedListings({}, 6);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero */}
      <section className="bg-brand-900 text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
            Find Land, Houses, Rooms &amp; Commercial Spaces Across Nigeria
          </h1>
          <p className="text-brand-100 text-sm sm:text-base max-w-2xl mx-auto">
            Browse approved listings with clear Owner and Agent tags, full rent move-in cost breakdowns, and direct WhatsApp or phone contact.
          </p>

          <div className="pt-4">
            <HeroSearch />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Browse by Category
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Choose a property type to start searching.
            </p>
          </div>
          <Link
            href="/listings"
            className="text-sm font-semibold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1"
          >
            <span>All listings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              href: '/listings?category=house',
              title: 'Houses',
              desc: 'Flats, bungalows & duplexes',
              icon: Home,
            },
            {
              href: '/listings?category=room',
              title: 'Rooms',
              desc: 'Self-contains & student hostels',
              icon: DoorOpen,
            },
            {
              href: '/listings?category=land',
              title: 'Land',
              desc: 'Residential & commercial plots',
              icon: MapPin,
            },
            {
              href: '/listings?category=other',
              title: 'Other',
              desc: 'Shops, offices & warehouses',
              icon: Store,
            },
          ].map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.title}
                href={cat.href}
                className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-brand-600/50 hover:shadow-md transition"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-slate-900">{cat.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{cat.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Latest Approved Listings
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Every listing is reviewed by an admin before going live.
            </p>
          </div>
          <Link
            href="/listings"
            className="text-sm font-semibold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1"
          >
            <span>See all properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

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
          <div className="text-center py-12 border border-slate-200 rounded-2xl bg-slate-50">
            <Building2 className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-700">No properties available yet.</p>
          </div>
        )}
      </section>

      {/* Osun State LGA Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Explore Osun State LGAs
              </h2>
              <p className="text-xs text-slate-500">
                All 30 Local Government Areas in Osun State are live. Other states coming soon.
              </p>
            </div>
            <Link
              href="/requests"
              className="text-xs font-semibold text-brand-700 hover:underline"
            >
              Can&apos;t find your area? Request a property →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2">
            {OSUN_LGAS.map((lga) => (
              <Link
                key={lga}
                href={`/listings?state=Osun&lga=${encodeURIComponent(lga)}`}
                className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-brand-600 hover:text-brand-800 transition truncate"
              >
                {lga}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-base">Inspect Before You Pay</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                Never transfer money or pay inspection/agency fees before visiting the property in person and verifying land or tenancy documents.
              </p>
            </div>
          </div>
          <Link
            href="/safety-tips"
            className="shrink-0 px-4 py-2 rounded-lg bg-white text-slate-900 text-xs font-semibold hover:bg-slate-100 transition"
          >
            Read Safety Tips
          </Link>
        </div>
      </section>
    </div>
  );
}
