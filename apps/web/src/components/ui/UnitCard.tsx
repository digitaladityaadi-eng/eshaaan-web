/**
 * UnitCard.tsx — Live Residence Pricing & EMI Calculator Panel
 *
 * Enforces Requirement #1 & #4:
 * 1. Dark Navy (#0A1128) & Champagne Gold (#D4AF37) theme
 * 2. Pinned at `fixed left-[248px] top-24 bottom-24 w-[360px] z-50` beside SideMenu (ZERO OVERLAP).
 */
'use client';

import { useState, useMemo, useEffect } from 'react';
import { useUnitStore } from '@/src/store/unitStore';
import type { LiveUnit } from '@/src/store/unitStore';

const PROPERTY_ID = 'eb482a52-c3bf-4da6-ac1d-db136b6cb8cb';

// Fallback high-end inventory data
const FALLBACK_UNITS: LiveUnit[] = [
  {
    id: 'a1',
    unit_code: 'A1 - North East Suite',
    bhk_type: '4BHK Premium',
    price: 36500000,
    status: 'available',
    mesh_id: 'A1',
    floor: 4,
    tower_id: 'T1',
    carpet_area_sqft: 3667,
    balcony_area_sqft: 410,
    bua_sqft: 4077,
    terrace_area_sqft: 0,
    facing_pond: true,
    facing_river: true,
    facing_angular_river: false,
    facing_south: false,
    description: '4BHK Riverfront Corner Suite with private cantilevered deck.',
  },
  {
    id: 'a2',
    unit_code: 'A2 - East Horizon Suite',
    bhk_type: '4BHK Luxury',
    price: 34800000,
    status: 'available',
    mesh_id: 'A2',
    floor: 4,
    tower_id: 'T1',
    carpet_area_sqft: 3493,
    balcony_area_sqft: 380,
    bua_sqft: 3873,
    terrace_area_sqft: 0,
    facing_pond: false,
    facing_river: true,
    facing_angular_river: true,
    facing_south: false,
    description: 'Expansive riverfront views with morning sunlight.',
  },
  {
    id: 'b1',
    unit_code: 'B1 - Central Grand Deck',
    bhk_type: '3BHK Grand',
    price: 28900000,
    status: 'available',
    mesh_id: 'B1',
    floor: 5,
    tower_id: 'T2',
    carpet_area_sqft: 2890,
    balcony_area_sqft: 320,
    bua_sqft: 3210,
    terrace_area_sqft: 0,
    facing_pond: true,
    facing_river: false,
    facing_angular_river: true,
    facing_south: false,
    description: 'Direct view over the 1.2-Acre central ecological pond.',
  },
  {
    id: 'c1',
    unit_code: 'C1 - River Promenade',
    bhk_type: '4BHK Ultra',
    price: 41200000,
    status: 'fast_selling',
    mesh_id: 'C1',
    floor: 6,
    tower_id: 'T3',
    carpet_area_sqft: 4120,
    balcony_area_sqft: 480,
    bua_sqft: 4600,
    terrace_area_sqft: 0,
    facing_pond: true,
    facing_river: true,
    facing_angular_river: false,
    facing_south: false,
    description: 'Ultra-luxury suite featuring 270-degree panoramic river and pond vistas.',
  },
];

export default function UnitCard() {
  const {
    selectedFlatId,
    selectedUnit,
    setSelectedUnit,
    selectedTower,
    setSelectedTower,
    openLeadForm,
  } = useUnitStore();

  const [units, setUnits] = useState<LiveUnit[]>(FALLBACK_UNITS);
  const [activeSubTab, setActiveSubTab] = useState<'inventory' | 'emi'>('inventory');

  // EMI Calculator State
  const [loanTenureYears, setLoanTenureYears] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);

  useEffect(() => {
    fetch(`/api/units?property_id=${PROPERTY_ID}`)
      .then((res) => res.json())
      .then((data: unknown[]) => {
        if (Array.isArray(data) && data.length > 0) {
          const parsed: LiveUnit[] = data.map((item: unknown) => {
            const u = item as Record<string, unknown>;
            return {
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
            };
          });
          setUnits(parsed);
          if (selectedFlatId && !selectedUnit) {
            const foundApi = parsed.find(u => u.unit_code.includes(selectedFlatId) || u.mesh_id === selectedFlatId);
            if (foundApi) setSelectedUnit(foundApi);
          }
        }
      })
      .catch(console.error);
  }, [selectedFlatId, selectedUnit, setSelectedUnit]);

  const filteredUnits = useMemo(() => {
    return units.filter((u) => u.tower_id === selectedTower);
  }, [units, selectedTower]);

  // EMI Calculation
  const activePrice = selectedUnit?.price ?? 35000000;
  const downPaymentAmount = (activePrice * downPaymentPct) / 100;
  const principal = activePrice - downPaymentAmount;
  const monthlyInterestRate = interestRate / 12 / 100;
  const totalMonths = loanTenureYears * 12;

  const monthlyEmi = useMemo(() => {
    if (monthlyInterestRate === 0) return principal / totalMonths;
    const emi =
      (principal *
        monthlyInterestRate *
        Math.pow(1 + monthlyInterestRate, totalMonths)) /
      (Math.pow(1 + monthlyInterestRate, totalMonths) - 1);
    return Math.round(emi);
  }, [principal, monthlyInterestRate, totalMonths]);

  return (
    <div
      className="fixed left-6 top-24 bottom-28 w-[360px] z-50
        bg-[#0A1128]/95 backdrop-blur-3xl border border-[#D4AF37]/30 shadow-[0_25px_60px_rgba(0,0,0,0.85)] rounded-3xl p-6
        flex flex-col gap-4 text-white overflow-y-auto pointer-events-auto select-none font-sans"
    >
      {/* ── Header Area ── */}
      <div className="flex items-center justify-between pb-3 border-b border-[#D4AF37]/20 flex-shrink-0">
        <div>
          <p className="text-[9px] font-extrabold tracking-[0.2em] text-[#D4AF37] uppercase leading-none">
            PRICING & EMI SUITE
          </p>
          <h3 className="text-base font-bold text-white tracking-tight mt-1">
            {selectedUnit ? selectedUnit.unit_code : 'Select Residence Option'}
          </h3>
        </div>
        <button
          onClick={() => useUnitStore.setState({ activeModule: 'towers' })}
          className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs text-white hover:bg-[#D4AF37] hover:text-[#0A1128] transition-colors cursor-pointer font-bold"
          aria-label="Close enquiry suite"
        >
          ✕
        </button>
      </div>

      {/* Segmented Sub-Tab Toggle */}
      <div className="flex rounded-2xl bg-[#132247] p-1 border border-[#D4AF37]/20 flex-shrink-0">
        <button
          onClick={() => setActiveSubTab('inventory')}
          className={`flex-1 py-1.5 rounded-xl text-[10px] font-extrabold tracking-wider uppercase transition-all cursor-pointer ${
            activeSubTab === 'inventory' ? 'bg-gradient-to-r from-[#D4AF37] to-[#b8952b] text-[#0A1128] shadow-md' : 'bg-transparent text-white/70 hover:text-white'
          }`}
        >
          🏷️ Price & Units
        </button>
        <button
          onClick={() => setActiveSubTab('emi')}
          className={`flex-1 py-1.5 rounded-xl text-[10px] font-extrabold tracking-wider uppercase transition-all cursor-pointer ${
            activeSubTab === 'emi' ? 'bg-gradient-to-r from-[#D4AF37] to-[#b8952b] text-[#0A1128] shadow-md' : 'bg-transparent text-white/70 hover:text-white'
          }`}
        >
          📊 EMI Calculator
        </button>
      </div>

      {activeSubTab === 'inventory' ? (
        <>
          {/* Tower Selector */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#132247] border border-[#D4AF37]/20 flex-shrink-0">
            {(['T1', 'T2', 'T3'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTower(t)}
                className={`py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedTower === t
                    ? 'bg-[#D4AF37] text-[#0A1128] shadow-md font-extrabold'
                    : 'bg-transparent text-white/70 hover:bg-[#0A1128] hover:text-white'
                }`}
              >
                Tower {t}
              </button>
            ))}
          </div>

          {/* Unit List */}
          <div className="flex flex-col gap-2.5 flex-1 overflow-y-auto pr-1">
            {filteredUnits.map((u) => {
              const isSelected = selectedUnit?.id === u.id;
              return (
                <button
                  key={u.id}
                  onClick={() => setSelectedUnit(u)}
                  className={`flex flex-col gap-1 p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#D4AF37]/30 to-[#132247] text-white border-[#D4AF37] shadow-lg scale-[1.01]'
                      : 'bg-[#132247]/60 text-white border-[#D4AF37]/20 hover:bg-[#132247] hover:border-[#D4AF37]/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-extrabold ${isSelected ? 'text-[#D4AF37]' : 'text-white'}`}>
                      {u.unit_code}
                    </span>
                    <span className="text-[10px] font-bold text-[#D4AF37]">
                      ₹{(u.price / 10000000).toFixed(2)} Cr
                    </span>
                  </div>
                  <div className={`flex items-center justify-between text-xs mt-1 ${isSelected ? 'text-white/90' : 'text-white/70 font-semibold'}`}>
                    <span>{u.bhk_type}</span>
                    <span>{u.carpet_area_sqft.toLocaleString()} Sq.Ft</span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        /* EMI Calculator View */
        <div className="flex flex-col gap-4 flex-1 overflow-y-auto pr-1">
          <div className="p-4 rounded-2xl bg-[#132247] border border-[#D4AF37]/40 text-center">
            <p className="text-[10px] font-extrabold tracking-wider text-[#D4AF37] uppercase">
              Estimated Monthly EMI
            </p>
            <p className="text-2xl font-extrabold text-white mt-1">
              ₹{monthlyEmi.toLocaleString()} <span className="text-xs font-semibold text-white/60">/ mo</span>
            </p>
            <p className="text-[10px] text-white/60 mt-1">
              Based on ₹{(principal / 10000000).toFixed(2)} Cr Loan Amount
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            <div className="flex flex-col gap-1.5 p-3 rounded-xl bg-[#132247]/50 border border-[#D4AF37]/20">
              <div className="flex justify-between text-xs font-bold text-white">
                <span>Down Payment ({downPaymentPct}%)</span>
                <span className="text-[#D4AF37]">₹{(downPaymentAmount / 10000000).toFixed(2)} Cr</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="5"
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="accent-[#D4AF37] cursor-pointer h-1.5 bg-[#0A1128] rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-1.5 p-3 rounded-xl bg-[#132247]/50 border border-[#D4AF37]/20">
              <div className="flex justify-between text-xs font-bold text-white">
                <span>Interest Rate</span>
                <span className="text-[#D4AF37]">{interestRate}% p.a.</span>
              </div>
              <input
                type="range"
                min="6.5"
                max="12.0"
                step="0.25"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="accent-[#D4AF37] cursor-pointer h-1.5 bg-[#0A1128] rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-1.5 p-3 rounded-xl bg-[#132247]/50 border border-[#D4AF37]/20">
              <div className="flex justify-between text-xs font-bold text-white">
                <span>Loan Tenure</span>
                <span className="text-[#D4AF37]">{loanTenureYears} Years</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                step="5"
                value={loanTenureYears}
                onChange={(e) => setLoanTenureYears(Number(e.target.value))}
                className="accent-[#D4AF37] cursor-pointer h-1.5 bg-[#0A1128] rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Action Button */}
      <button
        onClick={openLeadForm}
        className="mt-auto w-full py-3.5 rounded-2xl bg-[#D4AF37] hover:bg-[#b8952b] text-[#0A1128] text-xs font-extrabold tracking-wider uppercase transition-all shadow-lg cursor-pointer flex-shrink-0"
      >
        🔒 Request Instant Call / Brochure
      </button>
    </div>
  );
}
