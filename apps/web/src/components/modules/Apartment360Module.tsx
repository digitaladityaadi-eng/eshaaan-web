/**
 * Apartment360Module.tsx — 360° Walkthrough overlay
 *
 * Renders the full interactive R3F Walkthrough360 component.
 */
'use client';

import dynamic from 'next/dynamic';

const Walkthrough360 = dynamic(
  () => import('@/src/components/views/Walkthrough360'),
  { ssr: false }
);

export default function Apartment360Module() {
  return (
    <div className="absolute inset-0 z-10">
      <Walkthrough360 />
    </div>
  );
}
