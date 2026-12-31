import { footprints } from '../../src/models/district-plans.js';
import { sites as badung } from './regency-badung/landmark.js';
import { sites as denpasar } from './denpasar/landmark.js';
import { sites as jembrana } from './regency-jembrana/landmark.js';
import { sites as gianyar } from './regency-gianyar/landmark.js';
import { sites as tabanan } from './regency-tabanan/landmark.js';
import { sites as karangasem } from './regency-karangasem/landmark.js';
import { sites as klungkung } from './regency-klungkung/landmark.js';
import { sites as bangli } from './regency-bangli/landmark.js';
import { sites as buleleng } from './regency-buleleng/landmark.js';

// OpenFreeMap POIs and runway line, projected into the map's local metres.
// Dimensions and architectural details are stylised estimates.
export const plans={};
const rect=(w,d,x=0,z=0)=>[x-w/2,z-d/2,x+w/2,z-d/2,x+w/2,z+d/2,x-w/2,z+d/2];
// Trace the stepped concourses, pedestals and islets separately so nearby
// buildings in the corners of their bounding boxes stay visible.
const outlines={
  puraUluwatu:[rect(78,50,6)],baliPantaiMelasti:[rect(60,45,0,-10)],
  baliPantaiKelingking:[rect(16,12,38,-34)],baliDiamondBeach:[rect(12,12,0,-107)],
  baliPantaiPandawa:[[-398,140,-380,92,-165,-2,-50,-95,30,-182,262,-234,262,-178,42,-115,-42,-34,-148,55,-190,70,-190,64,68,-12,68,35,-194,112,-207,76]],
  diptaGianyar:[Array.from({length:48},(_,i)=>{
    const a=i*Math.PI/24;
    return [118*Math.cos(a),85*Math.sin(a)];
  }).flat()],
  gedongArca:[rect(93,41)],
  plazaGaruda:[[-16,-10,16,-10,16,10,23,16,23,44,-23,44,-23,16,-16,10]],
  ngurahRai:[[-404,-48,24,-48,24,-25,74,-25,74,-46,388,-46,388,47,-404,47]],
  gwkBali:[[-32,-24,32,-24,32,24,12,24,12,33,-12,33,-12,24,-32,24]],
  bajraSandhi:[[-17,-35,17,-35,35,-17,35,17,17,35,-17,35,-35,17,-35,-17]],
  tanahLot:[[-22,-5,-11,-23,9,-23,21,-6,18,13,7,23,-10,21,-22,6]],
  ulunBeratan:[rect(30,21,6,-24),[-13,-5,-6,-11,6,-11,13,-5,13,5,6,11,-6,11,-13,5]],
  pelabuhanBenoa:[[-58,-28,58,-28,58,10,48,10,48,39,42,39,42,10,-42,10,-42,39,-48,39,-48,10,-58,10]]
};
const sites=[badung,denpasar,jembrana,gianyar,tabanan,karangasem,klungkung,bangli,buleleng].flat();
export const rows=sites.map(({id,name,lon,lat,w,d,h,draw,angle=0,pad,alias,kind='culture',zoom,pitch,bearing})=>{
  const x=(lon-106.83514670871315)*110672.82753326274,z=(-6.181184035345233-lat)*110540;
  plans[id]=[x,z,angle,w,d,h,outlines[id]??[rect(w,d)]];
  const parts=[];
  if(id==='ngurahRai'){
    for(const [key,width,depth,u,v] of [['dpsRunway',2980,65,130,485],['dpsApron',945,196,0,113]]){
      plans[key]=[x,z,angle,width,depth,1,[rect(width,depth,u,v)]];
      parts.push(key);
    }
  }
  const view={zoom:zoom??Math.max(34,w*1.32,d*1.2,h*2),bearing:bearing??(angle*180/Math.PI+18),
    pitch:pitch??(h>w?24:38),scaled:false};
  const reach={puraUluwatu:235,baliPantaiMelasti:370,baliPantaiKelingking:220,baliDiamondBeach:165};
  return {group:'Bali',id,name,kind,pad:reach[id]??pad,alias,parts,h,draw,view,minY:id==='pasihUug'?-27:['baliPantaiKelingking','baliDiamondBeach','goaGajah','giriPutri','goaLawah','tanahLot','pelabuhanBenoa'].includes(id)?-7:undefined};
});
Object.assign(footprints,plans);
