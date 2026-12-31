# Memperbarui peta Saumlaki

Jalankan dari akar repositori setelah membangun peta Maluku. Gunakan lingkungan Python pembuat peta regional dengan PyOsmium, Shapely 2, Mercantile, NumPy, Pillow dan Zopfli.

1. Simpan [ekstrak Maluku dari Geofabrik](https://download.geofabrik.de/asia/indonesia/maluku.html) sebagai `raw/tanimbar-261229.osm.pbf`. Versi ini memakai data 29 Desember 2026 dari [kontributor OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL). Gunakan ekstrak baru untuk mengambil suntingan berikutnya.
2. Simpan [petak 2d3](https://storage.googleapis.com/open-buildings-data/v3/polygons_s2_level_4_gzip/2d3_buildings.csv.gz) dari [Google Research Open Buildings v3](https://sites.research.google/gr/open-buildings/) sebagai `raw/tanimbar-google.gz`. Tapaknya disederhanakan menjadi model balok berdasarkan [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
3. Untuk mereproduksi pembaruan 31 Desember 2026, unduh [suntingan Ilngei 194008743](https://api.openstreetmap.org/api/0.6/changeset/194008743/download) sebagai `raw/194008743.osc` dan [suntingan 194014169](https://api.openstreetmap.org/api/0.6/changeset/194014169/download) sebagai `raw/194014169.osc`. Gabungkan dengan ekstrak 29 Desember menggunakan PyOsmium. Jika memakai ekstrak lebih baru yang sudah memuat suntingan ini, gunakan langsung berkas tersebut pada langkah 4.

```python
from contextlib import closing
import osmium

changes = osmium.MergeInputReader()
changes.add_file("raw/194008743.osc")
changes.add_file("raw/194014169.osc")
with osmium.io.Reader("raw/tanimbar-261229.osm.pbf") as source:
    with closing(osmium.io.Writer("raw/tanimbar-194014169.osm.pbf")) as output:
        changes.apply_to_reader(source, output)
```

4. Bangun petak, gabungkan indeks, lalu perbarui peta nasional.

```sh
python tools/build_tanimbar.py raw/tanimbar-194014169.osm.pbf raw/tanimbar-google.gz --tile 14167 8550
node tools/build-regions.mjs
python tools/build_java.py
npm test
```

Opsi `--tile 14167 8550` membatasi penulisan petak detail pada permukiman Ilngei. Penanda desa asli berada sekitar 2,5 km di selatan dua kelompok bangunan. Pintasan **Permukiman Ilngei** mengarah ke titik tengah kedua kelompok agar kesepuluh bangunan OSM terlihat. Tapak OSM menggantikan deteksi tambahan yang beririsan.

Tanpa opsi itu, skrip mengganti geometri petak z14 kolom 14166–14171 dan baris 8550–8557. Jalan, aliran air, danau, serta bangunan utama mengikuti OSM. Poligon permukiman ikut menentukan kepadatan pada peta ikhtisar. Indeks petak lama tetap, sedangkan petak baru masuk di akhir indeks Maluku.

Tapak tambahan memakai skor deteksi minimal 0,8 dan luas minimal 30 m². Skrip menyaring model yang berpotongan dengan bangunan lain, koridor jalan atau aliran air, dan danau. Tinggi tanpa data pengukuran merupakan perkiraan. Jumlah model tidak mewakili sensus bangunan.

[Kontribusi di issue #134](https://github.com/indomap/indomap.github.io/issues/134#issuecomment-8214177676) menjadi sumber cerita dan titik pandang Saumlaki, Danau Lorulun, dan Bandara Mathilda Batlayeri. Label kota dan danau mengikuti `city.json` dengan kamera di `src/landmark-list.js`. Titik pandang bandara memakai `focus` (x, z dalam meter) di `tools/airfield-plans.json` agar sumbu landasan tetap mengikuti OSM. Koordinat [Ilngei](https://www.openstreetmap.org/node/1308656968) dan [RSUD](https://www.openstreetmap.org/way/788164954) berasal dari OSM.

## Terminal Mathilda Batlayeri

Model di `terminal.js` memakai koordinat lokal bandara `WPAS` (SXK/WAPS). Sumbu panjang fasad mengikuti tepi terminal pada denah OSM. Sisi apron menghadap ke timur laut, sedangkan kanopi antar-jemput menghadap ke barat daya. Jalur taksi, kedua apron dan landasan tetap memakai geometri katalog bandara.

Rujukan visual meliputi [fasad apron](https://mathilda-airport.com/wp-content/uploads/2021/04/BARU-TERMINAL1-1280x636.jpg), [detail kaca dan huruf](https://static.republika.co.id/uploads/member/images/news/r567n5kagi.jpg), [pintu masuk sisi darat](https://assets.kompasiana.com/items/album/2024/09/15/img20180826110607-66e67841c925c40b4b722502.jpg?t=o&v=770) dan [citra Esri World Imagery](https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/18/136805/226706). Tinggi atap, detail fasad dan marka merupakan perkiraan visual.
