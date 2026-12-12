'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getLgasByState, NIGERIA_LOCATIONS } from '@/data/locations';
import { CAMPUS_OPTIONS } from '@/lib/utils';

interface ListingsFiltersProps {
  initialState: string;
  initialLga: string;
  initialCategory: string;
  initialPurpose: string;
  initialPosterType: string;
  initialNearCampus: string;
  initialNegotiable: boolean;
  initialMinPrice?: number;
  initialMaxPrice?: number;
  initialQ: string;
  initialSort: string;
}

export default function ListingsFilters({
  initialState,
  initialLga,
  initialCategory,
  initialPurpose,
  initialPosterType,
  initialNearCampus,
  initialNegotiable,
  initialMinPrice,
  initialMaxPrice,
  initialQ,
  initialSort,
}: ListingsFiltersProps) {
  const router = useRouter();
  const [q, setQ] = useState(initialQ);
  const [state, setState] = useState(initialState);
  const [lga, setLga] = useState(initialLga);
  const [category, setCategory] = useState(initialCategory);
  const [purpose, setPurpose] = useState(initialPurpose);
  const [posterType, setPosterType] = useState(initialPosterType);
  const [nearCampus, setNearCampus] = useState(initialNearCampus);
  const [negotiable, setNegotiable] = useState(initialNegotiable);
  const [minPrice, setMinPrice] = useState(initialMinPrice ? String(initialMinPrice) : '');
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice ? String(initialMaxPrice) : '');
  const [sort, setSort] = useState(initialSort);

  const { lgas, comingSoon } = getLgasByState(state);

  const handleStateChange = (nextState: string) => {
    setState(nextState);
    setLga('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (state) params.set('state', state);
    if (lga && !comingSoon) params.set('lga', lga);
    if (category) params.set('category', category);
    if (purpose) params.set('purpose', purpose);
    if (posterType) params.set('posterType', posterType);
    if (nearCampus) params.set('nearCampus', nearCampus);
    if (negotiable) params.set('negotiable', 'true');
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (sort && sort !== 'newest') params.set('sort', sort);
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Keyword
          </label>
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Landmark, title..."
            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-700"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            State
          </label>
          <select
            value={state}
            onChange={(e) => handleStateChange(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-700"
          >
            {NIGERIA_LOCATIONS.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name} {s.lgas.length === 0 ? '(Coming soon)' : ''}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            LGA
          </label>
          <select
            value={lga}
            onChange={(e) => setLga(e.target.value)}
            disabled={comingSoon}
            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-700 disabled:opacity-60"
          >
            {comingSoon ? (
              <option value="">Coming soon</option>
            ) : (
              <>
                <option value="">All LGAs</option>
                {lgas.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </>
            )}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Category &amp; Purpose
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-2 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            >
              <option value="">All</option>
              <option value="house">House</option>
              <option value="room">Room</option>
              <option value="land">Land</option>
              <option value="other">Other</option>
            </select>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full px-2 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            >
              <option value="">Rent/Sale</option>
              <option value="rent">Rent</option>
              <option value="sale">Sale</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Near Campus &amp; Poster
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              value={nearCampus}
              onChange={(e) => setNearCampus(e.target.value)}
              className="w-full px-2 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            >
              <option value="">Any Campus</option>
              {CAMPUS_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={posterType}
              onChange={(e) => setPosterType(e.target.value)}
              className="w-full px-2 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            >
              <option value="">Owner/Agent</option>
              <option value="owner">Owner</option>
              <option value="agent">Agent</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Price Range (₦)
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <input
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min ₦"
              className="w-full px-2 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max ₦"
              className="w-full px-2 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200/70">
        <div className="flex items-center gap-4 flex-wrap">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={negotiable}
              onChange={(e) => setNegotiable(e.target.checked)}
              className="rounded border-slate-300 text-brand-700 focus:ring-brand-700"
            />
            <span>Negotiable only</span>
          </label>

          <div className="inline-flex items-center gap-2 text-xs text-slate-600">
            <span>Sort:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Lowest Price</option>
              <option value="price_desc">Highest Price</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-xs font-semibold transition"
        >
          Apply Filters
        </button>
      </div>
    </form>
  );
}
