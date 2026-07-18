/**
 * FilterPanel.tsx — Live Inventory Selector (REF.mp4 Exact Fidelity)
 *
 * Enforces `REF.mp4` (`00:01 - 00:02` & `00:07 - 00:12`) exact filter layout:
 * 1. Pinned at `fixed left-6 top-24 bottom-28 w-[360px] z-50` (since SideMenu is at bottom dock).
 * 2. Header: `FILTERS - CURRENT TOWER: ESHAANA / AVYAAN` + `[ Reset All ]`.
 * 3. Section 1: `Orientation` (`East` | `West` | `North` pills).
 * 4. Section 2: `Floor` (`8, 7, 6, 5, 4, 3, 2` pills).
 * 5. Section 3: `Type` (`4BHK Premium`, `3BHK Grand` pills).
 * 6. Section 4: `Select Unit (Sq.Ft)` (`3550`, `3545`, `4150`, `4650` pills).
 * 7. Section 5: `Status` (`Available` green circle, `Sold` red circle, `Reserved` gold circle).
 */
'use client';

import { useUnitStore } from '@/src/store/unitStore';
import { motion, AnimatePresence } from 'framer-motion';

type TowerId = 'T1' | 'T2' | 'T3';

interface FlatConfig {
  id: string;
  label: string;
  bhk: string;
  sqft: number;
  status: 'Available' | 'Sold' | 'Fast Selling';
}

const TOWER_FLATS: Record<TowerId, FlatConfig[]> = {
  T1: [
    { id: 'A1', label: 'Flat A1 — North-East Corner Suite', bhk: '4BHK Premium', sqft: 3545, status: 'Available' },
    { id: 'A2', label: 'Flat A2 — East Riverfront Deck', bhk: '4BHK Luxury', sqft: 3550, status: 'Available' },
    { id: 'A3', label: 'Flat A3 — South Pond Panorama', bhk: '4BHK Premium', sqft: 4150, status: 'Sold' },
    { id: 'A4', label: 'Flat A4 — West Garden Terrace', bhk: '4BHK Deluxe', sqft: 4650, status: 'Available' },
    { id: 'A5', label: 'Flat A5 — North Horizon Deck', bhk: '4BHK Premium', sqft: 3667, status: 'Fast Selling' },
  ],
  T2: [
    { id: 'B1', label: 'Flat B1 — Central Riverfront Suite', bhk: '3BHK Grand', sqft: 2890, status: 'Available' },
    { id: 'B2', label: 'Flat B2 — East Horizon Balcony', bhk: '3BHK Grand', sqft: 2845, status: 'Sold' },
    { id: 'B3', label: 'Flat B3 — South Central Garden', bhk: '3BHK Luxury', sqft: 2750, status: 'Available' },
    { id: 'B4', label: 'Flat B4 — West Sunset Promenade', bhk: '3BHK Grand', sqft: 2910, status: 'Available' },
  ],
  T3: [
    { id: 'C1', label: 'Flat C1 — River Promenade Ultra', bhk: '4BHK Ultra', sqft: 4120, status: 'Sold' },
    { id: 'C2', label: 'Flat C2 — East Waterfront Deck', bhk: '4BHK Ultra', sqft: 4050, status: 'Available' },
    { id: 'C3', label: 'Flat C3 — South Pond Panorama', bhk: '4BHK Ultra', sqft: 4180, status: 'Fast Selling' },
  ],
};

export default function FilterPanel() {
  const isFilterPanelOpen = true;
  const setFilterPanelOpen = (_open: boolean) => {};
  const {
    selectedTower,
    setSelectedTower,
    selectedFloor,
    setSelectedFloor,
    selectedFlatId,
    setSelectedFlatId,
    selectedUnitSqft,
    setSelectedUnitSqft,
    selectedBhk,
    setSelectedBhk,
    setSelectedStatus,
    resetFilters,
  } = useUnitStore();

  if (!isFilterPanelOpen) return null;

  const currentFlats = TOWER_FLATS[selectedTower] ?? TOWER_FLATS.T1;
  const activeFloor = selectedFloor ?? 4;

  const handleFlatSelect = (flat: FlatConfig) => {
    if (selectedFlatId === flat.id) {
      setSelectedFlatId(null);
      setSelectedUnitSqft(null);
    } else {
      setSelectedFlatId(flat.id);
      setSelectedUnitSqft(flat.sqft);
      setSelectedBhk(flat.bhk);
      setSelectedStatus(flat.status);
    }
  };

  return (
    <AnimatePresence>
      <motion.aside
        key="tower-filter-drawer"
        initial={{ opacity: 0, x: -40, scale: 0.98 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -40, scale: 0.98 }}
        transition={{ type: 'spring', damping: 26, stiffness: 300 }}
        className="fixed left-6 top-24 bottom-28 w-[360px] z-50
          bg-[#0A1128]/95 backdrop-blur-3xl border border-[#D4AF37]/30 shadow-[0_25px_60px_rgba(0,0,0,0.85)] rounded-3xl p-5
          flex flex-col gap-3.5 text-white overflow-y-auto pointer-events-auto select-none font-sans"
      >
        {/* Header: FILTERS - CURRENT TOWER: AVYAAN / ESHAANA */}
        <div className="flex flex-col gap-2 flex-shrink-0">
          <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-2.5">
            <div>
              <p className="text-[9px] font-extrabold tracking-[0.2em] text-[#D4AF37] uppercase leading-none">
                FILTERS
              </p>
              <h3 className="text-xs font-black text-white tracking-tight mt-1 uppercase">
                CURRENT TOWER: {selectedTower === 'T1' ? 'AVYAAN (T1)' : selectedTower === 'T2' ? 'ESHAANA (T2)' : 'SOUTH WING (T3)'}
              </h3>
            </div>
            <button
              onClick={resetFilters}
              className="text-[9px] font-extrabold px-2.5 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#D4AF37] hover:text-[#0A1128] transition-all cursor-pointer"
            >
              Reset All ↻
            </button>
          </div>

          {/* Segmented Tower Selector (`Tower 1 | Tower 2 | Tower 3`) */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#132247] border border-[#D4AF37]/20 mt-0.5">
            {(['T1', 'T2', 'T3'] as TowerId[]).map((t) => {
              const isActive = selectedTower === t;
              return (
                <button
                  key={t}
                  onClick={() => setSelectedTower(t)}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#b8952b] text-[#0A1128] shadow-md scale-[1.02]'
                      : 'bg-transparent text-white/70 hover:bg-[#0A1128] hover:text-white'
                  }`}
                >
                  {t === 'T1' ? 'T1 Avyaan' : t === 'T2' ? 'T2 Eshaana' : 'T3 South'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 1: Orientation (`East | West | North`) */}
        <div className="flex flex-col gap-1.5 flex-shrink-0">
          <span className="text-[9px] font-extrabold tracking-widest uppercase text-[#D4AF37]">
            Orientation
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {['East', 'West', 'North'].map((orient) => (
              <button
                key={orient}
                onClick={() => useUnitStore.getState().setSelectedOrientation(orient)}
                className="py-1.5 rounded-xl text-xs font-bold bg-[#132247] text-white/80 border border-[#D4AF37]/20 hover:border-[#D4AF37] hover:text-white transition-all cursor-pointer"
              >
                {orient}
              </button>
            ))}
          </div>
        </div>

        {/* Section 2: Floor (`8, 7, 6, 5, 4, 3, 2`) */}
        <div className="flex flex-col gap-1.5 flex-shrink-0">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-extrabold tracking-widest uppercase text-[#D4AF37]">
              Floor Level
            </span>
            <span className="text-[10px] font-extrabold text-[#D4AF37]">
              Floor {activeFloor} Active
            </span>
          </div>
          <div className="flex items-center justify-between gap-1 bg-[#132247] p-1 rounded-xl border border-[#D4AF37]/20">
            {[8, 7, 6, 5, 4, 3, 2].map((floor) => {
              const isSelected = activeFloor === floor;
              return (
                <button
                  key={floor}
                  onClick={() => setSelectedFloor(floor)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#0A1128] border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)] scale-105'
                      : 'bg-transparent text-white/80 border-transparent hover:text-white hover:border-[#D4AF37]/30'
                  }`}
                >
                  {floor}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 3: Type (`4BHK`, `3BHK`) */}
        <div className="flex flex-col gap-1.5 flex-shrink-0">
          <span className="text-[9px] font-extrabold tracking-widest uppercase text-[#D4AF37]">
            Type
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {['4BHK Premium', '3BHK Grand'].map((bhk) => {
              const isSelected = selectedBhk === bhk;
              return (
                <button
                  key={bhk}
                  onClick={() => setSelectedBhk(bhk)}
                  className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#0A1128] border-[#D4AF37]'
                      : 'bg-[#132247] text-white/80 border-[#D4AF37]/20 hover:border-[#D4AF37]'
                  }`}
                >
                  {bhk}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 4: Select Unit (Sq.Ft) (`3550 | 3545 | 4150 | 4650`) */}
        <div className="flex flex-col gap-1.5 flex-shrink-0">
          <span className="text-[9px] font-extrabold tracking-widest uppercase text-[#D4AF37]">
            Select Unit (Sq.Ft)
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {[3550, 3545, 4150, 4650].map((sqft) => {
              const isSelected = selectedUnitSqft === sqft;
              return (
                <button
                  key={sqft}
                  onClick={() => {
                    setSelectedUnitSqft(sqft);
                    const matchingFlat = currentFlats.find(f => f.sqft === sqft || Math.abs(f.sqft - sqft) < 100);
                    if (matchingFlat) setSelectedFlatId(matchingFlat.id);
                  }}
                  className={`py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#0A1128] border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)]'
                      : 'bg-[#132247] text-white/80 border-[#D4AF37]/20 hover:border-[#D4AF37] hover:text-white'
                  }`}
                >
                  {sqft}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 5: Status (`Available` green dot, `Sold` red dot, `Reserved` gold dot) */}
        <div className="flex flex-col gap-1.5 flex-shrink-0">
          <span className="text-[9px] font-extrabold tracking-widest uppercase text-[#D4AF37]">
            Status Legend
          </span>
          <div className="flex items-center justify-between px-2 py-1.5 rounded-xl bg-[#132247] border border-[#D4AF37]/20 text-[10px] font-bold">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>Available</span>
            </div>
            <div className="flex items-center gap-1.5 text-rose-400">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400 shadow-[0_0_8px_#f87171]" />
              <span>Sold</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#D4AF37]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
              <span>Reserved</span>
            </div>
          </div>
        </div>

        {/* ── Slide-In Unit Inventory List (`A1, A2, A3...`) ── */}
        <div className="flex flex-col gap-2 flex-1 overflow-y-auto pr-1 border-t border-[#D4AF37]/20 pt-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-extrabold tracking-wider uppercase text-[#D4AF37]">
              Level {activeFloor} Units
            </span>
            <span className="text-[9px] font-bold text-white/60">
              {currentFlats.length} Options
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {currentFlats.map((flat) => {
              const isSelected = selectedFlatId === flat.id;
              const statusColors =
                flat.status === 'Available'
                  ? 'text-emerald-400 bg-emerald-500/20 border-emerald-500/40'
                  : flat.status === 'Sold'
                  ? 'text-rose-400 bg-rose-500/20 border-rose-500/40'
                  : 'text-[#D4AF37] bg-[#D4AF37]/20 border-[#D4AF37]/40';

              return (
                <motion.button
                  key={flat.id}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleFlatSelect(flat)}
                  className={`flex flex-col gap-1 p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#D4AF37]/30 to-[#132247] text-white border-[#D4AF37] shadow-lg scale-[1.01]'
                      : 'bg-[#132247]/60 text-white border-[#D4AF37]/20 hover:bg-[#132247] hover:border-[#D4AF37]/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-extrabold tracking-wider ${isSelected ? 'text-[#D4AF37]' : 'text-white'}`}>
                      {flat.id} — Floor {activeFloor}
                    </span>
                    <span className={`text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${isSelected ? 'bg-[#D4AF37] text-[#0A1128] border-[#D4AF37]' : statusColors}`}>
                      {flat.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] mt-0.5 text-white/80 font-semibold">
                    <span>{flat.bhk}</span>
                    <span className="text-[#D4AF37] font-extrabold">{flat.sqft.toLocaleString()} Sq.Ft</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
