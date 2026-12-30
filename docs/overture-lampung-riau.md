# Tahap 4 Overture di Lampung dan Riau

Perbandingan memakai revisi `10f52d01e` dan Overture Buildings `2026-12-16.0`. Data awal sudah memuat [pilot Lampung Tengah dan Pekanbaru](pilot-overture.md). Kedua daerah itu diperiksa ulang dan menghasilkan nol tambahan. Sebanyak 25 daerah lain menerima bangunan baru.

| Provinsi | Kab/kota diperiksa | Sebelum | Tambahan | Sesudah | Petak berubah |
|---|---:|---:|---:|---:|---:|
| Lampung | 15 | 1.087.839 | 1.439.809 | 2.527.648 | 4.163 |
| Riau | 12 | 214.951 | 1.050.599 | 1.265.550 | 9.498 |
| Total | 27 | 1.302.790 | 2.490.408 | 3.793.198 | 13.661 |

[Rincian per kabupaten/kota](overture-lampung-riau.csv) memakai titik awal [audit nasional](audit-overture.md) menurut batas ADM2, ditambah bangunan pilot untuk dua daerah tersebut. Tambahan tahap ini ditentukan dari pusat persegi panjang sebelum pembulatan koordinat petak. Jumlah pada indeks menurut pemilik petak dapat berbeda di perbatasan.

## Kesenjangan terhadap Overture

| Provinsi | >20 m sebelum | >20 m sesudah | >50 m sebelum | >50 m sesudah |
|---|---:|---:|---:|---:|
| Lampung | 2.640.635 | 488.931 | 2.441.817 | 207.136 |
| Riau | 1.909.323 | 420.615 | 1.836.448 | 159.714 |
| Total | 4.549.958 | 909.546 | 4.278.265 | 366.850 |

Kolom `before20`, `after20`, `before50`, dan `after50` menghitung titik Overture yang lebih jauh dari ambang tersebut ke pusat bangunan INDOMAP terdekat di daerah yang sama. Dari 6.449.694 titik referensi, jumlah yang berjarak lebih dari 20 m turun 80,0%. Satu bangunan bisa mendekati beberapa titik. Pengukuran terhadap sumber yang juga dipakai untuk pengayaan ini belum membuktikan akurasi di lapangan.

## Penyaringan dan verifikasi

Generator memakai aturan bentuk, luas, skor dan benturan yang sama dengan pilot. Dari 3.573.907 kandidat yang masuk ke poligon kabupaten/kota, 99.789 berada di luar petak terdaftar milik daerah itu dan 32.214 melintasi tepi petak. Sisanya diperiksa terhadap bangunan lama, jalan, air, objek petak tetangga dan kandidat lain. Batas kepemilikan petak dipertahankan.

Pemeriksaan terhadap versi Git pada seluruh petak yang berubah memastikan bahwa blok bangunan lama identik dan hanya jumlah bangunan yang berubah di metadata. Kotak tambahan diperiksa terhadap seluruh bangunan dan koridor jalan serta air di petak yang sama. Kanal kedua pada ikhtisar daerah tetap identik. Pengulangan generator menghasilkan nol tambahan di semua daerah.

## Ukuran situs

Ukuran 13.661 petak sumber bertambah dari 16.266.766 menjadi 41.222.158 byte. Pengukuran lokal memakai `siteFiles()` dan `compact()` untuk seluruh 228.504 petak. Estimasi ukuran situs setelah kompresi adalah 978.876.930 − 186.600.371 = 792.276.559 byte. Nilai ini melewati peringatan 700 MB dan menyisakan 107,7 MB sebelum batas proyek 900 MB. Cap versi yang dibuat ulang saat publikasi dapat sedikit mengubah ukuran akhir.

## Benchmark

Median tiga putaran sebelum dan sesudah pada Chrome 159 dengan RTX 3060, emulasi layar 390 × 844, DPR 3, server lokal dan service worker dinonaktifkan. [Data 24 pengukuran](benchmark-lampung-riau.csv) memakai [metode pilot](pilot-overture.md). Waktu dihitung sejak navigasi sampai respons petak wilayah terakhir dalam sampel awal.

| Lokasi | Petak | Byte lokal | Respons (ms) | FPS | Heap JS (MiB) |
|---|---:|---:|---:|---:|---:|
| Bandar Lampung | 4 | 480.646 → 526.387 | 4.647 → 3.598 | 26,7 → 26,6 | 1.015,3 → 1.006,1 |
| Dumai | 4 | 300.724 → 312.186 | 4.546 → 3.336 | 26,7 → 26,7 | 1.031,4 → 1.028,7 |
| Metro | 3 | 170.568 → 213.589 | 3.862 → 3.365 | 26,7 → 26,8 | 888,4 → 1.105,3 |
| Bangkinang | 2 | 17.870 → 59.712 | 3.766 → 3.247 | 26,8 → 26,7 | 450 → 1.113,7 |

FPS berubah paling banyak 0,1. Respons lokal lebih cepat pada pengukuran kedua, tetapi kondisi mesin dan cache dapat berbeda. Heap JavaScript naik terutama di Bangkinang dan Metro. Angka ini dipengaruhi waktu pembersihan memori dan tidak mencakup seluruh RAM atau GPU. Perlu pengujian HP fisik untuk menilai risiko memori di kedua lokasi itu.

## Reproduksi

Gunakan lingkungan dan data mentah seperti pada pilot. Mulai dari revisi dasar dengan alat tahap 4 untuk mengukur perubahan. Cache terpisah di `raw/national/release/2026-12-16.0/lampung-riau/` menyimpan 198 kelompok data dan kandidat terolah.

```sh
npm run build
node tools/benchmark-pilot.mjs raw/prov-before.json --provinces
python tools/pilot_buildings.py --provinces --fetch
python tools/pilot_buildings.py --provinces --check
node tools/build-regions.mjs
python tools/build_java.py
npm test
node tools/compact-tiles.mjs --measure
node tools/benchmark-pilot.mjs raw/prov-after.json --provinces
```
