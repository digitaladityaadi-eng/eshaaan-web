/**
 * ViewerCanvas.tsx — High-performance 360° Panorama Canvas using React Three Fiber
 * Per AGENTS.md rule 4: all 3D logic lives in components/viewer/
 *
 * Immersive panorama viewer:
 * - Loads high-res panorama_1.png texture
 * - Maps to the inside of a large Sphere (side={THREE.BackSide})
 * - OrbitControls restricted to center rotation (no panning, zoom disabled)
 */
'use client';

import { Suspense } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';

// Subcomponent that loads the texture and renders the 360 sphere
function PanoramaSphere() {
  // Load texture using standard Three.js TextureLoader for optimal memory management
  const texture = useLoader(THREE.TextureLoader, '/panoramas/panorama_1.png');

  // Configure texture mapping for spherical projection
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;

  return (
    <mesh>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial 
        map={texture} 
        side={THREE.BackSide} 
        toneMapped={false}
      />
    </mesh>
  );
}

// Elegant loading state displayed while the 16MB texture downloads
function CanvasLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center gap-3 w-64 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#0B2545]/10 border-t-[#0070F3] animate-spin" />
        <div>
          <p className="text-xs font-semibold text-[#0B2545] uppercase tracking-widest leading-none">
            Eshaaan
          </p>
          <p className="text-[10px] text-[#0B2545]/60 mt-1">
            Loading immersive 360° view...
          </p>
        </div>
      </div>
    </Html>
  );
}

export default function ViewerCanvas({ propertyId }: { propertyId?: string }) {
  return (
    <div className="w-full h-full bg-[#EFEFEF]">
      <Canvas
        id="viewer-canvas"
        camera={{
          position: [0, 0, 0.1], // Start inside the sphere, offset slightly to trigger rotation direction
          fov: 65,
          near: 0.1,
          far: 1000,
        }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <PanoramaSphere />
        </Suspense>

        {/* Camera controls restricted for 360 rotation inside the sphere */}
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={-0.45} // Invert rotation for more natural drag-to-look direction
          enableZoom={false}   // Prevent zooming outside/inside the sphere
          enablePan={false}    // Prevent panning away from the sphere center
          minPolarAngle={Math.PI / 6} // Avoid looking directly at north pole
          maxPolarAngle={Math.PI - Math.PI / 6} // Avoid looking directly at south pole
          makeDefault
        />
      </Canvas>
    </div>
  );
}
