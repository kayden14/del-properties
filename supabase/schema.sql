-- ============================================================================
-- Nigeria Property Listing Platform (V1) - Supabase PostgreSQL Schema & RLS
-- Run this entire script inside your Supabase SQL Editor.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. PROFILES TABLE (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  whatsapp text,
  phone_verified boolean not null default false,
  account_type text not null check (account_type in ('owner', 'agent')),
  is_verified boolean not null default false,
  is_admin boolean not null default false,
  accepted_terms_at timestamptz,
  created_at timestamptz not null default now()
);

-- 2. LISTINGS TABLE
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,

  -- Core details
  title text not null,
  description text not null,
  category text not null check (category in ('land', 'house', 'room', 'other')),
  purpose text not null check (purpose in ('rent', 'sale')),
  price numeric not null check (price >= 0),
  is_negotiable boolean not null default false,

  -- Location
  state text not null,
  lga text not null,
  landmark text not null,
  near_campus text,

  -- Contact & Media
  phone text not null,
  whatsapp text not null,
  photos text[] not null default '{}',

  -- Land-specific fields
  land_size text,
  land_documents text[] not null default '{}',
  documents_verified boolean not null default false,

  -- House / Room-specific fields
  bedrooms integer,
  bathrooms integer,
  toilets integer,
  has_water boolean not null default false,
  has_electricity boolean not null default false,
  is_furnished boolean not null default false,

  -- Rent-specific fields & extra fees
  payment_period text check (payment_period in ('monthly', 'quarterly', 'yearly', '2_years')),
  agency_fee numeric not null default 0 check (agency_fee >= 0),
  agreement_fee numeric not null default 0 check (agreement_fee >= 0),
  caution_fee numeric not null default 0 check (caution_fee >= 0),

  -- Freshness, Trust & Growth
  status text not null default 'pending' check (status in ('pending', 'approved', 'rented', 'sold', 'rejected')),
  is_demo boolean not null default false,
  duplicate_flag text,
  view_count integer not null default 0,
  contact_clicks integer not null default 0,
  expires_at timestamptz not null default (now() + interval '30 days'),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_listings_status_expires on public.listings(status, expires_at desc, created_at desc);
create index if not exists idx_listings_state_lga on public.listings(state, lga);
create index if not exists idx_listings_category_purpose on public.listings(category, purpose);

-- 3. SAVED LISTINGS TABLE
create table if not exists public.saved_listings (
  user_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, listing_id)
);

-- 4. PROPERTY REQUESTS TABLE ("Request a property" + LGA demand)
create table if not exists public.property_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  requester_name text not null,
  phone text not null,
  category text not null check (category in ('land', 'house', 'room', 'other')),
  purpose text not null check (purpose in ('rent', 'sale')),
  state text not null,
  lga text not null,
  max_budget numeric,
  near_campus text,
  notes text,
  status text not null default 'open' check (status in ('open', 'matched', 'closed')),
  created_at timestamptz not null default now()
);

-- 5. LISTING REPORTS TABLE
create table if not exists public.listing_reports (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  reporter_id uuid references public.profiles(id) on delete set null,
  reason text not null,
  details text,
  status text not null default 'open' check (status in ('open', 'reviewed', 'dismissed')),
  created_at timestamptz not null default now()
);

-- ============================================================================
-- HELPER FUNCTIONS & TRIGGERS
-- ============================================================================

create or replace function public.is_admin_user()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_admin = true
  );
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_listings_updated_at on public.listings;
create trigger trg_listings_updated_at
  before update on public.listings
  for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone, whatsapp, phone_verified, account_type, accepted_terms_at)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'User'),
    new.raw_user_meta_data->>'phone',
    coalesce(new.raw_user_meta_data->>'whatsapp', new.raw_user_meta_data->>'phone'),
    coalesce((new.raw_user_meta_data->>'phone_verified')::boolean, false),
    case
      when new.raw_user_meta_data->>'account_type' in ('owner', 'agent')
      then new.raw_user_meta_data->>'account_type'
      else 'owner'
    end,
    now()
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Increment view_count / contact_clicks safely without needing owner auth
create or replace function public.increment_listing_metric(p_listing_id uuid, p_metric text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_metric = 'view' then
    update public.listings set view_count = view_count + 1 where id = p_listing_id;
  elsif p_metric = 'contact' then
    update public.listings set contact_clicks = contact_clicks + 1 where id = p_listing_id;
  end if;
end;
$$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.listings enable row level security;
alter table public.saved_listings enable row level security;
alter table public.property_requests enable row level security;
alter table public.listing_reports enable row level security;

-- PROFILES
drop policy if exists "Public can view profiles" on public.profiles;
create policy "Public can view profiles" on public.profiles for select using (true);

drop policy if exists "Users can update own non-privileged profile fields" on public.profiles;
create policy "Users can update own non-privileged profile fields"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and is_admin = (select is_admin from public.profiles where id = auth.uid())
    and is_verified = (select is_verified from public.profiles where id = auth.uid())
    and account_type = (select account_type from public.profiles where id = auth.uid())
  );

drop policy if exists "Admins can update any profile" on public.profiles;
create policy "Admins can update any profile"
  on public.profiles for update
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- LISTINGS
drop policy if exists "Public can view active approved listings" on public.listings;
create policy "Public can view active approved listings"
  on public.listings for select
  using (
    (status = 'approved' and expires_at > now())
    or auth.uid() = user_id
    or public.is_admin_user()
  );

drop policy if exists "Authenticated users can insert pending listings" on public.listings;
create policy "Authenticated users can insert pending listings"
  on public.listings for insert
  with check (
    auth.uid() = user_id
    and status = 'pending'
    and is_demo = false
  );

drop policy if exists "Owners can update own listings" on public.listings;
create policy "Owners can update own listings"
  on public.listings for update
  using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and (
      status in ('pending', 'rented', 'sold')
      or status = (select status from public.listings where id = listings.id)
    )
  );

drop policy if exists "Owners or admins can delete listings" on public.listings;
create policy "Owners or admins can delete listings"
  on public.listings for delete
  using (auth.uid() = user_id or public.is_admin_user());

drop policy if exists "Admins can update any listing" on public.listings;
create policy "Admins can update any listing"
  on public.listings for update
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- SAVED LISTINGS
drop policy if exists "Users can manage own saved listings" on public.saved_listings;
create policy "Users can manage own saved listings"
  on public.saved_listings for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- PROPERTY REQUESTS
drop policy if exists "Anyone can submit a property request" on public.property_requests;
create policy "Anyone can submit a property request"
  on public.property_requests for insert
  with check (true);

drop policy if exists "Admins can view and update property requests" on public.property_requests;
create policy "Admins can view and update property requests"
  on public.property_requests for select
  using (public.is_admin_user() or auth.uid() = user_id);

drop policy if exists "Admins can update property requests" on public.property_requests;
create policy "Admins can update property requests"
  on public.property_requests for update
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- LISTING REPORTS
drop policy if exists "Anyone can submit a listing report" on public.listing_reports;
create policy "Anyone can submit a listing report"
  on public.listing_reports for insert
  with check (true);

drop policy if exists "Only admins can view reports" on public.listing_reports;
create policy "Only admins can view reports"
  on public.listing_reports for select
  using (public.is_admin_user());

drop policy if exists "Only admins can update reports" on public.listing_reports;
create policy "Only admins can update reports"
  on public.listing_reports for update
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- STORAGE BUCKET
insert into storage.buckets (id, name, public)
values ('listing-photos', 'listing-photos', true)
on conflict (id) do nothing;

drop policy if exists "Public read access for listing photos" on storage.objects;
create policy "Public read access for listing photos"
  on storage.objects for select
  using (bucket_id = 'listing-photos');

drop policy if exists "Authenticated users can upload listing photos" on storage.objects;
create policy "Authenticated users can upload listing photos"
  on storage.objects for insert
  with check (
    bucket_id = 'listing-photos'
    and auth.role() = 'authenticated'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can delete own listing photos" on storage.objects;
create policy "Users can delete own listing photos"
  on storage.objects for delete
  using (
    bucket_id = 'listing-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- 6. SEARCH ANALYTICS TABLE
create table if not exists public.search_logs (
  id uuid primary key default gen_random_uuid(),
  state text,
  lga text,
  category text,
  purpose text,
  near_campus text,
  created_at timestamptz not null default now()
);

alter table public.search_logs enable row level security;

drop policy if exists "Anyone can log a search" on public.search_logs;
create policy "Anyone can log a search"
  on public.search_logs for insert
  with check (true);

drop policy if exists "Only admins can view search logs" on public.search_logs;
create policy "Only admins can view search logs"
  on public.search_logs for select
  using (public.is_admin_user());
