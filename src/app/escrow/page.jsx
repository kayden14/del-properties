'use client';

import { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  Building,
  KeyRound,
  FileCheck2,
  Hammer,
  CreditCard,
  Search,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import EscrowCalculator from '@/components/EscrowCalculator';
import toast from 'react-hot-toast';

export default function EscrowPage() {
  const [lookupRef, setLookupRef] = useState('');
  const [lookupResult, setLookupResult] = useState(null);
  const [lookingUp, setLookingUp] = useState(false);

  // New Escrow Initiation Form
  const [escrowType, setEscrowType] = useState('RENTAL');
  const [amount, setAmount] = useState('500000');
  const [sellerEmail, setSellerEmail] = useState('');
  const [initiating, setInitiating] = useState(false);

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!lookupRef) return;
    setLookingUp(true);
    setLookupResult(null);

    try {
      const res = await fetch(`/api/escrow?ref=${lookupRef.trim()}`);
      if (!res.ok) throw new Error('Transaction not found');
      const data = await res.json();
      setLookupResult(data.escrow);
    } catch (err) {
      toast.error('No escrow deal found with this reference');
    } finally {
      setLookingUp(false);
    }
  };

  const handleInitiate = async (e) => {
    e.preventDefault();
    setInitiating(true);
    try {
      const res = await fetch('/api/escrow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: escrowType,
          totalAmount: Number(amount),
          sellerEmail,
          paymentGateway: 'PAYSTACK',
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to initiate escrow');
      }

      const data = await res.json();
      toast.success(`Escrow initialized! Ref: ${data.escrow.reference}`);
      setLookupRef(data.escrow.reference);
      setLookupResult(data.escrow);
    } catch (err) {
      toast.error(err.message || 'Error creating escrow');
    } finally {
      setInitiating(false);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      {/* ─── HERO SECTION ─────────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Danethicals Financial Protection</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            The Danethicals Escrow Guard
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Eliminating real estate fraud across Osun State and Lagos. Funds remain locked securely in our licensed escrow accounts until physical key handover, survey confirmation, or structural milestone sign-off.
          </p>

          {/* Quick Lookup Bar */}
          <div className="pt-6 max-w-md mx-auto">
            <form onSubmit={handleLookup} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter Escrow Ref (e.g. DEL-...)"
                value={lookupRef}
                onChange={(e) => setLookupRef(e.target.value)}
                className="flex-1 px-4 py-2.5 text-xs rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 uppercase font-mono"
              />
              <button
                type="submit"
                disabled={lookingUp}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 disabled:opacity-50 shrink-0"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{lookingUp ? 'Checking...' : 'Track Deal'}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ─── LOOKUP RESULT CARD (IF FOUND) ────────────────────────── */}
      {lookupResult && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-500 shadow-xl space-y-4 fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Escrow Reference
                </span>
                <h3 className="font-mono font-black text-lg text-slate-900">
                  {lookupResult.reference}
                </h3>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 uppercase">
                {lookupResult.status}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block mb-0.5">Deal Type</span>
                <span className="font-bold text-slate-800">{lookupResult.type}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block mb-0.5">Total Amount</span>
                <span className="font-black text-emerald-700">{formatPrice(lookupResult.totalAmount)}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block mb-0.5">Platform Fee</span>
                <span className="font-bold text-slate-800">{formatPrice(lookupResult.platformFee)}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block mb-0.5">Gateway</span>
                <span className="font-bold text-slate-800">{lookupResult.paymentGateway || 'Paystack'}</span>
              </div>
            </div>

            {/* Milestones list */}
            {lookupResult.milestones && lookupResult.milestones.length > 0 && (
              <div className="pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Securitized Milestones
                </h4>
                <div className="space-y-2">
                  {lookupResult.milestones.map((m, idx) => (
                    <div
                      key={m.id || idx}
                      className="p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className={`w-4 h-4 ${m.status === 'RELEASED' ? 'text-emerald-600' : 'text-slate-400'}`} />
                        <span className="font-semibold text-slate-800">{m.title}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-slate-900 block">{formatPrice(m.amount)}</span>
                        <span className="text-[10px] text-slate-500 uppercase">{m.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ─── THREE CORE SECURITIZATION PILLARS ─────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Three Pillars of Real Estate Securitization
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Tailored protections designed specifically for the dynamics of the Nigerian property market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: Rental Securitization */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                1. Rental Securitization
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Locks tenant deposits and annual rents in escrow until key delivery, physical inspection sign-off, and tenancy contract verification.
              </p>
              <ul className="text-xs text-slate-600 space-y-2 mt-4 pt-4 border-t border-slate-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Protects students and families from fake caretakers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>48-hour dispute inspection window before payout</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Pillar 2: Land Tranche Releases */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mb-4">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                2. Land Tranche Releases
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Milestone-based payment releases upon independent survey confirmation, land registry search, and official deed execution.
              </p>
              <ul className="text-xs text-slate-600 space-y-2 mt-4 pt-4 border-t border-slate-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Tranche 1: Boundary & Beacon Survey confirmation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Tranche 2: Deed of Assignment & sign-off</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Pillar 3: Construction Tranches */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                <Hammer className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                3. Construction Tranches
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Project funds released to partner construction firms in verified engineering stages (Foundation → Lintel → Roofing → MEP).
              </p>
              <ul className="text-xs text-slate-600 space-y-2 mt-4 pt-4 border-t border-slate-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Physical engineer site inspection before release</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Zero contractor absconding risk</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── INITIATE NEW ESCROW DEAL FORM ─────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl">
          <div className="flex items-center gap-2.5 mb-2 text-emerald-800">
            <Lock className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-black text-slate-900">
              Initiate a Direct Escrow Transaction
            </h3>
          </div>
          <p className="text-xs text-slate-500 mb-6">
            Lock agreement funds with Danethicals Escrow Guard. Both parties receive unique signing and milestone sign-off links.
          </p>

          <form onSubmit={handleInitiate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Transaction Type
                </label>
                <select
                  value={escrowType}
                  onChange={(e) => setEscrowType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="RENTAL">Rental Lease (Key Delivery Escrow)</option>
                  <option value="LAND_PURCHASE">Land Purchase (Milestone Tranches)</option>
                  <option value="CONSTRUCTION">Construction Project (Stage Tranches)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Transaction Amount (₦ Naira)
                </label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-bold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                Property Owner / Landlord Email
              </label>
              <input
                type="email"
                required
                value={sellerEmail}
                onChange={(e) => setSellerEmail(e.target.value)}
                placeholder="landlord@example.com"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
              <div>
                <span className="font-bold block">DELproperties Escrow Fee (5% Capped):</span>
                <span className="text-slate-500 text-[11px]">Payable upon deal creation</span>
              </div>
              <span className="text-base font-black text-emerald-950">
                {formatPrice(Number(amount) * 0.05)}
              </span>
            </div>

            <button
              type="submit"
              disabled={initiating}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-700/20 transition active:scale-95 disabled:opacity-50"
            >
              {initiating ? 'Initializing Escrow Gateway...' : 'Initialize Escrow & Generate Reference'}
            </button>
          </form>
        </div>
      </section>

      {/* ─── LIVE CALCULATOR EMBED ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EscrowCalculator />
      </section>
    </div>
  );
}
