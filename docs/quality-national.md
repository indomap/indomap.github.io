# Tahap 7 — Audit kualitas bangunan nasional

Audit memakai peta setelah tahap 6 (6795d4d748), sebelum perubahan model Mandalika, dan Overture Buildings 2026-12-16.0. Rekomendasi pertama adalah memeriksa petak perbatasan. Pertahankan batas nasional 36 m² sampai pilot 25 m² membuktikan manfaatnya.

## Cakupan

Dari 228.504 petak ada 57.755.845 blok utama dan 13.176.257 rumah kecil. Bersama 68.268 tapak inti Jakarta Pusat jumlahnya 71.000.370. Sebanyak 97.518 pusat berada di luar poligon ADM2 sehingga 70.902.852 masuk analisis jarak. [Rekap tahap 6](overture-java.md) memakai penjumlahan laporan bertahap dan mencatat 49 lebih banyak. Audit ini menghitung ulang berkas aktual.

[Data per kabupaten/kota](quality-gaps.csv) membandingkan pusat kotak pembatas 104.665.231 referensi dengan pusat peta terdekat dalam ADM2 yang sama. Ada 9.976.598 titik berjarak lebih dari 20 m (9,53%) dan 4.370.049 lebih dari 50 m (4,18%). Kabupaten Bekasi (420.766), Bogor (406.132), dan Tangerang (305.850) memiliki jumlah terbesar di atas 20 m. Pasangan lintas batas bisa terlewat. Satu pusat dapat melayani beberapa referensi.

Kategori berikut membagi titik di luar 20 m menurut luas, lalu filter pertama yang gagal pada luas 36–2.500 m². Kategori ini menjelaskan hasil simulasi, bukan riwayat penolakan setiap tapak.

| Kriteria | Titik |
|---|---:|
| Di bawah 16 m² | 1.571.798 |
| 16 hingga kurang dari 25 m² | 2.303.346 |
| 25 hingga kurang dari 36 m² | 2.260.175 |
| Di atas 2.500 m² | 10.346 |
| Sumber pertama di luar Google Open Buildings dan Microsoft ML Buildings | 743.339 |
| Skor tersedia dan di bawah 0,8 | 1.503.865 |
| Geometri tidak valid | 0 |
| Rasio isi di bawah 60% atau sisi terkoreksi di luar 3,5–65 m | 65.268 |
| Lolos filter tersebut, penyebab lain belum dipastikan (`other`) | 1.518.461 |

## Ambang luas

Tambahan kumulatif di bawah 36 m² yang lolos filter awal sebelum pemeriksaan benturan, kepemilikan petak dan duplikasi.

| Minimum | Semua kandidat | Di luar 20 m | Di luar 50 m | Biaya semua kandidat jika rata-rata seperti Jawa |
|---|---:|---:|---:|---:|
| 36 m² | 0 | 0 | 0 | 0 |
| 25 m² | 3.519.708 | 1.055.107 | 586.519 | 25,71 MB |
| 16 m² | 5.415.541 | 1.760.850 | 1.055.606 | 39,57 MB |

Rasio Jawa 14.681.022 byte per 2.009.357 tambahan. Pada estimasi publikasi 862,13 MB, sisa terhadap batas internal 900 MB adalah 37,87 MB. Skenario 16 m² melampaui sisa itu jika seluruh kandidat masuk. Biaya aktual bergantung pada kompresi dan penyaringan. Pilot 25 m² dapat dimulai di Bogor, Ogan Komering Ulu Selatan dan Sumbawa, tiga daerah dengan `gap25` terbesar. Ukur ulang konflik, unduhan, dan memori perangkat sebelum perluasan.

## Pemeriksaan citra

[Enam sampel dan tautan citra](quality-imagery.csv) memakai [Esri World Imagery](https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer) dari Esri dan penyedia citranya. Di tiap daerah pilihan, ambil petak z18 dengan titik di luar 50 m terbanyak. Kolom luas dan penyebab hanya menghitung titik tersebut. Ini sampel terarah dengan tanggal dan resolusi bervariasi.

- Bogor tampak memiliki deret atap. Dari 247 titik jauh, 236 tersaring berdasarkan sumber pada luas standar.
- Di Kampar dan Kubu Raya tampak deret atap dengan median luas referensi jauh 61,8 dan 64,9 m². Petak z14 masing-masing berada di berkas Pekanbaru (`riau12807-8172`) dan Pontianak (`westkalimantan13169-8191`). [Proses pengayaan](../tools/pilot_buildings.py) memilih kandidat berdasarkan batas kota lalu mencari petak dalam ikhtisar kota itu. Uji penyaluran kandidat ke pemilik petak, termasuk deduplikasi lintas batas. Ambang 16 m² hanya memberi satu kandidat jauh tambahan di tiap sampel ini.
- Buleleng dan Makassar memperlihatkan deretan objek kecil menyerupai makam. Sebanyak 42 dari 42 dan 143 dari 154 titik jauh berada di bawah 36 m². Di Yahukimo bentuk bulat sulit dibedakan dari vegetasi. Citra saja belum memastikan jenis objek.

## Geometri

[Rekap pemilik petak](quality-geometry.csv) dan [contoh koordinat](quality-samples.csv) memakai blok utama dan rumah kecil dalam satu petak. Inti Jakarta Pusat terpisah hanya ikut analisis jarak. Indeks contoh dimulai dari nol dalam lapisan. Untuk pasangan, `id` menunjuk indeks pasangan dalam gabungan blok utama lalu rumah kecil. Untuk jalan atau model, isinya kelas atau ID objek.

| Pemeriksaan | Temuan | Prioritas inspeksi |
|---|---:|---|
| Pasangan berjarak ≤4 m dan pusat saling masuk lingkaran dalam | 21.637 | Banyumas, Deli Serdang |
| Bagian dari pasangan tadi dengan jarak ≤1 m dan kesamaan kedua sisi ≥90% | 2.963 | Banyumas, Brebes |
| Pusat ≤1,5 m dari garis jalan kelas 0–6 | 14.463 | Semarang, Surabaya |
| Pusat ≤1,5 m dari garis rel kelas 7 | 249 | Surabaya, Cirebon |
| Pusat dalam poligon air termasuk sungai, kanal dan danau | 10.565 | Banjarmasin, Barito Kuala |
| Pusat di koridor landasan sebelum / sesudah fitSites | 409 / 8 | CGK (5), Banyuwangi (3) |
| Pusat di area model khusus sebelum / sesudah fitSites | 8.617 / 11 | Jakarta Barat (3) |

Temuan dapat beririsan. Pengujian dua dimensi ini mengabaikan tingkat jalan, orientasi duplikat, rumah panggung, pasangan antarpetak dan bentuk penuh tapak. Landasan menggunakan segmen dari model, termasuk lebar pendekatan 40 m untuk bandara regional, CGK 60 m, HLP 47 m dan DPS 65 m. Pemeriksaan landmark memakai `contains` selain ID berawalan airport atau berakhiran Strip. Simulasi `fitSites` menggabungkan kedua lapisan tanpa filter kavling dan penggantian tambahan renderer. Periksa tampilan sebelum menghapus objek.

## Reproduksi

Gunakan lingkungan dan batas [audit nasional](audit-overture.md), serta rilis yang sama. Jalankan dari akar repo. Opsi `--fetch` mengambil grup yang belum tersedia. Hilangkan jika seluruh cache titik, atribut sumber Parquet dan manifest sudah tersedia. Hasil antara ada di `raw/national/release/2026-12-16.0/quality/`.

```sh
npm run build
node tools/audit-quality.mjs
python tools/quality_centers.py
python tools/quality_attributes.py --fetch
python tools/quality_gaps.py
python tools/quality_samples.py > docs/quality-imagery.csv
node --test tools/quality.test.mjs
```

Gunakan pengalihan UTF-8 untuk CSV terakhir (di Windows PowerShell 5 gunakan `cmd /c "python tools/quality_samples.py > docs/quality-imagery.csv"`).
