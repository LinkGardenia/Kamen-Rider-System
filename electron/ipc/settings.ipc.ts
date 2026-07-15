import { ipcMain, app } from 'electron';
import { getDatabase, rowsToObjects, saveDatabase } from '../database/db';

export function registerSettingsIPC(): void {
  const db = getDatabase();

  ipcMain.handle('settings:get', async (_event, key: string) => {
    const result = db.exec('SELECT value FROM settings WHERE key = ?', [key]);
    const rows = rowsToObjects<{value: string}>(result);
    return rows.length > 0 ? rows[0].value : null;
  });

  ipcMain.handle('settings:set', async (_event, key: string, value: string) => {
    db.run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', [key, value]);
    saveDatabase();
    return true;
  });

  ipcMain.handle('settings:getAll', async () => {
    const rows = rowsToObjects<{key: string; value: string}>(db.exec('SELECT * FROM settings'));
    const settings: Record<string, string> = {};
    for (const row of rows) {
      settings[row.key] = row.value;
    }
    return settings;
  });

  ipcMain.handle('app:getVersion', async () => {
    return app.getVersion();
  });
}
