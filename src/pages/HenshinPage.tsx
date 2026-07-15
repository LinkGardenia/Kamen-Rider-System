import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRiderStore } from '../stores/useRiderStore';
import { useSoundStore } from '../stores/useSoundStore';
import type { HenshinStep } from '../types';

const HenshinPage: React.FC = () => {
  const { riderId } = useParams<{ riderId: string }>();
  const navigate = useNavigate();
  const { selectedRider, henshinFlow, loadHenshinFlow, selectRider, recordUsage } = useRiderStore();
  const { play, stop } = useSoundStore();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string }>>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (riderId) {
      loadHenshinFlow(riderId);
      selectRider(riderId);
    }
    return () => {
      stop();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [riderId]);

  const steps = henshinFlow?.steps || [];
  const currentStep: HenshinStep | undefined = steps[currentStepIndex];
  const totalSteps = steps.length;

  const spawnParticles = () => {
    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: Math.random() > 0.5 ? 'var(--accent-primary)' : 'var(--accent-secondary)',
    }));
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 3000);
  };

  const executeStep = useCallback(async (step: HenshinStep) => {
    setIsAnimating(true);
    spawnParticles();

    // Play sound if associated
    if (step.sound_id) {
      const { ipcService } = await import('../services/ipcService');
      const sounds = selectedRider?.forms?.[0]?.id
        ? await ipcService.getRiderSounds(selectedRider.forms[0].id)
        : [];
      const sound = sounds.find(s => s.id === step.sound_id);
      if (sound) {
        play(sound.file_path, sound.id, sound.category);
      }
    }

    // Handle auto-advance
    if (!step.wait_for_user_action && step.auto_advance_ms) {
      timerRef.current = setTimeout(() => {
        advanceStep();
      }, step.auto_advance_ms);
    }

    setIsAnimating(false);
  }, [selectedRider, play]);

  const advanceStep = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    if (currentStepIndex + 1 < totalSteps) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      setIsComplete(true);
      if (riderId) {
        recordUsage(riderId);
      }
    }
  }, [currentStepIndex, totalSteps, riderId, recordUsage]);

  // Execute current step when it changes
  useEffect(() => {
    if (currentStep && !isComplete) {
      executeStep(currentStep);
    }
  }, [currentStepIndex, isComplete]);

  const handleUserAction = () => {
    if (currentStep?.wait_for_user_action) {
      advanceStep();
    }
  };

  const handleLongPress = () => {
    // Quick henshin: skip to last step
    setIsComplete(true);
    if (riderId) recordUsage(riderId);
    stop();
  };

  const getAnimationClass = (animation: string | null): string => {
    switch (animation) {
      case 'key-press': return 'animate-pulse';
      case 'scanning': return 'animate-pulse';
      case 'insert-key': return 'animate-bounce';
      case 'henshin-complete': return 'animate-pulse-glow';
      case 'draw-sword': return 'animate-bounce';
      case 'fire-slash': return 'animate-pulse';
      case 'press-belt': return 'animate-pulse';
      case 'windmill': return 'animate-spin';
      case 'insert-memory': return 'animate-bounce';
      case 'close-driver': return 'animate-pulse';
      default: return '';
    }
  };

  const getStepIcon = (type: string): string => {
    switch (type) {
      case 'click': return '👆';
      case 'long_press': return '🖐';
      case 'swipe': return '👈';
      case 'auto': return '⏳';
      case 'choice': return '🎯';
      default: return '⚡';
    }
  };

  // Completion screen
  if (isComplete) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-bg-primary circuit-bg overflow-hidden"
           style={{ background: 'var(--bg-primary)' }}>
        {/* Particles */}
        {particles.map(p => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              backgroundColor: p.color,
            }}
          />
        ))}

        <div className="text-center animate-fade-in z-10">
          <div className="text-8xl mb-6 animate-float">⚡</div>
          <h1 className="text-4xl font-tech font-black text-accent-primary mb-4 henshin-pulse">
            HENSHIN COMPLETE!
          </h1>
          <h2 className="text-2xl font-tech text-text-primary mb-2">
            {selectedRider?.name || '假面骑士'}
          </h2>
          <p className="text-lg text-accent-secondary font-tech mb-8">变身完成!</p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="neon-button px-8 py-3 text-lg font-tech"
            >
              返回首页
            </button>
            <button
              onClick={() => {
                setCurrentStepIndex(0);
                setIsComplete(false);
              }}
              className="px-8 py-3 rounded-lg border border-accent-primary text-accent-primary font-tech text-lg
                         hover:bg-accent-primary/10 transition-all"
            >
              再次变身
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentStep) {
    return (
      <div className="h-full flex items-center justify-center bg-bg-primary">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-pulse">⚡</div>
          <p className="text-text-secondary font-tech">准备变身...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-bg-primary circuit-bg overflow-hidden">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-border-color bg-bg-secondary/50 backdrop-blur-sm">
        <button
          onClick={() => { stop(); navigate('/'); }}
          className="text-text-secondary hover:text-text-primary transition-colors"
        >
          ← 取消变身
        </button>
        <div className="text-center">
          <h2 className="font-tech text-sm text-accent-primary">
            {selectedRider?.name || 'Loading...'}
          </h2>
        </div>
        <div className="text-text-secondary text-sm font-tech">
          {currentStepIndex + 1} / {totalSteps}
        </div>
      </div>

      {/* Main area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
        {/* Particles */}
        {particles.map(p => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              backgroundColor: p.color,
            }}
          />
        ))}

        {/* Rider portrait placeholder */}
        <div className={`w-56 h-72 mb-8 rounded-2xl bg-bg-secondary/50 border-2 border-border-color 
                         flex items-center justify-center transition-all duration-500
                         ${isAnimating ? 'scale-105 border-accent-primary shadow-glow' : 'glow-border'}`}>
          <div className="text-center">
            <div className="text-8xl mb-4 animate-float">
              {selectedRider?.is_favorite ? '⭐' : '🦸'}
            </div>
            <div className="font-tech text-xs text-text-secondary">
              {selectedRider?.name || 'RIDER'}
            </div>
          </div>
        </div>

        {/* Step instruction */}
        <div className={`glass-card px-8 py-4 mb-6 text-center max-w-md ${getAnimationClass(currentStep.animation)}`}>
          <div className="text-2xl mb-2">{getStepIcon(currentStep.step_type)}</div>
          <p className="text-lg font-tech font-bold text-text-primary">
            {currentStep.label}
          </p>
          {currentStep.wait_for_user_action && (
            <p className="text-xs text-accent-primary mt-1 animate-pulse">请点击下方按钮</p>
          )}
        </div>

        {/* Driver/prop illustration placeholder */}
        <div className="w-64 h-20 mb-8 rounded-lg bg-bg-secondary/30 border border-border-color/50
                        flex items-center justify-center">
          <span className="text-3xl">🔧</span>
        </div>

        {/* Action button */}
        {currentStep.wait_for_user_action ? (
          <button
            onClick={handleUserAction}
            onMouseDown={(e) => {
              // Start long press timer
              const timer = setTimeout(() => handleLongPress(), 500);
              const cleanup = () => {
                clearTimeout(timer);
                e.currentTarget.removeEventListener('mouseup', cleanup);
                e.currentTarget.removeEventListener('mouseleave', cleanup);
              };
              e.currentTarget.addEventListener('mouseup', cleanup);
              e.currentTarget.addEventListener('mouseleave', cleanup);
            }}
            className="neon-button px-12 py-5 text-xl font-tech henshin-pulse"
          >
            ⚡ 变身!
          </button>
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full border-2 border-accent-primary
                          flex items-center justify-center animate-spin">
              <span className="text-2xl">⚡</span>
            </div>
            <p className="text-sm text-text-secondary mt-2 font-tech">自动进行中...</p>
          </div>
        )}
      </div>

      {/* Step indicators */}
      <div className="p-4 flex justify-center gap-2 border-t border-border-color">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i < currentStepIndex
                ? 'bg-accent-primary'
                : i === currentStepIndex
                ? 'bg-accent-primary animate-pulse scale-125'
                : 'bg-border-color'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HenshinPage;
