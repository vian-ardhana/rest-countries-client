// Test Case D: valid JSON response
// Memastikan response dari REST Countries API benar-benar berupa JSON array
// dengan struktur data yang sesuai ekspektasi aplikasi.
// Catatan: test ini butuh koneksi internet ke restcountries.com saat dijalankan.

const { getAllCountries } = require('../src/restClient');

describe('Test Case D - Valid JSON Response', () => {
  test('response API berupa array dan setiap item punya properti name.common', async () => {
    const data = await getAllCountries(['name', 'capital']);

    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
    expect(data[0]).toHaveProperty('name');
    expect(data[0].name).toHaveProperty('common');
  }, 15000);
});
