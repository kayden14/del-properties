'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { getLgasByState, NIGERIA_LOCATIONS } from '@/data/locations';
import { CAMPUS_OPTIONS } from '@/lib/utils';

export default function HeroSearch() {
  const router = useRouter();
  const [purpose, setPurpose] = useState<'rent' | 'sale' | ''>('rent');
  const [state, setState] = useState('Osun');
  const [lga, setLga] = useState('');
  const [category, setCategory] = useState('');
  const [nearCampus, setNearCampus] = useState('');

  const { lgas, comingSoon } = getLgasByState(state);

  const handleStateChange = (newState: string) => {
    setState(newState);
    setLga('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (purpose) params.set('purpose', purpose);
    if (state) params.set('state', state);
    if (lga) params.set('lga', lga);
    if (category) params.set('category', category);
    if (nearCampus) params.set('nearCampus', nearCampus);
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Purpose Tabs */}
      <div className="flex items-center gap-1.5 mb-2">
        {[
          { value: 'rent', label: 'For Rent' },
          { value: 'sale', label: 'For Sale' },
          { value: '', label: 'All Properties' },
        ].map((tab) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => setPurpose(tab.value as 'rent' | 'sale' | '')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              purpose === tab.value
                ? 'bg-white text-slate-900 shadow-sm'
                : 'bg-brand-900/70 text-brand-100 hover:bg-brand-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl border border-slate-200 p-4 sm:p-5 text-left"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* State */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              State
            </label>
            <select
              value={state}
              onChange={(e) => handleStateChange(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              {NIGERIA_LOCATIONS.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name} {s.lgas.length === 0 ? '(Coming soon)' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* LGA */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Local Govt Area (LGA)
            </label>
            <select
              value={lga}
              onChange={(e) => setLga(e.target.value)}
              disabled={comingSoon}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-brand-700 disabled:opacity-60"
            >
              {comingSoon ? (
                <option value="">Coming soon</option>
              ) : (
                <>
                  <option value="">All Osun LGAs</option>
                  {lgas.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </>
              )}
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Property Type
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              <option value="">All Categories</option>
              <option value="house">House</option>
              <option value="room">Room / Self-Contain</option>
              <option value="land">Land</option>
              <option value="other">Other (Shop, Office, Warehouse)</option>
            </select>
          </div>

          {/* Near Campus */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Near Campus (Optional)
            </label>
            <select
              value={nearCampus}
              onChange={(e) => setNearCampus(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              <option value="">Any Location</option>
              {CAMPUS_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Showing verified Owner &amp; Agent listings. Always inspect before paying.
          </p>
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>Search Properties</span>
          </button>
        </div>
      </form>
    </div>
  );
}
