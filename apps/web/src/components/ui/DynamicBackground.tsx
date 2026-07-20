/**
 * DynamicBackground.tsx — Module-aware crossfading background layer (Layer 0)
 *
 * Behavior by activeModule:
 *   home:        Morning/afternoon/evening aerial renders (1.5s crossfade)
 *   masterplan:  Top-down master plan image
 *   towers:      Tower exploration render
 *   gallery:     Dimmed current aerial (gallery has its own overlay)
 *   apartment360: Dark bg (R3F canvas renders on top)
 *   amenities:   Handled by AmenitiesModule (video in Layer 0)
 *   locationmap: Handled by LocationMapModule (dark map)
 *   constupdates: Static dark bg
 *   emi:         Current aerial render (static)
 *   enquiry:     Current aerial render (static)
 */
'use client';

import Image from 'next/image';
import { useUnitStore, type TimeOfDay, type ActiveModule } from '@/src/store/unitStore';

interface RenderImage {
  id: TimeOfDay;
  src: string;
  alt: string;
}

const RENDERS: RenderImage[] = [
  { id: 'morning',   src: '/render/morning_render.png',   alt: 'Eshaaan — Morning View' },
  { id: 'afternoon', src: '/render/afternoon_render.png', alt: 'Eshaaan — Afternoon View' },
  { id: 'evening',   src: '/render/evening_render.png',   alt: 'Eshaaan — Evening View' },
];

/** Modules that show the time-of-day aerial crossfade */
const AERIAL_MODULES: ActiveModule[] = ['home', 'emi', 'enquiry', 'constupdates'];

/** Modules that show a specific static background */
const STATIC_BACKGROUNDS: Partial<Record<ActiveModule, string>> = {
  towers: '/render/tower-explore.png',
};

/** Modules that show a dimmed version of the current aerial */
const DIMMED_MODULES: ActiveModule[] = ['gallery'];

/** Modules that render their own background (dark/transparent) */
/** Modules that render their own background (dark/transparent) */
const SELF_BG_MODULES: ActiveModule[] = ['apartment360', 'amenities', 'locationmap', 'masterplan'];

export default function DynamicBackground() {
  const { timeOfDay, activeModule } = useUnitStore();

  const showAerial = AERIAL_MODULES.includes(activeModule);
  const showDimmed = DIMMED_MODULES.includes(activeModule);
  const staticBg = STATIC_BACKGROUNDS[activeModule];
  const selfBg = SELF_BG_MODULES.includes(activeModule);

  return (
    <div
      id="dynamic-background"
      className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Time-of-day aerial crossfade (for home, emi, enquiry, constupdates) */}
      {(showAerial || showDimmed) && RENDERS.map((img) => (
        <Image
          key={img.id}
          src={img.src}
          alt={img.alt}
          fill
          priority
          className="object-cover"
          style={{
            opacity: timeOfDay === img.id ? 1 : 0,
            transition: 'opacity 1.5s ease-in-out',
            filter: showDimmed ? 'brightness(0.3)' : 'none',
          }}
          draggable={false}
        />
      ))}

      {/* Static background for specific modules (masterplan, towers) */}
      {staticBg && (
        <Image
          src={staticBg}
          alt={`Eshaaan — ${activeModule}`}
          fill
          priority
          className="object-cover"
          style={{ opacity: 1, transition: 'opacity 0.5s ease-in-out' }}
          draggable={false}
        />
      )}

      {/* Self-managed background modules just get a dark base */}
      {selfBg && (
        <div className="absolute inset-0 bg-[#070E1F]" />
      )}
    </div>
  );
}
