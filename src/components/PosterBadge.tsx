import { BadgeCheck, Briefcase, UserCheck } from 'lucide-react';
import type { AccountType } from '@/types/database';

interface PosterBadgeProps {
  accountType: AccountType;
  isVerified?: boolean;
}

export default function PosterBadge({ accountType, isVerified = false }: PosterBadgeProps) {
  const isAgent = accountType === 'agent';

  return (
    <div className="inline-flex items-center gap-1.5 flex-wrap">
      {isAgent ? (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-200">
          <Briefcase className="w-3 h-3 text-amber-700" />
          <span>Agent</span>
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-100 text-brand-900 border border-brand-200">
          <UserCheck className="w-3 h-3 text-brand-700" />
          <span>Owner</span>
        </span>
      )}

      {isVerified && (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-800 border border-sky-200">
          <BadgeCheck className="w-3.5 h-3.5 text-sky-600" />
          <span>Verified</span>
        </span>
      )}
    </div>
  );
}
