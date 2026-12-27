// Lekki serwer gry To Nie Mój Kucyk! + wspólny Ranking Graczy w sieci lokalnej (0.0.0.0:8080)
const http = require('http');
const fs = require('fs');
const path = require('path');

const HOST = '0.0.0.0';
const PORT = 8080;
const ROOT = __dirname;
const RANKING_FILE = path.join(ROOT, 'ranking.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg'
};

const DEFAULT_RANKING = [
  { name: 'Blue Sketch (Lab)', score: 750, mode: 'Kampania', caught: 5, date: 'Lab MLP' },
  { name: 'Twilight Spark (Lab)', score: 520, mode: 'Kampania', caught: 3, date: 'Lab MLP' },
  { name: 'Minty Potion (Lab)', score: 300, mode: 'Kampania', caught: 2, date: 'Lab MLP' }
];

function loadRanking() {
  try {
    if (fs.existsSync(RANKING_FILE)) {
      const data = JSON.parse(fs.readFileSync(RANKING_FILE, 'utf8'));
      if (Array.isArray(data)) return data;
    }
  } catch (_) {}
  return [...DEFAULT_RANKING];
}

function saveRanking(list) {
  try {
    fs.writeFileSync(RANKING_FILE, JSON.stringify(list, null, 2), 'utf8');
  } catch (err) {
    console.error('Błąd zapisu rankingu:', err.message);
  }
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  // API: Pobierz ranking graczy
  if (urlPath === '/api/ranking' && req.method === 'GET') {
    const list = loadRanking()
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .slice(0, 20);
    return sendJson(res, 200, { ranking: list });
  }

  // API: Zapisz wynik gracza
  if (urlPath === '/api/ranking' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 4096) req.destroy();
    });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const rawName = String(parsed.name || '').trim().slice(0, 20);
        const name = rawName || 'Strażnik';
        const score = Math.max(0, Math.min(999999, Math.round(Number(parsed.score) || 0)));
        const caught = Math.max(0, Math.min(9999, Math.round(Number(parsed.caught) || 0)));
        const mode = String(parsed.mode || 'Kampania').slice(0, 24);
        const now = new Date();
        const date = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}`;

        const list = loadRanking();
        list.push({ name, score, mode, caught, date });
        list.sort((a, b) => (b.score || 0) - (a.score || 0));
        const top = list.slice(0, 20);
        saveRanking(top);
        return sendJson(res, 200, { ok: true, ranking: top });
      } catch (_) {
        return sendJson(res, 400, { ok: false, error: 'Nieprawidłowe dane' });
      }
    });
    return;
  }

  // Pliki statyczne
  let relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  relPath = path.normalize(relPath);
  if (relPath.startsWith('..') || relPath === 'ranking.json' || relPath === 'server.js') {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const filePath = path.join(ROOT, relPath);
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Serwer gry + Ranking Graczy działa na http://${HOST}:${PORT}/`);
});
