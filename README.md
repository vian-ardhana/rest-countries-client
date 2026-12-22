# rest-countries-client

Tugas Besar &mdash; REST Client Sederhana untuk menampilkan data negara dari **Open Public API**
[REST Countries](https://restcountries.com).

---

## a. Nama Project dan Repository GitHub

- **Nama project:** `rest-countries-client`
- **Repository GitHub:** `https://github.com/vian-ardhana/rest-countries-client`
  *(ganti dengan URL repository asli setelah di-push)*

**Anggota Kelompok**


| Nama Lengkap | NPM | GitHub | Peran |
| :--- | :--- | :--- | :--- |
| Vian Ardhana | 2413030114 | @vian-ardhana | Maintainer (Ketua Tim) |
| Satria Kharisma A. S. | 2413030091 | @satriasaputra2733-ind | Developer |

---

## b. Deskripsi Project

`rest-countries-client` adalah REST Client sederhana berbasis **Node.js (JavaScript)** yang
mengambil dan menampilkan data negara (nama, ibu kota, wilayah, populasi, bendera) dari API
publik REST Countries (`https://restcountries.com/v3.1`).

Project terdiri dari dua bagian:

1. **CLI client** (`src/index.js`, `src/restClient.js`, `src/config.js`) &mdash; dipakai untuk
   pengambilan data sekaligus menjadi target pengujian otomatis (unit & integration test).
   Jalankan dengan:
   ```bash
   npm install
   node src/index.js            # tampilkan 10 negara pertama
   node src/index.js indonesia  # cari negara berdasarkan nama
   ```
2. **Halaman web** (`public/index.html`) &mdash; tampilan visual sederhana untuk mencari dan
   melihat data negara di browser. Cukup buka file tersebut langsung di browser.

### Mengenai API Key

REST Countries API sebenarnya **gratis dan tidak mewajibkan API key**. Karena tugas ini
mensyaratkan pengelolaan API key secara aman (poin "API Key tidak boleh kosong" dan
"gunakan GitHub Secret"), project ini tetap mewajibkan sebuah `RESTCOUNTRIES_API_KEY`
(disimpan di `.env` lokal / GitHub Secret, **tidak pernah di-hardcode di kode**) sebagai
latihan pola pengelolaan credential yang aman dan dikirim sebagai header `X-Api-Key`
pada setiap request.

Cara setup:
1. Salin `.env.example` menjadi `.env`, lalu isi nilai API key milik kelompok Anda.
2. Di GitHub: **Settings &rarr; Secrets and variables &rarr; Actions &rarr; New repository
   secret**, beri nama `RESTCOUNTRIES_API_KEY`, isi dengan nilai yang sama.

---

## c. Penjelasan Masing-masing Test Case

Pengujian memakai **Jest** (testing library untuk JavaScript/Node.js, setara PHPUnit di
PHP) dan **ESLint** untuk pengecekan syntax/style. Total 5 test case, di `tests/`:

| # | Test Case | File | Yang Diuji |
|---|---|---|---|
| A | **File exist** | `a_fileExist.test.js` | Memastikan file inti (`src/index.js`, `src/restClient.js`, `src/config.js`, `package.json`) benar-benar ada di project. |
| B | **Valid syntax** | `b_validSyntax.test.js` | Memastikan setiap file JavaScript bisa di-parse tanpa `SyntaxError` (memakai `require` dan `vm.Script`). Dilengkapi `npm run lint` (ESLint) di CI. |
| C | **API Key tidak boleh kosong** | `c_apiKey.test.js` | Memastikan aplikasi melempar error jika `RESTCOUNTRIES_API_KEY` kosong/tidak terdefinisi, dan berhasil membaca key jika terisi. |
| D | **Valid JSON response** | `d_validJsonResponse.test.js` | Memastikan response dari REST Countries API berupa array JSON dengan struktur data yang benar (punya properti `name.common`, dst). |
| E | **Response Code harus 200** | `e_responseCode.test.js` | Memastikan REST Countries API merespons dengan HTTP status `200 OK`. |

Jalankan semua test:
```bash
npm install
npm run lint   # cek syntax & style
npm test       # jalankan 5 test case
```

> **Catatan:** Test D dan E butuh koneksi internet ke `restcountries.com` saat dijalankan
> (bukan mock), karena memang dimaksudkan sebagai integration test terhadap API asli.

---

## d. Kesimpulan

- Project berhasil mengimplementasikan REST Client sederhana yang mengambil dan
  menampilkan data negara dari Open Public API (REST Countries), baik lewat CLI
  maupun halaman web.
- Kelima test case (file exist, valid syntax, API key tidak boleh kosong, valid JSON
  response, response code 200) berhasil diimplementasikan dan terverifikasi lolos
  pada lingkungan dengan akses internet ke API tujuan.
- Alur **GitHub Actions** (`.github/workflows/test.yml`) sudah disiapkan untuk berjalan
  otomatis pada setiap `push` dan `pull request` ke branch `main`, menjalankan ESLint
  lalu Jest, dengan API key diambil dari **GitHub Secret** (bukan hardcoded) &mdash;
  sehingga credential tetap aman meski workflow bersifat publik/terbuka.
- Pemisahan `config.js` (pengelolaan secret) dari `restClient.js` (logika HTTP) dan
  `index.js` (presentasi/CLI) membuat kode lebih mudah diuji secara terisolasi per
  test case.

---

## Struktur Project

```
rest-countries-client/
├── .github/workflows/test.yml   # CI: lint + test, trigger push & PR ke main
├── public/                      # halaman web (tampilan data)
│   ├── index.html
│   ├── style.css
│   └── app.js
├── src/
│   ├── config.js                # baca & validasi API key
│   ├── restClient.js             # logika REST client ke restcountries.com
│   └── index.js                  # entry point CLI
├── tests/
│   ├── a_fileExist.test.js
│   ├── b_validSyntax.test.js
│   ├── c_apiKey.test.js
│   ├── d_validJsonResponse.test.js
│   └── e_responseCode.test.js
├── .env.example
├── .eslintrc.json
├── .gitignore
├── package.json
└── README.md
```

## Cara Push ke GitHub

```bash
cd rest-countries-client
git init
git add .
git commit -m "Initial commit: rest-countries-client"
git branch -M main
git remote add origin https://github.com/<username>/rest-countries-client.git
git push -u origin main
```

Setelah itu, tambahkan secret `RESTCOUNTRIES_API_KEY` di
**Settings &rarr; Secrets and variables &rarr; Actions**, lalu buat Pull Request kecil
(mis. ubah README) untuk memicu workflow dan memastikan semua test lolos di tab **Actions**.
