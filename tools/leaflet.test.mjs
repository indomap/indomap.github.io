import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {OrthographicCamera,PerspectiveCamera,Vector3} from 'three';
import {groundView,leafletCamera} from '../src/leaflet-camera.js';
import {KX,KY} from '../src/jakpus.js';
import {initialLanguage} from '../src/language.js';
import {preferredLanguage} from '../leaflet/language.js';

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

test('Pages and local server include Leaflet landing page, demo and plugin',()=>{
  for(const path of ['.github/workflows/check.yml','.github/workflows/pages.yml','tools/serve.mjs','tools/regions.mjs']){
    const text=readFileSync(path,'utf8');
    for(const file of ['leaflet.html','leaflet/index.html','leaflet/demo.html','leaflet/language.js','leaflet-indomap.js'])assert.ok(text.includes(file),path);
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
  const native=L.indomap();
  assert.equal(native.options.renderer,'native');
  assert.equal(native.options.quality,'auto');
  assert.throws(()=>native.setQuality('unknown'),/quality/);
  for(const level of ['auto','low','medium','high','ultra'])assert.equal(native.setQuality(level),native);
  for(const key of ['Buildings','Roads','Landmarks','Trees','Traffic','Pedestrians','Terrain','Shadows']){
    const method='set'+key;
    assert.equal(native[method](false),native);
    assert.equal(native.options[key.toLowerCase()],false);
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
  assert.deepEqual({...views[0]},msg);
  native.setTilt(45).setTraffic(true);
  assert.equal(views.at(-1).tilt,45);
  assert.deepEqual(changes,[true]);
  native.onRemove();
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
    assert.deepEqual(events,['load']);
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
  const enabled={roads:true,trees:true,traffic:true,pedestrians:true,buildings:true};
  const first=landscape(view,data,enabled),{group,animate}=first;
  assert.equal(strokes,2);
  for(const name of ['buildings','roofs','trees','traffic','pedestrians','legs','lamps'])assert.ok(group.getObjectByName(name),name);
  const building=group.getObjectByName('buildings');
  assert.ok(Math.abs(building.instanceMatrix.array[13]+building.instanceMatrix.array[5]/2+
    group.getObjectByName('roofs').instanceMatrix.array[5]-17)<1e-5);
  const next=landscape({...view,x:35},data,enabled,undefined,undefined,first);
  assert.equal(next.group.getObjectByName('buildings'),building);
  const car=group.getObjectByName('traffic');
  for(const tick of animate)tick(0);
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
