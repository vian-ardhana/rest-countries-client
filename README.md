# rest-countries-client (GeoExplorer)

Tugas Besar &mdash; REST Client berbasis **Node.js (JavaScript)** untuk menampilkan, menganalisis, dan mengekspor data negara dari **REST Countries API v5** ([REST Countries](https://restcountries.com)).

---

## Deskripsi Project

`rest-countries-client` mengambil dan menampilkan data negara (nama, ibu kota, wilayah, populasi, bendera, dan informasi pendukung lainnya) dari endpoint **`https://api.restcountries.com/countries/v5`** (dengan batas katalog 100 negara pada `src/restClient.js`).

Project terdiri dari tiga komponen utama:

1. **CLI Client** (`src/index.js`, `src/restClient.js`, `src/config.js`) &mdash; dipakai untuk pengambilan data lewat terminal sekaligus menjadi basis pengujian otomatis.
   ```bash
   npm install
   node src/index.js            # tampilkan daftar negara
   node src/index.js indonesia  # cari negara berdasarkan nama
   ```
2. **Proxy Server Lokal** (`scripts/serve.js`) &mdash; melayani frontend dan endpoint internal `/api/` (termasuk `GET /api/countries/export`) di `http://localhost:5500` dengan *cache* memori agar `RESTCOUNTRIES_API_KEY` tetap aman di sisi server dan menghindari kendala CORS.
3. **Halaman Web (GeoExplorer)** (`public/index.html`, `public/style.css`, `public/app.js`) &mdash; antarmuka web interaktif dengan fitur:
   - Katalog hingga 100 negara dengan kartu negara (*lazy loading*), pencarian kata kunci, filter wilayah, dan *sorting* (`src/countryFilter.js`).
   - **Ringkasan Statistik Global** (*Issue #7 / PR #9*, `feat/global-stats` &mdash; `src/statsCalculator.js`).
   - **Ekspor Data ke CSV** (*Issue #8 / PR #10*, `feat/export-csv` &mdash; `src/csvExporter.js`, fungsi `countriesToCsv` berformat RFC 4180, proteksi *formula injection* Excel, *fallback* nilai kosong, dan tombol **Unduh CSV** di UI).

Jalankan aplikasi web melalui server lokal (jangan membuka `public/index.html` langsung sebagai file lokal):
```bash
npm install
npm run serve
```
Akses aplikasi di **`http://localhost:5500`**.

### Mengenai API Key

Akses ke REST Countries API v5 menggunakan API key yang dikelola melalui dashboard REST Countries dan dikirim pada header **`Authorization: Bearer <apiKey>`** di setiap request. Nilai key disimpan di `RESTCOUNTRIES_API_KEY` pada file `.env` lokal atau **GitHub Secret** dan **tidak pernah di-hardcode di kode maupun di-commit ke repositori**.

Cara setup:
1. Salin `.env.example` menjadi `.env`, lalu isi nilai `RESTCOUNTRIES_API_KEY` milik kelompok Anda.
2. Di GitHub: **Settings &rarr; Secrets and variables &rarr; Actions &rarr; New repository secret**, beri nama `RESTCOUNTRIES_API_KEY`, lalu isi dengan nilai yang sama.

---

## Tampilan Antarmuka

<img width="1917" height="1096" alt="rest" src="https://github.com/user-attachments/assets/fa6c1c60-0b38-4a8d-bd25-914e6abe60fd" />
<img width="1919" height="1083" alt="restt" src="https://github.com/user-attachments/assets/d72f01b2-bb9f-493c-975f-f1ec73b09df6" />



---

## Penjelasan Masing-masing Test Case

Pengujian memakai **Jest** (testing framework JavaScript/Node.js) dan **ESLint** untuk pengecekan *syntax* dan gaya kode. Total saat ini terdapat **7 test suite (20 skenario pengujian)** di folder `tests/` &mdash; terdiri dari **12 pengujian wajib (A&ndash;E)** dan **8 *unit test* fitur tambahan (F&ndash;G)**:

| # | Test Case | File | Jumlah Test | Yang Diuji |
| :---: | :--- | :--- | :---: | :--- |
| A | **File exist** | `a_fileExist.test.js` | 4 | Memastikan file inti project benar-benar tersedia. |
| B | **Valid syntax** | `b_validSyntax.test.js` | 3 | Memastikan file JavaScript dapat di-parse tanpa `SyntaxError`. Dilengkapi `npm run lint` (ESLint) di CI. |
| C | **API Key tidak boleh kosong** | `c_apiKey.test.js` | 3 | Memastikan aplikasi melempar error jika `RESTCOUNTRIES_API_KEY` kosong/tidak terdefinisi dan berhasil membacanya saat terisi. |
| D | **Valid JSON response** | `d_validJsonResponse.test.js` | 1 | Memastikan respons dari REST Countries API berupa array JSON dengan struktur data yang sesuai. |
| E | **Response Code harus 200** | `e_responseCode.test.js` | 1 | Memastikan REST Countries API merespons dengan HTTP status `200 OK`. |
| F | **Global Stats Calculator** | `f_statsCalculator.test.js` | 4 | *Unit test* kalkulasi ringkasan statistik global pada `src/statsCalculator.js` (PR #9 / `feat/global-stats`). |
| G | **CSV Exporter** | `g_csvExporter.test.js` | 4 | *Unit test* ekspor data ke CSV format RFC 4180, proteksi *formula injection*, dan *fallback* nilai kosong pada `src/csvExporter.js` (PR #10 / `feat/export-csv`). |

Jalankan seluruh pengecekan:
```bash
npm install
npm run lint   # cek syntax & style dengan ESLint
npm test       # jalankan 7 test suite (20 test case) dengan Jest
```
<img width="614" height="336" alt="npm test" src="https://github.com/user-attachments/assets/a504554d-a96a-46ef-8395-d39a72fdbdaf" />


> **Catatan:** Test D dan E merupakan *integration test* terhadap API asli (bukan mock), sehingga membutuhkan koneksi internet dan `RESTCOUNTRIES_API_KEY` yang valid di `.env` (lokal) atau GitHub Secrets (CI).

---

## Fitur Kolaborasi & Pull Request

Pengembangan fitur tambahan dikerjakan secara terpisah menggunakan *branch* fitur dan digabungkan ke `main` melalui *Pull Request* yang diverifikasi oleh CI:

- **PR #9 (`feat/global-stats` &mdash; Issue #7):** Penambahan modul kalkulasi ringkasan statistik global (`src/statsCalculator.js`), integrasi ke server & UI, serta *unit test* (`tests/f_statsCalculator.test.js`).
- **PR #10 (`feat/export-csv` &mdash; Issue #8):** Penambahan modul ekspor CSV aman (`src/csvExporter.js`), endpoint `GET /api/countries/export` di `scripts/serve.js`, tombol **Unduh CSV** di `public/app.js`, serta *unit test* (`tests/g_csvExporter.test.js`).

---

## Struktur Project

```text
rest-countries-client/
├── .github/workflows/
│   └── test.yml                  # CI: lint + test otomatis pada push & PR ke main
├── public/                       # antarmuka web (GeoExplorer)
│   ├── index.html
│   ├── style.css
│   └── app.js                    # pemanggilan /api/, render kartu, statistik & Unduh CSV
├── scripts/
│   └── serve.js                  # proxy lokal, cache memori & endpoint /api/countries/export
├── src/
│   ├── config.js                 # baca & validasi RESTCOUNTRIES_API_KEY
│   ├── restClient.js             # logika REST client ke REST Countries API v5
│   ├── countryFilter.js          # logika filter wilayah & sorting
│   ├── statsCalculator.js        # kalkulasi ringkasan statistik global
│   ├── csvExporter.js            # konversi data ke CSV (RFC 4180 + anti formula injection)
│   └── index.js                  # entry point CLI
├── tests/
│   ├── a_fileExist.test.js       # 4 test
│   ├── b_validSyntax.test.js     # 3 test
│   ├── c_apiKey.test.js          # 3 test
│   ├── d_validJsonResponse.test.js # 1 test
│   ├── e_responseCode.test.js    # 1 test
│   ├── f_statsCalculator.test.js # 4 test
│   └── g_csvExporter.test.js     # 4 test
├── .env.example
├── .eslintrc.json
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

---

## Nama Project dan Repository GitHub

- **Nama project:** `rest-countries-client`
- **Repository GitHub:** `https://github.com/vian-ardhana/rest-countries-client`

**Anggota Kelompok**

| Nama Lengkap | NPM | GitHub | Peran |
| :--- | :--- | :--- | :--- |
| Vian Ardhana | 2413030114 | @vian-ardhana | Maintainer (Ketua Tim) |
| Satria Kharisma A. S. | 2413030091 | @satriasaputra2733-ind | Developer |

---

## Kesimpulan

- Project berhasil mengimplementasikan REST Client dan antarmuka web **GeoExplorer** yang terintegrasi dengan **REST Countries API v5** melalui proxy lokal (`scripts/serve.js`) untuk menjaga keamanan API key serta mendukung fitur pencarian, filter, statistik global, dan ekspor CSV.
- Seluruh **7 *test suite* (20 skenario pengujian)** &mdash; mencakup pengujian wajib (A&ndash;E) dan *unit test* fitur tambahan (F&ndash;G) &mdash; terverifikasi lolos pada pipeline otomatis.
- Alur **GitHub Actions** (`.github/workflows/test.yml`) berjalan otomatis pada setiap `push` dan `pull request` ke branch `main` untuk menjalankan ESLint dan Jest menggunakan `RESTCOUNTRIES_API_KEY` dari **GitHub Secret**.
- Pemisahan tanggung jawab antara konfigurasi (`config.js`), klien API (`restClient.js`), logika fitur (`countryFilter.js`, `statsCalculator.js`, `csvExporter.js`), server proxy (`scripts/serve.js`), dan antarmuka (`public/`) membuat setiap modul mudah diuji dan dikembangkan secara kolaboratif.
