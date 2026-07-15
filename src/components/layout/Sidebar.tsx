import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', label: '骑士系统', icon: '⚡', jp: 'Rider System' },
  { path: '/library', label: '骑士库', icon: '📚', jp: 'Rider Library' },
  { path: '/download', label: '音效下载', icon: '📥', jp: 'Download' },
  { path: '/settings', label: '设置', icon: '⚙', jp: 'Settings' },
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="w-56 h-full flex flex-col bg-bg-secondary border-r border-border-color">
      {/* Logo */}
      <div className="p-6 border-b border-border-color">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-xl">
            ⚡
          </div>
          <div>
            <h1 className="font-tech text-sm font-bold text-accent-primary tracking-wider">
              KAMEN RIDER
            </h1>
            <p className="text-xs text-text-secondary">变身音效系统</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        {navItems.map((item) => {
          const isActive = item.path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.path);

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-6 py-3 mx-2 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-accent-primary/10 text-accent-primary border-l-2 border-accent-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-primary/50'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <div>
                <div className="text-sm font-semibold">{item.label}</div>
                <div className="text-[10px] opacity-60 font-tech uppercase">{item.jp}</div>
              </div>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border-color">
        <div className="text-[10px] text-text-secondary text-center font-tech">
          v1.0.0 · HENSHIN!
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
