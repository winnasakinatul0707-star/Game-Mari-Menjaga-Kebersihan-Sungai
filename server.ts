import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

interface LeaderboardRecord {
  id: string;
  name: string;
  score: number;
  stars: number;
  badgesCount: number;
  completedLevels: number;
  hasCrown: boolean;
  updatedAt: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '.data');
const DATA_FILE = path.resolve(DATA_DIR, 'leaderboard.json');

function readStoredEntries(): LeaderboardRecord[] {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredEntries(entries: LeaderboardRecord[]): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2), 'utf-8');
  } catch {
    // Ignore disk write issues in read-only sandboxes
  }
}

const entriesMap = new Map<string, LeaderboardRecord>();
for (const item of readStoredEntries()) {
  if (item && typeof item.id === 'string') {
    entriesMap.set(item.id, item);
  }
}

function getSortedEntries(): LeaderboardRecord[] {
  return Array.from(entriesMap.values())
    .sort((a, b) => b.score - a.score || b.stars - a.stars || a.name.localeCompare(b.name))
    .slice(0, 100);
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/leaderboard', (_req: Request, res: Response) => {
    res.json({ entries: getSortedEntries() });
  });

  app.post('/api/leaderboard', (req: Request, res: Response) => {
    const body = (req.body || {}) as Partial<LeaderboardRecord>;
    const rawId = typeof body.id === 'string' ? body.id.trim() : '';
    const rawName = typeof body.name === 'string' ? body.name.trim() : '';

    if (!rawId || rawId.length > 64 || !/^[a-zA-Z0-9_\-]+$/.test(rawId)) {
      res.status(400).json({ error: 'ID siswa tidak valid' });
      return;
    }

    const safeName = (rawName || 'Petualang Cilik').slice(0, 32);
    const safeScore = Math.max(0, Math.min(5000, Math.floor(Number(body.score) || 0)));
    const safeStars = Math.max(0, Math.min(15, Math.floor(Number(body.stars) || 0)));
    const safeBadges = Math.max(0, Math.min(12, Math.floor(Number(body.badgesCount) || 0)));
    const safeCompleted = Math.max(
      0,
      Math.min(5, Math.floor(Number(body.completedLevels) || 0))
    );
    const safeCrown = Boolean(body.hasCrown);

    const record: LeaderboardRecord = {
      id: rawId,
      name: safeName,
      score: safeScore,
      stars: safeStars,
      badgesCount: safeBadges,
      completedLevels: safeCompleted,
      hasCrown: safeCrown,
      updatedAt: new Date().toISOString(),
    };

    entriesMap.set(rawId, record);
    const sorted = getSortedEntries();
    writeStoredEntries(sorted);

    res.json({ entries: sorted });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
