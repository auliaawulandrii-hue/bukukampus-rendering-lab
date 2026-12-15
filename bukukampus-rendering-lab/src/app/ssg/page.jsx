export const dynamic = "force-static";

export default function SsgPage() {
  const buildTime = new Date().toISOString();

  return (
    <div>
      <section className="hero">
        <span className="badge badge-ssg">SSG — Static Site Generation</span>
        <h1>Panduan Belanja &amp; Kebijakan Penukaran BukuKampus</h1>
        <p style={{ marginTop: "0.5rem", color: "#475569" }}>
          Halaman ini dibuat menjadi HTML statis saat proses <code>npm run build</code>.
          Server tidak perlu menjalankan query database atau merender ulang saat pengguna membuka halaman ini.
        </p>
        <div className="meta-box">
          <strong>Waktu Build (Static Timestamp):</strong> <code>{buildTime}</code>
          <br />
          <em>Coba refresh berkali-kali pada mode produksi: timestamp tidak akan berubah karena disajikan langsung dari cache statis.</em>
        </div>
      </section>

      <section className="grid">
        <article className="card">
          <h3>1. Panduan Memilih Buku</h3>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Pilih judul sesuai mata kuliah, edisi yang disarankan dosen, dan kebutuhan praktikum.
          </p>
        </article>
        <article className="card">
          <h3>2. Pengambilan di Kampus</h3>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Dalam simulasi ini, pesanan dapat diambil di titik layanan kampus setelah dikonfirmasi.
          </p>
        </article>
        <article className="card">
          <h3>3. Kebijakan Penukaran</h3>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Buku cacat cetak dapat diajukan untuk penukaran dengan bukti transaksi sesuai kebijakan simulasi.
          </p>
        </article>
      </section>
    </div>
  );
}
