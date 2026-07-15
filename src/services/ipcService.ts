// IPC Service - wraps electronAPI calls with fallback for browser dev
import type { TVSeries, Rider, RiderForm, Sound, HenshinFlow, DownloadTask } from '../types';

const isElectron = typeof window !== 'undefined' && window.electronAPI !== undefined;

function getAPI() {
  if (isElectron) return window.electronAPI;
  // Mock API for browser development
  return createMockAPI();
}

function createMockAPI() {
  console.warn('Running in browser mode - using mock API');
  const mockData = getMockData();
  return {
    getTVSeries: async () => mockData.tvSeries,
    getTVSeriesById: async (id: string) => mockData.tvSeries.find(s => s.id === id),
    getRidersBySeries: async (seriesId: string) => mockData.riders.filter(r => r.tv_series_id === seriesId),
    getRiderById: async (id: string) => mockData.riders.find(r => r.id === id),
    getRiderForms: async (riderId: string) => mockData.forms.filter(f => f.rider_id === riderId),
    getRiderSounds: async (formId: string) => mockData.sounds.filter(s => s.form_id === formId),
    getFavoriteRiders: async () => mockData.riders.filter(r => r.is_favorite),
    getRecentRiders: async (limit = 10) => mockData.riders.slice(0, limit),
    toggleFavorite: async (_riderId: string) => true,
    recordRiderUsage: async (_riderId: string) => true,
    getHenshinFlow: async (riderId: string) => ({
      riderId,
      rider: mockData.riders.find(r => r.id === riderId) || null,
      steps: mockData.henshinSteps.filter(s => s.rider_id === riderId),
    }),
    searchRiders: async (query: string) =>
      mockData.riders.filter(r => r.name.includes(query) || r.name_jp.includes(query)),
    getRidersByEra: async (_era: string) => mockData.riders,
    playSound: async () => ({ success: true, path: '' }),
    stopSound: async () => ({ success: true }),
    getSoundVolume: async () => 0.8,
    setSoundVolume: async (v: number) => v,
    getSetting: async (_key: string) => 'zero-one',
    setSetting: async () => true,
    getAllSettings: async () => ({ theme: 'zero-one' }),
    downloadStart: async () => ({ id: '', url: '', fileName: '', totalSize: 0, downloadedSize: 0, status: 'completed' as const, createdAt: 0, updatedAt: 0 }),
    downloadPause: async () => null,
    downloadResume: async () => null,
    downloadCancel: async () => null,
    downloadGetProgress: async () => [],
    selectAudioFile: async () => [],
    selectDirectory: async () => null,
    getAppVersion: async () => '1.0.0-dev',
  };
}

// Mock data for browser dev
function getMockData() {
  return {
    tvSeries: [] as TVSeries[],
    riders: [] as Rider[],
    forms: [] as RiderForm[],
    sounds: [] as Sound[],
    henshinSteps: [] as any[],
  };
}

export const ipcService = {
  getTVSeries: () => getAPI().getTVSeries(),
  getTVSeriesById: (id: string) => getAPI().getTVSeriesById(id),
  getRidersBySeries: (seriesId: string) => getAPI().getRidersBySeries(seriesId),
  getRiderById: (id: string) => getAPI().getRiderById(id),
  getRiderForms: (riderId: string) => getAPI().getRiderForms(riderId),
  getRiderSounds: (formId: string) => getAPI().getRiderSounds(formId),
  getFavoriteRiders: () => getAPI().getFavoriteRiders(),
  getRecentRiders: (limit?: number) => getAPI().getRecentRiders(limit),
  toggleFavorite: (riderId: string) => getAPI().toggleFavorite(riderId),
  recordRiderUsage: (riderId: string) => getAPI().recordRiderUsage(riderId),
  getHenshinFlow: (riderId: string) => getAPI().getHenshinFlow(riderId),
  searchRiders: (query: string) => getAPI().searchRiders(query),
  getRidersByEra: (era: string) => getAPI().getRidersByEra(era),
  playSound: (filePath: string) => getAPI().playSound(filePath),
  stopSound: () => getAPI().stopSound(),
  getSoundVolume: () => getAPI().getSoundVolume(),
  setSoundVolume: (volume: number) => getAPI().setSoundVolume(volume),
  getSetting: (key: string): Promise<string | null> => getAPI().getSetting(key),
  setSetting: (key: string, value: string) => getAPI().setSetting(key, value),
  getAllSettings: () => getAPI().getAllSettings(),
  downloadStart: (task: Partial<DownloadTask>) => getAPI().downloadStart(task),
  downloadPause: (taskId: string) => getAPI().downloadPause(taskId),
  downloadResume: (taskId: string) => getAPI().downloadResume(taskId),
  downloadCancel: (taskId: string) => getAPI().downloadCancel(taskId),
  downloadGetProgress: () => getAPI().downloadGetProgress(),
  selectAudioFile: () => getAPI().selectAudioFile(),
  selectDirectory: () => getAPI().selectDirectory(),
  getAppVersion: () => getAPI().getAppVersion(),
};
