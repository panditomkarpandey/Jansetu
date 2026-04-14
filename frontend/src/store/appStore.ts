import { create } from 'zustand';
import { Complaint, ComplaintStats } from '../types';

interface AppState {
  // Complaints
  complaints: Complaint[];
  complaintsLoading: boolean;
  complaintsError: string | null;
  stats: ComplaintStats | null;
  setComplaints: (complaints: Complaint[]) => void;
  setComplaintsLoading: (loading: boolean) => void;
  setComplaintsError: (error: string | null) => void;
  setStats: (stats: ComplaintStats) => void;

  // Location
  userLocation: { lat: number; lng: number } | null;
  setUserLocation: (loc: { lat: number; lng: number } | null) => void;

  // Filters
  filters: {
    district: string;
    category: string;
    status: string;
    state: string;
  };
  setFilter: (key: string, value: string) => void;
  clearFilters: () => void;

  // UI
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  complaints: [],
  complaintsLoading: false,
  complaintsError: null,
  stats: null,

  setComplaints: (complaints) => set({ complaints }),
  setComplaintsLoading: (loading) => set({ complaintsLoading: loading }),
  setComplaintsError: (error) => set({ complaintsError: error }),
  setStats: (stats) => set({ stats }),

  userLocation: null,
  setUserLocation: (userLocation) => set({ userLocation }),

  filters: { district: '', category: '', status: '', state: '' },
  setFilter: (key, value) =>
    set((state) => ({ filters: { ...state.filters, [key]: value } })),
  clearFilters: () =>
    set({ filters: { district: '', category: '', status: '', state: '' } }),

  sidebarOpen: false,
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
}));
