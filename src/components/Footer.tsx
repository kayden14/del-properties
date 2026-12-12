import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h3 className="text-white font-bold text-lg">{SITE_CONFIG.name}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            <p className="text-xs text-slate-400">{SITE_CONFIG.officeAddress}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Explore
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/listings" className="hover:text-white transition">
                  All Properties
                </Link>
              </li>
              <li>
                <Link href="/osun/ife-central/room" className="hover:text-white transition">
                  Rooms in Ife Central (OAU)
                </Link>
              </li>
              <li>
                <Link href="/osun/osogbo/house" className="hover:text-white transition">
                  Houses in Osogbo
                </Link>
              </li>
              <li>
                <Link href="/osun/osogbo/land" className="hover:text-white transition">
                  Land in Osogbo
                </Link>
              </li>
              <li>
                <Link href="/requests" className="hover:text-white transition">
                  Request a Property
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Trust &amp; Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/safety-tips" className="hover:text-white transition">
                  Safety Tips
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/terms" className="hover:text-white transition">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Always inspect properties in person before making any payment.</p>
        </div>
      </div>
    </footer>
  );
}
