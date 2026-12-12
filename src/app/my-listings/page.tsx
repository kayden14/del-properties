'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { CheckCircle2, Clock, Eye, MousePointerClick, PlusCircle, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { daysUntilExpiry, formatNaira, isExpiringSoon } from '@/lib/utils';
import type { Listing } from '@/types/database';

export default function MyListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  const loadListings = async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        setUserId(null);
        setLoading(false);
        return;
      }
      setUserId(auth.user.id);

      const { data, error } = await supabase
        .from('listings')
        .select('*')
        .eq('user_id', auth.user.id)
        .order('created_at', { ascending: false });

      if (error) {
        toast.error(error.message);
      } else {
        setListings((data || []) as Listing[]);
      }
    } catch {
      toast.error('Failed to load listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadListings();
  }, []);

  const handleMarkClosed = async (listing: Listing) => {
    const newStatus = listing.purpose === 'rent' ? 'rented' : 'sold';
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('listings')
        .update({ status: newStatus })
        .eq('id', listing.id);
      if (error) throw error;
      toast.success(`Marked as ${newStatus}`);
      loadListings();
    } catch {
      toast.error('Could not update status');
    }
  };

  const handleRenew30Days = async (listing: Listing) => {
    const nextExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('listings')
        .update({ expires_at: nextExpiry })
        .eq('id', listing.id);
      if (error) throw error;
      toast.success('Confirmed! Listing renewed for 30 more days.');
      loadListings();
    } catch {
      toast.error('Could not renew listing');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const supabase = createClient();
      const { error } = await supabase.from('listings').delete().eq('id', id);
      if (error) throw error;
      toast.success('Listing deleted');
      setListings((prev) => prev.filter((l) => l.id !== id));
    } catch {
      toast.error('Delete failed');
    }
  };

  if (loading) {
    return <div className="py-20 text-center text-sm text-slate-500">Loading your listings...</div>;
  }

  if (!userId) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-2xl text-center space-y-4">
        <h1 className="text-xl font-bold text-slate-900">Log in to view My Listings</h1>
        <Link href="/login" className="inline-block px-5 py-2.5 rounded-lg bg-brand-700 text-white text-xs font-semibold">
          Log in
        </Link>
      </div>
    );
  }

  const expiringCount = listings.filter(
    (item) => item.status === 'approved' && isExpiringSoon(item.expires_at)
  ).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Listings</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Manage availability, renew 30-day listings, and track views and contact clicks.
          </p>
        </div>
        <Link
          href="/post"
          className="px-4 py-2 rounded-lg bg-brand-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New</span>
        </Link>
      </div>

      {expiringCount > 0 && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-center gap-2.5">
          <Clock className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            Reminder: {expiringCount} of your listing(s) will expire within 5 days. Click &ldquo;Still Available (+30d)&rdquo; below to keep them live.
          </span>
        </div>
      )}

      {listings.length === 0 ? (
        <div className="text-center py-14 border border-slate-200 rounded-2xl bg-slate-50 space-y-3">
          <p className="text-sm font-medium text-slate-700">You haven&apos;t posted any properties yet.</p>
          <Link
            href="/post"
            className="inline-block px-4 py-2 rounded-lg bg-brand-700 text-white text-xs font-semibold"
          >
            Post your first property
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((item) => {
            const daysLeft = daysUntilExpiry(item.expires_at);
            const expiringSoon = isExpiringSoon(item.expires_at);

            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold uppercase bg-slate-100 text-slate-800">
                      {item.status}
                    </span>
                    <span className="text-xs text-slate-500">
                      {item.lga}, {item.state}
                    </span>
                    {expiringSoon && item.status === 'approved' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-100 text-amber-900">
                        <Clock className="w-3 h-3" />
                        Expires in {daysLeft} day(s)
                      </span>
                    )}
                  </div>

                  <Link href={`/listings/${item.id}`} className="font-semibold text-slate-900 hover:text-brand-700 block">
                    {item.title}
                  </Link>

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{formatNaira(item.price)}</span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      {item.view_count} views
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MousePointerClick className="w-3.5 h-3.5" />
                      {item.contact_clicks} contact clicks
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {item.status === 'approved' && (
                    <>
                      <button
                        onClick={() => handleRenew30Days(item)}
                        className="px-3 py-1.5 rounded-lg border border-brand-600 text-brand-700 text-xs font-semibold hover:bg-brand-50 inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Still Available (+30d)</span>
                      </button>
                      <button
                        onClick={() => handleMarkClosed(item)}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                      >
                        Mark {item.purpose === 'rent' ? 'Rented' : 'Sold'}
                      </button>
                    </>
                  )}

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200"
                    title="Delete Listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
