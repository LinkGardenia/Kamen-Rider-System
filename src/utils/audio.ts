import { Howl } from 'howler';

class AudioManager {
  private currentSound: Howl | null = null;
  private masterVolume: number = 0.8;
  private henshinVolume: number = 1.0;
  private finisherVolume: number = 1.0;

  play(filePath: string, category?: string): Promise<void> {
    return new Promise((resolve, reject) => {
      // Stop current sound
      this.stop();

      // Determine volume based on category
      let volume = this.masterVolume;
      if (category === 'henshin') volume *= this.henshinVolume;
      else if (category === 'finisher') volume *= this.finisherVolume;

      this.currentSound = new Howl({
        src: [filePath],
        volume: volume,
        html5: true,
        onend: () => {
          resolve();
        },
        onloaderror: (_id: number, err: unknown) => {
          console.warn('Sound load error:', err);
          resolve(); // Resolve anyway - sound file may not exist
        },
        onplayerror: (_id: number, err: unknown) => {
          console.warn('Sound play error:', err);
          resolve();
        }
      });

      this.currentSound.play();
    });
  }

  stop(): void {
    if (this.currentSound) {
      this.currentSound.stop();
      this.currentSound.unload();
      this.currentSound = null;
    }
  }

  setMasterVolume(vol: number): void {
    this.masterVolume = Math.max(0, Math.min(1, vol / 100));
  }

  setHenshinVolume(vol: number): void {
    this.henshinVolume = Math.max(0, Math.min(1, vol / 100));
  }

  setFinisherVolume(vol: number): void {
    this.finisherVolume = Math.max(0, Math.min(1, vol / 100));
  }

  getMasterVolume(): number {
    return this.masterVolume * 100;
  }
}

export const audioManager = new AudioManager();
