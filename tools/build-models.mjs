// Make one file of landmark models for every area in regions/: the landmark.js
// of regions/<provinsi>/_areas/<id>/, with the modules of its kota.
//
//   assets/model/<region>.js        the models, loaded near the region
//   src/models/regions.json         their names and places, part of app.js
//   src/models/regions-shared.js    what the models borrow from app.js
//   assets/model/events-<name>.js    the events of src/models/events/, loaded when opened
//   src/models/events.json           their addresses, part of app.js
//
// The models use three.js and the building kit of the app. A second copy would be
// large and could not share materials, so an import from outside the folder becomes
// a call to the app, which passes exactly the names that some region asks for.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { landmarkFiles, regionModules } from './build-regions.mjs';

const root=fileURLToPath(new URL('../',import.meta.url)),models=join(root,'src/models');
const events=join(models,'events'),index=join(models,'regions.json');
const write=(path,text)=>{if(!existsSync(path)||readFileSync(path,'utf8')!==text)writeFileSync(path,text);};

// 'three', or the path of a module as seen from src/models.
const nameOf=(path,from)=>path.startsWith('.')?relative(models,join(dirname(from),path)).replaceAll('\\','/'):path;
const outside=name=>name!=='../arcade/route.js'&&!/^(events|transport)\/|^\.\.\/\.\.\/regions\//.test(name);

export function borrowed(files) {
  const used=new Map();
  for(const file of files){
    const code=readFileSync(file,'utf8').replace(/^\uFEFF/,'');
    for(const [,all,names,path] of code.matchAll(/^import\s+(?:\*\s+as\s+(\w+)|\{([^}]*)\})\s+from\s+'([^']+)'/gm)){
      const name=nameOf(path,file);
      if(!outside(name))continue;
      if(!used.has(name))used.set(name,new Set());
      const list=all?[...code.matchAll(new RegExp('\\b'+all+'\\.(\\w+)','g'))].map(m=>m[1]):names.split(',').map(s=>s.trim().split(/\s+as\s+/)[0]).filter(Boolean);
      for(const one of list)used.get(name).add(one);
    }
  }
  return new Map([...used].sort(([a],[b])=>a<b?-1:1).map(([name,set])=>[name,[...set].sort()]));
}

const sharedCode=used=>{
  const rows=[...used];
  return '// Written by tools/build-models.mjs: what the landmarks of the regions borrow.\n'+
    rows.map(([name,list],i)=>`import { ${list.map(n=>`${n} as ${n}${i}`).join(', ')} } from '${name==='three'?name:'./'+name}';\n`).join('')+
    `\nexport const shared={\n${rows.map(([name,list],i)=>`  '${name}':{${list.map(n=>`${n}:${n}${i}`).join(',')}}`).join(',\n')}\n};\n`;
};

const borrow={name:'borrow',setup(b){
  b.onResolve({filter:/.*/},({path,importer,kind})=>{
    if(kind==='entry-point')return;
    const name=nameOf(path,importer);
    return outside(name)?{path:name,external:true}:undefined;
  });
}};

export async function bundle(file) {
  const {outputFiles:[{text}]}=await build({entryPoints:[file],bundle:true,minify:true,write:false,format:'cjs',target:'es2020',plugins:[borrow]});
  return `export default require=>{const module={exports:{}};${text.trim()}\nreturn module.exports;};\n`;
}

async function main() {
  const areas=landmarkFiles(),files=areas.map(([,file])=>file),out=join(root,'assets/model');
  const scenes=readdirSync(events).filter(f=>f.endsWith('.js')).sort();
  const transport=join(models,'transport');
  const extra=readdirSync(transport).filter(f=>f.endsWith('.js')).map(f=>join(transport,f));
  const code=await bundle(join(transport,'index.js'));
  write(join(root,'assets/transport.js'),code);
  write(join(transport,'url.json'),JSON.stringify('./assets/transport.js?v='+createHash('sha256').update(code).digest('hex').slice(0,10))+'\n');
  write(join(models,'regions-shared.js'),sharedCode(borrowed([...files,...extra,join(models,'../arcade/route.js'),...regionModules(),...scenes.map(f=>join(events,f))])));
  if(!existsSync(index))writeFileSync(index,'[]\n');
  mkdirSync(out,{recursive:true});
  // What starts with an underscore is only a part of the others.
  const addresses={},kept=new Set();
  for(const f of scenes.filter(f=>!f.startsWith('_'))){
    const code=await bundle(join(events,f)),name='events-'+f;
    write(join(out,name),code);
    kept.add(name);
    addresses[f.slice(0,-3)]=`./assets/model/${name}?v=${createHash('sha256').update(code).digest('hex').slice(0,10)}`;
  }
  write(join(models,'events.json'),JSON.stringify(addresses,null,1)+'\n');
  const {regions}=await import('../src/regions.js');
  const {outline}=await import('../src/models/districts.js'),{planned}=await import('../src/models/state-companies/kit.js');
  const table=[];
  for(const [id,file] of areas){
    const code=await bundle(file);
    if(!regions.some(r=>r.id===id))throw Error(`${id} belum ada di src/regions.json: jalankan node tools/build-regions.mjs`);
    write(join(out,id+'.js'),code);
    const {rows,stationSites={}}=await import(pathToFileURL(file));
    table.push({id,file:`./assets/model/${id}.js?v=${createHash('sha256').update(code).digest('hex').slice(0,10)}`,stops:stationSites,
      landmarks:rows.map(row=>{
        const {id,name,kind,x,z,angle,w,d,h,minY}=planned(row,outline);
        return {group:row.group,id,name,kind,x,z,angle,w,d,h,minY,alias:row.alias,...row.view};
      })});
  }
  // In the order of the list of regions, which is also that of the menu.
  const at=id=>regions.findIndex(r=>r.id===id);
  table.sort((a,b)=>at(a.id)-at(b.id));
  write(index,'[\n'+table.map(({landmarks,...head})=>JSON.stringify(head).slice(0,-1)+',"landmarks":[\n'+landmarks.map(l=>JSON.stringify(l)).join(',\n')+'\n]}').join(',\n')+'\n]\n');
  for(const f of readdirSync(out))if(!kept.has(f)&&!table.some(r=>r.id+'.js'===f))rmSync(join(out,f));
  // New places go to the end of the register, and take part in the daily place
  // from the day after tomorrow, when every visitor has them.
  const {hunt,extras}=await import('../src/landmark-list.js'),{today}=await import('../src/arcade/daily.js');
  const list=join(root,'src/places.json'),known=JSON.parse(readFileSync(list,'utf8')),ids=new Set(known.map(([id])=>id));
  const fresh=[...new Set([...hunt,...extras].map(([id])=>id).concat(table.flatMap(r=>r.landmarks.map(l=>l.id))))].filter(id=>!ids.has(id)).map(id=>[id,today()+2]);
  if(fresh.length)write(list,'[\n'+[...known,...fresh].map(r=>JSON.stringify(r)).join(',\n')+'\n]\n');
}

if(process.argv[1]===fileURLToPath(import.meta.url))await main();
