import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  FileCheck,
  GraduationCap,
  Calendar,
  Share2,
  MessageCircle,
  Lock,
  CheckCircle2,
  AlertCircle,
  Building,
  Briefcase,
  UserCheck,
} from 'lucide-react';
import { formatPrice, getCategoryLabel, getTransactionLabel, formatDate } from '@/lib/utils';
import VerificationBadge from '@/components/VerificationBadge';
import SafeImage from '@/components/SafeImage';
import { findFallbackPropertyBySlug } from '@/lib/fallback-properties';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  let property = null;
  try {
    property = await prisma.property.findUnique({
      where: { slug: params.slug },
      include: {
        district: {
          include: { city: { include: { state: true } } },
        },
        images: true,
      },
    });
  } catch (err) {
    property = findFallbackPropertyBySlug(params.slug);
  }
  if (!property) {
    property = findFallbackPropertyBySlug(params.slug);
  }

  if (!property) return { title: 'Property Not Found' };

  const location = `${property.district?.name}, ${property.district?.city?.name}`;
  return {
    title: `${property.title} - ${formatPrice(property.price)} | DELproperties`,
    description: `${getTransactionLabel(property.transactionType)} in ${location}. Verified direct owner with Danethicals Escrow Guard. Capped 5%–10% fee.`,
    openGraph: {
      title: property.title,
      description: `${formatPrice(property.price)} in ${location}. 100% Direct Owner Verified.`,
      images: property.images[0]?.url ? [{ url: property.images[0].url }] : [],
    },
  };
}

export default async function PropertyDetailPage({ params }) {
  let property = null;
  try {
    property = await prisma.property.findUnique({
      where: { slug: params.slug },
      include: {
        district: {
          include: {
            city: {
              include: { state: true },
            },
          },
        },
        images: {
          orderBy: { sortOrder: 'asc' },
        },
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            role: true,
            isVerified: true,
          },
        },
      },
    });
  } catch (err) {
    property = findFallbackPropertyBySlug(params.slug);
  }

  if (!property) {
    property = findFallbackPropertyBySlug(params.slug);
  }

  if (!property) {
    notFound();
  }

  // Savings calculation
  const traditionalRate = property.transactionType === 'RENT' ? 0.20 : 0.12;
  const delRate = property.transactionType === 'RENT' ? 0.05 : 0.06;
  const traditionalFee = property.price * traditionalRate;
  const delFee = property.price * delRate;
  const savings = traditionalFee - delFee;

  const districtName = property.district?.name;
  const cityName = property.district?.city?.name;
  const stateName = property.district?.city?.state?.name;
  const primaryImage = property.images[0]?.url || '/images/sample/placeholder.jpg';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
        <Link href="/" className="hover:text-emerald-600">Home</Link>
        <span>/</span>
        <Link href="/properties" className="hover:text-emerald-600">Properties</Link>
        <span>/</span>
        <Link href={`/properties?city=${property.district?.city?.slug}`} className="hover:text-emerald-600">
          {cityName}
        </Link>
        <span>/</span>
        <span className="text-slate-800 font-semibold truncate max-w-xs">{property.title}</span>
      </nav>

      {/* Main Listing Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs font-bold px-3 py-1 rounded-md bg-slate-900 text-white">
              {getTransactionLabel(property.transactionType)}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800">
              {getCategoryLabel(property.category)}
            </span>

            {/* Poster Tag */}
            {property.posterType === 'AGENT' ? (
              <span className="text-xs font-bold px-3 py-1 rounded-md bg-blue-700 text-white flex items-center gap-1 shadow-sm">
                <Briefcase className="w-3.5 h-3.5 text-blue-200" />
                <span>Listed by Agent</span>
              </span>
            ) : (
              <span className="text-xs font-bold px-3 py-1 rounded-md bg-emerald-700 text-white flex items-center gap-1 shadow-sm">
                <UserCheck className="w-3.5 h-3.5 text-emerald-200" />
                <span>Listed by Direct Owner</span>
              </span>
            )}

            {property.isVerified && (
              <VerificationBadge
                method={property.verificationMethod || 'DOCUMENT'}
                verifiedAt={property.verifiedAt}
                size="md"
              />
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
            {property.title}
          </h1>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 mt-2 font-medium">
            <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {property.address ? `${property.address}, ` : ''}
              {property.lga ? `${property.lga} LGA, ` : ''}
              {districtName}, {cityName}, {stateName}
            </span>
          </div>
        </div>

        {/* Price & Action Box (Desktop Right) */}
        <div className="lg:text-right shrink-0 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
            Direct Owner Asking Price
          </span>
          <div className="text-3xl font-black text-emerald-950">
            {formatPrice(property.price, property.currency)}
            {property.transactionType === 'RENT' && (
              <span className="text-xs font-normal text-slate-600"> /year</span>
            )}
          </div>
          <div className="text-xs font-semibold text-emerald-700 mt-1 flex items-center lg:justify-end gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Save ~{formatPrice(savings)} vs 20% middleman fees</span>
          </div>
        </div>
      </div>

      {/* Media Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
        <div className="md:col-span-2 aspect-[16/10] bg-slate-900 rounded-2xl overflow-hidden relative shadow-md">
          <SafeImage
            src={primaryImage}
            alt={property.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
          {(property.images.slice(1, 3).length > 0 ? property.images.slice(1, 3) : [null, null]).map(
            (img, idx) => (
              <div
                key={idx}
                className="aspect-[16/10] bg-slate-100 rounded-2xl overflow-hidden relative border border-slate-200 shadow-sm"
              >
                {img ? (
                  <SafeImage
                    src={img.url}
                    alt={img.caption || `Image ${idx + 2}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-50 text-slate-400 text-xs">
                    Danethicals Field Inspection
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>

      {/* Main Content Grid: Left Details & Right Escrow Checkout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Key Attributes Overview */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">
              Property Specifications
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              {property.bedrooms !== null && (
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block mb-0.5">Bedrooms</span>
                  <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                    <Bed className="w-4 h-4 text-emerald-600" />
                    <span>{property.bedrooms} Bed{property.bedrooms > 1 ? 's' : ''}</span>
                  </span>
                </div>
              )}

              {property.bathrooms !== null && (
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block mb-0.5">Bathrooms</span>
                  <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                    <Bath className="w-4 h-4 text-emerald-600" />
                    <span>{property.bathrooms} Bath{property.bathrooms > 1 ? 's' : ''}</span>
                  </span>
                </div>
              )}

              {property.plotSize && (
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block mb-0.5">Plot Size</span>
                  <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                    <Maximize2 className="w-4 h-4 text-emerald-600" />
                    <span>{property.plotSize} {property.plotUnit || ''}</span>
                  </span>
                </div>
              )}

              {property.titleType && (
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block mb-0.5">Title Document</span>
                  <span className="font-bold text-emerald-800 text-sm flex items-center gap-1.5">
                    <FileCheck className="w-4 h-4 text-emerald-600" />
                    <span>{property.titleType}</span>
                  </span>
                </div>
              )}

              {property.surveyStatus && (
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block mb-0.5">Survey Status</span>
                  <span className="font-bold text-slate-800 text-sm">
                    {property.surveyStatus}
                  </span>
                </div>
              )}

              {property.campusProximity && (
                <div className="p-3 bg-indigo-50 rounded-xl">
                  <span className="text-indigo-400 block mb-0.5">Campus Proximity</span>
                  <span className="font-bold text-indigo-900 text-sm flex items-center gap-1">
                    <GraduationCap className="w-4 h-4 text-indigo-600" />
                    <span>{property.campusProximity.replace(/_/g, ' ')}</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Detailed Description
            </h3>
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Danethicals Hybrid Verification Breakdown */}
          <div className="bg-gradient-to-br from-emerald-950 to-slate-900 text-white p-6 rounded-2xl border border-emerald-500/30 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              <div>
                <h4 className="font-bold text-base text-white">Danethicals Verification Report</h4>
                <p className="text-xs text-emerald-300">Privacy-First Data Protection Standard</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              This property has undergone Danethicals direct verification. Legal title documents (Deed of Assignment, Survey, or C of O) were reviewed privately by our legal desk and remain strictly confidential to protect the owner from public exposure.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Private Title Document Validated</span>
              </div>
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>On-Site Field Rep Physical Inspection</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Escrow Guard Checkout Gateway */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border-2 border-emerald-600 shadow-xl space-y-5 sticky top-20">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-1.5 font-black text-slate-900 text-sm">
                <Lock className="w-4 h-4 text-emerald-600" />
                <span>Danethicals Escrow Guard</span>
              </div>
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                Protected Transaction
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Your money never goes directly to an unknown agent. Deposit funds into the Danethicals Escrow account. Funds are released strictly upon physical key delivery and agreement sign-off.
            </p>

            {/* Fee Transparency Box */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between text-slate-600">
                <span>Property Asking Price:</span>
                <span className="font-bold text-slate-900">{formatPrice(property.price)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>DELproperties Escrow Fee ({(delRate * 100).toFixed(0)}%):</span>
                <span className="font-bold text-emerald-700">{formatPrice(delFee)}</span>
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between font-black text-slate-900 text-sm">
                <span>Total Escrow Deposit:</span>
                <span className="text-emerald-900">{formatPrice(property.price + delFee)}</span>
              </div>
              <p className="text-[10px] text-emerald-700 font-semibold pt-1">
                You save ~{formatPrice(savings)} compared to 20% traditional agent fees!
              </p>
            </div>

            {/* Payment & Initiation Action */}
            <Link
              href={`/escrow?propertyId=${property.id}&amount=${property.price}&type=${property.transactionType === 'RENT' ? 'RENTAL' : 'LAND_PURCHASE'}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm py-3 px-4 rounded-xl shadow-lg shadow-emerald-700/20 transition active:scale-95"
            >
              <Lock className="w-4 h-4" />
              <span>Initiate Escrow Deal</span>
            </Link>

            {/* WhatsApp Direct Inquiries */}
            <div className="pt-2 border-t border-slate-100">
              <a
                href={`https://wa.me/2348001234567?text=${encodeURIComponent(`Hello Danethicals Team, I am interested in property ${property.title} (ID: ${property.id}) priced at ${formatPrice(property.price)}. I want to verify details.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-green-50 hover:bg-green-100 text-green-800 border border-green-200 font-bold text-xs py-2.5 px-4 rounded-xl transition"
              >
                <MessageCircle className="w-4 h-4 text-green-600" />
                <span>Chat with Danethicals Rep</span>
              </a>
            </div>

            <p className="text-[10px] text-slate-400 text-center">
              Secured with Paystack & Flutterwave multi-channel gateways.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
