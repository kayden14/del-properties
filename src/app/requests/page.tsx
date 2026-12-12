'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getLgasByState, NIGERIA_LOCATIONS } from '@/data/locations';
import { CAMPUS_OPTIONS } from '@/lib/utils';
import type { ListingCategory, ListingPurpose } from '@/types/database';

export default function RequestPropertyPage() {
  const [requesterName, setRequesterName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<ListingCategory>('room');
  const [purpose, setPurpose] = useState<ListingPurpose>('rent');
  const [state, setState] = useState('Osun');
  const [lga, setLga] = useState('Ife Central');
  const [maxBudget, setMaxBudget] = useState('');
  const [nearCampus, setNearCampus] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { lgas, comingSoon } = getLgasByState(state);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      const { error } = await supabase.from('property_requests').insert({
        user_id: auth.user?.id ?? null,
        requester_name: requesterName.trim(),
        phone: phone.trim(),
        category,
        purpose,
        state,
        lga: lga || 'Any',
        max_budget: maxBudget ? Number(maxBudget) : null,
        near_campus: nearCampus || null,
        notes: notes.trim() || null,
      });

      if (error) throw error;
      toast.success('Request submitted! Our team tracks demand by LGA.');
      setNotes('');
      setMaxBudget('');
    } catch {
      toast.error('Could not submit request right now');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Request a Property</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Can&apos;t find what you need? Tell us your target LGA and budget so verified owners and agents can match you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
            <input
              type="text"
              required
              value={requesterName}
              onChange={(e) => setRequesterName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="08012345678"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ListingCategory)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="house">House</option>
              <option value="room">Room</option>
              <option value="land">Land</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Purpose *</label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value as ListingPurpose)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="rent">Rent</option>
              <option value="sale">Buy</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">State *</label>
            <select
              value={state}
              onChange={(e) => {
                setState(e.target.value);
                setLga(getLgasByState(e.target.value).lgas[0] || '');
              }}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
            >
              {NIGERIA_LOCATIONS.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">LGA *</label>
            <select
              value={lga}
              onChange={(e) => setLga(e.target.value)}
              disabled={comingSoon}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white disabled:opacity-60"
            >
              {comingSoon ? (
                <option value="">Coming soon</option>
              ) : (
                lgas.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Max Budget (₦)</label>
            <input
              type="number"
              value={maxBudget}
              onChange={(e) => setMaxBudget(e.target.value)}
              placeholder="250000"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Near Campus (Optional)</label>
            <select
              value={nearCampus}
              onChange={(e) => setNearCampus(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="">Any</option>
              {CAMPUS_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Notes</label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Preferred landmark, number of rooms, move-in date..."
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition flex items-center justify-center gap-2"
        >
          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit Property Request'}
        </button>
      </form>
    </div>
  );
}
