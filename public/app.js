// public/app.js
// Halaman ini memanggil proxy lokal (/api/countries) di scripts/serve.js agar
// API key v5 tetap tersimpan di .env (tidak terekspos di sisi klien) dan bebas CORS.

const API_URL = '/api/countries';

const resultsEl = document.getElementById('results');
const statusEl = document.getElementById('status');
const statsEl = document.getElementById('stats');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const resetBtn = document.getElementById('resetBtn');
const exportCsvBtn = document.getElementById('exportCsvBtn');

async function search(keyword) {
  statusEl.textContent = 'Memuat data negara\u2026';
  resultsEl.innerHTML = '';

  try {
    const url = keyword
      ? `${API_URL}?q=${encodeURIComponent(keyword)}`
      : API_URL;

    const response = await fetch(url);
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(data?.error || `status ${response.status}`);
    }

    if (!Array.isArray(data) || data.length === 0) {
      resultsEl.innerHTML = '<p class="empty">Negara tidak ditemukan.</p>';
      statusEl.textContent = 'Menampilkan 0 dari 0 negara ditemukan.';
      await loadStats();
      return;
    }

    const toShow = data;
    render(toShow);
    statusEl.textContent = `Menampilkan ${toShow.length} dari ${data.length} negara ditemukan.`;
    await loadStats();
  } catch (error) {
    resultsEl.innerHTML = '<p class="empty">Negara tidak ditemukan atau terjadi kesalahan.</p>';
    statusEl.textContent = `Gagal memuat data: ${error.message}`;
    await loadStats();
  }
}

function renderStats(stats) {
  if (!statsEl) return;

  if (!stats || !stats.totalCountries) {
    statsEl.innerHTML = '<p class="empty">Statistik belum tersedia.</p>';
    return;
  }

  const fmt = (n) => (Number.isFinite(Number(n)) ? Number(n).toLocaleString('id-ID') : '-');
  const largest = stats.largestCountry
    ? `${escapeHtml(stats.largestCountry.name)} (${fmt(stats.largestCountry.population)})`
    : '-';
  const smallest = stats.smallestCountry
    ? `${escapeHtml(stats.smallestCountry.name)} (${fmt(stats.smallestCountry.population)})`
    : '-';
  const regions = stats.regionCounts && typeof stats.regionCounts === 'object'
    ? Object.entries(stats.regionCounts)
        .map(([region, count]) => `${escapeHtml(region)}: ${fmt(count)}`)
        .join(' · ')
    : '-';

  statsEl.innerHTML = `
    <div class="stats-grid">
      <div><strong>Total Negara</strong><span>${fmt(stats.totalCountries)}</span></div>
      <div><strong>Total Populasi</strong><span>${fmt(stats.totalPopulation)}</span></div>
      <div><strong>Rata-rata Populasi</strong><span>${fmt(Math.round(stats.averagePopulation || 0))}</span></div>
      <div><strong>Terbesar</strong><span>${largest}</span></div>
      <div><strong>Terkecil</strong><span>${smallest}</span></div>
    </div>
    <p class="stats-regions">Wilayah: ${regions}</p>
  `;
}

async function loadStats() {
  if (!statsEl) return;
  try {
    const response = await fetch('/api/countries/stats');
    if (!response.ok) {
      throw new Error(`status ${response.status}`);
    }
    const stats = await response.json();
    renderStats(stats);
  } catch {
    renderStats(null);
  }
}

async function exportCsv() {
  const prevText = statusEl.textContent;
  statusEl.textContent = 'Menyiapkan file CSV\u2026';

  try {
    const response = await fetch('/api/countries/export');
    if (!response.ok) {
      throw new Error(`status ${response.status}`);
    }

    const blob = await response.blob();
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = 'daftar-negara.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(downloadUrl);

    statusEl.textContent = 'File daftar-negara.csv berhasil diunduh.';
  } catch (error) {
    statusEl.textContent = `Gagal mengunduh CSV: ${error.message}`;
  } finally {
    setTimeout(() => {
      if (statusEl.textContent.startsWith('Menyiapkan file CSV') || statusEl.textContent.startsWith('File daftar-negara.csv')) {
        statusEl.textContent = prevText;
      }
    }, 2500);
  }
}

function render(countries) {
  resultsEl.innerHTML = countries.map(countryCard).join('');
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[ch];
  });
}

function createFlagFallback(emoji) {
  const safeEmoji = emoji ? escapeHtml(emoji) : '';
  const content = safeEmoji
    ? `<text x="160" y="105" font-size="64" text-anchor="middle" dominant-baseline="middle">${safeEmoji}</text>`
    : '<text x="160" y="100" font-size="15" font-family="sans-serif" fill="#6f6552" text-anchor="middle">Bendera tidak tersedia</text>';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#ebe4d1"/><rect x="6" y="6" width="308" height="188" fill="none" stroke="#c8bfa6" stroke-width="2" stroke-dasharray="6 4"/>${content}</svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function countryCard(country) {
  const name = country.name?.common ?? 'Tidak diketahui';
  const capital = country.capital?.[0] ?? '-';
  const region = country.region ?? '-';
  const population = (country.population ?? 0).toLocaleString('id-ID');
  const flagPng = country.flags?.png ?? '';
  const flagSvg = country.flags?.svg ?? '';
  const flagEmoji = country.flags?.emoji ?? '';

  let flagSrc = createFlagFallback(flagEmoji);
  let fallbackStep = 'done';

  if (flagPng) {
    flagSrc = flagPng;
    fallbackStep = 'png';
  } else if (flagSvg) {
    flagSrc = flagSvg;
    fallbackStep = 'svg';
  }

  return `
    <article class="stamp">
      <img
        src="${escapeHtml(flagSrc)}"
        data-svg="${escapeHtml(flagSvg)}"
        data-emoji="${escapeHtml(flagEmoji)}"
        data-fallback-step="${fallbackStep}"
        alt="Bendera ${escapeHtml(name)}"
        loading="lazy"
      />
      <h2>${name}</h2>
      <dl>
        <dt>Ibu kota</dt><dd>${capital}</dd>
        <dt>Wilayah</dt><dd>${region}</dd>
        <dt>Populasi</dt><dd>${population}</dd>
      </dl>
    </article>
  `;
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  search(searchInput.value.trim());
});

resetBtn.addEventListener('click', () => {
  searchInput.value = '';
  search('');
});

if (exportCsvBtn) {
  exportCsvBtn.addEventListener('click', exportCsv);
}

resultsEl.addEventListener('error', (event) => {
  const img = event.target;
  if (!img || img.tagName !== 'IMG') {
    return;
  }

  const step = img.dataset.fallbackStep;
  const svgFallback = img.dataset.svg;

  if (step === 'png' && svgFallback && svgFallback !== img.getAttribute('src')) {
    img.dataset.fallbackStep = 'svg';
    img.src = svgFallback;
    return;
  }

  if (step !== 'done') {
    img.dataset.fallbackStep = 'done';
    img.src = createFlagFallback(img.dataset.emoji);
  }
}, true);

search('');