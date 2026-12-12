import { SITE_CONFIG } from '@/config/site';

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-4">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="text-sm text-slate-600 leading-relaxed">
        {SITE_CONFIG.name} collects your name, email address, phone number, WhatsApp number, and property listing details solely to operate the property directory and connect seekers with posters.
      </p>
      <p className="text-sm text-slate-600 leading-relaxed">
        We do not sell your personal data. You may delete your listings or contact support to remove your account at any time.
      </p>
    </div>
  );
}
