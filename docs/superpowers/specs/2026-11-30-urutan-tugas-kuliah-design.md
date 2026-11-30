# Design: Urutan Tugas Kuliah di Portofolio

**Tanggal:** 2026-11-30
**Status:** menunggu persetujuan

## Intent

Pengunjung portofolio harus melihat **Tugas Pertemuan 6** lebih dulu, diikuti **Tugas Pertemuan 7**. Sekarang urutannya terbalik: Pertemuan 7 berada di atas Pertemuan 6.

## Goals

- Bagian `#tugas` menampilkan Pertemuan 6 (“Daftar Tugas Kuliah”) sebagai section pertama.
- Bagian Pertemuan 7 (“Katalog Produk React”) berada tepat di bawahnya dengan `id="tugas-7"`.
- Menu navbar **Tugas Kuliah** tetap mengarah ke section tugas pertama.

## Non-goals

- Tidak mengubah isi, teks, warna, atau gambar kedua section.
- Tidak mengubah aplikasi `katalog-produk` maupun link eksternalnya.
- Tidak menambah section atau tautan navigasi baru.

## Constraints

- Satu file yang disentuh: `index.html` di root repo portofolio.
- Perubahan dilakukan di worktree `portofolio-tugas7` pada branch `main`, lalu di-push.
- Branch kerja lain (`latihan/ss-c`) dan file latihan konflik tidak boleh tersentuh.
- Setelah push, Vercel otomatis deploy ulang; verifikasi dilakukan pada URL live.

## Approaches

1. **Tukar blok + pindahkan anchor (dipilih).** Pindahkan seluruh blok Pertemuan 6 ke atas Pertemuan 7, beri `id="tugas"` pada Pertemuan 6 dan `id="tugas-7"` pada Pertemuan 7. Navbar tidak perlu diubah karena sudah menuju `#tugas`. Trade-off: satu link lama `#tugas-6` (jika ada) tidak lagi valid, tetapi tidak ada tautan_internal lain yang memakainya.
2. **Tukar blok saja (ditolak).** `id` tetap seperti sekarang. Lebih sedikit perubahan, tetapi navbar melompat ke Pertemuan 7 yang ada di bawah, sehingga tidak sesuai dengan urutan tampilan.

## Implementasi

- Pindahkan komentar dan blok `<!-- Bagian Tugas Kuliah (Pertemuan 6) -->` beserta `<section>`-nya ke sebelum blok Pertemuan 7.
- Ubah `<section id="tugas-6" ...>` menjadi `<section id="tugas" ...>`.
- Ubah `<section id="tugas" ...>` pada blok Pertemuan 7 menjadi `<section id="tugas-7" ...>`.
- Pastikan tidak ada sisa `id="tugas-6"` maupun dua section dengan `id="tugas"`.

## Verifikasi

- `git diff --check` bersih.
- Periksa urutan `h2`: “Daftar Tugas Kuliah” lalu “Katalog Produk React”.
- Periksa `href="#tugas"` di navbar mengarah ke section Pertemuan 6.
- Cek desktop 1440 px dan mobile 390 px: tidak ada overflow horizontal, gambar termuat.
- Cek URL live setelah deploy: section tampil sesuai urutan baru.
