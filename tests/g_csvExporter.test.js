const { countriesToCsv } = require('../src/csvExporter');

describe('countriesToCsv', () => {
  test('mengembalikan baris header saja untuk array kosong', () => {
    expect(countriesToCsv([])).toBe('Nama Negara,Ibu Kota,Wilayah,Populasi');
  });

  test('membungkus koma, tanda kutip ganda, dan baris baru sesuai RFC 4180', () => {
    const mockCountries = [
      {
        name: { common: 'Korea, Republic of' },
        capital: ['Seoul "Central"\nCity'],
        region: 'Asia',
        population: 51780579,
      },
    ];

    expect(countriesToCsv(mockCountries)).toBe(
      [
        'Nama Negara,Ibu Kota,Wilayah,Populasi',
        '"Korea, Republic of","Seoul ""Central""\nCity",Asia,51780579',
      ].join('\n')
    );
  });

  test('negara tanpa capital menghasilkan - (bukan \'-)', () => {
    const mockCountries = [
      {
        name: { common: 'Antarctica' },
        capital: [],
        region: 'Antarctic',
        population: 0,
      },
      {
        name: { common: 'Bouvet Island' },
        region: 'Antarctic',
      },
    ];

    const lines = countriesToCsv(mockCountries).split('\n');
    expect(lines[1]).toBe('Antarctica,-,Antarctic,0');
    expect(lines[2]).toBe('Bouvet Island,-,Antarctic,0');
  });

  test('memberi awalan tanda petik tunggal pada formula injection Excel', () => {
    const mockCountries = [
      {
        name: { common: '=SUM(A1)' },
        capital: ['+Jakarta'],
        region: '-Asia',
        population: 1000,
      },
      {
        name: { common: '@evil' },
        capital: ['Tokyo'],
        region: 'Asia',
        population: 2000,
      },
    ];

    const lines = countriesToCsv(mockCountries).split('\n');
    expect(lines[1]).toBe("'=SUM(A1),'+Jakarta,'-Asia,1000");
    expect(lines[2]).toBe("'@evil,Tokyo,Asia,2000");
  });
});