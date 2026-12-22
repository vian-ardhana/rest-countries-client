
/**
 * Menghitung ringkasan statistik global negara.
 * @param {Array<Object>} countries
 * @returns {Object}
 */
function calculateCountryStats(countries) {
  const data = Array.isArray(countries) ? countries : [];

  const stats = {
    totalCountries: data.length,
    totalPopulation: 0,
    averagePopulation: 0,
    largestCountry: null,
    smallestCountry: null,
    regionCounts: {},
  };

  if (data.length === 0) {
    return stats;
  }

  data.forEach((country) => {
    const population = Number.isFinite(country.population)
      ? country.population
      : 0;

    const name = country.name && country.name.common
      ? country.name.common
      : 'Tidak diketahui';

    const region = country.region && country.region.trim()
      ? country.region.trim()
      : 'Tidak diketahui';

    stats.totalPopulation += population;

    stats.regionCounts[region] =
      (stats.regionCounts[region] || 0) + 1;

   const countryData = {
  name,
  population,
};

    if (
      !stats.largestCountry ||
      population > stats.largestCountry.population
    ) {
      stats.largestCountry = countryData;
    }

    if (
      !stats.smallestCountry ||
      population < stats.smallestCountry.population
    ) {
      stats.smallestCountry = countryData;
    }
  });

  stats.averagePopulation =
    stats.totalPopulation / stats.totalCountries;

  return stats;
}

module.exports = { calculateCountryStats };
