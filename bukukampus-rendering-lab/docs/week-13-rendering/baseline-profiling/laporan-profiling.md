# Laporan Baseline Browser Profiling — Pekan 13

**Nama:** Aulia Wulandari  
**NIM:** 60900124062  
**Tanggal:** 15 Desember 2026  
**Proyek:** BukuKampus Rendering Lab (Next.js 14.2.15 App Router)  
**Repositori:** lokal; URL Git belum tersedia.

**Status:** Uji data lokal dengan Node.js 22: 3/3 lulus. Instalasi dependensi gagal di lingkungan ini karena DNS registry.npmjs.org tidak dapat diresolusikan. Build, pengujian UI, metrik browser, dan screenshot belum tersedia. Tidak ada angka atau gambar audit yang direkayasa.

## Tabel hasil pengukuran

| Rute | LCP (s) | INP/TBT (ms) | CLS | TTFB (ms) | Performance/SEO |
| --- | --- | --- | --- | --- | --- |
| /baseline-csr | Belum diukur | Belum diukur | Belum diukur | Belum diukur | Belum diukur |
| /isr | Belum diukur | Belum diukur | Belum diukur | Belum diukur | Belum diukur |
| /ssg | Belum diukur | Belum diukur | Belum diukur | Belum diukur | Belum diukur |
| /ssr | Belum diukur | Belum diukur | Belum diukur | Belum diukur | Belum diukur |
| /streaming | Belum diukur | Belum diukur | Belum diukur | Belum diukur | Belum diukur |
| /cart | Belum diukur | Belum diukur | Belum diukur | Belum diukur | Belum diukur |

## Bottleneck berdasarkan inspeksi kode (belum dikonfirmasi flame chart)

- **Fetch katalog di browser:** useEffect → /api/products?delay=1500; konten produk tidak ada di HTML awal. Risiko LCP lambat (elemen LCP aktual perlu diperiksa).
- **Banner terlambat:** setTimeout 1800 ms menambah banner di atas hero tanpa reservasi ruang. Berpotensi memicu CLS.
- **Main-thread blocking:** simulateHeavyClientWork() berputar selama ±280 ms pada klik; berpotensi menghasilkan long task >50 ms dan INP buruk. Ini durasi rancangan, bukan INP terukur.

## Prosedur verifikasi

Mode produksi: npm ci, npm run build, npm start. Chrome Incognito → Lighthouse Navigation, Mobile, Performance + SEO; audit baseline dan ISR, ulangi tiga kali jika memungkinkan. Performance: CPU 4×, Slow 4G, rekam navigasi dan 1–2 klik keranjang. Network: Disable cache; bandingkan HTML Response dan TTFB baseline, SSG, SSR. SSG timestamp tetap; ISR periksa setelah >30 detik dan reload dua kali; SSR timestamp baru; Streaming ulasan menyusul.

## Lampiran

Belum tersedia; simpan hasil asli dengan nama `lighthouse-baseline-csr.png` dan `performance-flamechart-csr.png` di folder ini. Setelah berkas tersedia, aktifkan tautan gambar berikut dengan menghapus komentar HTML.

<!-- ![Lighthouse](./lighthouse-baseline-csr.png) -->
<!-- ![Performance](./performance-flamechart-csr.png) -->
