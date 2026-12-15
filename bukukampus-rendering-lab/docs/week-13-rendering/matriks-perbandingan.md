# Matriks Perbandingan Strategi Rendering Modern

**Nama:** Aulia Wulandari  
**NIM:** 60900124062  
**Tanggal:** 15 Desember 2026  
**Proyek:** BukuKampus Rendering Lab (Next.js 14.2.15 App Router)  
**Repositori:** lokal; URL Git belum tersedia.

## 1. Tabel perbandingan

| Dimensi evaluasi | CSR | SSR | SSG | ISR |
| --- | --- | --- | --- | --- |
| Mekanisme kerja utama | HTML awal berisi shell; browser menjalankan JS dan fetch API katalog 1,5 detik. | Server merender HTML pada tiap request setelah query stok simulasi 900 ms. | HTML dibuat pada build; panduan dan timestamp tetap hingga build baru. | HTML dibuat saat build, disajikan dari cache, diregenerasi setelah interval 30 detik dan request berikutnya. |
| Hydration, streaming & caching | Hydration shell; fetch no-store di baseline. Keranjang memakai state lokal dan kalkulasi ringan. | Komponen server tidak dihidrasi; komponen klien jika ada tetap dihidrasi. Suspense pada /streaming mengirim ulasan terpisah. | HTML siap; JS/hydration hanya untuk komponen klien. Aset dan halaman statis dapat dilayani CDN. | Full Route Cache untuk HTML/RSC; request setelah kedaluwarsa dapat menerima versi lama sambil regenerasi. |
| Core Web Vitals | LCP berisiko lambat karena fetch; INP berisiko tinggi karena kerja sinkron 280 ms; CLS berisiko dari banner telat. | LCP dipengaruhi TTFB query; INP cenderung ringan jika sedikit JS klien; CLS rendah bila ruang tetap. | LCP berpotensi cepat; INP bergantung JS klien; CLS rendah bila dimensi konten stabil. | LCP berpotensi cepat saat cache hit; INP bergantung hydration; CLS rendah jika layout stabil. |
| Kesiapan SEO | Sedang/rendah untuk katalog: produk tidak ada pada HTML awal. Keranjang tidak butuh SEO. | Tinggi: judul, harga dan stok tersedia pada HTML server. | Tinggi: isi panduan dapat dirayapi langsung dari HTML. | Tinggi: katalog dan harga tersedia dalam HTML cache. |
| Beban server & infrastruktur | HTML shell ringan, tetapi API tetap menerima request klien dan memerlukan kapasitas server. | CPU dan koneksi data per request; latensi dan biaya meningkat saat traffic tinggi. | Beban build, tetapi request ringan dan mudah dilayani cache/CDN. | Beban build dan regenerasi; lebih ringan dibanding SSR setiap request, memerlukan cache konsisten. |
| Frekuensi perubahan data | Dinamis/personal: jumlah keranjang berubah setiap klik. | Dinamis per request: estimasi stok terbaru dari simulasi. | Statis: panduan dan kebijakan jarang berubah. | Periodik: katalog dengan toleransi data lama sekitar interval cache atau lebih saat regenerasi. |
| Kelebihan utama | Interaksi cepat bila logika ringan; state privat tidak perlu render server; mudah mengubah jumlah. | Data dihitung tiap request; SEO baik; tidak menunggu fetch katalog di browser. | HTML siap, beban server rendah; SEO baik; stabil untuk konten jarang berubah. | Kecepatan cache, SEO baik, katalog dapat diperbarui tanpa build penuh. |
| Kekurangan / trade-off | Bergantung JS; fetch dapat menunda konten; tugas sinkron panjang mengganggu interaksi. | TTFB lebih tinggi; biaya render; perlu menangani kegagalan sumber data. | Data tidak berubah sampai build baru; waktu build bertambah bila halaman banyak. | Data dapat usang; regenerasi dipicu request; cache perlu aturan invalidasi. |
| Halaman cocok | /cart: kuantitas dan total lokal, tidak perlu SEO. | /ssr: promo dan stok simulasi; /streaming: detail dan ulasan lambat. | / dan /ssg: landing, panduan dan kebijakan. | /isr: katalog buku dan alat tulis. |
| Halaman tidak cocok | Katalog publik /isr karena SEO dan muat awal penting. | /ssg karena tidak perlu query pada tiap request. | /ssr karena stok berubah dan tidak layak dibekukan saat build. | /cart karena state pengguna tidak boleh disimpan dalam cache bersama. |

## 2. Analisis trade-off pada konteks proyek

BukuKampus perlu menampilkan daftar buku dengan cepat agar mahasiswa dapat segera memilih, sementara stok harus cukup segar. CSR baseline menunda isi katalog karena request API 1,5 detik, lalu menambahkan banner tanpa ruang cadangan setelah 1,8 detik. Kerja sinkron 280 ms saat klik berpotensi memperburuk respons interaksi. Besaran tersebut berasal dari kode, bukan nilai Core Web Vitals terukur. ISR dipilih untuk katalog publik agar HTML siap untuk mesin pencari dan pengunjung, dengan konsekuensi estimasi stok dapat usang. SSR dipilih ketika informasi stok perlu dihitung ulang per request; biaya utamanya adalah waktu tunggu query 900 ms.

SSG melayani panduan yang jarang berubah; CSR ringan sesuai untuk keranjang yang bersifat personal. Streaming menampilkan detail utama tanpa menunggu ulasan 1,8 detik. Ruang placeholder membantu menekan pergeseran layout, tetapi perlu divalidasi pada ukuran layar berbeda. Target evaluasi LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1; target tersebut bukan klaim hasil audit. TBT Lighthouse merupakan indikator blocking saat muat, bukan pengganti langsung INP.

## 3. Referensi

- Next.js 14 — Rendering: https://nextjs.org/docs/14/app/building-your-application/rendering
- Next.js 14 — Caching: https://nextjs.org/docs/14/app/building-your-application/caching
- Web Vitals: https://web.dev/articles/vitals
- Panduan Praktikum & Penyusunan Laporan — Pekan 13 (dokumen sumber dalam ZIP).
