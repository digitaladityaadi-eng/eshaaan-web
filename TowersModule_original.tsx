/**
 * TowersModule.tsx — Tower drill-down overlay + interactive TowerExplorer integration
 *
 * Left-aligned sliding glass panel with 3-step drill-down:
 * Step 1: Select Tower (A/B/C)
 * Step 2: Select Floor (vertical timeline)
 * Step 3: Select Unit/Flat Type (triggers full-screen cutaway in TowerExplorer)
 *
 * Background renders the interactive TowerExplorer component.
 */
'use client';

import dynamic from 'next/dynamic';
import { useUnitStore, type TowerId } from '@/src/store/unitStore';
import { Building2, ChevronRight, Layers, Home, Sparkles } from 'lucide-react';

const TowerExplorer = dynamic(
  () => import('@/src/components/views/TowerExplorer'),
  { ssr: false }
);

interface TowerConfig {
  id: TowerId;
  label: string;
  subtitle: string;
  floors: number[];
}

interface FlatOption {
  id: string;
  label: string;
  bhk: string;
  sqft: number;
  facing: string;
}

const TOWERS: TowerConfig[] = [
  { id: 'T1', label: 'Tower A', subtitle: 'North Wing — 4BHK Premium', floors: [2, 3, 4, 5, 6, 7, 8] },
  { id: 'T2', label: 'Tower B', subtitle: 'Central Wing — 3BHK Grand', floors: [2, 3, 4, 5, 6, 7, 8] },
  { id: 'T3', label: 'Tower C', subtitle: 'South Wing — 4BHK Ultra', floors: [2, 3, 4, 5, 6, 7, 8] },
];

const FLATS_BY_TOWER: Record<TowerId, FlatOption[]> = {
  T1: [
    { id: 'A1', label: 'Suite A1', bhk: '4BHK Premium Suite', sqft: 3667, facing: 'River & Pond View' },
    { id: 'A2', label: 'Suite A2', bhk: '4BHK Grand Suite', sqft: 3493, facing: 'Podium Garden View' },
    { id: 'A3', label: 'Suite A3', bhk: '4BHK Executive', sqft: 3681, facing: 'East Sunrise View' },
    { id: 'A4', label: 'Suite A4', bhk: '3BHK Luxury', sqft: 3292, facing: 'Pool & Club View' },
    { id: 'A5', label: 'Suite A5', bhk: '4BHK Royal', sqft: 3688, facing: 'Panoramic Waterfront' },
  ],
  T2: [
    { id: 'B1', label: 'Suite B1', bhk: '3BHK Grand Suite', sqft: 2850, facing: 'Central Courtyard' },
    { id: 'B2', label: 'Suite B2', bhk: '3BHK Premium', sqft: 2920, facing: 'Pool Deck View' },
    { id: 'B3', label: 'Suite B3', bhk: '3BHK Executive', sqft: 2890, facing: 'Garden Promenade' },
  ],
  T3: [
    { id: 'C1', label: 'Suite C1', bhk: '4BHK Ultra Luxury', sqft: 4150, facing: 'Uninterrupted River' },
    { id: 'C2', label: 'Suite C2', bhk: '4BHK Sky Mansion', sqft: 4280, facing: 'South Horizon' },
    { id: 'C3', label: 'Suite C3', bhk: '4BHK Panoramic', sqft: 4120, facing: 'Riverside Park' },
  ],
};

export default function TowersModule() {
  const {
    selectedTower,
    setSelectedTower,
    selectedFloor,
    setSelectedFloor,
    selectedFlatId,
    setSelectedFlatId,
  } = useUnitStore();

  const activeTowerConfig = TOWERS.find((t) => t.id === selectedTower) ?? TOWERS[0];
  const activeFlats = FLATS_BY_TOWER[selectedTower] ?? FLATS_BY_TOWER.T1;

  const handleFlatSelect = (flat: FlatOption) => {
    setSelectedFlatId(flat.id);
    useUnitStore.setState({
      selectedBhk: flat.bhk,
      selectedUnitSqft: flat.sqft,
      selectedStatus: 'available',
    });
  };

  return (
    <div className="absolute inset-0 z-10 select-none">
      {/* ── Background: TowerExplorer Interactive 3D/Widescreen Cutaway ── */}
      <TowerExplorer />

      {/* ── Foreground Left Rail: Tower / Floor / Flat Drill-Down Panel ── */}
      <div
        className="absolute left-28 top-8 bottom-8 w-80 z-40
          bg-[#0A1128]/85 backdrop-blur-3xl rounded-3xl
          border border-[#D4AF37]/35 shadow-[0_25px_60px_rgba(0,0,0,0.85)]
          pointer-events-auto overflow-hidden
          flex flex-col transition-all duration-300"
      >
        {/* Header */}
        <div className="px-6 pt-5 pb-3 border-b border-[#D4AF37]/20 flex-shrink-0 bg-gradient-to-b from-white/[0.04] to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 size={16} className="text-[#D4AF37]" />
              <h2 className="text-xs font-black uppercase tracking-widest text-white">
                Tower Explorer
              </h2>
            </div>
            {selectedFlatId && (
              <button
                onClick={() => setSelectedFlatId(null)}
                className="text-[9px] font-bold uppercase tracking-wider text-[#D4AF37] hover:underline cursor-pointer"
              >
                ← Back to Floors
              </button>
            )}
          </div>
          <p className="text-[9px] text-white/50 tracking-wider uppercase mt-1">
            {selectedFlatId ? `Floor ${selectedFloor} — Flat ${selectedFlatId} Selected` : 'Select tower, floor & flat'}
          </p>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-4 scrollbar-none">
          {/* Step 1: Tower Selector */}
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-widest text-[#D4AF37]/80 px-2 mb-2 flex items-center gap-1.5">
              <span>1. Select Wing</span>
            </p>
            <div className="flex flex-col gap-1.5">
              {TOWERS.map((tower) => {
                const isSelected = selectedTower === tower.id;
                return (
                  <button
                    key={tower.id}
                    onClick={() => {
                      setSelectedTower(tower.id);
                      setSelectedFlatId(null);
                    }}
                    className={`
                      w-full text-left px-3.5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer
                      flex items-center justify-between group
                      ${isSelected
                        ? 'bg-gradient-to-r from-[#D4AF37]/25 to-[#D4AF37]/10 border border-[#D4AF37] text-white shadow-[0_4px_15px_rgba(212,175,55,0.2)]'
                        : 'bg-white/[0.03] border border-white/[0.06] text-white/60 hover:bg-white/[0.07] hover:text-white'
                      }
                    `}
                  >
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-wider ${isSelected ? 'text-[#D4AF37]' : ''}`}>
                        {tower.label}
                      </p>
                      <p className="text-[9px] text-white/40 mt-0.5">{tower.subtitle}</p>
                    </div>
                    <ChevronRight
                      size={14}
                      className={`transition-transform ${isSelected ? 'text-[#D4AF37] translate-x-0.5' : 'text-white/20 group-hover:text-white/40'}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Floor Selector (Compact Horizontal/Pill grid when choosing flat) */}
          <div>
            <div className="flex items-center justify-between px-2 mb-2">
              <p className="text-[9px] font-extrabold uppercase tracking-widest text-[#D4AF37]/80 flex items-center gap-1.5">
                <Layers size={12} className="text-[#D4AF37]" />
                <span>2. Level (Floor {selectedFloor})</span>
              </p>
            </div>
            <div className="grid grid-cols-7 gap-1 px-1">
              {[...activeTowerConfig.floors].map((floor) => {
                const isActive = selectedFloor === floor;
                return (
                  <button
                    key={floor}
                    onClick={() => {
                      setSelectedFloor(floor);
                      setSelectedFlatId(null);
                    }}
                    className={`
                      py-2 rounded-lg text-xs font-black transition-all cursor-pointer text-center border
                      ${isActive
                        ? 'bg-[#D4AF37] text-[#0A1128] border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)] scale-105'
                        : 'bg-white/[0.04] text-white/60 border-white/[0.06] hover:bg-white/[0.1] hover:text-white'
                      }
                    `}
                  >
                    {floor}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Flat / Unit Selector */}
          <div>
            <div className="flex items-center justify-between px-2 mb-2">
              <p className="text-[9px] font-extrabold uppercase tracking-widest text-[#D4AF37]/80 flex items-center gap-1.5">
                <Home size={12} className="text-[#D4AF37]" />
                <span>3. Select Unit (Level {selectedFloor})</span>
              </p>
            </div>
            <div className="flex flex-col gap-2">
              {activeFlats.map((flat) => {
                const isSelected = selectedFlatId === flat.id;
                return (
                  <button
                    key={flat.id}
                    onClick={() => handleFlatSelect(flat)}
                    className={`
                      w-full text-left p-3 rounded-2xl transition-all duration-300 cursor-pointer border flex flex-col gap-1.5 group
                      ${isSelected
                        ? 'bg-[#D4AF37] text-[#0A1128] border-white shadow-[0_10px_25px_rgba(212,175,55,0.5)] scale-[1.02]'
                        : 'bg-white/[0.04] border-white/[0.08] text-white/80 hover:bg-white/[0.08] hover:border-[#D4AF37]/40'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black uppercase ${
                          isSelected ? 'bg-[#0A1128] text-[#D4AF37]' : 'bg-[#D4AF37]/20 text-[#D4AF37]'
                        }`}>
                          {flat.id}
                        </span>
                        <span className={`text-xs font-black tracking-wide ${isSelected ? 'text-[#0A1128]' : 'text-white'}`}>
                          {flat.label}
                        </span>
                      </div>
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase ${
                        isSelected ? 'bg-[#0A1128]/20 text-[#0A1128]' : 'bg-emerald-500/20 text-emerald-300'
                      }`}>
                        Available
                      </span>
                    </div>

                    <div className={`flex items-center justify-between text-[10px] font-bold mt-0.5 ${
                      isSelected ? 'text-[#0A1128]/80' : 'text-white/60'
                    }`}>
                      <span>{flat.bhk}</span>
                      <span>{flat.sqft.toLocaleString()} Sq.Ft</span>
                    </div>

                    <p className={`text-[8px] uppercase tracking-wider font-semibold ${
                      isSelected ? 'text-[#0A1128]/70' : 'text-[#D4AF37]/70'
                    }`}>
                      Facing: {flat.facing}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="px-6 py-3 bg-[#0A1128] border-t border-[#D4AF37]/20 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-1.5 text-[9px] text-[#D4AF37] font-bold tracking-wider uppercase">
            <Sparkles size={11} />
            <span>Interactive 3D Cutaway</span>
          </div>
          <span className="text-[8px] text-white/40 uppercase">RERA Approved</span>
        </div>
      </div>
    </div>
  );
}
