'use client';

import { useState } from 'react';
import { TrendingDown, ShieldCheck } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

export default function EscrowCalculator({ initialAmount = 1000000, type = 'RENT' }) {
  const [amount, setAmount] = useState(initialAmount);
  const [dealType, setDealType] = useState(type); // 'RENT' or 'SALE'

  const traditionalRate = dealType === 'RENT' ? 0.20 : 0.10;
  const traditionalFee = amount * traditionalRate;

  const delRate = dealType === 'RENT' ? 0.05 : 0.05;
  const delFee = amount * delRate;

  const totalSavings = traditionalFee - delFee;

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block mb-1">
            Fee Estimator
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Direct Transaction Savings
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Compare capped 5% escrow platform rates against standard 20% agency fees.
          </p>
        </div>

        {/* Switcher */}
        <div className="inline-flex p-1 bg-slate-800 rounded-lg border border-slate-700 self-start sm:self-auto">
          <button
            onClick={() => setDealType('RENT')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
              dealType === 'RENT'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Rental
          </button>
          <button
            onClick={() => setDealType('SALE')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
              dealType === 'SALE'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Purchase / Sale
          </button>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="bg-slate-800/60 rounded-xl p-4 sm:p-5 border border-slate-700/80 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-slate-300">
            {dealType === 'RENT' ? 'Annual Rent' : 'Property Value'}
          </span>
          <span className="text-xl sm:text-2xl font-bold text-emerald-400">
            {formatPrice(amount)}
          </span>
        </div>

        <input
          type="range"
          min={dealType === 'RENT' ? 100000 : 1000000}
          max={dealType === 'RENT' ? 5000000 : 100000000}
          step={dealType === 'RENT' ? 50000 : 500000}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />

        {/* Presets */}
        <div className="flex flex-wrap gap-2 mt-3">
          {(dealType === 'RENT'
            ? [250000, 500000, 1000000, 2000000]
            : [3000000, 10000000, 25000000, 50000000]
          ).map((val) => (
            <button
              key={val}
              onClick={() => setAmount(val)}
              className={`text-xs px-2.5 py-1 rounded border transition ${
                amount === val
                  ? 'bg-emerald-700/30 text-emerald-300 border-emerald-500/50'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              {formatPrice(val)}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">
            Typical Agency Cost ({dealType === 'RENT' ? '20%' : '10%'})
          </span>
          <span className="text-lg font-bold text-slate-300">
            {formatPrice(traditionalFee)}
          </span>
          <p className="text-[11px] text-slate-500 mt-1">
            Agency, agreement, and inspection fees.
          </p>
        </div>

        <div className="bg-slate-800/40 rounded-xl p-4 border border-emerald-800/50">
          <span className="text-xs text-emerald-400 block mb-1">
            DELproperties Platform Fee (5%)
          </span>
          <span className="text-lg font-bold text-white">
            {formatPrice(delFee)}
          </span>
          <p className="text-[11px] text-emerald-400/80 mt-1">
            Includes Escrow Guard &amp; digital agreement.
          </p>
        </div>

        <div className="bg-emerald-950/60 rounded-xl p-4 border border-emerald-600/40 flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium text-emerald-300 block mb-1">
              Estimated Total Savings
            </span>
            <span className="text-xl font-bold text-emerald-400">
              {formatPrice(totalSavings)}
            </span>
          </div>
          <Link
            href="/properties"
            className="mt-3 text-center text-xs font-semibold bg-emerald-700 hover:bg-emerald-600 text-white py-1.5 px-3 rounded transition"
          >
            Explore Listings
          </Link>
        </div>
      </div>
    </div>
  );
}
