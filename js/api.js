const BASE_URL = "https://restcountries.com/v3.1";

async function getAllCountries() {
  const response = await fetch(
    `${BASE_URL}/all?fields=name,cca3,flags,region,capital,population`
  );
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return await response.json();
}

async function getCountryByCode(code) {
  const response = await fetch(`${BASE_URL}/alpha/${code}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data[0];
}