/**
 * MasterPlanModule.tsx — Multi-Level Interactive Master Plan Explorer
 *
 * Architecture:
 *   - Full-screen plan image background (instant swap between levels)
 *   - Simple circular map pins with hover tooltips
 *   - Right-hand amenity list panel (white & blue glassmorphism)
 *   - Bottom dock: Ground / Podium / Terrace tabs
 *   - TRUE full-screen edge-to-edge lightbox (portalled to body)
 *     - Video: autoPlay loop muted playsInline, object-cover, NO controls
 *     - Image: object-cover edge-to-edge
 *     - Panorama: R3F 360° sphere viewer
 *   - Dev coordinate calibration tool (console.log on map click)
 *
 * Theme: White & Blue glassmorphism (matches app shell LeftMenu style)
 * No transition videos. No landing page. Starts on Ground.
 *
 * NOTE: Only ground_amenities.png exists as a background image.
 *       Podium and terrace reuse the same aerial view — pins differentiate levels.
 *       If podium_amenities.png / terrace_amenities.png are added later,
 *       update the `bg` paths in LEVELS below.
 */
'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Play,
  Image as ImageIcon,
  Globe,
  Trees,
  Layers,
  CloudSun,
  MapPin,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import dynamic from 'next/dynamic';

// ─── Panorama Viewer (lazy-loaded, SSR-disabled since it uses R3F) ────────────
const PanoramaViewer = dynamic(
  () => import('./PanoramaViewer'),
  { ssr: false }
);

// ─── Types ────────────────────────────────────────────────────────────────────

type LevelId = 'ground' | 'podium' | 'terrace';
type MediaType = 'image' | 'video' | 'panorama';

interface Amenity {
  id: string;
  name: string;
  type: MediaType;
  src: string;
  x: number;
  y: number;
}

interface LevelConfig {
  id: LevelId;
  label: string;
  icon: LucideIcon;
  bg: string | null;
  transitionVideo: string | null;
  amenities: Amenity[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const LEVELS: LevelConfig[] = [
  {
    id: 'ground',
    label: 'Ground Amenities',
    icon: Trees,
    bg: '/master plan/ground_amenities.png',
    transitionVideo: null,
    amenities: [
      { id: 'pond',      name: 'Pond It\'s-Bat',  type: 'video',    src: '/master plan/ground/Pond.mp4',           x: 57, y: 80 },
      { id: 'pet',       name: 'Pet Corner',       type: 'panorama', src: '/master plan/ground/PetArea.png',        x: 35, y: 77 },
      { id: 'bbq',       name: 'BarBeQue',         type: 'panorama', src: '/master plan/ground/BarBeQue.png',       x: 43, y: 83 },
      { id: 'srcitizen', name: 'Sr. Citizen Area', type: 'panorama', src: '/master plan/ground/SrCitizenArea.png',  x: 48.5, y: 78 },
      { id: 'kids',      name: 'Kids Play Area',   type: 'panorama', src: '/master plan/ground/Kidsplay.png',       x: 51, y: 72 },
      { id: 'multi',     name: 'Multipurpose Court',type: 'panorama', src: '/master plan/ground/Multipurpose.png',   x: 51, y: 64 },
    ],
  },
  {
    id: 'podium',
    label: 'Podium Amenities',
    icon: Layers,
    bg: null,
    transitionVideo: '/master plan/ground_to_podium.mp4',
    amenities: [
      { id: 'gym',      name: 'Indoor Gym',       type: 'video',    src: '/master plan/podium/Indoor_Gym.mp4',     x: 48, y: 25 },
      { id: 'lawn',     name: 'Community Lawn',   type: 'panorama', src: '/master plan/podium/community_lawn.png', x: 53, y: 28 },
      { id: 'lounge',   name: 'Lounge',           type: 'panorama', src: '/master plan/podium/lounge.png',         x: 59, y: 28 },
      { id: 'games',    name: 'Indoor Games',     type: 'panorama', src: '/master plan/podium/indoor_games.png',   x: 47, y: 33 },
      { id: 'pool',     name: 'Swimming Pool',    type: 'panorama', src: '/master plan/podium/swimming_pool.png',  x: 53, y: 36 },
      { id: 'tv',       name: 'TV Room',          type: 'video',    src: '/master plan/podium/TV_Room.mp4',        x: 58, y: 33 },
      { id: 'hall',     name: 'Community Hall',   type: 'panorama', src: '/master plan/podium/comunity_hall.png',  x: 62, y: 31 },
      { id: 'cultural', name: 'Cultural Room',    type: 'panorama', src: '/master plan/podium/cultural_room.png',  x: 47, y: 39 },
      { id: 'library',  name: 'Library Comic Corner',type: 'panorama', src: '/master plan/podium/library.png',     x: 58, y: 39 },
    ],
  },
  {
    id: 'terrace',
    label: 'Terrace Amenities',
    icon: CloudSun,
    bg: null,
    transitionVideo: '/master plan/podium_to_terrace.mp4',
    amenities: [
      { id: 'surya_1',   name: 'Surya Pranaam',    type: 'image',    src: '/master plan/terrace/surya pranaam.png',  x: 35, y: 52 },
      { id: 'pathway',   name: 'Pathway',          type: 'image',    src: '/master plan/terrace/Elderpark.png',      x: 38, y: 47 },
      { id: 'elder_1',   name: 'Elder Park',       type: 'panorama', src: '/master plan/terrace/Elderpark.png',      x: 35, y: 43 },
      { id: 'outgym',    name: 'Outdoor Gym',      type: 'image',    src: '/master plan/terrace/outdoor gym.png',    x: 43.5, y: 34 },
      { id: 'arena_1',   name: 'Games Arena',      type: 'image',    src: '/master plan/terrace/games arena.png',    x: 39, y: 31 },
      
      { id: 'surya_2',   name: 'Surya Pranaam',    type: 'image',    src: '/master plan/terrace/surya pranaam.png',  x: 44, y: 24 },
      { id: 'elder_2',   name: 'Elder Park',       type: 'panorama', src: '/master plan/terrace/Elderpark.png',      x: 43, y: 15 },
      { id: 'arena_2',   name: 'Games Arena',      type: 'image',    src: '/master plan/terrace/games arena.png',    x: 45, y: 9 },

      { id: 'pond_view', name: 'Pond View',        type: 'image',    src: '/master plan/terrace/tot-lot area.png',   x: 43, y: 43 },
      { id: 'pool_view', name: 'Pool View',        type: 'image',    src: '/master plan/terrace/tot-lot area.png',   x: 50, y: 15 },
      { id: 'tot_1',     name: 'Tot-lot Area',     type: 'image',    src: '/master plan/terrace/tot-lot area.png',   x: 51, y: 9 },

      { id: 'surya_3',   name: 'Surya Pranaam',    type: 'image',    src: '/master plan/terrace/surya pranaam.png',  x: 59.5, y: 28 },
      { id: 'skyplex',   name: 'Skyplex',          type: 'image',    src: '/master plan/terrace/skyplex.png',        x: 58, y: 20 },
      { id: 'tot_2',     name: 'Tot-lot Area',     type: 'image',    src: '/master plan/terrace/tot-lot area.png',   x: 59.5, y: 11 },
      { id: 'arena_3',   name: 'Games Arena',      type: 'image',    src: '/master plan/terrace/games arena.png',    x: 65, y: 17 },
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function MasterPlanModule() {
  const [viewLevel, setViewLevel] = useState<LevelId>('ground');
  const [isVideoTransitioning, setIsVideoTransitioning] = useState(false);
  const [activeAmenity, setActiveAmenity] = useState<Amenity | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  const currentLevel = LEVELS.find((l) => l.id === viewLevel) ?? LEVELS[0];

  // Handle level switching logic
  const handleLevelSwitch = (levelId: LevelId) => {
    if (levelId === viewLevel) return;
    
    setViewLevel(levelId);
    
    // If target level has a transition video, hide pins and start transition state
    const targetLevel = LEVELS.find((l) => l.id === levelId);
    if (targetLevel?.transitionVideo) {
      setIsVideoTransitioning(true);
    } else {
      setIsVideoTransitioning(false);
    }
  };

  // Autoplay video in lightbox
  useEffect(() => {
    if (activeAmenity?.type === 'video' && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [activeAmenity]);

  // ── Dev: Coordinate Calibration Tool ────────────────────────────────────────
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    console.log(`📍 Exact Coordinates -> x: ${x.toFixed(2)}, y: ${y.toFixed(2)}`);
  };

  // ── Media type helpers ──────────────────────────────────────────────────────
  const getMediaIcon = (type: MediaType) => {
    switch (type) {
      case 'video':    return <Play size={10} />;
      case 'panorama': return <Globe size={10} />;
      default:         return <ImageIcon size={10} />;
    }
  };

  const getMediaLabel = (type: MediaType) => {
    switch (type) {
      case 'video':    return 'Video';
      case 'panorama': return '360°';
      default:         return 'Image';
    }
  };

  return (
    <>
      {/* ══════════════════════════════════════════════════════════════════════
          LAYER 0: Full-Screen Plan Background
          Shows static image for ground, or plays transition video for podium/terrace
          and pauses on the last frame to act as the background.
          ══════════════════════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 z-0 bg-[#0F172A] pl-0 pb-[84px] md:pb-0 md:pl-[96px] overflow-x-auto md:overflow-hidden scrollbar-none"
        onClick={handleMapClick}
      >
        <div className="relative w-full h-full min-w-[1200px] md:min-w-0">
          <AnimatePresence mode="wait">
            {currentLevel.transitionVideo ? (
              <motion.video
                key={currentLevel.id}
                src={currentLevel.transitionVideo}
                autoPlay
                muted
                playsInline
                onEnded={() => setIsVideoTransitioning(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 w-full h-full object-cover z-0"
              />
            ) : (
              <motion.img
                key={currentLevel.id}
                src={currentLevel.bg!}
                alt={`${viewLevel} map`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 w-full h-full object-cover z-0"
                draggable={false}
              />
            )}
          </AnimatePresence>

          {/* ── Map Pins (Only show when transition is done) ────────────────── */}
          <AnimatePresence mode="wait">
            {!isVideoTransitioning && (
              <motion.div
                key={viewLevel + '-pins'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute inset-0 z-10"
              >
              {currentLevel.amenities.map((amenity, idx) => (
                <div
                  key={amenity.id}
                  className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center cursor-pointer group z-10"
                  style={{ left: `${amenity.x}%`, top: `${amenity.y}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveAmenity(amenity);
                  }}
                >
                {/* Permanent Name Tag (Blue Pill) */}
                <motion.div
                  initial={{ scale: 0, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ delay: idx * 0.04, type: 'spring', stiffness: 400, damping: 25 }}
                  className="bg-[#1e3a8a] border border-blue-400/30 text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-xl whitespace-nowrap group-hover:bg-blue-600 transition-colors flex items-center gap-1.5"
                >
                  {getMediaIcon(amenity.type)}
                  {amenity.name}
                </motion.div>
                
                {/* Connector Line */}
                <motion.div 
                   initial={{ height: 0 }}
                   animate={{ height: 12 }}
                   transition={{ delay: idx * 0.04 + 0.1 }}
                   className="w-0.5 bg-[#1e3a8a]/80" 
                />
                
                {/* Point / Dot */}
                <motion.div 
                   initial={{ scale: 0 }}
                   animate={{ scale: 1 }}
                   transition={{ delay: idx * 0.04 + 0.2 }}
                   className="w-2.5 h-2.5 rounded-full bg-[#FCD34D] border-2 border-white shadow-md group-hover:scale-150 transition-transform" 
                />
              </div>
            ))}
          </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          LAYER 1: Top-Left Level Title Badge (Hidden during transition)
          ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {!isVideoTransitioning && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed top-6 left-[120px] z-20 pointer-events-none select-none"
          >
            <div
              className="bg-white/95 backdrop-blur-3xl border border-white/90 rounded-2xl
                px-5 py-3 shadow-[0_15px_40px_rgba(15,23,42,0.18)]"
            >
              <p className="text-[9px] font-black tracking-[0.2em] uppercase text-[#2563EB]">
                Master Plan
              </p>
              <h2 className="text-sm font-black tracking-tight text-slate-900 mt-0.5">
                {currentLevel.label}
              </h2>
              <p className="text-[9px] font-bold text-slate-400 mt-1">
                {currentLevel.amenities.length} amenities — tap pins to explore
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════════════════
          LAYER 2: Right-Hand Amenity List Panel (Hidden during transition)
          ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence mode="wait">
        {!isVideoTransitioning && (
          <motion.div
            key={viewLevel + '-list'}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 w-56 z-20"
          >
            {currentLevel.amenities.map((amenity) => (
              <button
                key={amenity.id}
                onClick={() => setActiveAmenity(amenity)}
                className="w-full text-left bg-white/95 backdrop-blur-3xl border border-white/90
                  text-slate-800 px-4 py-2.5 rounded-xl cursor-pointer
                  shadow-[0_4px_15px_rgba(15,23,42,0.1)]
                  hover:border-[#2563EB]/50 hover:shadow-[0_6px_20px_rgba(37,99,235,0.15)]
                  transition-all duration-200 flex items-center gap-3 group"
              >
                <span
                  className="w-6 h-6 rounded-lg bg-[#EEF2FF] border border-blue-200/80
                    flex items-center justify-center text-[#2563EB] flex-shrink-0
                    group-hover:bg-[#2563EB] group-hover:text-white transition-colors"
                >
                  {getMediaIcon(amenity.type)}
                </span>
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-slate-900 block truncate">
                    {amenity.name}
                  </span>
                  <span className="text-[8px] font-semibold text-slate-400 uppercase tracking-wider">
                    {getMediaLabel(amenity.type)}
                  </span>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════════════════
          LAYER 2: Bottom-Center Level Switcher Dock
          ══════════════════════════════════════════════════════════════════════ */}
      <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-20 select-none">
        <div
          className="bg-white/95 backdrop-blur-3xl border border-white/90 rounded-full
            p-1.5 shadow-[0_20px_60px_rgba(15,23,42,0.2)]
            flex items-center gap-1.5"
        >
          {LEVELS.map((level) => {
            const Icon = level.icon;
            const isActive = viewLevel === level.id;
            return (
              <button
                key={level.id}
                onClick={() => handleLevelSwitch(level.id)}
                className={`
                  relative flex items-center gap-2 px-6 py-2.5 rounded-full
                  transition-all duration-300 cursor-pointer
                  text-xs font-bold uppercase tracking-wider
                  ${isActive
                    ? 'bg-[#EEF2FF] border border-blue-200/90 text-[#2563EB] shadow-md shadow-blue-500/15 scale-105 font-black'
                    : 'bg-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100/80'
                  }
                `}
              >
                <Icon size={15} strokeWidth={isActive ? 2.5 : 1.75} />
                <span>{level.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          LAYER 3: TRUE FULL-SCREEN EDGE-TO-EDGE LIGHTBOX
          Portalled to document.body to escape z-10 stacking context.
          No padding, no margins, media fills all 4 edges.
          ══════════════════════════════════════════════════════════════════════ */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activeAmenity && (
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[100] bg-black overflow-hidden m-0 p-0"
            >
              {/* Close button — z-[110] above media */}
              <button
                onClick={() => setActiveAmenity(null)}
                className="absolute top-8 right-8 text-white text-5xl font-light
                  cursor-pointer z-[110] hover:text-[#2563EB] transition-colors
                  w-14 h-14 flex items-center justify-center"
              >
                <X size={36} strokeWidth={1.5} />
              </button>

              {/* Amenity name label — z-[110] above media */}
              <div className="absolute top-8 left-8 z-[110] pointer-events-none">
                <p className="text-[10px] font-black tracking-[0.2em] uppercase text-white/40">
                  {currentLevel.label} — {getMediaLabel(activeAmenity.type)}
                </p>
                <h3 className="text-lg font-black text-white tracking-tight mt-1">
                  {activeAmenity.name}
                </h3>
              </div>

              {/* ── Media Renderer — edge-to-edge, NO native controls ──── */}

              {activeAmenity.type === 'video' && (
                <video
                  ref={videoRef}
                  key={activeAmenity.src}
                  src={activeAmenity.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="object-cover w-full h-full absolute inset-0 z-0"
                />
              )}

              {activeAmenity.type === 'image' && (
                <motion.img
                  key={activeAmenity.src}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={activeAmenity.src}
                  alt={activeAmenity.name}
                  className="object-cover w-full h-full absolute inset-0 z-0"
                  draggable={false}
                />
              )}

              {activeAmenity.type === 'panorama' && (
                <div className="w-screen h-screen absolute inset-0 z-0">
                  <PanoramaViewer src={activeAmenity.src} />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
