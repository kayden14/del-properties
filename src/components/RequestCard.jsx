'use client';

import { MapPin, Calendar, Wallet, Bed, CheckCircle2, User, MessageSquare } from 'lucide-react';
import { formatPrice, getCategoryLabel, formatRelativeTime } from '@/lib/utils';

export default function RequestCard({ request, onMatchClick }) {
  if (!request) return null;

  const requesterName = request.user
    ? `${request.user.firstName} ${request.user.lastName?.[0] || ''}.`
    : request.guestName
    ? `${request.guestName.split(' ')[0]} ${request.guestName.split(' ')[1]?.[0] || ''}.`
    : 'Verified Seeker';

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-emerald-500/50 hover:shadow-lg transition flex flex-col justify-between">
      <div>
        {/* Header Tags */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`text-[11px] font-bold px-2.5 py-1 rounded-md ${
                request.transactionType === 'BUY'
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
              }`}
            >
              Seeking to {request.transactionType}
            </span>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
              {getCategoryLabel(request.category)}
            </span>
          </div>

          <span className="text-[10px] text-slate-400 font-medium">
            {formatRelativeTime(request.createdAt)}
          </span>
        </div>

        {/* Target Zone */}
        <div className="flex items-start gap-1.5 mb-2">
          <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <h4 className="font-bold text-slate-900 text-sm leading-snug">
            {request.targetZone}
          </h4>
        </div>

        {/* Notes */}
        {request.additionalNotes && (
          <p className="text-xs text-slate-600 line-clamp-2 mb-3 bg-slate-50 p-2.5 rounded-lg border border-slate-100 italic">
            &ldquo;{request.additionalNotes}&rdquo;
          </p>
        )}

        {/* Specs */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 mb-4">
          {request.bedrooms && (
            <span className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5 text-slate-400" />
              <span>{request.bedrooms} Bedroom{request.bedrooms > 1 ? 's' : ''}</span>
            </span>
          )}
          {request.timeline && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>Timeline: {request.timeline.replace(/_/g, ' ')}</span>
            </span>
          )}
        </div>
      </div>

      {/* Budget & Owner Match Action */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block">
            Target Budget
          </span>
          <span className="text-base font-black text-slate-900">
            {request.budgetMin ? `${formatPrice(request.budgetMin)} - ` : 'Up to '}
            {formatPrice(request.budgetMax, request.currency)}
          </span>
        </div>

        <button
          onClick={() => onMatchClick?.(request)}
          className="text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl shadow-sm shadow-emerald-700/20 transition active:scale-95 flex items-center gap-1.5"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>I Have This</span>
        </button>
      </div>
    </div>
  );
}
