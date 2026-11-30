'use client';

import { useState } from 'react';
import { X, MessageCircle, Send, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export default function WhatsAppAssistedModal({ isOpen, onClose }) {
  const [propertyType, setPropertyType] = useState('Land');
  const [location, setLocation] = useState('Ile-Ife, Osun State');
  const [price, setPrice] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');

  if (!isOpen) return null;

  const handleWhatsAppSend = (e) => {
    e.preventDefault();
    const adminWhatsApp = '2348001234567'; // Danethicals Assisted Publishing Desk
    const text = encodeURIComponent(
      `Hello Danethicals Team (DELproperties Assisted Desk),\n\n` +
      `I want to list my property through the assisted workflow:\n` +
      `• Type: ${propertyType}\n` +
      `• Location: ${location}\n` +
      `• Asking Price: ${price ? '₦' + price : 'Negotiable'}\n` +
      `• Owner Phone: ${phone}\n` +
      `• Details: ${details || 'None provided'}\n\n` +
      `I have photos and legal documents (Survey/Deed/C of O) ready for your verification desk to review.`
    );

    window.open(`https://wa.me/${adminWhatsApp}?text=${text}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-emerald-100 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-600 flex items-center justify-center">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Assisted WhatsApp Listing
            </h3>
            <p className="text-xs text-slate-500">
              For busy landlords or non-tech-savvy property owners
            </p>
          </div>
        </div>

        <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200/70 mb-4 text-xs text-emerald-900 space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Danethicals Rep Publishing Service</span>
          </div>
          <p className="text-emerald-700">
            No need to create forms online! Just fill this quick prompt and chat with our Ile-Ife & Osun reps. We review your title docs privately and publish the listing for you.
          </p>
        </div>

        <form onSubmit={handleWhatsAppSend} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Property Category
            </label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            >
              <option value="Landed Property (Plots/Acres)">Landed Property (Plots / Acres)</option>
              <option value="Residential House/Flat">Residential Flat / House</option>
              <option value="Student Hostel / Self-Contain">Student Apartment (Near Campus)</option>
              <option value="Commercial Shop / Plaza">Commercial Outlet / Shop</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Property Location (City / Zone)
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Mayfair, Ile-Ife or GRA Osogbo"
              required
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Asking Price (₦)
              </label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 3,500,000"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Your Contact Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08012345678"
                required
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Brief Description & Title Type (Survey, Deed, C of O)
            </label>
            <textarea
              rows={2}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="e.g. 2 plots fenced with registered survey. Close to Obafemi Awolowo University gate."
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-green-600/30 transition active:scale-98"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Open in WhatsApp & Submit</span>
          </button>
        </form>

        <p className="text-[11px] text-slate-400 text-center mt-3">
          Danethicals Desk guarantees strict document privacy and zero upfront fee.
        </p>
      </div>
    </div>
  );
}
