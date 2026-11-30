'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import { NIGERIAN_STATES, getLgasForState } from '@/lib/locations-data';

export default function SearchHero() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('RENT');
  const [selectedState, setSelectedState] = useState('osun');
  const [selectedLga, setSelectedLga] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPoster, setSelectedPoster] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const lgas = getLgasForState(selectedState);

  const handleStateChange = (stateCode) => {
    setSelectedState(stateCode);
    setSelectedLga('');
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
    <div className="w-full max-w-4xl mx-auto">
      {/* Category Tabs */}
      <div className="flex items-center gap-1 mb-2">
        <button
          type="button"
          onClick={() => setActiveTab('RENT')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'RENT'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          For Rent
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('SALE')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'SALE'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          For Sale
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('ALL')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'ALL'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          All Listings
        </button>
      </div>

      {/* Main Filter Container */}
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-4 sm:p-5 text-slate-800 text-left">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* 1. State */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                State
              </label>
              <div className="relative">
                <select
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:bg-white focus:outline-none appearance-none transition"
                >
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name} {st.isAnchor ? '(Active)' : ''}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* 2. LGA */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Area / LGA
              </label>
              <div className="relative">
                <select
                  value={selectedLga}
                  onChange={(e) => setSelectedLga(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:bg-white focus:outline-none appearance-none transition"
                >
                  <option value="">All LGAs</option>
                  {lgas.map((lga) => (
                    <option key={lga.slug} value={lga.slug}>
                      {lga.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* 3. Property Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Property Type
              </label>
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:bg-white focus:outline-none appearance-none transition"
                >
                  <option value="">All Types</option>
                  <option value="RESIDENTIAL">House / Flat / Duplex</option>
                  <option value="STUDENT_APARTMENT">Room / Student Apartment</option>
                  <option value="LAND">Landed Property</option>
                  <option value="COMMERCIAL">Commercial / Office</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* 4. Listed By */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Listed By
              </label>
              <div className="relative">
                <select
                  value={selectedPoster}
                  onChange={(e) => setSelectedPoster(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:bg-white focus:outline-none appearance-none transition"
                >
                  <option value="">All Listings</option>
                  <option value="OWNER">Direct Owner</option>
                  <option value="AGENT">Verified Agent</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Sub Row: Budget & Submit */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2 w-full sm:w-auto text-xs text-slate-600">
              <span className="font-medium shrink-0">Budget:</span>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none"
              >
                <option value="">Any Price</option>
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
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-sm px-6 py-2.5 rounded-lg shadow-sm transition"
            >
              <Search className="w-4 h-4" />
              <span>Search Properties</span>
            </button>
          </div>
        </form>
      </div>

      {/* Quick Location Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs text-slate-300">
        <span className="text-slate-400">Popular:</span>
        <button
          type="button"
          onClick={() => {
            setSelectedState('osun');
            setSelectedLga('ife-central');
            router.push('/properties?state=osun&lga=ife-central');
          }}
          className="bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded-full border border-slate-700 transition"
        >
          Ife Central (Mayfair / OAU)
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedState('osun');
            setSelectedLga('osogbo');
            router.push('/properties?state=osun&lga=osogbo');
          }}
          className="bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded-full border border-slate-700 transition"
        >
          Osogbo (GRA / Oke-Fia)
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedState('osun');
            setSelectedLga('ede-north');
            router.push('/properties?state=osun&lga=ede-north');
          }}
          className="bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded-full border border-slate-700 transition"
        >
          Ede North
        </button>
      </div>
    </div>
  );
}
