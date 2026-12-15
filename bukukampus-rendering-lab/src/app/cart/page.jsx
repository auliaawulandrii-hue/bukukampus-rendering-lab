"use client";
import { useState } from "react";
import { PRODUCTS, formatRupiah } from "@/lib/data";

export default function CartPage() {
  const [quantities, setQuantities] = useState({});
  const change = (id, delta) => setQuantities(prev => ({...prev, [id]: Math.max(0, (prev[id] || 0) + delta)}));
  const count = PRODUCTS.reduce((sum, p) => sum + (quantities[p.id] || 0), 0);
  const total = PRODUCTS.reduce((sum, p) => sum + p.price * (quantities[p.id] || 0), 0);
  return <div>
    <section className="hero"><span className="badge badge-ssg">CSR — Interaktif ringan</span><h1>Keranjang BukuKampus</h1><p>Simulasi keranjang lokal tanpa transaksi atau pengecekan stok nyata. Perubahan jumlah dilakukan langsung di browser; data reset saat refresh.</p><div className="meta-box" aria-live="polite">Jumlah: {count} item · Total: {formatRupiah(total)}</div></section>
    <section className="grid">{PRODUCTS.map(p => <article className="card" key={p.id}><small>{p.category}</small><h3>{p.name}</h3><div className="price">{formatRupiah(p.price)}</div><div className="quantity"><button className="btn" disabled={!quantities[p.id]} onClick={() => change(p.id, -1)} aria-label={`Kurangi ${p.name}`}>−</button><span>{quantities[p.id] || 0}</span><button className="btn" onClick={() => change(p.id, 1)} aria-label={`Tambah ${p.name}`}>+</button></div></article>)}</section>
  </div>;
}
