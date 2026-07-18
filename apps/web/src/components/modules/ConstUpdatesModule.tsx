/**
 * ConstUpdatesModule.tsx — Construction Updates (Coming Soon)
 *
 * Central glass card with elegant gold typography.
 * Static informational display — no interactivity.
 */
'use client';

import { HardHat, Clock } from 'lucide-react';

export default function ConstUpdatesModule() {
  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40
        bg-[#0A1128]/80 backdrop-blur-2xl p-12 rounded-3xl
        border border-[#D4AF37]/50 shadow-[0_30px_70px_rgba(0,0,0,0.7)]
        flex flex-col items-center justify-center
        pointer-events-auto select-none
        max-w-md text-center w-[calc(100%-2rem)] md:w-auto md:ml-[48px]"
    >
      {/* Icon cluster */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
          <HardHat size={28} className="text-[#D4AF37]" strokeWidth={1.5} />
        </div>
        <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#0A1128] border border-[#D4AF37]/30 flex items-center justify-center">
          <Clock size={10} className="text-[#D4AF37]" />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-lg font-bold uppercase tracking-wider text-white mb-2">
        Construction Updates
      </h2>

      {/* Decorative divider */}
      <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-4" />

      {/* Coming Soon label */}
      <p className="text-sm font-light tracking-[0.2em] uppercase text-[#D4AF37]/80"
         style={{ fontFamily: 'var(--font-serif)' }}
      >
        Coming Soon
      </p>

      {/* Description */}
      <p className="text-[11px] text-white/40 mt-4 leading-relaxed max-w-xs">
        Monthly progress photos, milestone tracking, and time-lapse videos will appear here once construction begins.
      </p>

      {/* Bottom accent dots */}
      <div className="flex items-center gap-2 mt-6">
        <div className="w-1 h-1 rounded-full bg-[#D4AF37]/40" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60" />
        <div className="w-1 h-1 rounded-full bg-[#D4AF37]/40" />
      </div>
    </div>
  );
}
