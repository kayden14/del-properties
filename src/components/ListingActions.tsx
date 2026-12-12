'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Flag, Heart, MessageCircle, Phone, Share2, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { formatWhatsAppUrl } from '@/lib/utils';

interface ListingActionsProps {
  listingId: string;
  title: string;
  phone: string;
  whatsapp: string;
  isDemo: boolean;
}

export default function ListingActions({
  listingId,
  title,
  phone,
  whatsapp,
  isDemo,
}: ListingActionsProps) {
  const [saved, setSaved] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [reason, setReason] = useState('Suspected scam / fake listing');
  const [details, setDetails] = useState('');
  const [reporting, setReporting] = useState(false);

  useEffect(() => {
    if (isDemo) return;
    try {
      const supabase = createClient();
      supabase.rpc('increment_listing_metric', {
        p_listing_id: listingId,
        p_metric: 'view',
      });
    } catch {
      // ignore
    }
  }, [listingId, isDemo]);

  const trackContactClick = () => {
    if (isDemo) return;
    try {
      const supabase = createClient();
      supabase.rpc('increment_listing_metric', {
        p_listing_id: listingId,
        p_metric: 'contact',
      });
    } catch {
      // ignore
    }
  };

  const handleSave = async () => {
    try {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        toast.error('Log in to save properties');
        return;
      }
      if (isDemo) {
        setSaved(!saved);
        toast.success(saved ? 'Removed from saved' : 'Saved (demo)');
        return;
      }

      if (saved) {
        await supabase
          .from('saved_listings')
          .delete()
          .eq('user_id', auth.user.id)
          .eq('listing_id', listingId);
        setSaved(false);
        toast.success('Removed from saved');
      } else {
        await supabase
          .from('saved_listings')
          .insert({ user_id: auth.user.id, listing_id: listingId });
        setSaved(true);
        toast.success('Property saved');
      }
    } catch {
      toast.error('Could not update saved state');
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    await navigator.clipboard.writeText(url);
    toast.success('Listing link copied for WhatsApp / sharing');
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReporting(true);
    try {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      const { error } = await supabase.from('listing_reports').insert({
        listing_id: listingId,
        reporter_id: auth.user?.id ?? null,
        reason,
        details: details.trim() || null,
      });
      if (error) throw error;
      toast.success('Report submitted for admin review');
      setShowReport(false);
      setDetails('');
    } catch {
      toast.error('Could not submit report');
    } finally {
      setReporting(false);
    }
  };

  const waUrl = formatWhatsAppUrl(
    whatsapp,
    `Hello, I saw your listing "${title}" on our property portal. Is it still available?`
  );

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackContactClick}
          className="py-3 px-4 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${phone}`}
          onClick={trackContactClick}
          className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
        >
          <Phone className="w-4 h-4" />
          <span>Call</span>
        </a>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={handleSave}
          className={`py-2 px-3 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 transition ${
            saved
              ? 'border-brand-700 bg-brand-50 text-brand-800'
              : 'border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>{saved ? 'Saved' : 'Save'}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="py-2 px-3 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-1.5 transition"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share</span>
        </button>

        <button
          type="button"
          onClick={() => setShowReport(true)}
          className="py-2 px-3 rounded-lg border border-slate-200 text-xs font-medium text-red-600 hover:bg-red-50 flex items-center justify-center gap-1.5 transition"
        >
          <Flag className="w-3.5 h-3.5" />
          <span>Report</span>
        </button>
      </div>

      {showReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Report Listing</h3>
              <button onClick={() => setShowReport(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleReportSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Reason</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                >
                  <option>Suspected scam / fake listing</option>
                  <option>Already rented or sold</option>
                  <option>Wrong price or misleading details</option>
                  <option>Duplicate listing</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Details (Optional)</label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share what happened..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <button
                type="submit"
                disabled={reporting}
                className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
              >
                {reporting ? 'Submitting...' : 'Submit Report'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
