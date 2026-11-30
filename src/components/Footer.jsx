import Link from 'next/link';
import { Shield, MapPin, Phone, Mail, Building, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      {/* Trust Banner */}
      <div className="border-b border-slate-800/80 bg-slate-900/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Capped 5%–10% Direct Rate</h4>
              <p className="text-slate-400 text-xs mt-0.5">
                Eliminating predatory 15%–20%+ agency markups across Osun and Lagos real estate.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Privacy-First Hybrid Badge</h4>
              <p className="text-slate-400 text-xs mt-0.5">
                Every listing is verified through private legal deed checks or physical on-site field visits.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Integrated Danethicals Escrow</h4>
              <p className="text-slate-400 text-xs mt-0.5">
                Buyer & tenant deposits held securely until physical key handover or title confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-700/30">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white leading-tight">
                  DEL<span className="text-emerald-400">properties</span>
                </span>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                  Danethicals Limited
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              DELproperties is Nigeria&apos;s leading low-fee proptech platform. We connect prospective tenants, home buyers, and developers directly with genuine title-holding property owners through our privacy-first verification desk and integrated escrow protection.
            </p>

            <div className="space-y-1.5 text-xs text-slate-400 pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Anchor HQ: Ile-Ife & Osogbo, Osun State, Nigeria</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+234 800 DEL PROP (WhatsApp: +234 800 123 4567)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>escrow@delproperties.com | desk@danethicals.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-wider mb-3">
              Platform
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/properties" className="text-slate-400 hover:text-emerald-400 transition">
                  Browse Properties
                </Link>
              </li>
              <li>
                <Link href="/requests" className="text-slate-400 hover:text-emerald-400 transition">
                  Property Request Board
                </Link>
              </li>
              <li>
                <Link href="/escrow" className="text-slate-400 hover:text-emerald-400 transition">
                  Danethicals Escrow Guard
                </Link>
              </li>
              <li>
                <Link href="/construction" className="text-slate-400 hover:text-emerald-400 transition">
                  Building Cost Estimator
                </Link>
              </li>
              <li>
                <Link href="/properties/new" className="text-slate-400 hover:text-emerald-400 transition">
                  List Property (Self-Service)
                </Link>
              </li>
            </ul>
          </div>

          {/* Anchor Geographic Zones */}
          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-wider mb-3">
              Anchor Zones
            </h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/properties?city=ile-ife" className="hover:text-emerald-400 transition">
                  Ile-Ife (OAU Campus, Mayfair, Modakeke)
                </Link>
              </li>
              <li>
                <Link href="/properties?city=osogbo" className="hover:text-emerald-400 transition">
                  Osogbo (GRA, Oke Fia, Aregbe)
                </Link>
              </li>
              <li>
                <Link href="/properties?city=ede" className="hover:text-emerald-400 transition">
                  Ede (Federal Poly Axis)
                </Link>
              </li>
              <li>
                <Link href="/properties?city=ilesa" className="hover:text-emerald-400 transition">
                  Ilesa & Greater Osun
                </Link>
              </li>
              <li>
                <Link href="/properties?state=lagos" className="hover:text-emerald-400 transition">
                  Lagos (Lekki Phase 1, Ajah Corridor)
                </Link>
              </li>
            </ul>
          </div>

          {/* Construction & Partners */}
          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-wider mb-3">
              Construction Portal
            </h5>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              In partnership with our Lagos & Osun structural engineering affiliates.
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/construction" className="text-slate-400 hover:text-emerald-400 transition flex items-center gap-1">
                  <span>3D Architectural Showcase</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                </Link>
              </li>
              <li>
                <Link href="/construction#estimator" className="text-slate-400 hover:text-emerald-400 transition">
                  Hostel & Bungalow Cost Estimator
                </Link>
              </li>
              <li>
                <Link href="/construction" className="text-slate-400 hover:text-emerald-400 transition">
                  Perimeter Fencing Quotes
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Danethicals Limited. All rights reserved. DELproperties is a trademark of Danethicals Limited.
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Privacy-First Architecture</span>
            <span>•</span>
            <span>Low-Bandwidth PWA</span>
            <span>•</span>
            <span>Version 1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
