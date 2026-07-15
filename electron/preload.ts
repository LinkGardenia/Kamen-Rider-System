import { contextBridge, ipcRenderer } from 'electron';

const electronAPI = {
  // Rider APIs
  getTVSeries: () => ipcRenderer.invoke('riders:getTVSeries'),
  getTVSeriesById: (id: string) => ipcRenderer.invoke('riders:getTVSeriesById', id),
  getRidersBySeries: (seriesId: string) => ipcRenderer.invoke('riders:getRidersBySeries', seriesId),
  getRiderById: (id: string) => ipcRenderer.invoke('riders:getRiderById', id),
  getRiderForms: (riderId: string) => ipcRenderer.invoke('riders:getRiderForms', riderId),
  getRiderSounds: (formId: string) => ipcRenderer.invoke('riders:getRiderSounds', formId),
  getFavoriteRiders: () => ipcRenderer.invoke('riders:getFavoriteRiders'),
  getRecentRiders: (limit?: number) => ipcRenderer.invoke('riders:getRecentRiders', limit),
  toggleFavorite: (riderId: string) => ipcRenderer.invoke('riders:toggleFavorite', riderId),
  recordRiderUsage: (riderId: string) => ipcRenderer.invoke('riders:recordRiderUsage', riderId),
  getHenshinFlow: (riderId: string) => ipcRenderer.invoke('riders:getHenshinFlow', riderId),
  searchRiders: (query: string) => ipcRenderer.invoke('riders:searchRiders', query),
  getRidersByEra: (era: string) => ipcRenderer.invoke('riders:getRidersByEra', era),

  // Sound APIs
  playSound: (filePath: string) => ipcRenderer.invoke('sound:play', filePath),
  stopSound: () => ipcRenderer.invoke('sound:stop'),
  getSoundVolume: () => ipcRenderer.invoke('sound:getVolume'),
  setSoundVolume: (volume: number) => ipcRenderer.invoke('sound:setVolume', volume),

  // Settings APIs
  getSetting: (key: string) => ipcRenderer.invoke('settings:get', key),
  setSetting: (key: string, value: string) => ipcRenderer.invoke('settings:set', key, value),
  getAllSettings: () => ipcRenderer.invoke('settings:getAll'),

  // Download APIs
  downloadStart: (task: any) => ipcRenderer.invoke('download:start', task),
  downloadPause: (taskId: string) => ipcRenderer.invoke('download:pause', taskId),
  downloadResume: (taskId: string) => ipcRenderer.invoke('download:resume', taskId),
  downloadCancel: (taskId: string) => ipcRenderer.invoke('download:cancel', taskId),
  downloadGetProgress: () => ipcRenderer.invoke('download:getProgress'),

  // File dialog
  selectAudioFile: () => ipcRenderer.invoke('dialog:selectAudioFile'),
  selectDirectory: () => ipcRenderer.invoke('dialog:selectDirectory'),

  // App
  getAppVersion: () => ipcRenderer.invoke('app:getVersion'),
  minimizeToTray: () => ipcRenderer.invoke('app:minimizeToTray'),
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);

export type ElectronAPI = typeof electronAPI;
