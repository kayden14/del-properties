# DELproperties — Proptech & Construction Platform

**Parent Entity:** Danethicals Limited  
**Primary Anchor Location:** Ile-Ife & Osun State, Nigeria (Nationwide Architecture)  
**Target Platform:** Mobile-First, Low-Bandwidth Progressive Web Application (PWA)

---

## 1. Executive Summary & Market Positioning

DELproperties is a proptech platform built for Danethicals Limited to eliminate predatory 15%–20%+ agency fees across Osun State (Ile-Ife, Osogbo, Ilesa, Ede), the Lekki-Ajah corridor in Lagos, and the broader Nigerian real estate market.

By connecting buyers and tenants directly with verified property owners, DELproperties caps transaction charges at a transparent **5% (Rentals) to 6% (Purchases)** (capped at 10% maximum).

### Key Differentiators:
- **Danethicals Escrow Guard:** Funds held securely until physical verification, key handover, or milestone sign-off.
- **Privacy-First Hybrid Verification:** Private legal document checks (strictly hidden from public view) or on-site physical field inspections by Danethicals reps.
- **Two-Sided Market Engine:** Supply-side inventory + demand-side "Property Request Board".
- **Integrated Construction & Engineering Desk:** Interactive building cost estimator linked with partner Lagos & Osun structural engineering firms with milestone tranche releases.
- **Low-Bandwidth Mobile PWA:** Client-side image auto-compression, lightweight bundles, and offline service worker caching.

---

## 2. System Architecture

```
DELproperties (Next.js 14 App Router)
├── Prisma ORM + SQLite (dev) / PostgreSQL (prod ready)
│   ├── User & Auth (Seeker, Owner, Field Rep, Admin)
│   ├── Geographic Hierarchy (Country → State → City → District/Zone)
│   ├── Properties & Media
│   ├── Verifications & Field Inspections
│   ├── Danethicals Escrow Guard (Transactions & Milestones)
│   ├── Demand-Side Property Request Board
│   └── Construction Projects & Interactive Quotes
├── NextAuth.js Credentials & Role-Based Access Control
├── Tailwind CSS Design System (Emerald / Amber Theme)
└── Client-Side Image Compression (browser-image-compression)
```

---

## 3. Core Functional Modules

### Module A: Dual-Workflow Listing Engine (Supply-Side)
- **Self-Service Owner Portal (`/properties/new`):** Landlords create accounts, upload photos with client-side auto-compression, set pricing, and choose verification method.
- **Assisted/Manual Publishing Workflow:** Dedicated modal for non-tech-savvy owners to submit property documents and photos via WhatsApp or phone consultation directly to Danethicals reps.
- **Catalog Categories:** Landed Property (Title type, plot dimensions, survey status), Residential & Student Apartments (Beds, baths, campus proximity for OAU), Commercial Outlets.

### Module B: Demand-Side "Property Request Board" (`/requests`)
- Public request engine where prospective tenants and buyers post specific requirements (Budget, Target Zone, Transaction Type: Rent/Buy/Lease, Timeline, Campus Proximity).
- Automated admin matchmaking alerts enabling Danethicals reps to connect requests directly with verified owners.

### Module C: Privacy-First Hybrid Verification Engine
- **Option 1 (Private Document Upload):** Owners upload proof of ownership (C of O, Deed of Assignment, Governor's Consent, Registered Survey). Documents are strictly hidden from public view to guarantee data privacy.
- **Option 2 (Physical Inspection):** Danethicals field reps conduct physical on-site inspections to inspect GPS coordinates, boundaries, and owner identity, awarding the trusted **100% Direct Owner Verified** badge.

### Module D: Danethicals Escrow Guard Gateway (`/escrow`)
- **Rental Securitization:** Locks tenant deposits in escrow until key delivery and property inspection sign-off.
- **Land Tranche Releases:** Milestone-based payments released upon survey confirmation and title verification.
- **Construction Tranches:** Project funds released to partner construction firm in stages (Foundation, Lintel, Roofing, Finishing).
- Reference code tracking and live status inspection for all parties.

### Module E: Construction & Development Portal (`/construction`)
- **Interactive Building Cost Estimator:** Real-time budget estimation for Bungalows, Duplexes, Student Hostels, and Perimeter Fencing in Osun State and Lagos.
- Generates 4-phase milestone payment breakdowns with direct quote request submission.
- **Project Portfolio Showcase:** 3D architectural renders, structural engineering specs, and completed builds executed by the partner Lagos engineering firm.

### Module F: Admin Control Center (`/admin`)
- **Listings Desk:** Approve, reject, feature, or archive properties.
- **Verification Desk:** Review uploaded legal ownership documents privately and assign inspection badges.
- **Escrow Manager:** Track deposits, authorize milestone releases, and manage dispute resolution.
- **Matchmaking Console:** Connect Property Request Board submissions with matching active inventory.
- **Construction Desk:** Review custom building quote requests.

---

## 4. Test Accounts & Credentials

All test accounts use the password: `password123`

| Role | Email | Password | Permissions |
|---|---|---|---|
| **Admin** | `admin@delproperties.com` | `password123` | Full control center, verification, escrow, matchmaking |
| **Field Rep** | `rep@delproperties.com` | `password123` | Field inspection logging and verification reviews |
| **Owner 1** | `owner@example.com` | `password123` | Landlord with verified landed property in Ile-Ife |
| **Owner 2** | `owner2@example.com` | `password123` | Landlord with verified student apartment near OAU |
| **Buyer / Seeker** | `buyer@example.com` | `password123` | Seeker with demand requests and escrow payments |

---

## 5. Getting Started & Development

### Prerequisites
- Node.js v18+ (tested on Node v22.13.0) or Bun (v1.3.13)
- SQLite3 (default for local development)

### Environment Variables
Copy `.env.example` to `.env`:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="delproperties_super_secure_secret_key_change_in_production"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_ESCROW_FEE_RENT_PERCENT=5
NEXT_PUBLIC_ESCROW_FEE_BUY_PERCENT=6
NEXT_PUBLIC_WHATSAPP_SUPPORT="+2348000000000"
```

### Installation & Database Setup
```bash
# Install dependencies
bun install
# or
npm install

# Push database schema & generate Prisma client
npx prisma db push
npx prisma generate

# Seed sample Nigerian data (Osun State, Lagos, properties, projects)
node prisma/seed.js
```

### Running the Application
```bash
# Development mode
npm run dev

# Production build & start
npm run build
npm run start
```
The application will be live at `http://localhost:3000`.

---

## 6. Geographic Coverage (Initial Anchor)

- **Osun State (Anchor):**
  - **Ile-Ife:** Modakeke, Mayfair, OAU Campus Area, Sabo, Opa Road, Ilode, Enuwa, Lagere.
  - **Osogbo:** GRA Osogbo, Oke Fia, Aregbe, Ogo Oluwa.
  - **Ilesa & Ede.**
- **Lagos State (Partner Expansion):**
  - **Lekki:** Lekki Phase 1, Lekki Phase 2, Chevron, VGC.
  - **Ajah:** Sangotedo, Abraham Adesanya, Ogombo.

---

## 7. License & Ownership

Source code ownership is exclusively retained by **Danethicals Limited**. All rights reserved.

