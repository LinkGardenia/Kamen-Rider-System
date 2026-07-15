// ==========================================
// Core Type Definitions for Kamen Rider System
// ==========================================

export type Era = 'showa' | 'heisei' | 'reiwa';

export interface TVSeries {
  id: string;
  name: string;
  name_jp: string;
  year: number;
  era: Era;
  episode_count: number;
  cover_image: string;
  description: string;
  sort_order: number;
}

export interface Rider {
  id: string;
  name: string;
  name_jp: string;
  alter_ego: string;
  tv_series_id: string;
  is_favorite: boolean;
  last_used_at: number;
  use_count: number;
  portrait_image: string;
  sort_order: number;
  series_name?: string;
  forms?: RiderForm[];
}

export interface RiderForm {
  id: string;
  rider_id: string;
  name: string;
  name_jp: string;
  is_base_form: boolean;
  sort_order: number;
  portrait_image: string;
  sounds?: Sound[];
}

export type SoundCategory = 'henshin' | 'finisher' | 'form_change' | 'weapon' | 'other';

export interface Sound {
  id: string;
  form_id: string;
  name: string;
  category: SoundCategory;
  file_path: string;
  duration: number;
  source: string;
  download_url: string | null;
  download_status: 'not_downloaded' | 'downloading' | 'downloaded';
  tags: string;
}

export type HenshinStepType = 'click' | 'long_press' | 'swipe' | 'auto' | 'choice';

export interface HenshinStep {
  id: number;
  rider_id: string;
  step_order: number;
  step_type: HenshinStepType;
  label: string;
  sound_id: string | null;
  image_url: string | null;
  animation: string | null;
  wait_for_user_action: boolean;
  auto_advance_ms: number | null;
  config_json: string | null;
}

export interface HenshinFlow {
  riderId: string;
  rider: Rider | null;
  steps: HenshinStep[];
}

export type ThemeId = 'zero-one' | 'saber' | 'decade' | 'w' | 'ooo' | 'build' | 'geats' | 'showa';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  inspiration: string;
  primaryColor: string;
  description: string;
}

export interface DownloadTask {
  id: string;
  soundId?: string;
  url: string;
  fileName: string;
  totalSize: number;
  downloadedSize: number;
  status: 'pending' | 'downloading' | 'paused' | 'completed' | 'cancelled' | 'error';
  createdAt: number;
  updatedAt: number;
}

export interface AppSettings {
  theme: string;
  accent_color: string;
  animation_intensity: string;
  master_volume: string;
  henshin_volume: string;
  finisher_volume: string;
  language: string;
  auto_start: string;
  minimize_to_tray: string;
  sound_path: string;
  [key: string]: string;
}

// Sound category display configuration
export const SOUND_CATEGORY_CONFIG: Record<SoundCategory, { label: string; color: string; icon: string }> = {
  henshin: { label: '变身音', color: '#FF3860', icon: '🔴' },
  finisher: { label: '必杀技', color: '#00D2FF', icon: '🔵' },
  form_change: { label: '形态切换', color: '#23D160', icon: '🟢' },
  weapon: { label: '武器音效', color: '#FFD700', icon: '🟡' },
  other: { label: '其他', color: '#B86BFF', icon: '🟣' },
};

// Theme definitions
export const THEMES: ThemeConfig[] = [
  { id: 'zero-one', name: 'Zero-One 霓虹', inspiration: '假面骑士01', primaryColor: '#00FFCC', description: '科幻霓虹、电路板、科技感' },
  { id: 'saber', name: 'Saber 烈焰', inspiration: '假面骑士Saber', primaryColor: '#FF4500', description: '火焰纹章、书本翻页、炽热感' },
  { id: 'decade', name: 'Decade 品红', inspiration: '假面骑士Decade', primaryColor: '#FF00FF', description: '条形码、卡片穿插、破坏者风格' },
  { id: 'w', name: 'W 双色', inspiration: '假面骑士W', primaryColor: '#00FF00', description: '双色分割、疾风王牌、半身设计' },
  { id: 'ooo', name: 'OOO 欲望', inspiration: '假面骑士OOO', primaryColor: '#FFD700', description: '奖牌旋转、欲望硬币、老虎机风' },
  { id: 'build', name: 'Build 实验', inspiration: '假面骑士Build', primaryColor: '#FF0000', description: '实验瓶、数学公式、红蓝双色' },
  { id: 'geats', name: 'Geats 欲望', inspiration: '假面骑士Geats', primaryColor: '#FFFFFF', description: '大逃杀、欲望驱动器、简洁白' },
  { id: 'showa', name: '暗黑昭和', inspiration: '昭和骑士', primaryColor: '#CC0000', description: '复古、沉重、经典风格' },
];

// Era display configuration
export const ERA_CONFIG: Record<Era, { label: string; color: string }> = {
  showa: { label: '昭和', color: '#CC0000' },
  heisei: { label: '平成', color: '#FFD700' },
  reiwa: { label: '令和', color: '#00FFCC' },
};

// Window type declaration for electronAPI
declare global {
  interface Window {
    electronAPI: {
      getTVSeries: () => Promise<TVSeries[]>;
      getTVSeriesById: (id: string) => Promise<TVSeries>;
      getRidersBySeries: (seriesId: string) => Promise<Rider[]>;
      getRiderById: (id: string) => Promise<Rider & { forms: RiderForm[] }>;
      getRiderForms: (riderId: string) => Promise<RiderForm[]>;
      getRiderSounds: (formId: string) => Promise<Sound[]>;
      getFavoriteRiders: () => Promise<Rider[]>;
      getRecentRiders: (limit?: number) => Promise<Rider[]>;
      toggleFavorite: (riderId: string) => Promise<boolean>;
      recordRiderUsage: (riderId: string) => Promise<boolean>;
      getHenshinFlow: (riderId: string) => Promise<HenshinFlow>;
      searchRiders: (query: string) => Promise<(Rider & { series_name: string })[]>;
      getRidersByEra: (era: string) => Promise<(Rider & { series_name: string })[]>;
      playSound: (filePath: string) => Promise<{ success: boolean; path: string; error?: string }>;
      stopSound: () => Promise<{ success: boolean }>;
      getSoundVolume: () => Promise<number>;
      setSoundVolume: (volume: number) => Promise<number>;
      getSetting: (key: string) => Promise<string | null>;
      setSetting: (key: string, value: string) => Promise<boolean>;
      getAllSettings: () => Promise<Record<string, string>>;
      downloadStart: (task: Partial<DownloadTask>) => Promise<DownloadTask>;
      downloadPause: (taskId: string) => Promise<DownloadTask | null>;
      downloadResume: (taskId: string) => Promise<DownloadTask | null>;
      downloadCancel: (taskId: string) => Promise<DownloadTask | null>;
      downloadGetProgress: () => Promise<DownloadTask[]>;
      selectAudioFile: () => Promise<string[]>;
      selectDirectory: () => Promise<string | null>;
      getAppVersion: () => Promise<string>;
    };
  }
}
