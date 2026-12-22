// Test Case E: Response Code harus 200
// Memastikan REST Countries API merespons dengan HTTP status 200 (OK).
// Catatan: test ini butuh koneksi internet ke restcountries.com saat dijalankan.

const { getRawResponse } = require('../src/restClient');

describe('Test Case E - Response Code Harus 200', () => {
  test('status HTTP response dari API adalah 200', async () => {
    const response = await getRawResponse('?response_fields=names.common&limit=1');
    expect(response.status).toBe(200);
  }, 15000);
});
