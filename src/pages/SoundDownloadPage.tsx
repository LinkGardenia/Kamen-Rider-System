import React, { useState, useEffect } from 'react';
import { ipcService } from '../services/ipcService';
import type { DownloadTask } from '../types';

// Sample downloadable packs for demo
const SAMPLE_PACKS = [
  { id: 'pack-01', name: 'Zero-One 完整音效包', size: '15.2 MB', source: '爱给网', status: 'not_downloaded' as const, cover: '🟢' },
  { id: 'pack-02', name: 'Saber 变身音效集', size: '22.5 MB', source: 'TUNA', status: 'not_downloaded' as const, cover: '🔥' },
  { id: 'pack-03', name: 'W 双人音效包', size: '18.8 MB', source: '爱给网', status: 'not_downloaded' as const, cover: '🟣' },
  { id: 'pack-04', name: 'OOO 硬币音效', size: '12.3 MB', source: '本地导入', status: 'not_downloaded' as const, cover: '🪙' },
  { id: 'pack-05', name: 'Build 实验音效', size: '20.1 MB', source: 'TUNA', status: 'not_downloaded' as const, cover: '🔴' },
  { id: 'pack-06', name: 'Decade 卡片音效', size: '8.7 MB', source: '爱给网', status: 'not_downloaded' as const, cover: '💗' },
  { id: 'pack-07', name: 'Geats 驱动音效', size: '16.4 MB', source: 'TUNA', status: 'not_downloaded' as const, cover: '⚪' },
  { id: 'pack-08', name: '昭和骑士经典音效', size: '25.0 MB', source: '爱给网', status: 'not_downloaded' as const, cover: '🔴' },
];

const SoundDownloadPage: React.FC = () => {
  const [packs] = useState(SAMPLE_PACKS);
  const [downloadTasks, setDownloadTasks] = useState<DownloadTask[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const tasks = await ipcService.downloadGetProgress();
        setDownloadTasks(tasks);
      } catch {}
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleImport = async () => {
    try {
      const files = await ipcService.selectAudioFile();
      if (files.length > 0) {
        alert(`已选择 ${files.length} 个音频文件，导入功能将在后续版本完善。`);
      }
    } catch (err) {
      console.error('Import failed:', err);
    }
  };

  const filteredPacks = packs.filter(p => {
    if (searchQuery && !p.name.includes(searchQuery)) return false;
    if (sourceFilter !== 'all' && p.source !== sourceFilter) return false;
    return true;
  });

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-tech font-bold text-text-primary">音效下载中心</h1>
          <p className="text-sm text-text-secondary mt-1">下载额外的骑士音效包</p>
        </div>
        <button
          onClick={handleImport}
          className="px-4 py-2 rounded-lg border border-accent-primary text-accent-primary font-tech text-sm
                     hover:bg-accent-primary/10 transition-all"
        >
          📁 本地导入
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="搜索音效包..."
            className="w-full pl-10 pr-4 py-2 bg-bg-secondary border border-border-color rounded-lg
                       text-text-primary placeholder-text-secondary text-sm
                       focus:outline-none focus:border-accent-primary"
          />
        </div>
        <select
          value={sourceFilter}
          onChange={e => setSourceFilter(e.target.value)}
          className="px-4 py-2 bg-bg-secondary border border-border-color rounded-lg
                     text-text-primary text-sm focus:outline-none focus:border-accent-primary"
        >
          <option value="all">全部来源</option>
          <option value="爱给网">爱给网</option>
          <option value="TUNA">TUNA</option>
          <option value="本地导入">本地导入</option>
        </select>
      </div>

      {/* Download packages grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {filteredPacks.map(pack => (
          <div key={pack.id} className="glass-card p-4 hover:-translate-y-1 transition-transform">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-lg bg-bg-primary border border-border-color flex items-center justify-center text-2xl">
                {pack.cover}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-text-primary text-sm truncate">{pack.name}</h3>
                <div className="flex gap-3 mt-1 text-[11px] text-text-secondary">
                  <span>大小: {pack.size}</span>
                  <span>来源: {pack.source}</span>
                </div>
                <div className="mt-3">
                  {pack.status === 'not_downloaded' ? (
                    <button className="neon-button px-4 py-1.5 text-xs font-tech">
                      ⬇ 下载
                    </button>
                  ) : (
                    <span className="text-xs text-accent-primary font-tech">✅ 已安装</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Download queue */}
      {downloadTasks.length > 0 && (
        <div className="glass-card p-6">
          <h2 className="font-tech font-bold text-text-primary mb-4">下载队列</h2>
          <div className="space-y-3">
            {downloadTasks.map(task => (
              <div key={task.id} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-text-primary">{task.fileName}</span>
                  <span className="text-text-secondary font-tech">
                    {task.status === 'downloading' && `${Math.round((task.downloadedSize / (task.totalSize || 1)) * 100)}%`}
                    {task.status === 'completed' && '✅ 完成'}
                    {task.status === 'paused' && '⏸ 暂停'}
                    {task.status === 'error' && '❌ 失败'}
                    {task.status === 'cancelled' && '🚫 取消'}
                  </span>
                </div>
                <div className="w-full h-2 bg-bg-primary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full transition-all duration-300"
                    style={{ width: `${task.totalSize > 0 ? (task.downloadedSize / task.totalSize) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Storage info */}
      <div className="mt-6 flex items-center justify-between glass-card p-4">
        <div>
          <span className="text-sm text-text-secondary">本地存储占用：</span>
          <span className="text-sm text-text-primary font-tech ml-1">0 MB</span>
        </div>
        <button className="text-sm text-accent-danger hover:underline">清理缓存</button>
      </div>
    </div>
  );
};

export default SoundDownloadPage;
