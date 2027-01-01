// Export the same site bounds and destinations the 3D scene uses, in east/north metres.
import {readFileSync,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {urbanRows} from '../src/city.js';
import {forecourts} from '../src/models/fuel.js';
import {plots} from '../src/models/dining.js';
import {roadWidths} from '../src/jakpus.js';
import regions from '../src/regions.json' with {type:'json'};
import fields from '../src/models/transport/airport.json' with {type:'json'};
import {cgkPoint,strips} from '../src/cgk-layout.js';
import {siteCatalog} from '../src/models/sites.js';
import {icons} from '../src/models/regional-icons.js';
import {venueViews} from '../src/models/venues.js';
import {registered,resolveLandmarks,ordered} from '../src/landmark-list.js';
const catalog=siteCatalog({stops:{},routes:[]});
const boxes=[];
// Commercial lots live in city layers, outside the detail tile's block list.
// Reserve the rotated footprint plus half the widest road the sync accepts.
const margin=Math.max(roadWidths[5],roadWidths[6])/2;
const layers=readdirSync('data').filter(f=>/^city-.*\.bin\.gz$/.test(f)).map(f=>'data/'+f);
for(const {mapFolder} of regions)if(mapFolder)layers.push(mapFolder+'city.bin.gz');
for(const file of layers){
  const city=JSON.parse(gunzipSync(readFileSync(file)));
  for(const packed of Object.values(city.tiles)){
    const rows=urbanRows(city,packed);
    for(const kind of ['fuel','shops','markets','dining']){
      for(const [x,n,a,,variant] of rows[kind]){
        if(kind==='dining'&&variant>=plots.length)continue;
        const [w,d]=kind==='fuel'?forecourts[variant]:kind==='dining'?plots[variant]:kind==='markets'?[21,15]:[7,6];
        const c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));
        const dx=c*w+s*d+margin,dn=s*w+c*d+margin;
        boxes.push([x-dx,n-dn,x+dx,n+dn]);
      }
    }
  }
}
function protectRunway([x,z],length){
  const radius=length/2+1000;
  boxes.push([x-radius,-z-radius,x+radius,-z+radius]);
}
for(const {x,z,length} of Object.values(fields))protectRunway([x,z],length);
for(const {x,z,length} of Object.values(strips))protectRunway(cgkPoint(x,z),length);
for(const {bounds:{min,max}} of catalog.sites)
  boxes.push([min.x-30,-max.z-30,max.x+30,-min.z+30]);
for(const {view:[x,z],name} of ordered(resolveLandmarks(registered(),catalog,icons,venueViews))){
  const radius=/bandara|airport|lapangan terbang/i.test(name)?3200:180;
  boxes.push([x-radius,-z-radius,x+radius,-z+radius]);
}
for(const {view:[x,z],size=[]} of Object.values(icons)){
  const r=Math.max(100,...size)+40;
  boxes.push([x-r,-z-r,x+r,-z+r]);
}
if(!boxes.length||boxes.some(row=>!row.every(Number.isFinite)))throw Error('Invalid protected area');
console.log(JSON.stringify(boxes));
