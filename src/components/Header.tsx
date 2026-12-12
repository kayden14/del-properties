'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Building2,
  Heart,
  LogOut,
  Menu,
  PlusCircle,
  Search,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { createClient } from '@/lib/supabase/client';
import type { Profile } from '@/types/database';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    try {
      const supabase = createClient();

      const loadUser = async () => {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!mounted) return;
        setUserEmail(user?.email ?? null);
        if (user) {
          const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();
          if (mounted && data) setProfile(data as Profile);
        } else {
          setProfile(null);
        }
      };

      loadUser();

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(() => {
        loadUser();
      });

      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    } catch {
      return () => {
        mounted = false;
      };
    }
  }, []);

  const handleSignOut = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setProfile(null);
      setUserEmail(null);
      router.push('/');
      router.refresh();
    } catch {
      // ignore
    }
  };

  const navLinks = [
    { href: '/listings', label: 'Browse', icon: Search },
    { href: '/requests', label: 'Request Property', icon: Building2 },
    { href: '/safety-tips', label: 'Safety Tips', icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-brand-700 text-white flex items-center justify-center font-bold text-lg">
            P
          </div>
          <div className="leading-tight">
            <span className="font-bold text-slate-900 text-lg tracking-tight block">
              {SITE_CONFIG.name}
            </span>
            <span className="text-[11px] text-slate-500 hidden sm:block">
              Nigeria Property Directory
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? 'bg-brand-50 text-brand-800 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {profile?.is_admin && (
            <Link
              href="/admin"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                pathname.startsWith('/admin')
                  ? 'bg-amber-50 text-amber-800 font-semibold'
                  : 'text-amber-700 hover:bg-amber-50'
              }`}
            >
              Admin
            </Link>
          )}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {userEmail ? (
            <>
              <Link
                href="/saved"
                className="p-2 rounded-lg text-slate-600 hover:text-brand-700 hover:bg-slate-50 transition"
                title="Saved Properties"
              >
                <Heart className="w-5 h-5" />
              </Link>
              <Link
                href="/my-listings"
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition flex items-center gap-1.5"
              >
                <User className="w-4 h-4 text-slate-500" />
                <span>My Listings</span>
              </Link>
              <Link
                href="/post"
                className="px-4 py-2 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition flex items-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Post Property</span>
              </Link>
              <button
                onClick={handleSignOut}
                className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-300 text-slate-800 hover:bg-slate-50 transition"
              >
                Sign up
              </Link>
              <Link
                href="/post"
                className="px-4 py-2 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition flex items-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Post Property</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {item.label}
            </Link>
          ))}
          {profile?.is_admin && (
            <Link
              href="/admin"
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-amber-700 bg-amber-50"
            >
              Admin Dashboard
            </Link>
          )}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            {userEmail ? (
              <>
                <Link
                  href="/my-listings"
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  My Listings
                </Link>
                <Link
                  href="/saved"
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Saved Properties
                </Link>
                <Link
                  href="/post"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center px-4 py-2.5 rounded-lg bg-brand-700 text-white text-sm font-semibold"
                >
                  Post Property
                </Link>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    handleSignOut();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-center px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-800"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="text-center px-3 py-2.5 rounded-lg bg-brand-700 text-white text-sm font-semibold"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
