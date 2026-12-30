# Kapasitas peta setelah Lampung dan Riau

Tahap 4.5 memakai data dari `756f987f20`. MB berarti 1.000.000 byte. [Inventaris](capacity.csv) mencakup berkas yang dikumpulkan oleh `siteFiles()`, termasuk petak per provinsi, aset, data regional dan berkas aplikasi. Kolom `published_bytes` memakai kompresi Pages pada petak. Cap versi yang dibuat ulang saat publikasi dapat sedikit mengubah ukuran situs.

## Kompresi tanpa perubahan format

Dalam format Pages, masing-masing byte dari enam atribut bangunan disimpan berurutan per kolom. Distribusinya berbeda antara koordinat, ukuran, sudut, dan tinggi. Untuk petak dengan minimal 128 bangunan, generator mencoba gzip level 9 dengan blok deflate yang lebih kecil (`memLevel: 4`) di samping opsi lama. Generator memilih versi terkecil di antara keduanya dan berkas sumber. Setiap hasil yang menggantikan sumber didekode kembali untuk membandingkan metadata dan seluruh byte bangunan. Aplikasi dan Leaflet tetap memakai dekoder yang sama.

Seluruh 228.504 petak berukuran 671.441.077 byte sebelum publikasi dan 468.721.621 byte setelah kompresi. Penghematan bertambah 16.119.085 byte dibandingkan penghematan tahap 4 sebesar 186.600.371 byte. Pengujian dua konfigurasi menambah pekerjaan saat publikasi. Berkas sumber Git tetap utuh.

## Proyeksi nasional

Inventaris lokal berisi 244.613 berkas dengan total 978.931.324 byte. Estimasi publikasi setelah kompresi adalah 776.211.868 byte. Batas internal 900 MB menyisakan 123,8 MB. Situs sudah melewati ambang peringatan 700 MB.

| Skenario | Situs (MB) | Sisa terhadap 900 MB |
|---|---:|---:|
| Sisa Sumatera saja | 818,4 | 81,6 |
| Nasional, pertumbuhan 20% lebih rendah | 863,1 | 36,9 |
| Nasional, proyeksi tengah | 884,8 | 15,2 |
| Nasional, pertumbuhan 20% lebih tinggi | 906,5 | −6,5 |

Skenario nasional sudah mencakup sisa Sumatera. Delapan provinsi Sumatera yang tersisa diproyeksikan menambah 42,18 MB. Ukur ulang setelah setiap ekspansi. Siapkan opsi penyimpanan eksternal sebelum ekspansi nasional jika hasil aktual mendekati skenario tinggi.

[Proyeksi per provinsi](capacity-projection.csv) memakai [audit nasional](audit-overture.md). Dari 514 kabupaten/kota, keluarkan 27 di Lampung dan Riau serta Medan yang sudah diproses. Di 486 daerah tersisa, 24.007.391 titik referensi berjarak lebih dari 20 m dari bangunan terdekat pada audit awal.

Untuk 25 daerah yang menerima tambahan pada [tahap 4](overture-lampung-riau.md), terdapat 2.490.408 tambahan dari 4.425.581 titik yang berjarak lebih dari 20 m sebelum pengayaan. Rasio agregat 56,27% ini hanya pendekatan karena satu bangunan bisa mendekati beberapa titik. Biaya historis sekitar 8,04 byte per tambahan dihitung dari kenaikan ukuran situs dari 772.264.747 menjadi 792.276.559 byte, termasuk indeks dan perubahan aplikasi. Estimasi mempertahankan biaya tersebut meski kompresi sudah membaik.

Proyeksi tengah menghasilkan sekitar 13,51 juta tambahan dengan pertumbuhan 108,56 MB. Skenario rendah dan tinggi mengalikan pertumbuhan itu dengan 0,8 dan 1,2. Rentang ini menguji sensitivitas, tanpa menyatakan probabilitas. Kepadatan, batas petak, keberadaan rumah kecil dan pemetaan khusus Jabodetabek dapat mengubah hasil. Angka tidak memasukkan pembaruan citra, landmark atau fitur baru. Pembulatan per provinsi dapat berbeda beberapa byte dari perhitungan nasional.

## Pengelolaan memori

Sebelum membuat kotak batas dan mengambil sampel relief, aplikasi menyingkirkan petak yang pasti lebih jauh dari 15 km dengan memperhitungkan margin 180 m. Kotak yang masih dekat dipakai ulang. Saat wilayah ditutup, aplikasi membatalkan permintaan dan melepas objek aktif tanpa menunggu pembaruan kamera. Saat tampilan lebih luas dari 360 km, ikhtisar detail dilepas meski pusat kamera tetap di dalam wilayah itu.

## Hasil benchmark

Median [24 pengukuran](capacity-benchmark.csv), tiga putaran per versi dan lokasi dengan Chrome 159, RTX 3060, emulasi layar 390 × 844 dan server lokal. Skrip membaca heap sesudah gerakan, lalu meminta Chrome membersihkan objek yang tak terpakai melalui CDP dan mengukur heap yang tersisa. Pembersihan paksa hanya dilakukan oleh benchmark.

| Lokasi | FPS | Heap sebelum pembersihan (MiB) | Heap tersisa (MiB) |
|---|---:|---:|---:|
| Bandar Lampung | 26,7 → 26,6 | 1.006,7 → 1.016,5 | 262,7 → 260,4 |
| Dumai | 26,5 → 26,8 | 1.036,6 → 1.029,1 | 263,7 → 259,4 |
| Metro | 26,7 → 26,6 | 680,8 → 1.097,4 | 265,1 → 259,9 |
| Bangkinang | 26,7 → 26,7 | 1.112,0 → 1.119,6 | 262,9 → 257,5 |

Heap tersisa turun 2,3–5,4 MiB. Heap yang terbaca sebelum pembersihan masih mencapai 1.120,5 MiB. Angka ini belum menunjukkan penurunan kebutuhan memori puncak. Pengujian tidak mengukur RAM total, GPU atau HP fisik. Jumlah dan ukuran petak lokal sama untuk kedua versi. Audit kompresi berjalan selama sebagian pengukuran awal sehingga waktu respons kedua versi tidak dapat dibandingkan secara adil.

## Menjalankan ulang

Jalankan dari akar repositori dengan Node 22, Python 3, Chrome dan Playwright Core. Untuk versi awal gunakan aplikasi dari revisi dasar dengan skrip benchmark tahap 4.5. Ulangi dengan keluaran terpisah setelah perubahan. Jalankan benchmark tanpa tes lain yang berjalan.

```sh
npm test
node tools/audit-capacity.mjs > docs/capacity.csv
python tools/project_capacity.py > docs/capacity-projection.csv
node tools/benchmark-pilot.mjs raw/cap-after.json --provinces --gc
```
