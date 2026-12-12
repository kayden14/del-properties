export type AccountType = 'owner' | 'agent';

export type ListingCategory = 'land' | 'house' | 'room' | 'other';

export type ListingPurpose = 'rent' | 'sale';

export type PaymentPeriod = 'monthly' | 'quarterly' | 'yearly' | '2_years';

export type ListingStatus = 'pending' | 'approved' | 'rented' | 'sold' | 'rejected';

export type LandDocumentType =
  | 'C of O'
  | "Governor's Consent"
  | 'Deed of Assignment'
  | 'Survey Plan'
  | 'Family Receipt'
  | 'None';

export interface Profile {
  id: string;
  full_name: string;
  phone: string | null;
  whatsapp: string | null;
  phone_verified: boolean;
  account_type: AccountType;
  is_verified: boolean;
  is_admin: boolean;
  accepted_terms_at: string | null;
  created_at: string;
}

export interface Listing {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: ListingCategory;
  purpose: ListingPurpose;
  price: number;
  is_negotiable: boolean;
  state: string;
  lga: string;
  landmark: string;
  near_campus: string | null;
  phone: string;
  whatsapp: string;
  photos: string[];

  // Land fields
  land_size: string | null;
  land_documents: LandDocumentType[];
  documents_verified: boolean;

  // House / Room fields
  bedrooms: number | null;
  bathrooms: number | null;
  toilets: number | null;
  has_water: boolean;
  has_electricity: boolean;
  is_furnished: boolean;

  // Rent fields
  payment_period: PaymentPeriod | null;
  agency_fee: number;
  agreement_fee: number;
  caution_fee: number;

  // Freshness, Trust & Growth
  status: ListingStatus;
  is_demo: boolean;
  duplicate_flag: string | null;
  view_count: number;
  contact_clicks: number;
  expires_at: string;
  created_at: string;
  updated_at: string;

  // Joined poster profile
  profiles?: Pick<Profile, 'id' | 'full_name' | 'account_type' | 'is_verified' | 'phone_verified'>;
}

export interface PropertyRequest {
  id: string;
  user_id: string | null;
  requester_name: string;
  phone: string;
  category: ListingCategory;
  purpose: ListingPurpose;
  state: string;
  lga: string;
  max_budget: number | null;
  near_campus: string | null;
  notes: string | null;
  status: 'open' | 'matched' | 'closed';
  created_at: string;
}

export interface ListingReport {
  id: string;
  listing_id: string;
  reporter_id: string | null;
  reason: string;
  details: string | null;
  status: 'open' | 'reviewed' | 'dismissed';
  created_at: string;
  listings?: Pick<Listing, 'id' | 'title' | 'state' | 'lga'>;
}

export interface ListingFilters {
  state?: string;
  lga?: string;
  category?: ListingCategory | '';
  purpose?: ListingPurpose | '';
  posterType?: AccountType | '';
  nearCampus?: string;
  negotiableOnly?: boolean;
  minPrice?: number;
  maxPrice?: number;
  q?: string;
  sort?: 'newest' | 'price_asc' | 'price_desc';
}
