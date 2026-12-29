# Bandara Indonesia

[Daftar cakupan](bandara.csv) mencatat bandara Indonesia bertipe small, medium, atau large pada salinan [OurAirports](https://ourairports.com/data/) yang dipakai saat pembuatan peta. Heliport dan entri berstatus tutup tidak termasuk. Layanan terjadwal mengikuti kolom scheduled_service. Daftar ini bukan daftar operasional resmi.

## Cara membaca daftar

- **Model lama** berarti bagian tersebut sudah digambar oleh modul regional atau simulasi pesawat, termasuk Juanda dan Soekarno-Hatta.
- **OSM** dan **OurAirports** di kolom landasan berarti sumbu diambil dari geometri OpenStreetMap atau koordinat kedua ujung landasan.
- **Perkiraan batas** memakai sumbu panjang poligon lapangan terbang yang sempit. **Perkiraan nomor** memakai titik bandara, panjang, serta arah dari nomor landasan. Arah ini dibulatkan dan bisa berbeda dari garis sebenarnya.
- **Denah OSM** berarti bentuk bangunan mengikuti poligon terminal. **Perkiraan** memakai bangunan kandidat di dekat apron atau tata letak yang diperkirakan dari tepi apron. **Belum** berarti data belum cukup untuk membuat model bagian tersebut.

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
