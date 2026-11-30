import Link from 'next/link';
import prisma from '@/lib/prisma';
import PropertyCard from '@/components/PropertyCard';
import EscrowCalculator from '@/components/EscrowCalculator';
import SearchHero from '@/components/SearchHero';
import { OSUN_LGAS } from '@/lib/locations-data';
import { FALLBACK_PROPERTIES } from '@/lib/fallback-properties';

export const dynamic = 'force-dynamic';
import {
  ShieldCheck,
  ArrowRight,
  Home,
  DoorOpen,
  MapPin,
  Store,
  CheckCircle2,
  Lock,
  Building2,
  FileCheck,
} from 'lucide-react';

async function getFeaturedProperties() {
  try {
    const properties = await prisma.property.findMany({
      where: {
        status: { in: ['ACTIVE', 'FEATURED'] },
      },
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
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
      take: 6,
    });
    if (properties.length > 0) return properties;
    return FALLBACK_PROPERTIES.slice(0, 6);
  } catch (error) {
    console.warn('Database query failed in getFeaturedProperties:', error.message);
    return FALLBACK_PROPERTIES.slice(0, 6);
  }
}

export default async function HomePage() {
  const properties = await getFeaturedProperties();

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white pt-14 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="relative max-w-4xl mx-auto text-center space-y-5">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-emerald-400 border border-slate-700 text-xs font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>Direct Landlord Network &amp; Escrow Protection</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Rent or buy directly from verified property owners.
          </h1>

          {/* Subheading */}
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-normal leading-relaxed">
            Eliminate inflated agency markups across Osun State and beyond. Connect directly with verified title owners, with transactions secured by the Danethicals Escrow Guard.
          </p>

          {/* Search Bar */}
          <div className="pt-4 max-w-4xl mx-auto">
            <SearchHero />
          </div>

          {/* Value Stats */}
          <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-slate-800 text-center">
            <div>
              <div className="text-lg sm:text-xl font-bold text-white">5% – 10%</div>
              <div className="text-xs text-slate-400 mt-0.5">Capped Platform Fee</div>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-bold text-white">Direct Owner</div>
              <div className="text-xs text-slate-400 mt-0.5">Title-Verified Listings</div>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-bold text-white">₦0 Inspection</div>
              <div className="text-xs text-slate-400 mt-0.5">No Middleman Mobilization</div>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-bold text-emerald-400">Escrow Protected</div>
              <div className="text-xs text-slate-400 mt-0.5">Payout Upon Key Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Browse by Property Type
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Select a category to view direct owner and verified agent listings.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition"
          >
            <span>View all listings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Houses */}
          <Link
            href="/properties?category=RESIDENTIAL"
            className="group bg-white p-5 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center mb-4 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-base mb-1 group-hover:text-emerald-700 transition">
                Houses &amp; Flats
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Flats, duplexes, and residential bungalows for rent or sale.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>Browse</span>
              <span>→</span>
            </div>
          </Link>

          {/* Rooms */}
          <Link
            href="/properties?category=STUDENT_APARTMENT"
            className="group bg-white p-5 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center mb-4 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition">
              <DoorOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-base mb-1 group-hover:text-emerald-700 transition">
                Rooms &amp; Hostels
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Self-contained units and student hostel spaces around university campuses.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>Browse</span>
              <span>→</span>
            </div>
          </Link>

          {/* Land */}
          <Link
            href="/properties?category=LAND"
            className="group bg-white p-5 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center mb-4 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-base mb-1 group-hover:text-emerald-700 transition">
                Landed Property
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Surveyed residential plots and commercial acreage with verified title.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>Browse</span>
              <span>→</span>
            </div>
          </Link>

          {/* Commercial */}
          <Link
            href="/properties?category=COMMERCIAL"
            className="group bg-white p-5 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center mb-4 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-base mb-1 group-hover:text-emerald-700 transition">
                Commercial Spaces
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Retail shops, office spaces, and commercial facilities for lease.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>Browse</span>
              <span>→</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Featured Verified Listings
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Active listings directly from owners and verified partners.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition"
          >
            <span>View all ({properties.length}+)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {properties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200 p-8">
            <p className="text-sm text-slate-600">No properties found in this view.</p>
            <Link
              href="/properties"
              className="inline-block mt-3 text-xs font-semibold bg-slate-900 text-white px-4 py-2 rounded-lg"
            >
              Browse all properties
            </Link>
          </div>
        )}
      </section>

      {/* Local Government Coverage in Osun */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Osun State Local Government Areas
              </h3>
              <p className="text-xs text-slate-500">
                Direct access to properties across local districts in Osun State.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded">
              30 LGAs Available
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 text-xs">
            {OSUN_LGAS.slice(0, 18).map((lga) => (
              <Link
                key={lga.slug}
                href={`/properties?state=osun&lga=${lga.slug}`}
                className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/80 transition text-slate-700 hover:text-slate-900"
              >
                <div className="font-medium truncate">{lga.name}</div>
                <div className="text-[10px] text-slate-400 truncate">{lga.headquarters}</div>
              </Link>
            ))}
          </div>

          <div className="pt-2 text-center">
            <Link
              href="/properties?state=osun"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Filter by all 30 Osun State LGAs in the search directory →
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            A Transparent Direct Marketplace
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Landlords post with zero listing charges. Renters and buyers deal directly with verified owners, supported by escrow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 font-bold text-sm flex items-center justify-center mb-4">
                1
              </div>
              <h3 className="font-semibold text-slate-900 text-base mb-1.5">
                Direct Landlord Posting
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Property owners create listings at no cost. Avoid unnecessary agency markups while reaching verified tenants and buyers directly.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Free for property owners</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 font-bold text-sm flex items-center justify-center mb-4">
                2
              </div>
              <h3 className="font-semibold text-slate-900 text-base mb-1.5">
                Verified Inventory
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Properties are vetted through legal document checks and physical inspections to eliminate ghost or duplicate listings.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Inspection fee free</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 font-bold text-sm flex items-center justify-center mb-4">
                3
              </div>
              <h3 className="font-semibold text-slate-900 text-base mb-1.5">
                Escrow Protected Settlement
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rent and purchase payments are held in escrow until keys are received and physical inspection sign-off is completed.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>5%–10% capped transparent rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Escrow Fee Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EscrowCalculator />
      </section>

      {/* Supply & Demand CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5 text-slate-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Are you a property owner?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                List your rental flat, self-contain, or land directly. Our field team can also assist with physical verification and professional photography.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <Link
                href="/properties/new"
                className="inline-block text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-lg transition"
              >
                Post Your Property
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center mb-4">
                <FileCheck className="w-5 h-5 text-slate-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Looking for a specific property?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Submit your specific location, property type, and budget requirements to our Property Request Board, and our team will match you directly.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <Link
                href="/requests"
                className="inline-block text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg transition"
              >
                Submit Property Request
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
