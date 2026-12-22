// src/config.js
// Mengelola pengambilan API Key dari environment variable (.env lokal atau GitHub Secret di CI).
//
// Catatan: REST Countries API (restcountries.com) adalah API publik yang sebenarnya
// TIDAK mewajibkan API key. Namun tugas ini mensyaratkan adanya pengelolaan API Key
// secara aman via GitHub Secret, sehingga API key di sini digunakan sebagai:
//   1. Materi latihan menyimpan credential dengan benar (tidak di-hardcode, tidak di-commit).
//   2. Header tambahan "X-Api-Key" saat memanggil API (diabaikan oleh server, tapi
//      menunjukkan pola penggunaan API key yang benar seandainya API tujuan mewajibkannya).

require('dotenv').config();

function getApiKey() {
  const apiKey = process.env.RESTCOUNTRIES_API_KEY;

  if (!apiKey || apiKey.trim() === '') {
    throw new Error(
      'RESTCOUNTRIES_API_KEY tidak boleh kosong. ' +
      'Set di file .env (lokal) atau sebagai GitHub Secret bernama RESTCOUNTRIES_API_KEY (CI).'
    );
  }

  return apiKey;
}

module.exports = { getApiKey };
