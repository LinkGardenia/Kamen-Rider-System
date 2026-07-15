import React, { useEffect, useState } from 'react';
import { useRiderStore } from '../stores/useRiderStore';
import SoundButton from '../components/common/SoundButton';
import SearchBar from '../components/common/SearchBar';
import { SOUND_CATEGORY_CONFIG, ERA_CONFIG } from '../types';
import type { SoundCategory, Era } from '../types';

const ERA_FILTERS: Array<{ key: string; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'showa', label: '昭和' },
  { key: 'heisei', label: '平成' },
  { key: 'reiwa', label: '令和' },
];

const RiderLibraryPage: React.FC = () => {
  const {
    tvSeries, selectedSeries, selectedRider, selectedForm, formSounds,
    loading, loadTVSeries, selectSeries, selectRider, selectForm,
    toggleFavorite, loadFavorites
  } = useRiderStore();

  const [activeEra, setActiveEra] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [seriesRiders, setSeriesRiders] = useState<any[]>([]);

  useEffect(() => {
    loadTVSeries();
    loadFavorites();
  }, [loadTVSeries, loadFavorites]);

  // Filter TV series by era
  const filteredSeries = tvSeries.filter(s => {
    if (activeEra !== 'all' && s.era !== activeEra) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return s.name.toLowerCase().includes(q) ||
             s.name_jp.toLowerCase().includes(q);
    }
    return true;
  });

  // Group by era
  const groupedSeries = filteredSeries.reduce((acc, s) => {
    if (!acc[s.era]) acc[s.era] = [];
    acc[s.era].push(s);
    return acc;
  }, {} as Record<string, typeof tvSeries>);

  const handleSelectSeries = async (series: typeof tvSeries[0]) => {
    await selectSeries(series);
    // Load riders for this series
    const { ipcService } = await import('../services/ipcService');
    const riders = await ipcService.getRidersBySeries(series.id);
    setSeriesRiders(riders);
  };

  const handleSelectRider = async (riderId: string) => {
    await selectRider(riderId);
  };

  const handleToggleFavorite = async (riderId: string) => {
    await toggleFavorite(riderId);
  };

  // Group sounds by category
  const groupedSounds = formSounds.reduce((acc, sound) => {
    const cat = sound.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(sound);
    return acc;
  }, {} as Record<string, typeof formSounds>);

  const categoryOrder: SoundCategory[] = ['henshin', 'finisher', 'form_change', 'weapon', 'other'];

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Left panel - TV Series list */}
      <div className="w-64 h-full border-r border-border-color flex flex-col bg-bg-secondary/50">
        <div className="p-3">
          <SearchBar
            onSearch={setSearchQuery}
            placeholder="搜索作品..."
          />
        </div>

        {/* Era filters */}
        <div className="px-3 pb-2 flex gap-1 flex-wrap">
          {ERA_FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setActiveEra(f.key)}
              className={`px-2.5 py-1 rounded text-xs font-tech transition-all ${
                activeEra === f.key
                  ? 'bg-accent-primary/20 text-accent-primary border border-accent-primary/50'
                  : 'bg-bg-primary/30 text-text-secondary border border-border-color hover:border-accent-primary/30'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* TV Series list grouped by era */}
        <div className="flex-1 overflow-auto">
          {Object.entries(groupedSeries).map(([era, series]) => (
            <div key={era}>
              <div className="px-4 py-2 text-[10px] font-tech text-text-secondary uppercase sticky top-0 bg-bg-secondary/80 backdrop-blur-sm">
                {ERA_CONFIG[era as Era]?.label || era}
              </div>
              {series.map(s => (
                <button
                  key={s.id}
                  onClick={() => handleSelectSeries(s)}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-all flex items-center gap-2 ${
                    selectedSeries?.id === s.id
                      ? 'bg-accent-primary/10 text-accent-primary border-l-2 border-accent-primary'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-primary/30'
                  }`}
                >
                  <span className="text-xs opacity-60 font-tech">{s.year}</span>
                  <span className="truncate">{s.name}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Middle panel - Rider list */}
      <div className="w-64 h-full border-r border-border-color flex flex-col bg-bg-secondary/30">
        {selectedSeries ? (
          <>
            <div className="p-4 border-b border-border-color">
              <h3 className="text-sm font-tech font-bold text-accent-primary">
                {selectedSeries.name}
              </h3>
              <p className="text-[10px] text-text-secondary mt-1">{selectedSeries.description}</p>
            </div>
            <div className="flex-1 overflow-auto">
              {seriesRiders.map((rider: any) => (
                <button
                  key={rider.id}
                  onClick={() => handleSelectRider(rider.id)}
                  className={`w-full text-left px-4 py-3 transition-all border-b border-border-color/30 flex items-center justify-between ${
                    selectedRider?.id === rider.id
                      ? 'bg-accent-primary/10 text-accent-primary'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-primary/20'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold">{rider.name}</div>
                    <div className="text-[10px] text-text-secondary">{rider.alter_ego}</div>
                  </div>
                  <span className="text-xs">{rider.is_favorite ? '⭐' : ''}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-text-secondary text-sm">
            选择一部作品
          </div>
        )}
      </div>

      {/* Right panel - Rider details */}
      <div className="flex-1 overflow-auto p-6">
        {selectedRider ? (
          <div className="animate-fade-in">
            {/* Rider header */}
            <div className="flex items-start gap-6 mb-6">
              {/* Portrait */}
              <div className="w-48 h-64 rounded-xl bg-bg-secondary border border-border-color flex items-center justify-center flex-shrink-0">
                <div className="text-center">
                  <div className="text-7xl mb-3">🦸</div>
                  <div className="text-xs text-text-secondary font-tech">RIDER</div>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-2xl font-tech font-bold text-text-primary mb-1">
                      {selectedRider.name}
                    </h1>
                    <p className="text-sm text-accent-primary font-tech mb-1">
                      {selectedRider.name_jp}
                    </p>
                    <p className="text-sm text-text-secondary">
                      变身者：{selectedRider.alter_ego}
                    </p>
                    {selectedForm && (
                      <p className="text-sm text-text-secondary mt-1">
                        当前形态：<span className="text-text-primary font-semibold">{selectedForm.name}</span>
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => handleToggleFavorite(selectedRider.id)}
                    className={`px-4 py-2 rounded-lg border transition-all ${
                      selectedRider.is_favorite
                        ? 'border-accent-secondary text-accent-secondary bg-accent-secondary/10'
                        : 'border-border-color text-text-secondary hover:border-accent-secondary'
                    }`}
                  >
                    {selectedRider.is_favorite ? '★ 已收藏' : '☆ 收藏'}
                  </button>
                </div>

                {/* Stats */}
                <div className="flex gap-4 mt-4">
                  <div className="text-center px-4 py-2 rounded-lg bg-bg-secondary/50">
                    <div className="text-lg font-tech font-bold text-accent-primary">
                      {selectedRider.use_count || 0}
                    </div>
                    <div className="text-[10px] text-text-secondary">变身次数</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Forms */}
            {selectedRider.forms && selectedRider.forms.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-tech font-bold text-text-primary mb-3">形态列表</h3>
                <div className="flex gap-2 flex-wrap">
                  {selectedRider.forms.map(form => (
                    <button
                      key={form.id}
                      onClick={() => selectForm(form.id)}
                      className={`px-4 py-2 rounded-lg text-sm transition-all ${
                        selectedForm?.id === form.id
                          ? 'bg-accent-primary/20 text-accent-primary border border-accent-primary'
                          : 'bg-bg-secondary/50 text-text-secondary border border-border-color hover:border-accent-primary/50'
                      } ${form.is_base_form ? 'ring-1 ring-accent-secondary/30' : ''}`}
                    >
                      {form.name}
                      {form.is_base_form && <span className="text-[10px] ml-1 text-accent-secondary">基础</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sounds */}
            {selectedForm && (
              <div>
                <h3 className="text-sm font-tech font-bold text-text-primary mb-3">
                  音效列表 — {selectedForm.name}
                </h3>
                {categoryOrder.map(cat => {
                  const sounds = groupedSounds[cat];
                  if (!sounds || sounds.length === 0) return null;
                  const config = SOUND_CATEGORY_CONFIG[cat];
                  return (
                    <div key={cat} className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span>{config.icon}</span>
                        <span className="text-xs font-tech" style={{ color: config.color }}>
                          {config.label}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {sounds.map(sound => (
                          <SoundButton key={sound.id} sound={sound} />
                        ))}
                      </div>
                    </div>
                  );
                })}
                {formSounds.length === 0 && (
                  <div className="text-center py-8 text-text-secondary">
                    <div className="text-3xl mb-2">🎵</div>
                    <p className="text-sm">该形态暂无音效数据</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-text-secondary">
            <div className="text-6xl mb-4">📚</div>
            <h2 className="text-xl font-tech font-bold mb-2">骑士库</h2>
            <p className="text-sm">从左侧列表浏览骑士作品与形态</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiderLibraryPage;
