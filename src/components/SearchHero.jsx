'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  MapPin,
  Home,
  ShieldCheck,
  Briefcase,
  Layers,
  ChevronDown,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react';
import { NIGERIAN_STATES, getLgasForState } from '@/lib/locations-data';

export default function SearchHero() {
  const router = useRouter();

  // Active Tab: RENT, SALE, ALL
  const [activeTab, setActiveTab] = useState('RENT');
  const [selectedState, setSelectedState] = useState('osun');
  const [selectedLga, setSelectedLga] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPoster, setSelectedPoster] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const lgas = getLgasForState(selectedState);

  const handleStateChange = (stateCode) => {
    setSelectedState(stateCode);
    setSelectedLga(''); // Reset LGA on state change
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();

    if (activeTab && activeTab !== 'ALL') {
      params.set('type', activeTab);
    }
    if (selectedState) {
      params.set('state', selectedState);
    }
    if (selectedLga) {
      params.set('lga', selectedLga);
    }
    if (selectedCategory) {
      params.set('category', selectedCategory);
    }
    if (selectedPoster) {
      params.set('posterType', selectedPoster);
    }
    if (maxPrice) {
      params.set('maxPrice', maxPrice);
    }

    router.push(`/properties?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Category Tabs: Like MyHomesNG but cleaner and responsive */}
      <div className="flex items-center gap-1.5 sm:gap-2 mb-3 overflow-x-auto scrollbar-none pb-1">
        <button
          type="button"
          onClick={() => setActiveTab('RENT')}
          className={`px-4 sm:px-6 py-2.5 rounded-t-xl sm:rounded-xl text-xs sm:text-sm font-black transition flex items-center gap-2 ${
            activeTab === 'RENT'
              ? 'bg-white text-emerald-800 shadow-md border-t-2 border-emerald-600'
              : 'bg-emerald-950/70 text-emerald-200 hover:bg-emerald-900/80 hover:text-white'
          }`}
        >
          <span>For Rent (House &amp; Room)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('SALE')}
          className={`px-4 sm:px-6 py-2.5 rounded-t-xl sm:rounded-xl text-xs sm:text-sm font-black transition flex items-center gap-2 ${
            activeTab === 'SALE'
              ? 'bg-white text-emerald-800 shadow-md border-t-2 border-emerald-600'
              : 'bg-emerald-950/70 text-emerald-200 hover:bg-emerald-900/80 hover:text-white'
          }`}
        >
          <span>For Sale (House &amp; Land)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('ALL')}
          className={`px-4 sm:px-6 py-2.5 rounded-t-xl sm:rounded-xl text-xs sm:text-sm font-black transition flex items-center gap-2 ${
            activeTab === 'ALL'
              ? 'bg-white text-emerald-800 shadow-md border-t-2 border-emerald-600'
              : 'bg-emerald-950/70 text-emerald-200 hover:bg-emerald-900/80 hover:text-white'
          }`}
        >
          <span>All Properties</span>
        </button>
      </div>

      {/* Main Search Filter Box */}
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 border border-slate-200/90 text-slate-800 text-left">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* 1. STATE SELECTOR */}
            <div className="p-3 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200 transition">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                1. Select State
              </label>
              <select
                value={selectedState}
                onChange={(e) => handleStateChange(e.target.value)}
                className="w-full text-xs sm:text-sm font-bold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
              >
                {NIGERIAN_STATES.map((st) => (
                  <option key={st.code} value={st.code}>
                    {st.name} {st.isAnchor ? '⭐️ (Active)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. LOCAL GOVERNMENT AREA (LGA) SELECTOR */}
            <div className="p-3 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200 transition">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                  2. Local Movement (LGA)
                </label>
                {selectedState === 'osun' && (
                  <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                    30 LGAs
                  </span>
                )}
              </div>
              <select
                value={selectedLga}
                onChange={(e) => setSelectedLga(e.target.value)}
                className="w-full text-xs sm:text-sm font-bold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="">All LGAs / Areas</option>
                {lgas.map((lga) => (
                  <option key={lga.slug} value={lga.slug}>
                    {lga.name} ({lga.headquarters})
                  </option>
                ))}
              </select>
            </div>

            {/* 3. PROPERTY TYPE (Land, House, Room, Commercial) */}
            <div className="p-3 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200 transition">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                3. Property Type
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full text-xs sm:text-sm font-bold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="">All Types (House, Land, Room)</option>
                <option value="RESIDENTIAL">🏡 House (Duplex / Flat / Bungalow)</option>
                <option value="STUDENT_APARTMENT">🚪 Room (Self-Contain / Student Hostel)</option>
                <option value="LAND">📜 Land (With Survey / C of O)</option>
                <option value="COMMERCIAL">🏬 Commercial (Shop / Office)</option>
              </select>
            </div>

            {/* 4. POSTER TYPE (Direct Owner vs Agent) */}
            <div className="p-3 bg-emerald-50/70 hover:bg-emerald-50 rounded-2xl border border-emerald-200 transition">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 mb-1">
                4. Listed By (Poster Tag)
              </label>
              <select
                value={selectedPoster}
                onChange={(e) => setSelectedPoster(e.target.value)}
                className="w-full text-xs sm:text-sm font-black text-emerald-950 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="">All Listings (Owner &amp; Agent)</option>
                <option value="OWNER">🏷️ Posted by Direct Owner Only (0% Agent Fee)</option>
                <option value="AGENT">👔 Posted by Verified Agent</option>
              </select>
            </div>
          </div>

          {/* Quick Sub-Bar: Price filter & Search Submit */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2 w-full sm:w-auto text-xs text-slate-500">
              <span className="font-semibold shrink-0">Max Budget:</span>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none"
              >
                <option value="">Any Amount</option>
                <option value="200000">Up to ₦200,000</option>
                <option value="500000">Up to ₦500,000</option>
                <option value="1000000">Up to ₦1,000,000</option>
                <option value="5000000">Up to ₦5,000,000</option>
                <option value="20000000">Up to ₦20,000,000</option>
                <option value="100000000">Up to ₦100,000,000+</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm px-8 py-3.5 rounded-xl shadow-lg shadow-emerald-700/25 transition active:scale-95"
            >
              <Search className="w-4 h-4" />
              <span>Search Available Properties</span>
            </button>
          </div>
        </form>
      </div>

      {/* Popular LGA Quick-Click Chips for Osun State */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
        <span className="text-emerald-200 font-bold">Popular Osun LGAs:</span>
        <button
          type="button"
          onClick={() => {
            setSelectedState('osun');
            setSelectedLga('ife-central');
            router.push('/properties?state=osun&lga=ife-central');
          }}
          className="bg-emerald-950/80 hover:bg-emerald-800 text-emerald-200 hover:text-white px-3 py-1 rounded-full border border-emerald-800 transition"
        >
          📍 Ife Central (Mayfair / OAU)
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedState('osun');
            setSelectedLga('ife-east');
            router.push('/properties?state=osun&lga=ife-east');
          }}
          className="bg-emerald-950/80 hover:bg-emerald-800 text-emerald-200 hover:text-white px-3 py-1 rounded-full border border-emerald-800 transition"
        >
          📍 Ife East (Modakeke)
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedState('osun');
            setSelectedLga('osogbo');
            router.push('/properties?state=osun&lga=osogbo');
          }}
          className="bg-emerald-950/80 hover:bg-emerald-800 text-emerald-200 hover:text-white px-3 py-1 rounded-full border border-emerald-800 transition"
        >
          📍 Osogbo (GRA / Oke-Fia)
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedState('osun');
            setSelectedLga('ede-north');
            router.push('/properties?state=osun&lga=ede-north');
          }}
          className="bg-emerald-950/80 hover:bg-emerald-800 text-emerald-200 hover:text-white px-3 py-1 rounded-full border border-emerald-800 transition"
        >
          📍 Ede North (Poly Axis)
        </button>
      </div>
    </div>
  );
}
