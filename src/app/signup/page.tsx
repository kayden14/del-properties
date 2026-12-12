'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Briefcase, CheckCircle2, Loader2, UserCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { SITE_CONFIG } from '@/config/site';
import type { AccountType } from '@/types/database';

export default function SignupPage() {
  const router = useRouter();
  const [accountType, setAccountType] = useState<AccountType>('owner');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedLegal, setAcceptedLegal] = useState(false);

  // Phone OTP state
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  const normalizePhone = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (digits.startsWith('0')) return `+234${digits.slice(1)}`;
    if (digits.startsWith('234')) return `+${digits}`;
    return raw.startsWith('+') ? raw : `+${digits}`;
  };

  const handleSendOtp = async () => {
    if (!phone.trim()) {
      toast.error('Enter your phone number first');
      return;
    }
    setOtpLoading(true);
    try {
      const supabase = createClient();
      const formatted = normalizePhone(phone);
      const { error } = await supabase.auth.signInWithOtp({ phone: formatted });
      if (error) {
        toast.error(`SMS OTP unavailable (${error.message}). You can still continue.`);
      } else {
        setOtpSent(true);
        toast.success(`OTP sent to ${formatted}`);
      }
    } catch {
      toast.error('Could not send OTP right now');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otpCode.trim()) return;
    setOtpLoading(true);
    try {
      const supabase = createClient();
      const formatted = normalizePhone(phone);
      const { error } = await supabase.auth.verifyOtp({
        phone: formatted,
        token: otpCode.trim(),
        type: 'sms',
      });
      if (error) {
        toast.error(error.message || 'Invalid OTP');
      } else {
        setPhoneVerified(true);
        toast.success('Phone number verified');
      }
    } catch {
      toast.error('OTP verification failed');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedLegal) {
      toast.error('Please accept the Terms of Use and Privacy Policy');
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            phone: phone.trim(),
            whatsapp: (whatsapp || phone).trim(),
            phone_verified: phoneVerified,
            account_type: accountType,
          },
        },
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success('Account created! Check your email or log in.');
      router.push('/login');
    } catch {
      toast.error('Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl font-bold text-slate-900">
            Create your {SITE_CONFIG.name} account
          </h1>
          <p className="text-xs text-slate-500">
            Choose Owner or Agent. Your account type appears automatically on all your listings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Account Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              I am registering as *
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAccountType('owner')}
                className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                  accountType === 'owner'
                    ? 'border-brand-700 bg-brand-50 text-brand-900'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                <UserCheck className="w-5 h-5 text-brand-700 shrink-0" />
                <div>
                  <div className="text-xs font-bold">Owner</div>
                  <div className="text-[11px] text-slate-500">Direct landlord / seller</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setAccountType('agent')}
                className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                  accountType === 'agent'
                    ? 'border-amber-600 bg-amber-50 text-amber-950'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                <Briefcase className="w-5 h-5 text-amber-700 shrink-0" />
                <div>
                  <div className="text-xs font-bold">Agent</div>
                  <div className="text-[11px] text-slate-500">Real estate agent</div>
                </div>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Adebayo Ogunlade"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-700"
            />
          </div>

          {/* Phone + OTP */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              Phone Number (OTP Verification) *
            </label>
            <div className="flex gap-2">
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08012345678"
                className="flex-1 px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-700"
              />
              {phoneVerified ? (
                <span className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-brand-50 text-brand-800 text-xs font-semibold border border-brand-200">
                  <CheckCircle2 className="w-4 h-4" />
                  Verified
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={otpLoading}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0"
                >
                  {otpLoading ? 'Sending...' : 'Send OTP'}
                </button>
              )}
            </div>

            {otpSent && !phoneVerified && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={otpLoading}
                  className="px-3 py-2 rounded-lg bg-brand-700 text-white text-xs font-semibold"
                >
                  Verify
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              WhatsApp Number (Optional if same)
            </label>
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="08012345678"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password *</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-700"
            />
          </div>

          {/* Legal Consent */}
          <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={acceptedLegal}
              onChange={(e) => setAcceptedLegal(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-brand-700 focus:ring-brand-700"
            />
            <span>
              I agree to the{' '}
              <Link href="/terms" className="text-brand-700 font-semibold hover:underline">
                Terms of Use
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-brand-700 font-semibold hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-brand-700 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
