/**
 * TowersModule.tsx — Tower drill-down overlay + interactive TowerExplorer integration
 *
 * Upgraded to strictly align with LeftMenu (starting at left-[120px] with w-[390px] width)
 * and provide luxurious, perfectly spaced typography across all 3 selection steps.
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
  { id: 'T2', label: 'Tower B', subtitle: 'Central Wing — 3BHK Grand', floors: [2, 3, 4, 5, 6, 7] },
  { id: 'T3', label: 'Tower C', subtitle: 'South Wing — 4BHK Ultra', floors: [1, 2, 3, 4] },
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
    { id: 'B4', label: 'Suite B4', bhk: '3BHK Royal Suite', sqft: 3150, facing: 'East Sunrise View' },
    { id: 'B5', label: 'Suite B5', bhk: '3BHK Luxury Residence', sqft: 2750, facing: 'South Lawn' },
    { id: 'B6', label: 'Suite B6', bhk: '3BHK Panoramic', sqft: 3280, facing: 'West Sunset Horizon' },
  ],
  T3: [
    { id: 'C1', label: 'Suite C1', bhk: '4BHK Ultra Luxury', sqft: 4150, facing: 'Uninterrupted River' },
    { id: 'C2', label: 'Suite C2', bhk: '4BHK Sky Mansion', sqft: 4280, facing: 'South Horizon' },
    { id: 'C3', label: 'Suite C3', bhk: '4BHK Panoramic', sqft: 4120, facing: 'Riverside Park' },
    { id: 'C4', label: 'Suite C4', bhk: '4BHK Grand Pent-Style', sqft: 4350, facing: 'Waterfront Promenade' },
    { id: 'C5', label: 'Suite C5', bhk: '4BHK Private Suite', sqft: 3950, facing: 'Garden & Club View' },
    { id: 'C6', label: 'Suite C6', bhk: '4BHK Royal Residence', sqft: 4200, facing: '360° Open Green View' },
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

      {/* ── Foreground Left Rail (`left-[120px] w-[390px]`) ── */}
      <div
        className="absolute inset-x-4 top-6 bottom-[104px] md:inset-x-auto md:left-[120px] md:top-6 md:bottom-6 md:w-[390px] z-40
          bg-white/95 backdrop-blur-3xl rounded-3xl
          border border-white shadow-[0_25px_65px_rgba(15,23,42,0.22)]
          pointer-events-auto overflow-hidden text-slate-800
          flex flex-col transition-all duration-300"
      >
        {/* Header */}
        <div className="px-7 pt-6 pb-4 border-b border-slate-200/80 flex-shrink-0 bg-gradient-to-b from-blue-50/60 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#EEF2FF] flex items-center justify-center border border-blue-200/80 shadow-sm text-[#2563EB]">
                <Building2 size={18} />
              </div>
              <div>
                <span className="text-[9px] font-black tracking-[0.2em] uppercase text-[#2563EB] block leading-none">
                  INTERACTIVE SELECTOR
                </span>
                <h2 className="text-sm font-black uppercase tracking-tight text-slate-900 font-sans mt-0.5">
                  Tower Explorer
                </h2>
              </div>
            </div>
            {selectedFlatId && (
              <button
                onClick={() => setSelectedFlatId(null)}
                className="text-[10px] font-black uppercase tracking-wider text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors cursor-pointer bg-[#EEF2FF] px-3 py-1.5 rounded-xl border border-blue-200 shadow-sm"
              >
                ← Back to List
              </button>
            )}
          </div>
          <p className="text-[10px] text-slate-500 font-bold tracking-wider uppercase mt-2">
            {selectedFlatId ? `Floor ${selectedFloor} — Flat ${selectedFlatId} Blueprint Active` : 'Step-by-Step Residence Drill-Down'}
          </p>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5 scrollbar-none">
          {/* Step 1: Tower Selector */}
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#2563EB] px-1 mb-2.5 flex items-center gap-1.5">
              <span>1. Select Wing / Tower</span>
            </p>
            <div className="flex flex-col gap-2">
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
                      w-full text-left px-4 py-3 rounded-2xl transition-all duration-200 cursor-pointer
                      flex items-center justify-between group border
                      ${isSelected
                        ? 'bg-[#EEF2FF] border-blue-300 text-[#2563EB] shadow-md shadow-blue-500/15 font-black scale-[1.01]'
                        : 'bg-white/80 text-slate-600 border-slate-200/80 hover:bg-slate-50 hover:text-slate-900 font-bold'
                      }
                    `}
                  >
                    <div>
                      <h3 className={`text-sm tracking-tight ${isSelected ? 'text-[#2563EB] font-black' : 'text-slate-900 font-extrabold'}`}>
                        {tower.label}
                      </h3>
                      <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-[#2563EB]/80 font-bold' : 'text-slate-400 font-semibold'}`}>
                        {tower.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-2.5 py-1 rounded-full font-black uppercase ${
                        isSelected ? 'bg-[#2563EB] text-white shadow-sm' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {tower.floors.length} Floors
                      </span>
                      <ChevronRight size={16} className={isSelected ? 'text-[#2563EB]' : 'text-slate-400 group-hover:translate-x-0.5 transition-transform'} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Floor Level Selector */}
          <div>
            <div className="flex items-center justify-between px-1 mb-2.5">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#2563EB] flex items-center gap-1.5">
                <Layers size={13} className="text-[#2563EB]" />
                <span>2. Level (Floor {selectedFloor})</span>
              </p>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase">
                {activeTowerConfig.floors.length} Levels Available
              </span>
            </div>
            <div className="grid grid-cols-7 gap-2">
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
                      py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer text-center border
                      ${isActive
                        ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-md shadow-blue-500/25 scale-105'
                        : 'bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-blue-50 hover:text-[#2563EB]'
                      }
                    `}
                  >
                    L{floor}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Flat / Unit Selector (`p-4 rounded-2xl border`) */}
          <div>
            <div className="flex items-center justify-between px-1 mb-2.5">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#2563EB] flex items-center gap-1.5">
                <Home size={13} className="text-[#2563EB]" />
                <span>3. Select Residence (Level {selectedFloor})</span>
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {activeFlats.map((flat) => {
                const isSelected = selectedFlatId === flat.id;
                return (
                  <button
                    key={flat.id}
                    onClick={() => handleFlatSelect(flat)}
                    className={`
                      w-full text-left p-4 rounded-2xl transition-all duration-300 cursor-pointer border flex flex-col gap-2 group
                      ${isSelected
                        ? 'bg-[#EEF2FF] text-[#2563EB] border-blue-300 shadow-md shadow-blue-500/15 scale-[1.01]'
                        : 'bg-white/85 border-slate-200/80 text-slate-700 hover:bg-blue-50/50 hover:border-blue-200 hover:shadow-sm'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black uppercase ${
                          isSelected ? 'bg-[#2563EB] text-white shadow-sm' : 'bg-blue-50 text-[#2563EB] border border-blue-100'
                        }`}>
                          {flat.id}
                        </span>
                        <span className={`text-sm font-black tracking-tight ${isSelected ? 'text-[#2563EB]' : 'text-slate-900'}`}>
                          {flat.label}
                        </span>
                      </div>
                      <span className={`text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        isSelected ? 'bg-[#2563EB] text-white shadow-sm' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      }`}>
                        AVAILABLE
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs font-bold pt-1 border-t border-slate-100">
                      <span className={isSelected ? 'text-slate-900 font-extrabold' : 'text-slate-600'}>
                        {flat.bhk}
                      </span>
                      <span className={`font-black ${isSelected ? 'text-[#2563EB]' : 'text-slate-900'}`}>
                        {flat.sqft.toLocaleString()} Sq.Ft
                      </span>
                    </div>

                    <p className={`text-[9px] uppercase tracking-wider font-extrabold mt-0.5 ${
                      isSelected ? 'text-[#2563EB]/80' : 'text-slate-400'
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
        <div className="px-7 py-3.5 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-1.5 text-[10px] text-[#2563EB] font-black tracking-wider uppercase">
            <Sparkles size={13} />
            <span>Click any unit for full blueprint</span>
          </div>
          <span className="text-[9px] font-bold text-slate-400 uppercase">RERA Approved</span>
        </div>
      </div>
    </div>
  );
}
