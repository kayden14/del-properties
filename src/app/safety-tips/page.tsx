import { ShieldAlert } from 'lucide-react';

export default function SafetyTipsPage() {
  const tips = [
    'Never pay rent, deposit, or inspection fees before visiting the property in person.',
    'For land purchases, always verify the Survey Plan, Deed of Assignment, or C of O at the state land registry.',
    'Meet in daylight and let a friend or family member know where you are going for an inspection.',
    'Check whether the poster has a Verified badge (manually reviewed by an admin) and confirm their identity in person.',
    'Use the "Report" button on any listing that asks for upfront payment before inspection or has misleading details.',
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div className="flex items-center gap-3">
        <ShieldAlert className="w-7 h-7 text-amber-600" />
        <h1 className="text-3xl font-bold text-slate-900">Safety Tips</h1>
      </div>
      <p className="text-sm text-slate-600">
        Protect yourself when renting or buying property in Nigeria:
      </p>
      <ul className="space-y-3">
        {tips.map((tip) => (
          <li
            key={tip}
            className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800"
          >
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
}
