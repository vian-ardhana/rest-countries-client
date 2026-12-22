// src/index.js
// Entry point CLI: menampilkan data negara dari REST Countries API di terminal.
// Pemakaian:
//   node src/index.js            -> menampilkan 10 negara pertama
//   node src/index.js indonesia  -> mencari negara berdasarkan nama

const { getAllCountries, getCountryByName } = require('./restClient');

function printCountry(country) {
  const name = country.name?.common ?? 'Tidak diketahui';
  const capital = country.capital?.[0] ?? '-';
  const region = country.region ?? '-';
  const population = country.population?.toLocaleString('id-ID') ?? '-';

  console.log(`\uD83C\uDF0D ${name}`);
  console.log(`   Ibu kota : ${capital}`);
  console.log(`   Wilayah  : ${region}`);
  console.log(`   Populasi : ${population}`);
  console.log('');
}

async function main() {
  const keyword = process.argv[2];

  try {
    if (keyword) {
      console.log(`Mencari data negara: "${keyword}"...\n`);
      const countries = await getCountryByName(keyword);
      countries.forEach(printCountry);
    } else {
      console.log('Mengambil daftar negara (10 teratas)...\n');
      const countries = await getAllCountries();
      countries.slice(0, 10).forEach(printCountry);
      console.log(
        `... menampilkan 10 dari ${countries.length} negara. ` +
        'Jalankan "node src/index.js <nama_negara>" untuk mencari negara tertentu.'
      );
    }
  } catch (error) {
    console.error('Terjadi kesalahan:', error.message);
    process.exitCode = 1;
  }
}

main();
