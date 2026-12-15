# Bukti profiling yang harus dilengkapi

1. Jalankan JALANKAN.bat. Buka Chrome Incognito, akses http://localhost:3000/baseline-csr.
2. F12 → Lighthouse → Navigation / Mobile / Performance + SEO → Analyze page load. Screenshot ringkasan sebagai `lighthouse-baseline-csr.png`. Audit `/isr` dan simpan `lighthouse-isr.png`.
3. Performance → CPU 4x slowdown dan Slow 4G → Record, reload, tunggu katalog muncul, klik tombol tambah 1–2 kali, Stop. Screenshot flame chart yang memuat long task sebagai `performance-flamechart-csr.png`. Catat interaction latency jika tersedia; jangan samakan dengan TBT.
4. Network → Disable cache → reload tiap rute → request document → Timing (Waiting for server response) dan Response. Catat TTFB.
5. Isi angka nyata di `laporan-profiling.md`, update ADR, dan hapus komentar HTML pada tautan gambar.
6. Opsional, jalankan `npm run profile:http` pada terminal baru saat server aktif. Hasil `http-results.json` mengukur waktu respons HTTP dari Node, bukan Core Web Vitals.
