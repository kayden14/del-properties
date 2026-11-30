'use client';

import { ShieldCheck, FileCheck, MapPinCheck, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export default function VerificationBadge({ method, verifiedAt, size = 'md', showTooltip = true }) {
  const [showInfo, setShowInfo] = useState(false);

  const isPhysical = method === 'PHYSICAL' || method === 'BOTH';
  const isDocument = method === 'DOCUMENT' || method === 'BOTH';

  const badgeSize = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3 py-1.5 gap-2 font-medium',
  }[size] || 'text-xs px-2.5 py-1 gap-1.5';

  return (
    <div className="relative inline-flex items-center">
      <span
        onClick={() => setShowInfo(!showInfo)}
        className={`inline-flex items-center rounded-full font-semibold cursor-pointer transition-all duration-200 border ${badgeSize} ${
          method === 'BOTH'
            ? 'bg-emerald-900 text-emerald-100 border-emerald-400 shadow-sm shadow-emerald-950/20'
            : isPhysical
            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
            : 'bg-teal-50 text-teal-800 border-teal-300'
        }`}
        title="Click to view Danethicals verification details"
      >
        <ShieldCheck className={size === 'sm' ? 'w-3.5 h-3.5 text-emerald-600' : 'w-4 h-4 text-emerald-600'} />
        <span>100% Direct Owner</span>
        {isPhysical && <MapPinCheck className="w-3.5 h-3.5 text-emerald-700" title="Physical Field Inspection" />}
        {isDocument && <FileCheck className="w-3.5 h-3.5 text-teal-700" title="Private Legal Title Verified" />}
      </span>

      {showTooltip && showInfo && (
        <div
          className="absolute z-50 bottom-full left-0 mb-2 w-72 p-3 bg-slate-900 text-white rounded-xl shadow-xl text-xs space-y-2 border border-slate-700 fade-in"
          onMouseLeave={() => setShowInfo(false)}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
            <span className="font-bold text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Danethicals Hybrid Verification
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowInfo(false);
              }}
              className="text-slate-400 hover:text-white"
            >
              ✕
            </button>
          </div>
          <p className="text-slate-300 leading-relaxed">
            This property is verified directly with the genuine title holder under Danethicals Limited’s strict privacy-first guidelines.
          </p>
          <div className="space-y-1 pt-1 text-[11px]">
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Verification Method: <strong className="text-white">{method || 'Field & Document'}</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Legal Docs: <strong className="text-white">Confidential Backend Review</strong></span>
            </div>
            {verifiedAt && (
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                <span>Verified on {new Date(verifiedAt).toLocaleDateString('en-NG')}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
