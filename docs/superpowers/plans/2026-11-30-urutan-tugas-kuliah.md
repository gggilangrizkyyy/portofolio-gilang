# Urutan Tugas Kuliah Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tampilkan Tugas Pertemuan 6 di atas Tugas Pertemuan 7 di portofolio, dengan navbar tetap mengarah ke tugas pertama.

**Architecture:** Satu file HTML statis (`index.html`) memuat kedua section secara berurutan. Perubahan hanya memindahkan blok Pertemuan 6 ke atas blok Pertemuan 7 dan menukar nilai `id` kedua section; tidak ada komponen, CSS, atau data baru.

**Tech Stack:** HTML + Tailwind CDN, Git, Vercel (auto-deploy dari `main`), Chrome headless + CDP untuk verifikasi visual.

**Spec:** `docs/superpowers/specs/2026-11-30-urutan-tugas-kuliah-design.md`

## Global Constraints

- Satu file yang boleh diubah: `index.html`.
- Teks, gambar, warna, dan tautan di dalam kedua section tidak berubah.
- Navbar memakai `href="#tugas"`; tidak diubah.
- Dilarang menyentuh branch `latihan/ss-c` atau `daftar-tugas-kuliah/latihan-konflik.txt`.
- Akhirnya harus ada tepat satu `id="tugas"` dan satu `id="tugas-7"`; `id="tugas-6"` tidak boleh tersisa.

## Review Focus

- Urutan judul: “Daftar Tugas Kuliah” sebelum “Katalog Produk React” — verifikasi lewat evaluasi DOM di desktop dan mobile.
- Navbar “Tugas” menuju section Pertemuan 6 — verifikasi `document.querySelector('a[href="#tugas"]')` dan judul section `#tugas`.
- Tidak ada jejak `id="tugas-6"` di file — verifikasi `grep`.
- Tidak ada overflow horizontal pada 390 px — verifikasi `scrollWidth === innerWidth`.
- Gambar pratinjau tetap termuat — verifikasi `img.complete && img.naturalWidth > 0`.

---

### Task 1: Tukar posisi dan anchor kedua section tugas

**Files:**
- Modify: `index.html:569-1112`
- Verify: `docs/superpowers/plans/2026-11-30-urutan-tugas-kuliah.md` (dokumen ini)

**Interfaces:**
- Consumes: blok komentar `<!-- Bagian Tugas Kuliah (Pertemuan 7) -->` pada baris 569 dan `<!-- Bagian Tugas Kuliah (Pertemuan 6) -->` pada baris 680.
- Produces: urutan baru `<section id="tugas">` (Pertemuan 6) lalu `<section id="tugas-7">` (Pertemuan 7); keduanya langsung sebelum `</main>`.

- [ ] **Step 1: Rekam kondisi awal**

Run: `git status --short --branch && Select-String -Path index.html -Pattern 'id="tugas|Bagian Tugas Kuliah'`
Expected: branch `main` bersih; urutan `id="tugas"` (Pertemuan 7) sebelum `id="tugas-6"` (Pertemuan 6).

- [ ] **Step 2: Tukar kedua blok section**

Pindahkan seluruh blok Pertemuan 6 (komentar + `<section>` + isinya, baris 680–1112) ke sebelum komentar Pertemuan 7 (baris 569). Pertahankan isi kedua blok persis sama; hanya posisi yang berubah.

- [ ] **Step 3: Ubah nilai `id` kedua section**

Pada blok Pertemuan 6, ubah `<section id="tugas-6"` menjadi `<section id="tugas"`. Pada blok Pertemuan 7, ubah `<section id="tugas"` menjadi `<section id="tugas-7"`.

- [ ] **Step 4: Periksa struktur statis**

Run: `git diff --check && Select-String -Path index.html -Pattern 'id="tugas|Bagian Tugas Kuliah|href="#tugas"'`
Expected: diff bersih; `id="tugas"` (Pertemuan 6) muncul sebelum `id="tugas-7"`; tidak ada `id="tugas-6"`; `href="#tugas"` masih satu.

- [ ] **Step 5: Verifikasi urutan, anchor, dan layout di browser lokal**

Jalankan server statis di worktree, lalu Chrome headless + CDP pada 1440×1000 dan 390×844 dengan skrip pemeriksa yang mengevaluasi:

```js
JSON.stringify({
  firstHeading: document.querySelector('#tugas h2').textContent.trim(),
  secondHeading: document.querySelector('#tugas-7 h2').textContent.trim(),
  navTarget: document.querySelector('a[href="#tugas"]') !== null,
  imageLoaded: (() => { const i = document.querySelector('#tugas-7 img'); return i.complete && i.naturalWidth > 0; })(),
  innerWidth: window.innerWidth,
  scrollWidth: document.documentElement.scrollWidth,
})
```

Expected desktop: `firstHeading = "Daftar Tugas Kuliah"`, `secondHeading = "Katalog Produk React"`, `navTarget = true`, `imageLoaded = true`.
Expected mobile: sama, dengan `scrollWidth = 390` dan `innerWidth = 390`.

- [ ] **Step 6: Commit dan push**

```bash
git add index.html
git commit -m "refactor: show Pertemuan 6 task before Pertemuan 7"
git push origin main
```

- [ ] **Step 7: Verifikasi URL live**

Run: request ke `https://portofolio-gilang-iota.vercel.app/?v=<timestamp>` dengan `Cache-Control: no-cache`, lalu cek HTML mengandung blok Pertemuan 6 sebelum blok Pertemuan 7. Ulangi tiap 10 detik maksimal 10 kali.
Expected: status `200` dan urutan sesuai setelah Vercel selesai deploy.

- [ ] **Step 8: Laporkan hasil**

Sertakan URL live, hash commit, dan hasil cek desktop/mobile.
