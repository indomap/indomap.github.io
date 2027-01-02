# Audit performa diorama IndoMap — 2 Januari 2027

Revisi kerja `9d5ac33b2d`. Fokus pada pemuatan, respons awal, rendering, dan pemakaian ulang cache di diorama 3D. Tidak ada pengubahan aplikasi atau penurunan kualitas visual.

## Hasil per lokasi

|Lokasi|Profil|FCP ms|Buka ms|Total MiB|JS MiB|Ulang MiB|FPS|Skala %|Draw calls|Segitiga|Jeda terpanjang setelah buka (ms)|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Jakarta|PC|2172|10918|34.2|10.1|4.0|58|82|199|2500976|2423|
|Jakarta|HP|136|7036|19.1|10.1|0.0|30|78|57|80767|554|
|Bandung|PC|92|1800|25.2|10.5|0.0|60|87|177|742994|1825|
|Bandung|HP|96|1831|24.0|10.5|0.0|30|82|43|105108|1976|
|Surabaya|PC|92|1749|29.7|10.5|4.0|60|82|203|832703|711|
|Surabaya|HP|132|1838|24.8|10.5|0.0|30|87|51|72982|560|
|Denpasar|PC|104|1738|23.8|10.5|0.0|60|87|146|838353|567|
|Denpasar|HP|124|1707|22.4|10.5|0.0|30|87|35|54018|579|
|Sumenep|PC|124|1752|22.6|10.5|0.0|60|82|142|1062642|566|
|Sumenep|HP|100|1716|25.7|10.5|4.0|30|87|31|48939|567|
|Masalembu|PC|96|1734|25.3|10.5|4.0|60|82|16|28649|645|
|Masalembu|HP|96|1746|20.4|10.5|0.0|30|91|12|23795|575|

- FCP mengukur konten pertama, termasuk layar pembuka. Buka mengukur hilangnya atribut `data-start` setelah gambar awal. Pekerjaan lanjutan tetap berjalan di [main.js](../src/main.js#L1842). Jeda adalah durasi long task terpanjang yang mulai setelah buka hingga akhir sampel, bukan waktu muat tambahan yang selalu harus ditunggu.
- Total adalah jumlah encodedBodySize lokal hingga akhir sesi, termasuk JS dan permintaan berulang. Ulang menghitung byte positif pada entri kedua dan seterusnya dengan pathname sama. Server pengembangan ini menyajikan JS tanpa kompresi HTTP. Sebagai pembanding, gzip lokal atas 24 skrip Jakarta menghasilkan 2,67 MiB. Ukuran transfer produksi perlu diukur di Pages.
- FPS, skala resolusi, draw calls, dan segitiga berasal dari statistik renderer sekitar tujuh detik setelah buka. Profil HP memakai mode hemat dengan batas [30 FPS](../src/main.js#L1658). Callback browser bisa tetap berjalan 60 kali per detik. Setelah simulasi seret, renderer mencatat 60 FPS di PC dan 30 FPS di profil HP. Selama input, ada dua interval requestAnimationFrame di atas 50 ms di Bandung PC dan satu di Denpasar PC. Gerakan kamera tidak diverifikasi untuk tiap input.
- Tidak ada pageerror atau respons HTTP lokal ≥400 yang tercatat. Ini tidak menguji semua fitur atau menjamin kelengkapan visual.

## Pengujian ulang Jakarta

Di proses Chrome baru dengan service worker diizinkan, Jakarta desktop membuka layar dalam 10.232 ms. Dua reload pada tab yang sama memerlukan 2.431 dan 2.195 ms. Long task terpanjang setelah buka masing-masing 1.922, 583, dan 576 ms. Efek cache service worker, kompilasi shader, cache browser dan pemanasan proses belum dapat dipisahkan.

Setelah menunggu 7,5 detik dan meminta garbage collection melalui CDP, heap V8 yang terpakai berkisar 238,6–238,8 MiB dan backing storage sekitar 195,2 MiB pada tiga pengukuran tersebut. Keduanya dilaporkan terpisah. Ini belum mengukur VRAM atau membuktikan ada atau tidaknya kebocoran memori selama navigasi panjang.

Pengukuran keempat (reload ketiga) memakai CPU profiler dan membuka dalam 2.903 ms. Selama 2,7 detik awal, sampel menunjukkan sekitar 210 ms pada fungsi yang cocok dengan [mountSites](../src/models/sites.js#L312), 150 ms pada garbage collector dan sekitar 148 ms pada dua lokasi getProgramInfoLog. Identifikasi fungsi berdasarkan potongan bundle minifikasi, tanpa source map. Sekitar 725 ms masuk kategori (program) sehingga penyebab tunggal belum dapat ditetapkan.

## Urutan tindak lanjut

1. **Cegah permintaan ganda saat mulai.** Pada 4 dari 12 sesi, 11 path berulang menambah sekitar 4 MiB per sesi terdampak. Di reload Jakarta kedua, CDP menunjukkan [loadRegion](../src/metro.js#L35) meminta metro.bin.gz lebih dahulu, lalu [next](../src/index.html#L46) memasang preload untuk URL yang sama. Uji satu sumber permintaan bersama. Pantau byte aktual karena dua permintaan melalui service worker bisa dilayani dari cache.
2. **Pecah pekerjaan setelah gambar awal.** Beri performance marks pada open, releaseFleets, extendMap, mountSites, dan kompilasi material. Uji penjadwalan bertahap sambil menjaga pemilihan landmark, pencarian, lalu lintas, dan interaksi pertama. Prioritaskan Jakarta dan Bandung.
3. **Kurangi biaya awal yang dibayar semua kota.** Bundle terbesar berukuran 5.009.467 byte. Petakan isinya sebelum memisahkan modul berdasarkan kebutuhan wilayah. Uji juga mode offline dan perpindahan kota. Masalembu HP tetap memuat 20,4 MiB walau hanya merender 12 draw calls.
4. **Uji detail adaptif Jakarta.** Sampel PC mencapai 2,50 juta segitiga pada skala 82%. Bandingkan gambar dan waktu frame pada kamera yang sama sebelum mengubah LOD. Pertahankan opsi hemat.
5. **Validasi sebelum rilis.** Acak urutan, ulangi minimal lima kali per profil, ukur input saat layar pembuka hilang, dan uji Android fisik dengan jaringan seluler. Jalankan rute antarkota berulang untuk memeriksa pelepasan geometri, tekstur dan heap. Uji Leaflet 3D, simulasi, cuaca, serta ekspor video terpisah.

## Cara ukur dan batas cakupan

Build lokal yang tersedia (`app.js?v=299bcd8faa`), tools/serve.mjs, Chrome 159.0.8154.113, Windows, Ryzen 7 5700X, GeForce RTX 3060 via D3D11. WebGL aktif. Tanpa pembatasan CPU atau bandwidth, host eksternal diblokir. PC 1366×768 DPR 1. HP 390×844 DPR 2 dengan emulasi sentuh dan user agent Android di PC yang sama.

Setiap baris memakai konteks browser baru, service worker diblokir, panduan dilewati. Satu sampel per kombinasi dalam urutan tabel pada proses Chrome yang sama. Jakarta selalu pertama sehingga selisih antarkota juga dipengaruhi pemanasan proses. URL memakai `#view=lat,lon,0,550,20,48&time=1200&weather=sun`. Tunggu lima detik, aktifkan statistik selama 2,2 detik, simulasikan 54 gerakan mouse dengan jeda 43 ms, lepas lalu tunggu 1,2 detik.

|Lokasi|Lintang|Bujur|
|---|---:|---:|
|Jakarta|-6.17539|106.82715|
|Bandung|-6.9175|107.6191|
|Surabaya|-7.24586|112.7378|
|Denpasar|-8.6573|115.216|
|Sumenep|-7.009|113.859|
|Masalembu|-5.57323|114.41458|

## Verifikasi optimasi

### Perubahan dan cakupan

- Preload susulan berhenti ketika aplikasi sudah mulai mengambil data. Halaman tetap bisa memuat berkas dari host data terpisah.
- Pencocokan nama dan tapak memakai indeks spasial. Perhitungan median jalan dan pekarangan pusat Jakarta dapat dilanjutkan pada frame berikutnya.
- Katalog petak memakai rentang ID per prefiks saat build. Pencarian di browser hanya membuka indeks prefiks yang diminta. Tes memeriksa 231.823 alamat, termasuk subfolder Malinau. Detail lokal di diorama dimuat per pita geografis selebar 524.288 meter. Leaflet tetap mendapat akses sinkron.
- Jika beban frame tinggi berkelanjutan, pohon jauh dan pasangan model landmark Jakarta menggunakan tingkat detail lebih ringan. Tampilan dekat tetap tersedia. Ambang pemulihan dan penurunan dibedakan agar perubahan kecil tidak memicu pergantian model berulang.

### Pengulangan 12 skenario

Build `app.js?v=fda4e57864`. Prosedur sama dengan audit awal. Pengukuran dilakukan setelah seluruh tes selesai. Angka berikut mencakup berkas yang selesai dimuat selama sesi. Persentase penghematan sangat dipengaruhi kompresi HTTP dan cache pada server produksi.

|Lokasi|Profil|Buka sebelum → sesudah (ms)|Total sebelum → sesudah (MiB)|JS sesudah (MiB)|FPS sesudah|Jeda terpanjang sesudah buka (ms)|
|---|---|---:|---:|---:|---:|---:|
|Jakarta|PC|10918 → 11256|34,20 → 26,57|6,27|60|2648|
|Jakarta|HP|7036 → 6607|19,09 → 15,26|6,27|30|1922|
|Bandung|PC|1800 → 1923|25,18 → 21,34|6,69|54|2174|
|Bandung|HP|1831 → 1882|24,03 → 20,19|6,69|30|1669|
|Surabaya|PC|1749 → 1876|29,71 → 21,90|6,68|60|638|
|Surabaya|HP|1838 → 1894|24,82 → 20,97|6,68|30|619|
|Denpasar|PC|1738 → 2059|23,79 → 19,94|6,65|60|800|
|Denpasar|HP|1707 → 1963|22,43 → 18,58|6,65|30|676|
|Sumenep|PC|1752 → 1824|22,64 → 18,79|6,63|60|675|
|Sumenep|HP|1716 → 2177|25,66 → 17,85|6,63|30|660|
|Masalembu|PC|1734 → 2081|25,30 → 17,50|6,62|60|726|
|Masalembu|HP|1746 → 1761|20,41 → 16,57|6,62|30|694|

Dari 12 sesi, jumlah sesi dengan pathname lokal yang dimuat berulang turun dari empat ke nol. Tidak ada pageerror atau respons HTTP lokal ≥400 yang tercatat. Pada sampel Jakarta desktop, jumlah segitiga turun dari 2.500.976 ke 1.763.127 pada skala resolusi 82%. Pengukuran satu titik ini bergantung pada tahap pemuatan petak dan kualitas adaptif saat sampel diambil.

Waktu buka pada 11 dari 12 pengukuran lebih lama daripada audit awal, meskipun data berkurang. Jeda masih panjang di Jakarta dan Bandung. Pengujian ini belum membuktikan waktu mulai yang lebih cepat.

### Uji bergantian dalam satu proses Chrome

Bundle lama dibangun dari sumber Git dan cocok dengan versi awal `299bcd8faa`. Kedua versi disajikan melalui dua port lokal dengan data peta yang sama. Setiap navigasi memakai konteks baru tanpa service worker. Pasangan Jakarta pertama dipakai untuk pemanasan dan dikeluarkan dari rata-rata karena proses dan shader Chrome masih dingin. Setiap kota kemudian diuji dua kali per versi dengan urutan yang dibalik pada pasangan kedua. Jeda diukur sampai sekitar lima detik setelah buka.

|Desktop|Lama (ms)|Baru (ms)|Rata-rata lama → baru (ms)|
|---|---|---|---|
|Jakarta|2.709 dan 2.676|2.427 dan 2.398|2.692,5 → 2.412,5|
|Bandung|2.363 dan 2.290|1.913 dan 1.843|2.326,5 → 1.878|

Pada proses yang sudah dipakai, versi baru membuka Jakarta 10,4% dan Bandung 19,3% lebih cepat dalam sampel ini. Satu dari dua sampel baru Bandung masih memiliki jeda 1.789 ms sesudah buka. Urutan kompilasi shader bisa memengaruhi hasil meski konteks diganti. Hasil ini belum bisa digeneralisasi ke pembukaan pertama, perangkat fisik Android, atau koneksi produksi.

### Perjalanan antarkota

Jalankan `node tools/measure-route.mjs` setelah build. Skrip menggunakan Chrome pada satu tab dengan WebGL aktif, service worker diblokir, dan pengumpulan sampah melalui CDP sebelum setiap sampel. Urutan perjalanan mengikuti tabel di bawah, dua putaran dan sekali kembali ke Jakarta.

|Lokasi|Heap putaran 1 (MiB)|Heap putaran 2 (MiB)|Backing storage 1 (MiB)|Backing storage 2 (MiB)|
|---|---:|---:|---:|---:|
|Jakarta|223,0|263,9|177,3|173,3|
|Bandung|279,8|288,5|213,6|201,8|
|Surabaya|302,3|312,5|193,4|195,0|
|Denpasar|279,5|288,0|173,7|173,0|
|Sumenep|278,0|286,7|172,7|171,9|
|Masalembu|263,6|270,8|165,9|165,0|

Saat kembali ke Jakarta setelah dua putaran, heap mencapai 269,5 MiB dan backing storage 173,3 MiB. Dibandingkan kepulangan sebelumnya, heap bertambah 5,6 MiB, backing storage tetap, geometri naik dari 260 ke 283 dan tekstur dari 48 ke 53. Angka ini mencakup cache dan model wilayah yang sudah dibuka. Dua putaran belum cukup untuk membedakan pertumbuhan cache dari kebocoran jangka panjang. Tidak ada kegagalan pemuatan lokal yang dilaporkan oleh skrip perjalanan.

Dalam pengujian terpisah dengan service worker aktif, Jakarta berhasil dibuka ulang saat offline dalam 2.771 ms. CDP mencatat nol byte dari jaringan pada reload offline. Heap sesudah pengumpulan sampah pada tiga pemuatan Jakarta berada di kisaran 222,0–222,3 MiB. Pengujian ini hanya mencakup lokasi yang pernah dibuka.
