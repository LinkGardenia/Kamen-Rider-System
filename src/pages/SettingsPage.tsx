import React, { useEffect, useState } from 'react';
import { useThemeStore } from '../stores/useThemeStore';
import { useSoundStore } from '../stores/useSoundStore';
import { THEMES, type ThemeId } from '../types';

const ANIMATION_LEVELS = [
  { value: 'low', label: '低' },
  { value: 'medium', label: '中' },
  { value: 'high', label: '高' },
];

const LANGUAGES = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'ja', label: '日本語' },
  { value: 'en', label: 'English' },
];

const SettingsPage: React.FC = () => {
  const { currentTheme, setTheme } = useThemeStore();
  const { masterVolume, henshinVolume, finisherVolume, setMasterVolume, setHenshinVolume, setFinisherVolume } = useSoundStore();

  const [activeSection, setActiveSection] = useState('theme');
  const [animationLevel, setAnimationLevel] = useState('medium');
  const [language, setLanguage] = useState('zh-CN');
  const [autoStart, setAutoStart] = useState(false);
  const [minimizeToTray, setMinimizeToTray] = useState(true);
  const [appVersion, setAppVersion] = useState('1.0.0');

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const { ipcService } = await import('../services/ipcService');
        const settings = await ipcService.getAllSettings();
        if (settings.animation_intensity) setAnimationLevel(settings.animation_intensity);
        if (settings.language) setLanguage(settings.language);
        if (settings.auto_start) setAutoStart(settings.auto_start === 'true');
        if (settings.minimize_to_tray) setMinimizeToTray(settings.minimize_to_tray === 'true');
        const version = await ipcService.getAppVersion();
        setAppVersion(version);
      } catch {}
    };
    loadSettings();
  }, []);

  const handleSetTheme = (themeId: ThemeId) => {
    setTheme(themeId);
  };

  const handleSettingChange = async (key: string, value: string) => {
    try {
      const { ipcService } = await import('../services/ipcService');
      await ipcService.setSetting(key, value);
    } catch {}
  };

  const sections = [
    { key: 'theme', label: '主题', icon: '🎨' },
    { key: 'audio', label: '音频', icon: '🔊' },
    { key: 'general', label: '通用', icon: '⚙' },
    { key: 'data', label: '数据', icon: '💾' },
    { key: 'about', label: '关于', icon: 'ℹ' },
  ];

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Section nav */}
      <div className="w-48 h-full border-r border-border-color bg-bg-secondary/30 p-3">
        {sections.map(s => (
          <button
            key={s.key}
            onClick={() => setActiveSection(s.key)}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
              activeSection === s.key
                ? 'bg-accent-primary/10 text-accent-primary'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <span>{s.icon}</span>
            {s.label}
          </button>
        ))}
      </div>

      {/* Settings content */}
      <div className="flex-1 overflow-auto p-8">
        <h1 className="text-xl font-tech font-bold text-text-primary mb-6">⚙ 设置</h1>

        {/* Theme Section */}
        {activeSection === 'theme' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-tech text-accent-primary text-sm uppercase tracking-wider mb-4">主题风格</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {THEMES.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => handleSetTheme(theme.id)}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    currentTheme === theme.id
                      ? 'border-accent-primary shadow-glow bg-accent-primary/5'
                      : 'border-border-color hover:border-accent-primary/50 bg-bg-secondary/50'
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-full mb-2"
                    style={{ backgroundColor: theme.primaryColor }}
                  />
                  <div className="text-sm font-semibold text-text-primary">{theme.name}</div>
                  <div className="text-[10px] text-text-secondary mt-1">{theme.inspiration}</div>
                  <div className="text-[10px] text-accent-primary mt-0.5">{theme.description}</div>
                </button>
              ))}
            </div>

            {/* Accent color */}
            <div className="mt-6">
              <label className="text-sm text-text-secondary block mb-2">强调色</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  defaultValue="#00FFCC"
                  className="w-10 h-10 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-sm text-text-primary font-tech">跟随主题自动</span>
              </div>
            </div>

            {/* Animation intensity */}
            <div>
              <label className="text-sm text-text-secondary block mb-2">动画强度</label>
              <div className="flex gap-2">
                {ANIMATION_LEVELS.map(l => (
                  <button
                    key={l.value}
                    onClick={() => {
                      setAnimationLevel(l.value);
                      handleSettingChange('animation_intensity', l.value);
                    }}
                    className={`px-6 py-2 rounded-lg text-sm transition-all ${
                      animationLevel === l.value
                        ? 'bg-accent-primary/20 text-accent-primary border border-accent-primary'
                        : 'bg-bg-secondary/50 text-text-secondary border border-border-color hover:border-accent-primary/30'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="glass-card p-6 mt-6">
              <h3 className="text-sm font-tech text-text-secondary mb-4">主题预览</h3>
              <div className="flex items-center gap-4">
                <div className="neon-button px-6 py-2 text-sm font-tech">⚡ Rising Hopper</div>
                <div className="glass-card p-4 text-sm text-text-primary">示例卡片</div>
              </div>
            </div>
          </div>
        )}

        {/* Audio Section */}
        {activeSection === 'audio' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-tech text-accent-primary text-sm uppercase tracking-wider mb-4">音频设置</h2>

            <div>
              <label className="text-sm text-text-secondary block mb-2">
                主音量 ({masterVolume}%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={masterVolume}
                onChange={e => {
                  setMasterVolume(Number(e.target.value));
                  handleSettingChange('master_volume', e.target.value);
                }}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, var(--accent-primary) ${masterVolume}%, var(--border-color) ${masterVolume}%)`,
                }}
              />
            </div>

            <div>
              <label className="text-sm text-text-secondary block mb-2">
                变身音音量 ({henshinVolume}%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={henshinVolume}
                onChange={e => {
                  setHenshinVolume(Number(e.target.value));
                  handleSettingChange('henshin_volume', e.target.value);
                }}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, var(--accent-danger) ${henshinVolume}%, var(--border-color) ${henshinVolume}%)`,
                }}
              />
            </div>

            <div>
              <label className="text-sm text-text-secondary block mb-2">
                必杀技音量 ({finisherVolume}%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={finisherVolume}
                onChange={e => {
                  setFinisherVolume(Number(e.target.value));
                  handleSettingChange('finisher_volume', e.target.value);
                }}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #00D2FF ${finisherVolume}%, var(--border-color) ${finisherVolume}%)`,
                }}
              />
            </div>

            <div>
              <label className="text-sm text-text-secondary block mb-2">输出设备</label>
              <select className="px-4 py-2 bg-bg-secondary border border-border-color rounded-lg text-text-primary text-sm">
                <option>系统默认</option>
              </select>
            </div>
          </div>
        )}

        {/* General Section */}
        {activeSection === 'general' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-tech text-accent-primary text-sm uppercase tracking-wider mb-4">通用设置</h2>

            <div className="flex items-center justify-between py-3 border-b border-border-color">
              <span className="text-text-primary">开机自启</span>
              <button
                onClick={() => {
                  const newVal = !autoStart;
                  setAutoStart(newVal);
                  handleSettingChange('auto_start', String(newVal));
                }}
                className={`w-12 h-6 rounded-full transition-all ${autoStart ? 'bg-accent-primary' : 'bg-border-color'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-all ${autoStart ? 'ml-6' : 'ml-0.5'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-border-color">
              <span className="text-text-primary">最小化到托盘</span>
              <button
                onClick={() => {
                  const newVal = !minimizeToTray;
                  setMinimizeToTray(newVal);
                  handleSettingChange('minimize_to_tray', String(newVal));
                }}
                className={`w-12 h-6 rounded-full transition-all ${minimizeToTray ? 'bg-accent-primary' : 'bg-border-color'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-all ${minimizeToTray ? 'ml-6' : 'ml-0.5'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-border-color">
              <span className="text-text-primary">语言</span>
              <select
                value={language}
                onChange={e => {
                  setLanguage(e.target.value);
                  handleSettingChange('language', e.target.value);
                }}
                className="px-4 py-2 bg-bg-secondary border border-border-color rounded-lg text-text-primary text-sm"
              >
                {LANGUAGES.map(l => (
                  <option key={l.value} value={l.value}>{l.label}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Data Section */}
        {activeSection === 'data' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-tech text-accent-primary text-sm uppercase tracking-wider mb-4">数据管理</h2>

            <button className="w-full glass-card p-4 text-left hover:border-accent-primary transition-all">
              <div className="text-text-primary text-sm font-semibold">🗑 清除缓存</div>
              <div className="text-text-secondary text-xs mt-1">清除立绘缓存文件</div>
            </button>

            <button className="w-full glass-card p-4 text-left hover:border-accent-primary transition-all">
              <div className="text-text-primary text-sm font-semibold">📤 导出收藏</div>
              <div className="text-text-secondary text-xs mt-1">将收藏列表导出为 JSON 文件</div>
            </button>

            <button className="w-full glass-card p-4 text-left hover:border-accent-primary transition-all">
              <div className="text-text-primary text-sm font-semibold">📥 导入收藏</div>
              <div className="text-text-secondary text-xs mt-1">从 JSON 文件导入收藏列表</div>
            </button>

            <button className="w-full glass-card p-4 text-left hover:border-accent-danger transition-all">
              <div className="text-accent-danger text-sm font-semibold">⚠ 重置所有数据</div>
              <div className="text-text-secondary text-xs mt-1">恢复出厂设置，此操作不可撤销</div>
            </button>
          </div>
        )}

        {/* About Section */}
        {activeSection === 'about' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-tech text-accent-primary text-sm uppercase tracking-wider mb-4">关于</h2>

            <div className="glass-card p-6 text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="font-tech font-bold text-text-primary text-lg">假面骑士变身音效系统</h3>
              <p className="text-sm text-accent-primary font-tech mt-1">Kamen Rider Henshin Sound System</p>
              <div className="mt-4 space-y-1">
                <p className="text-sm text-text-secondary">版本 {appVersion}</p>
                <p className="text-sm text-text-secondary">Electron + React + TypeScript</p>
              </div>
            </div>

            <button className="w-full glass-card p-4 text-left hover:border-accent-primary transition-all">
              <div className="text-text-primary text-sm font-semibold">🔄 检查更新</div>
              <div className="text-text-secondary text-xs mt-1">当前版本: v{appVersion}</div>
            </button>

            <button className="w-full glass-card p-4 text-left hover:border-accent-primary transition-all">
              <div className="text-text-primary text-sm font-semibold">📄 开源许可</div>
              <div className="text-text-secondary text-xs mt-1">查看第三方库许可信息</div>
            </button>

            <button className="w-full glass-card p-4 text-left hover:border-accent-primary transition-all">
              <div className="text-text-primary text-sm font-semibold">🔗 GitHub</div>
              <div className="text-text-secondary text-xs mt-1">项目开源地址</div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPage;
