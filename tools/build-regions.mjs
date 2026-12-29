// Make src/regions.json and src/menu.json from the folders in wilayah/, the
// first step of the build. Each province and each kab/kota has a folder of its
// own, so two people who work on two places change two folders:
//
//   wilayah/<provinsi>/provinsi.json           name and place in the menu
//   wilayah/<provinsi>/<kota>/kota.json        a kota by name, a kabupaten as kab-<name>
//   wilayah/<provinsi>/_kawasan/<id>/          an area that was built as one region,
//     kawasan.json                             its map files, camera and small map
//     landmark.js                              its landmark models, see build-models.mjs
//   wilayah/_pulau/<id>/kawasan.json           views of the whole island
//
// kota.json:
//   nama     how the app writes it, as in "Kab. Sumenep"
//   adm2     its name in raw/adm2.json (geoBoundaries)
//   warisan  the areas (_kawasan) whose map files hold it
//   tempat   labels: name, longitude, latitude and the height of the view
//   menu     its choices in the list of places: [id, name]
//
// kawasan.json holds the fields of src/regions.js. `districts` and `places` come
// from the kota of the area, `urutan` is its place in the list, `pilihan` the name
// of its own choice in the menu, under the heading of `provinsi`.
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root=fileURLToPath(new URL('../',import.meta.url));
const LON0=106.83514670871315,LAT0=-6.181184035345233,KX=110672.82753326274,KY=110540;
const json=path=>JSON.parse(readFileSync(path,'utf8'));
const folders=path=>existsSync(path)?readdirSync(path,{withFileTypes:true}).filter(f=>f.isDirectory()).map(f=>f.name).sort():[];

export function readWilayah(at=join(root,'wilayah')){
  const provinces=[],kota=[],kawasan=[];
  for(const id of folders(join(at,'_pulau')))kawasan.push({folder:'_pulau/'+id,...json(join(at,'_pulau',id,'kawasan.json'))});
  for(const p of folders(at).filter(name=>!name.startsWith('_'))){
    provinces.push({id:p,...json(join(at,p,'provinsi.json'))});
    for(const id of folders(join(at,p,'_kawasan')))kawasan.push({folder:p+'/_kawasan/'+id,...json(join(at,p,'_kawasan',id,'kawasan.json'))});
    for(const k of folders(join(at,p)).filter(name=>!name.startsWith('_')))kota.push({provinsi:p,slug:k,...json(join(at,p,k,'kota.json'))});
  }
  return {provinces,kota,kawasan};
}

const inBoxes=(boxes,a,b)=>boxes?.some(([w,s,e,n])=>a>=w&&a<=e&&b>=s&&b<=n);
// The area of a label, when its kota lies in more than one.
function areaOf(place,k,areas){
  if(k.warisan.length===1)return k.warisan[0];
  const [,lon,lat]=place,x=(lon-LON0)*KX,n=(lat-LAT0)*KY;
  return k.warisan.find(id=>inBoxes(areas[id].isles,lon,lat))??
    k.warisan.find(id=>!areas[id].isles&&inBoxes(areas[id].area,x,n))??k.warisan[0];
}

export function combine({provinces,kota,kawasan}){
  const problems=[];
  const areas=Object.fromEntries(kawasan.map(a=>[a.id,a]));
  if(Object.keys(areas).length!==kawasan.length)problems.push('id kawasan ganda');
  const names=new Map(),places=new Map();
  for(const k of kota){
    const where=k.provinsi+'/'+k.slug;
    if(!/^(kab-)?[a-z0-9]+(-[a-z0-9]+)*$/.test(k.slug))problems.push(where+': nama folder harus huruf kecil dan tanda hubung');
    if(names.has(k.slug))problems.push(where+': nama folder sama dengan '+names.get(k.slug));
    names.set(k.slug,where);
    if(!k.nama||!k.adm2||!Array.isArray(k.warisan))problems.push(where+': kota.json perlu nama, adm2 dan warisan');
    for(const id of k.warisan??[])if(!areas[id])problems.push(where+': kawasan '+id+' tidak ada');
    for(const id of Object.keys(k.tempat??{})){
      if(places.has(id))problems.push(where+': tempat '+id+' juga ada di '+places.get(id));
      places.set(id,where);
    }
  }
  const choices=new Set();
  for(const a of kawasan)if(a.option)choices.add(a.option);
  for(const k of kota)for(const [id] of k.menu??[]){
    if(choices.has(id))problems.push(k.provinsi+'/'+k.slug+': pilihan menu '+id+' ganda');
    choices.add(id);
  }
  if(problems.length)throw Error('wilayah/ tidak valid:\n  '+problems.join('\n  '));

  const regions=kawasan.slice().sort((a,b)=>a.urutan-b.urutan).map(({folder,urutan,pilihan,provinsi,...entry})=>{
    if(entry.districts){
      entry.districts=Object.fromEntries(kota.filter(k=>k.warisan.includes(entry.id)).map(k=>[k.adm2,k.nama]));
    }
    const own=kota.flatMap(k=>Object.entries(k.tempat??{}).filter(([,p])=>areaOf(p,k,areas)===entry.id));
    if(own.length)entry.places=Object.fromEntries(own);
    return entry;
  });

  // One heading for each province: the choice of each area, then its kota.
  const ordered=kawasan.slice().sort((a,b)=>a.urutan-b.urutan);
  const groups=provinces.slice().sort((a,b)=>a.urutan-b.urutan).map(p=>({title:p.nama,options:ordered.flatMap(a=>[
    ...(a.pilihan&&a.provinsi===p.id?[[a.option,a.pilihan]]:[]),
    ...kota.filter(k=>k.provinsi===p.id&&k.warisan[0]===a.id).flatMap(k=>k.menu??[])
  ])})).filter(g=>g.options.length);
  return {regions,groups};
}

// JSON as in the old src/regions.json: short lists and objects stay on one line.
export function dump(value,indent=0){
  const flat=JSON.stringify(value);
  if(flat.length+indent<=110||typeof value!=='object'||value===null)return flat;
  const pad=' '.repeat(indent+2);
  const inner=Array.isArray(value)?value.map(v=>pad+dump(v,indent+2)):Object.entries(value).map(([k,v])=>pad+JSON.stringify(k)+': '+dump(v,indent+2));
  return (Array.isArray(value)?'[':'{')+'\n'+inner.join(',\n')+'\n'+' '.repeat(indent)+(Array.isArray(value)?']':'}');
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const {regions,groups}=combine(readWilayah());
  const write=(name,text)=>{
    const path=join(root,name);
    if(!existsSync(path)||readFileSync(path,'utf8')!==text)writeFileSync(path,text);
  };
  write('src/regions.json',dump(regions)+'\n');
  write('src/menu.json',dump(groups)+'\n');
}

// The landmark models of each area, see build-models.mjs: [id, absolute path].
export function landmarkFiles(at=join(root,'wilayah')){
  return readWilayah(at).kawasan.map(a=>[a.id,join(at,a.folder,'landmark.js')]).filter(([,file])=>existsSync(file))
    .sort(([a],[b])=>a<b?-1:1);
}
export const landmarkFile=id=>Object.fromEntries(landmarkFiles())[id];
// Every other module in wilayah/: what the landmarks of a kota share with its area.
export function wilayahModules(at=join(root,'wilayah')){
  const own=new Set(landmarkFiles(at).map(([,file])=>file));
  const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(join(dir,f.name)):f.name.endsWith('.js')?[join(dir,f.name)]:[]);
  return walk(at).filter(file=>!own.has(file)).sort();
}
