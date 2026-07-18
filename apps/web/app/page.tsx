/**
 * app/page.tsx — Entry point for Eshaaan Premium Real Estate Platform
 *
 * Loads the DashboardLayout shell which manages all 3 layers:
 * Layer 0 (Canvas), Layer 1 (Left Menu), Layer 2 (Module Overlays).
 */
'use client';

import DashboardLayout from '@/src/components/shell/DashboardLayout';

export default function HomePage() {
  return <DashboardLayout />;
}
