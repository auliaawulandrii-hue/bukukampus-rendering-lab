# BukuKampus — Rendering Lab Pekan 13

**Aulia Wulandari — 60900124062**

Studi kasus: toko buku referensi, modul, dan perlengkapan kuliah mahasiswa. Katalog CSR yang lambat, layout bergeser dan interaksi berat dibandingkan dengan pendekatan hybrid. Semua data dan stok merupakan simulasi, tidak ada transaksi nyata.

## Menjalankan di Windows
Ekstrak ZIP dan klik `JALANKAN.bat` (Node.js v18.17+ dan internet untuk instalasi). Alternatif, jalankan dari terminal di folder proyek:

```bash
npm ci
npm run build
npm start
```

Buka http://localhost:3000 di Chrome Incognito. Gunakan mode produksi untuk audit, bukan `npm run dev`.

| Rute | Strategi dan pengamatan |
|---|---|
| `/` | Landing statis, navigasi semua eksperimen |
| `/baseline-csr` | Fetch 1,5 s, banner 1,8 s, klik blocking ±280 ms (sengaja) |
| `/ssg` | Panduan, timestamp tetap setelah refresh |
| `/isr` | Katalog cache; setelah >30 s refresh, tunggu regenerasi, refresh lagi |
| `/ssr` | Stok simulasi per request, query 900 ms |
| `/streaming` | Detail utama, ulasan menyusul 1,8 s lewat Suspense |
| `/cart` | Keranjang lokal ringan; +/- dan total, reset ketika refresh |

## Laporan
Semua Markdown wajib ada pada `docs/week-13-rendering/`. Versi Word ada di folder `LAPORAN WORD/`. Panduan sumber tetap ada di `TUGAS MINGGU 13/`.

`npm run test:data` menguji integritas data simulasi (3 tes). `npm run profile:http` mengukur respons HTTP server berjalan, bukan metrik browser. Instruksi audit dan penempatan screenshot tersedia pada `docs/week-13-rendering/baseline-profiling/README.md`.

Status verifikasi: uji data 3/3 lulus pada Node 22; build dan audit Chrome belum berhasil dilakukan karena instalasi npm terhalang DNS. Isi metrik dan lampiran asli setelah menjalankan proyek. Repositori belum dipublikasikan ke GitHub/GitLab atau LMS.
