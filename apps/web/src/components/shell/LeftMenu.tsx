/**
 * LeftMenu.tsx — Layer 1: Vertical Liquid Navigation Rail with Middle-Style Notch & Active Indicator
 *
 * Designed to match the user's vertical modern navigation request (`SEE HOW IN MIDDLE IS WHEN CLICK IS SHOWING LIKE THIS`):
 * 1. Vertical white rounded dock (`bg-white/95 backdrop-blur-3xl border border-white/90 rounded-[36px] p-2.5 shadow-[0_25px_70px_rgba(15,23,42,0.24)]`).
 * 2. When an item is clicked/active (`isActive`):
 *    - Uses `framer-motion` (`layoutId="verticalActiveTabBg"`) to glide a soft light-blue rounded card (`bg-[#EEF2FF] border border-blue-200/90 shadow-md`) behind the active item smoothly as you click up/down.
 *    - Features our vertical middle-style floating circular notch / indicator dot (`layoutId="verticalActiveNotchDot"`) right on the outer right edge (`-right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#2563EB] border-[3px] border-white text-white shadow-lg shadow-blue-600/40 flex items-center justify-center`), giving that exact modern floating bubble/notch feel in vertical!
 * 3. Icons and text transition smoothly with royal blue `#2563EB` bold highlights when active and slate-500 when inactive.
 */
'use client';

import { useUnitStore, type ActiveModule } from '@/src/store/unitStore';
import {
  Home,
  Map,
  Building2,
  Images,
  Compass,
  Clapperboard,
  MapPin,
  HardHat,
  Calculator,
  Mail,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface MenuItem {
  id: ActiveModule;
  label: string;
  icon: LucideIcon;
}

const MENU_ITEMS: MenuItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'masterplan', label: 'Master Plan', icon: Map },
  { id: 'towers', label: 'Towers', icon: Building2 },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'apartment360', label: 'Apt 360°', icon: Compass },
  { id: 'amenities', label: 'Amenities', icon: Clapperboard },
  { id: 'locationmap', label: 'Location', icon: MapPin },
  { id: 'constupdates', label: 'Updates', icon: HardHat },
  { id: 'emi', label: 'EMI Calc', icon: Calculator },
  { id: 'enquiry', label: 'Enquiry', icon: Mail },
];

export default function LeftMenu() {
  const { activeModule, setActiveModule } = useUnitStore();

  return (
    <nav
      id="left-navigation-rail"
      className="fixed top-1/2 -translate-y-1/2 left-6 z-50
        bg-white/95 backdrop-blur-3xl border border-white/90
        shadow-[0_30px_75px_rgba(15,23,42,0.25)] rounded-[36px] p-2.5
        flex flex-col items-center gap-2
        select-none pointer-events-auto max-h-[86vh] overflow-y-auto scrollbar-none"
    >
      {MENU_ITEMS.map((item) => {
        const isActive = activeModule === item.id;
        const IconComponent = item.icon;

        return (
          <button
            key={item.id}
            onClick={() => setActiveModule(item.id)}
            className={`
              relative w-[72px] flex flex-col items-center justify-center py-2.5 px-1.5 rounded-2xl
              transition-colors duration-200 cursor-pointer group z-10
              ${isActive ? 'text-[#2563EB]' : 'text-slate-500 hover:text-slate-900'}
            `}
          >
            {/* ── Animated Active Pill Background (Glides vertically on click) ── */}
            {isActive && (
              <motion.div
                layoutId="verticalActiveTabBg"
                transition={{ type: 'spring', damping: 22, stiffness: 320 }}
                className="absolute inset-0 bg-[#EEF2FF] border border-blue-200/90 rounded-2xl shadow-md shadow-blue-500/15 -z-10"
              />
            )}

            {/* ── Middle-Style Vertical Notch / Floating Circle Dot on Right Edge ── */}
            {isActive && (
              <motion.div
                layoutId="verticalActiveNotchDot"
                transition={{ type: 'spring', damping: 22, stiffness: 320 }}
                className="absolute -right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#2563EB] border-[3px] border-white text-white shadow-lg shadow-blue-600/45 flex items-center justify-center z-20"
              >
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-[0_0_6px_white]" />
              </motion.div>
            )}

            {/* Icon */}
            <IconComponent
              size={20}
              strokeWidth={isActive ? 2.5 : 1.75}
              className={`transition-all duration-200 ${
                isActive
                  ? 'scale-110 text-[#2563EB] drop-shadow-[0_2px_4px_rgba(37,99,235,0.2)]'
                  : 'text-slate-600 group-hover:scale-105 group-hover:text-slate-950'
              }`}
            />

            {/* Label */}
            <span
              className={`text-[9px] tracking-wider uppercase text-center leading-tight mt-1 transition-all duration-200 ${
                isActive
                  ? 'text-[#2563EB] font-black scale-[1.02]'
                  : 'text-slate-500 font-semibold group-hover:text-slate-900'
              }`}
            >
              {item.label}
            </span>

            {/* Subtle bottom indicator underline inside card */}
            {isActive && (
              <motion.div
                layoutId="verticalActiveUnderline"
                transition={{ type: 'spring', damping: 22, stiffness: 320 }}
                className="w-4 h-[2.5px] bg-[#2563EB] rounded-full mt-1 shadow-[0_0_8px_#2563EB]"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
