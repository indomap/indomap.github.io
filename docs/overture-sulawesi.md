# Tahap 5C — Bangunan Overture di Sulawesi

Seluruh 81 kabupaten/kota di enam provinsi menerima tambahan bangunan dari Overture Buildings rilis `2026-12-16.0`. Dibandingkan dengan revisi `a1c0b9a1de` setelah tahap Kalimantan, jumlah bangunan bertambah 49,2%. Tambahan terbesar berada di Kabupaten Bone (92.358), Banggai (85.480), dan Bulukumba (69.924).

| Provinsi | Kab/kota | Sebelum | Tambahan | Sesudah | Petak berubah |
|---|---:|---:|---:|---:|---:|
| Sulawesi Utara | 15 | 470.191 | 266.621 | 736.812 | 1.872 |
| Gorontalo | 6 | 217.562 | 127.818 | 345.380 | 1.154 |
| Sulawesi Tengah | 13 | 588.215 | 369.496 | 957.711 | 5.019 |
| Sulawesi Barat | 6 | 276.640 | 99.687 | 376.327 | 1.739 |
| Sulawesi Selatan | 24 | 1.758.536 | 614.580 | 2.373.116 | 5.836 |
| Sulawesi Tenggara | 17 | 394.744 | 345.625 | 740.369 | 3.582 |
| Total | 81 | 3.705.888 | 1.823.827 | 5.529.715 | 19.202 |

## Cakupan dan verifikasi

[Rincian per kabupaten/kota](overture-sulawesi.csv) menggunakan batas ADM2 dari [audit nasional](audit-overture.md). Indeks peta menghitung bangunan berdasarkan pemilik petak, sehingga jumlah awal di perbatasan dapat berbeda. Generator menentukan daerah dari pusat kotak bangunan sebelum pembulatan. Audit jarak memakai koordinat yang tersimpan setelah pembulatan.

Dari 8.398.621 titik referensi Overture, jumlah yang berjarak lebih dari 20 m dari bangunan INDOMAP terdekat di daerah yang sama turun dari 3.399.980 menjadi 1.149.662 (turun 66,2%). Pada ambang 50 m, jumlahnya turun dari 2.752.101 menjadi 648.482 (turun 76,4%). Satu bangunan dapat mendekati beberapa titik. Overture juga menjadi sumber tambahan sehingga hasil ini mengukur cakupan terhadap sumber tersebut. Akurasi lapangan masih perlu diuji secara terpisah.

Generator membaca 236 kelompok data dengan [aturan pilot](pilot-overture.md). Dari 2.259.094 kandidat awal, 2.259.082 memiliki pusat kotak di dalam batas kabupaten/kota. Sebanyak 55.682 berada di luar petak terdaftar milik daerahnya dan 22.353 melewati tepi petak. Penyaringan menolak 32.214 benturan dengan bangunan lama, 251.006 dengan jalan atau air, 222 dengan objek di petak tetangga, dan 73.778 dengan kandidat lain.

Pemeriksaan terhadap revisi dasar mencakup seluruh petak yang berubah. Blok bangunan lama tetap identik dan hanya jumlah bangunan yang berubah dalam metadata petak. Pemeriksaan ulang kotak baru terhadap bangunan, jalan, dan air di petaknya tidak menemukan benturan. Kanal air dan transportasi pada ikhtisar daerah tetap identik. Pengulangan penyaringan menghasilkan nol tambahan di seluruh 81 daerah.

## Kapasitas publikasi

[Inventaris tahap 5C](capacity-sulawesi.csv) memakai metode [audit kapasitas](capacity.md). Ukuran situs sebelum kompresi Pages mencapai 1.065.935.442 byte. Setelah kompresi 228.504 petak, estimasi publikasi menjadi 843.772.946 byte. Angka ini melampaui ambang peringatan 700 MB dan menyisakan 56,23 MB terhadap batas internal 900 MB.

Kenaikan 14,63 MB dari [inventaris Kalimantan](capacity-kalimantan.csv) sedikit di bawah perkiraan awal 15,12 MB. Petak Sulawesi menyumbang 14.478.416 byte dari kenaikan tersebut.

[Proyeksi 17 provinsi tersisa](capacity-projection-sulawesi.csv) mencakup 223 kabupaten/kota. Tahap 5C menambahkan 0,53642 bangunan per titik referensi yang semula berjarak lebih dari 20 m, dengan biaya rata-rata 8,022 byte per tambahan. Jika rasio ini berlaku di daerah lain, estimasi nasional mencapai 878,20 MB. Pertumbuhan 20% lebih rendah atau lebih tinggi menghasilkan 871,32 atau 885,09 MB. Perbedaan kepadatan dan format peta dapat mengubah hasil tersebut.

## Benchmark

Tabel berikut merangkum median [36 pengukuran](benchmark-sulawesi.csv), tiga putaran per versi di setiap lokasi. Chrome 159 memakai RTX 3060, emulasi layar 390 × 844, DPR 3, server lokal, dan service worker dinonaktifkan. Waktu respons dihitung dari navigasi hingga respons petak wilayah terakhir dalam sampel awal. Byte lokal belum melalui kompresi tambahan Pages.

| Kota | Petak | Byte lokal | Respons (ms) | FPS | Heap setelah pembersihan (MiB) |
|---|---:|---:|---:|---:|---:|
| Makassar | 3 | 348.285 → 356.728 | 3.557 → 4.180 | 30 → 30 | 261,0 → 260,9 |
| Manado | 3 | 229.722 → 244.758 | 3.531 → 4.512 | 30 → 30 | 259,7 → 259,4 |
| Palu | 3 | 332.309 → 346.379 | 3.517 → 4.258 | 30 → 30 | 260,0 → 260,1 |
| Kendari | 4 | 228.207 → 258.389 | 3.352 → 4.331 | 30 → 30 | 258,6 → 259,1 |
| Mamuju | 3 | 105.899 → 111.390 | 3.464 → 4.877 | 30 → 30 | 258,9 → 258,6 |
| Gorontalo | 3 | 249.427 → 274.067 | 3.449 → 4.171 | 30 → 30 | 259,4 → 258,6 |

Median tetap 30 FPS di semua lokasi. Kenaikan median heap setelah pembersihan paling besar 0,5 MiB di Kendari. Median waktu respons meningkat 623–1.413 ms, paling besar di Mamuju. Pengukuran awal berlangsung bersamaan dengan pengunduhan dan pemrosesan data. Dua sesi terpisah ini belum mengisolasi pengaruh jumlah bangunan terhadap waktu muat. Pengujian juga belum mengukur RAM total, penggunaan GPU, atau jaringan seluler pada HP fisik.

## Reproduksi

Gunakan lingkungan dan data mentah [audit nasional](audit-overture.md). Cache Sulawesi berada di `raw/national/release/2026-12-16.0/sulawesi/`. Untuk mengukur perubahan, gunakan alat tahap 5C dengan peta revisi dasar sebelum menjalankan pengayaan.

```sh
npm run build
node tools/benchmark-pilot.mjs raw/sul5-before.json --sulawesi --gc
python tools/pilot_buildings.py --sulawesi --fetch
python tools/pilot_buildings.py --sulawesi --check
node tools/build-regions.mjs
python tools/build_java.py
npm test
node tools/audit-capacity.mjs > docs/capacity-sulawesi.csv
python tools/project_capacity.py --sulawesi > docs/capacity-projection-sulawesi.csv
node tools/benchmark-pilot.mjs raw/sul5-after.json --sulawesi --gc
```
