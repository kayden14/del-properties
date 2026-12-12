import { SITE_CONFIG } from '@/config/site';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">About {SITE_CONFIG.name}</h1>
      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
        {SITE_CONFIG.name} is a mobile-first Nigerian property directory built to make finding, renting, buying, and posting Land, Houses, Rooms, and commercial spaces transparent and straightforward.
      </p>
      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
        Every listing is clearly tagged as posted by an <strong>Owner</strong> or an <strong>Agent</strong> based on the poster&apos;s verified account type, and every listing is reviewed by an admin before going public.
      </p>
    </div>
  );
}
