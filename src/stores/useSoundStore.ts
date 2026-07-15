import { create } from 'zustand';
import { audioManager } from '../utils/audio';

interface SoundState {
  isPlaying: boolean;
  currentSoundName: string;
  masterVolume: number;
  henshinVolume: number;
  finisherVolume: number;

  play: (filePath: string, name: string, category?: string) => Promise<void>;
  stop: () => void;
  setMasterVolume: (vol: number) => void;
  setHenshinVolume: (vol: number) => void;
  setFinisherVolume: (vol: number) => void;
}

export const useSoundStore = create<SoundState>((set, get) => ({
  isPlaying: false,
  currentSoundName: '',
  masterVolume: 80,
  henshinVolume: 100,
  finisherVolume: 100,

  play: async (filePath: string, name: string, category?: string) => {
    set({ isPlaying: true, currentSoundName: name });
    try {
      await audioManager.play(filePath, category);
    } finally {
      set({ isPlaying: false, currentSoundName: '' });
    }
  },

  stop: () => {
    audioManager.stop();
    set({ isPlaying: false, currentSoundName: '' });
  },

  setMasterVolume: (vol: number) => {
    audioManager.setMasterVolume(vol);
    set({ masterVolume: vol });
  },

  setHenshinVolume: (vol: number) => {
    audioManager.setHenshinVolume(vol);
    set({ henshinVolume: vol });
  },

  setFinisherVolume: (vol: number) => {
    audioManager.setFinisherVolume(vol);
    set({ finisherVolume: vol });
  },
}));
