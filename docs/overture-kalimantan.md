# Tahap 5B — Bangunan Overture di Kalimantan

Seluruh 56 kabupaten/kota menerima tambahan bangunan. Pembandingnya adalah revisi `26f5d9f324` setelah tahap Sumatera, dengan Overture Buildings rilis `2026-12-16.0`. Tambahan terbesar berada di Kabupaten Kubu Raya (100.343), Kutai Timur (89.885), dan Banjar (86.379).

| Provinsi | Kab/kota | Sebelum | Tambahan | Sesudah | Petak berubah |
|---|---:|---:|---:|---:|---:|
| Kalimantan Barat | 14 | 968.438 | 492.153 | 1.460.591 | 11.532 |
| Kalimantan Tengah | 14 | 366.275 | 372.044 | 738.319 | 8.657 |
| Kalimantan Selatan | 13 | 871.702 | 386.938 | 1.258.640 | 4.467 |
| Kalimantan Timur | 10 | 662.890 | 403.334 | 1.066.224 | 7.874 |
| Kalimantan Utara | 5 | 81.914 | 101.381 | 183.295 | 2.342 |
| Total | 56 | 2.951.219 | 1.755.850 | 4.707.069 | 34.872 |

## Cakupan dan verifikasi

[Rincian tiap kabupaten/kota](overture-kalimantan.csv) memakai titik awal [audit nasional](audit-overture.md) berdasarkan batas ADM2. Indeks peta menghitung menurut pemilik petak sehingga jumlahnya bisa berbeda di perbatasan. Penempatan tambahan mengikuti pusat persegi panjang sebelum pembulatan. Jarak dihitung memakai koordinat yang tersimpan di petak.

Dari 7.029.909 titik referensi Overture, jumlah yang berjarak lebih dari 20 m dari bangunan INDOMAP terdekat di kabupaten/kota yang sama turun dari 3.278.084 menjadi 955.604. Pada ambang 50 m, jumlahnya turun dari 2.814.006 menjadi 485.547. Satu bangunan dapat mendekati beberapa titik. Perbandingan dengan sumber pengayaan ini mengukur cakupan dan belum membuktikan akurasi lapangan.

Generator membaca 199 kelompok data dengan [aturan pilot](pilot-overture.md). Dari 2.184.528 kandidat di dalam batas kabupaten/kota, 48.953 berada di luar petak terdaftar milik daerahnya dan 21.364 melewati tepi petak. Penyaringan berikutnya menolak 17.239 benturan dengan bangunan lama, 259.537 dengan jalan dan air, 204 dengan objek tetangga serta 81.381 dengan kandidat lain.

Pemeriksaan terhadap Git mencakup seluruh petak yang berubah, termasuk petak di subfolder Malinau. Blok bangunan lama tetap identik. Hanya jumlah bangunan yang berubah dalam metadata petak. Kotak tambahan diperiksa terhadap bangunan, koridor jalan, dan air di petaknya. Kanal kedua pada ikhtisar daerah tetap identik. Pengulangan penyaringan menghasilkan nol tambahan di semua kabupaten/kota.

## Kapasitas publikasi

[Inventaris tahap 5B](capacity-kalimantan.csv) memakai metode [audit kapasitas](capacity.md). Sebelum kompresi, situs berukuran 1.047.445.695 byte. Setelah kompresi Pages pada 228.504 petak, estimasi publikasi mencapai 829.142.580 byte. Sisa ruang terhadap batas internal 900 MB adalah 70,86 MB. Situs masih melampaui ambang peringatan 700 MB.

Kenaikan 14,58 MB dari [inventaris Sumatera](capacity-sumatra.csv) melebihi proyeksi awal 13,48 MB. Petak Kalimantan sendiri bertambah 14.322.088 byte. Perbandingan inventaris juga mencakup data ikhtisar dan selisih kecil dari pembaruan Tanimbar yang masuk setelah pengukuran Sumatera.

[Proyeksi 23 provinsi tersisa](capacity-projection-kalimantan.csv) memakai 304 kabupaten/kota di luar Sumatera dan Kalimantan. Berdasarkan rasio 0,53563 tambahan per titik awal yang berjarak lebih dari 20 m dan biaya 8,303 byte per tambahan di tahap 5B, estimasi nasional mencapai 879,85 MB. Pertumbuhan 20% lebih rendah atau lebih tinggi menghasilkan 869,71 atau 889,99 MB. Sulawesi sendiri diperkirakan menambah 15,12 MB. Perbedaan kepadatan, sumber peta dan format khusus dapat mengubah hasil.

## Benchmark

Median [30 pengukuran](benchmark-kalimantan.csv) dari tiga putaran per versi dan lokasi. Chrome 159 memakai RTX 3060, emulasi layar 390 × 844, DPR 3, server lokal, dan service worker dinonaktifkan. Respons diukur dari navigasi hingga respons petak wilayah terakhir dalam sampel awal. Byte lokal belum melalui kompresi tambahan Pages.

| Kota | Petak | Byte lokal | Respons (ms) | FPS | Heap setelah pembersihan (MiB) |
|---|---:|---:|---:|---:|---:|
| Pontianak | 3 | 322.118 → 338.775 | 4.405 → 3.808 | 27,9 → 27,9 | 259,8 → 260,0 |
| Palangka Raya | 3 | 163.095 → 176.133 | 4.278 → 4.101 | 27,9 → 28,0 | 263,0 → 263,2 |
| Banjarmasin | 4 | 751.010 → 757.960 | 4.316 → 3.884 | 27,9 → 28,0 | 263,7 → 261,9 |
| Samarinda | 3 | 310.778 → 326.649 | 4.111 → 3.827 | 27,9 → 28,0 | 260,5 → 260,6 |
| Tarakan | 2 | 48.116 → 51.382 | 4.272 → 3.845 | 27,8 → 27,9 | 255,3 → 255,2 |

FPS median berubah paling banyak 0,1. Kenaikan median heap setelah pembersihan paling besar 0,2 MiB. Sebelum pembersihan, median heap di Samarinda masih mencapai 1.047,1 MiB. Pengukuran awal berlangsung bersama pengunduhan dan penyaringan data sehingga perbedaan waktu respons belum membuktikan percepatan. Pengujian ini belum mengukur RAM total, GPU, atau jaringan seluler pada HP fisik.

## Reproduksi

Gunakan lingkungan dan data mentah [audit nasional](audit-overture.md). Cache berada di `raw/national/release/2026-12-16.0/kalimantan/`. Untuk mengukur perubahan, gunakan alat tahap 5B pada peta revisi dasar sebelum menjalankan pengayaan.

```sh
npm run build
node tools/benchmark-pilot.mjs raw/kal5-before.json --kalimantan --gc
python tools/pilot_buildings.py --kalimantan --fetch
python tools/pilot_buildings.py --kalimantan --check
node tools/build-regions.mjs
python tools/build_java.py
npm test
node tools/audit-capacity.mjs > docs/capacity-kalimantan.csv
python tools/project_capacity.py --kalimantan > docs/capacity-projection-kalimantan.csv
node tools/benchmark-pilot.mjs raw/kal5-after.json --kalimantan --gc
```
