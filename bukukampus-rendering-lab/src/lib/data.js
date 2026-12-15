// Data simulasi BukuKampus; bukan inventaris toko nyata.
export const PRODUCTS = [
  { id: 1, name: "Buku Algoritma dan Pemrograman", category: "Buku Informatika", price: 89000, stock: 24, rating: 4.8, summary: "Materi dasar algoritma, pseudocode, dan latihan pemrograman." },
  { id: 2, name: "Buku Basis Data Relasional", category: "Buku Informatika", price: 95000, stock: 18, rating: 4.9, summary: "Panduan SQL, normalisasi, dan perancangan basis data." },
  { id: 3, name: "Buku Statistika Terapan", category: "Buku Referensi", price: 78000, stock: 15, rating: 4.7, summary: "Contoh analisis data dan latihan statistik untuk mahasiswa." },
  { id: 4, name: "Binder Catatan A5", category: "Alat Tulis", price: 35000, stock: 40, rating: 4.6, summary: "Binder isi ulang untuk mengatur catatan setiap mata kuliah." },
  { id: 5, name: "Paket Alat Tulis Praktikum", category: "Alat Tulis", price: 28000, stock: 32, rating: 4.8, summary: "Pena, pensil, penggaris, dan stabilo untuk aktivitas praktikum." },
  { id: 6, name: "Modul Pengembangan Web", category: "Buku Informatika", price: 65000, stock: 20, rating: 4.9, summary: "Latihan HTML, CSS, JavaScript dan dasar aplikasi web modern." }
];
export const REVIEWS = [
  { id: 101, user: "Rani", rating: 5, comment: "Contoh algoritmanya mudah dipahami untuk praktikum." },
  { id: 102, user: "Dimas", rating: 5, comment: "Latihan pseudocode membantu persiapan ujian." },
  { id: 103, user: "Nisa", rating: 4, comment: "Materi runtut dan cocok untuk mahasiswa pemula." }
];
export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
}
export async function simulateDelay(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export async function getProductsWithDelay(ms = 600) {
  await simulateDelay(ms);
  return { generatedAt: new Date().toISOString(), items: PRODUCTS.map(p => ({ ...p, liveStock: Math.max(0, p.stock - Math.floor(Math.random() * 3)) })) };
}
export async function getReviewsWithDelay(ms = 1800) {
  await simulateDelay(ms);
  return { fetchedAt: new Date().toISOString(), reviews: REVIEWS };
}
