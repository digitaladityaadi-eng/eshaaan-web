/**
 * unitStore.ts — Zustand global state
 * Bridges: App shell navigation (10-module left menu), time-of-day toggle,
 * tower/floor/unit selection, 2D/3D cutaway state, 360° walkthrough room jumping,
 * and lead capture.
 * Per AGENTS.md rule 4: 3D interactivity state lives here.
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
  | 'apartment360'
  | 'amenities'
  | 'locationmap'
  | 'constupdates'
  | 'emi'
  | 'enquiry';

/** Time-of-day for background crossfade */
export type TimeOfDay = 'morning' | 'afternoon' | 'evening';

/** Tower selection */
export type TowerId = 'T1' | 'T2' | 'T3';

/** View Mode for bottom right switcher on Towers tab */
export type ViewMode = 'PLANS' | '360';

/** Master Plan layer */
export type MasterPlanLayer = 'ground' | 'podium' | 'terrace';

interface UnitStore {
  // ── Navigation (10-module router) ──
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

  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // ── Zone 3D (Flat Details & Specifications) ──
  layoutViewType: '2D' | '3D';
  setLayoutViewType: (type: '2D' | '3D') => void;

  isSpecificationsOpen: boolean;
  setSpecificationsOpen: (open: boolean) => void;

  // ── Interior 360 Walkthrough Room State ──
  selectedRoomId: string;
  setSelectedRoomId: (roomId: string) => void;

  // ── Preserved Unit & Lead State ──
  selectedUnit: LiveUnit | null;
  hoveredMeshId: string | null;
  isSidebarOpen: boolean;
  isLeadFormOpen: boolean;
  setSelectedUnit: (unit: LiveUnit | null) => void;
  setHoveredMeshId: (id: string | null) => void;
  setSidebarOpen: (open: boolean) => void;
  openLeadForm: () => void;
  closeLeadForm: () => void;
  closeSidebar: () => void;
  resetFilters: () => void;
}

export const useUnitStore = create<UnitStore>((set) => ({
  // ── Navigation ──
  activeModule: 'home',
  setActiveModule: (module) =>
    set({
      activeModule: module,
      isSidebarOpen: module === 'enquiry',
    }),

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

  viewMode: 'PLANS',
  setViewMode: (mode) => set({ viewMode: mode }),

  // ── Zone 3D ──
  layoutViewType: '3D',
  setLayoutViewType: (type) => set({ layoutViewType: type }),

  isSpecificationsOpen: false,
  setSpecificationsOpen: (open) => set({ isSpecificationsOpen: open }),

  // ── Interior 360 ──
  selectedRoomId: 'living_room',
  setSelectedRoomId: (roomId) => set({ selectedRoomId: roomId }),

  // ── Preserved Unit & Lead State ──
  selectedUnit: null,
  hoveredMeshId: null,
  isSidebarOpen: false,
  isLeadFormOpen: false,

  setSelectedUnit: (unit) =>
    set({
      selectedUnit: unit,
      isSidebarOpen: unit !== null,
      isLeadFormOpen: false,
    }),

  setHoveredMeshId: (id) => set({ hoveredMeshId: id }),

  setSidebarOpen: (open) => set({ isSidebarOpen: open, selectedUnit: open ? null : null }),

  openLeadForm: () => set({ isLeadFormOpen: true }),

  closeLeadForm: () => set({ isLeadFormOpen: false }),

  closeSidebar: () =>
    set({ isSidebarOpen: false, selectedUnit: null, isLeadFormOpen: false }),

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
