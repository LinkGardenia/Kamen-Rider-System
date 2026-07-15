import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Rider } from '../../types';

interface RiderCardProps {
  rider: Rider;
  onFavorite?: (riderId: string) => void;
  variant?: 'favorite' | 'recent' | 'default';
  index?: number;
}

const RiderCard: React.FC<RiderCardProps> = ({ rider, onFavorite, variant = 'default', index = 0 }) => {
  const navigate = useNavigate();

  const handleHenshin = () => {
    navigate(`/henshin/${rider.id}`);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavorite?.(rider.id);
  };

  return (
    <div
      className="glass-card p-4 cursor-pointer group stagger-item hover:-translate-y-1 flex flex-col items-center"
      style={{ animationDelay: `${index * 0.05}s` }}
      onClick={handleHenshin}
    >
      {/* Portrait placeholder */}
      <div className="w-32 h-40 mb-3 rounded-lg bg-bg-primary border border-border-color flex items-center justify-center
                      overflow-hidden group-hover:border-accent-primary transition-all">
        {rider.portrait_image ? (
          <img src={rider.portrait_image} alt={rider.name} className="w-full h-full object-contain" />
        ) : (
          <div className="text-center">
            <div className="text-5xl mb-2">
              {variant === 'favorite' ? '⭐' : '🦸'}
            </div>
            <div className="text-[10px] text-text-secondary font-tech">NO IMAGE</div>
          </div>
        )}
      </div>

      {/* Rider info */}
      <h3 className="text-sm font-bold text-text-primary mb-1 text-center font-tech tracking-wider">
        {rider.name}
      </h3>
      {rider.alter_ego && (
        <p className="text-xs text-text-secondary mb-3">{rider.alter_ego}</p>
      )}
      {rider.series_name && (
        <p className="text-[10px] text-accent-primary mb-2 font-tech">{rider.series_name}</p>
      )}

      {/* Action buttons */}
      <div className="flex gap-2 w-full">
        <button
          onClick={handleHenshin}
          className="flex-1 neon-button py-2 text-xs font-tech tracking-wider"
        >
          ⚡ 变身
        </button>
        {onFavorite && (
          <button
            onClick={handleFavorite}
            className={`px-2 py-2 rounded-lg border transition-all ${
              rider.is_favorite
                ? 'border-accent-secondary text-accent-secondary bg-accent-secondary/10'
                : 'border-border-color text-text-secondary hover:border-accent-secondary hover:text-accent-secondary'
            }`}
            title={rider.is_favorite ? '取消收藏' : '收藏'}
          >
            {rider.is_favorite ? '★' : '☆'}
          </button>
        )}
      </div>
    </div>
  );
};

export default RiderCard;
