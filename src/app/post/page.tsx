'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import imageCompression from 'browser-image-compression';
import toast from 'react-hot-toast';
import { Loader2, Upload, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getLgasByState, NIGERIA_LOCATIONS } from '@/data/locations';
import { CAMPUS_OPTIONS, formatNaira, LAND_DOCUMENT_OPTIONS } from '@/lib/utils';
import type { LandDocumentType, ListingCategory, ListingPurpose, PaymentPeriod } from '@/types/database';

export default function PostPropertyPage() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Core
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ListingCategory>('house');
  const [purpose, setPurpose] = useState<ListingPurpose>('rent');
  const [price, setPrice] = useState('');
  const [isNegotiable, setIsNegotiable] = useState(false);

  // Location
  const [state, setState] = useState('Osun');
  const [lga, setLga] = useState('Ife Central');
  const [landmark, setLandmark] = useState('');
  const [nearCampus, setNearCampus] = useState('');

  // Contact & Photos
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  // Land
  const [landSize, setLandSize] = useState('');
  const [landDocuments, setLandDocuments] = useState<LandDocumentType[]>(['Survey Plan']);

  // House / Room
  const [bedrooms, setBedrooms] = useState('1');
  const [bathrooms, setBathrooms] = useState('1');
  const [toilets, setToilets] = useState('1');
  const [hasWater, setHasWater] = useState(true);
  const [hasElectricity, setHasElectricity] = useState(true);
  const [isFurnished, setIsFurnished] = useState(false);

  // Rent
  const [paymentPeriod, setPaymentPeriod] = useState<PaymentPeriod>('yearly');
  const [agencyFee, setAgencyFee] = useState('0');
  const [agreementFee, setAgreementFee] = useState('0');
  const [cautionFee, setCautionFee] = useState('0');

  const { lgas, comingSoon } = getLgasByState(state);

  useEffect(() => {
    try {
      const supabase = createClient();
      supabase.auth.getUser().then(({ data }) => {
        setUserId(data.user?.id ?? null);
        setAuthChecked(true);
      });
    } catch {
      setAuthChecked(true);
    }
  }, []);

  const totalMoveIn =
    Number(price || 0) +
    Number(agencyFee || 0) +
    Number(agreementFee || 0) +
    Number(cautionFee || 0);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !userId) return;

    setUploading(true);
    try {
      const supabase = createClient();
      const uploadedUrls: string[] = [];

      for (const file of Array.from(files).slice(0, 6 - photos.length)) {
        const compressed = await imageCompression(file, {
          maxSizeMB: 0.35,
          maxWidthOrHeight: 1280,
          useWebWorker: true,
        });

        const ext = file.name.split('.').pop() || 'jpg';
        const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

        const { error } = await supabase.storage
          .from('listing-photos')
          .upload(path, compressed, { upsert: false });

        if (error) {
          toast.error(`Upload failed: ${error.message}`);
          continue;
        }

        const { data: pub } = supabase.storage.from('listing-photos').getPublicUrl(path);
        if (pub?.publicUrl) uploadedUrls.push(pub.publicUrl);
      }

      setPhotos((prev) => [...prev, ...uploadedUrls]);
      if (uploadedUrls.length > 0) toast.success(`${uploadedUrls.length} photo(s) uploaded`);
    } catch {
      toast.error('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const toggleDoc = (doc: LandDocumentType) => {
    setLandDocuments((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) {
      toast.error('Please log in first');
      return;
    }
    if (comingSoon || !lga) {
      toast.error('Please select a state with active LGAs (Osun State)');
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();

      // Duplicate check (phone, description, or photos) for admin review
      let duplicateFlag: string | null = null;
      const { data: dupes } = await supabase
        .from('listings')
        .select('id, phone, description, photos')
        .or(`phone.eq.${phone.trim()},description.eq.${description.trim()}`)
        .limit(1);

      let photoDupeFound = false;
      if (photos.length > 0) {
        const { data: photoDupes } = await supabase
          .from('listings')
          .select('id')
          .overlaps('photos', photos)
          .limit(1);
        photoDupeFound = Boolean(photoDupes && photoDupes.length > 0);
      }

      if ((dupes && dupes.length > 0) || photoDupeFound) {
        duplicateFlag = 'Possible duplicate photo, phone, or description detected';
      }

      const { error } = await supabase.from('listings').insert({
        user_id: userId,
        title: title.trim(),
        description: description.trim(),
        category,
        purpose,
        price: Number(price || 0),
        is_negotiable: isNegotiable,
        state,
        lga,
        landmark: landmark.trim(),
        near_campus: nearCampus || null,
        phone: phone.trim(),
        whatsapp: (whatsapp || phone).trim(),
        photos,
        land_size: category === 'land' ? landSize.trim() : null,
        land_documents: category === 'land' ? landDocuments : [],
        bedrooms: category === 'house' || category === 'room' ? Number(bedrooms) : null,
        bathrooms: category === 'house' || category === 'room' ? Number(bathrooms) : null,
        toilets: category === 'house' || category === 'room' ? Number(toilets) : null,
        has_water: hasWater,
        has_electricity: hasElectricity,
        is_furnished: isFurnished,
        payment_period: purpose === 'rent' ? paymentPeriod : null,
        agency_fee: purpose === 'rent' ? Number(agencyFee || 0) : 0,
        agreement_fee: purpose === 'rent' ? Number(agreementFee || 0) : 0,
        caution_fee: purpose === 'rent' ? Number(cautionFee || 0) : 0,
        status: 'pending',
        duplicate_flag: duplicateFlag,
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success('Submitted! Your listing is pending admin approval.');
      router.push('/my-listings');
    } catch {
      toast.error('Could not submit listing');
    } finally {
      setSubmitting(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="py-20 text-center text-sm text-slate-500">Loading...</div>
    );
  }

  if (!userId) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-2xl text-center space-y-4">
        <h1 className="text-xl font-bold text-slate-900">Log in to Post a Property</h1>
        <p className="text-xs text-slate-500">
          Your Owner or Agent tag is automatically attached from your account.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/login" className="px-4 py-2 rounded-lg bg-brand-700 text-white text-xs font-semibold">
            Log in
          </Link>
          <Link href="/signup" className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">
            Sign up
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Post a Property</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          All listings are reviewed by an admin before going live and remain active for 30 days.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        {/* Basic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ListingCategory)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="house">House</option>
              <option value="room">Room / Self-Contain</option>
              <option value="land">Land</option>
              <option value="other">Other (Shop, Office, Warehouse)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Purpose *</label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value as ListingPurpose)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="rent">For Rent</option>
              <option value="sale">For Sale</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Listing Title *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. 2 Bedroom Flat at Mayfair, Ile-Ife"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Description *</label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe condition, road access, utilities..."
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
          />
        </div>

        {/* Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {purpose === 'rent' ? 'Base Rent (₦) *' : 'Asking Price (₦) *'}
            </label>
            <input
              type="number"
              required
              min={0}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="350000"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
            />
          </div>
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 pt-5 cursor-pointer">
            <input
              type="checkbox"
              checked={isNegotiable}
              onChange={(e) => setIsNegotiable(e.target.checked)}
              className="rounded border-slate-300 text-brand-700"
            />
            <span>Price is Negotiable</span>
          </label>
        </div>

        {/* Rent Breakdown */}
        {purpose === 'rent' && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Rent &amp; Move-In Cost Breakdown
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">Period</label>
                <select
                  value={paymentPeriod}
                  onChange={(e) => setPaymentPeriod(e.target.value as PaymentPeriod)}
                  className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                >
                  <option value="yearly">Yearly</option>
                  <option value="2_years">2 Years</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">Agency Fee (₦)</label>
                <input
                  type="number"
                  min={0}
                  value={agencyFee}
                  onChange={(e) => setAgencyFee(e.target.value)}
                  className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">Agreement Fee (₦)</label>
                <input
                  type="number"
                  min={0}
                  value={agreementFee}
                  onChange={(e) => setAgreementFee(e.target.value)}
                  className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">Caution Fee (₦)</label>
                <input
                  type="number"
                  min={0}
                  value={cautionFee}
                  onChange={(e) => setCautionFee(e.target.value)}
                  className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                />
              </div>
            </div>
            <div className="text-xs font-semibold text-brand-800 pt-1">
              Total Move-In Cost: {formatNaira(totalMoveIn)}
            </div>
          </div>
        )}

        {/* Land Specific */}
        {category === 'land' && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Land Size (Plot or sqm)
              </label>
              <input
                type="text"
                value={landSize}
                onChange={(e) => setLandSize(e.target.value)}
                placeholder="e.g. 1 Plot (600 sqm)"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Available Documents (labeled &ldquo;Stated by poster&rdquo; until admin checks)
              </label>
              <div className="flex flex-wrap gap-2">
                {LAND_DOCUMENT_OPTIONS.map((doc) => (
                  <button
                    key={doc}
                    type="button"
                    onClick={() => toggleDoc(doc)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                      landDocuments.includes(doc)
                        ? 'bg-brand-700 text-white border-brand-700'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {doc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* House / Room Specific */}
        {(category === 'house' || category === 'room') && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">Bedrooms</label>
                <input
                  type="number"
                  min={0}
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">Bathrooms</label>
                <input
                  type="number"
                  min={0}
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">Toilets</label>
                <input
                  type="number"
                  min={0}
                  value={toilets}
                  onChange={(e) => setToilets(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-xs">
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={hasWater} onChange={(e) => setHasWater(e.target.checked)} />
                <span>Water</span>
              </label>
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={hasElectricity} onChange={(e) => setHasElectricity(e.target.checked)} />
                <span>Electricity</span>
              </label>
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={isFurnished} onChange={(e) => setIsFurnished(e.target.checked)} />
                <span>Furnished</span>
              </label>
            </div>
          </div>
        )}

        {/* Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">State *</label>
            <select
              value={state}
              onChange={(e) => {
                const next = e.target.value;
                setState(next);
                const info = getLgasByState(next);
                setLga(info.lgas[0] || '');
              }}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
            >
              {NIGERIA_LOCATIONS.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name} {s.lgas.length === 0 ? '(Coming soon)' : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">LGA *</label>
            <select
              value={lga}
              onChange={(e) => setLga(e.target.value)}
              disabled={comingSoon}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white disabled:opacity-60"
            >
              {comingSoon ? (
                <option value="">Coming soon</option>
              ) : (
                lgas.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Area / Landmark *</label>
            <input
              type="text"
              required
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="e.g. Mayfair Roundabout"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Near Campus (Optional)</label>
            <select
              value={nearCampus}
              onChange={(e) => setNearCampus(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="">None</option>
              {CAMPUS_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="08012345678"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp Number *</label>
            <input
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="08012345678"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
            />
          </div>
        </div>

        {/* Photos */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700">
            Property Photos (Auto-compressed for fast mobile loading, max 6)
          </label>
          <label className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-brand-700 transition text-xs text-slate-600">
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{uploading ? 'Compressing & uploading...' : 'Select photos'}</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              disabled={uploading || photos.length >= 6}
              className="hidden"
            />
          </label>

          {photos.length > 0 && (
            <div className="grid grid-cols-3 gap-2 pt-2">
              {photos.map((url, idx) => (
                <div key={url} className="relative aspect-video rounded-lg overflow-hidden border border-slate-200">
                  <img src={url} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setPhotos((prev) => prev.filter((p) => p !== url))}
                    className="absolute top-1 right-1 p-1 rounded-full bg-slate-900/80 text-white"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit Listing for Approval'}
        </button>
      </form>
    </div>
  );
}
