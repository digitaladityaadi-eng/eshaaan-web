/**
 * UnitMesh.tsx — Interactive apartment unit mesh
 *
 * Wraps a single apartment mesh with:
 * - onClick → select unit in Zustand store → triggers overlay
 * - onPointerOver/Out → hover highlight with gold glow
 * - Status-driven material color (available=gold, sold=red, fast_selling=amber)
 *
 * Per AGENTS.md rule 4: all 3D interactivity lives in components/viewer/
 */
'use client';

import { useRef, useState, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useUnitStore, type LiveUnit } from '@/src/store/unitStore';

// Status → base color mapping (navy/gold system)
const STATUS_COLORS: Record<string, THREE.Color> = {
  available:    new THREE.Color('#0070F3'),  // Vibrant blue
  fast_selling: new THREE.Color('#0B2545'),  // Deep steel blue
  sold:         new THREE.Color('#cbd5e1'),  // Muted slate grey
};

const HOVER_COLOR    = new THREE.Color('#38bdf8');   // Sky blue
const SELECTED_COLOR = new THREE.Color('#0070F3');   // Vibrant blue active

interface UnitMeshProps {
  mesh: THREE.Mesh;
  unit: LiveUnit;
}

export default function UnitMesh({ mesh, unit }: UnitMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  const { selectedUnit, setSelectedUnit, setHoveredMeshId } = useUnitStore();
  const isSelected = selectedUnit?.mesh_id === unit.mesh_id;

  // Target color based on state
  const baseColor = STATUS_COLORS[unit.status] ?? STATUS_COLORS.available;
  const targetColor = isSelected ? SELECTED_COLOR : hovered ? HOVER_COLOR : baseColor;

  // Smooth color transition each frame
  const currentColor = useRef(baseColor.clone());
  useFrame((_, delta) => {
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      currentColor.current.lerp(targetColor, 1 - Math.pow(0.01, delta));
      mat.color.copy(currentColor.current);
      // Pulse emissive on hover/select
      const emissiveTarget = (hovered || isSelected) ? 0.25 : 0.05;
      mat.emissiveIntensity += (emissiveTarget - mat.emissiveIntensity) * 0.1;
    }
  });

  const handleClick = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      if (unit.status === 'sold') return; // sold units are not selectable
      setSelectedUnit(unit);
    },
    [unit, setSelectedUnit]
  );

  const handlePointerOver = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      if (unit.status === 'sold') return;
      setHovered(true);
      setHoveredMeshId(unit.mesh_id);
      document.body.style.cursor = 'pointer';
    },
    [unit, setHoveredMeshId]
  );

  const handlePointerOut = useCallback(() => {
    setHovered(false);
    setHoveredMeshId(null);
    document.body.style.cursor = 'default';
  }, [setHoveredMeshId]);

  // Build material from the mesh's existing geometry
  const mat = new THREE.MeshStandardMaterial({
    color: baseColor,
    emissive: baseColor,
    emissiveIntensity: 0.05,
    transparent: true,
    opacity: unit.status === 'sold' ? 0.55 : 0.85,
    roughness: 0.4,
    metalness: 0.2,
  });

  return (
    <mesh
      ref={meshRef}
      geometry={mesh.geometry}
      material={mat}
      position={mesh.position}
      rotation={mesh.rotation}
      scale={mesh.scale}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      castShadow
      receiveShadow
      userData={{ unitMeshId: unit.mesh_id }}
    />
  );
}
