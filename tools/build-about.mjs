import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { provinces } from '../src/about.js';

export function mapStats(root){
  const bytes=file=>gunzipSync(readFileSync(new URL(file,root)));
  const json=file=>JSON.parse(bytes(file));
  const header=bytes=>JSON.parse(bytes.toString('utf8',4,4+bytes.readUInt32LE()));
  const stats={buildings:0,dining:json('data/dining.bin.gz').length,fuel:json('data/fuel.bin.gz').length};
  // Count detailed tiles once, not the island overview or hand-made scenery.
  const tiles=new Set();
  for(const file of readdirSync(new URL('data/',root))){
    if(/^metro(?:-.*)?\.bin\.gz$/.test(file))for(const tile of header(bytes('data/'+file)).tiles){
      if(tiles.has(tile.id))throw Error('Duplicate map tile: '+tile.id);
      tiles.add(tile.id);
      stats.buildings+=tile.count;
    }
    if(/^city-.*\.bin\.gz$/.test(file))for(const row of Object.values(json('data/'+file).tiles)){
      stats.fuel+=row[2].length/7;
      stats.dining+=row[5].length/6;
    }
  }
  const catalog=JSON.parse(readFileSync(new URL('src/map-files.json',root),'utf8'));
  for(const [folder,ids] of Object.entries(catalog))if(folder.includes('/small-houses/'))for(const id of ids.split(' ')){
    const data=header(bytes(folder+id+'.bin.gz'));
    for(const count of Object.values(data.tiles))stats.buildings+=count;
  }
  for(const count of Object.values(stats))if(!Number.isSafeInteger(count)||count<=0)throw Error('Invalid map count');
  return stats;
}

export function writeAbout(html,stats){
  const cards=provinces.map(([name,view],i)=>view?
    `<button data-province="${i}" data-icon="map"><span><b>${name}</b><small>Jelajahi peta</small></span></button>`:
    `<div class="comingSoon"><span><b>${name}</b><small>Coming soon</small></span></div>`).join('\n      ');
  return html.replace('<!-- about:provinces -->',cards)
    .replace(/<dt data-stat="(\w+)"><\/dt>/g,(_,key)=>`<dt data-count="${stats[key]}" translate="no">${stats[key].toLocaleString('id')}</dt>`);
}
