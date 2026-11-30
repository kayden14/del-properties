import Link from 'next/link';
import prisma from '@/lib/prisma';
import PropertyCard from '@/components/PropertyCard';
import EscrowCalculator from '@/components/EscrowCalculator';
import VerificationBadge from '@/components/VerificationBadge';
import SearchHero from '@/components/SearchHero';
import { OSUN_LGAS } from '@/lib/locations-data';
import {
  ShieldCheck,
  Search,
  ArrowRight,
  TrendingDown,
  Building,
  GraduationCap,
  Sparkles,
  MapPin,
  FileCheck2,
  Lock,
  Hammer,
  Users,
  MessageCircle,
  CheckCircle2,
  BadgeCheck,
  Wallet,
  Building2,
  KeyRound,
  FileText,
  Home,
  DoorOpen,
  Store,
  Compass,
  Layers,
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
    return properties;
  } catch (error) {
    console.warn('Database query failed in getFeaturedProperties:', error.message);
    return [];
  }
}

async function getRecentRequests() {
  try {
    return await prisma.propertyRequest.findMany({
      where: { status: 'OPEN' },
      take: 3,
      orderBy: { createdAt: 'desc' },
    });
  } catch (error) {
    return [];
  }
}

export default async function HomePage() {
  const properties = await getFeaturedProperties();
  const recentRequests = await getRecentRequests();

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* ─── HERO SECTION ─────────────────────────────────────────── */}
      <section className="relative bg-[#06281e] text-white pt-12 sm:pt-20 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle architectural background texture */}
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')`,
          }}
        />

        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          {/* Trust Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-500/30 text-emerald-200 text-xs sm:text-sm font-semibold backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Danethicals Escrow Guard • 100% Direct Landlords in Osun & Lagos</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
            Rent or Buy Directly from Verified Owners.{' '}
            <span className="text-emerald-400 underline decoration-amber-400 decoration-wavy decoration-2 underline-offset-8">
              Zero Agent Wahala.
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-slate-200 text-sm sm:text-lg max-w-3xl mx-auto font-normal leading-relaxed">
            DELproperties connects tenants, students, and home buyers directly with genuine landlords in <strong className="text-white">Ile-Ife</strong>, <strong className="text-white">Osogbo</strong>, <strong className="text-white">Ilesa</strong>, <strong className="text-white">Ede</strong>, and the <strong className="text-white">Lekki-Ajah corridor</strong>. Fees capped at a transparent 5%–10% with escrow payment protection.
          </p>

          {/* Interactive Multi-State & Osun LGA Search Hero */}
          <div className="pt-4 max-w-5xl mx-auto">
            <SearchHero />
          </div>

          {/* Social Proof Stats Banner */}
          <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-emerald-900/60 mt-8 text-center">
            <div>
              <div className="text-xl sm:text-2xl font-black text-amber-300">5% – 10%</div>
              <div className="text-[11px] text-emerald-200/80">Capped Direct Rate</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-white">100% Verified</div>
              <div className="text-[11px] text-emerald-200/80">Title & Physical Inspection</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-white">₦0 Inspection</div>
              <div className="text-[11px] text-emerald-200/80">No Middleman Fees</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-emerald-400">Escrow Guard</div>
              <div className="text-[11px] text-emerald-200/80">Funds Locked Until Key Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── EXPLORE BY PROPERTY TYPE (LAND, HOUSE, ROOM, COMMERCIAL) ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full mb-2">
              <Layers className="w-3.5 h-3.5 text-emerald-600" />
              <span>Explore Categories</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Browse by Property Type
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Direct Owner &amp; Verified Agent listings across Osun &amp; Lagos corridors.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 transition"
          >
            <span>See All Listings ({properties.length}+)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {/* 1. Houses */}
          <Link
            href="/properties?category=RESIDENTIAL"
            className="group bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 hover:border-emerald-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300">
              <Home className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-1 group-hover:text-emerald-700 transition">
                Houses &amp; Flats
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Duplexes, 2/3 Bedroom flats, and contemporary bungalows for rent or sale.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-emerald-600 flex items-center justify-between">
              <span>View Houses</span>
              <span className="text-slate-400 font-normal">→</span>
            </div>
          </Link>

          {/* 2. Rooms / Self-Contain */}
          <Link
            href="/properties?category=STUDENT_APARTMENT"
            className="group bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 hover:border-indigo-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300">
              <DoorOpen className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-1 group-hover:text-indigo-700 transition">
                Rooms &amp; Hostels
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Self-contains, single rooms, and student hostel blocks near OAU &amp; Ede Poly.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-indigo-600 flex items-center justify-between">
              <span>View Rooms</span>
              <span className="text-slate-400 font-normal">→</span>
            </div>
          </Link>

          {/* 3. Land */}
          <Link
            href="/properties?category=LAND"
            className="group bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 hover:border-amber-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300">
              <MapPin className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-1 group-hover:text-amber-700 transition">
                Landed Property
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Surveyed residential plots, farmland, and commercial land with C of O.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-amber-700 flex items-center justify-between">
              <span>View Land Deals</span>
              <span className="text-slate-400 font-normal">→</span>
            </div>
          </Link>

          {/* 4. Commercial */}
          <Link
            href="/properties?category=COMMERCIAL"
            className="group bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 hover:border-slate-800 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300">
              <Store className="w-6 h-6 text-slate-700" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-1 group-hover:text-slate-900 transition">
                Commercial
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Lock-up shops, office suites, and plazas along Lagere &amp; Osogbo high streets.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-slate-700 flex items-center justify-between">
              <span>View Commercial</span>
              <span className="text-slate-400 font-normal">→</span>
            </div>
          </Link>
        </div>
      </section>

      {/* ─── LOCAL MOVEMENT AREAS: OSUN STATE LGAS (30 LGAs) ───────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full mb-1 border border-emerald-200">
                <Compass className="w-3.5 h-3.5 text-emerald-600" />
                <span>Osun State Anchor Coverage</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                Explore by Local Government Area (LGA)
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Find properties in your exact local movement zone across Osun State.
              </p>
            </div>

            <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 shrink-0">
              30 Local Government Areas Active
            </div>
          </div>

          {/* Grid of Major Osun LGAs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs">
            {OSUN_LGAS.slice(0, 18).map((lga) => (
              <Link
                key={lga.slug}
                href={`/properties?state=osun&lga=${lga.slug}`}
                className="p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200/80 transition group flex flex-col justify-between"
              >
                <div>
                  <span className="font-extrabold text-slate-900 group-hover:text-emerald-800 block truncate">
                    {lga.name}
                  </span>
                  <span className="text-[10px] text-slate-400 block truncate mt-0.5">
                    HQ: {lga.headquarters}
                  </span>
                </div>
                <span className="text-[10px] text-emerald-600 font-semibold mt-2 group-hover:translate-x-0.5 transition inline-block">
                  Browse →
                </span>
              </Link>
            ))}
          </div>

          {/* Expandable note for all 30 LGAs */}
          <div className="pt-2 text-center">
            <Link
              href="/properties?state=osun"
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              View all 30 Osun State Local Government Areas in search filter →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS: ELIMINATE AGENTS IN 3 STEPS ───────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full mb-3">
            <KeyRound className="w-3.5 h-3.5 text-emerald-700" />
            <span>The Direct Marketplace Model</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            How DELproperties Eliminates Middle Agents
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Property owners post directly for free. Renters and buyers deal directly with genuine title holders and pay a capped 5%–10% platform commission protected by escrow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-emerald-500 transition relative flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-black text-xl mb-6 border border-emerald-200">
                1
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 block mb-1">
                For Landlords &amp; Sellers
              </span>
              <h3 className="text-xl font-black text-slate-900 mb-2">
                Post Directly &amp; Free
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Landlords and land owners post homes for rent or land for sale with zero listing charges. Avoid agents who inflate rent by 20% or delay your tenants with unnecessary &ldquo;agreement&rdquo; fees. You keep 100% of your asking price.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-semibold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>0% Commission Charged to Landlord</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-emerald-500 transition relative flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-black text-xl mb-6 border border-amber-200">
                2
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 block mb-1">
                For Renters &amp; Buyers
              </span>
              <h3 className="text-xl font-black text-slate-900 mb-2">
                Browse Verified Inventory
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Connect directly with the genuine property owner in Ile-Ife, Osogbo, or Lagos. Inspect the house or land physically with zero agent &ldquo;inspection fee&rdquo; scams. Everything is verified by Danethicals reps.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-semibold text-amber-800 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Zero Middleman Inspection Fees</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-emerald-500 transition relative flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-black text-xl mb-6 border border-blue-200">
                3
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Secure Escrow Closing
              </span>
              <h3 className="text-xl font-black text-slate-900 mb-2">
                Pay Capped 5%–10% Fee
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tenants pay rent + 5% platform fee. Buyers pay purchase price + 5%–6% platform fee (capped at 10%). Funds are locked in Danethicals Escrow Guard and only released when keys are collected or land title is confirmed.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-semibold text-blue-700 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Funds Protected in Escrow Guard</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TANGIBLE FEE COMPARISON: AGENT WAHALA VS DELPROPERTIES ─ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full mb-3">
            <TrendingDown className="w-3.5 h-3.5 text-emerald-700" />
            <span>The DELproperties Advantage</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Traditional Agent Wahala vs. Direct Escrow
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Why pay 25% extra on your hard-earned money? Here is the exact mathematical difference on a ₦1,000,000 apartment in Mayfair, Ile-Ife.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Traditional Way */}
          <div className="bg-red-50/60 rounded-3xl border border-red-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-block bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                The Traditional Nigerian Way
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4">
                Inflated Middleman Charges
              </h3>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                <div className="flex justify-between py-2 border-b border-red-100">
                  <span>Landlord Rent:</span>
                  <span className="font-semibold text-slate-900">₦1,000,000</span>
                </div>
                <div className="flex justify-between py-2 border-b border-red-100 text-red-700">
                  <span>Agency Commission (10%):</span>
                  <span className="font-semibold">+₦100,000</span>
                </div>
                <div className="flex justify-between py-2 border-b border-red-100 text-red-700">
                  <span>Legal / Agreement Fee (10%):</span>
                  <span className="font-semibold">+₦100,000</span>
                </div>
                <div className="flex justify-between py-2 border-b border-red-100 text-red-700">
                  <span>Caution Deposit (10%):</span>
                  <span className="font-semibold">+₦100,000</span>
                </div>
                <div className="flex justify-between py-2 border-b border-red-100 text-red-700">
                  <span>Agent &ldquo;Inspection Mobilization&rdquo;:</span>
                  <span className="font-semibold">+₦10,000</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-red-200 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-700">Total Out-of-Pocket:</span>
              <span className="text-xl sm:text-2xl font-black text-red-700">₦1,310,000</span>
            </div>
          </div>

          {/* DELproperties Way */}
          <div className="bg-emerald-900 text-white rounded-3xl border border-emerald-700 p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-amber-400 text-slate-950 text-xs font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider shadow">
              You Save ₦260,000 Cash
            </div>

            <div>
              <div className="inline-block bg-emerald-800 text-emerald-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                The DELproperties Model
              </div>
              <h3 className="text-xl font-black text-white mb-4">
                Direct Landlord + Capped Escrow
              </h3>

              <div className="space-y-3 text-xs sm:text-sm text-emerald-100">
                <div className="flex justify-between py-2 border-b border-emerald-800">
                  <span>Landlord Direct Rent:</span>
                  <span className="font-semibold text-white">₦1,000,000</span>
                </div>
                <div className="flex justify-between py-2 border-b border-emerald-800 text-emerald-300">
                  <span>Danethicals Escrow Guard (5% capped):</span>
                  <span className="font-semibold">+₦50,000</span>
                </div>
                <div className="flex justify-between py-2 border-b border-emerald-800 text-emerald-300">
                  <span>Legal & Tenancy Agreement:</span>
                  <span className="font-semibold text-emerald-400">₦0 (Included Free)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-emerald-800 text-emerald-300">
                  <span>Physical Inspection Charge:</span>
                  <span className="font-semibold text-emerald-400">₦0 (Free Verification)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-emerald-800 text-emerald-300">
                  <span>Fraud & Ghost Listing Risk:</span>
                  <span className="font-semibold text-emerald-400">0% (Escrow Protected)</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-emerald-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-emerald-300 block">Total Package:</span>
                <span className="text-xl sm:text-2xl font-black text-amber-300">₦1,050,000</span>
              </div>
              <Link
                href="/properties"
                className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition shadow"
              >
                Browse Listings
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── INTERACTIVE ESCROW CALCULATOR ────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EscrowCalculator />
      </section>

      {/* ─── FEATURED PROPERTIES ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified Direct Inventory</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Featured Verified Listings
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Properties direct from genuine title holders in Ile-Ife, Osogbo, and Lekki.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:text-emerald-800 transition group"
          >
            <span>View All Available Properties</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </Link>
        </div>

        {properties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
            <Building className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">Properties are loading...</h3>
            <p className="text-xs text-slate-500 mt-1">Browse our full catalog in the listings tab.</p>
            <Link
              href="/properties"
              className="inline-block mt-4 text-xs font-bold bg-emerald-600 text-white px-4 py-2 rounded-lg"
            >
              Browse Catalog
            </Link>
          </div>
        )}
      </section>

      {/* ─── HOW IT WORKS (FOR LANDLORDS & SEEKERS) ────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Supply Side Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-emerald-500 transition">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full mb-3 border border-emerald-200">
                <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>For Property Owners & Landlords</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 leading-snug">
                Own Land or Apartments in Osun or Lagos?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                List for free with zero upfront charges. Get matched with genuine tenants and buyers. If you are busy, our reps handle document verification and photo taking on WhatsApp.
              </p>

              <div className="grid grid-cols-2 gap-3 my-6 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Free Listing Creation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Private Legal Check</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>On-Site Field Inspection</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Direct Escrow Payout</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/properties/new"
                className="text-center text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl transition shadow"
              >
                Post Your Property Online
              </Link>
              <Link
                href="/properties/new#assisted"
                className="text-center text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 px-5 py-3 rounded-xl transition flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Assisted Desk</span>
              </Link>
            </div>
          </div>

          {/* Demand Side Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-amber-500 transition">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1 rounded-full mb-3 border border-amber-200">
                <Users className="w-3.5 h-3.5 text-amber-600" />
                <span>Property Request Board</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 leading-snug">
                Can&apos;t Find What You Need? Let Landlords Reach You.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Post your target area (e.g. Mayfair, OAU campus axis, or GRA Osogbo) and your budget. Danethicals reps match you directly with owners before the property hits the public market.
              </p>

              {/* Sample Open Requests */}
              <div className="space-y-2.5 my-6">
                {recentRequests.length > 0 ? (
                  recentRequests.map((req) => (
                    <div
                      key={req.id}
                      className="bg-slate-50 rounded-xl p-3 text-xs border border-slate-200 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span className="truncate text-slate-800 font-medium">{req.targetZone}</span>
                      </div>
                      <span className="font-bold text-amber-700 shrink-0 ml-2">
                        ₦{(req.budgetMax / 1000).toFixed(0)}k budget
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-500">
                    Active seekers are matching daily on our board.
                  </div>
                )}
              </div>
            </div>

            <Link
              href="/requests"
              className="text-center text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 px-5 py-3 rounded-xl transition shadow"
            >
              Post a Free Property Request
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CONSTRUCTION PORTAL TEASER ───────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
              <Hammer className="w-3.5 h-3.5 text-emerald-400" />
              <span>Integrated Construction & Engineering Desk</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              Bought Land? Build with Confidence in Escrow Tranches
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Never get scammed by rogue site contractors. DELproperties partners with licensed structural engineering affiliates in Lagos & Osun. Project funds stay safely in escrow and are released in stages: Foundation → Lintel → Roofing → Finishing.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-emerald-200 pt-1">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>3D Architectural Renders</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Student Hostel Blocks</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Perimeter Fencing Quotes</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/construction"
              className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition"
            >
              <Hammer className="w-4 h-4" />
              <span>Interactive Cost Estimator</span>
            </Link>
            <Link
              href="/construction#portfolio"
              className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-slate-700 transition"
            >
              <span>View 3D Completed Builds</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
