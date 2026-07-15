import { create } from 'zustand';
import { ipcService } from '../services/ipcService';
import type { Rider, TVSeries, RiderForm, Sound, HenshinFlow } from '../types';

interface RiderState {
  tvSeries: TVSeries[];
  selectedSeries: TVSeries | null;
  selectedRider: (Rider & { forms: RiderForm[] }) | null;
  selectedForm: RiderForm | null;
  formSounds: Sound[];
  favorites: Rider[];
  recentRiders: Rider[];
  searchResults: (Rider & { series_name: string })[];
  henshinFlow: HenshinFlow | null;
  loading: boolean;

  loadTVSeries: () => Promise<void>;
  selectSeries: (series: TVSeries) => Promise<void>;
  selectRider: (riderId: string) => Promise<void>;
  selectForm: (formId: string) => Promise<void>;
  loadFavorites: () => Promise<void>;
  loadRecent: () => Promise<void>;
  toggleFavorite: (riderId: string) => Promise<boolean>;
  recordUsage: (riderId: string) => Promise<void>;
  loadHenshinFlow: (riderId: string) => Promise<void>;
  search: (query: string) => Promise<void>;
  filterByEra: (era: string) => Promise<void>;
}

export const useRiderStore = create<RiderState>((set, get) => ({
  tvSeries: [],
  selectedSeries: null,
  selectedRider: null,
  selectedForm: null,
  formSounds: [],
  favorites: [],
  recentRiders: [],
  searchResults: [],
  henshinFlow: null,
  loading: false,

  loadTVSeries: async () => {
    set({ loading: true });
    try {
      const series = await ipcService.getTVSeries();
      set({ tvSeries: series, loading: false });
      if (series.length > 0 && !get().selectedSeries) {
        get().selectSeries(series[0]);
      }
    } catch (err) {
      console.error('Failed to load TV series:', err);
      set({ loading: false });
    }
  },

  selectSeries: async (series: TVSeries) => {
    set({ selectedSeries: series, selectedRider: null, selectedForm: null, formSounds: [] });
  },

  selectRider: async (riderId: string) => {
    try {
      const rider = await ipcService.getRiderById(riderId);
      set({ selectedRider: rider, selectedForm: null, formSounds: [] });
      if (rider?.forms && rider.forms.length > 0) {
        const baseForm = rider.forms.find(f => f.is_base_form) || rider.forms[0];
        get().selectForm(baseForm.id);
      }
    } catch (err) {
      console.error('Failed to load rider:', err);
    }
  },

  selectForm: async (formId: string) => {
    const rider = get().selectedRider;
    if (!rider) return;
    const form = rider.forms?.find(f => f.id === formId) || null;
    set({ selectedForm: form });
    if (form) {
      try {
        const sounds = await ipcService.getRiderSounds(form.id);
        set({ formSounds: sounds });
      } catch (err) {
        console.error('Failed to load sounds:', err);
      }
    }
  },

  loadFavorites: async () => {
    try {
      const favs = await ipcService.getFavoriteRiders();
      set({ favorites: favs });
    } catch (err) {
      console.error('Failed to load favorites:', err);
    }
  },

  loadRecent: async () => {
    try {
      const recent = await ipcService.getRecentRiders(10);
      set({ recentRiders: recent });
    } catch (err) {
      console.error('Failed to load recent riders:', err);
    }
  },

  toggleFavorite: async (riderId: string) => {
    try {
      const isFav = await ipcService.toggleFavorite(riderId);
      await get().loadFavorites();
      // Refresh selected rider
      const rider = get().selectedRider;
      if (rider && rider.id === riderId) {
        const refreshed = await ipcService.getRiderById(riderId);
        set({ selectedRider: refreshed });
      }
      return isFav;
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
      return false;
    }
  },

  recordUsage: async (riderId: string) => {
    try {
      await ipcService.recordRiderUsage(riderId);
      await get().loadRecent();
    } catch (err) {
      console.error('Failed to record usage:', err);
    }
  },

  loadHenshinFlow: async (riderId: string) => {
    try {
      const flow = await ipcService.getHenshinFlow(riderId);
      set({ henshinFlow: flow });
    } catch (err) {
      console.error('Failed to load henshin flow:', err);
    }
  },

  search: async (query: string) => {
    if (!query.trim()) {
      set({ searchResults: [] });
      return;
    }
    try {
      const results = await ipcService.searchRiders(query);
      set({ searchResults: results });
    } catch (err) {
      console.error('Search failed:', err);
    }
  },

  filterByEra: async (era: string) => {
    try {
      const results = await ipcService.getRidersByEra(era);
      set({ searchResults: results });
    } catch (err) {
      console.error('Filter by era failed:', err);
    }
  },
}));
