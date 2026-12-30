# Bandara Indonesia

[Daftar cakupan](bandara.csv) mencatat bandara Indonesia bertipe small, medium, atau large pada salinan [OurAirports](https://ourairports.com/data/) yang dipakai saat pembuatan peta. Heliport dan entri berstatus tutup tidak termasuk. Layanan terjadwal mengikuti kolom scheduled_service. Daftar ini bukan daftar operasional resmi.

## Cara membaca daftar

- **Model lama** berarti bagian tersebut sudah digambar oleh modul regional atau simulasi pesawat, termasuk Juanda dan Soekarno-Hatta.
- **OSM** dan **OurAirports** di kolom landasan berarti sumbu diambil dari geometri OpenStreetMap atau koordinat kedua ujung landasan.
- **Perkiraan batas** memakai sumbu panjang poligon lapangan terbang yang sempit. **Perkiraan nomor** memakai titik bandara, panjang, serta arah dari nomor landasan. Arah ini dibulatkan dan bisa berbeda dari garis sebenarnya.
- **Denah OSM** berarti bentuk bangunan mengikuti poligon terminal. **Perkiraan** memakai bangunan kandidat di dekat apron atau tata letak yang diperkirakan dari tepi apron. **Belum** berarti data belum cukup untuk membuat model bagian tersebut.
- **Perkiraan citra** memakai posisi dan arah yang diperkirakan dari [Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer). Lokasi bangunan di dekat apron menjadi petunjuk fungsi terminal. Ukuran, atap, dan penggunaannya belum semuanya terkonfirmasi. Waktu pengambilan citra berbeda antarwilayah.
- **Bangunan tepi** menandai lokasi dengan bangunan kecil di sisi landasan yang fungsinya belum diketahui. Saat menghitung jumlah terminal, lewatkan baris ini dan baris berstatus **belum**.

## Saumlaki

Bandara Mathilda Batlayeri [menggantikan Bandara Olilit pada 2014](https://hubud.kemenhub.go.id/upbu/mathilda-batlayeri/profil/sejarah-singkat). Generator mengecualikan Olilit (`WAPI`) meskipun salinan OurAirports masih mencantumkannya sebagai bandara kecil.

ID OurAirports `WPAS` tetap dipakai untuk tautan peta. [Profil resmi Mathilda Batlayeri](https://hubud.kemenhub.go.id/bandara/267) mencantumkan kode IATA `SXK`, ICAO `WAPS`, dan landasan 2.300 × 45 m. Model mempertahankan sumbu landasan OSM. Di `airfield-plans.json`, `icao` menambahkan kode resmi pada label dan `aliases` menambahkan istilah pencarian seperti «Bandara Saumlaki».

## Denah tambahan

[Denah per bandara](../tools/airfield-plans.json) memakai ID OurAirports sebagai kunci. Setiap jarak dalam meter relatif terhadap titik bandara. Nilai x bertambah ke timur dan z ke selatan.

- `runway` berisi x dan z kedua ujung, lebar, serta angka 1 untuk permukaan lunak atau 0 untuk perkerasan. `extend` melengkapi ujung garis Aru yang sebelumnya berhenti di persimpangan taxiway. `dimensions` menyesuaikan panjang dan lebar tanpa memutar sumbu.
- `buildings` memakai urutan jenis bangunan, x, z, panjang, lebar, arah bubungan dalam derajat searah jarum jam dari timur, dan warna atap. Jenis `pavilion` mewakili perkiraan terminal, `hut` bangunan tepi, dan `tower` menara.
- `apron` menyimpan pasangan x dan z poligon. Setiap entri `paths` menyimpan garis, lebar dan penanda garbarata. Geometri ini melengkapi lapisan yang belum ada di data OSM.

Ukuran acuan Ditjen Perhubungan Udara mencakup [Nanga Pinoh](https://hubud.kemenhub.go.id/bandara/53), [Way Jepara](https://hubud.kemenhub.go.id/bandara/888), [Nanga Lebang](https://hubud.kemenhub.go.id/bandara/786), dan [Wakde](https://hubud.kemenhub.go.id/bandara/882). Model Nanga Pinoh mengikuti luas terminal 288 m² dan foto gedung di profil bandara. Di Wakde sebagian jalur tertutup vegetasi. Penggambaran landasan tidak menunjukkan bahwa jalur tersebut dapat dipakai pesawat.

Label dan kode dapat dicari di menu tempat. Bentuk atap, tinggi, material, marka, lebar yang tidak terpetakan dan lampu disederhanakan. Beberapa lapangan terbang perintis mungkin memang tidak memiliki terminal. Tidak semua bangunan sudah dibandingkan dengan foto. Model ini untuk diorama dan tidak boleh digunakan untuk navigasi.

## Memperbarui data

Gunakan Python dengan osmium dan Shapely 2. Simpan airports.csv dan runways.csv dari OurAirports serta tujuh ekstrak [Geofabrik Indonesia](https://download.geofabrik.de/asia/indonesia.html) di raw/. Gunakan nama java.osm.pbf, nusa-tenggara.osm.pbf, sumatra.osm.pbf, kalimantan.osm.pbf, sulawesi.osm.pbf, maluku.osm.pbf dan papua.osm.pbf.

```sh
python tools/extract_airfields.py java nusa-tenggara sumatra kalimantan sulawesi maluku papua
python tools/build_airfields.py
npm test
```

Untuk memperbarui satu pulau, berikan namanya saja pada tahap ekstraksi jika hasil ekstraksi lainnya sudah tersedia. Periksa perubahan pada src/models/airfields.json dan docs/bandara.csv. Data lokasi dalam meter relatif terhadap titik bandara, sumbu x ke timur dan z ke selatan. Jika titik referensi berubah, sesuaikan posisi atap khusus di src/models/national-airfields.js dan perkiraan denah di tools/build_airfields.py.

Geometri © [kontributor OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL). Data referensi OurAirports berada di domain publik.
