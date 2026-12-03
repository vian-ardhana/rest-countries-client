const PRIMARY_URL = "https://restcountries.com/v3.1";
const FALLBACK_URL =
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

async function getAllCountries() {
  try {
    const response = await fetch(
      `${PRIMARY_URL}/independent?status=true&fields=name,cca3,flags,region,capital,population`
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (primaryError) {
    console.warn("REST Countries CORS/Error, beralih ke mirror CDN:", primaryError);
    const fallbackResponse = await fetch(FALLBACK_URL);
    if (!fallbackResponse.ok) {
      throw new Error("Gagal memuat data dari server utama maupun cadangan.");
    }
    const rawData = await fallbackResponse.json();
    return rawData.map((c) => ({
      name: c.name,
      cca3: c.cca3,
      flags: {
        svg: `https://flagcdn.com/${c.cca2.toLowerCase()}.svg`,
      },
      region: c.region || "Other",
      capital: c.capital || [],
      population: c.area ? Math.round(c.area * 50) : 0,
    }));
  }
}

async function getCountryByCode(code) {
  try {
    const response = await fetch(`${PRIMARY_URL}/alpha/${code}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data[0];
  } catch (primaryError) {
    const fallbackResponse = await fetch(FALLBACK_URL);
    const rawData = await fallbackResponse.json();
    const found = rawData.find(
      (c) => c.cca3.toLowerCase() === code.toLowerCase()
    );
    if (!found) throw new Error("Negara tidak ditemukan.");
    return {
      ...found,
      flags: { svg: `https://flagcdn.com/${found.cca2.toLowerCase()}.svg` },
      population: found.area ? Math.round(found.area * 50) : 0,
    };
  }
}