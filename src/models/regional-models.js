// Landmarks of the regions beyond Jabodetabek. Their names and places are always
// there, for the menu, the search and links. The models of a region are one file
// in assets/model/, made by tools/build-models.mjs from ./regions/<region>.js, and
// load when the camera sees one of them or the map tile it stands on.
import regional from './regions.json' with { type: 'json' };
import { shared } from './regions-shared.js';
import { planned } from './state-companies/kit.js';
import { outline } from './districts.js';

export const regionalStops=Object.assign({},...regional.map(r=>r.stops));

const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function fetchModels({file}) {
  for(let n=0;;n++)try{
    // Some browsers remember a failed import, so a new try has a new address.
    const {default:start}=await import(new URL(file+(n ? '&r='+n : ''),document.baseURI).href);
    return start(name=>shared[name]).rows;
  }catch(error){
    if(n===3){console.warn('Model landmark belum tersedia',file,error);return [];}
    await pause(1000*3**n);
  }
}

// Give the places in the catalogue their model. Without one, as when the network
// is gone, the ordinary buildings of the map stay.
export function attach(rows,sites) {
  const byId=new Map(sites.map(s=>[s.id,s]));
  for(const row of rows){
    const site=byId.get(row.id);
    if(site)({draw:site.draw,mask:site.mask,base:site.base}=planned(row,outline));
  }
}

const loads=new Map();
export function bringLandmark({area},sites,load=fetchModels) {
  if(!loads.has(area))loads.set(area,load(regional.find(r=>r.id===area)).then(rows=>attach(rows,sites)));
  return loads.get(area);
}

// Everything that stands on a tile, or close enough to change it.
export function landmarksOf({bounds:[x0,n0,x1,n1]},sites) {
  const areas=new Set();
  return Promise.all(sites.filter(({area,draw,bounds:b})=>area&&!draw&&b.max.x>=x0-160&&b.min.x<=x1+160&&b.max.z>=-n1-160&&b.min.z<=-n0+160)
    .filter(s=>{if(areas.has(s.area))return false;areas.add(s.area);return true;})
    .map(s=>bringLandmark(s,sites)));
}
