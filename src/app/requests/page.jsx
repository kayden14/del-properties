'use client';

import { useState, useEffect } from 'react';
import {
  FileSpreadsheet,
  PlusCircle,
  Search,
  Filter,
  CheckCircle2,
  Sparkles,
  MapPin,
  Send,
  X,
  ShieldCheck,
} from 'lucide-react';
import RequestCard from '@/components/RequestCard';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function RequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  // Post Request Modal
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [reqType, setReqType] = useState('RENT');
  const [reqCategory, setReqCategory] = useState('STUDENT_APARTMENT');
  const [targetZone, setTargetZone] = useState('');
  const [budgetMax, setBudgetMax] = useState('');
  const [bedrooms, setBedrooms] = useState('1');
  const [timeline, setTimeline] = useState('IMMEDIATE');
  const [notes, setNotes] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Match Modal
  const [selectedRequest, setSelectedRequest] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/requests');
      const data = await res.json();
      setRequests(data.requests || []);
    } catch (err) {
      console.error('Failed fetching requests:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    if (!targetZone || !budgetMax) {
      toast.error('Please specify target zone and budget');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionType: reqType,
          category: reqCategory,
          targetZone,
          budgetMax: Number(budgetMax),
          bedrooms: ['RESIDENTIAL', 'STUDENT_APARTMENT'].includes(reqCategory) ? Number(bedrooms) : null,
          timeline,
          additionalNotes: notes,
          guestName: name,
          guestPhone: phone,
          guestEmail: email,
        }),
      });

      if (!res.ok) throw new Error('Failed to post request');

      toast.success('Your property request has been posted to Danethicals Matchmaking desk!');
      setShowModal(false);
      // Reset form
      setTargetZone('');
      setBudgetMax('');
      setNotes('');
      fetchRequests();
    } catch (err) {
      toast.error(err.message || 'Error posting request');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredRequests = requests.filter((r) => {
    if (filterType && r.transactionType !== filterType) return false;
    if (filterCategory && r.category !== filterCategory) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full mb-2">
            <FileSpreadsheet className="w-3.5 h-3.5 text-amber-700" />
            <span>Demand-Side Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Property Request Board
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Tired of browsing static directories? Tell verified landlords exactly what you need in Ile-Ife, Osogbo, Ede, or Lekki-Ajah.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="self-start md:self-auto bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md shadow-amber-600/20 transition flex items-center gap-2 active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post Your Requirement</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs font-semibold text-slate-500 mr-2">Filter by:</span>
        <button
          onClick={() => setFilterType('')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            filterType === ''
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          All Deals
        </button>
        <button
          onClick={() => setFilterType('RENT')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            filterType === 'RENT'
              ? 'bg-emerald-600 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Seeking to Rent
        </button>
        <button
          onClick={() => setFilterType('BUY')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            filterType === 'BUY'
              ? 'bg-amber-600 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Seeking to Buy
        </button>
      </div>

      {/* Requests Feed */}
      {loading ? (
        <div className="text-center py-12 text-slate-400 text-xs">Loading active demand requests...</div>
      ) : filteredRequests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredRequests.map((req) => (
            <RequestCard
              key={req.id}
              request={req}
              onMatchClick={(r) => setSelectedRequest(r)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
          <FileSpreadsheet className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-base">No active requests in this view</h3>
          <p className="text-xs text-slate-500">Be the first to post your requirements on the board!</p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-3 bg-amber-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
          >
            Post a Request Now
          </button>
        </div>
      )}

      {/* ─── POST REQUEST MODAL ────────────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <h3 className="text-lg font-black text-slate-900">
                Post on Property Request Board
              </h3>
              <p className="text-xs text-slate-500">
                Verified landlords and Danethicals reps will match your exact criteria.
              </p>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Seeking To *
                  </label>
                  <select
                    value={reqType}
                    onChange={(e) => setReqType(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                  >
                    <option value="RENT">Rent</option>
                    <option value="BUY">Buy</option>
                    <option value="LEASE">Lease</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Category *
                  </label>
                  <select
                    value={reqCategory}
                    onChange={(e) => setReqCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                  >
                    <option value="STUDENT_APARTMENT">Student Apartment (OAU/Ede)</option>
                    <option value="RESIDENTIAL">Residential Flat / House</option>
                    <option value="LAND">Landed Property</option>
                    <option value="COMMERCIAL">Commercial Shop</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Target Zone / Preferred Locations *
                </label>
                <input
                  type="text"
                  required
                  value={targetZone}
                  onChange={(e) => setTargetZone(e.target.value)}
                  placeholder="e.g. Mayfair or Modakeke, Ile-Ife (near campus gate)"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Max Budget (₦) *
                  </label>
                  <input
                    type="number"
                    required
                    value={budgetMax}
                    onChange={(e) => setBudgetMax(e.target.value)}
                    placeholder="e.g. 250000"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Move-In Timeline
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                  >
                    <option value="IMMEDIATE">Immediate (This Week)</option>
                    <option value="WITHIN_1_MONTH">Within 1 Month</option>
                    <option value="WITHIN_3_MONTHS">Within 3 Months</option>
                    <option value="FLEXIBLE">Flexible / Exploring</option>
                  </select>
                </div>
              </div>

              {['RESIDENTIAL', 'STUDENT_APARTMENT'].includes(reqCategory) && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Bedrooms Required
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Specific Requirements or Amenities
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Must have dedicated prepaid meter, fenced compound, running borehole water."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Requester Contact (Protected) */}
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                  Your Contact (Never Publicly Shared)
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="px-3 py-2 text-xs rounded-xl border border-slate-300"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="px-3 py-2 text-xs rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Post Request to Board'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ─── OWNER MATCH DIALOG ─────────────────────────────────────── */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setSelectedRequest(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3 text-emerald-700">
              <ShieldCheck className="w-5 h-5" />
              <h4 className="font-bold text-base text-slate-900">Direct Matchmaking Desk</h4>
            </div>

            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Do you have a property that matches this seeker&apos;s request in <strong className="text-slate-900">{selectedRequest.targetZone}</strong> for up to <strong className="text-slate-900">{formatPrice(selectedRequest.budgetMax)}</strong>?
            </p>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 space-y-1 mb-4">
              <p className="font-semibold">Danethicals Match Protocol:</p>
              <p className="text-emerald-800">
                Our rep will instantly check your verified inventory and connect you with this seeker with zero middle agent intervention.
              </p>
            </div>

            <a
              href={`https://wa.me/2348001234567?text=${encodeURIComponent(`Hello Danethicals Matchmaking Desk, I am a landlord with a property matching Request ID: ${selectedRequest.id} (${selectedRequest.targetZone}, ${formatPrice(selectedRequest.budgetMax)}). Please connect us.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setSelectedRequest(null)}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition"
            >
              <span>Connect via Danethicals Desk</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
