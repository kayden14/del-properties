'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import PropertyCard from '@/components/PropertyCard';
import type { Listing } from '@/types/database';

export default function SavedPropertiesPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const supabase = createClient();
        const { data: auth } = await supabase.auth.getUser();
        if (!auth.user) {
          setUserId(null);
          setLoading(false);
          return;
        }
        setUserId(auth.user.id);

        const { data } = await supabase
          .from('saved_listings')
          .select('listing_id, listings(*, profiles(id, full_name, account_type, is_verified, phone_verified))')
          .eq('user_id', auth.user.id);

        const items = (data || [])
          .map((row: { listings: Listing | Listing[] | null }) =>
            Array.isArray(row.listings) ? row.listings[0] : row.listings
          )
          .filter(Boolean) as Listing[];

        setListings(items);
      } catch {
        setListings([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return <div className="py-20 text-center text-sm text-slate-500">Loading saved properties...</div>;
  }

  if (!userId) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-2xl text-center space-y-4">
        <Heart className="w-8 h-8 text-slate-400 mx-auto" />
        <h1 className="text-xl font-bold text-slate-900">Log in to view Saved Properties</h1>
        <Link href="/login" className="inline-block px-5 py-2.5 rounded-lg bg-brand-700 text-white text-xs font-semibold">
          Log in
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Saved Properties</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Properties you bookmarked for later comparison.
        </p>
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-14 border border-slate-200 rounded-2xl bg-slate-50 space-y-3">
          <p className="text-sm text-slate-600">No saved properties yet.</p>
          <Link href="/listings" className="inline-block px-4 py-2 rounded-lg bg-brand-700 text-white text-xs font-semibold">
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((item) => (
            <PropertyCard key={item.id} listing={item} />
          ))}
        </div>
      )}
    </div>
  );
}
