// public/app.js
// Halaman ini memanggil proxy lokal (/api/countries) di scripts/serve.js agar
// API key v5 tetap tersimpan di .env (tidak terekspos di sisi klien) dan bebas CORS.

const API_URL = '/api/countries';

const resultsEl = document.getElementById('results');
const statusEl = document.getElementById('status');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const resetBtn = document.getElementById('resetBtn');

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
      return;
    }

    const toShow = keyword ? data : data.slice(0, 12);
    render(toShow);
    statusEl.textContent = `Menampilkan ${toShow.length} dari ${data.length} negara ditemukan.`;
  } catch (error) {
    resultsEl.innerHTML = '<p class="empty">Negara tidak ditemukan atau terjadi kesalahan.</p>';
    statusEl.textContent = `Gagal memuat data: ${error.message}`;
  }
}

function render(countries) {
  resultsEl.innerHTML = countries.map(countryCard).join('');
}

function countryCard(country) {
  const name = country.name?.common ?? 'Tidak diketahui';
  const capital = country.capital?.[0] ?? '-';
  const region = country.region ?? '-';
  const population = (country.population ?? 0).toLocaleString('id-ID');
  const flag = country.flags?.png ?? '';

  return `
    <article class="stamp">
      <img src="${flag}" alt="Bendera ${name}" loading="lazy" />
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

search('');