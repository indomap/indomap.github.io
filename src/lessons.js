import {ll} from './jakpus.js';

// Representative city centres, not administrative boundaries.
export const capitals=[
  ['Aceh','Banda Aceh',95.32,5.55],['Sumatera Utara','Medan',98.67,3.59],
  ['Sumatera Barat','Padang',100.36,-.95],['Riau','Pekanbaru',101.45,.51],
  ['Kepulauan Riau','Tanjungpinang',104.45,.92],['Jambi','Jambi',103.61,-1.6],
  ['Sumatera Selatan','Palembang',104.76,-2.99],['Bengkulu','Bengkulu',102.27,-3.8],
  ['Lampung','Bandar Lampung',105.26,-5.43],['Kepulauan Bangka Belitung','Pangkalpinang',106.11,-2.13],
  ['Banten','Serang',106.15,-6.12],['DKI Jakarta','Jakarta',106.83,-6.18],
  ['Jawa Barat','Bandung',107.62,-6.91],['Jawa Tengah','Semarang',110.42,-6.99],
  ['DI Yogyakarta','Yogyakarta',110.37,-7.8],['Jawa Timur','Surabaya',112.74,-7.26],
  ['Bali','Denpasar',115.22,-8.66],['Nusa Tenggara Barat','Mataram',116.11,-8.58],
  ['Nusa Tenggara Timur','Kupang',123.6,-10.16],['Kalimantan Barat','Pontianak',109.34,-.03],
  ['Kalimantan Tengah','Palangka Raya',113.92,-2.21],['Kalimantan Selatan','Banjarbaru',114.83,-3.44],
  ['Kalimantan Timur','Samarinda',117.15,-.5],['Kalimantan Utara','Tanjung Selor',117.37,2.84],
  ['Sulawesi Utara','Manado',124.84,1.49],['Gorontalo','Gorontalo',123.06,.54],
  ['Sulawesi Tengah','Palu',119.87,-.9],['Sulawesi Barat','Mamuju',118.89,-2.68],
  ['Sulawesi Selatan','Makassar',119.42,-5.14],['Sulawesi Tenggara','Kendari',122.52,-3.99],
  ['Maluku','Ambon',128.18,-3.7],['Maluku Utara','Sofifi',127.56,.73],
  ['Papua Barat','Manokwari',134.07,-.86],['Papua Barat Daya','Sorong',131.25,-.88],
  ['Papua','Jayapura',140.71,-2.54],['Papua Tengah','Nabire',135.49,-3.36],
  ['Papua Pegunungan','Wamena',138.95,-4.1],['Papua Selatan','Merauke',140.4,-8.49]
];

// The first choice is correct. The UI shuffles the choices for each question.
export const topics={
  geography:['Geografi|Geography',[
    ['tuguEkuator','Garis apa yang membagi Bumi menjadi belahan utara dan selatan?|Which line divides Earth into northern and southern hemispheres?',
      ['Khatulistiwa|Equator','Meridian utama|Prime meridian','Garis tanggal|Date line'],'Tugu di Pontianak ini menandai lintang nol derajat.|This monument in Pontianak marks zero degrees latitude.'],
    ['ampera','Sungai apa yang dilintasi Jembatan Ampera?|Which river does the Ampera Bridge cross?',
      ['Musi','Kapuas','Mahakam'],'Di Palembang, jembatan ini menghubungkan kawasan Seberang Ulu dan Seberang Ilir.|In Palembang the bridge connects Seberang Ulu and Seberang Ilir.'],
    ['pelabuhanKarimunjawa','Di laut mana Kepulauan Karimunjawa berada?|Which sea surrounds the Karimunjawa Islands?',
      ['Laut Jawa|Java Sea','Laut Banda|Banda Sea','Laut Arafura|Arafura Sea'],'Perkecil peta. Karimunjawa terletak di utara pesisir Jepara.|Zoom out. Karimunjawa lies north of the coast of Jepara.'],
    ['selamatRajaAmpat','Raja Ampat berada di provinsi mana?|Which province includes Raja Ampat?',
      ['Papua Barat Daya','Papua Selatan','Papua Tengah'],'Kepulauan ini berada di sebelah barat laut Pulau Papua, dekat Sorong.|These islands lie northwest of New Guinea, near Sorong.']
  ]],
  nature:['Bentang alam|Landforms',[
    ['gunung-bromo','Apa nama cekungan besar yang mengelilingi Bromo?|What is the large depression surrounding Bromo?',
      ['Kaldera|Caldera','Delta','Tanjung|Cape'],'Bromo adalah salah satu kerucut gunung api di dalam Kaldera Tengger.|Bromo is one of the volcanic cones inside the Tengger caldera.'],
    ['ntDanauKelimutu','Air danau di Kelimutu mengisi bentang apa?|What holds the lakes of Kelimutu?',
      ['Kawah vulkanik|Volcanic craters','Muara sungai|River mouths','Laguna pantai|Coastal lagoons'],'Di puncak Kelimutu ada tiga danau kawah yang warnanya dapat berubah.|Three crater lakes at the summit of Kelimutu can change colour.'],
    ['sibeaBea','Pulau besar apa yang terlihat di tengah Danau Toba?|Which large island lies in Lake Toba?',
      ['Samosir','Madura','Bintan'],'Samosir dikelilingi perairan danau di dalam kaldera vulkanik.|Samosir is surrounded by the waters of a volcanic caldera lake.'],
    ['pantaiParangtritis','Samudra apa yang menghadap pantai selatan Jawa?|Which ocean borders southern Java?',
      ['Hindia|Indian','Pasifik|Pacific','Atlantik|Atlantic'],'Parangtritis berada di pesisir selatan Daerah Istimewa Yogyakarta.|Parangtritis is on the southern coast of Yogyakarta.']
  ]],
  history:['Jejak sejarah|History',[
    ['tuguPahlawan','Pertempuran apa yang diperingati tugu ini?|Which battle does this monument commemorate?',
      ['Surabaya, 1945','Ambarawa, 1945','Bandung, 1946'],'Pertempuran Surabaya pada 10 November 1945 diperingati setiap tahun sebagai Hari Pahlawan.|Heroes Day marks the Battle of Surabaya on 10 November 1945.'],
    ['monas','Apa yang diperingati Monas?|What does Monas commemorate?',
      ['Perjuangan kemerdekaan|Struggle for independence','Pembangunan pelabuhan|Port construction','Pembukaan jalur kereta|Opening a railway'],'Lidah api di puncak Monas melambangkan semangat perjuangan yang terus menyala.|The flame on top represents the enduring spirit of the struggle for independence.'],
    ['tsunamiAceh','Bencana tahun 2004 apa yang dikenang museum ini?|Which 2004 disaster does this museum commemorate?',
      ['Gempa dan tsunami|Earthquake and tsunami','Letusan gunung|Eruption','Kebakaran hutan|Wildfire'],'Museum Tsunami Aceh di Banda Aceh mengenang para korban 26 Desember 2004.|The Aceh Tsunami Museum in Banda Aceh honours the victims of 26 December 2004.'],
    ['candiBorobudur','Tradisi keagamaan apa yang melatarbelakangi pembangunan Borobudur?|Which religious tradition shaped Borobudur?',
      ['Buddha|Buddhism','Hindu|Hinduism','Islam'],'Stupa dan relief pada teras Borobudur merupakan peninggalan arsitektur Buddha di Jawa.|Its stupas and reliefs are part of the Buddhist architectural heritage of Java.']
  ]],
  culture:['Budaya daerah|Culture',[
    ['jamGadang','Apa nama bentuk atap runcing khas Minangkabau ini?|What is this pointed Minangkabau roof form called?',
      ['Gonjong','Joglo','Limasan'],'Perhatikan ujung atap Jam Gadang yang melengkung ke atas seperti tanduk.|Notice how the corners of the Jam Gadang roof curve up like horns.'],
    ['tongkonanKalimbuang','Rumah adat Toraja dengan atap melengkung ini disebut apa?|What is this traditional Toraja house called?',
      ['Tongkonan','Honai','Rumah Gadang'],'Di Toraja, tongkonan menjadi tempat berkumpul keluarga dan menjalankan upacara adat.|Toraja families gather at a tongkonan for traditional ceremonies.'],
    ['dulohupa','Dulohupa berasal dari daerah mana?|Where does the Dulohupa house come from?',
      ['Gorontalo','Maluku','Bali'],'Rumah panggung ini menjadi tempat musyawarah adat di Gorontalo.|This raised house is a traditional meeting place in Gorontalo.'],
    ['prambanan','Cerita apa yang dipentaskan dalam sendratari terkenal di Prambanan?|Which epic is performed in the famous ballet at Prambanan?',
      ['Ramayana','Malin Kundang','Sangkuriang'],'Sendratari Ramayana memadukan gerak tari, musik, dan kisah Rama serta Sinta.|The Ramayana ballet tells the story of Rama and Sinta through dance and music.']
  ]],
  safety:['Latihan kebencanaan|Disaster drills',[
    ['gedungSate','Simulasi gempa di kelas. Ada meja kokoh di dekatmu. Apa tindakanmu saat guncangan berlangsung?|Earthquake drill in class. A sturdy desk is nearby. What do you do during shaking?',
      ['Berlindung di bawah meja|Take cover under the desk','Berdiri dekat kaca|Stand by a window','Masuk lift|Use the lift'],'Merunduk, lindungi kepala dan leher di bawah meja kokoh, lalu berpegangan sampai guncangan reda.|Drop, cover your head and neck under a sturdy desk and hold on until shaking stops.'],
    ['monas','Simulasi gempa di lapangan. Di mana kamu berlindung?|Outdoor earthquake drill. Which spot do you choose?',
      ['Area terbuka jauh dari bangunan|Open space away from buildings','Di bawah papan iklan|Under a billboard','Di sisi tiang listrik|Beside a power pole'],'Jauhi gedung, pohon dan tiang yang bisa roboh. Perhatikan juga retakan tanah.|Stay clear of buildings, trees and poles that may fall. Watch for cracks in the ground.'],
    ['pantaiParangtritis','Simulasi di pantai. Gempa kuat baru saja reda. Ke mana kamu pergi?|Coastal drill. Strong shaking has just stopped. Where do you go?',
      ['Ke tempat tinggi lewat jalur evakuasi|Follow evacuation signs uphill','Ke tepi air|To the shoreline','Menunggu di pantai|Wait on the beach'],'Segera jauhi pantai dan menuju tempat tinggi. Jangan menunggu sirene. Ikuti rambu setempat, bukan rute di diorama.|Leave the coast for higher ground immediately. Do not wait for a siren. Follow local signs, not the diorama.'],
    ['losariMakassar','Simulasi tsunami. Gelombang pertama telah surut. Apa langkah berikutnya?|Tsunami drill. The first wave has receded. What next?',
      ['Tetap di tempat aman|Stay in a safe place','Kembali ke dermaga|Go back to the pier','Mendekati laut|Approach the sea'],'Gelombang berikutnya bisa datang. Tunggu pengumuman resmi bahwa keadaan aman sebelum kembali.|More waves may follow. Wait for the official all-clear before returning.']
  ]]
};

export function capitalCard([province,city,lon,lat],shuffle){
  const [x,n]=ll(lon,lat);
  const others=shuffle(capitals.filter(row=>row[1]!==city)).slice(0,2);
  return {view:[x,-n,5200,0,55],name:city,
    prompt:'Apa ibu kota '+province+'?|What is the capital of '+province+'?',
    answers:[city,...others.map(row=>row[1])],
    note:city+' adalah ibu kota '+province+'. Cari pola jalan di pusat kotanya.|'+city+' is the capital of '+province+'. Look at the street pattern in its centre.'};
}
