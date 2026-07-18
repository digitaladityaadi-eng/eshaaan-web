/**
 * Building.tsx — GLB model loader and unit mesh orchestrator
 *
 * Loads the .glb building model for the given propertyId.
 * When no model_url is set (pre-asset phase), renders a procedural
 * placeholder building so the viewer is always usable.
 *
 * Per AGENTS.md rule 4: all 3D interactivity logic lives in components/viewer/
 */
'use client';

import { useEffect, useRef, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';
import UnitMesh from './UnitMesh';
import PlaceholderBuilding from './PlaceholderBuilding';
import { useUnitStore, type LiveUnit } from '@/src/store/unitStore';

interface BuildingProps {
  propertyId: string;
}

// Fetch live unit data for this property
async function fetchUnits(propertyId: string): Promise<LiveUnit[]> {
  const res = await fetch(`/api/units?property_id=${propertyId}`);
  if (!res.ok) return [];
  const raw = await res.json() as Record<string, unknown>[];
  return raw.map((u) => ({
    id: String(u.id),
    unit_code: String(u.unit_code),
    bhk_type: String(u.bhk_type),
    price: Number(u.price),
    status: (u.status as 'available' | 'sold' | 'fast_selling') ?? 'available',
    mesh_id: String(u.mesh_id),
    floor: Number(u.floor),
    tower_id: String(u.tower_id),
    carpet_area_sqft: Number(u.carpet_area_sqft),
    balcony_area_sqft: Number(u.balcony_area_sqft),
    bua_sqft: Number(u.bua_sqft),
    terrace_area_sqft: Number(u.terrace_area_sqft),
    facing_pond: Boolean(u.facing_pond),
    facing_river: Boolean(u.facing_river),
    facing_angular_river: Boolean(u.facing_angular_river),
    facing_south: Boolean(u.facing_south),
    description: String(u.description ?? ''),
  }));
}

// GLB-backed building (used when model_url is set)
function GlbBuilding({ modelUrl, units }: { modelUrl: string; units: LiveUnit[] }) {
  const { scene } = useGLTF(modelUrl);
  const unitMap = useRef<Map<string, LiveUnit>>(new Map());

  useEffect(() => {
    units.forEach((u) => unitMap.current.set(u.mesh_id, u));
  }, [units]);

  // Clone scene to avoid mutation issues across re-renders
  const cloned = scene.clone(true);

  const unitMeshes: THREE.Mesh[] = [];
  const nonUnitObjects: THREE.Object3D[] = [];

  cloned.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      if (unitMap.current.has(obj.name)) {
        unitMeshes.push(obj);
      } else {
        nonUnitObjects.push(obj);
      }
    }
  });

  return (
    <Center>
      {/* Non-interactive building geometry */}
      <primitive object={cloned} />
      {/* Interactive unit meshes overlaid */}
      {unitMeshes.map((mesh) => {
        const unit = unitMap.current.get(mesh.name)!;
        return <UnitMesh key={unit.mesh_id} mesh={mesh} unit={unit} />;
      })}
    </Center>
  );
}

export default function Building({ propertyId }: BuildingProps) {
  const [units, setUnits] = useState<LiveUnit[]>([]);
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchUnits(propertyId).then((data) => {
      setUnits(data);
      setLoading(false);
    });
  }, [propertyId]);

  // Placeholder while loading or before GLB is available
  if (loading || !modelUrl) {
    return <PlaceholderBuilding units={units} />;
  }

  return <GlbBuilding modelUrl={modelUrl} units={units} />;
}
