const detailContainer = document.getElementById("country-detail");

async function initDetail() {
  const params = new URLSearchParams(window.location.search);
  const countryCode = params.get("code");

  if (!countryCode) {
    detailContainer.innerHTML = "<p>Kode negara tidak ditemukan di URL.</p>";
    return;
  }

  try {
    const country = await getCountryByCode(countryCode);
    renderCountryDetail(country);
  } catch (error) {
    detailContainer.innerHTML = `<p>Gagal memuat detail negara: ${error.message}</p>`;
  }
}

function renderCountryDetail(country) {
  const capital =
    country.capital && country.capital.length > 0
      ? country.capital.join(", ")
      : "-";
  const population = country.population
    ? country.population.toLocaleString("id-ID")
    : "-";
  const area = country.area ? `${country.area.toLocaleString("id-ID")} km²` : "-";
  const subregion = country.subregion || "-";

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "-";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((curr) =>
          typeof curr === "object" ? `${curr.name} (${curr.symbol || "-"})` : curr
        )
        .join(", ")
    : "-";

  const bordersHtml =
    country.borders && country.borders.length > 0
      ? country.borders
          .map(
            (borderCode) =>
              `<a href="detail.html?code=${borderCode}" class="badge">${borderCode}</a>`
          )
          .join("")
      : "<span>Tidak berbatasan darat dengan negara lain</span>";

  detailContainer.innerHTML = `
    <article class="detail-box">
      <div class="detail-grid">
        <img src="${country.flags.svg}" alt="Bendera ${country.name.common}" class="detail-flag" />
        <div class="detail-info">
          <h1>${country.name.common}</h1>
          <p class="official-name">${country.name.official}</p>
          <p><strong>Ibu Kota:</strong> ${capital}</p>
          <p><strong>Benua / Sub-benua:</strong> ${country.region} (${subregion})</p>
          <p><strong>Populasi:</strong> ${population} jiwa</p>
          <p><strong>Luas Wilayah:</strong> ${area}</p>
          <p><strong>Bahasa:</strong> ${languages}</p>
          <p><strong>Mata Uang:</strong> ${currencies}</p>
          <div class="borders-list">
            <strong>Negara Tetangga:</strong> ${bordersHtml}
          </div>
        </div>
      </div>
    </article>
  `;
}

initDetail();