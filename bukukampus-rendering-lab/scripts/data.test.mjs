import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, REVIEWS, getProductsWithDelay, getReviewsWithDelay, formatRupiah } from '../src/lib/data.js';
test('Enam produk unik, harga dan stok valid', () => { assert.equal(PRODUCTS.length, 6); assert.equal(new Set(PRODUCTS.map(p=>p.id)).size, 6); assert.ok(PRODUCTS.every(p=>p.price>0 && p.stock>=0)); });
test('Data stok dinamis tetap dalam rentang simulasi', async () => { const data=await getProductsWithDelay(0); assert.ok(!Number.isNaN(Date.parse(data.generatedAt))); assert.ok(data.items.every(p=>p.liveStock<=p.stock && p.liveStock>=Math.max(0,p.stock-2))); });
test('Ulasan dan format harga', async () => { assert.deepEqual((await getReviewsWithDelay(0)).reviews,REVIEWS); assert.match(formatRupiah(89000), /89\.000/); });
