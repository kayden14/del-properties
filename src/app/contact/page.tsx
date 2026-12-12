import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Contact Support</h1>
      <p className="text-sm text-slate-600">
        Need help with a listing, poster verification, or reporting suspicious activity? Reach out to our team.
      </p>
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 text-sm text-slate-700">
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-brand-700" />
          <span>{SITE_CONFIG.officeAddress}</span>
        </div>
        <div className="flex items-center gap-3">
          <Phone className="w-5 h-5 text-brand-700" />
          <span>{SITE_CONFIG.supportPhone}</span>
        </div>
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-brand-700" />
          <span>{SITE_CONFIG.supportEmail}</span>
        </div>
      </div>
    </div>
  );
}
