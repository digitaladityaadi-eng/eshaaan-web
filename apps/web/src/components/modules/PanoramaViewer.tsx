/**
 * PanoramaViewer.tsx — 360° Panorama Viewer using React Three Fiber
 *
 * Renders an equirectangular image mapped to the inside of a sphere.
 * User can click-drag to look around (OrbitControls).
 * Used by MasterPlanModule for panorama-type amenities.
 *
 * Includes error boundary fallback so the build never crashes.
 */
'use client';

import { Suspense, useState } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface PanoramaViewerProps {
  src: string;
}

function PanoramaSphere({ src }: { src: string }) {
  const texture = useLoader(THREE.TextureLoader, src);

  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[500, 64, 64]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
}

function PanoramaFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#2563EB]/30 border-t-[#2563EB] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white/60 text-sm font-bold uppercase tracking-wider">Loading 360° View…</p>
      </div>
    </div>
  );
}

export default function PanoramaViewer({ src }: PanoramaViewerProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-black">
        <div className="text-center">
          <p className="text-white text-lg font-bold">360° Panorama Viewer</p>
          <p className="text-white/40 text-sm mt-2">Could not load the panoramic view</p>
          <img
            src={src}
            alt="Panorama fallback"
            className="max-w-full max-h-[80vh] object-contain mt-4 mx-auto"
          />
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<PanoramaFallback />}>
      <Canvas
        camera={{ fov: 75, position: [0, 0, 0.1] }}
        style={{ width: '100%', height: '100%', background: '#000' }}
        onCreated={() => {}}
        onError={() => setHasError(true)}
      >
        <PanoramaSphere src={src} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.15}
          rotateSpeed={-0.3}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </Suspense>
  );
}
