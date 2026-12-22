
const { calculateCountryStats } = require('../src/statsCalculator');

describe('calculateCountryStats', () => {

  test('menghasilkan statistik kosong jika array kosong', () => {
    const result = calculateCountryStats([]);

    expect(result.totalCountries).toBe(0);
    expect(result.totalPopulation).toBe(0);
    expect(result.averagePopulation).toBe(0);
    expect(result.largestCountry).toBeNull();
    expect(result.smallestCountry).toBeNull();
    expect(result.regionCounts).toEqual({});
  });

  test('menangani population 0, null, dan tidak tersedia', () => {
    const countries = [
      {
        name: { common: 'Indonesia' },
        region: 'Asia',
        population: 0
      },
      {
        name: { common: 'Singapore' },
        region: 'Asia',
        population: null
      },
      {
        name: { common: 'Brunei' },
        region: 'Asia'
      }
    ];

    const result = calculateCountryStats(countries);

    expect(result.totalCountries).toBe(3);
    expect(result.totalPopulation).toBe(0);
    expect(result.averagePopulation).toBe(0);
    expect(Number.isNaN(result.averagePopulation)).toBe(false);
  });

  test('menghasilkan negara terbesar dan terkecil yang sama jika hanya satu negara', () => {
    const countries = [
      {
        name: { common: 'Indonesia' },
        region: 'Asia',
        population: 280000000
      }
    ];

    const result = calculateCountryStats(countries);

    expect(result.largestCountry).toEqual({
      name: 'Indonesia',
      population: 280000000
    });

    expect(result.smallestCountry).toEqual({
      name: 'Indonesia',
      population: 280000000
    });
  });

  test('memasukkan region kosong ke kategori Tidak diketahui', () => {
    const countries = [
      {
        name: { common: 'Negara A' },
        region: '',
        population: 100
      },
      {
        name: { common: 'Negara B' },
        population: 200
      }
    ];

    const result = calculateCountryStats(countries);

    expect(result.regionCounts).toEqual({
      'Tidak diketahui': 2
    });
  });

});
