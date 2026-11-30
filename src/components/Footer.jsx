import Link from 'next/link';
import { Shield, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center text-white">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <span className="text-base font-bold text-white tracking-tight">
                  DEL<span className="text-emerald-400">properties</span>
                </span>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
                  Danethicals Limited
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Direct owner proptech connecting tenants and buyers directly with title-verified property owners across Osun State and partner regions. Protected by Danethicals Escrow Guard.
            </p>

            <div className="space-y-1.5 text-xs text-slate-400 pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Anchor: Ile-Ife &amp; Osogbo, Osun State, Nigeria</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>+234 800 DEL PROP</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>contact@delproperties.com</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h5 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Marketplace
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/properties" className="text-slate-400 hover:text-white transition">
                  Browse Properties
                </Link>
              </li>
              <li>
                <Link href="/properties?category=RESIDENTIAL" className="text-slate-400 hover:text-white transition">
                  Houses &amp; Flats
                </Link>
              </li>
              <li>
                <Link href="/properties?category=STUDENT_APARTMENT" className="text-slate-400 hover:text-white transition">
                  Student Hostels
                </Link>
              </li>
              <li>
                <Link href="/properties?category=LAND" className="text-slate-400 hover:text-white transition">
                  Landed Property
                </Link>
              </li>
              <li>
                <Link href="/requests" className="text-slate-400 hover:text-white transition">
                  Property Request Board
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h5 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Services
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/escrow" className="text-slate-400 hover:text-white transition">
                  Escrow Guard
                </Link>
              </li>
              <li>
                <Link href="/construction" className="text-slate-400 hover:text-white transition">
                  Building Estimator
                </Link>
              </li>
              <li>
                <Link href="/properties/new" className="text-slate-400 hover:text-white transition">
                  Post a Property
                </Link>
              </li>
            </ul>
          </div>

          {/* Danethicals / Company */}
          <div>
            <h5 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Danethicals
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-slate-400">Danethicals Limited</span>
              </li>
              <li>
                <span className="text-slate-400">RC: Verified Entity</span>
              </li>
              <li>
                <span className="text-slate-400">Terms of Escrow</span>
              </li>
              <li>
                <span className="text-slate-400">Privacy Policy</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Danethicals Limited. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Low-Bandwidth Mobile Optimized</span>
            <span>•</span>
            <span>Osun State Anchor</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
