# Audit cakupan Overture Buildings nasional

30 Desember 2026 · INDOMAP `3ae8bda81` · Overture `2026-12-16.0`

[514 kabupaten/kota](overture-kota.csv) · [38 provinsi](overture-provinsi.csv) · [Skrip audit](../tools/audit_national.py)

## Keputusan yang disarankan

Mulai pilot di **Kabupaten Lampung Tengah**. Ada 559.523 titik Overture lebih dari 20 m dari pusat bangunan INDOMAP terdekat, dan 523.949 di antaranya bahkan lebih dari 50 m. Kabupaten ini memakai alur OSM regional sehingga hasil pengujian lebih mudah diterapkan ke daerah lain. Gunakan **Kota Pekanbaru** sebagai pembanding perkotaan (302.242 titik di atas 20 m) dan **Kota Medan** sebagai kontrol dengan cakupan relatif rapat (18.470 dari 557.904 titik).

**Kabupaten Bogor** memiliki jumlah terbesar (1.341.242 titik di atas 20 m). Periksa cakupan batas petak metro dan layer rumah kecil di sana secara terpisah sebelum mengimpor bangunan. Kekosongan indeks petak memerlukan penanganan berbeda dari kekurangan tapak di petak yang sudah ada.

## Hasil nasional

Sebanyak 104.665.231 titik tapak Overture dan 57.053.202 catatan bangunan INDOMAP masuk dalam 514 batas administrasi. Jumlah INDOMAP mencakup 43.820.956 catatan petak utama, 13.163.978 rumah kecil, dan 68.268 bangunan inti Jakarta. Seluruh kabupaten/kota memiliki data dari kedua sisi. Sebanyak 208 daerah memiliki lebih dari separuh titik Overture di atas ambang 20 m.

| Jarak ke titik INDOMAP terdekat | Titik Overture melewati ambang | Persentase |
|---|---:|---:|
| >5 m | 47.558.818 | 45,4% |
| >10 m | 40.412.853 | 38,6% |
| >20 m | 29.313.207 | 28,0% |
| >50 m | 23.844.831 | 22,8% |

Kategori jarak saling mencakup. Ambang 20 m adalah pilihan untuk menyaring lokasi pemeriksaan, tanpa makna batas akurasi. Sepuluh provinsi dan sepuluh kabupaten/kota teratas berdasarkan jumlah titik tetap sama pada ambang 20 dan 50 m. Urutannya berubah. Lampung mendahului Jawa Barat pada ambang 50 m.

### Jalur pembuatan bangunan

| Jalur utama | Kab/kota | Titik Overture | Di atas 20 m | Persentase |
|---|---:|---:|---:|---:|
| OSM regional | 346 | 38.706.599 | 21.554.269 | 55,7% |
| OpenFreeMap dan kawasan khusus | 34 | 16.850.901 | 5.755.727 | 34,2% |
| Overture regional | 132 | 48.922.472 | 1.963.858 | 4,0% |
| Tanimbar, dengan tambahan Google di sekitar Saumlaki | 1 | 44.444 | 31.041 | 69,8% |
| Inti Jakarta Pusat | 1 | 140.815 | 8.312 | 5,9% |

Klasifikasi mengikuti konfigurasi wilayah dan jalur pembuat peta pada revisi ini. [Ekstraktor OSM](../tools/extract_sumatra.py) dan [pembuat petak regional](../tools/build_sumatra.py) menangani kelompok OSM. [Pembuat kawasan](../tools/build_region.py) memakai [tapak Overture](../tools/region_buildings.py). Kelompok khusus mencakup metro, Bandung, Cirebon, Kepulauan Seribu dan Bangka Belitung. Pusat Jakarta memakai [data inti](../tools/build_data.py). Pembaruan lokal dan landmark bisa mempunyai sumber sendiri.

**346 daerah** merupakan sasaran pemeriksaan alur OSM regional yang tidak mempunyai folder rumah kecil Overture. Kelompok ini menyumbang 73,5% titik nasional di atas 20 m. Penanda jalur tidak membuktikan asal setiap bangunan. Sebanyak 141 folder kabupaten/kota menyimpan layer [rumah kecil](../tools/build_small_houses.py), termasuk 15 di kelompok khusus. Berdasarkan posisi bangunan, rumah kecil tersebar di 149 daerah karena batas petak dan administrasi berbeda.

## Metode dan batasan

1. Gunakan seluruh 514 kunci ADM2 dari konfigurasi kota, dicocokkan ke [geoBoundaries](https://www.geoboundaries.org/) dalam `raw/adm2.json`. Kelompokkan kedua sumber menurut posisi pusat di dalam poligon. Titik di luar poligon tidak masuk peringkat. Urutan folder menentukan pemilik jika ada tumpang tindih.
2. Baca 228.504 entri indeks petak, termasuk Masalembu. Dekode pusat balok utama, rumah kecil, dan inti Jakarta Pusat. Hindari menghitung kembali sumber DKI yang sudah masuk petak metro. Catatan di luar batas berjumlah 85.186 untuk petak utama dan 12.279 untuk rumah kecil. Model khusus, landmark manual dan penyaringan saat render tidak dihitung tersendiri.
3. Pindai 512 berkas Parquet [Overture Buildings](https://docs.overturemaps.org/guides/buildings/) bertipe `building`. Dari 2.762 kelompok baris yang bersinggungan dengan batas, baca 107.736.295 rekaman. Sebanyak 3.071.064 pusat berada di luar poligon terpilih, termasuk bagian negara tetangga. Pakai titik tengah kotak pembatas dari kolom bbox atau batas geometri cache untuk rilis sama. Tidak ada ambang luas, tinggi, atau skor. Ini berbeda dari [audit lima sampel](audit-bangunan.md) yang memakai luas minimum 30 m² dan centroid poligon.
4. Ukur jarak Euclidean dalam proyeksi meter lokal INDOMAP dengan KD-tree per kabupaten/kota. Satu bangunan bisa menjadi tetangga terdekat beberapa tapak. Bangunan di sisi lain batas tidak ikut pencarian. Proyeksi, pembulatan, poligon besar, perbedaan tahun, dan gedung bertingkat dapat memengaruhi jarak.

Angka ini mengukur kedekatan spasial. Sebagian tapak berukuran kecil sengaja tidak dirender. Overture juga mencakup turunan OSM, Google dan Microsoft. Tidak ada pencocokan satu lawan satu, pengukuran IoU, atau validasi citra nasional di sini. **29,31 juta titik adalah kandidat pemeriksaan**. Menambahkannya langsung berisiko menggandakan bangunan dan memasukkan deteksi keliru.

Sebelum pilot, pilih petak padat dan jarang, periksa sumber Overture beserta luas bangunan, lalu bandingkan geometri dengan data aktual. Singkirkan duplikasi, tapak di koridor jalan dan badan air, serta konflik model khusus. Ukur pertambahan ukuran unduhan, waktu muat, dan penggunaan memori HP.

## Membaca CSV dan mengulang audit

- `province` dan `slug` mengikuti folder sumber. `views` menyimpan ID kawasan. `pipeline` menunjukkan jalur utama. `small_files` menandai keberadaan folder rumah kecil per kota dan jumlah folder untuk agregat provinsi.
- `indomap` menjumlahkan `main`, `small`, dan `core`. `overture` adalah jumlah titik referensi. `gap_Nm` menghitung titik dengan jarak lebih dari N meter. `gap_20m_pct` memakai jumlah titik Overture daerah sebagai penyebut.
- Jalankan dari akar repo dengan Python 3.12, NumPy, SciPy, PyArrow, Shapely 2, dan requests. Gunakan batas ADM2 yang sama dengan [pembuat metro](../tools/build_metro.py), SHA-256 `92607bbb231d3632fc55ab677d33fdd7f4e49fde1a11042f4ee625a848762717`.
- Jalankan `node tools/build-regions.mjs` lalu `python tools/audit_national.py --fetch`. Cache dan dua CSV (`cities.csv`, `provinces.csv`) tersimpan di `raw/national/release/2026-12-16.0/`. Tanpa `--fetch`, skrip memakai cache titik Overture. Gunakan `--report-only` hanya jika urutan folder, batas, data bangunan dan rilis tidak berubah.
