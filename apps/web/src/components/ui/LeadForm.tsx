/**
 * LeadForm.tsx — Lead capture form (Premium Deep Navy Blue palette)
 * Features:
 * - Clean input field with bottom-line underline border
 * - Solid deep navy primary CTA with long arrow spacing line
 * - Muted separator and secondary transparent WhatsApp CTA
 */
'use client';

import { useState } from 'react';
import { useUnitStore, type LiveUnit } from '@/src/store/unitStore';
import { calculateEmi } from '@/src/hooks/useEmi';

interface LeadFormProps {
  unit: LiveUnit;
}

type FormState = 'idle' | 'loading' | 'success' | 'error';

export default function LeadForm({ unit }: LeadFormProps) {
  const { closeLeadForm } = useUnitStore();

  const [phone, setPhone] = useState('');
  const [state, setState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  // Calculate current EMI at 8.5% for 20 years (80% LTV) for submission
  const { monthlyEmi } = calculateEmi({
    principal: Math.round(unit.price * 0.8),
    annualRate: 8.5,
    tenureMonths: 240,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('loading');
    setErrorMsg('');

    const e164 = /^\+[1-9]\d{7,14}$/;
    if (!e164.test(phone)) {
      setErrorMsg('Enter a valid number with country code — e.g. +919876543210');
      setState('error');
      return;
    }

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          unit_id: unit.id,
          phone_number: phone,
          utm_source: new URLSearchParams(window.location.search).get('utm_source') ?? '',
          emi_budget: Math.round(monthlyEmi),
        }),
      });

      const data = await res.json() as { success?: boolean; error?: string };

      if (!res.ok || !data.success) {
        throw new Error(data.error ?? 'Submission failed');
      }

      setState('success');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setState('error');
    }
  };

  const handleWhatsAppDirect = () => {
    const rawNumber = phone.replace(/\D/g, '');
    const defaultNumber = rawNumber || '919876543210';
    // WhatsApp direct link
    window.open(`https://wa.me/${defaultNumber}?text=Hi!%20I'm%20interested%20in%20Eshaaan%20Tower%20${unit.tower_id}%20Unit%20${unit.unit_code}.%20Please%2520send%2520brochure.`, '_blank');
  };

  if (state === 'success') {
    return (
      <div
        className="glass rounded-2xl p-6 flex flex-col items-center gap-3 animate-fade-up text-center text-[#0A1128]"
        id="lead-success"
      >
        <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
          style={{ background: 'rgba(0, 112, 243, 0.08)', border: '1px solid rgba(0, 112, 243, 0.25)', color: 'var(--blue-accent)' }}>
          ✓
        </div>
        <h3 className="font-semibold text-[#0A1128]">We have received your request</h3>
        <p className="text-xs text-[#0A1128]/70 leading-relaxed">
          The PDF brochure is being dispatched to <span className="font-semibold" style={{ color: 'var(--blue-accent)' }}>{phone}</span> via WhatsApp.
        </p>
        <button
          onClick={closeLeadForm}
          className="text-xs text-[#0A1128]/45 hover:text-[#0A1128]/70 underline mt-1 transition-colors bg-transparent border-none cursor-pointer"
        >
          Back to unit details
        </button>
      </div>
    );
  }

  return (
    <form
      id="lead-form"
      onSubmit={handleSubmit}
      className="glass rounded-2xl p-5 flex flex-col gap-4 animate-fade-up text-[#0A1128]"
    >
      <div>
        <h3 className="text-tracked-out text-[#0A1128]/80 font-bold mb-0.5">Brochure Request</h3>
        <p className="text-[10px] text-[#0A1128]/50 leading-relaxed font-sans">
          Receive the complete PDF portfolio instantly via WhatsApp.
        </p>
      </div>

      {/* Phone input */}
      <div className="flex flex-col gap-1">
        <label htmlFor="lead-phone" className="text-[10px] uppercase tracking-wider text-[#0A1128]/50 font-bold block">
          WhatsApp Number
        </label>
        <div className="flex items-center gap-2">
          <span
            className="h-10 px-1 rounded-none flex items-center text-xs text-[#0A1128]/50 flex-shrink-0 border-b border-[#0A1128]/20"
          >
            🇮🇳 +91
          </span>
          <input
            id="lead-phone"
            type="tel"
            placeholder="9876543210"
            value={phone.replace(/^\+91/, '')}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
              setPhone(digits ? `+91${digits}` : '');
            }}
            maxLength={10}
            required
            className="flex-1 h-10 px-1 text-xs text-[#0A1128] placeholder-[#0A1128]/25
              input-underline"
            style={{
              borderColor: state === 'error' ? '#EF4444' : 'rgba(10, 17, 40, 0.2)',
            }}
          />
        </div>
        {state === 'error' && errorMsg && (
          <p className="text-[10px] mt-1 text-red-500">{errorMsg}</p>
        )}
      </div>

      {/* Unit summary */}
      <div
        className="rounded-xl px-4 py-3 flex items-center justify-between"
        style={{ 
          background: 'rgba(10, 17, 40, 0.03)', 
          border: '1px solid rgba(10, 17, 40, 0.06)' 
        }}
      >
        <div>
          <p className="text-[9px] text-[#0A1128]/40 uppercase tracking-wide">Enquiry Unit</p>
          <p className="text-xs font-semibold text-[#0A1128]">{unit.unit_code} · {unit.bhk_type}</p>
        </div>
        <p className="text-xs font-semibold" style={{ color: 'var(--blue-accent)' }}>
          {unit.price >= 10000000
            ? `₹${(unit.price / 10000000).toFixed(2)} Cr`
            : `₹${(unit.price / 100000).toFixed(1)} L`}
        </p>
      </div>

      {/* Submit button with long arrow spacing line */}
      <button
        id="lead-submit"
        type="submit"
        disabled={state === 'loading'}
        className="w-full py-4 rounded-xl font-medium text-white transition-all duration-200 
          hover:bg-[#0A1128]/90 active:scale-98 disabled:opacity-60 text-xs tracking-[0.2em] uppercase
          flex items-center justify-between px-6 border-none"
        style={{
          background: 'var(--blue-deep)',
        }}
      >
        <span>{state === 'loading' ? 'Sending…' : 'Request Brochure'}</span>
        <span className="text-white/40 tracking-normal text-sm font-light">────────→</span>
      </button>

      {/* Muted Divider */}
      <div className="flex items-center justify-between text-[9px] text-[#0A1128]/30 uppercase tracking-[0.15em] py-0.5">
        <div className="flex-1 h-[1px] bg-[#0A1128]/10"></div>
        <span className="px-3">or</span>
        <div className="flex-1 h-[1px] bg-[#0A1128]/10"></div>
      </div>

      {/* Secondary Button: WhatsApp Outline */}
      <button
        id="lead-whatsapp"
        type="button"
        onClick={handleWhatsAppDirect}
        className="w-full py-3.5 rounded-xl border border-[#0A1128]/15 text-[#0A1128] hover:bg-[#0A1128]/5
          transition-all flex items-center justify-center gap-2 font-semibold text-[10px] tracking-[0.15em] uppercase bg-white/40"
      >
        {/* WhatsApp Icon */}
        <svg className="w-3.5 h-3.5 fill-[#0A1128]" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.37 5.378 0 12.01 0a11.948 11.948 0 0 1 8.483 3.513 11.92 11.92 0 0 1 3.502 8.498c-.003 6.634-5.378 12.003-12.01 12.003-2.002-.001-3.968-.5-5.772-1.45L0 24zm6.59-4.846c1.785 1.059 3.547 1.603 5.421 1.605 5.56 0 10.083-4.509 10.086-10.05a10.015 10.015 0 0 0-2.954-7.143 10.016 10.016 0 0 0-7.153-2.95c-5.563 0-10.09 4.512-10.093 10.057a9.97 9.97 0 0 0 1.508 5.213l-.99 3.616 3.702-.971zm11.367-7.46c-.328-.164-1.94-.959-2.24-1.07-.3-.109-.519-.164-.737.164-.219.329-.848 1.07-1.039 1.29-.19.219-.382.245-.71.082-.328-.164-1.385-.51-2.637-1.63-1.026-.917-1.603-2.05-1.804-2.38-.201-.328-.021-.506.143-.669.148-.147.328-.383.493-.574.164-.192.219-.328.328-.547.11-.219.056-.411-.027-.574-.083-.164-.737-1.78-.999-2.42-.256-.63-.518-.547-.738-.547a14.7 14.7 0 0 0-.58-.009c-.219 0-.575.082-.876.411-.3.328-1.148 1.123-1.148 2.738 0 1.615 1.175 3.178 1.34 3.397.164.219 2.31 3.528 5.596 4.945.781.337 1.39.539 1.864.69.784.248 1.497.213 2.062.128.629-.094 1.94-.794 2.213-1.562.274-.767.274-1.426.192-1.563-.082-.137-.3-.219-.628-.383z"/>
        </svg>
        <span>Continue on WhatsApp &rarr;</span>
      </button>
    </form>
  );
}
