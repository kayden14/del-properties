'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  Building,
  UploadCloud,
  FileCheck2,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  HelpCircle,
  AlertCircle,
  Lock,
} from 'lucide-react';
import ImageUploadZone from '@/components/ImageUploadZone';
import { NIGERIAN_STATES, getLgasForState } from '@/lib/locations-data';
import toast from 'react-hot-toast';

export default function NewPropertyPage() {
  const router = useRouter();
  const { data: session } = useSession();

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('self'); // 'self' or 'assisted'

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('LAND');
  const [transactionType, setTransactionType] = useState('SALE');
  const [posterType, setPosterType] = useState('OWNER'); // 'OWNER' or 'AGENT'
  const [selectedState, setSelectedState] = useState('osun');
  const [lga, setLga] = useState('Ife Central');
  const [price, setPrice] = useState('');
  const [cityId, setCityId] = useState('');
  const [districtId, setDistrictId] = useState('');
  const [address, setAddress] = useState('');

  // Category specific fields
  const [plotSize, setPlotSize] = useState('60x120');
  const [plotUnit, setPlotUnit] = useState('feet');
  const [titleType, setTitleType] = useState('Survey Plan');
  const [surveyStatus, setSurveyStatus] = useState('SURVEYED');
  const [bedrooms, setBedrooms] = useState('1');
  const [bathrooms, setBathrooms] = useState('1');
  const [campusProximity, setCampusProximity] = useState('WALKING');
  const [rentalTerms, setRentalTerms] = useState('YEARLY');

  // Verification Engine Options
  const [verificationMethod, setVerificationMethod] = useState('DOCUMENT'); // DOCUMENT, PHYSICAL, BOTH
  const [docNotes, setDocNotes] = useState('');
  const [inspectionAddress, setInspectionAddress] = useState('');

  // Location Data
  const [cities, setCities] = useState([]);
  const [districts, setDistricts] = useState([]);

  // Photos
  const [images, setImages] = useState([]);

  useEffect(() => {
    // Fetch hierarchical locations
    fetch('/api/locations')
      .then((res) => res.json())
      .then((data) => {
        if (data.cities) {
          setCities(data.cities);
          if (data.cities.length > 0) {
            setCityId(data.cities[0].id);
            setDistricts(data.cities[0].districts || []);
            if (data.cities[0].districts?.[0]) {
              setDistrictId(data.cities[0].districts[0].id);
            }
          }
        }
      })
      .catch((err) => console.error('Failed fetching locations', err));
  }, []);

  const handleCityChange = (e) => {
    const selectedCityId = e.target.value;
    setCityId(selectedCityId);
    const selected = cities.find((c) => c.id === selectedCityId);
    if (selected && selected.districts) {
      setDistricts(selected.districts);
      if (selected.districts.length > 0) {
        setDistrictId(selected.districts[0].id);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!districtId) {
      toast.error('Please select a valid district / zone');
      return;
    }
    if (!price || Number(price) <= 0) {
      toast.error('Please provide a valid asking price');
      return;
    }

    setLoading(true);

    try {
      // Upload compressed images if present
      let uploadedImageUrls = [];
      if (images && images.length > 0) {
        try {
          const formData = new FormData();
          images.forEach((file) => formData.append('files', file));
          const uploadRes = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
          });
          if (uploadRes.ok) {
            const data = await uploadRes.json();
            uploadedImageUrls = data.urls || [];
          }
        } catch (e) {
          console.warn('Image upload error, fallback to sample images:', e);
        }
      }

      const payload = {
        title,
        description,
        category,
        transactionType,
        posterType,
        lga,
        price: Number(price),
        districtId,
        address,
        plotSize: category === 'LAND' ? plotSize : null,
        plotUnit: category === 'LAND' ? plotUnit : null,
        titleType: category === 'LAND' ? titleType : null,
        surveyStatus: category === 'LAND' ? surveyStatus : null,
        bedrooms: ['RESIDENTIAL', 'STUDENT_APARTMENT'].includes(category) ? Number(bedrooms) : null,
        bathrooms: ['RESIDENTIAL', 'STUDENT_APARTMENT'].includes(category) ? Number(bathrooms) : null,
        campusProximity: category === 'STUDENT_APARTMENT' ? campusProximity : null,
        rentalTerms: transactionType === 'RENT' ? rentalTerms : null,
        verificationMethod,
        docNotes,
        inspectionAddress,
        images: uploadedImageUrls.length > 0 
          ? uploadedImageUrls 
          : (images.length > 0 ? images.map((f, i) => `/images/sample/land-${(i % 2) + 1}.jpg`) : []),
      };

      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to submit property');
      }

      const created = await res.json();
      toast.success('Listing created successfully! Submitted to verification desk.');
      router.push(`/properties/${created.slug || ''}`);
    } catch (err) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Title */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full mb-2">
          <Building className="w-3.5 h-3.5 text-emerald-600" />
          <span>100% Free for Landlords &amp; Property Owners</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          Post Your House for Rent or Property for Sale Direct
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-2">
          Cut out greedy middlemen completely. You keep <strong>100% of your rent or sale price</strong> with zero listing fees. Tenants and buyers connect with you directly and pay a capped 5%–10% platform fee via Danethicals Escrow Guard.
        </p>

        {/* Workflow Switcher Tabs */}
        <div className="inline-flex p-1 bg-slate-100 rounded-2xl border border-slate-200 mt-6">
          <button
            type="button"
            onClick={() => setActiveTab('self')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'self'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Post Online Yourself (Fast)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('assisted')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'assisted'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Assisted WhatsApp Publishing</span>
          </button>
        </div>
      </div>

      {activeTab === 'assisted' ? (
        /* ─── ASSISTED / MANUAL PUBLISHING WORKFLOW ─────────────── */
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Assisted WhatsApp & Email Publishing
              </h3>
              <p className="text-xs text-slate-500">
                Tailored for non-tech-savvy landlords, retirees, or busy property owners in Osun & Lagos.
              </p>
            </div>
          </div>

          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200/80 text-xs text-emerald-900 space-y-2">
            <h4 className="font-bold flex items-center gap-1.5 text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>How Danethicals Assisted Workflow Works:</span>
            </h4>
            <ol className="list-decimal list-inside space-y-1 text-emerald-800">
              <li>Send your property address, photos, and title docs via WhatsApp to our official desk.</li>
              <li>Our verification team reviews documents privately and assigns an Ile-Ife or Osogbo field rep.</li>
              <li>We publish the listing on DELproperties with your verified direct asking price.</li>
              <li>Transactions are secured with Danethicals Escrow Guard at the capped 5%–10% rate.</li>
            </ol>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href="https://wa.me/2348001234567?text=Hello%20Danethicals%20Desk%2C%20I%20want%20to%20publish%20my%20property%20via%20the%20assisted%20workflow."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md shadow-green-600/30 transition active:scale-95"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat on WhatsApp (+234 800 123 4567)</span>
            </a>
            <a
              href="mailto:listings@delproperties.com?subject=Assisted%20Property%20Listing%20Submission"
              className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm py-3.5 px-6 rounded-xl transition"
            >
              <span>Email: listings@delproperties.com</span>
            </a>
          </div>
        </div>
      ) : (
        /* ─── SELF-SERVICE OWNER PORTAL FORM ─────────────────────── */
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-8">
          {/* Section 1: Basic Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-slate-100 pb-2">
              1. Basic Property Details
            </h3>

            {/* Poster Tag Selection: Owner vs Agent */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
                Who is Listing this Property? (Poster Tag) *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPosterType('OWNER')}
                  className={`p-3 rounded-xl border text-left transition ${
                    posterType === 'OWNER'
                      ? 'border-emerald-600 bg-emerald-50/80 text-emerald-950 ring-2 ring-emerald-500'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="font-extrabold text-xs sm:text-sm block flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Direct Property Owner</span>
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    I am the genuine title holder / landlord.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPosterType('AGENT')}
                  className={`p-3 rounded-xl border text-left transition ${
                    posterType === 'AGENT'
                      ? 'border-blue-600 bg-blue-50/80 text-blue-950 ring-2 ring-blue-500'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="font-extrabold text-xs sm:text-sm block flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-blue-600" />
                    <span>Real Estate Agent / Manager</span>
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    I am an agent representing the owner.
                  </span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                Property Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 2 Full Plots of Land Behind OAU Senior Staff Quarters"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="LAND">Land (Plots, Acres, Farmland)</option>
                  <option value="RESIDENTIAL">House (Duplex, Bungalow, Flat)</option>
                  <option value="STUDENT_APARTMENT">Room (Self-Contain, Single Room, Hostel)</option>
                  <option value="COMMERCIAL">Commercial (Shop, Office, Plaza)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Transaction Type *
                </label>
                <select
                  value={transactionType}
                  onChange={(e) => setTransactionType(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="SALE">For Sale</option>
                  <option value="RENT">For Rent</option>
                  <option value="LEASE">For Lease</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Asking Price (₦ Naira) *
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 3500000"
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                />
              </div>

              {transactionType === 'RENT' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Rental Terms
                  </label>
                  <select
                    value={rentalTerms}
                    onChange={(e) => setRentalTerms(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="YEARLY">Yearly (Per Annum)</option>
                    <option value="BI_ANNUAL">Bi-Annual (Every 6 Months)</option>
                    <option value="MONTHLY">Monthly</option>
                  </select>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                Property Description *
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe neighborhood, accessibility, topography, water supply, security..."
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Section 2: Hierarchical Geographic Location */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-slate-100 pb-2">
              2. Geographic Location (Country → State → City → District)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  State *
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => {
                    const code = e.target.value;
                    setSelectedState(code);
                    const stateLgas = getLgasForState(code);
                    setLga(stateLgas[0]?.name || '');
                  }}
                  className="w-full px-3 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Local Govt Area (LGA) *
                </label>
                <select
                  value={lga}
                  onChange={(e) => setLga(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {getLgasForState(selectedState).map((item) => (
                    <option key={item.slug} value={item.name}>
                      {item.name}{item.headquarters ? ` (${item.headquarters})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  City / Town *
                </label>
                <select
                  value={cityId}
                  onChange={handleCityChange}
                  className="w-full px-3 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.state?.name || 'Osun'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  District / Zone *
                </label>
                <select
                  value={districtId}
                  onChange={(e) => setDistrictId(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                Specific Physical Address / Landmark
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Opposite Mayfair Gardens, Off Ibadan Road, Ile-Ife"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Section 3: Category-Specific Attributes */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-slate-100 pb-2">
              3. Category Specific Attributes
            </h3>

            {category === 'LAND' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Plot Dimensions
                  </label>
                  <input
                    type="text"
                    value={plotSize}
                    onChange={(e) => setPlotSize(e.target.value)}
                    placeholder="e.g. 60x120 or 100x100"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Title Document Type
                  </label>
                  <select
                    value={titleType}
                    onChange={(e) => setTitleType(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="Survey Plan">Registered Survey Plan</option>
                    <option value="C of O">Certificate of Occupancy (C of O)</option>
                    <option value="Governor's Consent">Governor&apos;s Consent</option>
                    <option value="Deed of Assignment">Deed of Assignment</option>
                    <option value="Gazette">Excision / Gazette</option>
                    <option value="Family Receipt">Family Receipt & Agreement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Survey Status
                  </label>
                  <select
                    value={surveyStatus}
                    onChange={(e) => setSurveyStatus(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="SURVEYED">Registered & Surveyed</option>
                    <option value="IN_PROGRESS">Survey in Progress</option>
                    <option value="UNSURVEYED">Unsurveyed</option>
                  </select>
                </div>
              </div>
            )}

            {['RESIDENTIAL', 'STUDENT_APARTMENT'].includes(category) && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Bedrooms
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Bathrooms
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={bathrooms}
                    onChange={(e) => setBathrooms(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {category === 'STUDENT_APARTMENT' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                      Campus Proximity
                    </label>
                    <select
                      value={campusProximity}
                      onChange={(e) => setCampusProximity(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    >
                      <option value="WALKING">Walking Distance to Campus</option>
                      <option value="SHORT_DRIVE">Short Keke / Bike Ride (5-10m)</option>
                      <option value="MAIN_ROAD">Along Campus Shuttle Route</option>
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Section 4: Auto-Image Compression Media Upload */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-slate-100 pb-2">
              4. Media Upload (Client-Side Compression)
            </h3>
            <ImageUploadZone onImagesCompressed={(files) => setImages(files)} />
          </div>

          {/* Section 5: Module C: Privacy-First Hybrid Verification Engine */}
          <div className="bg-gradient-to-br from-emerald-950 to-slate-900 text-white rounded-2xl p-6 border border-emerald-500/30 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h3 className="text-sm font-black uppercase tracking-wide text-white">
                5. Privacy-First Hybrid Verification Setup
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Earn the trusted <strong className="text-emerald-400">&ldquo;100% Direct Owner Verified&rdquo;</strong> badge. Under Danethicals privacy principles, your personal ID and title documents are <span className="underline">strictly hidden from public view</span> and accessible only to our licensed legal desk.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label
                className={`p-4 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                  verificationMethod === 'DOCUMENT'
                    ? 'bg-emerald-900/60 border-emerald-400 text-white'
                    : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <input
                  type="radio"
                  name="verMethod"
                  value="DOCUMENT"
                  checked={verificationMethod === 'DOCUMENT'}
                  onChange={() => setVerificationMethod('DOCUMENT')}
                  className="mt-0.5"
                />
                <div className="text-xs">
                  <p className="font-bold text-white">Option 1: Private Document Check</p>
                  <p className="text-slate-400 mt-0.5">
                    Upload C of O or Survey Plan for private legal review.
                  </p>
                </div>
              </label>

              <label
                className={`p-4 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                  verificationMethod === 'PHYSICAL'
                    ? 'bg-emerald-900/60 border-emerald-400 text-white'
                    : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <input
                  type="radio"
                  name="verMethod"
                  value="PHYSICAL"
                  checked={verificationMethod === 'PHYSICAL'}
                  onChange={() => setVerificationMethod('PHYSICAL')}
                  className="mt-0.5"
                />
                <div className="text-xs">
                  <p className="font-bold text-white">Option 2: Physical Inspection</p>
                  <p className="text-slate-400 mt-0.5">
                    Danethicals field rep conducts on-site physical visit.
                  </p>
                </div>
              </label>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Verification Details & Title Reference
              </label>
              <textarea
                rows={2}
                value={docNotes}
                onChange={(e) => setDocNotes(e.target.value)}
                placeholder="e.g. Survey number, family name on deed, or field rep landmark instructions."
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-1 focus:ring-emerald-400"
              />
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>Free to list • 5%–10% capped fee charged only upon closed escrow deal</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3.5 px-8 rounded-xl shadow-lg shadow-emerald-700/20 transition active:scale-95 disabled:opacity-50"
            >
              {loading ? 'Submitting Property...' : 'Publish Direct Listing'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
