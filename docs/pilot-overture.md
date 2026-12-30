# Pilot Overture di Lampung Tengah, Pekanbaru, dan Medan

Basis perbandingan adalah revisi `3ae8bda81` dan Overture Buildings `2026-12-16.0`. [Audit nasional](audit-overture.md) menjelaskan metode pengelompokan ADM2 dan batas interpretasinya.

## Cakupan

| Daerah | Bangunan sebelum | Tambahan | Bangunan sesudah | Petak berubah |
|---|---:|---:|---:|---:|
| Kab. Lampung Tengah | 105.002 | 345.937 | 450.939 | 694 |
| Kota Pekanbaru | 16.373 | 137.708 | 154.081 | 101 |
| Kota Medan | 467.154 | 9.459 | 476.613 | 50 |
| Total | 588.529 | 493.104 | 1.081.633 | 845 |

Jumlah di atas memakai pusat bangunan dalam poligon kabupaten/kota. Indeks petak memakai pemilik petak, sehingga jumlah bangunan pada berkas milik masing-masing daerah berbeda. Total indeks setelah pilot adalah 447.841 untuk Lampung Tengah, 154.091 untuk Pekanbaru, dan 475.491 untuk Medan.

| Daerah | Titik Overture >20 m sebelum | Sesudah | Titik >50 m sebelum | Sesudah |
|---|---:|---:|---:|---:|
| Kab. Lampung Tengah | 559.523 | 59.903 | 523.949 | 16.304 |
| Kota Pekanbaru | 302.242 | 64.474 | 272.777 | 15.702 |
| Kota Medan | 18.470 | 12.594 | 3.757 | 1.877 |

Total titik referensi lebih dari 20 m dari bangunan terdekat berkurang dari 880.235 menjadi 136.971. Penurunan 84,4% ini mengukur kesesuaian terhadap sumber yang sama dengan data tambahan. Satu bangunan dapat mendekati beberapa titik. Verifikasi lapangan masih diperlukan untuk mengetahui akurasi sebenarnya.

## Penyaringan

- Tapak berasal dari Google Open Buildings dan Microsoft ML Buildings yang didistribusikan melalui [Overture Maps](https://docs.overturemaps.org/guides/buildings/). Bangunan lama tetap di urutan awal. Tapak OSM dari Overture dilewati agar tidak mengulang sumber utama.
- Luas 36–2.500 m², sisi hasil pendekatan 3,5–65 m, rasio luas terhadap persegi panjang minimum 60%. Skor Google minimal 0,8. Microsoft tidak memiliki skor di ekstrak ini sehingga diproses dengan prioritas terendah. Tinggi memakai data tinggi, jumlah lantai, atau perkiraan bila keduanya kosong.
- Dari 616.558 kandidat awal, hanya tapak di petak yang sudah terdaftar pada kota pemilik yang diproses. Sebanyak 15.539 kandidat berada di luar petak tersebut dan 5.813 melintasi tepi petak. Tidak ada pemindahan kepemilikan petak.
- Pemeriksaan menggunakan kotak akhir setelah pembulatan. Saring tabrakan dengan bangunan lama, ruas jalan, rel, aliran air, dan poligon air, termasuk objek petak tetangga. Pilih berdasarkan skor bila dua tambahan bertumpuk. Penyaringan landmark khusus tetap dijalankan oleh aplikasi saat render.
- Pemeriksaan terhadap arsip awal untuk semua petak yang berubah memastikan data bangunan lama tetap identik, metadata selain jumlah bangunan tidak berubah, dan tidak ada kotak tambahan bertumpuk dengan bangunan lain atau koridor terlarang di petaknya. Saluran air dan transportasi pada ikhtisar regional tidak berubah. Pembuatan ulang dalam mode pemeriksaan menghasilkan nol tambahan.

## Ukuran

Petak dan indeks sumber tiga daerah bertambah 4.769.587 byte. Ikhtisar nasional bertambah 256 byte. Setelah kompresi Pages, 845 petak yang berubah bertambah dari 5.105.168 menjadi 8.872.742 byte, selisih 3.767.574 byte untuk petak saja.

Estimasi berdasarkan `siteFiles()` dan fungsi `compact()` yang sama dengan CI untuk semua 228.504 petak adalah 953.720.662 − 181.455.915 = 772.264.747 byte. Ukuran sebelum kompresi melebihi batas 900 MB. Setelah kompresi, situs berada di bawah batas tersebut tetapi melampaui ambang peringatan 700 MB. Estimasi lokal tidak mencakup perbedaan kecil dari pembuatan ulang cap versi di CI.

## Benchmark Chrome

[Lihat seluruh putaran](pilot-benchmark.csv). Perbandingan utama menggunakan median tiga konteks browser baru per lokasi untuk setiap versi. Fase `after-with-pwa-test` menyimpan pengukuran tambahan selama tes PWA dan dikeluarkan dari median utama. Gunakan `before` dan `after` untuk perbandingan. Chrome 159 di Windows, GPU GeForce RTX 3060, emulasi layar 390 × 844 piksel CSS, DPR 3, sentuh aktif, server lokal, tanpa service worker dan tanpa pembatasan jaringan. Emulasi tidak mengukur performa HP fisik.

| Lokasi | Data petak (byte) | Respons terakhir (ms) | FPS | Heap JS (MiB) |
|---|---:|---:|---:|---:|
| Lampung Tengah | 75.571 → 152.479 | 3.244 → 3.373 | 26,6 → 26,7 | 1.090,3 → 865,5 |
| Pekanbaru | 109.096 → 251.698 | 3.356 → 3.435 | 26,5 → 26,7 | 1.134 → 1.143 |
| Medan | 489.183 → 496.060 | 3.342 → 3.180 | 26,5 → 26,8 | 1.043 → 1.039,2 |

- Lokasi kamera adalah Bandar Jaya di Lampung Tengah (−4,92678, 105,21606), Pekanbaru (0,534, 101,447), dan Medan (3,586, 98,678). Ketinggian 700 m, arah 20°, elevasi 55°, pukul 10.00 dengan cuaca cerah.
- `ready` dan `lastTile` adalah waktu sejak navigasi sampai respons petak pertama dan terakhir dalam sampel awal. Skrip mengambil sampel lima detik setelah mendeteksi respons petak wilayah pertama. Waktu ini mencakup startup aplikasi dan belum memastikan semua objek selesai digambar.
- `bytes` adalah jumlah ukuran badan respons petak lokal yang diminta, sebelum kompresi tambahan Pages. Ini hanya petak wilayah yang diuji, bukan seluruh halaman. Jumlah petak per lokasi sama pada kedua versi (3, 4, 4).
- `fps` menghitung frame yang menggambar melalui WebGL selama simulasi geser empat detik. `heapMiB` adalah satu pembacaan heap JavaScript setelah gerakan. Angkanya dipengaruhi garbage collection dan tidak mencakup seluruh RAM atau GPU. Pengukuran satu titik per daerah tidak mewakili semua kepadatan bangunan.

## Reproduksi

Gunakan lingkungan pembuat peta regional dengan dependensi [audit nasional](audit-overture.md), `raw/adm2.json`, dan akses ke rilis Overture yang sama. Untuk perbandingan awal, jalankan benchmark sebelum menerapkan data pilot. Skrip benchmark memerlukan Chrome, playwright-core dan port lokal 18977.

```sh
npm run build
node tools/benchmark-pilot.mjs raw/pilot-before.json
python tools/pilot_buildings.py --fetch
python tools/pilot_buildings.py --check
node tools/build-regions.mjs
python tools/build_java.py
npm test
node tools/benchmark-pilot.mjs raw/pilot-clean.json
node tools/compact-tiles.mjs --measure
```

Skrip pengayaan bersifat aditif dan menulis petak serta indeks regional. Untuk mengubah ambang atau versi data, mulai dari petak dasar sebelum pengayaan serta cache pilot baru. Cache Parquet dan kandidat terolah berada di `raw/national/release/2026-12-16.0/pilot/`. Mode `--check` memeriksa apakah pengulangan masih akan menambah bangunan tanpa menulis petak.
