# Tahap 5E — Bangunan Overture di Bali dan Nusa Tenggara

Audit atas 41 kabupaten/kota menemukan 43 tambahan di 23 kabupaten. Sebanyak 18 daerah tetap sama. Perkiraan awal sekitar 295.000 tambahan dari [proyeksi tahap 5D](capacity-projection-maluku-papua.csv) terlalu tinggi karena karakteristik bangunan di sini berbeda. Sebagian besar titik yang jauh dari bangunan peta berasal dari tapak di bawah ambang luas. Selain itu, peta sudah memuat 2.256.858 rumah kecil dalam lapisan terpisah.

| Provinsi | Kab/kota | Sebelum | Tambahan | Sesudah | Petak berubah |
|---|---:|---:|---:|---:|---:|
| Bali | 9 | 2.160.224 | 16 | 2.160.240 | 15 |
| Nusa Tenggara Barat | 10 | 1.843.906 | 13 | 1.843.919 | 13 |
| Nusa Tenggara Timur | 22 | 1.888.414 | 14 | 1.888.428 | 14 |
| Total | 41 | 5.892.544 | 43 | 5.892.587 | 42 |

[Rincian per kabupaten/kota](overture-bali-nusa-tenggara.csv) menggunakan titik awal [audit nasional](audit-overture.md) menurut batas ADM2. Indeks petak menghitung menurut pemilik petak sehingga jumlahnya bisa berbeda di perbatasan. Generator memilih lapisan yang memiliki petak di setiap daerah. Ikhtisar Bali bertambah 16 bangunan, Lombok 5, Sumbawa 8, Flores 3, Sumba 4, dan Timor 7. Ikhtisar Alor tetap sama.

## Mengapa tambahan sedikit

Dari 8.618.442 titik referensi Overture, jumlah yang berjarak lebih dari 20 m dari bangunan terdekat di daerah yang sama turun dari 645.078 menjadi 645.072. Pada ambang 50 m, jumlahnya turun dari 364.837 menjadi 364.835. Sebagian besar tambahan berada di dekat bangunan lain. Angka ini mengukur cakupan terhadap Overture dan belum menguji akurasi lapangan.

Untuk menelusuri penyebabnya, audit mencocokkan titik awal di luar radius 20 m dengan baris Parquet melalui koordinat pusat kotak pembatas pada cache nasional. Pengelompokan berikut menerapkan aturan secara berurutan agar setiap titik hanya dihitung sekali.

| Kondisi pertama yang terpenuhi | Titik |
|---|---:|
| Luas kurang dari 36 m² | 613.181 |
| Luas lebih dari 2.500 m² | 20 |
| Sumber pertama di luar Google Open Buildings dan Microsoft ML Buildings | 12.662 |
| Skor tersedia dan kurang dari 0,8 | 5.458 |
| Lolos empat pemeriksaan awal | 13.757 |

Sebanyak 95,1% titik dalam kelompok ini berada di bawah ambang 36 m². Tahap ini mempertahankan [aturan pilot](pilot-overture.md). Titik yang lolos empat pemeriksaan awal masih harus memenuhi syarat geometri, lokasi, kepemilikan petak, dan benturan.

## Pemeriksaan duplikasi

Generator membaca 236 kelompok Overture Buildings rilis `2026-12-16.0`. Dari 1.833.578 kandidat awal, 1.833.574 memiliki pusat kotak di dalam batas daerah. Tanpa memeriksa lapisan rumah kecil, simulasi awal menghasilkan 701.248 tambahan. Hasil tersebut dibuang. Generator kini membaca posisi, dimensi, dan sudut rumah kecil dari berkas terkompresi, termasuk di petak tetangga.

Penyaringan akhir menolak 38.607 kandidat di luar petak terdaftar milik daerahnya, 16.327 yang melewati tepi petak, 1.716.350 yang berpotongan dengan bangunan utama atau rumah kecil, serta 62.247 yang mengenai jalan atau air.

Pemeriksaan terhadap revisi `4497f87963` mencakup seluruh 42 petak yang berubah. Blok lama tetap identik dan hanya jumlah bangunan yang berubah dalam metadata petak. Kotak baru diperiksa ulang terhadap bangunan utama, rumah kecil, jalan, dan air. Kanal air dan transportasi pada ikhtisar daerah dan nasional tetap identik. Pengulangan penyaringan menghasilkan nol tambahan di seluruh 41 daerah.

## Kapasitas publikasi

[Inventaris tahap 5E](capacity-bali-nusa-tenggara.csv) mencatat 1.070.495.559 byte sebelum kompresi Pages dan 847.444.562 byte setelah kompresi 228.504 petak. Kenaikan dari [tahap 5D](capacity-maluku-papua.csv) sebesar 422 byte, termasuk 407 byte dari petak. Situs masih di atas ambang peringatan 700 MB dan menyisakan 52,56 MB terhadap batas internal 900 MB.

[Proyeksi Jawa](capacity-projection-bali-nusa-tenggara.csv) mencakup 119 kabupaten/kota di enam provinsi. Sampel 43 tambahan terlalu kecil untuk memperkirakan biaya per bangunan. Sebagai skenario perencanaan, proyeksi mempertahankan rasio tahap 5D sebesar 0,45769 bangunan per titik di luar radius 20 m dan 8,529 byte per tambahan. Estimasi nasional mencapai 872,49 MB, atau 867,48 sampai 877,50 MB jika pertumbuhan berubah 20%. Pengalaman di Bali dan Nusa Tenggara menunjukkan bahwa rentang tersebut bisa meleset bila distribusi luas tapak atau lapisan peta berbeda.

## Benchmark

Median [42 pengukuran berhasil](benchmark-bali-nusa-tenggara.csv) berasal dari tiga putaran per lokasi dan versi di Chrome 159 dengan RTX 3060, emulasi layar 390 x 844, DPR 3, server lokal, dan service worker dinonaktifkan. Waktu respons dihitung dari navigasi hingga respons petak wilayah terakhir dalam sampel awal. Byte lokal belum melalui kompresi tambahan Pages.

| Lokasi | Petak | Byte lokal | Respons (ms) | FPS | Heap setelah pembersihan (MiB) |
|---|---:|---:|---:|---:|---:|
| Denpasar | 3 | 651.394 | 4.944 → 3.507 | 30,0 → 28,5 | 264,0 → 279,7 |
| Mataram | 4 | 665.097 | 4.143 → 3.208 | 30,0 → 28,5 | 267,9 → 267,7 |
| Bima | 3 | 189.288 | 4.194 → 3.182 | 30,0 → 28,4 | 261,1 → 261,0 |
| Ende | 3 | 186.157 | 4.244 → 3.299 | 30,0 → 28,4 | 258,4 → 258,3 |
| Kalabahi | 3 | 89.556 | 4.001 → 3.181 | 30,0 → 28,5 | 258,8 → 258,9 |
| Waingapu | 4 | 201.982 | 4.236 → 3.210 | 30,0 → 28,4 | 257,7 → 258,9 |
| Kupang | 3 | 282.812 | 4.224 → 3.198 | 30,0 → 28,5 | 266,2 → 266,2 |

Satu percobaan awal di Ende melewati batas 45 detik. Pengukuran itu diulang dan hanya hasil yang selesai masuk tabel. Median jumlah dan ukuran petak di setiap lokasi tetap sama. Median FPS turun dari 30 menjadi 28,4-28,5. Median heap setelah pembersihan meningkat 15,7 MiB di Denpasar. Waktu respons lebih singkat di semua lokasi.

Pengukuran awal berlangsung bersamaan dengan pengunduhan dan pemrosesan data. Sampel pusat kota tidak mewakili semua petak yang berubah dan pengujian belum mengisolasi penyebab perubahan performa. Pengujian ini juga belum mengukur RAM total atau jaringan seluler di HP fisik.

## Reproduksi

Gunakan lingkungan dan data mentah [audit nasional](audit-overture.md). Cache Bali dan Nusa Tenggara berada di `raw/national/release/2026-12-16.0/bali-nusa-tenggara/`. Untuk mengukur perubahan, gunakan alat tahap 5E dengan peta revisi dasar sebelum menjalankan pengayaan.

```sh
npm run build
node tools/benchmark-pilot.mjs raw/bn5-before.json --bali-nusa-tenggara --gc
python tools/pilot_buildings.py --bali-nusa-tenggara --fetch
python tools/pilot_buildings.py --bali-nusa-tenggara --check
node tools/build-regions.mjs
python tools/build_java.py
npm test
node tools/audit-capacity.mjs > docs/capacity-bali-nusa-tenggara.csv
python tools/project_capacity.py --bali-nusa-tenggara > docs/capacity-projection-bali-nusa-tenggara.csv
node tools/benchmark-pilot.mjs raw/bn6-after.json --bali-nusa-tenggara --gc
```
