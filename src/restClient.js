// src/restClient.js
// REST Client ke REST Countries API v5 (https://api.restcountries.com/countries/v5)

const { getApiKey } = require('./config');

const BASE_URL = 'https://api.restcountries.com/countries/v5';

/**
 * Mengubah nama field lama (v3.1) ke dot-path v5 agar kompatibel dengan tes & UI.
 * @param {string[]} fields
 * @returns {string[]}
 */
function mapFields(fields) {
  const mapped = [];

  fields.forEach((field) => {
    if (field === 'name') {
      mapped.push('names.common', 'names.official');
    } else if (field === 'capital') {
      mapped.push('capitals');
    } else if (field === 'flags') {
      mapped.push('flag.url_png', 'flag.url_svg', 'flag.description', 'flag.emoji');
    } else {
      mapped.push(field);
    }
  });

  return mapped;
}

/**
 * Menyesuaikan struktur item v5 agar properti name.common, capital, dan flags tetap tersedia.
 * @param {Object} item
 * @returns {Object}
 */
function normalizeCountry(item) {
  const normalized = Object.assign({}, item);

  if (item.names) {
    normalized.name = item.names;
  }
  if (Array.isArray(item.capitals)) {
    normalized.capital = item.capitals.map((cap) => (cap && cap.name ? cap.name : cap));
  }
  if (item.flag) {
    normalized.flags = {
      png: item.flag.url_png,
      svg: item.flag.url_svg,
      alt: item.flag.description,
      emoji: item.flag.emoji,
    };
  }

  return normalized;
}

/**
 * Melakukan request HTTP GET ke endpoint REST Countries API v5.
 * @param {string} path - contoh: '?response_fields=names.common' atau '/name?q=Indonesia'
 * @returns {Promise<Response>} raw fetch Response
 */
async function fetchFromApi(path) {
  const apiKey = getApiKey(); // Test Case C: memastikan API key tersedia sebelum request dikirim

  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
  });

  return response;
}

/**
 * Mengambil daftar semua negara (field dibatasi agar response ringan).
 * @param {string[]} fields
 * @param {{ limit?: number, offset?: number }} [options]
 * @returns {Promise<Array<Object>>}
 */
async function getAllCountries(fields = ['name', 'capital', 'region', 'population', 'flags'], options = {}) {
  const { limit = 100, offset = 0 } = options;
  const mappedFields = mapFields(fields);
  const queryParts = [];

  if (mappedFields.length > 0) {
    queryParts.push(`response_fields=${mappedFields.join(',')}`);
  }
  if (Number.isInteger(limit) && limit > 0) {
    queryParts.push(`limit=${limit}`);
  }
  if (Number.isInteger(offset) && offset > 0) {
    queryParts.push(`offset=${offset}`);
  }

  const query = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';
  const response = await fetchFromApi(query);

  if (!response.ok) {
    throw new Error(`Gagal mengambil data negara, status: ${response.status}`);
  }

  const json = await response.json();
  const objects = json && json.data && Array.isArray(json.data.objects) ? json.data.objects : null;

  if (!objects) {
    throw new Error('Format response API v5 tidak sesuai (data.objects tidak ditemukan)');
  }

  return objects.map(normalizeCountry);
}
/**
 * Mencari negara berdasarkan nama (partial match, case-insensitive).
 * @param {string} name
 * @returns {Promise<Array<Object>>}
 */
async function getCountryByName(name) {
  const response = await fetchFromApi(`/name?q=${encodeURIComponent(name)}`);

  if (!response.ok) {
    throw new Error(`Negara "${name}" tidak ditemukan, status: ${response.status}`);
  }

  const json = await response.json();
  const objects = json && json.data && Array.isArray(json.data.objects) ? json.data.objects : null;

  if (!objects) {
    throw new Error('Format response API v5 tidak sesuai (data.objects tidak ditemukan)');
  }

  return objects.map(normalizeCountry);
}

/**
 * Mengembalikan response mentah (dipakai untuk mengecek status code, dll).
 * @param {string} path
 * @returns {Promise<Response>}
 */
async function getRawResponse(path = '?response_fields=names.common&limit=1') {
  return fetchFromApi(path);
}

module.exports = { getAllCountries, getCountryByName, getRawResponse, BASE_URL };