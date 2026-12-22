// scripts/serve.js
// Server statis + proxy API lokal (tanpa dependency tambahan) untuk folder public/
// Jalankan dengan: npm run serve
// lalu buka http://localhost:5500 di browser.

const http = require('http');
const fs = require('fs');
const path = require('path');
const { getAllCountries, getCountryByName } = require('../src/restClient');
const { calculateCountryStats } = require('../src/statsCalculator');
const { countriesToCsv } = require('../src/csvExporter');

const PORT = process.env.PORT || 5500;
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
let latestCountries = [];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url, `http://localhost:${PORT}`);
  const urlPath = requestUrl.pathname;

  if (urlPath === '/api/countries/stats') {
    const stats = calculateCountryStats(latestCountries);
    sendJson(res, 200, stats);
    return;
  }

  if (urlPath === '/api/countries/export') {
    const csv = countriesToCsv(latestCountries);
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="daftar-negara.csv"',
    });
    res.end(csv);
    return;
  }

  if (urlPath === '/api/countries') {
    const query = (requestUrl.searchParams.get('q') || '').trim();
    try {
      const data = query ? await getCountryByName(query) : await getAllCountries();

      if (Array.isArray(data)) {
        latestCountries = data;
      }

      sendJson(res, 200, data);
    } catch (err) {
      const match = err.message && err.message.match(/status:\s*(\d{3})/);
      const status = match ? Number(match[1]) : 500;
      sendJson(res, status, { error: err.message });
    }
    return;
  }

  const relativePath = urlPath === '/' ? '/index.html' : urlPath;
  const filePath = path.join(PUBLIC_DIR, decodeURIComponent(relativePath));

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 - File tidak ditemukan');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}  (Ctrl+C untuk berhenti)`);
});