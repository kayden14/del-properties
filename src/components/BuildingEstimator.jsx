'use client';

import { useState } from 'react';
import { Hammer, Calculator, FileText, CheckCircle2, Building2, Send, Info } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function BuildingEstimator({ onQuoteSubmitted }) {
  const [projectType, setProjectType] = useState('BUNGALOW');
  const [unitCount, setUnitCount] = useState(150); // sqm or linear meters
  const [finishQuality, setFinishQuality] = useState('STANDARD'); // STANDARD, PREMIUM, LUXURY
  const [targetLocation, setTargetLocation] = useState('Ile-Ife, Osun State');

  // Modal for quote submission
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Realistic Nigerian 2024-2026 Construction Base Rates per sqm (or linear meter for fencing)
  const baseRates = {
    BUNGALOW: {
      name: 'Modern 3-4 Bed Bungalow',
      unitLabel: 'sqm floor area',
      defaultUnits: 150,
      rates: { STANDARD: 45000, PREMIUM: 65000, LUXURY: 90000 },
      description: 'Ideal for residential housing in Ile-Ife, Osogbo, and Ede.',
    },
    DUPLEX: {
      name: '4-5 Bed Detached/Semi Duplex',
      unitLabel: 'sqm floor area',
      defaultUnits: 250,
      rates: { STANDARD: 65000, PREMIUM: 95000, LUXURY: 140000 },
      description: 'High-yield residential property in Lekki-Ajah or GRA Osogbo.',
    },
    STUDENT_HOSTEL: {
      name: 'Student Hostel Block (12-24 Rooms)',
      unitLabel: 'sqm floor area',
      defaultUnits: 300,
      rates: { STANDARD: 38000, PREMIUM: 55000, LUXURY: 75000 },
      description: 'High-demand student housing along OAU Ile-Ife or Poly Ede corridors.',
    },
    PERIMETER_FENCING: {
      name: 'Estate / Plot Perimeter Fencing',
      unitLabel: 'linear meters of perimeter',
      defaultUnits: 120, // 1 plot is approx 120m perimeter (60x120 ft)
      rates: { STANDARD: 18000, PREMIUM: 28000, LUXURY: 40000 },
      description: 'Secure your land immediately with foundation, sandcrete blocks & gate.',
    },
    COMMERCIAL: {
      name: 'Commercial Plaza / Shopping Complex',
      unitLabel: 'sqm floor area',
      defaultUnits: 200,
      rates: { STANDARD: 50000, PREMIUM: 75000, LUXURY: 110000 },
      description: 'Retail stores and offices suited for commercial axes like Lagere, Ile-Ife.',
    },
  };

  const selectedConfig = baseRates[projectType] || baseRates.BUNGALOW;
  const ratePerUnit = selectedConfig.rates[finishQuality];
  const estimatedCost = ratePerUnit * unitCount;

  // Danethicals Escrow Guard Tranche Breakdown
  const tranches = [
    {
      stage: 'Tranche 1: Substructure / Foundation',
      percent: 25,
      amount: estimatedCost * 0.25,
      desc: 'Setting out, excavation, blinding, foundation footing, German floor casting.',
    },
    {
      stage: 'Tranche 2: Superstructure & Lintel Beam',
      percent: 35,
      amount: estimatedCost * 0.35,
      desc: 'Block laying to lintel level, columns casting, beam reinforcement, curing.',
    },
    {
      stage: 'Tranche 3: Roofing & Carcass Sealing',
      percent: 20,
      amount: estimatedCost * 0.20,
      desc: 'Hardwood timber roof trusses, aluminum/stone-coated roofing sheets, facia.',
    },
    {
      stage: 'Tranche 4: MEP, Plastering & Finishing',
      percent: 20,
      amount: estimatedCost * 0.20,
      desc: 'Electrical piping, plumbing, internal/external plastering, tiles, painting, fittings.',
    },
  ];

  const handleProjectTypeChange = (type) => {
    setProjectType(type);
    setUnitCount(baseRates[type].defaultUnits);
  };

  const handleSubmitQuote = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/construction/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectType,
          landSize: `${unitCount} ${selectedConfig.unitLabel}`,
          location: targetLocation,
          budget: estimatedCost,
          timeline: '1-3 Months',
          description: `Finish Quality: ${finishQuality}. Notes: ${notes}`,
          estimatedCost,
          guestName,
          guestPhone,
          guestEmail,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit quote request');
      }

      toast.success('Your formal quote request has been sent to Danethicals Engineering partners!');
      setShowQuoteModal(false);
      setNotes('');
      if (onQuoteSubmitted) onQuoteSubmitted();
    } catch (err) {
      toast.error(err.message || 'Error sending quote request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden" id="estimator">
      {/* Top Header */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800/60 mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Interactive Building Cost Estimator</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Plan Your Build with Verified Cost Realities
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Backed by Danethicals Limited and our partner Lagos & Osun structural engineering firm. Complete milestone-based tranche execution with Escrow Guard protection.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-800/80 p-3 rounded-2xl border border-slate-700 shrink-0">
            <Building2 className="w-8 h-8 text-emerald-400" />
            <div className="text-xs">
              <p className="font-bold text-white">Partner Construction Firm</p>
              <p className="text-slate-400">Lagos & Ile-Ife Structural Team</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {/* Step 1: Select Project Type */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2.5">
            1. Select Project Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {Object.entries(baseRates).map(([key, config]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleProjectTypeChange(key)}
                className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                  projectType === key
                    ? 'border-emerald-600 bg-emerald-50/80 text-emerald-950 ring-2 ring-emerald-500/20 font-bold'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/50 text-slate-700'
                }`}
              >
                <span className="text-xs">{config.name}</span>
                <span className="text-[10px] text-slate-500 mt-1">{config.unitLabel}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Dimensions & Quality */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Size ({selectedConfig.unitLabel})
              </label>
              <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                {unitCount} {selectedConfig.unitLabel.split(' ')[0]}
              </span>
            </div>
            <input
              type="range"
              min={projectType === 'PERIMETER_FENCING' ? 30 : 50}
              max={projectType === 'PERIMETER_FENCING' ? 500 : 1000}
              step={10}
              value={unitCount}
              onChange={(e) => setUnitCount(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <p className="text-[11px] text-slate-500 mt-2">
              {projectType === 'PERIMETER_FENCING'
                ? 'Standard 1 plot (60x120ft) has ~110m - 120m perimeter.'
                : 'Typical 3-bed bungalow is 140–180 sqm; 2-storey hostel is 250–400 sqm.'}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              Finish Quality Tier
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'STANDARD', label: 'Standard', desc: 'Durable finish' },
                { id: 'PREMIUM', label: 'Premium', desc: 'Modern POP/Tiles' },
                { id: 'LUXURY', label: 'Luxury', desc: 'Smart/Granite' },
              ].map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setFinishQuality(tier.id)}
                  className={`py-2 px-2 rounded-lg text-center border text-xs transition ${
                    finishQuality === tier.id
                      ? 'border-emerald-600 bg-emerald-600 text-white font-bold shadow-sm'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <p>{tier.label}</p>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              Rate: ~{formatPrice(ratePerUnit)} per {selectedConfig.unitLabel.split(' ')[0]}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              Target Project Location
            </label>
            <select
              value={targetLocation}
              onChange={(e) => setTargetLocation(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            >
              <option value="Ile-Ife, Osun State">Ile-Ife, Osun State</option>
              <option value="Osogbo, Osun State">Osogbo, Osun State</option>
              <option value="Ede, Osun State">Ede, Osun State</option>
              <option value="Ilesa, Osun State">Ilesa, Osun State</option>
              <option value="Lekki Phase 1 / 2, Lagos">Lekki Phase 1 / 2, Lagos</option>
              <option value="Ajah / Sangotedo, Lagos">Ajah / Sangotedo, Lagos</option>
            </select>
            <p className="text-[11px] text-slate-500 mt-2">
              Includes logistics and verified local material mobilization.
            </p>
          </div>
        </div>

        {/* Preliminary Cost Summary */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 rounded-2xl p-6 border border-emerald-200/80 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Preliminary Budget Estimate
              </span>
              <div className="text-3xl sm:text-4xl font-black text-emerald-950 mt-1">
                {formatPrice(estimatedCost)}
                <span className="text-sm font-medium text-slate-500 ml-2">
                  (±8% market variance)
                </span>
              </div>
              <p className="text-xs text-emerald-900 mt-1">
                For {unitCount} {selectedConfig.unitLabel} • {selectedConfig.name} • {finishQuality} Finish in {targetLocation}
              </p>
            </div>

            <button
              onClick={() => setShowQuoteModal(true)}
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-emerald-700/20 transition active:scale-95"
            >
              <FileText className="w-4 h-4" />
              <span>Request Formal Architectural Quote</span>
            </button>
          </div>
        </div>

        {/* Milestone Tranche Schedule (Escrow Guard Compatible) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Milestone-Based Escrow Tranche Schedule</span>
            </h4>
            <span className="text-xs text-slate-500">Funds released strictly on physical verification</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {tranches.map((tranche, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:border-emerald-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span className="text-emerald-700">{tranche.percent}% Payout</span>
                    <span className="text-slate-400">Stage {idx + 1}</span>
                  </div>
                  <h5 className="font-bold text-slate-800 text-xs mb-1.5">{tranche.stage}</h5>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-3">{tranche.desc}</p>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <span className="text-xs text-slate-400 block">Tranche Value:</span>
                  <span className="text-sm font-black text-slate-900">
                    {formatPrice(tranche.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quote Submission Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-emerald-100 relative max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Request Formal Construction Quote
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Danethicals partner engineers will review your specs and send a detailed Bill of Quantities (BOQ).
            </p>

            <form onSubmit={handleSubmitQuote} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name / Entity
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Dr. Olumide Adeleke"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="08012345678"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Land Status & Site Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Land already acquired in Mayfair Ile-Ife with Survey. Need architectural drawings and 3D renders."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Project:</span>
                  <span className="font-semibold text-slate-800">{selectedConfig.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Estimated Value:</span>
                  <span className="font-black text-emerald-700">{formatPrice(estimatedCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Location:</span>
                  <span className="font-semibold text-slate-800">{targetLocation}</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowQuoteModal(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Submitting...' : 'Send Quote Request'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
