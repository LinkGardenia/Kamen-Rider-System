import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRiderStore } from '../stores/useRiderStore';
import SearchBar from '../components/common/SearchBar';
import RiderCard from '../components/common/RiderCard';
import type { Rider } from '../types';

const RiderSystemPage: React.FC = () => {
  const navigate = useNavigate();
  const { favorites, recentRiders, searchResults, loadFavorites, loadRecent, toggleFavorite, search } = useRiderStore();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadFavorites();
    loadRecent();
  }, [loadFavorites, loadRecent]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    search(query);
  };

  const handleFavorite = async (riderId: string) => {
    await toggleFavorite(riderId);
  };

  // If searching, show search results
  if (searchQuery && searchResults.length > 0) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="mb-6">
          <SearchBar onSearch={handleSearch} placeholder="搜索骑士或作品名..." />
        </div>
        <h2 className="text-lg font-tech font-bold text-text-primary mb-4">
          搜索结果 ({searchResults.length})
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {searchResults.map((rider, i) => (
            <RiderCard
              key={rider.id}
              rider={rider}
              onFavorite={handleFavorite}
              variant="default"
              index={i}
            />
          ))}
        </div>
      </div>
    );
  }

  if (searchQuery && searchResults.length === 0) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="mb-6">
          <SearchBar onSearch={handleSearch} placeholder="搜索骑士或作品名..." />
        </div>
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-lg font-tech text-text-secondary mb-2">未找到匹配的骑士</h2>
          <p className="text-sm text-text-secondary">试试其他关键词吧～</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-6">
      {/* Search */}
      <div className="mb-6">
        <SearchBar onSearch={handleSearch} placeholder="搜索骑士或作品名..." />
      </div>

      {/* Favorites Section */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-tech font-bold text-text-primary flex items-center gap-2">
            <span>⭐</span> 我的收藏
          </h2>
          {favorites.length === 0 && (
            <button
              onClick={() => navigate('/library')}
              className="text-sm text-accent-primary hover:underline"
            >
              去骑士库看看 →
            </button>
          )}
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {favorites.map((rider: Rider, i: number) => (
              <RiderCard
                key={rider.id}
                rider={rider}
                onFavorite={handleFavorite}
                variant="favorite"
                index={i}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-lg font-tech text-text-secondary mb-2">还没有收藏的骑士</h3>
            <p className="text-sm text-text-secondary mb-4">去骑士库看看吧～</p>
            <button
              onClick={() => navigate('/library')}
              className="neon-button px-6 py-2 text-sm font-tech"
            >
              前往骑士库
            </button>
          </div>
        )}
      </section>

      {/* Recent Section */}
      {recentRiders.length > 0 && (
        <section>
          <h2 className="text-lg font-tech font-bold text-text-primary flex items-center gap-2 mb-4">
            <span>🕐</span> 最近使用
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {recentRiders.map((rider: Rider, i: number) => (
              <RiderCard
                key={rider.id}
                rider={rider}
                onFavorite={handleFavorite}
                variant="recent"
                index={i}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default RiderSystemPage;
