# Tahap 5F dan 6 — Jawa, Jabodetabek, dan kawasan khusus

Pengayaan dari Overture Buildings rilis `2026-12-16.0` menambahkan 2.009.357 bangunan di 4.824 petak. Dari 119 kabupaten/kota yang diperiksa, 89 mendapat tambahan dan 30 tetap sama. Kabupaten Bogor menerima tambahan terbanyak (532.557), disusul Subang (169.001) dan Kabupaten Tangerang (137.345).

| Provinsi | Kab/kota | Sebelum | Tambahan | Sesudah | Petak berubah |
|---|---:|---:|---:|---:|---:|
| DKI Jakarta | 6 | 793.807 | 36.114 | 829.921 | 173 |
| Banten | 8 | 1.903.706 | 286.146 | 2.189.852 | 261 |
| Jawa Barat | 27 | 8.133.839 | 1.686.796 | 9.820.635 | 4.101 |
| Jawa Tengah | 35 | 11.255.238 | 113 | 11.255.351 | 111 |
| DI Yogyakarta | 5 | 1.678.892 | 3 | 1.678.895 | 3 |
| Jawa Timur | 38 | 14.070.233 | 185 | 14.070.418 | 175 |
| Total | 119 | 37.835.715 | 2.009.357 | 39.845.072 | 4.824 |

Jabodetabek menyumbang 1.166.580 tambahan. Angka ini sudah termasuk dalam tabel dan mencakup enam wilayah administrasi DKI serta delapan kabupaten/kota di Bogor, Depok, Tangerang, dan Bekasi.

## Cakupan

[Rincian per kabupaten/kota](overture-java.csv) memakai titik awal [audit nasional](audit-overture.md) berdasarkan batas ADM2. Jumlah menurut pemilik petak dapat berbeda di perbatasan. Dari 56.610.327 titik referensi Overture, jumlah yang berjarak lebih dari 20 m dari bangunan terdekat di daerah yang sama turun dari 6.415.680 menjadi 3.626.687 (43,5%). Pada ambang 50 m jumlahnya turun dari 3.465.668 menjadi 1.214.478 (65,0%).

Satu bangunan dapat mendekati beberapa titik. Overture juga menjadi sumber tambahan sehingga pengukuran ini menunjukkan cakupan terhadap sumber tersebut. Akurasi lapangan perlu diuji secara terpisah.

## Peta lama dan kawasan khusus

Generator membaca 25.329 petak termasuk 18 petak Masalembu dengan indeks lokal. Satu kabupaten/kota dapat memiliki beberapa indeks. Batas persegi tiap petak menentukan kandidat, termasuk untuk petak bernomor Jakarta, petak tanpa awalan, serta awalan `bd` dan `cb`. Saat beberapa petak milik daerah yang sama mencakup satu pusat bangunan, generator memilih petak terkecil lalu memeriksa seluruh kotak setelah pembulatan.

Pemeriksaan benturan mencakup bangunan utama, lapisan 10.919.399 rumah kecil, jalan, air, dan objek petak tetangga. Generator melindungi batas inti Jakarta Pusat dan delapan petak lanskap Ancol, PIK 1 dan 2, Ragunan, TMII, Scientia, Aviary Park, dan Kebun Raya Bogor. Perlindungan juga berlaku bagi petak biasa yang menutupi kawasan tersebut. Kedelapan berkas lanskap tetap identik dengan revisi dasar `cc2d430e67`.

Generator membaca 1.477 kelompok data dengan [aturan pilot](pilot-overture.md). Dari 17.392.977 kandidat awal, 17.392.969 memiliki pusat kotak di dalam batas daerah. Penyaringan menolak 593.631 kandidat di luar petak milik daerahnya, 155.571 yang melintasi tepi petak, 13.298.293 yang membentur bangunan lama, 1.183.204 yang mengenai jalan atau air, 39.051 yang mengenai objek tetangga atau kawasan terlindungi, serta 113.862 yang bertabrakan dengan kandidat lain.

Seluruh petak yang berubah telah dibandingkan dengan revisi dasar. Blok lama tetap identik dan hanya jumlah bangunan yang berubah pada metadata petak. Pengulangan penyaringan menghasilkan nol tambahan. Ikhtisar mempertahankan kanal air dan transportasi, termasuk pada `metro.bin.gz` yang menyimpan kanal dalam dua bagian terpisah.

## Rekap nasional

[Rekap 38 provinsi](overture-national.csv) menggabungkan hasil terakhir dari 514 kabupaten/kota. Pembandingnya adalah audit sebelum pilot, agar tambahan di Lampung Tengah, Pekanbaru, dan Medan dihitung satu kali. Rekap ini menggunakan laporan per tahap sehingga perubahan manual di luar rangkaian pengayaan tidak dihitung kembali.

| Indikator | Sebelum pilot | Setelah tahap 6 |
|---|---:|---:|
| Bangunan INDOMAP | 57.053.202 | 70.902.901 |
| Titik referensi di luar radius 20 m | 29.313.207 | 9.976.596 |
| Titik referensi di luar radius 50 m | 23.844.831 | 4.370.124 |

Secara nasional, jumlah bangunan bertambah 13.849.699 (24,3%). Jumlah titik di luar radius 20 m turun 66,0% dan di luar radius 50 m turun 81,7%.

## Kapasitas publikasi

[Inventaris Jawa](capacity-java.csv) mencatat 1.090.362.731 byte sebelum kompresi Pages. Setelah kompresi 228.504 petak, estimasi publikasi mencapai 862.125.584 byte. Situs melampaui ambang peringatan 700 MB dan menyisakan 37,87 MB terhadap batas internal 900 MB.

Kenaikan dari [tahap 5E](capacity-bali-nusa-tenggara.csv) sebesar 14.681.022 byte, termasuk 14.588.562 byte dari petak. Hasil akhir lebih rendah 10,36 MB dari [proyeksi Jawa](capacity-projection-bali-nusa-tenggara.csv) yang memakai rasio tahap Maluku dan Papua.

## Benchmark

Median [42 pengukuran](benchmark-java.csv) berasal dari tiga putaran per lokasi dan versi di Chrome 159 dengan RTX 3060, emulasi layar 390 ? 844, DPR 3, server lokal, dan service worker dinonaktifkan. Waktu respons dihitung dari navigasi hingga respons petak terakhir yang cocok dengan awalan ID dalam sampel awal. Byte lokal belum melalui kompresi tambahan Pages.

| Lokasi | Petak | Byte lokal | Respons (ms) | FPS | Heap setelah pembersihan (MiB) |
|---|---:|---:|---:|---:|---:|
| Jakarta | 2 | 4.213 | 2.051 → 1.837 | 28,4 → 28,5 | 231,7 → 231,7 |
| Serang | 4 | 406.115 | 3.416 → 2.955 | 28,5 → 28,6 | 246,7 → 246,8 |
| Bandung | 3 | 659.445 | 1.842 → 1.700 | 28,5 → 28,5 | 269,5 → 269,9 |
| Cirebon | 4 | 685.252 | 3.967 → 3.215 | 28,5 → 28,5 | 264,9 → 263,8 |
| Semarang | 4 | 796.402 | 4.188 → 3.725 | 28,6 → 28,5 | 283,9 → 284,2 |
| Yogyakarta | 4 | 918.617 | 3.705 → 3.398 | 28,5 → 28,6 | 291,0 → 289,8 |
| Surabaya | 3 | 696.286 | 3.704 → 3.217 | 28,5 → 28,5 | 277,5 → 277,5 |

Median jumlah dan ukuran petak tetap sama di tujuh lokasi ini. Perubahan median FPS paling besar 0,1. Median heap setelah pembersihan naik paling banyak 0,4 MiB. Pengukuran awal berlangsung bersamaan dengan pengunduhan dan pemrosesan data, sehingga selisih waktu respons belum membuktikan percepatan. Pengujian ini belum mengukur RAM total, penggunaan GPU, atau jaringan seluler pada HP fisik.

### Petak dengan banyak tambahan

[Sembilan pengukuran tambahan](benchmark-java-detail.csv) memakai ID petak tertentu setelah pengayaan. Setiap lokasi diuji tiga kali. Angka berikut menunjukkan median sesudah pengayaan saja.

| Lokasi | ID petak | Tambahan | Byte petak | Respons (ms) | FPS | Heap setelah pembersihan (MiB) |
|---|---|---:|---:|---:|---:|---:|
| Kab. Bogor | 13052-8487 | 4.982 | 74.174 | 1.698 | 28,5 | 233,0 |
| Tangerang | 13048-8476 | 6.604 | 95.116 | 1.631 | 28,3 | 233,3 |
| Bekasi | 13058-8478 | 5.653 | 81.679 | 1.655 | 28,5 | 260,9 |

## Reproduksi

Gunakan lingkungan dan berkas mentah [audit nasional](audit-overture.md). Untuk membandingkan dua versi, mulai dengan alat tahap 5F dan 6 pada peta revisi dasar. Cache berada di `raw/national/release/2026-12-16.0/java/`. Rekap nasional memerlukan semua laporan CSV per tahap.

```sh
npm run build
node tools/benchmark-pilot.mjs raw/jv-before.json --java --gc
python tools/pilot_buildings.py --java --fetch
python tools/pilot_buildings.py --java --check
node tools/build-regions.mjs
python tools/build_java.py
npm test
node tools/audit-capacity.mjs > docs/capacity-java.csv
python tools/summarize_overture.py > docs/overture-national.csv
node tools/benchmark-pilot.mjs raw/jv-after.json --java --gc
node tools/benchmark-pilot.mjs raw/jv-detail.json --java-detail --gc
```
