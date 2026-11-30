import assert from 'node:assert/strict'
import test from 'node:test'

const BASE_URL = process.env.PORTFOLIO_TEST_URL ?? 'http://127.0.0.1:4173/'

test('Pertemuan 6 tampil sebelum Pertemuan 7 dan navbar menuju tugas pertama', async () => {
  const response = await fetch(BASE_URL)
  assert.equal(response.status, 200)
  const html = await response.text()

  const marker6 = html.indexOf('<!-- Bagian Tugas Kuliah (Pertemuan 6) -->')
  const marker7 = html.indexOf('<!-- Bagian Tugas Kuliah (Pertemuan 7) -->')
  assert.notEqual(marker6, -1, 'blok Pertemuan 6 harus ada')
  assert.notEqual(marker7, -1, 'blok Pertemuan 7 harus ada')
  assert.ok(marker6 < marker7, 'Pertemuan 6 harus tampil sebelum Pertemuan 7')

  const section6 = html.indexOf('<section id="tugas"')
  const section7 = html.indexOf('<section id="tugas-7"')
  assert.notEqual(section6, -1, 'section pertama harus memakai id="tugas"')
  assert.notEqual(section7, -1, 'section kedua harus memakai id="tugas-7"')
  assert.ok(!html.includes('id="tugas-6"'), 'id lama tidak boleh tersisa')

  assert.match(html.slice(section6, marker7), /Daftar Tugas Kuliah/)
  assert.match(html.slice(section7), /Katalog Produk React/)
  assert.ok(html.includes('href="#tugas"'), 'navbar tetap menuju #tugas')
})
