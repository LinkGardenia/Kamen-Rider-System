import { app, BrowserWindow, ipcMain, session } from 'electron';
import path from 'path';
import { initDatabase, getDatabase } from './database/db';
import { registerRiderIPC } from './ipc/riders.ipc';
import { registerSoundIPC } from './ipc/sounds.ipc';
import { registerSettingsIPC } from './ipc/settings.ipc';
import { DownloadManager } from './download/downloadManager';

let mainWindow: BrowserWindow | null = null;
let downloadManager: DownloadManager;

const isDev = !app.isPackaged;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 680,
    title: '假面骑士变身音效系统',
    icon: path.join(__dirname, '../resources/icon.png'),
    backgroundColor: '#0A0E14',
    frame: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: !isDev,
    },
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(async () => {
  // Initialize database
  await initDatabase();

  // Initialize download manager
  downloadManager = new DownloadManager();

  // Register IPC handlers
  registerRiderIPC();
  registerSoundIPC();
  registerSettingsIPC();

  // Register download IPC
  ipcMain.handle('download:start', async (_event, task) => {
    return downloadManager.startDownload(task);
  });

  ipcMain.handle('download:pause', async (_event, taskId: string) => {
    return downloadManager.pauseDownload(taskId);
  });

  ipcMain.handle('download:resume', async (_event, taskId: string) => {
    return downloadManager.resumeDownload(taskId);
  });

  ipcMain.handle('download:cancel', async (_event, taskId: string) => {
    return downloadManager.cancelDownload(taskId);
  });

  ipcMain.handle('download:getProgress', async () => {
    return downloadManager.getAllProgress();
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

export { mainWindow, downloadManager };
