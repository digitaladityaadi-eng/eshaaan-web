/**
 * PlaceholderBuilding.tsx
 * Procedural building placeholder rendered while the real .glb model is unavailable.
 * Each unit is represented by a colored box mesh — fully interactive.
 * Grouped by tower ID. Removed automatically once model_url is set.
 */
'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import UnitMesh from './UnitMesh';
import { type LiveUnit } from '@/src/store/unitStore';

interface PlaceholderBuildingProps {
  units: LiveUnit[];
}

// Build a simple box geometry for each unit
function createUnitBox(unit: LiveUnit, position: [number, number, number]): THREE.Mesh {
  const geo = new THREE.BoxGeometry(1.8, 0.8, 1.4);
  const mat = new THREE.MeshStandardMaterial({ color: '#0070F3' });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = unit.mesh_id;
  mesh.position.set(...position);
  return mesh;
}

export default function PlaceholderBuilding({ units }: PlaceholderBuildingProps) {
  const { meshes, towerGroups } = useMemo(() => {
    // Group by tower_id, then arrange in a grid
    const towers: Record<string, LiveUnit[]> = {};
    units.forEach((u) => {
      if (!towers[u.tower_id]) towers[u.tower_id] = [];
      towers[u.tower_id].push(u);
    });

    const towerIds = Object.keys(towers).sort();
    const result: Array<{ mesh: THREE.Mesh; unit: LiveUnit }> = [];
    const labels: Array<{ id: string; x: number }> = [];

    towerIds.forEach((towerId, tIdx) => {
      const towerUnits = towers[towerId];
      const towerX = tIdx * 6 - (towerIds.length - 1) * 3;

      // Group by floor
      const floors: Record<number, LiveUnit[]> = {};
      towerUnits.forEach((u) => {
        if (!floors[u.floor]) floors[u.floor] = [];
        floors[u.floor].push(u);
      });

      const floorNums = Object.keys(floors).map(Number).sort((a, b) => a - b);
      floorNums.forEach((floorNum, fIdx) => {
        const floorUnits = floors[floorNum];
        floorUnits.forEach((unit, uIdx) => {
          const x = towerX + uIdx * 2.2 - (floorUnits.length - 1) * 1.1;
          const y = fIdx * 1.1;
          const z = 0;
          const mesh = createUnitBox(unit, [x, y, z]);
          result.push({ mesh, unit });
        });
      });

      labels.push({ id: towerId, x: towerX });
    });

    return { meshes: result, towerGroups: labels };
  }, [units]);

  if (units.length === 0) {
    return (
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[6, 8, 4]} />
        <meshStandardMaterial color="#0B2545" wireframe />
      </mesh>
    );
  }

  return (
    <group>
      {/* Tower labels */}
      {towerGroups.map(({ id, x }) => (
        <Text
          key={id}
          position={[x, -1.5, 0]}
          fontSize={0.5}
          color="#0070F3"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/plusjakartasans/v8/L0xYDFIStk35bCD1ANFGPtXq9k1q9wz8.woff2"
        >
          Tower {id}
        </Text>
      ))}

      {/* Unit meshes */}
      {meshes.map(({ mesh, unit }) => (
        <UnitMesh key={unit.mesh_id} mesh={mesh} unit={unit} />
      ))}
    </group>
  );
}
