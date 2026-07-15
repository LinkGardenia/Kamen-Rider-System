import { ipcMain } from 'electron';
import { getDatabase, rowsToObjects, rowToObject, saveDatabase } from '../database/db';

export function registerRiderIPC(): void {
  const db = getDatabase();

  ipcMain.handle('riders:getTVSeries', async () => {
    return rowsToObjects(db.exec('SELECT * FROM tv_series ORDER BY sort_order ASC'));
  });

  ipcMain.handle('riders:getTVSeriesById', async (_event, id: string) => {
    return rowToObject(db.exec('SELECT * FROM tv_series WHERE id = ?', [id]));
  });

  ipcMain.handle('riders:getRidersBySeries', async (_event, seriesId: string) => {
    return rowsToObjects(db.exec('SELECT * FROM riders WHERE tv_series_id = ? ORDER BY sort_order ASC', [seriesId]));
  });

  ipcMain.handle('riders:getRiderById', async (_event, id: string) => {
    const rider = rowToObject<any>(db.exec('SELECT * FROM riders WHERE id = ?', [id]));
    if (rider) {
      const forms = rowsToObjects<any>(db.exec('SELECT * FROM rider_forms WHERE rider_id = ? ORDER BY sort_order ASC', [id]));
      return { ...rider, forms };
    }
    return null;
  });

  ipcMain.handle('riders:getRiderForms', async (_event, riderId: string) => {
    return rowsToObjects(db.exec('SELECT * FROM rider_forms WHERE rider_id = ? ORDER BY sort_order ASC', [riderId]));
  });

  ipcMain.handle('riders:getRiderSounds', async (_event, formId: string) => {
    return rowsToObjects(db.exec('SELECT * FROM sounds WHERE form_id = ?', [formId]));
  });

  ipcMain.handle('riders:getFavoriteRiders', async () => {
    return rowsToObjects(db.exec('SELECT * FROM riders WHERE is_favorite = 1 ORDER BY sort_order ASC'));
  });

  ipcMain.handle('riders:getRecentRiders', async (_event, limit: number = 10) => {
    return rowsToObjects(db.exec('SELECT * FROM riders WHERE last_used_at > 0 ORDER BY last_used_at DESC LIMIT ?', [limit]));
  });

  ipcMain.handle('riders:toggleFavorite', async (_event, riderId: string) => {
    const rider = rowToObject<any>(db.exec('SELECT is_favorite FROM riders WHERE id = ?', [riderId]));
    if (rider) {
      const newVal = rider.is_favorite ? 0 : 1;
      db.run('UPDATE riders SET is_favorite = ? WHERE id = ?', [newVal, riderId]);
      saveDatabase();
      return newVal === 1;
    }
    return false;
  });

  ipcMain.handle('riders:recordRiderUsage', async (_event, riderId: string) => {
    const now = Date.now();
    db.run('UPDATE riders SET last_used_at = ?, use_count = use_count + 1 WHERE id = ?', [now, riderId]);
    saveDatabase();
    return true;
  });

  ipcMain.handle('riders:getHenshinFlow', async (_event, riderId: string) => {
    const steps = rowsToObjects<any>(db.exec('SELECT * FROM henshin_steps WHERE rider_id = ? ORDER BY step_order ASC', [riderId]));
    const rider = rowToObject<any>(db.exec('SELECT * FROM riders WHERE id = ?', [riderId]));
    return { riderId, rider, steps };
  });

  ipcMain.handle('riders:searchRiders', async (_event, query: string) => {
    const searchTerm = `%${query}%`;
    return rowsToObjects(db.exec(
      `SELECT r.*, ts.name as series_name FROM riders r 
       LEFT JOIN tv_series ts ON r.tv_series_id = ts.id
       WHERE r.name LIKE ? OR r.name_jp LIKE ? OR r.alter_ego LIKE ? OR ts.name LIKE ?
       LIMIT 20`,
      [searchTerm, searchTerm, searchTerm, searchTerm]
    ));
  });

  ipcMain.handle('riders:getRidersByEra', async (_event, era: string) => {
    if (era === 'all') {
      return rowsToObjects(db.exec(
        `SELECT r.*, ts.name as series_name FROM riders r 
         LEFT JOIN tv_series ts ON r.tv_series_id = ts.id
         ORDER BY ts.sort_order, r.sort_order`
      ));
    }
    return rowsToObjects(db.exec(
      `SELECT r.*, ts.name as series_name FROM riders r 
       LEFT JOIN tv_series ts ON r.tv_series_id = ts.id
       WHERE ts.era = ?
       ORDER BY ts.sort_order, r.sort_order`,
      [era]
    ));
  });
}
