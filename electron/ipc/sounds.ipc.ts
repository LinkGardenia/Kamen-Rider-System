import { ipcMain, dialog } from 'electron';
import path from 'path';
import fs from 'fs';

// Simple sound state tracker
let currentVolume = 0.8;

export function registerSoundIPC(): void {
  ipcMain.handle('sound:play', async (_event, filePath: string) => {
    // In a real app, we'd use the renderer's Howler.js.
    // The main process just verifies the file exists.
    const fullPath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
    if (!fs.existsSync(fullPath)) {
      console.warn(`Sound file not found: ${fullPath}`);
      return { success: false, error: 'File not found', path: fullPath };
    }
    return { success: true, path: fullPath };
  });

  ipcMain.handle('sound:stop', async () => {
    return { success: true };
  });

  ipcMain.handle('sound:getVolume', async () => {
    return currentVolume;
  });

  ipcMain.handle('sound:setVolume', async (_event, volume: number) => {
    currentVolume = Math.max(0, Math.min(1, volume));
    return currentVolume;
  });

  ipcMain.handle('dialog:selectAudioFile', async () => {
    const result = await dialog.showOpenDialog({
      title: '选择音频文件',
      filters: [
        { name: '音频文件', extensions: ['mp3', 'wav', 'ogg', 'flac', 'm4a'] }
      ],
      properties: ['openFile', 'multiSelections']
    });
    return result.filePaths;
  });

  ipcMain.handle('dialog:selectDirectory', async () => {
    const result = await dialog.showOpenDialog({
      title: '选择音效存储目录',
      properties: ['openDirectory']
    });
    return result.filePaths[0] || null;
  });
}
