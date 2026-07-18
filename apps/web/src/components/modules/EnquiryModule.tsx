/**
 * EnquiryModule.tsx — Lead capture / enquiry form overlay
 *
 * Right-aligned modern white & light blue glass panel with contact form and document picker.
 */
'use client';

import { useState } from 'react';
import { Mail, Phone, User, FileText, Send, CheckCircle2, Loader2 } from 'lucide-react';

interface DocumentOption {
  id: string;
  label: string;
}

const DOCUMENTS: DocumentOption[] = [
  { id: 'brochure', label: 'Brochure' },
  { id: 'cost_sheet', label: 'Cost Sheet' },
  { id: 'payment_plan', label: 'Payment Plan' },
  { id: 'unit_plans', label: 'Unit Plans' },
  { id: 'walkthrough', label: 'Walkthrough' },
  { id: 'construction_timeline', label: 'Construction Timeline' },
];

type FormState = 'idle' | 'loading' | 'success';

export default function EnquiryModule() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDocs, setSelectedDocs] = useState<Set<string>>(new Set(['brochure']));
  const [formState, setFormState] = useState<FormState>('idle');

  const toggleDoc = (docId: string) => {
    setSelectedDocs((prev) => {
      const next = new Set(prev);
      if (next.has(docId)) {
        next.delete(docId);
      } else {
        next.add(docId);
      }
      return next;
    });
  };

  const handleSubmit = async () => {
    if (!name || !phone) return;
    setFormState('loading');

    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <div
      className="fixed inset-x-4 bottom-[104px] top-6 md:inset-x-auto md:right-8 md:top-20 md:bottom-20 md:w-[450px] z-40
        bg-white/95 backdrop-blur-3xl rounded-3xl
        border border-white shadow-[0_30px_70px_rgba(15,23,42,0.2)]
        p-6 md:p-8 pointer-events-auto select-none overflow-y-auto text-slate-800
        flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-[#EEF2FF] border border-blue-200/80 flex items-center justify-center shadow-sm">
          <Mail size={18} className="text-[#2563EB]" />
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 font-sans">Enquiry & Brochure</h2>
          <p className="text-[10px] text-slate-500 font-bold tracking-wide uppercase mt-0.5">Get project documents instantly</p>
        </div>
      </div>

      <div className="h-[1px] bg-gradient-to-r from-blue-200 via-slate-200 to-transparent mb-6" />

      {formState === 'success' ? (
        /* Success State */
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4 shadow-sm">
            <CheckCircle2 size={32} className="text-emerald-600" />
          </div>
          <h3 className="text-base font-black uppercase tracking-wider text-slate-900 mb-2 font-sans">Thank You!</h3>
          <p className="text-xs text-slate-600 max-w-xs leading-relaxed font-medium">
            Your selected documents will be sent to your email & WhatsApp shortly. Our sales team will reach out within 24 hours.
          </p>
        </div>
      ) : (
        <>
          {/* Document Picker */}
          <div className="mb-6">
            <div className="flex items-center gap-1.5 mb-3">
              <FileText size={13} className="text-[#2563EB]" />
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">Select Documents to Receive</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DOCUMENTS.map((doc) => {
                const isSelected = selectedDocs.has(doc.id);
                return (
                  <button
                    key={doc.id}
                    onClick={() => toggleDoc(doc.id)}
                    className={`
                      px-3.5 py-2.5 rounded-xl text-[11px] font-bold tracking-wide transition-all duration-200 cursor-pointer text-left border
                      ${isSelected
                        ? 'bg-[#EEF2FF] text-[#2563EB] border-blue-200 shadow-sm font-black'
                        : 'bg-slate-50/80 text-slate-600 border-slate-200/60 hover:bg-slate-100 hover:text-slate-900'
                      }
                    `}
                  >
                    {doc.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form Fields */}
          <div className="flex flex-col gap-3.5 mb-6">
            <div>
              <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 block">Full Name *</label>
              <div className="relative">
                <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 block">Phone / WhatsApp *</label>
              <div className="relative">
                <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 block">Email Address</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  placeholder="rahul@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={formState === 'loading' || !name || !phone}
            className={`
              w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-300
              flex items-center justify-center gap-2 cursor-pointer shadow-md
              ${!name || !phone
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                : 'bg-[#2563EB] text-white hover:bg-blue-700 shadow-blue-500/25 active:scale-95'
              }
            `}
          >
            {formState === 'loading' ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Sending Request...</span>
              </>
            ) : (
              <>
                <Send size={15} />
                <span>Request Documents & Call Back</span>
              </>
            )}
          </button>
        </>
      )}

      <p className="text-[8px] text-slate-400 text-center uppercase tracking-wider font-bold mt-auto pt-4">
        🔒 Your contact information is kept 100% private & secure
      </p>
    </div>
  );
}
