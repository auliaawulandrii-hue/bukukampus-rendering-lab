# ADR-001: Pemilihan Strategi Rendering Modern

**Nama:** Aulia Wulandari  
**NIM:** 60900124062  
**Tanggal:** 15 Desember 2026  
**Proyek:** BukuKampus Rendering Lab (Next.js 14.2.15 App Router)  
**Repositori:** lokal; URL Git belum tersedia.

**Status:** Keputusan arsitektur diimplementasikan pada kode; validasi browser masih tertunda.

## 1. Context

BukuKampus merupakan prototipe e-commerce buku referensi, modul, dan alat tulis mahasiswa. Permasalahan utama ialah katalog yang terlambat tampil, perubahan layout akibat banner, dan tombol yang sengaja lambat pada baseline. Katalog, detail, landing dan panduan perlu SEO tinggi; keranjang tidak memerlukan pengindeksan. Data panduan jarang berubah, katalog diperbarui periodik, stok simulasi dihitung tiap request, dan jumlah keranjang berubah setiap klik. Tidak ada database, pembayaran, autentikasi, atau inventaris nyata; fokus proyek adalah strategi rendering.

### Temuan baseline

| Rute | Strategi awal | LCP | INP | CLS | Hambatan utama |
| --- | --- | --- | --- | --- | --- |
| /baseline-csr | CSR | Belum diukur | Belum diukur | Belum diukur | Fetch 1.500 ms; banner 1.800 ms; blocking 280 ms (konfigurasi kode). |

Tiga uji data lokal lulus; instalasi Next.js gagal karena registry npm tidak dapat diakses. Belum ada audit Lighthouse atau Performance. Lihat [laporan profiling](./baseline-profiling/laporan-profiling.md).

## 2. Decision

Pendekatan hybrid rendering dipilih untuk setiap kebutuhan halaman.

| Halaman/rute | Strategi | Teknik pendukung |
| --- | --- | --- |
| / | SSG | HTML statis saat build; cache/CDN jika dideploy. |
| /ssg | SSG | force-static; timestamp tetap; rebuild saat kebijakan berubah. |
| /isr | ISR | revalidate = 30; stok estimasi dari cache. |
| /ssr | SSR | force-dynamic; hitung stok simulasi per request (900 ms). |
| /streaming | SSR + Streaming | Suspense; detail utama dahulu; placeholder ulasan 1.800 ms. |
| /cart | CSR ringan | Client Component, useState; kalkulasi total tanpa loop blocking. |
| /baseline-csr | CSR baseline | Eksperimen pembanding; tidak dipilih sebagai katalog produksi. |

## 3. Justification

**Landing dan panduan (SSG):** HTML siap mengurangi waktu tunggu server dan mendukung SEO; isi jarang berubah sehingga biaya rebuild dapat diterima.

**Katalog (ISR):** Menghilangkan fetch katalog setelah hydration, berpotensi memperbaiki LCP; HTML indeksabel. Stok hanya estimasi; validasi ulang sebelum transaksi nyata.

**Stok promo (SSR):** Perhitungan tiap request meningkatkan kesegaran simulasi. Query 900 ms dapat meningkatkan TTFB dan LCP; optimalkan query bila ada backend nyata.

**Detail (Streaming):** Suspense memisahkan ulasan yang lambat agar tidak memblokir detail utama. Placeholder disediakan untuk mengurangi CLS; ukur apakah dimensinya sesuai.

**Keranjang (CSR ringan):** State lokal dan reduce atas enam produk menghindari loop blocking 280 ms. SEO tidak diperlukan untuk state personal; INP perlu diuji langsung.

## 4. Consequences & mitigasi

**Dampak positif:** HTML publik berpotensi lebih cepat terlihat dan mudah diindeks; cache menekan kebutuhan render ulang; interaksi keranjang lebih sederhana. Target LCP ≤ 2,5 s, INP ≤ 200 ms dan CLS ≤ 0,1 merupakan sasaran evaluasi, bukan hasil.

- **Stok ISR dapat usang:** Beri label estimasi; cek ulang pada SSR; pada sistem nyata lakukan validasi atomik sebelum checkout dan invalidasi cache saat stok berubah.
- **SSR menunggu query:** Optimalkan sumber data, batasi waktu tunggu, dan sediakan penanganan gagal.
- **Streaming dapat menggeser layout:** Sesuaikan tinggi placeholder dengan konten dan viewport, lalu audit CLS.
- **Keranjang reset saat refresh:** State lokal adalah batasan simulasi; penyimpanan privat/persisten dapat ditambahkan bila diperlukan.
- **Cache dan pengukuran lebih kompleks:** Dokumentasikan per rute, uji mode produksi, ulangi pengukuran mobile, serta simpan bukti asli.

## 5. Referensi & lampiran

- [Matriks perbandingan](./matriks-perbandingan.md)
- [Profiling](./baseline-profiling/)
- Next.js 14 — Rendering: https://nextjs.org/docs/14/app/building-your-application/rendering
- Next.js 14 — Caching: https://nextjs.org/docs/14/app/building-your-application/caching
- Web Vitals: https://web.dev/articles/vitals
- Panduan Praktikum & Penyusunan Laporan — Pekan 13 (dokumen sumber dalam ZIP).
