/**
 * TowerExplorer.tsx — 3D Interactive Building Showcase & Full-Screen Borderless Flat Blueprint
 *
 * Reverted & Upgraded to:
 * 1. Keep the pristine, photorealistic background building view (`Layer 0` / `/render/tower-explore.png`)
 *    with interactive floating tower pins (`T1 — FL 4`, `T2 — FL 4`, `T3 — FL 2`) on Layer 2.
 * 2. When a flat (`selectedFlatId`) is clicked, animate in the full-screen White & Light Blue
 *    Showcase (`Layer 3`) with strictly aligned top header bar and bottom specs bar starting at `left-[120px]`
 *    so they never overlap or collide with `LeftMenu`.
 */
'use client';

import { useState } from 'react';
import { useUnitStore } from '@/src/store/unitStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Layers, Sparkles } from 'lucide-react';

type TowerId = 'T1' | 'T2' | 'T3';

interface TowerConfig {
  id: TowerId;
  label: string;
  floors: number[];
  position: { top: string; left: string };
  badge: string;
}

const TOWERS: TowerConfig[] = [
  { id: 'T1', label: 'Tower A — North Wing', floors: [8, 7, 6, 5, 4, 3, 2], position: { top: '38%', left: '46%' }, badge: '4BHK Premium' },
  { id: 'T2', label: 'Tower B — Central Wing', floors: [7, 6, 5, 4, 3, 2], position: { top: '26%', left: '56%' }, badge: '3BHK Grand' },
  { id: 'T3', label: 'Tower C — South Wing', floors: [4, 3, 2, 1], position: { top: '42%', left: '66%' }, badge: '4BHK Ultra' },
];

export default function TowerExplorer() {
  const {
    selectedTower,
    setSelectedTower,
    selectedFloor,
    setSelectedFloor,
    selectedFlatId,
    setSelectedFlatId,
    selectedBhk,
    selectedUnitSqft,
    openLeadForm,
  } = useUnitStore();

  const [activeSubTab, setActiveSubTab] = useState<'layout' | 'tower_map' | 'video'>('layout');

  const config = TOWERS.find((t) => t.id === selectedTower) ?? TOWERS[0];
  const activeFloor = selectedFloor ?? (selectedTower === 'T3' ? 2 : 4);

  const getLayoutImage = () => {
    const floor = activeFloor || 4;
    const towerFolder = selectedTower.toLowerCase();
    const id = selectedFlatId || (selectedTower === 'T1' ? 'A1' : selectedTower === 'T2' ? 'B1' : 'C1');
    return `/building/${towerFolder}/${selectedTower}_${floor}F_${id}.png`;
  };

  const getOverviewImage = () => {
    const floor = activeFloor || 4;
    if (selectedTower === 'T1') {
      if (floor === 2) return '/building/t1/T1_2_floor.png';
      if (floor === 3) return '/building/t1/T1_3_floor.png';
      if (floor === 5) return '/building/t1/T1_5_floor.png';
      if (floor === 6) return '/building/t1/T1_f6_f9.png';
      if (floor === 7) return '/building/t1/T1_f7_f10.png';
      if (floor === 8) return '/building/t1/T1_f8_f11.png';
      return '/building/t1/T1_4_floor.png';
    }
    if (selectedTower === 'T2') {
      if (floor === 2) return '/building/t2/T2_2_floor.png';
      if (floor === 3) return '/building/t2/T2_3_floor.png';
      if (floor === 5 || floor === 8) return '/building/t2/T2_5f_8f_11f.png';
      if (floor === 6) return '/building/t2/T2_f6_f9.png';
      if (floor === 7) return '/building/t2/T2_f7_f10.png';
      return '/building/t2/T2_4_floor.png';
    }
    // T3
    if (floor === 1) return '/building/t3/T3_1_floor.png';
    if (floor === 2) return '/building/t3/T3_2_floor.png';
    if (floor === 3) return '/building/t3/T3_3_floor.png';
    return '/building/t3/T3_4_floor.png';
  };

  return (
    <div className="relative w-full h-full pointer-events-none select-none font-sans overflow-hidden">
      {/* ── Layer 1: Floating Vertical Level Schematic (`selectedFloor` selector on the right) ── */}
      {!selectedFlatId && (
        <div className="absolute right-8 top-24 z-40 pointer-events-auto flex flex-col gap-3">
          <div className="p-4 rounded-3xl bg-white/95 backdrop-blur-3xl border border-white shadow-[0_20px_50px_rgba(15,23,42,0.18)] flex flex-col items-center gap-2 text-slate-800">
            <span className="text-[9px] font-black tracking-[0.2em] text-[#2563EB] uppercase">
              {selectedTower} LEVEL SCHEMATIC
            </span>
            <div className="flex flex-col gap-1.5 mt-1">
              {config.floors.map((floor) => {
                const isSelected = activeFloor === floor;
                return (
                  <button
                    key={floor}
                    onClick={() => setSelectedFloor(floor)}
                    className={`w-14 py-2 rounded-2xl font-extrabold text-xs transition-all cursor-pointer flex flex-col items-center justify-center border ${
                      isSelected
                        ? 'bg-[#2563EB] text-white border-blue-600 shadow-md shadow-blue-500/25 scale-110 z-10 font-black'
                        : 'bg-slate-100/90 text-slate-600 border-slate-200/80 hover:border-blue-300 hover:text-slate-900'
                    }`}
                  >
                    <span className="text-[8px] opacity-70 uppercase leading-none">FL</span>
                    <span>{floor}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-[8px] text-slate-400 font-bold mt-1 uppercase">
              Click Level to Highlight
            </span>
          </div>
        </div>
      )}

      {/* ── Layer 2: Interactive Tower Hotspots right on the Building Canvas ── */}
      {!selectedFlatId && (
        <div className="absolute inset-0 pointer-events-none">
          {TOWERS.map((t) => {
            const isSelected = selectedTower === t.id;
            return (
              <motion.div
                key={t.id}
                style={{ top: t.position.top, left: t.position.left }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-30"
              >
                <div
                  onClick={() => {
                    setSelectedTower(t.id);
                    setSelectedFloor(t.id === 'T3' ? 2 : 4);
                  }}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full cursor-pointer transition-all duration-300 border shadow-xl ${
                    isSelected
                      ? 'bg-white/95 text-slate-900 border-white font-extrabold scale-110 shadow-[0_15px_35px_rgba(37,99,235,0.25)]'
                      : 'bg-white/80 backdrop-blur-xl text-slate-700 border-white/60 hover:scale-105 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${isSelected ? 'bg-[#2563EB] shadow-[0_0_8px_#2563EB]' : 'bg-blue-400 animate-pulse'}`} />
                  <div className="flex flex-col text-left">
                    <span className="text-xs tracking-wider uppercase font-black text-slate-900">
                      {t.id} — FL {isSelected ? activeFloor : (t.id === 'T3' ? 2 : 4)}
                    </span>
                    <span className="text-[9px] text-[#2563EB] font-bold">
                      {t.label.split('—')[1]?.trim() ?? t.badge}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ── Layer 3: Widescreen Full-Screen Borderless Flat Blueprint (`selectedFlatId`) ── */}
      <AnimatePresence>
        {selectedFlatId && (
          <motion.div
            key={`${selectedTower}-${selectedFloor}-${selectedFlatId}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-between pointer-events-auto bg-transparent border-0 shadow-none pl-[520px] pr-8 py-14"
          >
            {/* Top Floating White Glass Header Bar (`pl-[120px]` safely within full layout width) */}
            <div className="w-full max-w-5xl px-8 py-4 rounded-full bg-white/95 backdrop-blur-3xl border border-white shadow-[0_20px_55px_rgba(15,23,42,0.18)] flex items-center justify-between text-slate-900 flex-shrink-0">
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-2xl bg-[#EEF2FF] flex items-center justify-center border border-blue-200 text-[#2563EB]">
                  <Building2 size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-black tracking-[0.2em] text-[#2563EB] uppercase">
                    BORDERLESS FLAT SHOWCASE
                  </p>
                  <h3 className="text-base font-black text-slate-900 tracking-tight">
                    {config.label.split('—')[0]?.trim()} — Level {activeFloor} — Flat {selectedFlatId} ({selectedBhk ?? '4BHK'})
                  </h3>
                </div>
              </div>

              {/* Sub-Tab Selector */}
              <div className="flex rounded-full bg-slate-100 p-1 border border-slate-200">
                <button
                  onClick={() => setActiveSubTab('layout')}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase transition-all cursor-pointer ${
                    activeSubTab === 'layout' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  📐 Exact Layout
                </button>
                <button
                  onClick={() => setActiveSubTab('tower_map')}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase transition-all cursor-pointer ${
                    activeSubTab === 'tower_map' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  🏢 Floor Grid
                </button>
                <button
                  onClick={() => setActiveSubTab('video')}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase transition-all cursor-pointer ${
                    activeSubTab === 'video' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  🎬 3D Tour
                </button>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedFlatId(null)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600 hover:bg-[#2563EB] hover:text-white transition-colors cursor-pointer border border-slate-200"
                title="Back to Towers"
              >
                ✕
              </button>
            </div>

            {/* Central Widescreen Borderless Blueprint (Seamless Canvas Integration) */}
            <div className="flex-1 w-full max-w-6xl flex items-center justify-center my-4 bg-transparent border-0 shadow-none overflow-hidden">
              {activeSubTab === 'layout' && (
                <img
                  key={getLayoutImage()}
                  src={getLayoutImage()}
                  alt={`Flat ${selectedFlatId} Layout`}
                  onError={(e) => {
                    const towerFolder = selectedTower.toLowerCase();
                    const fallbackId = selectedFlatId || (selectedTower === 'T1' ? 'A1' : selectedTower === 'T2' ? 'B1' : 'C1');
                    const fallbackUrl = `/building/${towerFolder}/${selectedTower}_4F_${fallbackId}.png`;
                    if (e.currentTarget.src !== window.location.origin + fallbackUrl) {
                      e.currentTarget.src = fallbackUrl;
                    }
                  }}
                  className="max-h-[66vh] max-w-full object-contain drop-shadow-[0_30px_60px_rgba(15,23,42,0.25)] bg-transparent border-0 transition-all duration-300"
                  draggable={false}
                />
              )}

              {activeSubTab === 'tower_map' && (
                <div className="max-h-[66vh] max-w-4xl rounded-3xl overflow-hidden border border-white bg-white/95 p-6 shadow-2xl flex flex-col items-center gap-3">
                  <p className="text-xs font-black tracking-widest text-[#2563EB] uppercase">
                    Tower {selectedTower} — Level {activeFloor} Master Unit Grid
                  </p>
                  <img
                    src={getOverviewImage()}
                    alt="Floor Overview Map"
                    className="max-h-[52vh] w-auto object-contain drop-shadow-lg"
                  />
                </div>
              )}

              {activeSubTab === 'video' && (
                <div className="w-full max-w-4xl aspect-video rounded-3xl overflow-hidden bg-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.3)] border-2 border-white">
                  <video
                    src="/videos/expore_video.mp4"
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Bottom Floating White Glass Footer Specs & Call To Action */}
            <div className="w-full max-w-5xl px-8 py-3.5 rounded-full bg-white/95 backdrop-blur-3xl border border-white shadow-[0_20px_55px_rgba(15,23,42,0.18)] flex items-center justify-between text-slate-800 flex-shrink-0">
              <div className="flex items-center gap-6 text-xs">
                <div>
                  <span className="text-[9px] text-slate-400 font-extrabold uppercase block">Carpet Area</span>
                  <span className="font-black text-sm text-slate-900">
                    {selectedUnitSqft ? `${selectedUnitSqft.toLocaleString()} Sq.Ft` : '3,667 Sq.Ft'}
                  </span>
                </div>
                <div className="h-6 w-px bg-slate-200" />
                <div>
                  <span className="text-[9px] text-slate-400 font-extrabold uppercase block">Configuration</span>
                  <span className="font-black text-sm text-[#2563EB]">{selectedBhk ?? '4BHK Premium Suite'}</span>
                </div>
                <div className="h-6 w-px bg-slate-200" />
                <div>
                  <span className="text-[9px] text-slate-400 font-extrabold uppercase block">Floor Level</span>
                  <span className="font-black text-sm text-slate-900">Level {activeFloor} (Pond & River View)</span>
                </div>
              </div>

              <button
                onClick={openLeadForm}
                className="px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-black tracking-wider uppercase transition-all shadow-md shadow-blue-500/25 cursor-pointer flex items-center gap-2"
              >
                <span>🔒 Request Pre-Approved Home Loan / Brochure</span>
                <span>→</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Layer 4: Bottom-Right View Switcher Pill (PLANS | 360° VIEW) ── */}
      <div className="fixed bottom-8 right-8 z-50 pointer-events-auto flex items-center gap-1.5 p-1.5 bg-white/95 backdrop-blur-3xl border border-white shadow-[0_20px_55px_rgba(15,23,42,0.18)] rounded-full text-slate-800 select-none">
        <span className="text-[9px] font-black tracking-widest text-[#2563EB] px-3.5 uppercase">
          VIEW MODE
        </span>
        <button
          onClick={() => useUnitStore.setState({ activeModule: 'towers' })}
          className="px-4 py-1.5 rounded-full bg-[#2563EB] text-white text-xs font-black uppercase shadow-md shadow-blue-500/20 transition-all cursor-pointer scale-105"
        >
          PLANS
        </button>
        <button
          onClick={() => useUnitStore.setState({ activeModule: 'apartment360' })}
          className="px-4 py-1.5 rounded-full bg-transparent hover:bg-slate-100 text-slate-600 hover:text-slate-900 text-xs font-bold uppercase transition-all cursor-pointer"
        >
          360° VIEW
        </button>
      </div>
    </div>
  );
}
