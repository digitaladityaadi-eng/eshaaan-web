/**
 * Walkthrough360.tsx — Immersive 360° VR Virtual Tour
 *
 * Upgraded to fix:
 * 1. Exact case-sensitive filenames verified on disk:
 *    - Apartment: `Kitchan.png`, `Living_Room.png`, `Bedroom_1.png`...
 *    - Ground: `Entrygate.png`, `FloatingDeck.png`, `Kidsplay.png`...
 *    - Podium: `swimming_pool.png`, `lounge.png`, `library.png`...
 *    - Terrace: `Elderpark.png`
 * 2. Spacious, crystal-clear HUD placement (`left-[130px] top-8`) strictly clear of LeftMenu.
 * 3. Beautifully separated, breathable 2-tier bottom command dock:
 *    - Zone Switcher Tabs at `bottom-20`
 *    - Room Pill Switcher at `bottom-6`
 */
'use client';

import { Suspense, useState } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useUnitStore } from '@/src/store/unitStore';
import { Layers, Sparkles, Home, Trees, Waves, Building2 } from 'lucide-react';

export type ZoneType = 'apartment' | 'ground' | 'podium' | 'terrace';

export interface Hotspot {
  targetId: string;
  label: string;
  position: [number, number, number];
}

export interface RoomLocation {
  id: string;
  label: string;
  icon: string;
  zone: ZoneType;
  file: string;
  hotspots: Hotspot[];
}

const ZONES_CONFIG: { id: ZoneType; label: string; icon: string; subtitle: string }[] = [
  { id: 'apartment', label: 'Apartment Interior', icon: '🏠', subtitle: '4BHK Luxury Residences' },
  { id: 'ground', label: 'Ground Level', icon: '🌳', subtitle: 'Entry, Gardens & Sports' },
  { id: 'podium', label: 'Podium Club', icon: '🏊', subtitle: 'Pool, Lounge & Hall' },
  { id: 'terrace', label: 'Rooftop Terrace', icon: '🌆', subtitle: 'Sky Garden & Park' },
];

const ROOMS: RoomLocation[] = [
  // ── 1. APARTMENT INTERIOR (`apartment`) ──
  {
    id: 'living_room',
    label: 'Living Room',
    icon: '🛋️',
    zone: 'apartment',
    file: 'Living_Room.png',
    hotspots: [
      { targetId: 'bedroom_1', label: 'Master Suite', position: [15, -8, -25] },
      { targetId: 'kitchen', label: 'Kitchen & Dining', position: [-20, -8, -20] },
      { targetId: 'floating_deck', label: 'Go to Floating Deck', position: [0, -8, 28] },
    ],
  },
  {
    id: 'bedroom_1',
    label: 'Master Suite',
    icon: '🛏️',
    zone: 'apartment',
    file: 'Bedroom_1.png',
    hotspots: [
      { targetId: 'living_room', label: 'Living Room', position: [-18, -8, 20] },
      { targetId: 'bedroom_2', label: 'Bedroom 2', position: [20, -8, 15] },
    ],
  },
  {
    id: 'bedroom_2',
    label: 'Bedroom 2',
    icon: '🛏️',
    zone: 'apartment',
    file: 'Bedroom_2.png',
    hotspots: [
      { targetId: 'living_room', label: 'Living Room', position: [0, -8, -25] },
      { targetId: 'bedroom_3', label: 'Bedroom 3', position: [22, -8, -10] },
    ],
  },
  {
    id: 'bedroom_3',
    label: 'Bedroom 3',
    icon: '🛏️',
    zone: 'apartment',
    file: 'Bedroom_3.png',
    hotspots: [
      { targetId: 'living_room', label: 'Living Room', position: [-15, -8, -20] },
      { targetId: 'bedroom_1', label: 'Master Suite', position: [18, -8, 18] },
    ],
  },
  {
    id: 'kitchen',
    label: 'Kitchen & Dining Area',
    icon: '🍳',
    zone: 'apartment',
    file: 'Kitchan.png',
    hotspots: [
      { targetId: 'living_room', label: 'Living Room', position: [22, -8, 15] },
    ],
  },

  // ── 2. GROUND LEVEL (`ground`) ──
  {
    id: 'entrygate',
    label: 'Main Entry Gate & Plaza',
    icon: '⛩️',
    zone: 'ground',
    file: 'Entrygate.png',
    hotspots: [
      { targetId: 'floating_deck', label: 'Floating Deck', position: [20, -8, -20] },
      { targetId: 'play_area', label: 'Children Play Area', position: [-22, -8, 15] },
    ],
  },
  {
    id: 'floating_deck',
    label: 'Riverside Floating Deck',
    icon: '🪵',
    zone: 'ground',
    file: 'FloatingDeck.png',
    hotspots: [
      { targetId: 'entrygate', label: 'Main Entry Gate', position: [-20, -8, 20] },
      { targetId: 'multicourt', label: 'Multi-Purpose Sports Court', position: [25, -8, -10] },
      { targetId: 'living_room', label: 'Enter Apartment', position: [0, -8, -28] },
    ],
  },
  {
    id: 'play_area',
    label: 'Children’s Adventure Play Area',
    icon: '🎠',
    zone: 'ground',
    file: 'Kidsplay.png',
    hotspots: [
      { targetId: 'entrygate', label: 'Main Entry Gate', position: [20, -8, -15] },
      { targetId: 'community_lawn', label: 'Community Lawn', position: [-18, -8, 22] },
    ],
  },
  {
    id: 'multicourt',
    label: 'Multi-Purpose Sports Court',
    icon: '🏀',
    zone: 'ground',
    file: 'Multipurpose.png',
    hotspots: [
      { targetId: 'floating_deck', label: 'Floating Deck', position: [-22, -8, 15] },
      { targetId: 'barbeque', label: 'BarBeQue Arena', position: [18, -8, -20] },
    ],
  },
  {
    id: 'barbeque',
    label: 'BarBeQue & Picnic Arena',
    icon: '🍖',
    zone: 'ground',
    file: 'BarBeQue.png',
    hotspots: [
      { targetId: 'multicourt', label: 'Multi-Purpose Court', position: [-18, -8, 20] },
      { targetId: 'petpark', label: 'Pet Area', position: [20, -8, -15] },
    ],
  },
  {
    id: 'petpark',
    label: 'Dedicated Pet Park & Lawn',
    icon: '🐕',
    zone: 'ground',
    file: 'PetArea.png',
    hotspots: [
      { targetId: 'barbeque', label: 'BarBeQue Arena', position: [-18, -8, 22] },
      { targetId: 'srcitizen', label: 'Sr. Citizen Area', position: [25, -8, 10] },
    ],
  },
  {
    id: 'srcitizen',
    label: 'Senior Citizen Garden & Walkway',
    icon: '🌿',
    zone: 'ground',
    file: 'SrCitizenArea.png',
    hotspots: [
      { targetId: 'petpark', label: 'Pet Area', position: [-20, -8, -15] },
      { targetId: 'entrygate', label: 'Main Entry Gate', position: [18, -8, 20] },
    ],
  },

  // ── 3. PODIUM AMENITIES (`podium`) ──
  {
    id: 'swimming_pool',
    label: 'Infinity Swimming Pool & Deck',
    icon: '🏊',
    zone: 'podium',
    file: 'swimming_pool.png',
    hotspots: [
      { targetId: 'club_lounge', label: 'Club Lounge', position: [20, -8, -20] },
      { targetId: 'reading_library', label: 'Reading Library', position: [-22, -8, -15] },
      { targetId: 'elderpark', label: 'Rooftop Sky Garden', position: [0, -8, 28] },
    ],
  },
  {
    id: 'club_lounge',
    label: 'Resident Club Lounge',
    icon: '🛋️',
    zone: 'podium',
    file: 'lounge.png',
    hotspots: [
      { targetId: 'swimming_pool', label: 'Swimming Pool Deck', position: [-20, -8, 18] },
      { targetId: 'indoor_games', label: 'Indoor Games Arena', position: [22, -8, -12] },
    ],
  },
  {
    id: 'reading_library',
    label: 'Reading Library & Co-Working Lounge',
    icon: '📚',
    zone: 'podium',
    file: 'library.png',
    hotspots: [
      { targetId: 'swimming_pool', label: 'Swimming Pool', position: [22, -8, 15] },
      { targetId: 'cultural_studio', label: 'Cultural Studio', position: [-18, -8, -22] },
    ],
  },
  {
    id: 'indoor_games',
    label: 'Indoor Games Arena & Snooker',
    icon: '🎯',
    zone: 'podium',
    file: 'indoor_games.png',
    hotspots: [
      { targetId: 'club_lounge', label: 'Club Lounge', position: [-22, -8, 15] },
      { targetId: 'community_hall', label: 'Banquet Hall', position: [20, -8, -18] },
    ],
  },
  {
    id: 'cultural_studio',
    label: 'Cultural Studio',
    icon: '🎨',
    zone: 'podium',
    file: 'cultural_studio.png',
    hotspots: [
      { targetId: 'indoor_games', label: 'Indoor Games Area', position: [-22, -8, 12] },
      { targetId: 'community_hall', label: 'Community Banquet', position: [20, -8, -18] },
    ],
  },
  {
    id: 'community_hall',
    label: 'Community Banquet Hall',
    icon: '🎉',
    zone: 'podium',
    file: 'comunity_hall.png',
    hotspots: [
      { targetId: 'cultural_studio', label: 'Cultural Studio', position: [-20, -8, 18] },
      { targetId: 'community_lawn', label: 'Podium Lawn', position: [22, -8, 15] },
    ],
  },
  {
    id: 'community_lawn',
    label: 'Podium Community Lawn',
    icon: '🌿',
    zone: 'podium',
    file: 'community_lawn.png',
    hotspots: [
      { targetId: 'community_hall', label: 'Banquet Hall', position: [-22, -8, -15] },
      { targetId: 'swimming_pool', label: 'Swimming Pool', position: [18, -8, 22] },
    ],
  },

  // ── 4. ROOFTOP TERRACE (`terrace`) ──
  {
    id: 'elderpark',
    label: 'Rooftop Sky Garden & Elder Park',
    icon: '🌆',
    zone: 'terrace',
    file: 'Elderpark.png',
    hotspots: [
      { targetId: 'swimming_pool', label: 'Go down to Podium Pool', position: [-15, -8, -25] },
      { targetId: 'living_room', label: 'Enter Apartment', position: [20, -8, -20] },
    ],
  },
];

/** Inner R3F sphere that loads a panorama texture */
function PanoramaSphere({ src }: { src: string }) {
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

/** Interactive 3D Floor Hotspot Chevron Marker */
function FloorHotspot({
  label,
  position,
  onSelect,
}: {
  label: string;
  position: [number, number, number];
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
      >
        <ringGeometry args={[2.0, 2.8, 36]} />
        <meshBasicMaterial
          color={hovered ? '#2563EB' : '#EEF2FF'}
          side={THREE.DoubleSide}
          transparent
          opacity={hovered ? 0.95 : 0.75}
        />
      </mesh>

      <mesh
        position={[0, 0.15, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
      >
        <circleGeometry args={[1.6, 36]} />
        <meshBasicMaterial
          color={hovered ? '#2563EB' : '#0F172A'}
          transparent
          opacity={hovered ? 0.85 : 0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Html position={[0, 2.2, 0]} center distanceFactor={28} zIndexRange={[100, 0]}>
        <div
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`
            px-4 py-2 rounded-full font-black text-xs uppercase tracking-wider
            transition-all duration-300 cursor-pointer select-none shadow-xl
            border border-white flex items-center gap-2 whitespace-nowrap
            ${hovered
              ? 'bg-[#2563EB] text-white scale-110 shadow-blue-500/40 border-blue-400'
              : 'bg-white/95 backdrop-blur-3xl text-slate-900 border-white'
            }
          `}
        >
          <span className="text-sm font-extrabold">&gt;&gt;</span>
          <span>{label}</span>
        </div>
      </Html>
    </group>
  );
}

function CanvasLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3 bg-white/95 backdrop-blur-3xl text-slate-900 border border-white px-7 py-5 rounded-3xl shadow-[0_25px_65px_rgba(15,23,42,0.25)] select-none">
        <div className="w-8 h-8 rounded-full border-3 border-[#2563EB] border-t-transparent animate-spin" />
        <div className="text-center">
          <p className="text-[9px] font-black tracking-[0.25em] text-[#2563EB] uppercase">
            360° VR Tour
          </p>
          <p className="text-xs font-black text-slate-800 uppercase mt-0.5 tracking-tight">
            High-Resolution Virtual Tour
          </p>
        </div>
      </div>
    </Html>
  );
}

export default function Walkthrough360() {
  const { selectedRoomId, setSelectedRoomId, setActiveModule } = useUnitStore();
  const [vrMode, setVrMode] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [showInfo, setShowInfo] = useState(false);

  const currentRoom = ROOMS.find((r) => r.id === selectedRoomId) ?? ROOMS[0];
  const activeZone: ZoneType = currentRoom.zone;
  const zoneRooms = ROOMS.filter((r) => r.zone === activeZone);

  const panoramaSrc = `/panorama/${currentRoom.zone}/${currentRoom.file}`;

  const handleZoneSwitch = (zoneId: ZoneType) => {
    const firstRoomInZone = ROOMS.find((r) => r.zone === zoneId);
    if (firstRoomInZone) {
      setSelectedRoomId(firstRoomInZone.id);
    }
  };

  return (
    <div id="walkthrough-360" className="relative w-full h-full overflow-hidden select-none font-sans">
      {/* ── R3F Canvas ── */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 0.1], fov: 65, near: 0.1, far: 1000 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={<CanvasLoader />}>
            <PanoramaSphere src={panoramaSrc} />
            {currentRoom.hotspots.map((h) => (
              <FloorHotspot
                key={h.targetId}
                label={h.label}
                position={h.position}
                onSelect={() => setSelectedRoomId(h.targetId)}
              />
            ))}
          </Suspense>
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            rotateSpeed={-0.45}
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI - Math.PI / 6}
            makeDefault
          />
        </Canvas>
      </div>

      {/* ── Top-Left HUD Bar (`left-[130px] top-8` for spacious, uncluttered layout) ── */}
      <div className="absolute top-8 left-[130px] z-30 flex items-center gap-3.5">
        <button
          onClick={() => setActiveModule('towers')}
          className="px-5 py-3 rounded-2xl bg-white/95 backdrop-blur-3xl border border-white shadow-xl text-slate-800 font-black text-xs tracking-wider uppercase hover:bg-[#EEF2FF] hover:text-[#2563EB] transition-all flex items-center gap-2 cursor-pointer"
        >
          <span>&larr;</span>
          <span>Back to Towers</span>
        </button>
        <button
          onClick={() => setActiveModule('home')}
          className="w-11 h-11 rounded-2xl bg-white/95 backdrop-blur-3xl border border-white shadow-xl text-slate-800 flex items-center justify-center hover:bg-[#EEF2FF] hover:text-[#2563EB] transition-all cursor-pointer text-base"
          title="Home"
        >
          🏠
        </button>
        <div className="flex items-center gap-3.5 px-6 py-3 rounded-2xl bg-white/95 backdrop-blur-3xl border border-white shadow-xl">
          <span className="text-xl leading-none">{currentRoom.icon}</span>
          <div>
            <span className="text-[9px] font-black tracking-[0.2em] text-[#2563EB] uppercase block leading-none">
              360° VR TOUR • {ZONES_CONFIG.find(z => z.id === activeZone)?.label.toUpperCase()}
            </span>
            <h2 className="text-xs font-black text-slate-900 uppercase tracking-tight mt-0.5">
              {currentRoom.label}
            </h2>
          </div>
        </div>
      </div>

      {/* ── Top-Right HUD: Quick Actions (`right-8 top-8`) ── */}
      <div className="absolute top-8 right-8 z-30 flex items-center gap-2.5">
        <button
          onClick={() => setVrMode(!vrMode)}
          className={`px-5 py-3 rounded-2xl text-xs font-black transition-all border shadow-xl cursor-pointer flex items-center gap-2 uppercase tracking-wider
            ${vrMode ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white/95 backdrop-blur-3xl border-white text-slate-800 hover:bg-[#EEF2FF] hover:text-[#2563EB]'}`}
          title="VR Mode"
        >
          <span>👓</span>
          <span className="hidden sm:inline">VR Mode</span>
        </button>

        <button
          onClick={() => setShowInfo(!showInfo)}
          className={`w-11 h-11 rounded-2xl transition-all border shadow-xl cursor-pointer flex items-center justify-center text-sm font-bold
            ${showInfo ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white/95 backdrop-blur-3xl border-white text-slate-800 hover:bg-[#EEF2FF] hover:text-[#2563EB]'}`}
          title="Room Information"
        >
          ℹ️
        </button>

        <button
          onClick={() => setSoundOn(!soundOn)}
          className="w-11 h-11 rounded-2xl bg-white/95 backdrop-blur-3xl border border-white shadow-xl text-slate-800 flex items-center justify-center hover:bg-[#EEF2FF] hover:text-[#2563EB] transition-all cursor-pointer text-sm"
          title={soundOn ? 'Mute Sound' : 'Enable Sound'}
        >
          {soundOn ? '🔊' : '🔇'}
        </button>

        <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white border border-white/20 shadow-xl flex items-center justify-center text-xs font-black font-mono" title="North Compass">
          N
        </div>
      </div>

      {/* ── Room Info Popup Card ── */}
      {showInfo && (
        <div className="animate-fade-in absolute top-24 right-8 z-40 w-80 bg-white/95 backdrop-blur-3xl border border-white shadow-2xl rounded-3xl p-6 text-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-black tracking-[0.2em] uppercase text-[#2563EB]">
              360° Zone Details
            </span>
            <button onClick={() => setShowInfo(false)} className="text-xs font-black text-slate-400 hover:text-slate-800 bg-transparent border-none cursor-pointer">✕</button>
          </div>
          <h4 className="font-black text-base text-slate-900 tracking-tight flex items-center gap-2">
            <span>{currentRoom.icon}</span>
            <span>{currentRoom.label}</span>
          </h4>
          <p className="text-xs text-slate-600 mt-2.5 leading-relaxed font-medium">
            Explore {currentRoom.label} inside the {ZONES_CONFIG.find(z => z.id === activeZone)?.label} zone. Click on any chevron hotspot on the ground or select from the bottom zone switchers to navigate freely across all 4 sections.
          </p>
        </div>
      )}

      {/* ── Tier 1: 4 Zone Switcher Tabs (`bottom-20 left-1/2` — breathable separation) ── */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 p-1.5 bg-white/95 backdrop-blur-3xl rounded-full shadow-2xl border border-white max-w-[95vw] overflow-x-auto scrollbar-none">
        {ZONES_CONFIG.map((zone) => {
          const isSelected = activeZone === zone.id;
          const count = ROOMS.filter(r => r.zone === zone.id).length;
          return (
            <button
              key={zone.id}
              onClick={() => handleZoneSwitch(zone.id)}
              className={`px-6 py-2.5 rounded-full transition-all duration-300 cursor-pointer flex items-center gap-2.5 whitespace-nowrap border ${
                isSelected
                  ? 'bg-[#2563EB] text-white border-blue-600 font-black shadow-md shadow-blue-500/30 scale-105'
                  : 'bg-transparent text-slate-600 border-transparent hover:bg-slate-100 hover:text-slate-900 font-bold'
              }`}
            >
              <span className="text-base leading-none">{zone.icon}</span>
              <div className="flex flex-col text-left">
                <span className="text-xs uppercase tracking-wider font-black leading-none">{zone.label}</span>
                <span className={`text-[8px] tracking-tight mt-0.5 ${isSelected ? 'text-blue-100 font-extrabold' : 'text-slate-400 font-bold'}`}>
                  {count} {count === 1 ? 'View' : 'Views'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Tier 2: Active Room Switcher Track (`bottom-6 left-1/2` — cleanly separated below Tier 1) ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 p-1.5 bg-white/90 backdrop-blur-3xl rounded-full shadow-xl border border-white/80 max-w-[92vw] overflow-x-auto scrollbar-none">
        <span className="text-[9px] font-black tracking-widest text-[#2563EB] pl-4 pr-2 uppercase whitespace-nowrap hidden md:inline">
          {ZONES_CONFIG.find(z => z.id === activeZone)?.label.split(' ')[0]} Rooms:
        </span>
        {zoneRooms.map((room) => {
          const isActive = selectedRoomId === room.id;
          return (
            <button
              key={room.id}
              onClick={() => setSelectedRoomId(room.id)}
              className={`px-4 py-2 rounded-full text-xs font-black tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap flex items-center gap-1.5 uppercase border ${
                isActive
                  ? 'bg-[#EEF2FF] text-[#2563EB] border-blue-300 shadow-sm scale-[1.03]'
                  : 'bg-transparent text-slate-600 border-transparent hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span>{room.icon}</span>
              <span>{room.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
