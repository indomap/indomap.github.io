# Audit tapak bangunan di lima sampel INDOMAP

30 Desember 2026 · [Angka lengkap](audit-bangunan.csv) · [Skrip audit](../tools/audit_buildings.py)

**Rekomendasi** — Pertahankan model khusus dan atribut OSM. Uji Overture sebagai sumber pelengkap pertama di daerah yang belum memakainya. Periksa tapak Google atau Microsoft yang tersisa sebelum menambahkannya. Belum ada dasar untuk mengganti sumber secara nasional.

## Cakupan

Jumlah poligon valid seluas minimal 30 m² dengan titik pusat di dalam kotak sekitar 2 × 2 km. Setiap baris hanya satu sampel. Pusat Jakarta berada di Monas, sedangkan sampel Saumlaki mencakup pesisir. Luas daratan dan jenis lingkungan berbeda. Bandingkan sumber dalam baris yang sama.

| Sampel | OSM | Overture | Microsoft | Google ≥0,80 | Google lokal | Ambang lokal |
|---|---:|---:|---:|---:|---:|---:|
| Jakarta | 1.779 | 2.342 | 1.172 | 1.617 | 796 | 0,861 |
| Surabaya | 10.564 | 11.578 | 1.732 | 8.036 | 3.751 | 0,845 |
| Saumlaki | 193 | 3.668 | 0 | 2.176 | 3.909 | 0,682 |
| Kupang | 9.065 | 9.712 | 5.848 | 6.282 | 8.678 | 0,752 |
| Jayapura | 781 | 2.189 | 0 | 1.537 | 885 | 0,838 |
| Total sampel | 22.382 | 29.489 | 8.752 | 19.648 | 18.019 | |

Nol berarti tidak ada tapak yang lolos di kotak tersebut. Google lokal memakai [ambang untuk estimasi presisi 90% per petak S2](https://storage.googleapis.com/open-buildings-data/v3/score_thresholds_s2_level_4.csv). Angka ini tidak menjamin presisi per kota. Petak 2d3 yang mencakup Saumlaki hanya memiliki 39 sampel kalibrasi. CSV juga memuat GoogleAll, yaitu seluruh skor yang diterbitkan mulai 0,65.

## Kesesuaian bentuk dan tambahan potensial

Pasangan memakai rasio luas irisan terhadap gabungan (IoU) minimal 0,5. Urutkan kandidat dari IoU tertinggi lalu pasangkan satu lawan satu tanpa pengulangan. Median hanya untuk pasangan yang lolos. Kolom tambahan menghitung tapak sumber yang sama sekali tidak menyentuh tapak Overture yang lolos dalam kotak.

| Sampel | Pasangan Google ≥0,80 dengan OSM | Median IoU | Pasangan Microsoft dengan OSM | Median IoU | Tambahan Google ≥0,80 | Tambahan Google lokal | Tambahan Microsoft |
|---|---:|---:|---:|---:|---:|---:|---:|
| Jakarta | 453 | 0,647 | 302 | 0,653 | 58 | 23 | 42 |
| Surabaya | 1.981 | 0,601 | 160 | 0,597 | 204 | 44 | 46 |
| Saumlaki | 50 | 0,618 | 0 | — | 96 | 195 | 0 |
| Kupang | 2.380 | 0,604 | 3.568 | 0,701 | 64 | 106 | 64 |
| Jayapura | 108 | 0,593 | 0 | — | 172 | 101 | 0 |

- Di Kupang, Microsoft menghasilkan lebih banyak pasangan dengan OSM dan median IoU lebih tinggi daripada Google pada skor 0,80. Di Surabaya, Google menghasilkan jauh lebih banyak pasangan.
- Overture cocok dengan 22.379 dari 22.382 tapak OSM. Menurut entri pertama atribut sumber Overture, 22.413 tapak berasal dari OSM, 6.822 dari Google dan 254 dari Microsoft. Kecocokan itu sebagian besar berasal dari penggunaan data yang sama.
- Di Saumlaki, 3.475 dari 3.668 tapak Overture berasal dari Google. Prioritaskan pemeriksaan 195 kandidat Google lokal yang tidak menyentuh Overture. Untuk Jayapura ada 101 kandidat dengan kriteria serupa.
- Jangan jumlahkan kandidat lintas sumber. Tapak bisa saling bertumpuk, bergeser, atau mendeteksi objek lain. Poligon di luar kotak tidak diperiksa. Belum ada penyaringan jalan, sungai, model khusus atau verifikasi citra independen. Jumlah ini berbeda dari jumlah model hasil render.

## Batas interpretasi

Audit mengukur ketersediaan dan kesepakatan antarpoligon. OSM tidak lengkap dan tidak berfungsi sebagai kebenaran lapangan. Satu atap bisa mewakili beberapa bangunan. Perbedaan tahun citra, bayangan gedung tinggi dan pergeseran atap memengaruhi IoU. Sampel dipilih secara sengaja dan tidak mewakili satu kota penuh atau Indonesia. Audit tidak menguji tinggi, nama, biaya render atau ukuran paket produksi.

Sebelum migrasi, ambil sampel acak berstrata dari kawasan padat, pinggiran, pesisir, dan pedesaan. Gunakan referensi independen bertanggal dan berizin untuk menghitung deteksi palsu, bangunan terlewat, dan pergeseran posisi. Periksa juga wilayah kosong di luar kandidat deteksi agar bangunan terlewat dapat dihitung.

## Data dan reproduksi

- [OpenStreetMap](https://www.openstreetmap.org/copyright) melalui [Geofabrik](https://download.geofabrik.de/asia/indonesia.html), 28 Desember 2026 UTC untuk Jawa, Nusa Tenggara dan Papua, 29 Desember untuk Maluku. Hanya way tertutup dengan tag building selain no, tanpa perakitan relasi multipoligon.
- [Overture Buildings](https://docs.overturemaps.org/guides/buildings/) rilis 2026-12-16.0, tipe building. Atribusi asal memakai elemen pertama sources.
- [Microsoft Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints) partisi Indonesia, data 2026-02-03 di indeks 23 Februari 2026, tanpa ambang skor tambahan.
- [Google Open Buildings v3](https://sites.research.google/gr/open-buildings/) untuk Saumlaki, Kupang dan Jayapura. Jakarta dan Surabaya memakai [salinan GeoParquet](https://source.coop/cholmes/google-open-buildings/geoparquet-by-country/country_iso%3DID). Pemeriksaan parsial terhadap CSV resmi v3 menemukan kecocokan skor dan bentuk pada 207 dari 207 rekaman Jakarta dan 4.395 dari 4.395 rekaman Surabaya yang diperiksa. Pemeriksaan ini tidak menjamin kelengkapan salinan.

Gunakan Python 3.12 dengan osmium, Shapely 2, mercantile, numpy, pyarrow, requests. Simpan ekstrak sebagai raw/java.osm.pbf, raw/nusa-tenggara.osm.pbf, raw/papua.osm.pbf dan raw/tanimbar-261229.osm.pbf. Dari akar repo jalankan `python tools/audit_buildings.py --prepare` untuk membuat cache dan laporan. Jalankan ulang tanpa argumen untuk membaca cache. Hasil masuk ke `raw/audit/report.csv`. Gunakan cache baru bila mengganti wilayah atau versi data. Indeks publik dapat berubah.

Koordinat pusat tercatat dalam CSV. Proyeksi lokal menggunakan 110.574 meter per derajat lintang dan 111.320 × cos(lintang pusat) meter per derajat bujur. Penyaringan awal memakai petak yang memuat sampel dan posisi awal poligon dengan toleransi 0,003° untuk OSM dan Microsoft. Bangunan sangat panjang yang melintasi batas dapat terlewat.
