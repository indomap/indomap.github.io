// Offline support. The network always comes first, so a new release shows at
// once; the copies here are used when it is gone or slower than five seconds.
// This is a template: tools/version-app.mjs writes /sw.js from it on every build,
// with the next three lines filled in. Every region of the map has a version and
// copies of its own, 'shared' is all that they share.
const VERSION='',APP='./app.js';
const MAPS={},PREFIXES=[];
const DATA='./';
const SHELL='indomap-shell-'+VERSION,FILES='indomap-files-'+MAPS.shared;
const tilesOf=region=>'indomap-peta-'+region+'-'+MAPS[region];
const REGIONS=Object.keys(MAPS).filter(name=>name!=='shared').map(tilesOf);
const PATIENCE=5000,MOST_TILES=600;
// After one slow answer the copies come first for a while, not five seconds later each.
let slowUntil=0;
const home=new URL('./',self.location).href,base=new URL(DATA,home).href,app=new URL(APP,home).href;
const regionOf=url=>PREFIXES.find(([prefix])=>url.startsWith(base+prefix))?.[1];

self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(SHELL),page=await fetch(home,{cache:'reload'});
  // Halfway through a release the page may still belong to the previous app.js.
  if(!page.ok||!(await page.clone().text()).includes(APP))throw Error('Halaman belum sesuai dengan versi ini');
  const previous=await caches.match(app,{ignoreVary:true});
  if(previous)await cache.put(app,previous);
  await cache.addAll([...(previous?[]:[APP]),'assets/icons/site.webmanifest','assets/icons/favicon.svg','assets/icons/icon-192.png']);
  await cache.put(home,page);
  await self.skipWaiting();
})()));

// On upgrade, carry intact files across a changed region. A missing
// manifest or failed digest only loses the offline copy, never serves stale data.
async function carry(name){
  const region=name.startsWith('indomap-files-')?'shared':
    Object.keys(MAPS).find(id=>name.slice(0,name.lastIndexOf('-'))==='indomap-peta-'+id);
  if(!region)return;
  const source=await caches.open(name),keys=await source.keys();
  if(!keys.length)return;
  const response=await fetch(home+'assets/versions/'+region+'.json?v='+MAPS[region],{cache:'reload'});
  const {version,folders,entries}=await response.json();
  if(version!==MAPS[region])return;
  const target=await caches.open(region==='shared'?FILES:tilesOf(region));
  for(const request of keys){
    const url=request.url,path=url.split('?')[0].slice(url.startsWith(home)?home.length:base.length);
    // An unchanged region can still have a flat manifest from an older release.
    const start=path.lastIndexOf('/')+1;
    const expected=folders?.[path.slice(0,start)]?.[path.slice(start)]??entries?.[path];
    if(!expected)continue;
    const old=await source.match(request);
    if(!old)continue;
    const hash=await crypto.subtle.digest('SHA-256',await old.clone().arrayBuffer());
    const id=Array.from(new Uint8Array(hash,0,5),v=>v.toString(16).padStart(2,'0')).join('');
    if(expected===id)await target.put(request,old);
  }
}

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())
    if(name.startsWith('indomap-')&&![SHELL,FILES,...REGIONS].includes(name)){
      try{await carry(name);}catch{/* Refill on demand. */}
      await caches.delete(name);
    }
  await self.clients.claim();
})()));

const isHome=url=>[home,home+'index.html'].includes(url.origin+url.pathname);
// Page and app.js are only stored together, by install.
const isShell=url=>isHome(url)||url.pathname===new URL(app).pathname;
const wanted=url=>url.href.startsWith(home)?!url.pathname.startsWith('/api/')&&!url.pathname.endsWith('/sw.js'):url.href.startsWith(base);

// The regions share one limit. The oldest copies of the largest one go first.
async function trim(){
  const kept=[];
  for(const name of await caches.keys()){
    if(!REGIONS.includes(name))continue;
    const cache=await caches.open(name);kept.push({cache,keys:await cache.keys()});}
  for(let spare=kept.reduce((n,{keys})=>n+keys.length,0)-MOST_TILES;spare>0;spare--){
    const {cache,keys}=kept.reduce((a,b)=>b.keys.length>a.keys.length?b:a);
    await cache.delete(keys.shift());
  }
}

async function store(url,response){
  try{
    const region=regionOf(url);
    await(await caches.open(region?tilesOf(region):FILES)).put(url,response);
    if(region)await trim();
  }catch{/* The device is full: the app still works online. */}
}

async function saved(url,navigate){
  const options={ignoreVary:true};
  if(isHome(url))return caches.match(home,options);
  return await caches.match(url.href,options)??(navigate?caches.match(home,options):undefined);
}

self.addEventListener('fetch',event=>{
  const {request}=event,url=new URL(request.url);
  url.hash='';
  if(request.method!=='GET'||request.headers.has('range')||!wanted(url))return;
  event.respondWith((async()=>{
    if(url.href===app||/\/(assets|data|regions)\/.*\.(gz|js|webp)$/.test(url.pathname)){
      const hit=await saved(url,false);
      if(hit)return hit;
    }
    const asked=Date.now();
    const network=fetch(request).then(response=>{
      if(Date.now()-asked<PATIENCE)slowUntil=0;
      if(response.status===200&&!isShell(url))event.waitUntil(store(url.href,response.clone()));
      return response;
    });
    let timer;
    const patience=new Promise(resolve=>{timer=setTimeout(()=>{slowUntil=Math.max(slowUntil,Date.now()+30000);resolve();},asked<slowUntil?150:PATIENCE);});
    try{
      const response=await Promise.race([network,patience]);
      if(response&&response.status<500)return response;
    }catch{/* Offline. */}
    finally{clearTimeout(timer);}
    return await saved(url,request.mode==='navigate')??network;
  })());
});

// The first visit loads its map before this worker runs. The page then lists
// those files, and they are copied from the browser cache.
self.addEventListener('message',event=>{
  if(!Array.isArray(event.data?.keep))return;
  event.waitUntil((async()=>{
    for(const address of event.data.keep){
      const url=new URL(address,home);
      if(!wanted(url)||isShell(url)||await caches.match(url.href,{ignoreVary:true}))continue;
      try{
        const response=await fetch(url.href,{cache:'force-cache'});
        if(response.status===200)await store(url.href,response);
      }catch{return;}
    }
  })());
});
