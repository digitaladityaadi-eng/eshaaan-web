/**
 * TowersModule.tsx — Full 5-Stage Tower Drill-Down
 *
 * Stage 1: Master Overview — full-screen complex render + interactive Tower A/B/C labels
 * Stage 2: Tower Elevation + Floor Select — full-screen elevation + gold floor highlight + EXPLORE
 * Stage 3: 2D Floor Plate — floor plan image + gold unit pins + floor number switcher + mini-map
 * Stage 4: Unit Layout + Data Panel — unit image + specs grid + attribute booleans + action pills
 * Stage 5: Full-screen Lightbox — 3D image view / 360° Virtual Tour / Balcony Drone
 *
 * Theme: Dark navy (#0A1128) + Gold (#D4AF37) per AGENTS.md
 * Animations: framer-motion crossfades between all stages
 * Data: towers_data.json from /Assets/
 * Assets: public/tower/ folder structure
 */
'use client';

import { useState, Suspense } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  X,
  Heart,
  Box,
  Camera,
  Wind,
  Check,
  XCircle,
} from 'lucide-react';
import towersData from '@/src/data/towers_data.json';

// ─── Types ────────────────────────────────────────────────────────────────────

interface TowerDef {
  id: string;
  towerId: string;        // matches towers_data.json towerId ("A"|"B"|"C")
  towerName: string;
  floorPrefix: string;    // "T1"|"T2"|"T3"
  floorsDir: string;      // "Tower A"|"Tower B"|"Tower C"
  floorsSubDir: string;   // "T1 Floors"|"T2 Floors"|"T3 Floors"
  unitLetter: string;     // "A"|"B"|"C"
  elevationImg: string;
  floors: number[];
  labelX: number;         // % position on master plan image
  labelY: number;
  totalFloors: number;    // total floors in the elevation image
  overlayLeft?: string;
  overlayRight?: string;
  buildingTopPct?: number;
  buildingHeightPct?: number;
}

interface UnitData {
  flatNo: string;
  floor: number;
  unitType: string;
  carpetArea: number;
  balconyArea: number;
  bua: number;
  terraceArea: number;
  camArea: number;
  facingPond: string;
  facingRiver: string;
  facingAngularRiver: string;
  facingSouth: string;
  price: string;
  description: string;
}

type Stage = 1 | 2 | 3 | 4 | 5;
type LightboxMode = '3d' | 'virtual' | 'drone';

// ─── Tower Configuration ──────────────────────────────────────────────────────

const TOWERS: TowerDef[] = [
  {
    id: 'A', towerId: 'A', towerName: 'Tower A',
    floorPrefix: 'T1', floorsDir: 'Tower A', floorsSubDir: 'T1 Floors', unitLetter: 'A',
    elevationImg: '/tower/tower-explore.png',
    floors: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    labelX: 32, labelY: 35, totalFloors: 11,
    overlayLeft: '10%', overlayRight: '8%', buildingTopPct: 18, buildingHeightPct: 57,
  },
  {
    id: 'B', towerId: 'B', towerName: 'Tower B',
    floorPrefix: 'T2', floorsDir: 'Tower B', floorsSubDir: 'T2 Floors', unitLetter: 'B',
    elevationImg: '/tower/tower-b-explore.png',
    floors: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    labelX: 74, labelY: 38, totalFloors: 11,
    overlayLeft: '10%', overlayRight: '8%', buildingTopPct: 18, buildingHeightPct: 57,
  },
  {
    id: 'C', towerId: 'C', towerName: 'Tower C',
    floorPrefix: 'T3', floorsDir: 'Tower C', floorsSubDir: 'T3 Floors', unitLetter: 'C',
    elevationImg: '/tower/tower-explore.png',
    floors: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    labelX: 61, labelY: 8, totalFloors: 12,
    overlayLeft: '10%', overlayRight: '8%', buildingTopPct: 18, buildingHeightPct: 57,
  },
];

// ─── Asset Path Helpers ───────────────────────────────────────────────────────

function getFloorPlanPath(tower: TowerDef, floor: number): string {
  const { floorPrefix: p, floorsDir: d, floorsSubDir: s } = tower;
  if (tower.id === 'A') {
    if (floor <= 5) return `/tower/${d}/${s}/Floor ${floor}/${p}_${floor}_floor.png`;
    if (floor === 6 || floor === 9) return `/tower/${d}/${s}/Floor ${floor}/${p}_f6_f9.png`;
    if (floor === 7 || floor === 10) return `/tower/${d}/${s}/Floor ${floor}/${p}_f7_f10.png`;
    if (floor === 8 || floor === 11) return `/tower/${d}/${s}/Floor ${floor}/${p}_f8_f11.png`;
  }
  if (tower.id === 'B') {
    if (floor <= 4) return `/tower/${d}/${s}/Floor ${floor}/${p}_${floor}_floor.png`;
    if (floor === 5 || floor === 8 || floor === 11) return `/tower/${d}/${s}/Floor ${floor}/${p}_5f_8f_11f.png`;
    if (floor === 6 || floor === 9) return `/tower/${d}/${s}/Floor ${floor}/${p}_f6_f9.png`;
    if (floor === 7 || floor === 10) return `/tower/${d}/${s}/Floor ${floor}/${p}_f7_f10.png`;
  }
  if (tower.id === 'C') {
    if (floor <= 4) return `/tower/${d}/${s}/Floor ${floor}/${p}_${floor}_floor.png`;
    if (floor === 5 || floor === 8 || floor === 11) return `/tower/${d}/${s}/Floor ${floor}/${p}_5f_8f_11f.png`;
    if (floor === 6 || floor === 9) return `/tower/${d}/${s}/Floor ${floor}/${p}_f6_f9.png`;
    if (floor === 7 || floor === 10) return `/tower/${d}/${s}/Floor ${floor}/${p}_f7_f10.png`;
  }
  return `/tower/${d}/${s}/Floor ${floor}/${p}_${floor}_floor.png`;
}

function getTypeNum(tower: TowerDef, floor: number): number {
  if (tower.id === 'A') {
    if (floor <= 5) return floor;
    if (floor === 6 || floor === 9) return 6;
    if (floor === 7 || floor === 10) return 7;
    if (floor === 8 || floor === 11) return 8;
  }
  if (tower.id === 'B') {
    if (floor <= 4) return floor;
    if (floor === 5 || floor === 8 || floor === 11) return 5;
    if (floor === 6 || floor === 9) return 6;
    if (floor === 7 || floor === 10) return 7;
  }
  return floor;
}

function getUnitLayoutPath(tower: TowerDef, floor: number, unitSuffix: string): string {
  const { floorPrefix: p, floorsDir: d, floorsSubDir: s } = tower;
  const typeNum = getTypeNum(tower, floor);
  return `/tower/${d}/${s}/Floor ${floor}/${p}_${typeNum}F_${unitSuffix}.png`;
}

// ─── Data Helpers ─────────────────────────────────────────────────────────────

function getUnitsForFloor(towerId: string, floor: number): UnitData[] {
  const tData = (towersData as any).towers.find((t: any) => t.towerId === towerId);
  if (!tData) return [];
  const fData = tData.floors.find((f: any) => f.floorNumber === floor);
  if (!fData) return [];
  return fData.units as UnitData[];
}

// Pin positions measured directly from REF folder reference images.
// Values are % of the FLOOR PLAN IMAGE width/height (top-left = 0,0).
//
// Tower A: 5 units  | Floor 2–3: only A2+A3 (partial plan), Floor 4+: all 5
// Tower B: 6 units  | Floor 2: B3+B4+B5 only, Floor 3: B3–B6, Floor 4+: all 6
// Tower C: 6 units  | All floors: all 6 units

const UNIT_PINS: Record<string, { x: number; y: number }[]> = {
  // Tower A – 5 units, full floor (floors 4+)
  // Ref: tower 1 ref/7.png — plan bounds x:815–1235, y:98–785
  A: [
    { x: 20, y: 77 },  // A1 — bottom-left
    { x: 19, y: 19 },  // A2 — upper-left
    { x: 82, y: 11 },  // A3 — upper-right
    { x: 80, y: 47 },  // A4 — mid-right
    { x: 67, y: 84 },  // A5 — bottom-right
  ],
  // Tower B – 6 units, full floor (floors 4+)
  // Ref: tower 2 ref/7.png — plan bounds x:862–1356, y:42–845
  B: [
    { x: 26, y: 87 },  // B1 — bottom-left
    { x: 22, y: 54 },  // B2 — mid-left
    { x: 22, y: 18 },  // B3 — top-left
    { x: 76, y: 12 },  // B4 — top-right
    { x: 76, y: 43 },  // B5 — mid-right
    { x: 76, y: 82 },  // B6 — bottom-right
  ],
  // Tower C – 6 units (all floors)
  // Ref: tower 3 ref/7.png — plan bounds x:845–1272, y:83–843
  C: [
    { x: 22, y: 86 },  // C1 — bottom-left
    { x: 18, y: 54 },  // C2 — mid-left
    { x: 22, y: 19 },  // C3 — top-left
    { x: 81, y: 13 },  // C4 — top-right
    { x: 81, y: 43 },  // C5 — mid-right
    { x: 80, y: 80 },  // C6 — bottom-right
  ],
};

// Per-floor overrides — used when layout differs from the full-floor default
const UNIT_PINS_BY_FLOOR: Record<string, Record<number, { x: number; y: number }[]>> = {
  A: {
    // Floor 2: Ref tower 1 ref/2.png — plan bounds x:817–1236, y:115–615 (w=419, h=500)
    // Only A2 (upper-left apt) and A3 (upper-right apt) are residential
    2: [
      { x: 21, y: 26 },  // A2 — living room centre: (903,244) → (21%,26%)
      { x: 71, y: 17 },  // A3 — living room centre: (1113,198) → (71%,17%)
    ],
    // Floor 3: Ref tower 1 ref/3.png — plan bounds x:818–1241, y:100–623 (w=423, h=523)
    // Same residential top section; lower section is clubhouse amenities
    3: [
      { x: 21, y: 26 },  // A2 — living room centre: (908,236) → (21%,26%)
      { x: 75, y: 13 },  // A3 — living room centre: (1133,168) → (75%,13%)
    ],
  },
  B: {
    // Floor 2: Ref tower 2 ref/2.png — only top 3 units visible (B3, B4, B5)
    2: [
      { x: 20, y: 33 },  // B3 — top-left apt
      { x: 73, y: 15 },  // B4 — top-right apt
      { x: 79, y: 54 },  // B5 — mid-right apt
    ],
    // Floor 3: Ref tower 2 ref/3.png — 4 units visible (B3, B4, B5, B6)
    3: [
      { x: 20, y: 24 },  // B3
      { x: 76, y: 10 },  // B4
      { x: 76, y: 42 },  // B5
      { x: 76, y: 81 },  // B6
    ],
  },
};


// ─── 360° Panorama Sphere (R3F) ───────────────────────────────────────────────

function PanoSphere({ src }: { src: string }) {
  const texture = useLoader(THREE.TextureLoader, src);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;
  return (
    <mesh>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} toneMapped={false} />
    </mesh>
  );
}

const VIRTUAL_ROOMS = [
  { id: 'living', label: 'Living', file: 'Living_Room.png' },
  { id: 'bed1', label: 'Bedroom 1', file: 'Bedroom_1.png' },
  { id: 'bed2', label: 'Bedroom 2', file: 'Bedroom_2.png' },
  { id: 'bed3', label: 'Bedroom 3', file: 'Bedroom_3.png' },
  { id: 'kitchen', label: 'Kitchen', file: 'Kitchan.png' },
];

// ─── Motion Variants ──────────────────────────────────────────────────────────

const fade = {
  initial: { opacity: 0, scale: 0.985 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.38, ease: 'easeOut' as const } },
  exit:    { opacity: 0, scale: 1.015, transition: { duration: 0.22, ease: 'easeIn' as const } },
};

const slideLeft = {
  initial: { opacity: 0, x: -36 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const slideRight = {
  initial: { opacity: 0, x: 36 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const slideUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const, delay: 0.2 } },
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function TowersModule() {
  const [stage, setStage] = useState<Stage>(1);
  const [activeTower, setActiveTower] = useState<TowerDef | null>(null);
  const [activeFloor, setActiveFloor] = useState<number | null>(null);
  const [activeUnit, setActiveUnit] = useState<UnitData | null>(null);
  const [lightboxMode, setLightboxMode] = useState<LightboxMode | null>(null);
  const [floorDropdownOpen, setFloorDropdownOpen] = useState(false);
  const [currentRoom, setCurrentRoom] = useState(VIRTUAL_ROOMS[0]);
  const [favourites, setFavourites] = useState<string[]>([]);

  const selectTower = (t: TowerDef) => {
    setActiveTower(t);
    const midFloor = t.floors[Math.floor(t.floors.length / 2)];
    setActiveFloor(midFloor);
    setStage(2);
  };

  const selectFloor = (f: number) => {
    setActiveFloor(f);
    setFloorDropdownOpen(false);
  };

  const selectUnit = (u: UnitData) => { setActiveUnit(u); setStage(4); };
  const openLightbox = (m: LightboxMode) => { setLightboxMode(m); setStage(5); };
  const closeLightbox = () => { setLightboxMode(null); setStage(4); };

  const toggleFav = (flatNo: string) =>
    setFavourites(prev =>
      prev.includes(flatNo) ? prev.filter(f => f !== flatNo) : [...prev, flatNo]
    );

  // Compute gold floor highlight position over the building elevation image
  const getHighlightStyle = (tower: TowerDef, floor: number) => {
    const topOffset = tower.buildingTopPct || 10;
    const heightSpan = tower.buildingHeightPct || 75;
    
    // Each floor slice height without any gaps
    const floorHeightPct = heightSpan / tower.totalFloors;
    const floorFromBottom = floor - 1;
    const topPct = topOffset + heightSpan - (floorFromBottom + 1) * floorHeightPct;

    return { 
      top: `${topPct}%`, 
      height: `${floorHeightPct}%`,
      left: tower.overlayLeft || '20%',
      right: tower.overlayRight || '20%',
    };
  };

  const getOrdinal = (n: number) => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  return (
    <div
      className="absolute inset-0 z-10 overflow-hidden select-none bg-[#0A0A0A]"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      <AnimatePresence mode="wait">

        {/* ═══════════ STAGE 1: MASTER OVERVIEW ══════════════════════════════ */}
        {stage === 1 && (
          <motion.div key="s1" variants={fade} initial="initial" animate="animate" exit="exit" className="absolute inset-0 bg-[#0A1128]">
            {/* Background: full-screen master plan */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Image key="stage-1" src="/tower/tower-master-plan.png" alt="Master Plan" fill priority className="object-cover" />
            </div>

            {/* Top Right text */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.5 } }}
              className="absolute top-8 left-4 md:top-20 md:left-auto md:right-20 z-20 text-left md:text-right flex flex-col items-start md:items-end"
            >
              <h1 className="text-2xl md:text-[32px] font-light text-[#D4AF37] mb-1 md:mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Every detail in place!
              </h1>
              <p className="text-[10px] md:text-[11px] text-white/50 font-medium max-w-[200px] leading-relaxed">
                Piecing together a master layout that brings it all together.
              </p>
            </motion.div>

            {/* Interactive Tower Labels */}
            {TOWERS.map((tower, i) => (
              <motion.button
                key={tower.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, transition: { delay: 0.3 + i * 0.1 } }}
                onClick={() => selectTower(tower)}
                className="absolute z-30 group cursor-pointer pointer-events-auto flex items-center justify-center px-4 py-1.5 md:px-8 md:py-2.5 rounded-[30px] border border-[#D4AF37]/60 bg-[#0A1128]/80 backdrop-blur-sm hover:bg-[#D4AF37]/20 transition-all scale-75 md:scale-100 origin-center"
                style={{ left: `${tower.labelX}%`, top: `${tower.labelY}%`, transform: 'translate(-50%, -50%)' }}
              >
                <span className="text-[9px] md:text-[10px] font-medium text-white/90 tracking-widest uppercase">{tower.towerName}</span>
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* ═══════════ STAGE 2: TOWER ELEVATION + FLOOR SELECT ════════════════ */}
        {stage === 2 && activeTower && activeFloor !== null && (
          <motion.div key="s2" variants={fade} initial="initial" animate="animate" exit="exit" className="absolute inset-0 bg-[#0A1128]">
            {/* Full-screen elevation render container */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 p-4 md:p-12">
              <div className="relative w-full h-[85%]">
                <Image
                  key={`stage-2-${activeTower.id}`}
                  src={activeTower.elevationImg}
                  alt={`${activeTower.towerName} Elevation`}
                  fill
                  priority
                  className="object-contain pointer-events-none"
                  style={{ display: 'block' }}
                />
              </div>
            </div>

            {/* Gold Floor Highlight Overlay — screen-level absolute positioning */}
            {activeFloor !== null && (() => {
              const style = getHighlightStyle(activeTower, activeFloor);
              return (
                <div className="absolute z-20 pointer-events-none transition-[top,height] duration-500 ease-in-out" style={style}>
                  <motion.div
                    key={activeFloor}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { duration: 0.3 } }}
                    className="w-full h-full relative"
                  >
                    {/* Gold semi-transparent band */}
                    <div className="absolute inset-0 bg-[#D4AF37]/25 border-t border-b border-[#D4AF37]/50" />

                    {/* EXPLORE button attached to the left of the gold band */}
                    <div className="absolute top-1/2 left-4 -translate-y-1/2 flex items-center pointer-events-auto">
                      <motion.button
                        key={`explore-${activeFloor}`}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 280, delay: 0.1 } }}
                        onClick={() => setStage(3)}
                        className="px-6 py-2.5 rounded-[30px] border border-[#D4AF37]/50 text-white font-medium text-[9px] tracking-widest uppercase hover:bg-white/10 transition-all cursor-pointer flex items-center bg-[#0A1128]/80 backdrop-blur-sm"
                      >
                        EXPLORE
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              );
            })()}

            {/* Top Left: Back Button */}
            <div className="absolute top-4 left-4 md:top-8 md:left-24 lg:left-28 z-30">
              <button onClick={() => setStage(1)} className="flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-2.5 rounded-full border border-white/20 hover:border-white/40 bg-black/40 md:bg-black/20 backdrop-blur-md transition-all cursor-pointer">
                <ChevronLeft size={16} strokeWidth={1.5} className="text-white/60" />
                <span className="text-[10px] md:text-[11px] font-medium text-white/50 uppercase tracking-widest hidden md:inline">Back</span>
              </button>
            </div>

            {/* Top Right: Tower Pill & Text */}
            <div className="absolute top-4 right-4 md:top-10 md:right-12 z-30 flex flex-col items-end">
              <div className="px-6 py-2 md:px-10 md:py-2.5 rounded-[30px] border border-[#D4AF37]/50 text-white/70 text-xs md:text-sm font-light mb-4 md:mb-8 bg-[#0A1128]/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none">
                {activeTower.towerName}
              </div>
              <svg width="24" height="6" viewBox="0 0 24 6" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-4 hidden md:block">
                <path d="M1 4.5C3.5 4.5 5 1.5 8 1.5C11 1.5 12.5 4.5 15 4.5C17.5 4.5 19 1.5 22 1.5" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <h2 className="text-[34px] text-white/80 leading-snug text-right max-w-[280px] hidden md:block" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Live where every<br />moment feels alive
              </h2>
            </div>

            {/* Right Center / Mobile Bottom-Right: Floor Selector */}
            <motion.div
              variants={fade}
              initial="initial"
              animate="animate"
              className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2 md:gap-6 bg-[#0A1128]/80 md:bg-transparent p-2 md:p-0 rounded-full md:rounded-none border border-white/10 md:border-transparent backdrop-blur-md md:backdrop-blur-none"
            >
              <button
                onClick={() => {
                  const idx = activeTower.floors.indexOf(activeFloor);
                  if (idx < activeTower.floors.length - 1) setActiveFloor(activeTower.floors[idx + 1]);
                }}
                className="w-12 h-6 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                disabled={activeTower.floors.indexOf(activeFloor) === activeTower.floors.length - 1}
              >
                <ChevronUp size={24} strokeWidth={1} />
              </button>
              
              <div className="px-8 py-3 rounded-[30px] border border-[#D4AF37]/50 bg-transparent">
                <span className="text-[11px] font-medium text-white/80 tracking-widest uppercase">
                  FLOOR {activeFloor}
                </span>
              </div>

              <button
                onClick={() => {
                  const idx = activeTower.floors.indexOf(activeFloor);
                  if (idx > 0) setActiveFloor(activeTower.floors[idx - 1]);
                }}
                className="w-12 h-6 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                disabled={activeTower.floors.indexOf(activeFloor) === 0}
              >
                <ChevronDown size={24} strokeWidth={1} />
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* ═══════════ STAGE 3: 2D FLOOR PLATE ════════════════════════════════ */}
        {stage === 3 && activeTower && activeFloor !== null && (
          <motion.div key="s3" variants={fade} initial="initial" animate="animate" exit="exit" className="absolute inset-0 bg-[#0A1128]">
            
            {/* Top Left: Back Button */}
            <div className="absolute top-4 left-4 md:top-8 md:left-24 lg:left-28 z-30 flex items-center gap-4">
              <button onClick={() => setStage(2)} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#D4AF37]/40 flex items-center justify-center text-white/70 hover:text-white transition-all cursor-pointer">
                <ChevronLeft size={16} strokeWidth={1.5} />
              </button>
              <span className="text-[10px] md:text-[11px] font-medium text-white/50 uppercase tracking-widest hidden md:block">Back</span>
            </div>

            {/* Top Right: Tower Pill */}
            <div className="absolute top-4 right-4 md:top-8 md:right-8 z-30">
              <div className="px-6 py-2 md:px-10 md:py-3 rounded-[30px] border border-[#D4AF37]/50 text-white/90 text-sm md:text-xl font-light bg-[#0A1128]/80 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none">
                {activeTower.towerName}
              </div>
            </div>

            {/* ── LEFT/TOP: HUGE FLOOR NUMBER + DROPDOWN ── */}
            <motion.div
              variants={slideLeft} initial="initial" animate="animate"
              className="absolute left-6 top-16 md:left-24 lg:left-28 md:top-1/2 md:-translate-y-1/2 z-30 flex flex-col items-center md:items-center gap-2 md:gap-4"
            >
              <span
                className="text-[80px] md:text-[140px] text-white/40 leading-none select-none"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 200 }}
              >
                {activeFloor}
              </span>
              <div className="relative">
                <button
                  onClick={() => setFloorDropdownOpen(v => !v)}
                  className="flex items-center gap-3 px-6 py-2 rounded-full border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all cursor-pointer"
                >
                  <span className="text-sm font-medium tracking-wide">Floor</span>
                  <ChevronDown size={14} />
                </button>

                {/* Dropdown */}
                <AnimatePresence>
                  {floorDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scaleY: 0.85 }}
                      animate={{ opacity: 1, y: 0, scaleY: 1, transition: { duration: 0.22 } }}
                      exit={{ opacity: 0, y: -8, scaleY: 0.85, transition: { duration: 0.15 } }}
                      className="origin-top absolute top-full left-0 mt-2 w-44 bg-[#0A1128]/96 backdrop-blur-2xl border border-[#D4AF37]/30 rounded-2xl overflow-y-auto shadow-2xl z-50 max-h-64 scrollbar-none"
                    >
                      {[...activeTower.floors].reverse().map((f) => (
                        <button
                          key={f}
                          onClick={() => { selectFloor(f); setFloorDropdownOpen(false); }}
                          className={`w-full text-left px-4 py-2.5 text-xs font-black transition-colors cursor-pointer border-b border-white/[0.04] last:border-0 ${
                            f === activeFloor ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'text-white/55 hover:bg-white/[0.05] hover:text-white'
                          }`}
                        >
                          Floor {f}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* ── CENTER: FLOOR PLAN IMAGE + UNIT PINS ── */}
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none px-4 md:px-0 md:left-[240px] md:right-[200px]">
              <div className="relative inline-flex items-center justify-center pointer-events-auto mt-24 md:mt-0">
                <img
                  key={`stage-3-${activeTower.id}-${activeFloor}`}
                  src={getFloorPlanPath(activeTower, activeFloor)}
                  alt={`Floor ${activeFloor} Plan`}
                  className="w-auto h-auto max-w-[90vw] md:max-w-full max-h-[60vh] md:max-h-[85vh] object-contain"
                  style={{ filter: 'brightness(0.9)' }}
                />

                {/* Unit Pins */}
                {(() => {
                  const units = getUnitsForFloor(activeTower.towerId, activeFloor);
                  // Use per-floor override pins if defined, otherwise fall back to tower defaults
                  const floorOverrides = UNIT_PINS_BY_FLOOR[activeTower.unitLetter]?.[activeFloor];
                  const pins = floorOverrides ?? UNIT_PINS[activeTower.unitLetter] ?? [];
                  return units.map((unit, idx) => {
                    const pos = pins[idx] ?? { x: 50, y: 50 };
                    const label = unit.flatNo.replace(activeTower.towerId, '');
                    return (
                      <motion.button
                        key={unit.flatNo}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1, transition: { delay: 0.15 + idx * 0.07, type: 'spring', stiffness: 300 } }}
                        onClick={() => selectUnit(unit)}
                        className="absolute group cursor-pointer"
                        style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%,-50%)', zIndex: 30 }}
                        whileHover={{ scale: 1.25 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {/* Pulse ring */}
                        <motion.div
                          animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.3 }}
                          className="absolute inset-0 rounded-full bg-[#D4AF37]/40"
                        />
                        {/* Pin */}
                        <div className="relative w-12 h-12 rounded-full bg-[#D4AF37]/70 backdrop-blur flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:scale-110 transition-all duration-300">
                          <span className="text-sm text-white font-medium">
                            {label}
                          </span>
                        </div>
                      </motion.button>
                    );
                  });
                })()}
              </div>
            </div>

            {/* ── BOTTOM-RIGHT / MOBILE HIDDEN: Mini Map ── */}
            <motion.div
              variants={slideRight} initial="initial" animate="animate"
              className="hidden md:block absolute bottom-12 right-12 z-30 w-[140px]"
            >
              <div className="relative border border-white/20 rounded-md overflow-hidden opacity-70">
                <img src="/tower/tower-master-plan.png" alt="Mini Map" className="w-full object-cover" style={{ filter: 'grayscale(100%) brightness(0.6)' }} />
                <div className="absolute inset-0 bg-black/40" />
                {/* Active tower dot */}
                <div
                  className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                  style={{ left: `${activeTower.labelX}%`, top: `${activeTower.labelY}%`, transform: 'translate(-50%,-50%)' }}
                />
              </div>
            </motion.div>

            {/* Bottom hint */}
            <motion.p
              variants={slideUp} initial="initial" animate="animate"
              className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-[10px] text-white/25 font-bold tracking-wider"
            >
              Tap a unit pin to view full specifications
            </motion.p>
          </motion.div>
        )}

        {/* ═══════════ STAGE 4: UNIT LAYOUT + DATA ════════════════════════════ */}
        {stage === 4 && activeTower && activeFloor !== null && activeUnit && (
          <motion.div key="s4" variants={fade} initial="initial" animate="animate" exit="exit" className="absolute inset-0 bg-[#0A1128]">
            
            {/* Top Left: Back Button */}
            <div className="absolute top-4 left-4 md:top-10 md:left-[120px] z-30 flex items-center gap-4">
              <button onClick={() => setStage(3)} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all cursor-pointer">
                <ChevronLeft size={16} strokeWidth={1.5} />
              </button>
              <span className="text-[10px] md:text-[11px] font-medium text-white/50 uppercase tracking-widest hidden md:block">Back</span>
            </div>

            {/* Top Right: Tower Pill */}
            <div className="absolute top-4 right-4 md:top-10 md:right-12 z-30">
              <div className="px-6 py-2 md:px-10 md:py-3 rounded-[30px] border border-white/20 text-white/70 text-xs md:text-sm font-light bg-[#0A1128]/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none">
                {activeTower.towerName}
              </div>
            </div>

            {/* Main content row */}
            <div className="absolute inset-x-0 top-20 bottom-36 md:top-[80px] md:bottom-[80px] flex flex-col md:block items-center overflow-y-auto md:overflow-visible scrollbar-none pb-10 md:pb-0">

              {/* ── LEFT DATA PANEL ── */}
              <motion.div
                variants={slideLeft} initial="initial" animate="animate"
                className="w-full md:w-48 flex flex-row flex-wrap md:flex-col gap-4 md:gap-8 px-6 md:px-0 md:absolute md:left-[120px] md:top-1/2 md:-translate-y-1/2 z-30 order-2 md:order-none"
              >
                {/* Unit ID and Details */}
                <div>
                  <h2 className="text-[42px] font-light text-white leading-tight">
                    {activeTower.unitLetter}{activeUnit.flatNo.replace(/[^0-9]/g, '').slice(-1)}
                  </h2>
                  <p className="text-sm text-white/80 mt-1">{getOrdinal(activeFloor)} Floor</p>
                  <p className="text-sm text-white/80">{activeUnit.unitType}</p>
                </div>

                {/* Area specifications */}
                <div className="flex flex-col gap-6">
                  <div>
                    <p className="text-[10px] text-white/60 uppercase tracking-widest mb-1">Carpet</p>
                    <p className="text-xl text-white font-light leading-none">{activeUnit.carpetArea}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/60 uppercase tracking-widest mb-1">Balcony</p>
                    <p className="text-xl text-white font-light leading-none">{activeUnit.balconyArea}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/60 uppercase tracking-widest mb-1">BUA</p>
                    <p className="text-xl text-white font-light leading-none">{activeUnit.bua}</p>
                  </div>
                </div>

                {/* Views */}
                <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 md:gap-x-2 gap-y-3 md:gap-y-5 mt-0 md:mt-4">
                  {[
                    { label: 'Pond/ Garden View', val: activeUnit.facingPond === 'Yes' },
                    { label: 'River View', val: activeUnit.facingRiver === 'Yes' },
                    { label: 'South Facing', val: activeUnit.facingSouth === 'Yes' },
                    { label: 'Angular River', val: activeUnit.facingAngularRiver === 'Yes' },
                  ].map((a) => (
                    <div key={a.label}>
                      <p className="text-[8px] text-white/50 mb-1 tracking-wider">{a.label}</p>
                      <p className="text-[11px] text-white font-medium">{a.val ? 'Yes' : 'No'}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* ── CENTER: UNIT LAYOUT IMAGE ── */}
              <div className="flex-1 w-full md:absolute md:inset-0 flex items-center justify-center p-4 md:p-8 order-1 md:order-none min-h-[300px]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.45 } }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  {(() => {
                    const flatNoNum = activeUnit.flatNo.replace(/[^0-9]/g, '').slice(-1);
                    const suffix = `${activeTower.unitLetter}${flatNoNum}`;
                    const imgSrc = getUnitLayoutPath(activeTower, activeFloor, suffix);
                    return (
                      <img
                        key={`stage-4-${activeTower.id}-${activeFloor}-${activeUnit.flatNo}`}
                        src={imgSrc}
                        alt={`${activeUnit.flatNo} Layout`}
                        className="max-w-full max-h-full object-contain"
                        onError={(e) => {
                          const el = e.target as HTMLImageElement;
                          if (!el.dataset.fb) {
                            el.dataset.fb = '1';
                            el.src = `/tower/type of layout/Type${activeTower.unitLetter}.png`;
                          }
                        }}
                      />
                    );
                  })()}
                </motion.div>
              </div>

              {/* ── RIGHT ACTION PANEL ── */}
              <motion.div
                variants={slideRight} initial="initial" animate="animate"
                className="w-full px-6 md:px-0 md:w-48 mt-8 md:mt-0 md:absolute md:right-12 md:top-1/2 md:-translate-y-1/2 z-30 flex flex-row md:flex-col justify-center gap-3 md:gap-5 order-3 md:order-none"
              >
                <button
                  onClick={() => openLightbox('3d')}
                  className="flex-1 md:w-full flex items-center justify-center py-3 md:py-2.5 rounded-[30px] border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all cursor-pointer text-[9px] font-medium uppercase tracking-widest bg-[#0A1128]/50 backdrop-blur-sm"
                >
                  3D VIEW
                </button>

                <button
                  onClick={() => openLightbox('virtual')}
                  className="flex-1 md:w-full flex items-center justify-center py-3 md:py-2.5 rounded-[30px] border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all cursor-pointer text-[9px] font-medium uppercase tracking-widest bg-[#0A1128]/50 backdrop-blur-sm"
                >
                  VIRTUAL TOUR
                </button>
              </motion.div>
            </div>

            {/* ── BOTTOM BUTTONS ── */}
            <motion.div
              variants={slideUp} initial="initial" animate="animate"
              className="absolute bottom-4 md:bottom-6 left-4 right-4 md:left-1/2 md:-translate-x-1/2 z-30 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6"
            >
              <button
                onClick={() => toggleFav(activeUnit.flatNo)}
                className={`w-full md:w-64 flex items-center justify-center py-2.5 md:py-3 rounded-full border text-[9px] md:text-[11px] font-medium uppercase tracking-widest transition-all cursor-pointer ${
                  favourites.includes(activeUnit.flatNo)
                    ? 'bg-[#D4AF37]/20 border-[#D4AF37]/60 text-white'
                    : 'bg-[#0A1128]/80 md:bg-transparent border-[#D4AF37]/50 text-white/80 hover:bg-[#D4AF37]/10 backdrop-blur-sm md:backdrop-blur-none'
                }`}
              >
                {favourites.includes(activeUnit.flatNo) ? 'SAVED' : 'ADD TO FAVOURITES'}
              </button>
              <button className="w-full md:w-64 flex items-center justify-center py-2.5 md:py-3 rounded-full border border-[#D4AF37]/50 text-white/80 text-[9px] md:text-[11px] font-medium uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-all cursor-pointer bg-[#0A1128]/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none">
                VIEW FAVOURITES
                {favourites.length > 0 && (
                  <span className="ml-2 w-4 h-4 rounded-full bg-[#D4AF37] text-black text-[9px] font-bold flex items-center justify-center">
                    {favourites.length}
                  </span>
                )}
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* ═══════════ STAGE 5: FULL-SCREEN LIGHTBOX ══════════════════════════ */}
        {stage === 5 && lightboxMode && activeTower && activeUnit && activeFloor !== null && (
          <motion.div
            key="s5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="absolute inset-0 z-[100] bg-[#040810]"
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 z-[110] w-10 h-10 rounded-full bg-white/8 backdrop-blur-lg border border-white/15 flex items-center justify-center text-white/70 hover:bg-white/15 hover:text-white transition-all cursor-pointer"
            >
              <X size={17} />
            </button>

            {/* Header badge */}
            <div className="absolute top-5 left-5 z-[110] flex items-center gap-3">
              <div className="px-4 py-2 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 backdrop-blur-lg">
                <p className="text-[8px] font-black tracking-[0.3em] uppercase text-[#D4AF37]">
                  {lightboxMode === '3d' ? '3D Layout View' : lightboxMode === 'virtual' ? '360° Virtual Tour' : 'Balcony Drone View'}
                </p>
              </div>
              <span className="text-[9px] text-white/30 font-bold">{activeUnit.flatNo}</span>
            </div>

            {/* 3D VIEW */}
            {lightboxMode === '3d' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.4 } }}
                className="absolute inset-0 flex items-center justify-center p-20"
              >
                {(() => {
                  return (
                    <img
                      src={`/tower/type of layout/Type${activeTower.unitLetter}.png`}
                      alt="3D Layout"
                      className="max-w-full max-h-full object-contain"
                    />
                  );
                })()}
              </motion.div>
            )}

            {/* VIRTUAL TOUR */}
            {lightboxMode === 'virtual' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.4 } }} className="absolute inset-0">
                <Canvas camera={{ position: [0, 0, 0.1], fov: 75, near: 0.1, far: 1000 }}>
                  <Suspense fallback={null}>
                    <PanoSphere src={`/panorama/apartment/${currentRoom.file}`} />
                  </Suspense>
                  <OrbitControls enableDamping dampingFactor={0.05} rotateSpeed={-0.45} enableZoom={false} enablePan={false} makeDefault />
                </Canvas>
                {/* Room navigation dock */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-1.5 p-1.5 bg-[#0A1128]/85 backdrop-blur-2xl rounded-full border border-[#D4AF37]/20 shadow-2xl">
                  {VIRTUAL_ROOMS.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => setCurrentRoom(room)}
                      className={`px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                        currentRoom.id === room.id
                          ? 'bg-[#D4AF37] text-[#0A1128] shadow-[0_0_14px_rgba(212,175,55,0.55)]'
                          : 'text-white/45 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      {room.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* BALCONY DRONE */}
            {lightboxMode === 'drone' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.4 } }} className="absolute inset-0">
                <Canvas camera={{ position: [0, 0, 0.1], fov: 75, near: 0.1, far: 1000 }}>
                  <Suspense fallback={null}>
                    <PanoSphere src="/panorama/ground/FloatingDeck.png" />
                  </Suspense>
                  <OrbitControls enableDamping dampingFactor={0.05} rotateSpeed={-0.45} enableZoom={false} enablePan={false} makeDefault />
                </Canvas>
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[110]">
                  <div className="px-6 py-2.5 rounded-full bg-[#0A1128]/80 backdrop-blur-xl border border-[#D4AF37]/20">
                    <p className="text-[9px] font-black uppercase tracking-widest text-[#D4AF37]">
                      360° Balcony Drone View · Drag to Explore
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

