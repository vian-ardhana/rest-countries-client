const countriesGrid = document.getElementById("countries-grid");
const searchInput = document.getElementById("search-input");
const regionFilter = document.getElementById("region-filter");
const countryCount = document.getElementById("country-count");

let allCountries = [];

async function initCatalog() {
  try {
    const data = await getAllCountries();
    allCountries = data.sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );
    renderCountries(allCountries);
  } catch (error) {
    countryCount.textContent = "Gagal mengambil data dari REST Countries API.";
    countriesGrid.innerHTML = `<p>Terjadi kesalahan: ${error.message}</p>`;
  }
}

function renderCountries(countries) {
  countryCount.textContent = `Menampilkan ${countries.length} negara`;

  if (countries.length === 0) {
    countriesGrid.innerHTML = "<p>Tidak ada negara yang sesuai dengan pencarian.</p>";
    return;
  }

  countriesGrid.innerHTML = countries
    .map((country) => {
      const capital = country.capital && country.capital.length > 0 ? country.capital[0] : "-";
      const population = country.population.toLocaleString("id-ID");

      return `
        <article class="card">
          <img src="${country.flags.svg}" alt="Bendera ${country.name.common}" loading="lazy" />
          <div class="card-body">
            <h3>${country.name.common}</h3>
            <p><strong>Ibu Kota:</strong> ${capital}</p>
            <p><strong>Benua:</strong> ${country.region}</p>
            <p><strong>Populasi:</strong> ${population}</p>
            <a href="detail.html?code=${country.cca3}" class="btn-detail">Lihat Detail</a>
          </div>
        </article>
      `;
    })
    .join("");
}

function handleFilter() {
  const keyword = searchInput.value.toLowerCase().trim();
  const selectedRegion = regionFilter.value;

  const filtered = allCountries.filter((country) => {
    const matchesName = country.name.common.toLowerCase().includes(keyword);
    const matchesRegion = selectedRegion === "" || country.region === selectedRegion;
    return matchesName && matchesRegion;
  });

  renderCountries(filtered);
}

searchInput.addEventListener("input", handleFilter);
regionFilter.addEventListener("change", handleFilter);

initCatalog();