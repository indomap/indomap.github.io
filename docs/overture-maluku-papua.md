# Tahap 5D — Bangunan Overture di Maluku dan Papua

Seluruh 63 kabupaten/kota di delapan provinsi menerima tambahan bangunan dari Overture Buildings rilis `2026-12-16.0`. Jumlah bangunan bertambah 44,1% dibandingkan dengan angka awal audit. Tambahan terbesar berada di Kabupaten Halmahera Selatan (23.594), Biak Numfor (23.449), dan Merauke (19.999).

| Provinsi | Kab/kota | Sebelum | Tambahan | Sesudah | Petak berubah |
|---|---:|---:|---:|---:|---:|
| Maluku | 11 | 306.425 | 106.911 | 413.336 | 2.842 |
| Maluku Utara | 10 | 224.880 | 98.762 | 323.642 | 2.593 |
| Papua | 9 | 78.675 | 88.463 | 167.138 | 2.046 |
| Papua Barat | 7 | 72.508 | 23.307 | 95.815 | 1.448 |
| Papua Barat Daya | 6 | 55.856 | 29.257 | 85.113 | 1.157 |
| Papua Tengah | 8 | 109.387 | 37.375 | 146.762 | 1.025 |
| Papua Pegunungan | 8 | 85.549 | 9.011 | 94.560 | 798 |
| Papua Selatan | 4 | 42.820 | 37.356 | 80.176 | 1.119 |
| Total | 63 | 976.100 | 430.442 | 1.406.542 | 13.028 |

## Cakupan dan verifikasi

[Rincian per kabupaten/kota](overture-maluku-papua.csv) menggunakan titik awal [audit nasional](audit-overture.md) berdasarkan batas ADM2. Indeks peta menghitung berdasarkan pemilik petak sehingga jumlah awalnya berbeda, yaitu 999.499 bangunan. Generator menentukan daerah dari pusat kotak sebelum pembulatan. Audit jarak memakai koordinat yang tersimpan di petak.

Dari 2.243.805 titik referensi Overture, jumlah yang berjarak lebih dari 20 m dari bangunan INDOMAP terdekat di daerah yang sama turun dari 940.475 menjadi 390.376 (58,5%). Pada ambang 50 m, jumlahnya turun dari 743.492 menjadi 211.337 (71,6%). Satu bangunan dapat mendekati beberapa titik. Overture juga menjadi sumber pengayaan sehingga hasil ini mengukur cakupan terhadap sumber tersebut. Akurasi di lapangan perlu diuji secara terpisah.

Papua Pegunungan masih memiliki 43.424 titik di luar radius 20 m dari semula 56.198. Penurunannya paling kecil secara persentase di antara delapan provinsi (22,7%). Dari 10.034 kandidat yang masuk pemeriksaan petak di provinsi ini, 9.011 diterima. Kabupaten Yahukimo memiliki sisa terbanyak di provinsi ini (12.266 titik).

Generator membaca 94 kelompok data dengan [aturan pilot](pilot-overture.md). Dari 540.516 kandidat awal, 540.511 memiliki pusat kotak di dalam batas daerah. Sebanyak 25.852 berada di luar petak terdaftar milik daerahnya dan 5.346 melewati tepi petak. Penyaringan menolak 13.137 benturan dengan bangunan lama, 49.668 dengan jalan atau air, 32 dengan objek di petak tetangga, dan 16.034 dengan kandidat lain.

Pemeriksaan terhadap revisi `05cfa7d8b7` mencakup seluruh petak yang berubah. Blok bangunan lama tetap identik. Hanya jumlah bangunan yang berubah dalam metadata petak. Pemeriksaan kotak tambahan terhadap bangunan, jalan, dan air di petaknya tidak menemukan benturan. Kanal air dan transportasi pada ikhtisar daerah tetap identik. Pengulangan penyaringan menghasilkan nol tambahan di seluruh 63 daerah.

## Kapasitas publikasi

[Inventaris tahap 5D](capacity-maluku-papua.csv) memakai metode [audit kapasitas](capacity.md). Ukuran situs sebelum kompresi Pages mencapai 1.070.495.087 byte. Setelah kompresi 228.504 petak, estimasi publikasi menjadi 847.444.140 byte. Angka ini melampaui ambang peringatan 700 MB dan menyisakan 52,56 MB terhadap batas internal 900 MB.

Kenaikan 3,67 MB dari [inventaris Sulawesi](capacity-sulawesi.csv) sedikit di bawah perkiraan awal 4,05 MB. Petak Maluku dan Papua menyumbang 3.586.858 byte dari kenaikan tersebut.

[Proyeksi 9 provinsi tersisa](capacity-projection-maluku-papua.csv) mencakup 160 kabupaten/kota. Tahap 5D menambahkan 0,45769 bangunan per titik referensi yang semula berjarak lebih dari 20 m, dengan biaya rata-rata 8,529 byte per tambahan. Jika rasio ini berlaku di daerah lain, estimasi nasional mencapai 875,01 MB. Pertumbuhan 20% lebih rendah atau lebih tinggi menghasilkan 869,49 atau 880,52 MB. Perbedaan kepadatan dan format peta dapat mengubah hasil tersebut.

## Benchmark

Tabel berikut merangkum median [48 pengukuran](benchmark-maluku-papua.csv), tiga putaran per versi di setiap lokasi. Chrome 159 memakai RTX 3060, emulasi layar 390 × 844, DPR 3, server lokal, dan service worker dinonaktifkan. Waktu respons dihitung dari navigasi hingga respons petak wilayah terakhir dalam sampel awal. Byte lokal belum melalui kompresi tambahan Pages.

| Kota | Petak | Byte lokal | Respons (ms) | FPS | Heap setelah pembersihan (MiB) |
|---|---:|---:|---:|---:|---:|
| Ambon | 4 | 152.506 → 175.292 | 4.781 → 6.809 | 30,0 → 28,6 | 259,7 → 259,6 |
| Ternate | 3 | 183.568 → 190.386 | 4.143 → 4.057 | 30,0 → 28,5 | 258,4 → 258,4 |
| Jayapura | 3 | 84.590 → 94.046 | 4.131 → 4.143 | 28,5 → 30,0 | 258,0 → 257,4 |
| Nabire | 2 | 21.693 → 33.323 | 4.217 → 4.137 | 28,5 → 30,0 | 255,7 → 255,7 |
| Wamena | 3 | 114.368 → 114.873 | 4.839 → 4.833 | 28,6 → 30,0 | 259,6 → 259,5 |
| Merauke | 3 | 93.558 → 121.106 | 3.913 → 3.896 | 28,5 → 30,0 | 257,9 → 256,9 |
| Manokwari | 4 | 103.837 → 108.824 | 4.124 → 3.940 | 28,1 → 29,5 | 258,0 → 258,0 |
| Sorong | 4 | 139.684 → 145.191 | 4.128 → 4.095 | 28,6 → 30,0 | 257,6 → 257,5 |

Di Ambon, median respons petak terakhir naik 2.028 ms. Waktu tiap putaran bervariasi dari 4.658 hingga 7.930 ms sebelum pengayaan dan 4.542 hingga 7.406 ms sesudahnya. Di tujuh lokasi lain perubahan median kurang dari 200 ms. Median FPS turun di Ambon dan Ternate serta naik di enam lokasi lain. Median heap setelah pembersihan tetap atau turun di semua lokasi.

Pengukuran awal berlangsung bersamaan dengan pengunduhan dan pemrosesan data. Tiga putaran per sesi belum cukup untuk memisahkan pengaruh tambahan bangunan dari variasi waktu muat. Pengujian ini belum mengukur RAM total, penggunaan GPU, atau jaringan seluler di HP fisik.

## Reproduksi

Gunakan lingkungan dan data mentah [audit nasional](audit-overture.md). Cache Maluku dan Papua berada di `raw/national/release/2026-12-16.0/maluku-papua/`. Untuk mengukur perubahan, gunakan alat tahap 5D dengan peta revisi dasar sebelum menjalankan pengayaan.

```sh
npm run build
node tools/benchmark-pilot.mjs raw/mp5-before.json --maluku-papua --gc
python tools/pilot_buildings.py --maluku-papua --fetch
python tools/pilot_buildings.py --maluku-papua --check
node tools/build-regions.mjs
python tools/build_java.py
npm test
node tools/audit-capacity.mjs > docs/capacity-maluku-papua.csv
python tools/project_capacity.py --maluku-papua > docs/capacity-projection-maluku-papua.csv
node tools/benchmark-pilot.mjs raw/mp5-after.json --maluku-papua --gc
```
