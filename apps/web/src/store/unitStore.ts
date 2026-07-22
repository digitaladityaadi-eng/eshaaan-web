/**
 * unitStore.ts — Zustand global state
 * Bridges: App shell navigation (8-module left menu), time-of-day toggle,
 * tower/floor/unit selection, Master Plan layer, and lead capture.
 */
'use client';

import { create } from 'zustand';

export interface LiveUnit {
  id: string;
  unit_code: string;
  bhk_type: string;
  price: number;
  status: 'available' | 'sold' | 'fast_selling';
  mesh_id: string;
  floor: number;
  tower_id: string;
  carpet_area_sqft: number;
  balcony_area_sqft: number;
  bua_sqft: number;
  terrace_area_sqft: number;
  facing_pond: boolean;
  facing_river: boolean;
  facing_angular_river: boolean;
  facing_south: boolean;
  description: string;
}

/** Active module identifiers for the left menu router */
export type ActiveModule =
  | 'home'
  | 'masterplan'
  | 'towers'
  | 'gallery'
  | 'locationmap'
  | 'constupdates'
  | 'emi'
  | 'enquiry';

/** Time-of-day for background crossfade */
export type TimeOfDay = 'morning' | 'afternoon' | 'evening';

/** Tower selection */
export type TowerId = 'T1' | 'T2' | 'T3';

/** Master Plan layer */
export type MasterPlanLayer = 'ground' | 'podium' | 'terrace';

interface UnitStore {
  // ── Navigation (8-module router) ──
  activeModule: ActiveModule;
  setActiveModule: (module: ActiveModule) => void;

  // ── Time of Day ──
  timeOfDay: TimeOfDay;
  setTimeOfDay: (time: TimeOfDay) => void;

  // ── Master Plan ──
  masterPlanLayer: MasterPlanLayer;
  setMasterPlanLayer: (layer: MasterPlanLayer) => void;

  // ── Tower / Floor / Unit Selection ──
  selectedTower: TowerId;
  setSelectedTower: (tower: TowerId) => void;

  selectedFloor: number | null;
  setSelectedFloor: (floor: number | null) => void;

  selectedOrientation: string;
  setSelectedOrientation: (orientation: string) => void;

  selectedBhk: string;
  setSelectedBhk: (bhk: string) => void;

  selectedUnitSqft: number | null;
  setSelectedUnitSqft: (sqft: number | null) => void;

  selectedFlatId: string | null;
  setSelectedFlatId: (flatId: string | null) => void;

  selectedStatus: string;
  setSelectedStatus: (status: string) => void;

  // ── Unit & Lead State ──
  selectedUnit: LiveUnit | null;
  isLeadFormOpen: boolean;
  setSelectedUnit: (unit: LiveUnit | null) => void;
  openLeadForm: () => void;
  closeLeadForm: () => void;
  resetFilters: () => void;
}

export const useUnitStore = create<UnitStore>((set) => ({
  // ── Navigation ──
  activeModule: 'home',
  setActiveModule: (module) => set({ activeModule: module }),

  // ── Time of Day ──
  timeOfDay: 'morning',
  setTimeOfDay: (time) => set({ timeOfDay: time }),

  // ── Master Plan ──
  masterPlanLayer: 'ground',
  setMasterPlanLayer: (layer) => set({ masterPlanLayer: layer }),

  // ── Tower / Floor / Unit Selection ──
  selectedTower: 'T1',
  setSelectedTower: (tower) => set({ selectedTower: tower, selectedFloor: 4, selectedFlatId: null }),

  selectedFloor: 4,
  setSelectedFloor: (floor) => set({ selectedFloor: floor }),

  selectedOrientation: 'All Orientations',
  setSelectedOrientation: (orientation) => set({ selectedOrientation: orientation }),

  selectedBhk: '4BHK',
  setSelectedBhk: (bhk) => set({ selectedBhk: bhk }),

  selectedUnitSqft: null,
  setSelectedUnitSqft: (sqft) => set({ selectedUnitSqft: sqft }),

  selectedFlatId: null,
  setSelectedFlatId: (flatId) => set({ selectedFlatId: flatId }),

  selectedStatus: 'Available',
  setSelectedStatus: (status) => set({ selectedStatus: status }),

  // ── Unit & Lead State ──
  selectedUnit: null,
  isLeadFormOpen: false,

  setSelectedUnit: (unit) => set({ selectedUnit: unit }),

  openLeadForm: () => set({ isLeadFormOpen: true }),

  closeLeadForm: () => set({ isLeadFormOpen: false }),

  resetFilters: () =>
    set({
      selectedFloor: 4,
      selectedFlatId: null,
      selectedOrientation: 'All Orientations',
      selectedBhk: '4BHK',
      selectedUnitSqft: null,
      selectedStatus: 'Available',
    }),
}));
