/**
 * HomeModule.tsx — Home screen overlay
 *
 * Bottom-center modern white & light blue glass dock with Morning/Afternoon/Evening time toggle.
 * Triggers 1.5s CSS opacity crossfade on DynamicBackground.
 */
'use client';

import { useUnitStore, type TimeOfDay } from '@/src/store/unitStore';
import { Sun, Sunset, Moon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface TimeOption {
  id: TimeOfDay;
  label: string;
  icon: LucideIcon;
}

const TIME_OPTIONS: TimeOption[] = [
  { id: 'morning', label: 'Morning', icon: Sun },
  { id: 'afternoon', label: 'Afternoon', icon: Sunset },
  { id: 'evening', label: 'Evening', icon: Moon },
];

export default function HomeModule() {
  const { timeOfDay, setTimeOfDay } = useUnitStore();

  return (
    <>
      {/* Bottom-center modern white & blue glass dock */}
      <div
        className="fixed bottom-[104px] md:bottom-8 left-1/2 -translate-x-1/2 z-40
          bg-white/95 backdrop-blur-3xl rounded-full p-1.5
          border border-white/90 shadow-[0_20px_60px_rgba(15,23,42,0.2)]
          flex items-center gap-1.5 pointer-events-auto select-none"
      >
        {TIME_OPTIONS.map((opt) => {
          const isActive = timeOfDay === opt.id;
          const IconComponent = opt.icon;
          return (
            <button
              key={opt.id}
              onClick={() => setTimeOfDay(opt.id)}
              className={`
                flex items-center gap-2 px-6 py-2.5 rounded-full
                transition-all duration-300 cursor-pointer
                text-xs font-bold uppercase tracking-wider
                ${isActive
                  ? 'bg-[#EEF2FF] border border-blue-200/90 text-[#2563EB] shadow-md shadow-blue-500/15 scale-105 font-black'
                  : 'bg-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100/80'
                }
              `}
            >
              <IconComponent size={15} strokeWidth={isActive ? 2.5 : 1.75} />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
