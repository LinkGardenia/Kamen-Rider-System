import { app } from 'electron';
import path from 'path';
import fs from 'fs';
import https from 'https';
import http from 'http';

export interface DownloadTask {
  id: string;
  soundId?: string;
  url: string;
  fileName: string;
  totalSize: number;
  downloadedSize: number;
  status: 'pending' | 'downloading' | 'paused' | 'completed' | 'cancelled' | 'error';
  createdAt: number;
  updatedAt: number;
}

export class DownloadManager {
  private tasks: Map<string, DownloadTask> = new Map();
  private activeDownloads: Map<string, any> = new Map();
  private downloadDir: string;

  constructor() {
    this.downloadDir = path.join(app.getPath('userData'), 'downloads');
    if (!fs.existsSync(this.downloadDir)) {
      fs.mkdirSync(this.downloadDir, { recursive: true });
    }
  }

  async startDownload(taskData: Partial<DownloadTask>): Promise<DownloadTask> {
    const task: DownloadTask = {
      id: taskData.id || `dl-${Date.now()}`,
      soundId: taskData.soundId,
      url: taskData.url!,
      fileName: taskData.fileName || path.basename(taskData.url!),
      totalSize: taskData.totalSize || 0,
      downloadedSize: 0,
      status: 'downloading',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    this.tasks.set(task.id, task);

    // Start download in background
    this.performDownload(task.id);

    return task;
  }

  private performDownload(taskId: string): void {
    const task = this.tasks.get(taskId);
    if (!task) return;

    const filePath = path.join(this.downloadDir, task.fileName);
    const file = fs.createWriteStream(filePath, { flags: 'a' });

    const protocol = task.url.startsWith('https') ? https : http;

    const request = protocol.get(task.url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        task.url = response.headers.location!;
        this.performDownload(taskId);
        return;
      }

      if (response.headers['content-length']) {
        task.totalSize = parseInt(response.headers['content-length']);
      }

      response.pipe(file);

      response.on('data', (chunk: Buffer) => {
        task.downloadedSize += chunk.length;
        task.updatedAt = Date.now();
      });

      file.on('finish', () => {
        file.close();
        task.status = 'completed';
        task.updatedAt = Date.now();
        this.activeDownloads.delete(taskId);
      });
    });

    request.on('error', (err) => {
      fs.unlink(filePath, () => {});
      task.status = 'error';
      task.updatedAt = Date.now();
      this.activeDownloads.delete(taskId);
    });

    this.activeDownloads.set(taskId, request);
  }

  pauseDownload(taskId: string): DownloadTask | null {
    const task = this.tasks.get(taskId);
    if (task) {
      task.status = 'paused';
      task.updatedAt = Date.now();
      const req = this.activeDownloads.get(taskId);
      if (req) {
        req.destroy();
        this.activeDownloads.delete(taskId);
      }
    }
    return task || null;
  }

  resumeDownload(taskId: string): DownloadTask | null {
    const task = this.tasks.get(taskId);
    if (task && task.status === 'paused') {
      task.status = 'downloading';
      task.updatedAt = Date.now();
      this.performDownload(taskId);
    }
    return task || null;
  }

  cancelDownload(taskId: string): DownloadTask | null {
    const task = this.tasks.get(taskId);
    if (task) {
      task.status = 'cancelled';
      task.updatedAt = Date.now();
      const req = this.activeDownloads.get(taskId);
      if (req) {
        req.destroy();
        this.activeDownloads.delete(taskId);
      }
      // Clean up partial file
      const filePath = path.join(this.downloadDir, task.fileName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    return task || null;
  }

  getAllProgress(): DownloadTask[] {
    return Array.from(this.tasks.values());
  }
}
