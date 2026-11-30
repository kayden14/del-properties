# Vercel Deployment Guide for DELproperties (Danethicals Limited)

This Next.js 14 platform is production-ready for deployment to Vercel.

---

### Step 1: Create a GitHub Repository & Push

1. Go to [GitHub](https://github.com/new) and create a new repository (e.g. `delproperties`).
2. Run the following commands in your terminal:
   ```bash
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/delproperties.git
   git branch -M main
   git push -u origin main
   ```

---

### Step 2: Database Setup for Production (PostgreSQL)

Because Vercel runs on a serverless architecture, SQLite file databases (`dev.db`) cannot be written to on Vercel. You will need a hosted PostgreSQL database (free on Neon, Supabase, or Vercel Postgres).

1. Create a free PostgreSQL database on:
   - **[Neon.tech](https://neon.tech)** (Recommended, 1-click free Postgres) OR
   - **[Supabase.com](https://supabase.com)** OR
   - **Vercel Postgres** (directly in your Vercel project dashboard under the "Storage" tab)
2. In `prisma/schema.prisma`, switch the datasource provider to `postgresql`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Run migrations / push to your production database:
   ```bash
   npx prisma db push
   node prisma/seed.js
   ```

---

### Step 3: Deploy to Vercel

1. Go to [Vercel](https://vercel.com/new) and log in.
2. Select **"Import Git Repository"** and select your `delproperties` repository.
3. In **Environment Variables**, add the following:

| Key | Example Value | Description |
|---|---|---|
| `DATABASE_URL` | `postgresql://user:pass@host/delproperties?sslmode=require` | Your Neon / Supabase / Vercel Postgres URL |
| `NEXTAUTH_SECRET` | `generate-a-strong-secret-token` | NextAuth JWT signing secret |
| `NEXTAUTH_URL` | `https://your-app.vercel.app` | Your deployed Vercel domain |
| `NEXT_PUBLIC_APP_URL` | `https://your-app.vercel.app` | Public canonical site URL |
| `NEXT_PUBLIC_APP_NAME` | `DELproperties` | App brand name |
| `NEXT_PUBLIC_COMPANY_NAME` | `Danethicals Limited` | Operating company name |
| `NEXT_PUBLIC_WHATSAPP_SUPPORT` | `+2348000000000` | Support WhatsApp number |
| `NEXT_PUBLIC_ESCROW_FEE_RENT_PERCENT` | `5` | Escrow rental fee rate (5%) |
| `NEXT_PUBLIC_ESCROW_FEE_BUY_PERCENT` | `10` | Escrow buy/sell fee rate (10%) |

4. Click **Deploy**. Vercel will run `prisma generate && next build` and deploy your site live with high performance and low-latency edge caching!
