import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Providers } from '@/components/Providers';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'DELproperties | Direct Owner Proptech & Escrow Platform (Osun & Lagos)',
    template: '%s | DELproperties by Danethicals Limited',
  },
  description:
    'Eliminating predatory 15%–20%+ agency fees. Connect directly with verified property owners in Ile-Ife, Osogbo, Osun State, and Lekki-Ajah with Danethicals Escrow Guard.',
  keywords: [
    'DELproperties',
    'Danethicals Limited',
    'Ile-Ife real estate',
    'OAU student apartments',
    'Osogbo land for sale',
    'Osun State properties',
    'Lekki Ajah direct owner properties',
    'Nigeria escrow real estate',
    'direct owner property Nigeria',
    'building cost estimator Nigeria',
  ],
  authors: [{ name: 'Danethicals Limited' }],
  manifest: '/manifest.json',

  icons: {
    icon: '/favicon.ico',
    apple: '/icons/icon-192x192.png',
  },
  openGraph: {
    title: 'DELproperties | Direct Verified Real Estate & Escrow Guard',
    description:
      'Buy or rent directly from verified landlords in Ile-Ife, Osogbo, and Lagos with capped 5%–10% fees.',
    url: 'https://delproperties.danethicals.com',
    siteName: 'DELproperties',
    locale: 'en_NG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DELproperties | Direct Real Estate with Danethicals Escrow',
    description: 'Capped 5%–10% fees across Osun State and Lekki-Ajah corridor.',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#059669',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#fafaf9] text-slate-900 font-sans antialiased selection:bg-emerald-500 selection:text-white">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
