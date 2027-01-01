// Export the same site bounds and destinations the 3D scene uses, in east/north metres.
import fields from '../src/models/transport/airport.json' with {type:'json'};
import {cgkPoint,strips} from '../src/cgk-layout.js';
import {siteCatalog} from '../src/models/sites.js';
import {icons} from '../src/models/regional-icons.js';
import {venueViews} from '../src/models/venues.js';
import {registered,resolveLandmarks,ordered} from '../src/landmark-list.js';
const catalog=siteCatalog({stops:{},routes:[]});
const boxes=[];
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
