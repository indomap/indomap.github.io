import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {OrthographicCamera,PerspectiveCamera,Vector3} from 'three';
import {groundView,leafletCamera,positionCamera} from '../src/leaflet-camera.js';
import {KX,KY} from '../src/jakpus.js';
import {initialLanguage} from '../src/language.js';
import {preferredLanguage} from '../leaflet/language.js';
import {rendererControls} from '../leaflet/renderer.js';

test('Leaflet and the diorama agree on saved preferences and browser languages',()=>{
  for(const saved of [null,'id','en','other']){
    for(const browser of ['en','en-US','EN-GB','id-ID','fr','english']){
      assert.equal(preferredLanguage(saved,browser),initialLanguage(saved,browser));
    }
  }
});

const msg={indomap:'leaflet-view',lat:-6.17539,lng:106.82715,world:256*2**17,width:800,height:500,tilt:30};

test('Leaflet viewport validates numeric bounds and halves at the next zoom',()=>{
  const v=groundView(msg);
  assert.equal(groundView({...msg,world:msg.world*2}).width,v.width/2);
  for(const bad of [{tilt:46},{world:0},{width:Infinity},{lat:NaN},{lng:'0'},{height:-1}])
    assert.equal(groundView({...msg,...bad}),null);
});

test('native camera keeps Mercator ground pixels aligned at all headings',()=>{
  const camera=new OrthographicCamera();
  for(const tilt of [0,30,60])for(const bearing of [0,45,90,140,180,270,359]){
    const view=groundView({...msg,tilt,bearing,lat:-10},true);
    view.pixels={x:msg.width,y:msg.height};
    positionCamera(camera,view,125);
    camera.updateMatrixWorld();
    const a=bearing*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    for(const [x,y] of [[0,0],[140,-220],[-70,50]]){
      const p=new Vector3(view.x+x*view.width/msg.width,125,view.z+y*view.height/msg.height).project(camera);
      assert.ok(Math.abs(p.x*msg.width/2-(c*x+s*y))<.0001);
      assert.ok(Math.abs(-p.y*msg.height/2-(-s*x+c*y))<.0001);
    }
  }
  assert.equal(groundView({...msg,bearing:NaN},true),null);
  assert.equal(groundView({...msg,tilt:61},true),null);
});

test('perspective ground projection matches Leaflet offsets at every heading and lens limit',()=>{
  const camera=new PerspectiveCamera();
  for(const tilt of [0,55,85])for(const bearing of [0,45,90,210,359])for(const fov of [25,50,80]){
    const view=groundView({...msg,camera:'perspective',tilt,bearing,fov,lat:-10},true);
    view.pixels={x:msg.width,y:msg.height};
    positionCamera(camera,view,125);
    camera.updateMatrixWorld();
    const c=Math.cos(view.bearing),s=Math.sin(view.bearing),f=msg.height/(2*Math.tan(fov*Math.PI/360));
    for(const [x,y] of [[0,0],[140,-120],[-70,50]]){
      const p=new Vector3(view.x+x*view.width/msg.width,125,view.z+y*view.height/msg.height).project(camera);
      const v=-s*x+c*y,d=1-v*Math.sin(view.angle)/f;
      assert.ok(Math.abs(p.x*msg.width/2-(c*x+s*y)/d)<.0001);
      assert.ok(Math.abs(-p.y*msg.height/2-v*Math.cos(view.angle)/d)<.0001);
    }
  }
  for(const bad of [{tilt:86},{fov:24},{fov:81},{fov:NaN}])
    assert.equal(groundView({...msg,camera:'perspective',...bad},true),null);
});

test('Leaflet camera accepts parent only and keeps ground points aligned across tilts',t=>{
  let receive;
  const parent={postMessage(){}};
  globalThis.parent=parent;
  globalThis.window={addEventListener:(_,fn)=>receive=fn};
  globalThis.document={body:{dataset:{}}};
  t.after(()=>{delete globalThis.parent;delete globalThis.window;delete globalThis.document;});
  const controls={target:new Vector3()},camera=new PerspectiveCamera(9),ortho=new OrthographicCamera();
  const driver=leafletCamera(controls,camera);
  receive({source:{},data:msg});
  assert.equal(driver.height,undefined);
  for(const tilt of [0,30,45]){
    receive({source:parent,data:{...msg,tilt}});
    driver.position();
    driver.project(ortho);
    ortho.updateMatrixWorld();
    const point=controls.target.clone().add(new Vector3(KX*.001,0,-KY*.001)).project(ortho);
    const px=msg.world*.001/360;
    assert.ok(Math.abs(point.x*msg.width/2-px)<.001);
    assert.ok(Math.abs(point.y*msg.height/2-px/Math.cos(msg.lat*Math.PI/180))<.001);
  }
});

test('demo and playground start in native mode and restore native controls on switching back',async t=>{
  const inputs={
    '#renderer':{},'#status':{firstElementChild:{},lastElementChild:{}},
    '#tilt':{type:'range',min:0,nextElementSibling:{}},'#bearing':{type:'range',min:0,max:360,nextElementSibling:{}},
    '#time,#clock':{},'#weather':{},'#quality':{}
  };
  const roads={id:'roads',type:'checkbox'};
  const active=new Set();
  globalThis.document={body:{dataset:{},classList:{add(){}}},querySelector:id=>inputs[id],
    querySelectorAll:()=>[roads]};
  globalThis.location={search:''};
  globalThis.L={
    Indomap:{prototype:{options:{tilt:30,bearing:0,quality:'auto',roads:true,weather:'sun',time:'10:00'}}},
    indomap:options=>({options,on(name,fn){this[name]=fn;return this;},addTo(){active.add(this);return this;},
      remove(){active.delete(this);},setTilt(){},setBearing(){},setRoads(){}})
  };
  t.after(()=>{delete globalThis.document;delete globalThis.location;delete globalThis.L;});
  const controls=rendererControls({});
  const select=renderer=>{
    inputs['#renderer'].value=renderer;
    inputs['#renderer'].onchange();
    assert.equal(active.size,1);
    assert.deepEqual([...active][0].options,controls.options());
  };
  const iframe={renderer:'iframe',tilt:40,weather:'sun',time:'10:00'};
  const initial={...iframe,renderer:'native',bearing:0,quality:'auto',roads:true};
  assert.deepEqual(controls.options(),initial);
  assert.equal(roads.disabled,false);
  for(const [key,value] of [['tilt',60],['bearing',125]]){
    const input=inputs['#'+key];
    input.valueAsNumber=value;
    input.oninput();
  }
  roads.checked=false;
  roads.onchange();
  select('iframe');
  assert.deepEqual(controls.options(),{...iframe,tilt:45});
  assert.ok(inputs['#bearing'].disabled);
  inputs['#weather'].value='rain';
  inputs['#weather'].onchange();
  assert.equal([...active][0].options.weather,'rain');
  select('native');
  assert.deepEqual(controls.options(),{...initial,tilt:60,bearing:125,roads:false,weather:'rain'});
  controls.reset();
  assert.deepEqual(controls.options(),initial);
  active.clear();
  location.search='?renderer=iframe';
  const linked=rendererControls({});
  assert.deepEqual(linked.options(),iframe);
  assert.ok(roads.disabled);
  linked.reset();
  assert.deepEqual(linked.options(),initial);
  const old=[...active][0];
  old.error();
  await Promise.resolve();
  assert.deepEqual(linked.options(),iframe);
  assert.equal(active.size,1);
  linked.reset();
  old.error();
  await Promise.resolve();
  assert.deepEqual(linked.options(),initial);
  linked.reset('native',new URLSearchParams('roads=false&tilt=51&bearing=9999'));
  assert.deepEqual(linked.options(),{...initial,roads:false,tilt:51});
});

test('the playground index has usable locations across Indonesia',async()=>{
  const {default:places}=await import('../assets/modules/leaflet-places.js');
  for(const [name,lat,lng,zoom] of places){
    assert.ok(name&&lat>=-11.2&&lat<=6.3&&lng>=94.5&&lng<=141.1,name);
    assert.ok(Number.isInteger(zoom)&&zoom>=6&&zoom<=20,name);
  }
  for(const q of ['Monas','Banda Aceh','Borobudur','Jayapura'])
    assert.ok(places.some(([name])=>name.includes(q)),q);
});

test('Pages and local server include the Leaflet landing page, demo, playground and plugin',()=>{
  for(const path of ['.github/workflows/check.yml','.github/workflows/pages.yml','tools/serve.mjs','tools/regions.mjs']){
    const text=readFileSync(path,'utf8');
    for(const file of ['leaflet/index.html','leaflet/demo.html','leaflet/playground.html','leaflet/playground.js','leaflet/playground.css','leaflet/renderer.js','leaflet/language.js','leaflet/controls.js','leaflet/controls.css','leaflet-indomap.js']){
      assert.ok(text.includes(file),`${path} missing ${file}`);
    }
    assert.ok(!text.includes('leaflet.html'),`${path} still lists the removed leaflet.html`);
  }
});

test('Leaflet preview and new tab use the same demo under a Pages subdirectory',()=>{
  const html=readFileSync('leaflet/index.html','utf8');
  const base=new URL('https://example.org/project/leaflet/index.html');
  const demo=new URL('./demo.html',base);
  for(const pattern of [/<iframe src="([^"]+)"/,/<a [^>]*href="([^"]+)" target="_blank" rel="noopener"/]){
    assert.equal(new URL(html.match(pattern)[1],base).href,demo.href);
  }
  const scripts=readFileSync('leaflet/demo.html','utf8');
  for(const asset of ['assets/leaflet/leaflet.css','assets/leaflet/leaflet.js','leaflet-indomap.js']){
    assert.ok(scripts.includes('"../'+asset+'"'));
    assert.ok(html.includes('<b>../'+asset+'</b>'));
    assert.equal(new URL('../'+asset,demo).pathname,'/project/'+asset);
  }
});

test('Leaflet layer sends the latest view to its own renderer and detaches cleanly',async()=>{
  const {runInNewContext}=await import('node:vm');
  const origin='https://map.example',sent=[],events=[];
  let listener,frame;
  const pane={appendChild(el){frame=el;}};
  const L={
    Layer:{extend:methods=>class {
      constructor(options){Object.assign(this,methods);this.initialize(options);}
      getPane(){return pane;}
      fire(name){events.push(name);}
    }},
    setOptions:(obj,options)=>obj.options={...obj.options,...options},
    CRS:{EPSG3857:{scale:z=>256*2**z}},DomUtil:{setPosition(){}}
  };
  const window={L,addEventListener:(_,fn)=>listener=fn,removeEventListener:(_,fn)=>{
    assert.equal(fn,listener);listener=null;
  }};
  const document={currentScript:{src:origin+'/sub/leaflet-indomap.js'},
    baseURI:'https://client.example/',createElement:tag=>({tag,style:{},setAttribute(){},remove(){frame=null;},
      contentWindow:{postMessage:(data,target)=>sent.push({data,target})}})};
  runInNewContext(readFileSync('leaflet-indomap.js','utf8'),{window,document,URL,URLSearchParams,setTimeout,clearTimeout});
  assert.throws(()=>L.indomap({tilt:91}),/Tilt/);
  assert.throws(()=>L.indomap({camera:'invalid'}),/camera/);
  assert.throws(()=>L.indomap({camera:'perspective',renderer:'iframe'}),/native/);
  const lens=L.indomap({camera:'perspective',tilt:85,fov:80});
  assert.throws(()=>lens.setFov(81),/FOV/);
  assert.equal(lens.setCamera('isometric').options.tilt,60);
  assert.equal(lens.setCamera('2d').setTilt(45).options.tilt,0);
  assert.equal(lens.setCamera('perspective').setFov(25).options.fov,25);
  const native=L.indomap();
  assert.equal(native.options.camera,'isometric');
  assert.equal(native.options.renderer,'native');
  assert.equal(native.options.quality,'auto');
  assert.throws(()=>native.setQuality('unknown'),/quality/);
  for(const level of ['auto','low','medium','high','ultra'])assert.equal(native.setQuality(level),native);
  for(const key of ['Buildings','Roads','Landmarks','Trees','Traffic','Pedestrians','Trains','Buses','StreetFurniture','Lighting','Terrain','Shadows']){
    const method='set'+key;
    assert.equal(native[method](false),native);
    assert.equal(native.options[key[0].toLowerCase()+key.slice(1)],false);
    assert.throws(()=>native[method](1),/boolean/);
  }
  assert.throws(()=>native.setTime('25:00'),/time/);
  assert.throws(()=>native.setTime(1000),/time/);
  assert.throws(()=>native.setWeather('unknown'),/weather/);
  assert.equal(native.setTime('21:00').setWeather('storm'),native);
  const layer=L.indomap({renderer:'iframe'}),map={options:{crs:L.CRS.EPSG3857},getSize:()=>({x:800,y:500}),
    getCenter:()=>({lat:msg.lat,lng:msg.lng}),getZoom:()=>17,containerPointToLayerPoint:()=>[0,0]};
  native._map=map;
  let starts=0,disposed=0;
  const views=[],changes=[];
  native._loadRenderer=async()=>({createRenderer(canvas,url,options,notify){
    starts++;
    assert.equal(canvas.tag,'canvas');
    assert.equal(url.href,origin+'/sub/');
    assert.equal(options.time,'21:00');
    return {update:v=>views.push(v),configure:o=>changes.push(o.traffic),dispose:()=>disposed++};
  }});
  native.onAdd(map);
  native.onRemove();
  await Promise.resolve();
  assert.equal(starts,0,'removing during import prevents a stale renderer');
  native.onAdd(map);
  await Promise.resolve();
  assert.equal(starts,1);
  assert.deepEqual({...views[0]},{...msg,bearing:0});
  assert.equal(L.indomap({bearing:-90}).options.bearing,270);
  assert.equal(L.indomap({bearing:720}).options.bearing,0);
  assert.throws(()=>native.setBearing(Infinity),/Bearing/);
  assert.throws(()=>layer.setBearing(90),/native/);
  assert.throws(()=>layer.setTilt(60),/Tilt/);
  native.setTilt(60).setTraffic(true);
  assert.equal(views.at(-1).tilt,60);
  assert.deepEqual(changes,[true]);
  const project=({lng,lat})=>({x:lng,y:-lat}),unproject=({x,y})=>({lng:x,lat:-y});
  L.point=(x,y)=>typeof x==='object'?x:{x,y};
  Object.assign(map,{_containerId:1,project,unproject,setView(){native._sync();}});
  for(const bearing of [90,180,311.5,0,45]){
    assert.equal(native.setBearing(bearing),native);
    assert.equal(views.at(-1).bearing,bearing);
    const p=map.project({lng:100,lat:-6});
    if(bearing===90)assert.ok(Math.abs(p.x-6)<1e-8&&Math.abs(p.y+100)<1e-8);
    const point=map.unproject(p);
    assert.ok(Math.abs(point.lng-100)<1e-8&&Math.abs(point.lat+6)<1e-8);
    if(!bearing)assert.equal(map.project,project);
  }
  native.onRemove();
  assert.equal(map.project,project);
  assert.equal(map.unproject,unproject);
  assert.equal(disposed,1);
  assert.equal(frame,null);
  layer._map=map;
  layer.onAdd(map);
  try{
    assert.equal(new URL(frame.src).pathname,'/sub/');
    const hello={source:frame.contentWindow,origin,data:{indomap:'leaflet-camera'}};
    listener({...hello,origin:'https://other.example'});
    listener({...hello,source:{}});
    assert.equal(sent.length,0);
    listener(hello);
    listener({...hello,data:{indomap:'ready'}});
    assert.deepEqual(events,['progress','progress','load']);
    assert.deepEqual({...sent[0].data},msg);
    assert.equal(sent[0].target,origin);
    layer.setTilt(45);
    assert.equal(sent.at(-1).data.tilt,45);
  }finally{layer.onRemove();}
  assert.equal(listener,null);
  assert.equal(frame,null);
});

test('native ground separates buildings, trees, roads and moving instances',async t=>{
  const {landscape,release}=await import('../src/leaflet-scene.js');
  let strokes=0;
  const ctx={scale(){},translate(){},fill(){},fillRect(){},stroke(){strokes++;}};
  globalThis.document={createElement:()=>({getContext:()=>ctx})};
  globalThis.Path2D=class {moveTo(){}lineTo(){}};
  t.after(()=>{delete globalThis.document;delete globalThis.Path2D;});
  const view={x:0,z:0,width:300,height:200,pixels:{x:300,y:200}};
  const data={height:()=>7,land:[],tiles:[{x:0,y:0,blocks:[0,0,20,40,0,100],
    green:[[0,0,20,0,10,20]],water:[],roads:[[1,[0,0,100,0]]]}]};
  const enabled={time:'10:00',weather:'sun',roads:true,trees:true,traffic:true,pedestrians:true,buildings:true};
  const {BoxGeometry,MeshLambertMaterial}=await import('three');
  const library={variants:Array(4).fill(Array(4).fill(new BoxGeometry())),material:new MeshLambertMaterial()};
  const first=landscape(view,data,enabled,undefined,undefined,undefined,library),{group,animate}=first;
  assert.equal(strokes,2);
  for(const name of ['buildings','trees','traffic','lamps'])assert.ok(group.getObjectByName(name),name);
  const building=group.getObjectByName('buildings');
  assert.equal(building.instanceMatrix.array[13],7);
  assert.equal(building.instanceMatrix.array[5],10);
  building.geometry.computeBoundingBox();
  assert.ok(building.geometry.boundingBox.max.y>1,'the shared hipped roof rises above the walls');
  assert.ok(group.getObjectByName('traffic').geometry.attributes.aPaint);
  const next=landscape({...view,x:35},data,enabled,undefined,undefined,first);
  assert.equal(next.group.getObjectByName('buildings'),building);
  const car=group.getObjectByName('traffic');
  for(const tick of animate)tick(0);
  const people=group.getObjectByName('Pejalan kaki');
  assert.ok(people.geometry.attributes.aAnim0);
  const start=car.instanceMatrix.array[12];
  for(const tick of animate)tick(1);
  assert.ok(car.instanceMatrix.array[12]>start);
  let disposed=false;
  car.addEventListener('dispose',()=>disposed=true);
  release(group);
  assert.ok(disposed);
  release(next.group);
  const empty=landscape(view,data,{});
  assert.equal(empty.group.children.length,1);
  assert.equal(empty.animate.length,0);
  assert.equal(strokes,4);
  release(empty.group);
});

test('perspective movement reuses nearby ground only, with a bounded drawing buffer',async()=>{
  const {canReuseGround,interactionRatio}=await import('../src/leaflet-performance.js');
  const view={x:100,z:200,width:800,height:600,fov:50};
  assert.equal(canReuseGround(view,{...view,x:350,bearing:2}),true);
  for(const other of [{x:600},{width:400},{height:300},{fov:undefined}]){
    assert.equal(canReuseGround(view,{...view,...other}),false);
  }
  assert.equal(canReuseGround(undefined,view),false);
  assert.equal(interactionRatio(390,740,3),1);
  assert.ok(interactionRatio(1200,800,2)<.75);
  assert.equal(interactionRatio(3840,2160,2),.5);
});

test('auto quality, explicit overrides and the inactive cache budget',async()=>{
  const {profile,binaryCache}=await import('../src/leaflet-performance.js');
  assert.equal(profile('auto',1200,{deviceMemory:2}).name,'low');
  assert.equal(profile('auto',390,{}).name,'medium');
  assert.equal(profile('auto',1200,{}).name,'high');
  assert.equal(profile('ultra',390,{deviceMemory:2}).dpr,2);
  const cache=binaryCache(),payload=new ArrayBuffer(8);
  cache.resize(16);
  cache.put('a',payload);cache.put('b',new ArrayBuffer(8));
  cache.put('a',cache.take('a'));cache.put('c',new ArrayBuffer(4));
  assert.equal(cache.take('b'),undefined);
  assert.equal(cache.take('a'),payload);
  cache.put('too big',new ArrayBuffer(17));
  assert.equal(cache.size,4);
  cache.resize(0);
  assert.equal(cache.size,0);
});

test('worker and local decoder agree on a packed tile and on relief',async t=>{
  const {decoder}=await import('../src/leaflet-performance.js');
  const {runInNewContext}=await import('node:vm');
  const meta=Buffer.from(JSON.stringify({count:1,x:0,y:0,packedRoads:6}));
  const start=4+meta.length+6;
  const bytes=Buffer.alloc(start+start%2+12);
  bytes.writeUInt32LE(meta.length);meta.copy(bytes,4);
  bytes.set([1,4,2,4,6,8],4+meta.length);
  const read=async()=>{
    const job=decoder();
    try{
      const tile=await job.read(bytes.buffer,'tile',1);
      assert.equal(tile.blocks.length,6);
      assert.equal(JSON.stringify(tile.roads),'[[1,[1,2,4,6]]]');
      const grid=await job.read(new ArrayBuffer(32768),'square');
      assert.equal(grid.length,16384);
    }finally{job.dispose();}
  };
  await read();
  let stopped=false;
  globalThis.Worker=class {
    constructor(url){this.source=fetch(url).then(r=>r.text());}
    async postMessage(data){
      const env={TextDecoder,postMessage:value=>this.onmessage({data:value})};
      runInNewContext(await this.source,env);
      env.onmessage({data});
    }
    terminate(){stopped=true;}
  };
  t.after(()=>{delete globalThis.Worker;});
  await read();
  assert.ok(stopped);
});

test('native draws the mapped tracks, viaduct, station and piers at Gambir',async()=>{
  const {gunzipSync}=await import('node:zlib');
  const {Group}=await import('three');
  const {decodeJakpus}=await import('../src/jakpus.js');
  const {railNetwork,railway}=await import('../src/leaflet-rail.js');
  const {release}=await import('../src/leaflet-scene.js');
  const read=file=>gunzipSync(readFileSync(new URL('../'+file,import.meta.url)));
  const core=decodeJakpus(read('regions/special-capital-region-of-jakarta/jakarta-pusat/map/core.bin.gz'));
  const rail=railNetwork(JSON.parse(read('data/transit.bin.gz')));
  const group=new Group();
  railway(group,{rail,core,height:()=>5},{x:-496,z:-501,height:280},{name:'high'},320,350);
  for(const name of ['rails','rail-viaduct']){
    const mesh=group.getObjectByName(name);
    mesh.geometry.computeBoundingBox();
    assert.ok(mesh.geometry.boundingBox.max.y>16,name);
  }
  const station=group.children.find(o=>o.name==='rail-transit'&&o.isInstancedMesh);
  assert.ok(station.count>40);
  station.computeBoundingBox();
  assert.ok(station.boundingBox.max.y>22);
  release(group);
});

test('native swaps the six PGN blocks for the diorama campus without mutating cached tiles',async t=>{
  const {mapData}=await import('../src/leaflet-data.js');
  const {release}=await import('../src/leaflet-scene.js');
  const {pgnOrigin:[x,z]}=await import('../src/models/pgn.js');
  const {profile}=await import('../src/leaflet-performance.js');
  const base='https://map.example/';
  t.mock.method(globalThis,'fetch',async url=>{
    const path=new URL(url).pathname;
    return new Response(readFileSync(new URL('..'+path,import.meta.url)));
  });
  globalThis.Path2D=class {moveTo(){}lineTo(){}closePath(){}};
  t.after(()=>{delete globalThis.Path2D;});
  const errors=[];
  let wake;
  const source=mapData(base,()=>wake?.(),(_,error)=>{errors.push(error);wake?.();});
  t.after(()=>source.dispose());
  await source.ready;
  const view={x,z,width:260,height:180},quality=profile('high',850,{});
  const select=landmarks=>source.select(view,{buildings:true,landmarks},quality);
  // A smaller neighbouring tile can finish before the tile containing PGN.
  const campusTile=state=>state.tiles.find(({bounds:[w,s,e,n]})=>w<=x&&x<e&&s<=-z&&-z<n);
  const count=state=>campusTile(state).blocks.length/6;
  let state=select(false);
  while(!campusTile(state)&&!errors.length){
    await new Promise(resolve=>{wake=resolve;});
    state=select(false);
  }
  assert.deepEqual(errors,[]);
  const before=count(state);
  state=select(true);
  assert.equal(count(state),before-6);
  const campus=state.models.find(m=>m.key==='pgn:1').build();
  assert.equal(campus.name,'PGN Pusat');
  assert.deepEqual(campus.position.toArray(),[x,0,z]);
  release(campus);
  assert.equal(count(select(false)),before);
  assert.equal(count(select(true)),before-6);
});

test('scheduled trains and TransJakarta move independently on the Gambir network',async t=>{
  const {gunzipSync}=await import('node:zlib');
  const {railNetwork}=await import('../src/leaflet-rail.js');
  const {services}=await import('../src/leaflet-motion.js');
  const {release}=await import('../src/leaflet-scene.js');
  const raw=JSON.parse(gunzipSync(readFileSync(new URL('../data/transit.bin.gz',import.meta.url))));
  const {network,stations}=railNetwork(raw);
  assert.ok(stations.length>0);
  for(const mode of ['krl','mrt','lrt','whoosh','kai','tj'])assert.ok(network.routes.some(r=>r.mode===mode));
  t.mock.method(Date,'now',()=>Date.UTC(2026,11,30,3));
  const motion=services(network);
  t.after(()=>release(motion.group));
  const view={x:-496,z:-501,width:1200,height:800};
  const draw=(trains,buses,time,seconds,ground=0)=>{
    motion.update(view,{trains,buses,time},()=>ground);
    motion.tick(seconds);
    return motion.group.children.filter(mesh=>mesh.count);
  };
  const buses=draw(false,true,'10:00',0);
  assert.ok(buses.length&&buses.every(m=>m.name!=='kereta'));
  let trains;
  for(let t=0;t<900;t+=15){
    trains=draw(true,false,'10:00',t);
    if(trains.length)break;
  }
  assert.ok(trains.length&&trains.every(m=>m.name==='kereta'));
  const y=trains[0].instanceMatrix.array[13];
  assert.ok(y>10);
  const before=buses[0].instanceMatrix.array.slice(12,15);
  const bus=draw(false,true,'10:00',0,5)[0];
  assert.ok(Math.abs(bus.instanceMatrix.array[13]-before[1]-5)<.01);
  draw(false,true,'10:00',5,5);
  assert.notEqual(bus.instanceMatrix.array[12],before[0]);
  assert.deepEqual(draw(false,false,'20:00',10),[]);
});
