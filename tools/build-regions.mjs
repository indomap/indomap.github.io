// Make src/regions.json and src/menu.json from the folders in regions/, the
// first step of the build. Each province and each city or regency has a folder of its
// own, so two people who work on two places change two folders:
//
//   regions/<province>/province.json           name and place in the menu
//   regions/<province>/<city>/city.json        a city by name, a regency as regency-<name>
//     stories.json, locales/{id,en}.json        source for the story chunks and translations
//     area.json, map/                     city map descriptor and its published data
//   regions/<province>/view-<id>.json       cross-city camera and menu
//   regions/<province>/models-<id>.js       composition of city models
//   regions/view-<id>.json                  island views
//
// city.json:
//   name     how the app writes it, as in "Kab. Sumenep"
//   adm2     its name in raw/adm2.json (geoBoundaries)
//   coverage  the views whose map files hold it
//   places   labels: name, longitude, latitude and the height of the view
//   menu     its choices in the list of places: [id, name]
//
// area.json holds the fields of src/regions.js. `districts` and `places` come
// from the municipalities of the area, `order` is its place in the list, `choice` the name
// of its own choice in the menu, under the heading of `province`.
import { buildLayers } from './build-map-layers.mjs';
import { mkdirSync, unlinkSync, readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root=fileURLToPath(new URL('../',import.meta.url));
const LON0=106.83514670871315,LAT0=-6.181184035345233,KX=110672.82753326274,KY=110540;
const json=path=>JSON.parse(readFileSync(path,'utf8'));
const folders=path=>existsSync(path)?readdirSync(path,{withFileTypes:true}).filter(f=>f.isDirectory()).map(f=>f.name).sort():[];

export function readRegions(at=join(root,'regions')){
  const provinces=[],municipalities=[],areaList=[];
  function views(folder){
    for(const name of readdirSync(join(at,folder)).sort()){
      if(!/^view-[a-z]+\.json$/.test(name))continue;
      const view=json(join(at,folder,name));
      if(name!=='view-'+view.id+'.json'||(folder&&view.province!==folder))throw Error(name+': incorrect view ID or province');
      areaList.push({folder,...view});
    }
  }
  views('');
  for(const p of folders(at)){
    provinces.push({id:p,...json(join(at,p,'province.json'))});
    views(p);
    for(const k of folders(join(at,p))){
      const folder=p+'/'+k,city=json(join(at,folder,'city.json')),file=join(at,folder,'area.json');
      if(existsSync(file)){
        const area=json(file);
        if(typeof area.id!=='string'||!/^[a-z]+$/.test(area.id)||area.tiles)throw Error(file+': map ID must use lowercase letters');
        if(area.overview&&area.overview!=='metro-'+area.id)throw Error(file+': overview mismatch');
        areaList.push({...area,folder,province:p,districts:{},mapFolder:'regions/'+folder+'/map/'});
        city.coverage??=[];
        if(!city.coverage.includes(area.id))city.coverage.push(area.id);
      }
      municipalities.push({province:p,slug:k,...city});
    }
  }
  return {provinces,municipalities,areaList};
}

const inBoxes=(boxes,a,b)=>boxes?.some(([w,s,e,n])=>a>=w&&a<=e&&b>=s&&b<=n);
// The area of a label, when its municipality lies in more than one.
function areaOf(place,k,areas){
  if(k.coverage.length===1)return k.coverage[0];
  const [,lon,lat]=place,x=(lon-LON0)*KX,n=(lat-LAT0)*KY;
  return k.coverage.find(id=>inBoxes(areas[id].isles,lon,lat))??
    k.coverage.find(id=>!areas[id].isles&&inBoxes(areas[id].area,x,n))??k.coverage[0];
}

export function combine({provinces,municipalities,areaList}){
  const problems=[];
  const areas=Object.fromEntries(areaList.map(a=>[a.id,a]));
  if(Object.keys(areas).length!==areaList.length)problems.push('duplicate area ID');
  const names=new Map(),places=new Map();
  for(const k of municipalities){
    const where=k.province+'/'+k.slug;
    if(!/^(regency-)?[a-z0-9]+(-[a-z0-9]+)*$/.test(k.slug))problems.push(where+': invalid folder name');
    if(names.has(k.slug))problems.push(where+': duplicate folder name matching '+names.get(k.slug));
    names.set(k.slug,where);
    if(!k.name||!k.adm2||!Array.isArray(k.coverage))problems.push(where+': city.json requires name, adm2 and coverage');
    for(const id of k.coverage??[])if(!areas[id])problems.push(where+': area '+id+' does not exist');
    for(const id of Object.keys(k.places??{})){
      if(places.has(id))problems.push(where+': place '+id+' also exists in '+places.get(id));
      places.set(id,where);
    }
  }
  const choices=new Set();
  for(const a of areaList)if(a.option){
    if(choices.has(a.option))problems.push(a.folder+': menu option '+a.option+' is duplicated');
    choices.add(a.option);
  }
  for(const k of municipalities)for(const [id] of k.menu??[]){
    if(choices.has(id))problems.push(k.province+'/'+k.slug+': menu option '+id+' is duplicated');
    choices.add(id);
  }
  if(problems.length)throw Error('invalid regions/:\n  '+problems.join('\n  '));

  const regions=areaList.slice().sort((a,b)=>a.order-b.order).map(({folder,order,choice,province,...entry})=>{
    if(entry.districts){
      entry.districts=Object.fromEntries(municipalities.filter(k=>k.coverage.includes(entry.id)).map(k=>[k.adm2,k.name]));
    }
    const own=municipalities.flatMap(k=>Object.entries(k.places??{}).filter(([,p])=>areaOf(p,k,areas)===entry.id));
    if(own.length)entry.places=Object.fromEntries(own);
    return entry;
  });

  // One heading for each province: the choice of each area, then its municipalities.
  const ordered=areaList.slice().sort((a,b)=>a.order-b.order);
  const groups=provinces.slice().sort((a,b)=>a.order-b.order).map(p=>({title:p.name,options:ordered.flatMap(a=>[
    ...(a.choice&&a.province===p.id?[[a.option,a.choice]]:[]),
    ...municipalities.filter(k=>k.province===p.id&&k.coverage[0]===a.id).flatMap(k=>k.menu??[])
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

export function content(municipalities,base=root){
  const stories=Object.create(null),owners=new Map(),locales={id:{},en:{}};
  function add(folder,suffix=''){
    const read=lang=>{
      const file=join(folder,'locales',lang+suffix+'.json');
      return existsSync(file)?json(file):{};
    };
    const id=read('id'),en=read('en');
    for(const key of new Set([...Object.keys(id),...Object.keys(en)])){
      if(!id[key]||!en[key]||Object.hasOwn(locales.id,key))throw Error(folder+': duplicate or incomplete translation '+key);
      locales.id[key]=id[key];
      locales.en[key]=en[key];
    }
  }
  add(join(base,'src'),'-common');
  for(const k of municipalities){
    const folder=join(base,'regions',k.province,k.slug),file=join(folder,'stories.json');
    add(folder);
    if(!existsSync(file))continue;
    for(const [area,rows] of Object.entries(json(file))){
      if(!/^[a-z0-9-]+$/.test(area))throw Error(file+': area invalid');
      for(const [id,row] of Object.entries(rows)){
        if(owners.has(id))throw Error(file+': story '+id+' also exists in '+owners.get(id));
        owners.set(id,file);
        (stories[area]??=Object.create(null))[id]=row;
      }
    }
  }
  return {stories,locales};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const source=readRegions();
  buildLayers(root,source.municipalities);
  const {regions,groups}=combine(source);
  const write=(name,text)=>{
    const path=join(root,name);
    if(!existsSync(path)||readFileSync(path,'utf8')!==text)writeFileSync(path,text);
  };
  write('src/regions.json',dump(regions)+'\n');
  const {stories,locales}=content(source.municipalities);
  const dir=join(root,'src/stories');
  mkdirSync(dir,{recursive:true});
  for(const file of readdirSync(dir))if(file.endsWith('.json')&&!Object.hasOwn(stories,file.slice(0,-5)))unlinkSync(join(dir,file));
  for(const [name,rows] of Object.entries(stories))write('src/stories/'+name+'.json',dump(rows)+'\n');
  for(const [lang,rows] of Object.entries(locales))write('src/locales/'+lang+'.json',dump(rows)+'\n');
  write('src/menu.json',dump(groups)+'\n');
}

// The landmark models of each area, see build-models.mjs: [id, absolute path].
export function landmarkFiles(at=join(root,'regions')){
  return readRegions(at).areaList.map(a=>[a.id,join(at,a.folder,a.mapFolder?'landmark.js':'models-'+a.id+'.js')]).filter(([,file])=>existsSync(file))
    .sort(([a],[b])=>a<b?-1:1);
}
export const landmarkFile=id=>Object.fromEntries(landmarkFiles())[id];
// Every other module in regions/: what the landmarks of a municipality share with its area.
export function regionModules(at=join(root,'regions')){
  const own=new Set(landmarkFiles(at).map(([,file])=>file));
  const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(join(dir,f.name)):f.name.endsWith('.js')?[join(dir,f.name)]:[]);
  return walk(at).filter(file=>!own.has(file)).sort();
}
