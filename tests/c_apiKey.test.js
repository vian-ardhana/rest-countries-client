// Test Case C: API Key tidak boleh kosong
// Memastikan aplikasi menolak berjalan jika RESTCOUNTRIES_API_KEY tidak diset / kosong,
// dan berhasil mengembalikan API key jika memang terisi.
//
// dotenv di-mock agar tidak memuat ulang file .env lokal saat modul di-reset,
// supaya test ini hanya bergantung pada process.env yang kita atur sendiri.
jest.mock('dotenv', () => ({ config: jest.fn() }));

describe('Test Case C - API Key Tidak Boleh Kosong', () => {
  const ORIGINAL_ENV = process.env.RESTCOUNTRIES_API_KEY;

  afterEach(() => {
    process.env.RESTCOUNTRIES_API_KEY = ORIGINAL_ENV;
    jest.resetModules();
  });

  test('melempar error jika API key adalah string kosong', () => {
    jest.resetModules();
    process.env.RESTCOUNTRIES_API_KEY = '';
    const { getApiKey } = require('../src/config');
    expect(() => getApiKey()).toThrow(/tidak boleh kosong/i);
  });

  test('melempar error jika API key tidak terdefinisi', () => {
    jest.resetModules();
    delete process.env.RESTCOUNTRIES_API_KEY;
    const { getApiKey } = require('../src/config');
    expect(() => getApiKey()).toThrow();
  });

  test('berhasil mengembalikan API key jika terisi dengan benar', () => {
    jest.resetModules();
    process.env.RESTCOUNTRIES_API_KEY = 'rc_live_bc6c53a11dca428ba5535f2b7fc3c199';
    const { getApiKey } = require('../src/config');
    expect(getApiKey()).toBe('rc_live_bc6c53a11dca428ba5535f2b7fc3c199');
  });
});
