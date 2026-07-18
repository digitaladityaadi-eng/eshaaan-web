/**
 * TimeToggle.tsx — Cinematic Time of Day Switcher
 *
 * Enforces `REF.mp4` & `DESIGN.md` Section 3 architectural layout:
 * Placed cleanly at `fixed top-6 right-6 z-50` (Top Bar right side) so it never overlaps the bottom navigation dock.
 */
'use client';

import { useUnitStore } from '@/src/store/unitStore';

interface TimeOption {
  id: 'morning' | 'afternoon' | 'evening';
  label: string;
  icon: string;
}

const TIME_OPTIONS: TimeOption[] = [
  { id: 'morning', label: 'Morning', icon: '☀️' },
  { id: 'afternoon', label: 'Afternoon', icon: '🌤' },
  { id: 'evening', label: 'Evening', icon: '🌙' },
];

export default function TimeToggle() {
  const { timeOfDay, setTimeOfDay } = useUnitStore();

  return (
    <div
      id="time-toggle"
      className="fixed top-6 right-6 z-50
        flex items-center gap-1.5 p-1.5
        bg-[#0A1128]/95 backdrop-blur-3xl rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.85)]
        border border-[#D4AF37]/30 select-none font-sans"
    >
      {TIME_OPTIONS.map((opt) => {
        const isActive = timeOfDay === opt.id;
        return (
          <button
            key={opt.id}
            id={`time-${opt.id}`}
            onClick={() => setTimeOfDay(opt.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full
              text-xs font-extrabold tracking-[0.12em] uppercase
              transition-all duration-300 ease-out cursor-pointer
              ${isActive
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#b8952b] text-[#0A1128] shadow-[0_4px_15px_rgba(212,175,55,0.4)] scale-105'
                : 'bg-transparent text-white/70 hover:bg-[#132247] hover:text-white'
              }
            `}
          >
            <span className="text-base leading-none">{opt.icon}</span>
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
