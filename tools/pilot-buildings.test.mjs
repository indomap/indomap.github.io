import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../src/metro.js';
import {mapPath} from '../src/data-base.js';

function unpack(path){
  const raw=gunzipSync(readFileSync(path));
  const offset=4+raw.readUInt32LE();
  return [JSON.parse(raw.toString('utf8',4,offset)),raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),offset];
}

for(const [province,city,view,minimum] of [
  ['lampung','regency-lampung-tengah','lampung',440000],
  ['lampung','bandar-lampung','lampung',185000],
  ['lampung','metro','lampung',54000],
  ['lampung','regency-lampung-timur','lampung',305000],
  ['riau','dumai','riau',78000],
  ['riau','regency-kampar','riau',195000],
  ['riau','pekanbaru','riau',150000],
  ['north-sumatra','medan','northsumatra',475000],
  ['north-sumatra','gunungsitoli','northsumatra',20000],
  ['aceh','banda-aceh','aceh',81800],
  ['west-sumatra','bukittinggi','westsumatra',19000],
  ['south-sumatra','palembang','southsumatra',280000],
  ['jambi','jambi','jambi',165000],
  ['bengkulu','bengkulu','bengkulu',133000],
  ['bangka-belitung-islands','pangkal-pinang','bangkabelitung',42000],
  ['riau-islands','batam','riauislands',180000],
  ['west-kalimantan','pontianak','westkalimantan',158000],
  ['central-kalimantan','palangka-raya','centralkalimantan',100000],
  ['east-kalimantan','samarinda','eastkalimantan',227000],
  ['south-kalimantan','banjarmasin','southkalimantan',160000],
  ['north-kalimantan','tarakan','northkalimantan',54000],
  ['north-kalimantan','regency-malinau','northkalimantan',27000],
  ['south-sulawesi','makassar','southsulawesi',244000],
  ['north-sulawesi','manado','northsulawesi',107000],
  ['central-sulawesi','palu','centralsulawesi',139000],
  ['southeast-sulawesi','kendari','southeastsulawesi',107000],
  ['west-sulawesi','regency-mamuju','westsulawesi',87000],
  ['gorontalo','gorontalo','gorontalo',72000],
  ['maluku','ambon','maluku',73000],
  ['maluku','regency-kepulauan-tanimbar','maluku',15500],
  ['north-maluku','ternate','northmaluku',48000],
  ['papua','jayapura','papua',41000],
  ['central-papua','regency-nabire','centralpapua',38000],
  ['highland-papua','regency-jayawijaya','highlandpapua',34500],
  ['south-papua','regency-merauke','southpapua',53000],
  ['west-papua','regency-manokwari','westpapua',42000],
  ['southwest-papua','sorong','southwestpapua',37000],
  ['bali','regency-gianyar','bali',182891],
  ['west-nusa-tenggara','regency-lombok-timur','lombok',218907],
  ['west-nusa-tenggara','regency-sumbawa','sumbawa',98655],
  ['east-nusa-tenggara','regency-ende','flores',60534],
  ['east-nusa-tenggara','regency-alor','alor',41635],
  ['east-nusa-tenggara','regency-sumba-timur','sumba',63917],
  ['east-nusa-tenggara','regency-timor-tengah-selatan','timor',63603],
  ['special-capital-region-of-jakarta','jakarta-barat','',202223],
  ['special-capital-region-of-jakarta','jakarta-pusat','',3537],
  ['special-capital-region-of-jakarta','regency-kepulauan-seribu','',5270],
  ['banten','serang','banten',160250],
  ['banten','tangerang','',136582],
  ['banten','tangerang-selatan','',217739],
  ['west-java','bandung','',506082],
  ['west-java','bekasi','',198617],
  ['west-java','depok','',217309],
  ['west-java','cirebon','cirebon',113378],
  ['west-java','regency-bogor','',700226],
  ['west-java','regency-bogor','banten',819],
  ['west-java','regency-bogor','sukabumi',874],
  ['west-java','regency-bekasi','',358852],
  ['central-java','semarang','semarang',603174],
  ['special-region-of-yogyakarta','yogyakarta','jogjasolo',137857],
  ['east-java','surabaya','surabaya',767926],
  ['east-java','regency-sumenep','kangean',137232],
  ['east-java','regency-sumenep','madura',189128]
]){
  test('Overture tiles match both indexes in '+city+' ('+(view||'metro')+')',()=>{
    const root='regions/'+province+'/'+city;
    const name=view?'metro-'+view:'metro';
    const folder=view==='cirebon'?'metro':name;
    const [source]=unpack(root+'/layers/'+name+'.bin.gz');
    const [overview]=unpack('data/'+name+'.bin.gz');
    let total=0;
    for(const [index,entry] of source.tiles){
      assert.deepEqual(overview.tiles[index],entry,entry.id);
      const path=mapPath('assets/'+folder+'/metro-'+entry.id+'.bin.gz');
      assert.ok(path.startsWith(root+'/map/tiles/'),path);
      const tile=decodeTile(...unpack(path),entry.count);
      const {blocks}=tile;
      for(let i=0;i<blocks.length;i+=6){
        if(blocks[i+2]<=0||blocks[i+3]<=0||blocks[i+5]<=0)assert.fail(entry.id+' invalid building dimensions');
      }
      total+=blocks.length/6;
    }
    assert.ok(total>=minimum,city+' '+total);
  });
}
