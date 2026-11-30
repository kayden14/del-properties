'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import {
  SlidersHorizontal,
  Building,
  FileCheck2,
  ShieldCheck,
  Users,
  Hammer,
  Check,
  X,
  Star,
  Archive,
  Eye,
  AlertTriangle,
  Lock,
  Search,
  MessageCircle,
} from 'lucide-react';
import { formatPrice, formatDate, getStatusColor } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function AdminPage() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState('listings'); // 'listings', 'verifications', 'escrow', 'matchmaking', 'quotes'

  // Data
  const [properties, setProperties] = useState([]);
  const [verifications, setVerifications] = useState([]);
  const [escrows, setEscrows] = useState([]);
  const [requests, setRequests] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Inspection logging modal
  const [selectedVerification, setSelectedVerification] = useState(null);
  const [inspectionReport, setInspectionReport] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [pRes, vRes, eRes, rRes, qRes] = await Promise.all([
        fetch('/api/properties?all=true'),
        fetch('/api/verifications'),
        fetch('/api/escrow'),
        fetch('/api/requests'),
        fetch('/api/construction/quotes'),
      ]);

      const [pData, vData, eData, rData, qData] = await Promise.all([
        pRes.json(),
        vRes.json(),
        eRes.json(),
        rRes.json(),
        qRes.json(),
      ]);

      setProperties(pData.properties || []);
      setVerifications(vData.verifications || []);
      setEscrows(eData.escrows || []);
      setRequests(rData.requests || []);
      setQuotes(qData.quotes || []);

      setStats({
        totalProperties: pData.properties?.length || 0,
        pendingVerifications: vData.verifications?.filter((v) => v.status === 'PENDING')?.length || 0,
        activeEscrows: eData.escrows?.filter((e) => ['INITIATED', 'FUNDED', 'IN_PROGRESS'].includes(e.status))?.length || 0,
        openRequests: rData.requests?.filter((r) => r.status === 'OPEN')?.length || 0,
        pendingQuotes: qData.quotes?.filter((q) => q.status === 'PENDING')?.length || 0,
      });
    } catch (err) {
      console.error('Error loading admin data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Listing Actions
  const handlePropertyStatus = async (id, newStatus, isFeatured) => {
    try {
      const res = await fetch(`/api/properties/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, isFeatured }),
      });
      if (!res.ok) throw new Error('Failed to update property');
      toast.success('Property listing updated');
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  // Verification Desk Actions
  const handleVerifyProperty = async (verificationId, status, notes) => {
    try {
      const res = await fetch(`/api/verifications/${verificationId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, documentReviewNotes: notes }),
      });
      if (!res.ok) throw new Error('Failed to update verification');
      toast.success(`Property marked as ${status}`);
      setSelectedVerification(null);
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  // Escrow Manager Actions
  const handleMilestoneRelease = async (escrowId, milestoneId) => {
    try {
      const res = await fetch(`/api/escrow/${escrowId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'RELEASE_MILESTONE', milestoneId }),
      });
      if (!res.ok) throw new Error('Failed to release milestone');
      toast.success('Escrow milestone funds authorized and released!');
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header & Stats Overview */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-200 px-3 py-1 rounded-full mb-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Admin Control Center</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Danethicals Operations Hub
            </h1>
          </div>
          <button
            onClick={loadData}
            className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 self-start sm:self-auto transition"
          >
            Refresh Data
          </button>
        </div>

        {/* Metric Cards */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase text-slate-400 block mb-1">
                Total Listings
              </span>
              <span className="text-2xl font-black text-slate-900">{stats.totalProperties}</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase text-amber-600 block mb-1">
                Pending Verifications
              </span>
              <span className="text-2xl font-black text-amber-700">{stats.pendingVerifications}</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase text-emerald-600 block mb-1">
                Active Escrows
              </span>
              <span className="text-2xl font-black text-emerald-700">{stats.activeEscrows}</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase text-blue-600 block mb-1">
                Open Requests
              </span>
              <span className="text-2xl font-black text-blue-700">{stats.openRequests}</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm col-span-2 sm:col-span-1">
              <span className="text-[11px] font-bold uppercase text-indigo-600 block mb-1">
                Construction Leads
              </span>
              <span className="text-2xl font-black text-indigo-700">{stats.pendingQuotes}</span>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 border-b border-slate-200 pb-3 mb-6">
        {[
          { id: 'listings', label: 'Listing Management', icon: Building, count: properties.length },
          { id: 'verifications', label: 'Verification Desk', icon: FileCheck2, count: verifications.length },
          { id: 'escrow', label: 'Escrow Manager', icon: ShieldCheck, count: escrows.length },
          { id: 'matchmaking', label: 'Matchmaking Console', icon: Users, count: requests.length },
          { id: 'quotes', label: 'Construction Quotes', icon: Hammer, count: quotes.length },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeTab === tab.id ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ─── TAB 1: LISTING MANAGEMENT (CRUD) ─────────────────────── */}
      {activeTab === 'listings' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">Active & Pending Property Listings</h3>
            <span className="text-xs text-slate-500">{properties.length} total entries</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-bold">Property Title</th>
                  <th className="py-3 px-4 font-bold">Category</th>
                  <th className="py-3 px-4 font-bold">Location</th>
                  <th className="py-3 px-4 font-bold">Price</th>
                  <th className="py-3 px-4 font-bold">Status</th>
                  <th className="py-3 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {properties.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-medium text-slate-900 max-w-xs truncate">
                      {p.title}
                      {p.isFeatured && (
                        <span className="ml-2 text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">
                          Featured
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{p.category}</td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {p.district?.name}, {p.district?.city?.name}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {formatPrice(p.price, p.currency)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getStatusColor(p.status)}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {p.status !== 'ACTIVE' && (
                          <button
                            onClick={() => handlePropertyStatus(p.id, 'ACTIVE', p.isFeatured)}
                            className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg"
                            title="Approve / Activate"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => handlePropertyStatus(p.id, p.status, !p.isFeatured)}
                          className={`p-1.5 rounded-lg transition ${
                            p.isFeatured
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                          title="Toggle Featured"
                        >
                          <Star className="w-3.5 h-3.5" />
                        </button>
                        {p.status !== 'ARCHIVED' && (
                          <button
                            onClick={() => handlePropertyStatus(p.id, 'ARCHIVED', false)}
                            className="p-1.5 bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-700 rounded-lg"
                            title="Archive"
                          >
                            <Archive className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── TAB 2: VERIFICATION DESK ─────────────────────────────── */}
      {activeTab === 'verifications' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900">
                Privacy-First Legal Document & Field Inspection Desk
              </h3>
              <p className="text-xs text-slate-500">
                Private backend review. Legal proof is strictly hidden from public portal view.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {verifications.map((v) => (
              <div
                key={v.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-800">{v.property?.title || 'Property'}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getStatusColor(v.status)}`}>
                      {v.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>Owner: <strong className="text-slate-800">{v.owner?.firstName} {v.owner?.lastName}</strong></p>
                    <p>Method: <strong className="text-slate-800">{v.method}</strong></p>
                    {v.documentReviewNotes && (
                      <p className="bg-white p-2 rounded-lg border border-slate-200 italic text-[11px]">
                        Notes: {v.documentReviewNotes}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleVerifyProperty(v.id, 'REJECTED', 'Title document incomplete')}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleVerifyProperty(v.id, 'VERIFIED', 'Verified direct title holder')}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center gap-1 shadow-sm"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Grant Hybrid Badge</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── TAB 3: ESCROW MANAGER ─────────────────────────────────── */}
      {activeTab === 'escrow' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900">
                Danethicals Escrow Transaction Gateway
              </h3>
              <p className="text-xs text-slate-500">
                Track locked deposits, authorize milestone releases, and manage dispute resolution.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {escrows.map((e) => (
              <div key={e.id} className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Reference</span>
                    <span className="font-mono font-bold text-sm text-slate-900">{e.reference}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                      {formatPrice(e.totalAmount, e.currency)}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getStatusColor(e.status)}`}>
                      {e.status}
                    </span>
                  </div>
                </div>

                {/* Milestones to authorize */}
                {e.milestones && e.milestones.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase text-slate-500 block">Milestones</span>
                    {e.milestones.map((m) => (
                      <div
                        key={m.id}
                        className="p-3 bg-slate-50 rounded-xl flex items-center justify-between text-xs border border-slate-200/80"
                      >
                        <div>
                          <p className="font-bold text-slate-800">{m.title}</p>
                          <p className="text-[11px] text-slate-500">{m.description || 'Milestone sign-off'}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-black text-slate-900">{formatPrice(m.amount)}</span>
                          {m.status !== 'RELEASED' ? (
                            <button
                              onClick={() => handleMilestoneRelease(e.id, m.id)}
                              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs"
                            >
                              Authorize Release
                            </button>
                          ) : (
                            <span className="text-emerald-700 font-bold text-[11px] flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> Released
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── TAB 4: MATCHMAKING CONSOLE ───────────────────────────── */}
      {activeTab === 'matchmaking' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900">
                Property Request Board Matchmaking Console
              </h3>
              <p className="text-xs text-slate-500">
                Connect tenant/buyer requirements directly with verified active listings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {requests.map((r) => (
              <div key={r.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                    Seeking to {r.transactionType}
                  </span>
                  <span className="text-xs font-mono font-black text-slate-900">
                    Max: {formatPrice(r.budgetMax)}
                  </span>
                </div>
                <div className="text-xs text-slate-600 space-y-1">
                  <p>Target Zone: <strong className="text-slate-900">{r.targetZone}</strong></p>
                  <p>Seeker: <strong>{r.guestName || r.user?.firstName}</strong> ({r.guestPhone || r.user?.phone})</p>
                  {r.additionalNotes && <p className="italic text-slate-500">&ldquo;{r.additionalNotes}&rdquo;</p>}
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-end gap-2">
                  <a
                    href={`https://wa.me/${(r.guestPhone || '').replace(/\+/g, '')}?text=Hello%20from%20Danethicals%20DELproperties.%20We%20found%20a%20verified%20direct%20owner%20match%20for%20your%20request.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Seeker</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── TAB 5: CONSTRUCTION QUOTES DESK ──────────────────────── */}
      {activeTab === 'quotes' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900">
                Partner Construction Quotes & BOQ Leads
              </h3>
              <p className="text-xs text-slate-500">
                Preliminary budget estimates submitted via the interactive estimator.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {quotes.map((q) => (
              <div
                key={q.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-900">{q.projectType}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-600">{q.landSize}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-600">{q.location}</span>
                  </div>
                  <p className="text-slate-500">Client: <strong>{q.guestName}</strong> ({q.guestPhone})</p>
                  {q.description && <p className="text-slate-600 mt-1">{q.description}</p>}
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs text-slate-400 block">Estimated Budget</span>
                  <span className="text-base font-black text-emerald-800">
                    {formatPrice(q.estimatedCost || q.budget || 0)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
