import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import RiderSystemPage from './pages/RiderSystemPage';
import RiderLibraryPage from './pages/RiderLibraryPage';
import SoundDownloadPage from './pages/SoundDownloadPage';
import SettingsPage from './pages/SettingsPage';
import HenshinPage from './pages/HenshinPage';
import { useThemeStore } from './stores/useThemeStore';

const App: React.FC = () => {
  const { initTheme } = useThemeStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<RiderSystemPage />} />
        <Route path="library" element={<RiderLibraryPage />} />
        <Route path="library/:seriesId" element={<RiderLibraryPage />} />
        <Route path="download" element={<SoundDownloadPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="/henshin/:riderId" element={<HenshinPage />} />
    </Routes>
  );
};

export default App;
