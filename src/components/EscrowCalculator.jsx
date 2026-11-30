'use client';

import { useState } from 'react';
import { ShieldCheck, TrendingDown, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

export default function EscrowCalculator({ initialAmount = 1000000, type = 'RENT' }) {
  const [amount, setAmount] = useState(initialAmount);
  const [dealType, setDealType] = useState(type); // 'RENT' or 'SALE'

  // Calculations
  // Traditional Agent Rates:
  // Rent: 10% Agent + 10% Agreement/Legal + 5% Caution = 25% extra cost
  // Sale: 5% - 10% Agent + 5% Legal = 10% - 15% extra cost
  const traditionalRate = dealType === 'RENT' ? 0.20 : 0.12; // 20% vs 12%
  const traditionalFee = amount * traditionalRate;

  // DELproperties Capped Rate: 5% (Rent) or 6% (Sale)
  const delRate = dealType === 'RENT' ? 0.05 : 0.06;
  const delFee = amount * delRate;

  // Savings
  const totalSavings = traditionalFee - delFee;
  const savingsPercent = Math.round(((traditionalFee - delFee) / traditionalFee) * 100);

  return (
    <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-emerald-500/20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800/60 mb-2">
              <TrendingDown className="w-3.5 h-3.5" />
              <span>Fee Disruption Calculator</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              See How Much You Save With DELproperties
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Say goodbye to inflated 15%–20%+ middleman markups across Osun & Lagos.
            </p>
          </div>

          {/* Deal Type Switcher */}
          <div className="inline-flex p-1 bg-slate-800/80 rounded-xl border border-slate-700/60 self-start sm:self-auto">
            <button
              onClick={() => setDealType('RENT')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                dealType === 'RENT'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Rental Property
            </button>
            <button
              onClick={() => setDealType('SALE')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                dealType === 'SALE'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Land / Home Purchase
            </button>
          </div>
        </div>

        {/* Input Controls */}
        <div className="bg-slate-900/80 rounded-2xl p-4 sm:p-5 border border-slate-800 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
              {dealType === 'RENT' ? 'Annual Rent Amount' : 'Property Purchase Price'}
            </label>
            <span className="text-xl sm:text-2xl font-black text-emerald-400">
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

          {/* Quick preset chips */}
          <div className="flex flex-wrap gap-2 mt-3">
            {(dealType === 'RENT'
              ? [200000, 350000, 600000, 1200000, 2500000]
              : [3000000, 8000000, 15000000, 35000000, 75000000]
            ).map((val) => (
              <button
                key={val}
                onClick={() => setAmount(val)}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-md transition ${
                  amount === val
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                    : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                }`}
              >
                {formatPrice(val)}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Traditional Way */}
          <div className="bg-red-950/30 border border-red-900/40 rounded-2xl p-4 sm:p-5">
            <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wide mb-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Traditional Middle Agent Route</span>
            </div>
            <div className="text-2xl font-black text-red-300">
              {formatPrice(traditionalFee)}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Inflated ~{(traditionalRate * 100).toFixed(0)}% agency, agreement, and caution markups without payment security.
            </p>
            <ul className="text-xs text-slate-400 space-y-1.5 mt-3 pt-3 border-t border-red-900/30">
              <li className="flex items-center gap-2 text-red-300/80">
                <span className="text-red-400">✕</span> Unprotected direct transfer to agent
              </li>
              <li className="flex items-center gap-2 text-red-300/80">
                <span className="text-red-400">✕</span> Ghost/duplicate listings risk
              </li>
              <li className="flex items-center gap-2 text-red-300/80">
                <span className="text-red-400">✕</span> Zero transaction dispute mechanism
              </li>
            </ul>
          </div>

          {/* DELproperties Direct Escrow Way */}
          <div className="bg-emerald-950/50 border border-emerald-500/40 rounded-2xl p-4 sm:p-5 relative shadow-lg shadow-emerald-950/50">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wide mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>DELproperties Escrow Guard</span>
            </div>
            <div className="text-2xl font-black text-emerald-300">
              {formatPrice(delFee)}
            </div>
            <p className="text-xs text-emerald-200/80 mt-1">
              Transparent {(delRate * 100).toFixed(0)}% direct rate with 100% escrow protection until sign-off.
            </p>
            <ul className="text-xs text-slate-300 space-y-1.5 mt-3 pt-3 border-t border-emerald-800/40">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Funds released only upon key handover & legal check</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>100% Direct Owner verified inventory</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Paystack & Flutterwave multi-channel gateway</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Total Savings Highlight Banner */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-emerald-100">
              Your Pocket Savings
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white">
              {formatPrice(totalSavings)}
              <span className="text-sm font-semibold text-emerald-100 ml-2">
                ({savingsPercent}% saved!)
              </span>
            </div>
          </div>

          <Link
            href="/properties"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-emerald-900 font-extrabold text-sm px-6 py-3 rounded-xl hover:bg-emerald-50 transition shadow-md active:scale-95 shrink-0"
          >
            <span>Explore Verified Properties</span>
            <ArrowRight className="w-4 h-4 text-emerald-800" />
          </Link>
        </div>
      </div>
    </div>
  );
}
