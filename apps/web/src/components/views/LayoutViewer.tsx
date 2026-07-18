/**
 * LayoutViewer.tsx — Master & 2D Layout Suite (REF.mp4 Exact Fidelity)
 *
 * Enforces `REF.mp4` (`00:13 - 00:15`) layout & specs:
 * 1. Pinned at `fixed left-6 top-24 bottom-28 w-[360px] z-50` (`FLAT DETAILS`).
 * 2. Segmented toggle `[ 2D View ] [ 3D View ]`.
 * 3. Buttons `[ 📋 View Specifications ]` and `[ 🌐 Launch 360° Walkthrough ]`.
 * 4. Center borderless 3D/2D cutaway (`/type of layout/TypeA.png`, etc.) floating over the background (`bg-transparent border-none shadow-none`).
 * 5. Right Slide-in Modal (`SPECIFICATIONS`) with full architectural dimension table when `[ 📋 View Specifications ]` is clicked.
 */
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUnitStore } from '@/src/store/unitStore';

interface LayoutConfig {
  id: string;
  bhk: string;
  sqft: number;
  label: string;
  image2D: string;
  image3D: string;
  balcony: string;
  rooms: { name: string; dims: string; sqft: number }[];
}

const LAYOUTS: LayoutConfig[] = [
  {
    id: 'A',
    bhk: '4BHK Premium Suite',
    sqft: 3545,
    label: 'Type A — Corner Riverfront Suite',
    image2D: '/type of layout/TypeA.png',
    image3D: '/type of layout/TypeA.png',
    balcony: '410 Sq.Ft Private Cantilevered Deck',
    rooms: [
      { name: 'Living & Dining Lounge', dims: '24\'6" x 16\'0"', sqft: 392 },
      { name: 'Master Bedroom 1 (Suite)', dims: '18\'0" x 14\'6"', sqft: 261 },
      { name: 'Master Bath & Walk-in Wardrobe', dims: '12\'0" x 9\'0"', sqft: 108 },
      { name: 'Bedroom 2 (River View)', dims: '15\'0" x 13\'0"', sqft: 195 },
      { name: 'Bedroom 3 (Garden View)', dims: '14\'6" x 12\'6"', sqft: 181 },
      { name: 'Bedroom 4 / Guest Suite', dims: '14\'0" x 12\'0"', sqft: 168 },
      { name: 'Gourmet Kitchen & Wet Utility', dims: '16\'0" x 11\'0"', sqft: 176 },
      { name: 'Private Cantilevered River Deck', dims: '28\'0" x 14\'6"', sqft: 410 },
    ],
  },
  {
    id: 'B',
    bhk: '3BHK Grand Suite',
    sqft: 2890,
    label: 'Type B — Central Horizon Suite',
    image2D: '/type of layout/TypeB.png',
    image3D: '/type of layout/TypeB.png',
    balcony: '320 Sq.Ft River Deck',
    rooms: [
      { name: 'Living & Dining Lounge', dims: '22\'0" x 15\'0"', sqft: 330 },
      { name: 'Master Bedroom 1', dims: '16\'6" x 14\'0"', sqft: 231 },
      { name: 'Bedroom 2 (Horizon Deck)', dims: '14\'6" x 12\'6"', sqft: 181 },
      { name: 'Bedroom 3 / Study Suite', dims: '13\'6" x 12\'0"', sqft: 162 },
      { name: 'Enclosed Kitchen & Pantry', dims: '14\'0" x 10\'6"', sqft: 147 },
      { name: 'Private Horizon Balcony', dims: '22\'0" x 14\'6"', sqft: 320 },
    ],
  },
  {
    id: 'C',
    bhk: '4BHK Ultra Suite',
    sqft: 4120,
    label: 'Type C — Panoramic Waterfront Suite',
    image2D: '/type of layout/TypeC.png',
    image3D: '/type of layout/TypeC.png',
    balcony: '480 Sq.Ft Wrap-Around Deck',
    rooms: [
      { name: 'Grand Salon Living Room', dims: '28\'0" x 18\'0"', sqft: 504 },
      { name: 'Presidential Master Suite', dims: '20\'0" x 16\'0"', sqft: 320 },
      { name: 'Master Spa Bathroom & Jacuzzi', dims: '14\'0" x 10\'0"', sqft: 140 },
      { name: 'Bedroom 2 (River Deck Access)', dims: '16\'0" x 14\'0"', sqft: 224 },
      { name: 'Bedroom 3 (Pond Panorama)', dims: '15\'6" x 13\'6"', sqft: 209 },
      { name: 'Bedroom 4 / Private Cinema Room', dims: '15\'0" x 13\'0"', sqft: 195 },
      { name: 'Italian Designer Chef Kitchen', dims: '18\'0" x 12\'0"', sqft: 216 },
      { name: 'Wrap-Around Cantilevered Deck', dims: '34\'0" x 14\'0"', sqft: 480 },
    ],
  },
];

export default function LayoutViewer() {
  const { setActiveModule, selectedFloor, openLeadForm } = useUnitStore();
  const [activeLayout, setActiveLayout] = useState<LayoutConfig>(LAYOUTS[0]);
  const [viewType, setViewType] = useState<'2D' | '3D'>('3D');
  const [showSpecs, setShowSpecs] = useState<boolean>(false);

  const activeFloor = selectedFloor ?? 4;

  return (
    <div className="relative w-full h-full pointer-events-none select-none font-sans overflow-hidden">
      {/* ── Left Sidebar Panel (`FLAT DETAILS`) Pinned at left-6 per REF.mp4 (`00:13`) ── */}
      <div
        className="fixed left-6 top-24 bottom-28 w-[360px] z-50
          bg-[#0A1128]/95 backdrop-blur-3xl border border-[#D4AF37]/30 shadow-[0_25px_60px_rgba(0,0,0,0.85)] rounded-3xl p-5
          flex flex-col gap-4 text-white overflow-y-auto pointer-events-auto select-none font-sans"
      >
        <div className="flex flex-col gap-1 border-b border-[#D4AF37]/20 pb-3 flex-shrink-0">
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-extrabold tracking-[0.2em] text-[#D4AF37] uppercase">
              FLAT DETAILS & CONFIG
            </p>
            <button
              onClick={() => setActiveModule('towers')}
              className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs text-white hover:bg-[#D4AF37] hover:text-[#0A1128] transition-colors cursor-pointer font-bold"
            >
              ✕
            </button>
          </div>
          <h3 className="text-sm font-black text-white tracking-tight uppercase mt-0.5">
            {activeLayout.bhk} — LEVEL {activeFloor}
          </h3>
          <div className="flex items-center gap-3 text-[10px] text-[#D4AF37] font-bold mt-1">
            <span>Room: 01</span>
            <span>•</span>
            <span>Floor: {activeFloor}</span>
            <span>•</span>
            <span>Area: {activeLayout.sqft} Sq.Ft</span>
          </div>
        </div>

        {/* Segmented Toggle: VIEW TYPE [ 2D View ] [ 3D View ] */}
        <div className="flex flex-col gap-1.5 flex-shrink-0">
          <span className="text-[9px] font-extrabold tracking-widest uppercase text-[#D4AF37]">
            VIEW TYPE
          </span>
          <div className="flex rounded-xl bg-[#132247] p-1 border border-[#D4AF37]/20">
            <button
              onClick={() => setViewType('2D')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-extrabold uppercase transition-all cursor-pointer ${
                viewType === '2D' ? 'bg-[#D4AF37] text-[#0A1128] shadow' : 'text-white/70 hover:text-white'
              }`}
            >
              📐 2D Blueprint
            </button>
            <button
              onClick={() => setViewType('3D')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-extrabold uppercase transition-all cursor-pointer ${
                viewType === '3D' ? 'bg-[#D4AF37] text-[#0A1128] shadow' : 'text-white/70 hover:text-white'
              }`}
            >
              🌟 3D Cutaway
            </button>
          </div>
        </div>

        {/* Action Triggers: [ 📋 View Specifications ] and [ 🌐 Launch 360° Tour ] */}
        <div className="flex flex-col gap-2 flex-shrink-0 mt-1">
          <button
            onClick={() => setShowSpecs(!showSpecs)}
            className={`w-full py-3 rounded-2xl font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-between px-4 border cursor-pointer ${
              showSpecs
                ? 'bg-[#D4AF37] text-[#0A1128] border-white shadow-[0_0_20px_rgba(212,175,55,0.6)]'
                : 'bg-[#132247] text-white border-[#D4AF37]/40 hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span>📋</span>
              <span>View Specifications Table</span>
            </div>
            <span>{showSpecs ? '▲' : '▼'}</span>
          </button>

          <button
            onClick={() => setActiveModule('apartment360')}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <span>🌐</span>
            <span>Launch 360° Virtual Walkthrough</span>
            <span>→</span>
          </button>
        </div>

        {/* Layout Selector Cards */}
        <div className="flex flex-col gap-2 mt-2 flex-1 overflow-y-auto pr-1">
          <span className="text-[9px] font-extrabold tracking-widest uppercase text-[#D4AF37]">
            Switch Configuration
          </span>
          {LAYOUTS.map((lt) => {
            const isSelected = activeLayout.id === lt.id;
            return (
              <button
                key={lt.id}
                onClick={() => setActiveLayout(lt)}
                className={`flex flex-col gap-1 p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#D4AF37]/30 to-[#132247] text-white border-[#D4AF37] shadow-lg scale-[1.01]'
                    : 'bg-[#132247]/60 text-white border-[#D4AF37]/20 hover:bg-[#132247] hover:border-[#D4AF37]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${isSelected ? 'text-[#D4AF37]' : 'text-white'}`}>
                    Type {lt.id} ({lt.sqft} SQ.FT)
                  </span>
                  <span className={`text-[8px] font-extrabold px-2 py-0.5 rounded-full uppercase ${isSelected ? 'bg-[#D4AF37] text-[#0A1128]' : 'bg-[#D4AF37]/20 text-[#D4AF37]'}`}>
                    {lt.bhk}
                  </span>
                </div>
                <p className="text-xs font-semibold mt-0.5 text-white/80">
                  {lt.label}
                </p>
              </button>
            );
          })}
        </div>

        <button
          onClick={openLeadForm}
          className="w-full py-3 rounded-xl bg-[#D4AF37] hover:bg-[#b8952b] text-[#0A1128] text-xs font-extrabold tracking-wider uppercase transition-all shadow-[0_10px_25px_rgba(212,175,55,0.3)] cursor-pointer flex-shrink-0 mt-auto"
        >
          🔒 Download Floor Plan PDF
        </button>
      </div>

      {/* ── Center Borderless Seamless Cutaway Showcase (Invisible Container) ── */}
      <div className="absolute inset-0 flex items-center justify-center pl-[380px] pr-8 pointer-events-auto bg-transparent border-0 shadow-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeLayout.id}-${viewType}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="relative max-h-[85vh] max-w-full flex items-center justify-center bg-transparent border-0 shadow-none p-0 m-0"
          >
            <img
              src={viewType === '2D' ? activeLayout.image2D : activeLayout.image3D}
              alt={activeLayout.label}
              className="max-h-[82vh] max-w-full object-contain drop-shadow-[0_45px_70px_rgba(0,0,0,0.95)] bg-transparent border-0 transition-all duration-300"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Right Slide-in Specifications Modal (REF.mp4 `00:15` Exact Fidelity) ── */}
      <AnimatePresence>
        {showSpecs && (
          <motion.aside
            key="specifications-modal"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="fixed right-8 top-24 bottom-28 w-[420px] z-50
              bg-[#0A1128]/95 backdrop-blur-3xl border border-[#D4AF37]/40 shadow-[0_25px_70px_rgba(0,0,0,0.95)] rounded-3xl p-6
              flex flex-col gap-4 text-white overflow-hidden pointer-events-auto select-none"
          >
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3 flex-shrink-0">
              <div>
                <p className="text-[9px] font-extrabold tracking-[0.2em] text-[#D4AF37] uppercase leading-none">
                  ARCHITECTURAL MATRIX
                </p>
                <h3 className="text-sm font-black text-white tracking-tight uppercase mt-1">
                  SPECIFICATIONS — {activeLayout.bhk}
                </h3>
              </div>
              <button
                onClick={() => setShowSpecs(false)}
                className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-white hover:bg-[#D4AF37] hover:text-[#0A1128] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center justify-between text-xs font-extrabold text-[#D4AF37] bg-[#132247] px-4 py-2 rounded-xl flex-shrink-0">
              <span>Carpet Area: {activeLayout.sqft} Sq.Ft</span>
              <span>Deck: 12 Ft Clear Glass</span>
            </div>

            {/* Room Dimensions Table */}
            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#D4AF37]/30 text-[#D4AF37] text-[10px] uppercase tracking-wider font-extrabold">
                    <th className="py-2 pl-2">Room / Zone</th>
                    <th className="py-2">Dimensions</th>
                    <th className="py-2 text-right pr-2">Area (Sq.Ft)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4AF37]/10 font-medium">
                  {activeLayout.rooms.map((room, idx) => (
                    <tr key={idx} className="hover:bg-[#132247]/50 transition-colors">
                      <td className="py-2.5 pl-2 font-bold text-white/90">{room.name}</td>
                      <td className="py-2.5 text-[#D4AF37] font-semibold">{room.dims}</td>
                      <td className="py-2.5 text-right pr-2 font-extrabold text-white">{room.sqft}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              onClick={openLeadForm}
              className="w-full py-3 rounded-xl bg-[#D4AF37] hover:bg-[#b8952b] text-[#0A1128] text-xs font-extrabold tracking-wider uppercase transition-all shadow-lg cursor-pointer flex-shrink-0"
            >
              🔒 Request Full Architectural Blueprint
            </button>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
