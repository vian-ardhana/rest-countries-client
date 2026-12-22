const CSV_HEADER = 'Nama Negara,Ibu Kota,Wilayah,Populasi';
const FORMULA_PREFIX_RE = /^[=+\-@]/;
const NEEDS_QUOTES_RE = /[",\r\n]/;

function sanitizeExcelFormula(value, allowBareDash = false) {
  const str = String(value ?? '');
  if (allowBareDash && str === '-') {
    return '-';
  }
  if (FORMULA_PREFIX_RE.test(str)) {
    return `'${str}`;
  }
  return str;
}

function escapeCsvField(value) {
  const str = String(value ?? '');
  if (!NEEDS_QUOTES_RE.test(str)) {
    return str;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function countriesToCsv(countries) {
  const rows = [CSV_HEADER];

  if (!Array.isArray(countries) || countries.length === 0) {
    return rows.join('\n');
  }

  for (const country of countries) {
    const rawName = country?.name?.common ?? '';
    const hasCapital =
      Array.isArray(country?.capital) &&
      country.capital.length > 0 &&
      country.capital[0] != null &&
      country.capital[0] !== '';
    const rawCapital = hasCapital ? country.capital[0] : '-';

    const hasRegion = country?.region != null && country.region !== '';
    const rawRegion = hasRegion ? country.region : '-';

    const rawPopulation = country?.population ?? 0;

    const name = escapeCsvField(sanitizeExcelFormula(rawName, false));
    const capital = escapeCsvField(sanitizeExcelFormula(rawCapital, !hasCapital));
    const region = escapeCsvField(sanitizeExcelFormula(rawRegion, !hasRegion));
    const population = escapeCsvField(rawPopulation);

    rows.push(`${name},${capital},${region},${population}`);
  }

  return rows.join('\n');
}

module.exports = { countriesToCsv };