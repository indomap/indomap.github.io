# Tahap 5A — Pengayaan delapan provinsi Sumatera

Basis perbandingan adalah revisi `e47d1e4646` dan Overture Buildings `2026-12-16.0`. Lampung dan Riau sudah diproses pada [tahap 4](overture-lampung-riau.md). Di delapan provinsi lainnya, 126 dari 127 kabupaten/kota menerima tambahan. Medan sudah tercakup dalam [pilot](pilot-overture.md) dan menghasilkan nol tambahan.

| Provinsi | Kab/kota | Sebelum | Tambahan | Sesudah | Petak berubah |
|---|---:|---:|---:|---:|---:|
| Aceh | 23 | 1.049.879 | 343.285 | 1.393.164 | 4.621 |
| Sumatera Utara | 33 | 1.807.285 | 1.209.934 | 3.017.219 | 9.057 |
| Sumatera Barat | 19 | 754.987 | 637.095 | 1.392.082 | 4.296 |
| Jambi | 11 | 309.700 | 529.341 | 839.041 | 5.123 |
| Sumatera Selatan | 17 | 617.052 | 1.235.945 | 1.852.997 | 9.193 |
| Bengkulu | 10 | 180.614 | 328.920 | 509.534 | 2.280 |
| Kepulauan Riau | 7 | 151.058 | 210.662 | 361.720 | 1.366 |
| Kepulauan Bangka Belitung | 7 | 11.475 | 351.486 | 362.961 | 2.717 |
| Total | 127 | 4.882.050 | 4.846.668 | 9.728.718 | 38.653 |

## Cakupan dan batas interpretasi

[Rincian per kabupaten/kota](overture-sumatra.csv) memakai titik bangunan dalam batas ADM2 dari [audit nasional](audit-overture.md), termasuk tambahan pilot Medan. Indeks petak menghitung menurut pemilik petak, sehingga jumlahnya dapat berbeda di perbatasan. Penempatan tambahan mengikuti pusat persegi panjang sebelum pembulatan. Pemeriksaan jarak memakai koordinat yang tersimpan di petak.

Dari 15.314.433 titik referensi Overture, jumlah yang lebih jauh dari 20 m dari pusat bangunan INDOMAP terdekat di kabupaten/kota yang sama turun dari 9.340.688 menjadi 2.299.649 (75,4%). Pada ambang 50 m, jumlahnya turun dari 8.659.862 menjadi 1.078.595 (87,5%). Satu bangunan bisa mendekati beberapa titik. Pengukuran memakai sumber yang sama dengan pengayaan, sehingga akurasi lokal perlu diperiksa secara terpisah.

## Penyaringan dan verifikasi

Sebanyak 450 kelompok data diproses dengan aturan [pilot](pilot-overture.md) untuk tapak Google dan Microsoft. Dari 6.086.849 kandidat yang masuk poligon kabupaten/kota, generator melewatkan 152.709 di luar petak milik daerah tersebut, 56.488 yang melintasi tepi petak, 36.362 yang bertabrakan dengan bangunan lama, 797.931 yang mengenai jalan atau air, 483 yang mengenai objek tetangga, serta 196.208 yang bertumpuk dengan kandidat terpilih.

Pemeriksaan seluruh petak yang berubah terhadap Git memastikan blok bangunan lama tetap identik dan metadata petak selain jumlah bangunan tetap sama. Kotak tambahan diperiksa terhadap bangunan, koridor jalan dan air di petaknya. Kanal transportasi dan air pada ikhtisar tetap identik. Selisih jumlah bangunan nasional cocok untuk masing-masing dari delapan provinsi. Pengulangan penyaringan pada 127 daerah menghasilkan nol tambahan.

## Kapasitas publikasi

[Inventaris setelah tahap 5A](capacity-sumatra.csv) memakai metode [audit kapasitas](capacity.md). Ukuran sebelum kompresi adalah 1.028.912.316 byte. Setelah kompresi Pages pada 228.504 petak, estimasi situs naik dari 776.211.868 ke 814.563.670 byte. Kenaikan 38,35 MB ini mencakup 37,93 MB petak dan 0,42 MB data lain. Hasilnya 3,83 MB di bawah proyeksi awal untuk tahap ini. Situs melewati peringatan 700 MB dan menyisakan 85,44 MB sebelum batas internal 900 MB.

[Proyeksi 28 provinsi berikutnya](capacity-projection-sumatra.csv) menggunakan 360 kabupaten/kota di luar Sumatera. Medan dikeluarkan dari sampel kalibrasi karena sudah diproses sebelum tahap ini. Sampel menghasilkan rasio 0,51958 tambahan per titik awal yang berjarak lebih dari 20 m dengan biaya 7,913 byte per tambahan. Jika pola itu berlaku untuk 14.679.297 titik tersisa, pertumbuhan nasional diperkirakan 60,35 MB dengan total situs 874,92 MB. Pertumbuhan 20% lebih rendah atau lebih tinggi menghasilkan 862,85 atau 886,99 MB. Ini simulasi, terutama karena Jawa memiliki lapisan rumah kecil dan kawasan dengan format khusus. Kalimantan sendiri diperkirakan menambah 13,48 MB.

## Benchmark

Median [24 pengukuran](benchmark-sumatra.csv), tiga putaran per versi di setiap lokasi. Chrome 159 dengan RTX 3060, emulasi layar 390 × 844, DPR 3, server lokal dan service worker dinonaktifkan. Respons dihitung sejak navigasi sampai petak wilayah terakhir dalam sampel awal. Ukuran badan respons lokal di bawah ini belum memakai kompresi tambahan Pages.

| Lokasi | Petak | Byte lokal | Respons (ms) | FPS | Heap setelah pembersihan (MiB) |
|---|---:|---:|---:|---:|---:|
| Banda Aceh | 4 | 446.881 → 448.906 | 4.617 → 4.518 | 27,9 → 27,9 | 260,2 → 260,2 |
| Palembang | 3 | 245.246 → 344.426 | 4.624 → 4.472 | 27,8 → 27,9 | 260,4 → 260,5 |
| Pangkal Pinang | 3 | 82.494 → 202.656 | 3.982 → 3.909 | 27,8 → 27,9 | 235,4 → 235,4 |
| Batam | 2 | 101.721 → 119.774 | 4.580 → 3.980 | 27,9 → 27,8 | 258,4 → 258,7 |

FPS median berubah paling banyak 0,1 dan heap setelah pembersihan berubah paling banyak 0,3 MiB. Sebelum pembersihan, median heap Banda Aceh meningkat dari 696 menjadi 1.029,1 MiB. Benchmark awal berjalan bersamaan dengan pengambilan dan penyaringan data, sehingga perbedaan waktu respons tidak membuktikan percepatan. Pengujian ini belum mengukur penggunaan RAM di HP fisik atau dampak jaringan seluler.

## Reproduksi

Gunakan lingkungan Python dan data mentah [audit nasional](audit-overture.md). Mode `--sumatra` memakai cache terpisah di `raw/national/release/2026-12-16.0/sumatra/`. Untuk mengukur perubahan, mulai dengan peta revisi dasar dan alat tahap 5A. Jalankan dari akar repositori.

```sh
npm run build
node tools/benchmark-pilot.mjs raw/sum5-before.json --sumatra --gc
python tools/pilot_buildings.py --sumatra --fetch
python tools/pilot_buildings.py --sumatra --check
node tools/build-regions.mjs
python tools/build_java.py
npm test
node tools/audit-capacity.mjs > docs/capacity-sumatra.csv
python tools/project_capacity.py --sumatra > docs/capacity-projection-sumatra.csv
node tools/benchmark-pilot.mjs raw/sum5-after.json --sumatra --gc
```
