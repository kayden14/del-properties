import { createClient } from '@/lib/supabase/server';
import { DEMO_LISTINGS } from '@/data/demo-listings';
import type { Listing, ListingFilters } from '@/types/database';

function filterDemoListings(filters: ListingFilters = {}): Listing[] {
  let list = [...DEMO_LISTINGS];

  if (filters.state) {
    list = list.filter((l) => l.state.toLowerCase() === filters.state!.toLowerCase());
  }
  if (filters.lga) {
    list = list.filter((l) => l.lga.toLowerCase() === filters.lga!.toLowerCase());
  }
  if (filters.category) {
    list = list.filter((l) => l.category === filters.category);
  }
  if (filters.purpose) {
    list = list.filter((l) => l.purpose === filters.purpose);
  }
  if (filters.posterType) {
    list = list.filter((l) => l.profiles?.account_type === filters.posterType);
  }
  if (filters.nearCampus) {
    list = list.filter((l) => l.near_campus === filters.nearCampus);
  }
  if (filters.negotiableOnly) {
    list = list.filter((l) => l.is_negotiable);
  }
  if (filters.minPrice) {
    list = list.filter((l) => l.price >= filters.minPrice!);
  }
  if (filters.maxPrice) {
    list = list.filter((l) => l.price <= filters.maxPrice!);
  }
  if (filters.q) {
    const q = filters.q.toLowerCase();
    list = list.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.landmark.toLowerCase().includes(q) ||
        l.lga.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q)
    );
  }

  if (filters.sort === 'price_asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (filters.sort === 'price_desc') {
    list.sort((a, b) => b.price - a.price);
  } else {
    list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  return list;
}

export async function getApprovedListings(
  filters: ListingFilters = {},
  limit = 24
): Promise<{ listings: Listing[]; isDemo: boolean; error: string | null }> {
  try {
    const supabase = await createClient();
    if (!supabase) {
      return { listings: filterDemoListings(filters).slice(0, limit), isDemo: true, error: null };
    }

    let query = supabase
      .from('listings')
      .select('*, profiles(id, full_name, account_type, is_verified, phone_verified)')
      .eq('status', 'approved')
      .gt('expires_at', new Date().toISOString());

    if (filters.state) query = query.eq('state', filters.state);
    if (filters.lga) query = query.eq('lga', filters.lga);
    if (filters.category) query = query.eq('category', filters.category);
    if (filters.purpose) query = query.eq('purpose', filters.purpose);
    if (filters.nearCampus) query = query.eq('near_campus', filters.nearCampus);
    if (filters.negotiableOnly) query = query.eq('is_negotiable', true);
    if (filters.minPrice) query = query.gte('price', filters.minPrice);
    if (filters.maxPrice) query = query.lte('price', filters.maxPrice);
    if (filters.q) {
      query = query.or(
        `title.ilike.%${filters.q}%,landmark.ilike.%${filters.q}%,lga.ilike.%${filters.q}%`
      );
    }

    if (filters.sort === 'price_asc') {
      query = query.order('price', { ascending: true });
    } else if (filters.sort === 'price_desc') {
      query = query.order('price', { ascending: false });
    } else {
      query = query.order('created_at', { ascending: false });
    }

    const { data, error } = await query.limit(limit);

    if (error) {
      console.warn('Supabase listings query fallback:', error.message);
      return { listings: filterDemoListings(filters).slice(0, limit), isDemo: true, error: null };
    }

    let rows = (data || []) as Listing[];

    if (filters.posterType) {
      rows = rows.filter((r) => r.profiles?.account_type === filters.posterType);
    }

    if (rows.length === 0 && !filters.q && !filters.lga && !filters.category && !filters.purpose) {
      return { listings: filterDemoListings(filters).slice(0, limit), isDemo: true, error: null };
    }

    return { listings: rows, isDemo: false, error: null };
  } catch (err) {
    console.warn('getApprovedListings error:', err);
    return { listings: filterDemoListings(filters).slice(0, limit), isDemo: true, error: null };
  }
}

export async function getListingById(id: string): Promise<Listing | null> {
  const demoMatch = DEMO_LISTINGS.find((d) => d.id === id);
  if (demoMatch) return demoMatch;

  try {
    const supabase = await createClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('listings')
      .select('*, profiles(id, full_name, account_type, is_verified, phone_verified)')
      .eq('id', id)
      .single();

    if (error || !data) return null;
    return data as Listing;
  } catch {
    return null;
  }
}
