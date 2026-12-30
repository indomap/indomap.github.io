# Memperbarui peta Saumlaki

Jalankan dari akar repositori setelah membangun peta Maluku. Gunakan lingkungan Python pembuat peta regional dengan PyOsmium, Shapely 2, Mercantile, NumPy, Pillow dan Zopfli.

1. Simpan [ekstrak Maluku dari Geofabrik](https://download.geofabrik.de/asia/indonesia/maluku.html) sebagai `raw/tanimbar-261229.osm.pbf`. Versi ini memakai data 29 Desember 2026 dari [kontributor OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL). Gunakan ekstrak baru untuk mengambil suntingan berikutnya.
2. Simpan [petak 2d3](https://storage.googleapis.com/open-buildings-data/v3/polygons_s2_level_4_gzip/2d3_buildings.csv.gz) dari [Google Research Open Buildings v3](https://sites.research.google/gr/open-buildings/) sebagai `raw/tanimbar-google.gz`. Tapaknya disederhanakan menjadi model balok berdasarkan [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
3. Bangun petak, gabungkan indeks, lalu perbarui peta nasional.

```sh
python tools/build_tanimbar.py raw/tanimbar-261229.osm.pbf raw/tanimbar-google.gz
node tools/build-regions.mjs
python tools/build_java.py
npm test
```

Skrip mengganti geometri petak z14 kolom 14166–14171 dan baris 8550–8557. Jalan, aliran air, danau, serta bangunan utama mengikuti OSM. Poligon permukiman ikut menentukan kepadatan pada peta ikhtisar. Indeks petak lama tetap, sedangkan petak baru masuk di akhir indeks Maluku.

Tapak tambahan memakai skor deteksi minimal 0,8 dan luas minimal 30 m². Skrip menyaring model yang berpotongan dengan bangunan lain, koridor jalan atau aliran air, dan danau. Tinggi tanpa data pengukuran merupakan perkiraan. Jumlah model tidak mewakili sensus bangunan.

Koordinat label tambahan berasal dari [Ilngei](https://www.openstreetmap.org/node/1308656968), [Danau Lorulun](https://www.openstreetmap.org/way/1271383831), dan [RSUD](https://www.openstreetmap.org/way/788164954). Jika lokasi berubah, sesuaikan `city.json` dan kamera cerita di `src/landmark-list.js`. Label pelabuhan dan bandara mengikuti model masing-masing.
