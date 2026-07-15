import initSqlJs, { Database as SqlJsDatabase } from 'sql.js';
import path from 'path';
import { app } from 'electron';
import fs from 'fs';
import { seedTVSeries } from './seeds/data';

let db: SqlJsDatabase;
let dbPath: string;

export function getDatabase(): SqlJsDatabase {
  return db;
}

export function getDatabasePath(): string {
  return dbPath;
}

export function saveDatabase(): void {
  if (db && dbPath) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }
}

export async function initDatabase(): Promise<void> {
  const userDataPath = app.getPath('userData');
  const dbDir = path.join(userDataPath, 'data');

  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  dbPath = path.join(dbDir, 'kamen-rider.db');

  const SQL = await initSqlJs();

  if (fs.existsSync(dbPath)) {
    const fileBuffer = fs.readFileSync(dbPath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run('PRAGMA foreign_keys = ON');
  createTables();
  await seedInitialData();
}

function createTables(): void {
  db.run(`
    CREATE TABLE IF NOT EXISTS tv_series (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      name_jp TEXT,
      year INTEGER,
      era TEXT CHECK(era IN ('showa','heisei','reiwa')),
      episode_count INTEGER,
      cover_image TEXT,
      description TEXT,
      sort_order INTEGER DEFAULT 0
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS riders (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      name_jp TEXT,
      alter_ego TEXT,
      tv_series_id TEXT REFERENCES tv_series(id),
      is_favorite INTEGER DEFAULT 0,
      last_used_at INTEGER DEFAULT 0,
      use_count INTEGER DEFAULT 0,
      portrait_image TEXT,
      sort_order INTEGER DEFAULT 0
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS rider_forms (
      id TEXT PRIMARY KEY,
      rider_id TEXT REFERENCES riders(id),
      name TEXT NOT NULL,
      name_jp TEXT,
      is_base_form INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      portrait_image TEXT
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS sounds (
      id TEXT PRIMARY KEY,
      form_id TEXT REFERENCES rider_forms(id),
      name TEXT NOT NULL,
      category TEXT CHECK(category IN ('henshin','finisher','form_change','weapon','other')),
      file_path TEXT,
      duration REAL,
      source TEXT,
      download_url TEXT,
      download_status TEXT DEFAULT 'not_downloaded',
      tags TEXT
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS henshin_steps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rider_id TEXT REFERENCES riders(id),
      step_order INTEGER NOT NULL,
      step_type TEXT NOT NULL,
      label TEXT,
      sound_id TEXT REFERENCES sounds(id),
      image_url TEXT,
      animation TEXT,
      wait_for_user_action INTEGER DEFAULT 0,
      auto_advance_ms INTEGER,
      config_json TEXT
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS download_tasks (
      id TEXT PRIMARY KEY,
      sound_id TEXT REFERENCES sounds(id),
      url TEXT NOT NULL,
      file_name TEXT,
      total_size INTEGER,
      downloaded_size INTEGER DEFAULT 0,
      status TEXT DEFAULT 'pending',
      created_at INTEGER,
      updated_at INTEGER
    )
  `);
  saveDatabase();
}

async function seedInitialData(): Promise<void> {
  const result = db.exec('SELECT COUNT(*) as cnt FROM tv_series');
  if (result.length > 0 && result[0].values.length > 0) {
    const cnt = result[0].values[0][0] as number;
    if (cnt > 0) return;
  }
  seedTVSeries(db);
  saveDatabase();
}

export function rowsToObjects<T>(result: any[]): T[] {
  if (!result || result.length === 0) return [];
  const columns = result[0].columns;
  const values = result[0].values;
  return values.map((row: any[]) => {
    const obj: any = {};
    columns.forEach((col: string, i: number) => {
      obj[col] = row[i];
    });
    return obj as T;
  });
}

export function rowToObject<T>(result: any[]): T | null {
  const rows = rowsToObjects<T>(result);
  return rows.length > 0 ? rows[0] : null;
}
