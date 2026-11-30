'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import {
  Shield,
  Home,
  FileSpreadsheet,
  Hammer,
  PlusCircle,
  Menu,
  X,
  User,
  LogOut,
  SlidersHorizontal,
  MessageCircle,
  Download,
} from 'lucide-react';
import WhatsAppAssistedModal from './WhatsAppAssistedModal';

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstall(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setCanInstall(false);
    }
    setDeferredPrompt(null);
  };

  const navLinks = [
    { href: '/properties', label: 'Properties', icon: Home },
    { href: '/requests', label: 'Request Board', icon: FileSpreadsheet },
    { href: '/escrow', label: 'Escrow Guard', icon: Shield, badge: '5-10%' },
    { href: '/construction', label: 'Construction', icon: Hammer },
  ];

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Top Banner: Low-fee & Escrow Assurance */}
      <div className="bg-emerald-950 text-emerald-200 text-xs py-1.5 px-4 text-center font-medium border-b border-emerald-800/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <span className="hidden sm:inline">
            🛡️ <strong className="text-white">Direct Owner Proptech:</strong> Landlords Post Free (No Agents) • Renters &amp; Buyers Pay Only 5%–10% Capped Commission via Danethicals Escrow
          </span>
          <span className="sm:hidden text-center w-full">
            🛡️ Direct Owner Properties • Capped 5%–10% Fee (Zero Agents)
          </span>
          <div className="hidden md:flex items-center gap-3 text-xs">
            <button
              onClick={() => setShowWhatsAppModal(true)}
              className="text-emerald-300 hover:text-white flex items-center gap-1 transition"
            >
              <MessageCircle className="w-3.5 h-3.5 text-green-400" />
              <span>Assisted Landlord Desk</span>
            </button>
            <span className="text-emerald-600">|</span>
            <span className="text-emerald-300">Anchor: Ile-Ife &amp; Osogbo</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition">
                <Shield className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-slate-900 leading-tight">
                  DEL<span className="text-emerald-600">properties</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">
                  Danethicals Limited
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                      active
                        ? 'text-emerald-700 bg-emerald-50 font-semibold'
                        : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="hidden sm:flex items-center gap-2.5">
              {canInstall && (
                <button
                  onClick={handleInstallClick}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Install App</span>
                </button>
              )}

              <Link
                href="/properties/new"
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-3.5 py-2 rounded-xl shadow-sm shadow-emerald-700/20 transition active:scale-95"
              >
                <PlusCircle className="w-4 h-4 text-emerald-200" />
                <span>Post Property (Free)</span>
              </Link>

              {session ? (
                <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                  {session.user.role === 'ADMIN' && (
                    <Link
                      href="/admin"
                      className="text-xs bg-slate-900 text-white font-semibold px-2.5 py-1.5 rounded-md hover:bg-slate-800 transition flex items-center gap-1"
                    >
                      <SlidersHorizontal className="w-3 h-3" />
                      <span>Admin</span>
                    </Link>
                  )}
                  <span className="text-xs font-medium text-slate-700 max-w-[100px] truncate">
                    {session.user.firstName || session.user.name}
                  </span>
                  <button
                    onClick={() => signOut()}
                    className="p-1.5 text-slate-500 hover:text-red-600 rounded-md transition"
                    title="Log Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-emerald-700 px-3 py-2 rounded-lg hover:bg-slate-50 transition"
                >
                  <User className="w-4 h-4" />
                  <span>Sign In</span>
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/properties/new"
                className="p-2 bg-emerald-600 text-white rounded-lg"
                title="Post Property"
              >
                <PlusCircle className="w-4 h-4" />
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-700 hover:text-emerald-600 hover:bg-slate-100 rounded-lg transition"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
            <nav className="space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                      active
                        ? 'text-emerald-700 bg-emerald-50 font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${active ? 'text-emerald-600' : 'text-slate-400'}`} />
                      <span>{link.label}</span>
                    </div>
                    {link.badge && (
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-slate-200 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowWhatsAppModal(true);
                }}
                className="w-full flex items-center justify-center gap-2 bg-green-50 text-green-700 border border-green-200 font-semibold text-sm py-2.5 px-4 rounded-lg hover:bg-green-100 transition"
              >
                <MessageCircle className="w-4 h-4 text-green-600" />
                <span>Assisted WhatsApp Listing</span>
              </button>

              {session?.user?.role === 'ADMIN' && (
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white font-semibold text-sm py-2.5 px-4 rounded-lg"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Admin Control Center</span>
                </Link>
              )}

              {session ? (
                <div className="flex items-center justify-between pt-2">
                  <div className="text-sm">
                    <p className="font-semibold text-slate-800">{session.user.name}</p>
                    <p className="text-xs text-slate-500">{session.user.email}</p>
                  </div>
                  <button
                    onClick={() => signOut()}
                    className="flex items-center gap-1 text-xs text-red-600 font-medium py-1.5 px-3 rounded bg-red-50"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Log Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center text-sm font-semibold py-2 px-3 border border-slate-300 rounded-lg text-slate-700"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center text-sm font-semibold py-2 px-3 bg-emerald-600 text-white rounded-lg"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* WhatsApp Assisted Publishing Modal */}
      <WhatsAppAssistedModal
        isOpen={showWhatsAppModal}
        onClose={() => setShowWhatsAppModal(false)}
      />
    </>
  );
}
