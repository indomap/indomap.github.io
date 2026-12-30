import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../src/metro.js';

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
  ['riau-islands','batam','riauislands',180000]
]){
  test('Overture tiles match both indexes in '+city,()=>{
    const root='regions/'+province+'/'+city;
    const [source]=unpack(root+'/layers/metro-'+view+'.bin.gz');
    const [overview]=unpack('data/metro-'+view+'.bin.gz');
    let total=0;
    for(const [index,entry] of source.tiles){
      assert.deepEqual(overview.tiles[index],entry,entry.id);
      const tile=decodeTile(...unpack(root+'/map/tiles/'+entry.id+'.bin.gz'),entry.count);
      const {blocks}=tile;
      for(let i=0;i<blocks.length;i+=6){
        if(blocks[i+2]<=0||blocks[i+3]<=0||blocks[i+5]<=0)assert.fail(entry.id+' invalid building dimensions');
      }
      total+=blocks.length/6;
    }
    assert.ok(total>=minimum,city+' '+total);
  });
}
