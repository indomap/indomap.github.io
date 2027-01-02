# Panduan penggunaan INDOMAP

[English](#english) · [Halaman lisensi](https://indomap.github.io/licensing.html)

Anda boleh memakai karya asli INDOMAP secara gratis untuk pendidikan, penelitian, produk berbayar, dan proyek komersial lain. Selama mematuhi lisensi yang berlaku, Anda tidak perlu meminta izin satu per satu atau membayar royalti kepada INDOMAP.

| Yang digunakan | Lisensi dan kewajiban saat membagikan |
| --- | --- |
| Kode aplikasi, skrip, dan fungsi pembentuk model buatan proyek | [MIT](LICENSE). Sertakan pemberitahuan hak cipta dan teks izin dalam salinan atau bagian substansial kode. |
| Karya visual model 3D, landmark, cerita, dan materi edukasi orisinal | [CC BY-SA 4.0](LICENSE-ASSETS.md). Beri kredit, tautkan sumber dan lisensi, pertahankan pemberitahuan, sebutkan perubahan, dan bagikan adaptasi dengan lisensi yang sama atau kompatibel. |
| Data OpenStreetMap | [ODbL 1.0](https://www.openstreetmap.org/copyright). Tampilkan atribusi dan tautan lisensi. Jika memakai basis data turunan secara publik, perhatikan juga kewajiban berbagi dan menyediakan akses sesuai [ketentuan ODbL](https://opendatacommons.org/licenses/odbl/1-0/). |
| Data lain, komponen, tekstur, logo, dan merek | Ikuti ketentuan masing-masing sumber pada [daftar kredit](assets/CREDITS.txt) dan [pemberitahuan pihak ketiga](THIRD_PARTY_NOTICES.txt). |

Satu berkas dapat berisi beberapa jenis karya. Jika menyalin fungsi JavaScript berikut desain visual modelnya, sertakan pemberitahuan MIT untuk kode dan kredit CC BY-SA untuk desain orisinalnya. Menempatkan karya terpisah dalam satu koleksi tidak otomatis menjadikan seluruh aplikasi berlisensi CC BY-SA. Jangan mengunci penggunaan kembali karya CC dengan pembatasan tambahan.

## Contoh kredit untuk Palembang

> Model 3D Benteng Kuto Besak dan Masjid Agung Sultan Mahmud Badaruddin I © [INDOMAP](https://indomap.github.io/) · [Sumber model](regions/south-sumatra/palembang/landmark.js) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.id). Perubahan berupa penyederhanaan geometri dan penyesuaian warna.

Sesuaikan keterangan perubahan dengan yang benar-benar dilakukan. Jika memakai versi asli, hapus kalimat perubahan. Pertahankan keterangan perubahan terdahulu jika ada. Saat menyalin kredit di luar GitHub, gunakan [tautan lengkap ke sumber model](https://github.com/indomap/indomap.github.io/blob/main/regions/south-sumatra/palembang/landmark.js).

Jika memakai peta OSM juga, tampilkan **© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)** sesuai [panduan atribusi](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines).

## English

You may use original INDOMAP works for free in education, research, paid products and other commercial projects. No separate permission or royalty to INDOMAP is required when you comply with the applicable terms.

- **Software** including model generation functions is under [MIT](LICENSE). Keep the copyright and permission notice with copies or substantial portions.
- **Original artwork, stories and educational material** are under [CC BY-SA 4.0](LICENSE-ASSETS.md). Credit the creators, link to the source and licence, preserve notices and indicate changes. Share adaptations under the same or a compatible licence. Do not add restrictions to the licensed work.
- **OSM data** is under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Display **© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)** with the licence link and check database sharing and access requirements for public use of a derivative database.
- **Other material** retains its own terms. Check [credits](assets/CREDITS.txt) and [third-party notices](THIRD_PARTY_NOTICES.txt).

A single file can contain code and artwork. When copying both, keep the MIT notice for the code and credit the original artwork under CC BY-SA. Merely including a separate work in a collection does not automatically put the entire app under CC BY-SA.

> 3D models of Benteng Kuto Besak and Masjid Agung Sultan Mahmud Badaruddin I © [INDOMAP](https://indomap.github.io/) · [Model source](https://github.com/indomap/indomap.github.io/blob/main/regions/south-sumatra/palembang/landmark.js) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Geometry simplified and colours adjusted.

Describe your actual changes or omit the last sentence for unmodified copies. Retain previous modification notices where supplied.

## Audit sumber / Provenance review

Pemeriksaan 2 Januari 2027 mencakup riwayat Git sampai `7c496616e7`, catatan kredit, header kode, serta sumber model Palembang. Identitas penulis di Git dan keterangan bantuan AI pada beberapa commit tidak membuktikan seluruh rantai kepemilikan. Materi dengan hak yang belum jelas perlu diperiksa langsung ke sumbernya.

The review covers Git history through `7c496616e7`, notices, source headers and Palembang model sources. Git authorship and AI assistance credits alone cannot establish title to every asset. Verify any uncertain rights at the source.

| Sumber / Source | Temuan / Findings |
| --- | --- |
| [Palembang](regions/south-sumatra/palembang/landmark.js) · [Stories](regions/south-sumatra/palembang/stories.json) | `kutoBesak` dan `masjidPalembang` merupakan model prosedural. Riwayat mencatat Moh Ali pada `d5c5f3acda` dan revisi landmark `a0fe72093f`. Kode memakai [sumatra-architecture.js](regions/sumatra-architecture.js), [province-kit.js](regions/province-kit.js) dan Three.js. |
| [0xNihilist](THIRD_PARTY_NOTICES.txt) | MIT © 2026. [Kredit aset](assets/CREDITS.txt) mencatat adaptasi kode model, material, dan simulasi dari revisi `e3e5eb0e6d75af84b184a03358a0d48c7505b781`. Pertahankan pemberitahuan untuk bagian yang disalin. |
| [Three.js](https://github.com/mrdoob/three.js/blob/dev/LICENSE) · [Leaflet](https://github.com/Leaflet/Leaflet/blob/main/LICENSE) | MIT dan BSD-2-Clause. Build menyertakan teks dari paket yang dipasang di `assets/three-LICENSE.txt` dan `assets/leaflet/LICENSE.txt`. |
| [Peta dan tekstur](assets/CREDITS.txt) · [Terrain](assets/terrain/CREDITS.txt) | GitHub Actions memperbarui data OSM. Periksa juga sumber Overture, geoBoundaries, WorldCover, Copernicus dan ambientCG. Data gabungan dan hasil build tidak otomatis mendapat satu lisensi tunggal. |

Untuk kontribusi baru, sebutkan pencipta, URL asal, lisensi, dan perubahan dalam PR. Tandai komponen pihak ketiga dan sertakan pemberitahuannya. Ajukan hanya karya yang boleh Anda bagikan dengan ketentuan yang sesuai.

For new contributions, record the creator, source URL, licence and modifications in the PR. Identify third-party components and include their notices. Submit only work you have the right to share under the applicable terms.
