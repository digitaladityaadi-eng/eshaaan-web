/**
 * ViewerHUD.tsx — Luxury top navigation header overlay
 * Updated to Premium Deep Navy Blue palette.
 * May be reused inside sub-views as a header bar.
 */
'use client';

import { useUnitStore } from '@/src/store/unitStore';

export default function ViewerHUD() {
  const { setSidebarOpen } = useUnitStore();

  return (
    <div className="absolute top-0 left-0 right-0 z-40 pointer-events-none p-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Left Side: Brand Name */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm text-white"
            style={{ background: 'var(--blue-deep)' }}
          >
            E
          </div>
          <span className="text-sm font-light tracking-[0.25em] uppercase text-[#0A1128] font-sans">
            ESHAAN
          </span>
        </div>

        {/* Right Side: Menu links & primary CTA */}
        <div className="flex items-center gap-8">
          <nav className="hidden lg:flex items-center gap-6 text-[10px] font-medium tracking-[0.15em] uppercase text-[#0A1128]/70">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="hover:text-[#0070F3] transition-colors bg-transparent border-none py-1"
            >
              Residences
            </button>
            <a href="#" className="hover:text-[#0070F3] transition-colors py-1">The Experience</a>
            <a href="#" className="hover:text-[#0070F3] transition-colors py-1">Partners</a>
          </nav>

          <button
            onClick={() => setSidebarOpen(true)}
            className="bg-[#0A1128] text-white hover:bg-[#0A1128]/90 transition-all font-semibold
              text-[10px] tracking-[0.15em] uppercase px-5 py-2.5 rounded-lg shadow-sm active:scale-95 border-none"
          >
            Book Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
