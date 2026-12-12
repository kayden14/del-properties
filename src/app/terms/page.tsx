import { SITE_CONFIG } from '@/config/site';

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-4">
      <h1 className="text-3xl font-bold text-slate-900">Terms of Use</h1>
      <p className="text-sm text-slate-600 leading-relaxed">
        By creating an account or using {SITE_CONFIG.name}, you agree to provide accurate property information, select your true account type (Owner or Agent), and comply with Nigerian law.
      </p>
      <p className="text-sm text-slate-600 leading-relaxed">
        {SITE_CONFIG.name} is a property listing directory and does not process payments or act as a legal party to rental or sale agreements. Users are solely responsible for inspecting properties and verifying documents before making any payment.
      </p>
    </div>
  );
}
