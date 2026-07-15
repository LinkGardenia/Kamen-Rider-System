import React from 'react';
import { useSoundStore } from '../../stores/useSoundStore';
import type { Sound, SoundCategory } from '../../types';
import { SOUND_CATEGORY_CONFIG } from '../../types';

interface SoundButtonProps {
  sound: Sound;
  compact?: boolean;
}

const SoundButton: React.FC<SoundButtonProps> = ({ sound, compact = false }) => {
  const { isPlaying, currentSoundName, play, stop } = useSoundStore();
  const isThisPlaying = isPlaying && currentSoundName === sound.id;
  const categoryConfig = SOUND_CATEGORY_CONFIG[sound.category as SoundCategory];

  const handlePlay = () => {
    if (isThisPlaying) {
      stop();
    } else {
      play(sound.file_path, sound.id, sound.category);
    }
  };

  if (compact) {
    return (
      <button
        onClick={handlePlay}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs transition-all ${
          isThisPlaying
            ? 'bg-accent-primary/20 text-accent-primary border border-accent-primary'
            : 'bg-bg-primary/50 text-text-secondary border border-border-color hover:border-accent-primary hover:text-text-primary'
        }`}
      >
        <span>{categoryConfig.icon}</span>
        <span>{isThisPlaying ? '⏸ 停止' : '▶ 播放'}</span>
      </button>
    );
  }

  return (
    <div
      className={`flex items-center justify-between p-3 rounded-lg transition-all cursor-pointer ${
        isThisPlaying
          ? 'bg-accent-primary/10 border border-accent-primary'
          : 'bg-bg-primary/30 border border-border-color hover:border-accent-primary/50'
      }`}
      onClick={handlePlay}
    >
      <div className="flex items-center gap-3">
        <span className="text-lg">{categoryConfig.icon}</span>
        <div>
          <div className="text-sm font-semibold text-text-primary">{sound.name}</div>
          <div className="flex gap-2 text-[10px]">
            <span style={{ color: categoryConfig.color }}>{categoryConfig.label}</span>
            {sound.duration > 0 && (
              <span className="text-text-secondary">{sound.duration.toFixed(1)}s</span>
            )}
          </div>
        </div>
      </div>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
        isThisPlaying
          ? 'bg-accent-primary text-bg-primary animate-pulse'
          : 'bg-bg-secondary text-text-secondary group-hover:text-accent-primary'
      }`}>
        {isThisPlaying ? '⏸' : '▶'}
      </div>
    </div>
  );
};

export default SoundButton;
