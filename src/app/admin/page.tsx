'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { AlertTriangle, BadgeCheck, CheckCircle2, XCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { formatNaira, formatWhatsAppUrl } from '@/lib/utils';
import type { Listing, ListingReport, Profile, PropertyRequest } from '@/types/database';

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<'listings' | 'posters' | 'reports' | 'demand'>('listings');
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [posters, setPosters] = useState<Profile[]>([]);
  const [reports, setReports] = useState<ListingReport[]>([]);
  const [requests, setRequests] = useState<PropertyRequest[]>([]);
  const [searchLogs, setSearchLogs] = useState<{ lga: string | null; category: string | null }[]>([]);

  const loadData = async () => {
    try {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        setIsAdmin(false);
        return;
      }

      const { data: me } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', auth.user.id)
        .single();

      if (!me?.is_admin) {
        setIsAdmin(false);
        return;
      }

      setIsAdmin(true);

      const [lRes, pRes, rRes, reqRes, sRes] = await Promise.all([
        supabase
          .from('listings')
          .select('*, profiles(id, full_name, account_type, is_verified, phone_verified)')
          .order('created_at', { ascending: false }),
        supabase.from('profiles').select('*').order('created_at', { ascending: false }),
        supabase
          .from('listing_reports')
          .select('*, listings(id, title, state, lga)')
          .order('created_at', { ascending: false }),
        supabase.from('property_requests').select('*').order('created_at', { ascending: false }),
        supabase.from('search_logs').select('lga, category').order('created_at', { ascending: false }).limit(200),
      ]);

      setListings((lRes.data || []) as Listing[]);
      setPosters((pRes.data || []) as Profile[]);
      setReports((rRes.data || []) as ListingReport[]);
      setRequests((reqRes.data || []) as PropertyRequest[]);
      setSearchLogs((sRes.data || []) as { lga: string | null; category: string | null }[]);
    } catch {
      setIsAdmin(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateListingStatus = async (id: string, status: 'approved' | 'rejected') => {
    try {
      const supabase = createClient();
      const { error } = await supabase.from('listings').update({ status }).eq('id', id);
      if (error) throw error;
      toast.success(`Listing ${status}`);
      loadData();
    } catch {
      toast.error('Failed to update listing');
    }
  };

  const verifyLandDocs = async (id: string) => {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('listings')
        .update({ documents_verified: true })
        .eq('id', id);
      if (error) throw error;
      toast.success('Land documents marked as checked');
      loadData();
    } catch {
      toast.error('Failed to update documents');
    }
  };

  const togglePosterVerified = async (poster: Profile) => {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('profiles')
        .update({ is_verified: !poster.is_verified })
        .eq('id', poster.id);
      if (error) throw error;
      toast.success(poster.is_verified ? 'Verification removed' : 'Poster verified');
      loadData();
    } catch {
      toast.error('Failed to update poster');
    }
  };

  const updateReportStatus = async (id: string, status: 'reviewed' | 'dismissed') => {
    try {
      const supabase = createClient();
      const { error } = await supabase.from('listing_reports').update({ status }).eq('id', id);
      if (error) throw error;
      toast.success(`Report marked ${status}`);
      loadData();
    } catch {
      toast.error('Failed to update report');
    }
  };

  if (isAdmin === null) {
    return <div className="py-20 text-center text-sm text-slate-500">Checking admin access...</div>;
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-2xl text-center space-y-2">
        <h1 className="text-xl font-bold text-slate-900">Admin Access Required</h1>
        <p className="text-xs text-slate-500">
          Only accounts with <code>is_admin = true</code> in Supabase can access this dashboard.
        </p>
      </div>
    );
  }

  // Group demand by LGA
  const demandByLga = requests.reduce<Record<string, number>>((acc, req) => {
    const key = `${req.lga}, ${req.state}`;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Approve listings, verify posters, review reports, and track LGA demand.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { key: 'listings', label: `Listings (${listings.length})` },
          { key: 'posters', label: `Posters (${posters.length})` },
          { key: 'reports', label: `Reports (${reports.length})` },
          { key: 'demand', label: `Demand by LGA (${requests.length})` },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as typeof tab)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
              tab === t.key
                ? 'bg-brand-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Listings Tab */}
      {tab === 'listings' && (
        <div className="space-y-3">
          {listings.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase bg-slate-100 text-slate-800">
                    {item.status}
                  </span>
                  <span className="text-xs text-slate-500">
                    {item.lga}, {item.state} • {formatNaira(item.price)}
                  </span>
                  {item.duplicate_flag && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-red-100 text-red-800">
                      <AlertTriangle className="w-3 h-3" />
                      {item.duplicate_flag}
                    </span>
                  )}
                </div>
                <div className="font-semibold text-slate-900 text-sm">{item.title}</div>
                <div className="text-xs text-slate-500">
                  Poster: {item.profiles?.full_name} ({item.profiles?.account_type})
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {item.category === 'land' && !item.documents_verified && (
                  <button
                    onClick={() => verifyLandDocs(item.id)}
                    className="px-3 py-1.5 rounded-lg border border-sky-600 text-sky-700 text-xs font-semibold hover:bg-sky-50"
                  >
                    Mark Docs Checked
                  </button>
                )}
                <button
                  onClick={() => updateListingStatus(item.id, 'approved')}
                  className="px-3 py-1.5 rounded-lg bg-brand-700 text-white text-xs font-semibold inline-flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Approve
                </button>
                <button
                  onClick={() => updateListingStatus(item.id, 'rejected')}
                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold inline-flex items-center gap-1"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Posters Tab */}
      {tab === 'posters' && (
        <div className="space-y-3">
          {posters.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-4"
            >
              <div>
                <div className="font-semibold text-sm text-slate-900 flex items-center gap-2">
                  <span>{p.full_name}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 uppercase">
                    {p.account_type}
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  Phone: {p.phone || 'N/A'} {p.phone_verified ? '(OTP Verified)' : ''}
                </div>
              </div>

              <button
                onClick={() => togglePosterVerified(p)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
                  p.is_verified
                    ? 'bg-sky-100 text-sky-800 border border-sky-200'
                    : 'bg-slate-900 text-white'
                }`}
              >
                <BadgeCheck className="w-4 h-4" />
                <span>{p.is_verified ? 'Verified Poster' : 'Verify Poster'}</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Reports Tab */}
      {tab === 'reports' && (
        <div className="space-y-3">
          {reports.map((rep) => (
            <div
              key={rep.id}
              className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase text-red-700">{rep.reason}</div>
                <div className="text-sm font-semibold text-slate-900">
                  {rep.listings?.title || rep.listing_id}
                </div>
                {rep.details && <p className="text-xs text-slate-600">{rep.details}</p>}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 uppercase mr-2">{rep.status}</span>
                <button
                  onClick={() => updateReportStatus(rep.id, 'reviewed')}
                  className="px-3 py-1.5 rounded-lg bg-brand-700 text-white text-xs font-semibold"
                >
                  Mark Reviewed
                </button>
                <button
                  onClick={() => updateReportStatus(rep.id, 'dismissed')}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold"
                >
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Demand by LGA Tab */}
      {tab === 'demand' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.entries(demandByLga).map(([zone, count]) => (
              <div key={zone} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-lg font-bold text-slate-900">{count}</div>
                <div className="text-xs text-slate-600">{zone}</div>
              </div>
            ))}
          </div>

          {searchLogs.length > 0 && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-xs font-bold uppercase text-slate-700">
                Recent Search Activity ({searchLogs.length} logged)
              </h3>
              <div className="flex flex-wrap gap-2 text-xs">
                {Object.entries(
                  searchLogs.reduce<Record<string, number>>((acc, s) => {
                    const k = [s.lga, s.category].filter(Boolean).join(' • ') || 'All';
                    acc[k] = (acc[k] || 0) + 1;
                    return acc;
                  }, {})
                )
                  .slice(0, 8)
                  .map(([label, count]) => (
                    <span key={label} className="px-2.5 py-1 rounded-full bg-white border border-slate-200">
                      {label}: <strong>{count}</strong>
                    </span>
                  ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            {requests.map((req) => (
              <div
                key={req.id}
                className="p-4 rounded-xl border border-slate-200 bg-white text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="font-semibold text-slate-900">
                    {req.requester_name} ({req.phone}) — {req.category} ({req.purpose}) in {req.lga}, {req.state}
                  </div>
                  <div className="text-slate-600">
                    Max Budget: {req.max_budget ? formatNaira(req.max_budget) : 'Any'}
                    {req.near_campus ? ` • Near ${req.near_campus}` : ''}
                  </div>
                  {req.notes && <div className="text-slate-500">{req.notes}</div>}
                </div>

                <a
                  href={formatWhatsAppUrl(
                    req.phone,
                    `Hello ${req.requester_name}, we have matching ${req.category} options for ${req.purpose} in ${req.lga}, ${req.state}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-brand-700 text-white font-semibold text-center"
                >
                  WhatsApp Match
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
