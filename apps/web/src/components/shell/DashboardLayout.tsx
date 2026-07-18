/**
 * DashboardLayout.tsx — Master 3-Layer App Shell
 *
 * Enforces the strict layered architecture:
 *   Layer 0 (Canvas):   DynamicBackground — fixed inset-0 z-0
 *   Layer 1 (Left Menu): LeftMenu — fixed left-0 top-0 h-full w-24 z-50
 *   Layer 2 (Panels):    Module overlays — z-40 glassmorphism panels
 *
 * Uses Framer Motion <AnimatePresence> for smooth 300ms fade transitions
 * between module overlays.
 */
'use client';

import dynamic from 'next/dynamic';
import { useUnitStore } from '@/src/store/unitStore';
import { AnimatePresence, motion } from 'framer-motion';
import DynamicBackground from '@/src/components/ui/DynamicBackground';
import LeftMenu from '@/src/components/shell/LeftMenu';

// Module imports — static for lightweight modules, dynamic for heavy ones
import HomeModule from '@/src/components/modules/HomeModule';
import MasterPlanModule from '@/src/components/modules/MasterPlanModule';
import TowersModule from '@/src/components/modules/TowersModule';
import GalleryModule from '@/src/components/modules/GalleryModule';
import ConstUpdatesModule from '@/src/components/modules/ConstUpdatesModule';
import EmiModule from '@/src/components/modules/EmiModule';
import EnquiryModule from '@/src/components/modules/EnquiryModule';
import AmenitiesModule from '@/src/components/modules/AmenitiesModule';
import LocationMapModule from '@/src/components/modules/LocationMapModule';

// Dynamically import R3F-heavy component to prevent WebGL/SSR mismatch
const Apartment360Module = dynamic(
  () => import('@/src/components/modules/Apartment360Module'),
  { ssr: false }
);

/** Framer Motion transition config for module switches */
const MODULE_TRANSITION = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.3, ease: 'easeInOut' as const },
};

export default function DashboardLayout() {
  const { activeModule } = useUnitStore();

  /** Render the active module overlay (Layer 2) */
  const renderModule = () => {
    switch (activeModule) {
      case 'home':
        return <HomeModule key="home" />;
      case 'masterplan':
        return <MasterPlanModule key="masterplan" />;
      case 'towers':
        return <TowersModule key="towers" />;
      case 'gallery':
        return <GalleryModule key="gallery" />;
      case 'apartment360':
        return <Apartment360Module key="apartment360" />;
      case 'amenities':
        return <AmenitiesModule key="amenities" />;
      case 'locationmap':
        return <LocationMapModule key="locationmap" />;
      case 'constupdates':
        return <ConstUpdatesModule key="constupdates" />;
      case 'emi':
        return <EmiModule key="emi" />;
      case 'enquiry':
        return <EnquiryModule key="enquiry" />;
      default:
        return <HomeModule key="home-default" />;
    }
  };

  return (
    <main
      id="app-shell"
      className="relative h-screen w-screen overflow-hidden select-none font-sans bg-[#0A1128] text-white"
    >
      {/* ── Top Champagne Gold Accent Border Line ── */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent z-[60] pointer-events-none opacity-80 shadow-[0_0_15px_#D4AF37]" />

      {/* ── Layer 0: Dynamic Background (z-0) ── */}
      <DynamicBackground />

      {/* ── Layer 1: Left Menu Navigation Rail (z-50) ── */}
      <LeftMenu />

      {/* ── Layer 2: Module Content Overlays (z-40) ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeModule}
          initial={MODULE_TRANSITION.initial}
          animate={MODULE_TRANSITION.animate}
          exit={MODULE_TRANSITION.exit}
          transition={MODULE_TRANSITION.transition}
          className="absolute inset-0 z-10"
        >
          {renderModule()}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
