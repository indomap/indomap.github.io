/*! Model dan material © 2026 0xNihilist (MIT). Lihat THIRD_PARTY_NOTICES.txt. */
// Diorama Jabodetabek — versi ringan
// Data: © OpenStreetMap contributors, Overture Maps Foundation (lihat tools/)
import {addCentralTracks} from './central-tracks.js';
import {loadGround,gridTexture,gridFrame,uploadOnce} from './diorama-ground.js';
import {parkMaterial} from './diorama-ground.js';
import {treeLibrary,treePositions} from './diorama-trees.js';
import {nightAt,skyColors,sunlight} from './diorama-light.js';
import {buildingGeometry,inPoly,flatGeometry} from './building-geometry.js';
import { addBeaches, seaLevel } from './coast.js';
import { refinedShore } from '../regions/coastal-outlines.js';
import { tanahLotCove } from '../regions/bali/regency-tabanan/coast.js';
import { view as size } from './view-size.js';
import { decodeJakpus, ll, LON0, LAT0, KX, KY, roadWidths as RW, riverWidths as WW, monasView } from './jakpus.js';
import { ribbonGeometry, stitchLines, markJunctions, splitLines, streetLampPositions } from './ribbons.js';
import { regions, regionView, mountainView, mountains } from './regions.js';
import { drawNearby, home, originMoved, place, settle } from './origin.js';
import { Viewport, mapBounds } from './viewport.js';
import { PLAIN as PLAIN_TREE, treeDetail, treeGroup } from './trees.js';
import { addMedians, addYards, medianSteps, paved, walkLines, walkMaterial, yardAround } from './pavements.js';
import { createSkylight } from './skylight.js';
import { airport } from './airport.js';
import { createHelicopter } from './models/helicopter.js';
import { phoneProfile, renderRatio, frameShare, ridingShare, adaptiveQuality, createEase } from './performance.js';
import { createTraffic } from './traffic.js';
import { addFlyovers, cutGround, cutRoad, deckIndex, loadFlyovers } from './flyovers.js';
import { createTransit, loadTransit, prepareNetwork } from './transit.js';
import { shared as modelShared } from './models/regions-shared.js';
import transportUrl from './models/transport/url.json' with {type:'json'};
import { setupTransitPanel } from './transit-panel.js';
import { setupFerry } from './ferry.js';
import { icons } from './models/regional-icons.js';
import { venueViews } from './models/venues.js';
import { siteCatalog, mountSites, uncovered, clearCore, coreSite } from './models/sites.js';
import { streets } from './models/utilities.js';
import { loadInfrastructure, infrastructure, lotIndex, diningLots, diningPlaces, fuelPlaces } from './infrastructure.js';
import { loadOverview, loadRegion, streamOverviews } from './metro.js';
import { restLots, streamInfra } from './infra-regions.js';
import { createHills, createMountains, slopeOf } from './hills.js';
import { createNature } from './nature.js';
import { addDistricts } from './dki.js';
import { createLabels, loadPlaces, singles } from './places.js';
import { createPedestrians } from './pedestrians.js';
import { setupEvents } from './events.js';
import { boardingTarget } from './boarding.js';
import { calendarDays } from './timetable.js';
import { navigation, setupPanel, reportWeather, updateDay } from './hud.js';
import { createLocalWeather, drying, sceneWeather } from './weather.js';
import { cloudLayer } from './clouds.js';
import {worldActivity} from './city-life.js';
import {cameraZone,shiftMinutes,zoneName} from './dynamic-world.js';
import { midnightOf, moonAt, skyHour, sunAt, sunTimes } from './sky.js';
import nationalDays from './holidays.json' with { type: 'json' };
import { createLightning } from './lightning.js';
import { airBoards, airQuality } from './air-quality.js';
import { masonryTextures } from './materials/architecture.js';
import { aside, joined } from './aside.js';
import { surfaceBytes } from './surface-map.js';
import { holdFleets, releaseFleets } from './models/fleet.js';
import { clearings, cityDetails, fallbackMaterial, fallbackDepth } from './details.js';
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { logoLoading } from './logo-loading.js';
import { createFinish } from './miniature.js';
import { explorer } from './explore.js';
import { createInteraction } from './interact.js';
import { setupRecording } from './recording.js';
import { createTour } from './tour.js';
import { browserName, createSpeedTest, deviceName } from './smoothness.js';
import { createGames, store } from './games.js';
import { lazyArcade } from './lazy-arcade.js';
import { fuelLots } from './models/fuel.js';
import { createProps } from './props.js';
import { onGrid } from './outage.js';
import { hunt, inArea, ordered, peaks, registered, resolveLandmarks } from './landmark-list.js';
import { createAbout } from './about.js';
import { createInstall } from './pwa.js';
import { createGlide, glideButton } from './glide.js';
import { setupRotation } from './rotation.js';
import { createPhoto } from './photo.js';
import { encodeView, decodeView, shareLink, toast } from './share.js';
import { decodeChallenge } from './challenge.js';
import { createGuide } from './guide.js';
import { setupLanguage } from './language.js';
import { leafletCamera } from './leaflet-camera.js';
import { decodeOptions, kept, news } from './embed.js';
import { runoff } from './runoff.js';
import { CELL, WIDE, buried, clearance, drape, drawRelief, isFine, patched, landGeometry, lookFrom, projectOn, relief, squaresOf, streamRelief } from './relief.js';
import { streamCover } from './cover.js';
import { G, limestoneShader, buildingMaterial, waterMaterial, roadMaterial, skyDome, landOf, texGroundMaterial, SURF } from './shaders.js';
import { dataUrl } from './data-base.js';

// ------------------------------------------------------------------ konstanta peta
const SLAB = 260;           // tebal alas diorama (m)
const $ = id => document.getElementById(id);
const raf = () => new Promise(r => requestAnimationFrame(r));

let seed = 7;
const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hex = h => new THREE.Color(h);

// ------------------------------------------------------------------ dekode data
async function loadData(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Gagal memuat ' + url);
  const buf = new Uint8Array(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  return decodeJakpus(buf);
}

// ------------------------------------------------------------------ triangulasi
// pita (jalan/sungai/rel) dari polyline
const U = G;

// ------------------------------------------------------------------ tekstur kecil
function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

// ------------------------------------------------------------------ renderer, kamera
const canvas = $('c');
const phone = phoneProfile(matchMedia('(pointer: coarse)').matches, size.w, size.h);
const renderer = new THREE.WebGLRenderer({ canvas, antialias:false, depth:phone, stencil:phone, powerPreference: 'high-performance' });
// Finished tiles and textures only live on the graphics card. Load the same
// view again if the browser takes that memory away.
canvas.addEventListener('webglcontextrestored',()=>{
  const now=Date.now();
  try{
    if(now-sessionStorage.getItem('dipulihkan')<60000)return;
    sessionStorage.setItem('dipulihkan',now);
  }catch{return;}
  history.replaceState(null,'',encodeView({...measure({pos:camera.position,tgt:controls.target}),minutes,weather:state.weather})+kept(location.hash));
  location.reload();
});
// The same filmic curve on every screen. AgX washes out the greens and the shade.
renderer.toneMapping = THREE.ACESFilmicToneMapping;
let eco = phone;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbfd9ee, 8000, 30000);
// Telefoto untuk mempertahankan skala maket saat kamera diputar.
const fov = monasView.fov;
let reach = Math.tan(THREE.MathUtils.degToRad(17.5)) / Math.tan(THREE.MathUtils.degToRad(fov / 2));
const camera = new THREE.PerspectiveCamera(fov, size.w / size.h, 5, 160000);
function syncZoom() {
  manualCamera();
  const prev = reach;
  reach = Math.tan(THREE.MathUtils.degToRad(17.5)) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.sub(controls.target).multiplyScalar(reach / prev).add(controls.target);
  controls.minDistance = 22 * reach;
  controls.maxDistance = FARTHEST * reach;
}
// Far enough to see Java and Madura from end to end, 1160 km high.
const FARTHEST = 5800000;
const viewDistance = () => camera.position.distanceTo(controls.target) / reach;
const controls = new MapControls(camera, canvas);
// The pointer moves in real pixels, while the canvas is measured at 100% zoom.
const syncPointer = () => controls.rotateSpeed = controls.panSpeed = size.zoom;
syncPointer();
controls.enableDamping = true;
controls.dampingFactor = .08;
controls.maxPolarAngle = 1.38;
controls.minDistance = 22 * reach;
controls.maxDistance = FARTHEST * reach;
controls.zoomToCursor = true;
function vista(x, z, height, bearing, elevation, y = 0, fitWidth = true) {
  const tgt = new THREE.Vector3(x, y, z);
  const distance = height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * (fitWidth ? Math.max(1, monasView.aspect / camera.aspect) : 1);
  const pos = new THREE.Vector3().setFromSphericalCoords(distance, THREE.MathUtils.degToRad(90 - elevation), THREE.MathUtils.degToRad(bearing)).add(tgt);
  return { pos, tgt };
}
function homeView() {
  const {center:[x,north],height,bearing,elevation} = monasView;
  return vista(x,-north,height,bearing,elevation);
}
const thamrin = () => vista(-1370, 1480, 765, 45, 32, 72);
const overview = () => vista(-630, 4900, 34800, 0, 64);
const regionalAreas = Object.assign({},...regions.map(r => r.places));
const areas = {
  gbk:[106.8026,-6.2185,865], scbd:[106.8092,-6.22585,950],
  dukuh:[106.8228,-6.201,850], grogol:[106.79,-6.167,1120],
  banteng:[106.8352,-6.1701,600], senayan:[106.7991,-6.226,920],
  pusat: [106.83008,-6.17212,880], barat:[106.7902,-6.1772,2400],
  timur:[106.8992,-6.2238,2100],
  selatan:[106.8012,-6.2445,990], seribu:[106.614,-5.746,1350],
  tidung:[106.502,-5.799,2100], pari:[106.619,-5.858,1800],
  sebira:[106.46094,-5.20471,1250]
};
// Setiap pintasan menghadap area pejalan kaki, bukan pusat tapak gedung.
const pedestrianViews = {
  gbkRun: [-3474,4213,109,46,30,3],
  monas: [-884,-606,130,33,33,7],
  gondangdia: [-311,569,111,-18,52,2],
  plaza: [-1413,1448,111,31,36,5],
  borobudur: [48,-1054,113,-143,38,7]
};
// Settings of the page around the map, see embed.js. Nothing of the interface shows yet.
const asked = decodeOptions(location.hash);
const hideParts = parts => { document.body.dataset.hide = parts.join(' '); };
if (asked.hide) hideParts(asked.hide);
const shared = decodeView(location.hash), invited = decodeChallenge(location.hash);
if (invited) toast(invited.score ? 'Ada tantangan dari temanmu. Menyiapkan kota…' : 'Menyiapkan permainan…', 120000);
const sharedView = v => vista(v.x,v.z,v.height,v.bearing,v.elevation,v.y,false);
const leaflet = window !== parent && new URLSearchParams(location.hash.slice(1)).has('leaflet')
  ? leafletCamera(controls,camera) : null;
const HOME = shared ? sharedView(shared) : homeView();
camera.position.copy(HOME.pos); controls.target.copy(HOME.tgt);
const clouds=cloudLayer(G);
const sky = skyDome(clouds.uniforms);
scene.add(sky,clouds.layer);
const lightning = createLightning(scene,{calm:matchMedia('(prefers-reduced-motion: reduce)').matches});
const showAir = airBoards(scene);
const ortho = new THREE.OrthographicCamera();
// `realistic` is the button of that name: a wide lens, no blur.
let realistic = false;
let finish = null, tiltOn = !leaflet, photo = null, interact = null, props = null, games = null;
// A video is drawn at its own size, whatever the screen and power saving say.
let fineScale = 0, resolution = 1;
const automatic=adaptiveQuality(),adaptiveMap=adaptiveQuality(.73);
const easeDesktop = createEase(), easeSaving = createEase(45);
const sizeAll = () => {
  const full = renderRatio(phone,eco,devicePixelRatio/size.zoom,size.w,size.h);
  renderer.setPixelRatio(fineScale || Math.max(Math.min(phone&&eco ? .75 : 1,full),full*resolution));
  renderer.setSize(size.w, size.h, false);
  // Release the offscreen target when neither the lens effect nor bloom needs it.
  const wanted = !phone || tiltOn || !eco || photo?.active;
  if (finish && (!wanted || finish.eco !== eco)) { finish.dispose(); finish = null; }
  if (!wanted) return;
  if (finish) finish.resize();
  else { finish = createFinish(renderer, eco); finish.eco = eco; }
};
sizeAll();
addEventListener('resize', () => {
  syncPointer();
  sizeAll();
  camera.aspect = size.w / size.h; camera.updateProjectionMatrix();
});

// cahaya
const hemi = new THREE.HemisphereLight(0xcfe2f5, 0x6b604c, 1.3);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1024 : 4096);
sun.shadow.radius = 1.1;
sun.shadow.bias = -0.000055;
sun.shadow.normalBias = .55;
scene.add(hemi, sun, sun.target);
const skylight = createSkylight(renderer,scene);
// Reflections, sharp shadows and the finish of the realistic view need a computer.
const rich = () => !phone && !eco;
// Three.js adds a colour picture to the depths of the shadows that nobody reads.
// One byte per pixel instead of four saves 50 MB.
function shadowMap() {
  const {shadow}=sun,size=shadow.mapSize.x;
  const map=shadow.map=new THREE.WebGLRenderTarget(size,size,{format:THREE.RedFormat});
  const depth=map.depthTexture=new THREE.DepthTexture(size,size,THREE.UnsignedIntType);
  depth.format=THREE.DepthFormat;
  depth.compareFunction=THREE.LessEqualCompare;
  depth.minFilter=depth.magFilter=THREE.LinearFilter;
}
shadowMap();
function syncShadowSize() {
  const wanted=phone ? 1024 : eco ? 2048 : 4096;
  if(sun.shadow.mapSize.x===wanted)return;
  sun.shadow.mapSize.setScalar(wanted);
  sun.shadow.map?.dispose();
  shadowMap();
  lastShadow=null;
}

// ------------------------------------------------------------------ dunia
const world = new THREE.Group(), tall = new THREE.Group();   // `tall` diskalakan tingginya
scene.add(world); world.add(tall);
const mats = {};
const viewport = new Viewport();
let corridorsPending=false;
function loadCorridors(){
  corridorsPending=true;
  import('./corridors.js').then(({mountCorridors})=>{
    mountCorridors(world,viewport,slopes);
    viewport.scale=null;
  }).catch(error=>{
    console.warn(error);
    setTimeout(()=>{corridorsPending=false;},15000);
  });
}
viewport.phone=phone;
function surfaceMesh(geo,mat,cast=false){
  const mesh=place(new THREE.Mesh(geo,mat),geo.userData.home);
  mesh.receiveShadow=true;
  mesh.castShadow=cast;
  return mesh;
}
const surfaces={
  flat(rows,y,mat,scope=viewport){
    scope.batch(world,rows,r=>mapBounds(r[0],y),
      chunk=>surfaceMesh(drape(flatGeometry(chunk,y)),mat),{},1100);
  },
  lines(rows,y,mat,cast=false,scope=viewport,options={}){
    const kind=options.kind??(mat===mats.major?'major':mat===mats.minor?'minor':mat===mats.river?'river':'rail');
    rows=stitchLines(rows);
    if(kind==='major') markJunctions(rows);
    const parts=splitLines(rows);
    if(kind==='major') streetLights(parts,scope);
    scope.batch(world,parts,r=>mapBounds(r.pts,typeof y==='function'?12:y,r.w),
      chunk=>surfaceMesh(drape(ribbonGeometry(chunk,y,kind)),mat,cast),options,1100);
  }
};
const lam = (color, layer = 0, extra = {}) => new THREE.MeshLambertMaterial({ color, polygonOffset: layer > 0, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer * 2, ...extra });

// Resolves once the map is ready for use.
let open;
const opened=new Promise(done=>{open=done;});
let gameData, modelled=[];
let D, region, districts, overviews, updateRelief, updateCover, updateInfra, moreRoads = 0, updateDetails, traffic, transit, destinations, controlsRoad, B_COUNT = 0, groundTex;
const labels = [];
let retryTransport=false,updateTransport, loadTransport, updateLabels, updatePedestrians, updateSites, updateFerry, pedestrianDensity = $('pedestrians').valueAsNumber / 100;
let rain, sea, updateNature;

async function buildStreets() {
  $('stage').textContent = 'Memuat jalan dan sungai…';
  D = await loadData(dataUrl('regions/special-capital-region-of-jakarta/jakarta-pusat/map/core.bin.gz'));
  mats.water = waterMaterial(2,'#123444',.40,1);
  mats.river = waterMaterial(2,'#284239',.35,0);
  mats.pond = waterMaterial(2,'#183828',.32,2);
  surfaces.flat(D.waterPolys,.6,mats.pond);
  const rivers=D.waterLines.map(l=>({pts:l.pts,w:WW[l.cls]}));

  const minor = D.roads.filter(r => r.cls >= 5).map(r => ({ pts: r.pts, w: RW[r.cls] }));
  const major = D.roads.filter(r => r.cls < 5).map(r => ({ pts: r.pts, w: RW[r.cls] }));
  mats.minor = cutRoad(roadMaterial(phone?'#55575a':'#66686a', 'minor', 3)); mats.major = roadMaterial('#45484c', 'major', 4);

  addCentralTracks(D.rails,surfaces.lines);
  surfaces.lines(rivers,.65,mats.river);
  surfaces.lines(major,1.1,mats.major);
  mats.walk=phone?null:cutRoad(walkMaterial());
  if(mats.walk)surfaces.lines(walkLines(major),.8,mats.walk,false,viewport,{level:view=>paved(view)?1:0});
  surfaces.lines(minor,.9,mats.minor);

  $('stage').textContent = 'Membentuk daratan dan taman…';
  await show();
}

// Grass everywhere until the land arrives, so the map is there from the first frame.
let meadow;
function layMeadow() {
  // Land without a city on it, until the grid of the region is there.
  SURF.uMetro.value=new THREE.DataTexture(new Uint8Array([0,255]),1,1,THREE.RGFormat);
  SURF.uMetro.value.needsUpdate=true;
  mats.street = onGrid(new THREE.PointsMaterial({size:26,map:glowTex,color:'#ffc679',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}),true);
  mats.land=cutGround(texGroundMaterial(null,'#8f8a80','land'));
  meadow=surfaceMesh(new THREE.PlaneGeometry(4e4,4e4).rotateX(-Math.PI/2),mats.land);
  meadow.position.copy(controls.target).setY(0);
  world.add(meadow);
}

async function buildTerrain() {
  // Each part shows as soon as its own data is there.
  const texture=phone ? null : loadGround(opened);
  await Promise.all([buildStreets().then(()=>buildParks(texture)), buildLand(texture)]);
  $('stage').textContent = 'Menanam pepohonan…';
}

async function buildParks(texture) {
  groundTex=await texture;
  mats.park = cutGround(parkMaterial(groundTex,0));
  const byCls = {};
  for (const g of D.greens) (byCls[g.cls] ||= []).push(g.rings);
  for (const k in byCls) {
    const mat=parkMaterial(groundTex,+k);
    surfaces.flat(byCls[k],.3+k*.05,mat);
  }
  await show();
}

// Density of the city and the large roads as a picture, and where it lies.
let firstGrid, slopes;


// West, south, east and north of these outlines.
function limits(rings) {
  const box=[Infinity,Infinity,-Infinity,-Infinity];
  for(const r of rings)for(let i=0;i<r.length;i+=2){
    box[0]=Math.min(box[0],r[i]);box[1]=Math.min(box[1],r[i+1]);
    box[2]=Math.max(box[2],r[i]);box[3]=Math.max(box[3],r[i+1]);
  }
  return box;
}

// Is part of the map in view still on its way?
const loading=()=>districts.busy()||updateDetails.busy()||!!overviews?.busy()||!!updateRelief?.busy()||!!updateCover?.busy()||!!updateInfra?.busy();
const updateLogo=logoLoading(document.querySelector('header h1'));

// The ground in squares of 16 km that follow its slopes, and larger ones for the
// view of the whole island.
const LAND=16384, FAR_LAND=131072;
function landBase(rings,material) {
  const shades=['#7a5a3c','#3b2a1d'].map(c=>hex(c).toArray().map(v=>v*255));
  const layer=(size,mode)=>{
    const squares=new Map();
    squaresOf(rings,size,(ring,x,n)=>{
      const key=x+','+n;
      if(!squares.has(key))squares.set(key,{x,n,rings:[]});
      squares.get(key).rings.push(ring);
    });
    for(const {x,n,rings:parts} of squares.values()){
      const box=mapBounds(parts.flat(),0);
      box.min.y=-9;
      const centre={x:home(x+size/2),z:home(-n-size/2)};
      viewport.add(world,box,step=>{
        const {ground,shore}=landGeometry(parts,x,n,size,Math.abs(step),centre,SLAB,shades),mesh=surfaceMesh(ground,material);
        if(shore){
          const cliff=new THREE.Mesh(shore,shore.hasAttribute('limestone')?mats.limestone:mats.soil);
          cliff.receiveShadow=true;
          mesh.add(cliff);
        }
        return mesh;
      },{level:view=>mode(view,x,n)});
    }
  };
  layer(LAND,(view,x,n)=>view.height>FAR_LAND?0:isFine(x,n,LAND)?(patched(x,n,LAND)?-CELL:CELL):WIDE);
  // At island scale, one wide cell covers less than a phone pixel.
  layer(FAR_LAND,view=>view.height<=FAR_LAND?0:view.height>400000&&view.range<.85?WIDE*2:WIDE);
}

// Show the fine grid of a region on its land until the function it returns puts
// the coarse one back.
function fineGrid(uniforms,data,coarse) {
  const grid=gridTexture(data);
  data.mask=null;
  uniforms.uMetro.value=grid;
  uniforms.uMetroXf.value=gridFrame(data);
  lastShadow=null;
  return ()=>{
    uniforms.uMetro.value=coarse.uMetro;
    uniforms.uMetroXf.value=coarse.uMetroXf;
    grid.dispose();
  };
}

// The land beyond the first map comes after the first picture, so the start
// stays as quick as without it. Its fine grid and tiles wait for the camera.
async function extendMap() {
  // The grid of the first map comes at the end of its file, see loadRegion.
  await region.full;
  updateMap.light(region);
  const plain=SURF.uMetro.value;
  SURF.uMetroXf.value=gridFrame(region);
  SURF.uMetro.value=firstGrid=gridTexture(region);
  plain.dispose();
  region.mask=null;
  lastShadow=null;
  await raf();
  const java=await loadOverview('java');
  const coarse={uMetro:gridTexture(java),uMetroXf:gridFrame(java)};
  // The start has brought the first map in detail.
  const regions=[{file:'metro',bounds:limits(region.land),open:data=>fineGrid(SURF,data,coarse),
    close:()=>{SURF.uMetro.value=coarse.uMetro;SURF.uMetroXf.value=coarse.uMetroXf;firstGrid.dispose();firstGrid=null;}}];
  const grounds=[];
  for(const part of java.regions) {
    part.land=refinedShore(part.id,part.land);
    if(part.id==='bali')tanahLotCove(part.land);
    const uniforms={uMetro:{value:coarse.uMetro},uMetroXf:{value:coarse.uMetroXf}};
    landBase(part.land,cutGround(landOf(texGroundMaterial(groundTex,'#8f8a80','land'),uniforms)));
    grounds.push([part.land,uniforms]);
    region.land.push(...part.land);
    B_COUNT+=part.count;
    moreRoads+=part.roads;
    regions.push({file:'metro-'+part.id,bounds:limits(part.land),open:data=>{
      updateMap.detail(data);
      if(part.folder)for(const tile of data.tiles)tile.folder=part.folder;
      const back=fineGrid(uniforms,data,coarse);
      const tiles=data.tiles;
      districts.add(tiles);
      return ()=>{districts.drop(tiles);back();};
    }});
  }
  addBeaches(region.land,viewport,world,()=>{viewport.scale=null;},G.uTime);
  createMountains(world,viewport,({x,n})=>{
    const ground=grounds.find(([land])=>land.some(ring=>inPoly(ring,x,n)));
    if(!ground)return slopes;
    return ground[2]??=slopeOf(landOf(texGroundMaterial(groundTex,'#8f8a80','land'),ground[1]));
  });
  updateMap.extend(java);
  updateCover=streamCover(()=>{viewport.scale=null;});
  updateRelief=streamRelief(()=>{lastShadow=null;viewport.scale=null;});
  updateInfra=streamInfra({world,network:transit.data,sites:destinations.sites,controls:controlsRoad});
  java.mask=null;
  overviews=streamOverviews(regions);
  lastShadow=null;
  // A camera that stands still looks again too.
  viewport.scale=null;
  countCity();
}

async function buildLand(texture) {
  [region, groundTex] = await Promise.all([loadRegion(), texture]);
  // Daratan dan pulau memakai proyeksi meter yang sama.
  if(groundTex)mats.land=cutGround(texGroundMaterial(groundTex,'#8f8a80','land'));
  mats.soil=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  mats.soil.defines={RELIEF_SKIRT:''};
  mats.limestone=mats.soil.clone();
  mats.limestone.defines={RELIEF_SKIRT:''};
  mats.limestone.onBeforeCompile=limestoneShader;
  landBase(region.land,mats.land);
  slopes=slopeOf(texGroundMaterial(groundTex,'#8f8a80','land'));
  createHills(world,viewport,region.hills,slopes);
  meadow.removeFromParent();
  meadow.geometry.dispose();
  meadow=null;

  // laut di sekeliling diorama
  // Cells of 15 km near the camera, and one row that reaches the horizon.
  const water = new THREE.PlaneGeometry(6.3e5,6.3e5,42,42), corner = water.attributes.position;
  for (let i = 0; i < corner.count; i++) for (const axis of ['X','Y']) {
    const v = corner['get'+axis](i);
    if (Math.abs(v) > 3.1e5) corner['set'+axis](i, Math.sign(v)*1.5e7);
  }
  sea = new THREE.Mesh(water, waterMaterial(0, '#0e2830', .45));
  sea.material.defines = {...sea.material.defines, RELIEF_SEA:''};
  sea.rotation.x = -Math.PI / 2; sea.position.y = -5; sea.receiveShadow = true;
  world.add(sea);
  updateNature=createNature(world);
  await show();
}

async function buildMap() {
  const [,details,flyovers,props] = await Promise.all([
    buildTerrain(), cityDetails(tall, at, () => { lastShadow=null; }), loadFlyovers(), loadInfrastructure()
  ]);
  addFlyovers(world,viewport,flyovers);
  Object.assign(G,masonryTextures(renderer));
  const inLot=lotIndex([...props.lots,...props.life,...diningLots(props.dining),...fuelLots(props.fuel),...restLots]);
  Object.assign(clearings,{lots:fuelLots(props.fuel),old:props.cleared});
  // The landmarks need the cleared lots above. They load while the trees grow.
  updateDetails = details;
  for(const i of props.razed)D.buildings[i].razed=true;
  const mapped=D.buildings.filter(b=>b.h>14);
  D.buildings=clearCore(D.buildings).filter(b=>{
    if(b.razed)return false;
    if(b.h>12)return true;
    const p=b.rings[0];
    let x=0,n=0;
    for(let i=0;i<p.length;i+=2){x+=p[i];n+=p[i+1];}
    return !inLot(x*2/p.length,n*2/p.length);
  });
  const kept=new Set(D.buildings);
  modelled=mapped.filter(b=>!kept.has(b));
  await show();
  const onDeck=deckIndex(flyovers);
  plantTrees((x,n)=>onDeck(x,n)||inLot(x,n,4,4)||coreSite(x,-n));
  D.trees=null;
  $('stage').textContent = 'Menyusun gedung dan jembatan…';
  await show();
  B_COUNT=D.buildings.length;
  if(!phone)opened.then(async()=>{await raf();await addCentreGrounds(onDeck);viewport.scale=null;});
  const facade=fallbackMaterial(buildingMaterial());
  viewport.batch(tall,D.buildings,b=>mapBounds(b.rings[0],b.h+7,2),(items,mode)=>{
    const mesh=surfaceMesh(buildingGeometry(items,mode),facade,true);
    mesh.customDepthMaterial=fallbackDepth;
    return mesh;
  },{scaled:true,level:view=>{
    if(view.height>15000)return 0;
    if(view.height>(view.eco?3500:6500))return 2;
    // Keep pitched roofs, skip small mechanical equipment and parapets.
    return view.eco && view.height>1500 ? 3 : 1;
  }},420);
  B_COUNT += region.tiles.reduce((n,t)=>n+t.count,0);
  await show();
  $('stage').textContent = 'Menyiapkan lalu lintas…';
  return {flyovers,props,inLot,onDeck};
}

// Medians and paved yards of the centre, see pavements.js. Squares of 1.1 km.
async function addCentreGrounds(onDeck) {
  const split=rows=>{
    const cells=new Map();
    for(const r of rows){
      const key=Math.floor(r[0]/1100)+':'+Math.floor(r[1]/1100);
      if(!cells.has(key))cells.set(key,[]);
      cells.get(key).push(r);
    }
    return cells.values();
  };
  const yards=[];
  let due=performance.now()+6;
  for(const [i,b] of D.buildings.entries()){
    const yard=yardAround(b.rings[0],b.h);
    if(yard)yards.push(yard);
    if(i%512===0 && performance.now()>=due){await raf();due=performance.now()+6;}
  }
  for(const rows of split(yards))addYards(world,viewport,rows);
  viewport.waiting=true;
  const major=D.roads.filter(r=>r.cls<5).map(r=>({pts:r.pts,w:RW[r.cls]}));
  const scan=medianSteps(major,onDeck);
  let result;
  while(!(result=scan.next()).done){
    if(performance.now()>=due){await raf();due=performance.now()+6;}
  }
  for(const rows of split(result.value))addMedians(world,viewport,rows);
}

async function build() {
  document.mapRequestsStarted=true;
  layMeadow();
  // Start the requests before shader compilation can block the first frame.
  requestAnimationFrame(drawMap);
  const [{flyovers,props,inLot,onDeck},locations,network,flow] = await Promise.all([
    buildMap(), loadPlaces().catch(error => { console.warn(error); return [[],[]]; }), loadTransit(),
    fetch(dataUrl('data/traffic.bin.gz')).then(response=>{
      if(!response.ok)throw Error('Gagal memuat arah jalan');
      return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
    })
  ]);
  D.roads.forEach((road,i)=>road.flow=flow.core[i]);
  for(const tile of region.tiles)tile.flow=flow[tile.id];
  for(const [i,codes] of Object.entries(flow.signals)){
    props.signals[i][2].forEach((arm,j)=>arm[4]=codes[j]);
  }
  landmarks();
  const [places, routes] = locations;
  prepareNetwork(network,flyovers);
  gameData={onDeck,dining:props.dining,places:places.slice()};
  destinations=siteCatalog(network);
  for(const key of ['life','lots'])props[key]=uncovered(props[key],destinations.sites);
  await raf();
  controlsRoad=infrastructure(props,world,viewport,network,destinations.jumps);
  places.push(...diningPlaces(props.dining),...fuelPlaces(props.fuel));
  updateSites=mountSites(destinations,viewport,tall,world,places,$('region'),(...args)=>traffic.addRoads(...args));
  // The timetables know the holidays of a few months only.
  network.holidays=[...new Set([...network.holidays,...nationalDays.filter(d=>!d[2]).map(d=>d[0].replaceAll('-',''))])].sort();
  await raf();
  transit = createTransit(world,viewport,network);
  transit.cgkPlanes=[];
  transit.regionalPlanes=[];
  transit.trackedFlight=()=>fly?.aircraft?fly.flight:null;
  transit.releaseFlight=()=>{if(fly?.aircraft){fly=null;cgk.release();}};
  // JIS has a higher label supplied by its stadium tile.
  updateLabels = createLabels(labels, places.filter(p=>p[0]!==icons.jis.name), $('labels-layer'), $('labelCategory'), r => {
    if (r.stop) return transit.selectStop(r.stop);
    // Labels of whole districts have no building to outline.
    if (!r.d || r.kind !== 'landmark' || singles.has(r.name)) interact.show(r); else interact.close();
    const target = new THREE.Vector3(r.x,r.d ? 0 : r.y * tall.scale.y * .38,r.z);
    const distance = r.d ?? Math.max(r.kind==='food' ? 48 : r.kind==='fuel' ? 62 : 275, r.y * tall.scale.y * 1.75);
    flyTo(target, Math.min(viewDistance(), distance));
  },transit);
  updatePedestrians = createPedestrians(world, routes);
  await raf();

  traffic = createTraffic(world,D.roads,glowTex,network.routes,flyovers,onDeck,controlsRoad);
  traffic.setPlaces(gameData.places);
  mats.head = traffic.head;
  districts = addDistricts(region,viewport,world,tall,mats,{
    sites:destinations.sites,inLot,
    surfaces,rail:cutRoad(roadMaterial('#8a7c6d','rail',5)),inside:inPoly,onDeck,traffic,
    addPlaces:updateLabels.addPlaces,addWalks:updatePedestrians.addWalks
  });
  makeRain();
}

// ------------------------------------------------------------------ pohon
function plantTrees(onDeck) {
  const {X0,Y0,X1,Y1,pts}=treePositions(D,onDeck,phone,rnd);
  surfaceMap(X0, Y0, X1, Y1, pts, RW);
  // acak urutan agar mode Hemat bisa memotong jumlah instance secara merata
  for (let i = pts.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
  const {variants,material}=treeLibrary(renderer);
  const treeTiles = new Map();
  const yAxis = new THREE.Vector3(0,1,0), q = new THREE.Quaternion(), size = new THREE.Vector3();
  const pos = new THREE.Vector3(), matrix = new THREE.Matrix4();
  pts.forEach(([x,y,k]) => {
    const cell = Math.floor(x/1100)*10000 + Math.floor(y/1100);
    const r = rnd();
    const type = r<.5 ? 0 : r<.86 ? 1 : r<.97 ? 2+Math.abs(cell)%2 : 4+Math.abs(cell)%12;
    const id = cell*variants.length+type;
    if (!treeTiles.has(id)) treeTiles.set(id,[]);
    treeTiles.get(id).push([x,y,k]);
  });
  for (const [key,trees] of treeTiles) {
    const kinds=variants[(key%variants.length+variants.length)%variants.length];
    if(!kinds[PLAIN_TREE].boundingSphere)kinds[PLAIN_TREE].computeBoundingSphere();
    const bound=kinds[PLAIN_TREE].boundingSphere;
    const data=new Float32Array(trees.length*5);
    let count=0;
    const box=new THREE.Box3();
    trees.forEach(([x,y,k0])=>{
      const k=k0*(.65+rnd()*.65),angle=rnd()*6.28,h=k*(.85+rnd()*.32);
      // Preserve the random sequence for the other districts when clearing
      // the paved approaches to the Senayan gates and Plaza Indonesia.
      if ((x+3541)**2+(y+2950)**2<21**2 || (x+1371)**2+(y+1452)**2<17**2)return;
      data.set([x,-y,k,angle,h],count++*5);
      const r=(bound.radius+bound.center.length())*Math.max(k,h)+3;
      box.expandByPoint(pos.set(x-r,-2,-y-r));
      box.expandByPoint(pos.set(x+r,r,-y+r));
    });
    if(!count)continue;
    viewport.add(tall,box,()=>treeGroup(kinds,material,count),{
      scaled:true,level:view=>view.height<6200 ? 1 : 0,
      update(im,view){
        im.begin();
        const limit=(view.eco ? Math.ceil(count*.28) : count)*5;
        for(let i=0;i<limit;i+=5){
          const x=data[i],z=data[i+1],k=data[i+2],h=data[i+4];
          const radius=(bound.radius+Math.hypot(bound.center.x,bound.center.z))*Math.max(k,h)+3;
          if(!view.visible(x,bound.center.y*h,z,radius))continue;
          q.setFromAxisAngle(yAxis,data[i+3]);
          matrix.compose(pos.set(x,0,z),q,size.set(k,h,k));
          im.put(matrix,view.eco?PLAIN_TREE:treeDetail(view.span(x,h*6,z),view.range));
        }
        im.end(true);
      }
    });
  }
  mats.tree = material;
  mats.variants = variants;
}

// ------------------------------------------------------------------ peta permukaan untuk shader tanah
// grid 6 m: R = jalan (+ bahu 2,4 m), G = tapak gedung, B = tajuk pohon, A = rel; lalu diburamkan
function surfaceMap(X0, Y0, X1, Y1, trees, RW) {
  const CS = phone ? 8 : 6, W = Math.ceil((X1 - X0) / CS) + 2, H = Math.ceil((Y1 - Y0) / CS) + 2;
  aside(surfaceBytes,X0,Y0,CS,W,H,joined(D.roads.map(r=>r.pts)),D.roads.map(r=>RW[r.cls]),joined(D.rails.map(r=>r.pts)),
    Float64Array.from(trees.flat()),joined(D.buildings.map(b=>b.rings[0]))).then(([data])=>{
    const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
    tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
    uploadOnce(tex);
    SURF.uSurf.value = tex; SURF.uSurfXf.value.set(X0, Y0, W * CS, H * CS); SURF.uSurfOn.value = 1;
  }).catch(error=>console.warn('Peta permukaan',error));
}
// ------------------------------------------------------------------ landmark
function at(lon, lat) { const [e, n] = ll(lon, lat); return new THREE.Vector3(e, 0, -n); }
function landmarks() {
  labels.push(['PGN Pusat', new THREE.Vector3(-2222.5, 51, -2372), 1000],
    ['Monas', at(106.82715, -6.17539).setY(140), 310],
    ['Masjid Istiqlal', new THREE.Vector3(-467, 70, -1260), 1250],
    ['Bundaran HI', at(106.82303, -6.19495).setY(40), 1150]);

  labels.push(['Gelora Bung Karno',at(106.8026,-6.2185).setY(60),1600]);
  const L = [
    ['SCBD',106.8092,-6.22585,1300],['Dukuh Atas',106.8228,-6.201,950],
    ['Grogol',106.79,-6.167,1180],['Senayan',106.7991,-6.226,1100],
    ['Lapangan Banteng',106.8352,-6.1701,800],
    ['Tanjung Duren',106.7902,-6.1772,2100],
    ['Kota Tua', 106.8133,-6.1352,1600], ['Ancol',106.842,-6.124,2400],
    ['Blok M',106.8034,-6.2446,1850], ['Jatinegara',106.8992,-6.2238,2000],
    ['Taman Mini',106.894,-6.302,2700], ['Ragunan',106.82,-6.311,2900],
    ['Pulau Pramuka',106.614,-5.746,1800], ['Pulau Tidung',106.502,-5.799,2300],
    ['Pulau Pari',106.619,-5.858,2100], ['Pulau Sebira',106.46094,-5.20471,1600],
    ['Stasiun Gambir', 106.83066, -6.17656, 1200], ['Katedral Jakarta', 106.83326, -6.16926, 900],
    ['Pasar Tanah Abang', 106.81343, -6.18596, 1500], ['Jl. M.H. Thamrin', 106.82290, -6.18660, 1700],
    ['Pasar Senen', 106.84183, -6.17432, 1500], ['Taman Suropati · Menteng', 106.83248, -6.19953, 1500],
    ['Kemayoran', 106.84600, -6.15300, 2500], ['Gedung DPR/MPR', 106.80000, -6.21000, 1500],
  ];
  for (const [t, lon, lat, d] of [...L,...Object.values(regionalAreas)]) labels.push([t, at(lon, lat).setY(60), d]);
  labels.push(['Gunung Tangkuban Parahu', new THREE.Vector3(85700,480,63700), 4700]);
  labels.push(['Jakarta',at(106.827,-6.18).setY(60),3500]);
}

// ------------------------------------------------------------------ lampu jalan (titik bercahaya)
const glowTex = glowTexture();
function streetLights(roads,scope) {
  scope.batch(world,roads,r=>mapBounds(r.pts,8,20),streets,
    {level:v=>v.height<(v.eco?330:810)?1:0},520);
  scope.batch(world,roads,r=>mapBounds(r.pts,7,20),rows=>{
    const p=streetLampPositions(rows);
    const g=new THREE.BufferGeometry(),at=settle(p);
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    return place(new THREE.Points(g,mats.street),at);
  },{level:view=>view.lights && view.height<=15000 ? 1 : 0},1200);
}

const state = { day:'work', weather:'auto', weatherSource:'bmkg', clock:'play', speed:1, wind:true, ortho:false, pointer:false };
const localWeather = createLocalWeather(reportWeather);
const YA = new THREE.Vector3(0,1,0);
let density=$('density').valueAsNumber / 100, rainSlow=1;

// ------------------------------------------------------------------ hujan
const RN = 5000;
function makeRain() {
  const g = new THREE.BufferGeometry(), p = new Float32Array(RN * 6);
  g.setAttribute('position', new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage));
  rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xcfdcea, transparent: true, opacity: .45 }));
  rain.frustumCulled = false; rain.visible = false;
  rain.userData.d = Float32Array.from({length:RN*3},rnd);
  scene.add(rain);
}
function updateRain(t,storm,drops=1,lens) {
  const dist = viewDistance(), R = lens?Math.max(50,lens.position.y*2):clamp(dist * .7, 150, 5000), H = R * 1.2, len = R * .035;
  const p = rain.geometry.attributes.position.array, c = controls.target, ox = home(c.x), oz = home(c.z);
  rain.position.set(ox,0,oz);
  const data=rain.userData.d, limit=(storm ? RN*3 : RN*1.5*drops)*(eco ? .35 : 1);
  let n=0;
  for(let i=0;i<limit;i+=3){
    const x=c.x+(data[i]-.5)*2*R, z=c.z+(data[i+1]-.5)*2*R, s=data[i+2];
    const y=H-((t*H*.9*(.8+s*.4)+s*H)%H);
    if(!viewport.visible(x,y-len*.5,z,len*.6,false))continue;
    p[n++]=x-ox; p[n++]=y; p[n++]=z-oz;
    p[n++]=x-ox-len*.15*G.uWind.value; p[n++]=y-len; p[n++]=z-oz;
  }
  rain.geometry.setDrawRange(0,n/3);
  rain.geometry.attributes.position.clearUpdateRanges();
  rain.geometry.attributes.position.addUpdateRange(0,n);
  rain.geometry.attributes.position.needsUpdate=true;
}

// ------------------------------------------------------------------ waktu & langit
const PHASES = [[4, 'Dini hari'], [5.5, 'Subuh'], [10, 'Pagi'], [15, 'Siang'], [18, 'Sore'], [24, 'Malam']];
const phaseAt = h => PHASES.find(([e]) => h < e)[1];

let minutes = asked.minutes ?? 7 * 60 + 41, raining = false, showLabels = true, shadows = true, lastSky = -99, lastShadow = null;
const zoneAt=cameraZone();
let offset=0,localMinutes=minutes,frameTime=Date.now();
let lastCloud = -1, lastHaze = 0;
// Sun and moon of today above the middle of the view, each minute of the clock.
const heaven = {stamp:'',day:'',times:[360,1080],sun:null,moon:null};
function lookUp() {
  const lon=Math.round((LON0+controls.target.x/KX)*4)/4, lat=Math.round((LAT0-controls.target.z/KY)*2)/2;
  const start=midnightOf(frameTime,offset), day=start+','+lat+','+lon, stamp=day+','+Math.round(localMinutes*2);
  if(stamp===heaven.stamp)return heaven;
  if(day!==heaven.day)heaven.times=sunTimes(start,lat,lon,offset);
  const now=start+localMinutes*60000;
  return Object.assign(heaven,{stamp,day,sun:sunAt(now,lat,lon),moon:moonAt(now,lat,lon)});
}
function applyTime(cloud,haze=0) {
  const {times,sun:sunny,moon} = lookUp();
  const h = localMinutes / 60, painted = skyHour(localMinutes,times), night = nightAt(painted), day = 1 - night;
  // Keep the darker end of the filmic curve legible after sunset.
  renderer.toneMappingExposure=1.18+night*1.55;
  U.uNight.value = night;
  U.uHour.value = h; U.uWet.value = raining ? 1 : 0;
  if (Math.abs(painted*60 - lastSky) > .5 || cloud!==lastCloud || haze!==lastHaze) {
    lastSky = painted*60;
    lastCloud = cloud; lastHaze = haze;
    skyColors(G,painted,day,night,cloud,haze);
    scene.fog.color.copy(G.uHorizon.value);
  }
  sunlight(G,sun,hemi,controls.target,6000,sunny,moon,day,cloud,haze);
  mats.street.opacity = night * .9;
  if (mats.head) mats.head.opacity = Math.min(1, night * 1.2 + (raining ? .3 : 0));

}

const glide = createGlide({calm:matchMedia('(prefers-reduced-motion: reduce)').matches}), arm = new THREE.Vector3();
// The panel "Jawa hari ini" and its data, see today.js.
let today = null, wantToday;
// Keep the plane as the pivot when the user takes over the camera angle.
function manualCamera(){
  if(fly?.aircraft)fly.manual=true;
  else fly=null;
}
function vehicleOrbit(on){
  controls.zoomToCursor=controls.enablePan=!on;
  controls.mouseButtons.LEFT=on?THREE.MOUSE.ROTATE:THREE.MOUSE.PAN;
  controls.touches.ONE=on?THREE.TOUCH.ROTATE:THREE.TOUCH.PAN;
}
let captureActivity,activitySpeed=1,disaster;
let fly = null, interacting = false, tour, explore, cgk, helicopter, speedTest;
const viewOf = (tgt, dist) => ({tgt, pos: tgt.clone().addScaledVector(camera.position.clone().sub(controls.target).normalize(), dist * reach)});
function flyTo(tgt, dist) {
  transit.track(null);
  const {pos} = viewOf(tgt, dist);
  fly = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), t1: tgt, p1: pos };
}
// Frame a tapped building from the current direction.
function placeView({x,z,h,span}) {
  const top = h * tall.scale.y;
  return viewOf(new THREE.Vector3(x, top * .42, z), Math.max(75, top * 2.5, span * 2.3) * Math.max(1, .95 / camera.aspect));
}
// What the camera shows, independent of the lens and the shape of the window.
function measure({pos, tgt}) {
  const s = new THREE.Spherical().setFromVector3(pos.clone().sub(tgt));
  return {x:tgt.x, y:tgt.y, z:tgt.z,
    height: s.radius * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)),
    bearing: THREE.MathUtils.radToDeg(s.theta), elevation: 90 - THREE.MathUtils.radToDeg(s.phi)};
}
function viewLink(view) {
  const hash = encodeView({...measure(view), minutes, weather:state.weather});
  return location.href.split('#')[0] + hash;
}

// ------------------------------------------------------------------ UI
let cityAudio, updateMap, changeLanguage = () => {};
function ui() {
  function syncTilt(){
    $('tilt').classList.toggle('on',tiltOn);
  }
  $('eco').classList.toggle('on',eco);
  syncTilt();
  $('time').addEventListener('input', e => { minutes = shiftMinutes(+e.target.value,-offset); });
  state.events = setupEvents(scene, site => {
    if(site.view){
      // Arrive at the right moment, with the sky of the scene and the clock at its own pace.
      const [x,z,height,bearing,elevation,y]=camera.aspect<.85&&site.portrait||site.view;
      document.querySelector('#weather [data-mode="'+(site.weather??'sun')+'"]').click();
      document.querySelector('#speeds [data-speed="1"]').click();
      minutes=site.start*60;
      if(site.whole){
        const {x,z,height,width,bearing=0,elevation}=regionView(site.whole,camera.aspect<1);
        move(vista(x,z,Math.max(height,width/camera.aspect),bearing,elevation,0,false));
        return;
      }
      move(vista(x,z,height,bearing,elevation,y*tall.scale.y));
      return;
    }
    const {x,z,height,bearing,elevation,base}=site;
    const compact=size.h<670 && size.w<1050;
    const targetHeight=site.kind==='ceremony'?3.9:site.kind==='birthday'?2.35:1.35;
    move(vista(x,z,height,bearing,elevation,base*tall.scale.y+targetHeight-(compact?1.35:0)));
  });
  const onLand=p=>region.land.some(r=>inPoly(r,p.x,-p.z));
  cityAudio = setupPanel(state, () => transit.track(null), {
    visit(id){
      const preset=destinations.jumps.get(id);
      if(!preset)return;
      explore.exit();
      move(vista(...preset.view));
    },
    async covered(results){
      await extended;
      if(!overviews)throw Error('Map unavailable');
      return results.filter(({lon,lat})=>onLand(at(lon,lat)));
    },
    go({lon,lat}){
      explore.exit();
      const p=at(lon,lat);
      move(vista(p.x,p.z,420,0,58,0,false));
    }
  });
  setupTransitPanel(transit,move,vista);
  let pending, retry=0;
  loadTransport=()=>pending??=import(new URL(transportUrl+(retry?'&r='+retry:''),document.baseURI).href)
    .then(({default:start})=>{
      const api=start(name=>modelShared[name]);
      updateTransport=api.mount(viewport,world,transit,updateLabels,()=>minutes,(time,pose,end,row)=>{
        if(!$('transitSheet').hidden)$('network').click();
        // Clicking a map label keeps the current clock and simulation speed.
        if(time!=null){
          minutes=time;
          document.querySelector('#speeds [data-speed="1"]').click();
        }
        const target=()=>{
          const p=pose(minutes);
          if(!p||minutes>end){fly.aircraft=false;fly.elapsed=16;return fly.t1.clone();}
          if(row.track&&!fly.manual){
            const angle=28+26*THREE.MathUtils.smoothstep(p.height,500,6500);
            const offset=movieOffset.setFromSphericalCoords(distance,(90-angle)*Math.PI/180,-26*Math.PI/180);
            fly.p1.copy(fly.t1).add(offset);
          }
          return new THREE.Vector3(p.x,p.y+3,p.z);
        };
        const movieOffset=new THREE.Vector3();
        const initial=pose(minutes);
        if(!initial)return;
        const p=new THREE.Vector3(initial.x,initial.y+3,initial.z);
        move(vista(p.x,p.z,row.track?(row.type==='AT72'?120:150):160,-26,28,p.y));
        const distance=fly.p1.distanceTo(fly.t1);
        Object.assign(fly,{follow:target,elapsed:0,aircraft:true,flight:{id:row.key,number:row.number,intercity:!!row.track}});
      });
    }).catch(error=>{
      console.warn('Transportasi Jawa belum tersedia',error);
      retry++;pending=null;retryTransport=true;
      $('scheduleInfo').textContent='Gagal memuat transportasi Jawa. Buka kembali Transport untuk mencoba lagi.';
    });
  transit.loadCities=async()=>{await loadTransport();if(!updateTransport)throw Error('Bus kota');};
  $('network').addEventListener('click',loadTransport);
  updateFerry=setupFerry(viewport,world,mats.water,(departure,at,name)=>{
    if(transit.state.mode||transit.state.route)$('exitTransit').click();
    if(!$('transitSheet').hidden)$('network').click();
    if(departure!==undefined){
      minutes=departure;
      document.querySelector('#speeds [data-speed="30"]').click();
    }
    const target=()=>at(minutes).add(new THREE.Vector3(0,5,0));
    const p=target();
    move(vista(p.x,p.z,89,119,23,p.y));
    Object.assign(fly,{ferry:name,follow:target,elapsed:0});
  });
  explore=explorer(camera,controls,canvas,transit,traffic,vista,move,()=>{fly=null;},()=>tall.scale.y,
    updatePedestrians.walkStart,(x,z,h)=>interact.solid(x,z,h));
  // Orbit and zoom around the vehicle until the user releases the camera.
  transit.onTrack = run => {
    if (!run) fly = null;
    vehicleOrbit(!!run);
  };
  $('real').onclick = () => {
    const real = $('real').classList.toggle('on');
    realistic = real;
    tiltOn = !real;
    sizeAll();
    syncTilt();
    camera.fov = real ? 29 : fov;
    syncZoom();
  };
  for (const [id,turn,zoom] of [['left',-1,0], ['right',1,0], ['plus',0,-1], ['minus',0,1]])
    glideButton($(id),glide,[turn*.32,zoom*.33],[turn*1.1,zoom*1.5],manualCamera);
  $('density').addEventListener('input', e => { density = e.target.value / 100; });
  $('pedestrians').addEventListener('input', e => {
    pedestrianDensity = e.target.value / 100;
    $('pedestrianValue').value = e.target.value + '%';
  });
  $('hscale').addEventListener('input', e => { U.uHScale.value = +e.target.value; tall.scale.y = +e.target.value; $('hval').textContent = (+e.target.value).toFixed(1) + '×'; lastShadow = null; });
  $('labels').onclick = e => { showLabels = !showLabels; $('labelCategory').disabled = !showLabels; e.currentTarget.classList.toggle('on', showLabels); };
  $('shadow').onclick = e => { shadows = !shadows; sun.castShadow = shadows; renderer.shadowMap.needsUpdate = true; scene.traverse(o => { if(Array.isArray(o.material))o.material.forEach(m=>m.needsUpdate=true); else if(o.material)o.material.needsUpdate=true; }); e.currentTarget.classList.toggle('on', shadows); };
  $('eco').onclick = e => { eco = !eco; syncShadowSize(); sizeAll(); syncTilt(); e.currentTarget.classList.toggle('on', eco); };
  $('tilt').onclick = () => { tiltOn = !tiltOn; sizeAll(); syncTilt(); };
  function move({pos, tgt}) {
    transit.track(null);
    fly = { t: matchMedia('(prefers-reduced-motion: reduce)').matches?1:0, p0: camera.position.clone(), t0: controls.target.clone(), t1: tgt, p1: pos };
  }
  cgk=airport(world,canvas,state,(follow,flight)=>{
    if(!follow){if(fly?.aircraft)fly=null;return;}
    const p=follow();
    move(vista(p.x,p.z,132,-26,26,p.y));
    Object.assign(fly,{follow,elapsed:0,aircraft:true,flight});
  },transit.cgkPlanes);
  helicopter=createHelicopter(world,tall,glowTex);
  function watchHelicopter(){
    const p=helicopter.position;
    move(vista(p.x,p.z,52*Math.max(1,.9/camera.aspect),48,32,p.y,false));
    Object.assign(fly,{helicopter:true,elapsed:0,follow:()=>helicopter.position.clone()});
  }
  $('heliWatch').onclick=()=>{
    if(fly?.helicopter)fly=null;
    else watchHelicopter();
  };
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&(fly?.helicopter||fly?.ferry))fly=null;
  });
  photo=createPhoto({
    resize:()=>{sizeAll();drawScene(performance.now(),lastView.active,lastView.height);},
    onChange:sizeAll,
    render(ratio,copy){
      renderer.setPixelRatio(ratio(renderer.getPixelRatio()));
      renderer.setSize(size.w,size.h,false);
      finish?.resize();
      drawScene(performance.now(),lastView.active,lastView.height);
      copy(canvas);
    }
  });
  props=createProps(world,tall,()=>{lastShadow=null;});
  const known=rows=>resolveLandmarks(rows,destinations,icons,venueViews), spots=ordered(known(registered()));
  captureActivity=setupRecording(canvas,cityAudio.record,()=>explore.close());
  tour=createTour({canvas,activity:captureActivity.open,
    environment(){
      const old={weather:state.weather,clock:state.clock,minutes,density,pedestrianDensity};
      let event,resetEvent,following,train;
      return (scene,progress=0,rest=false)=>{
        activitySpeed=scene?.speed??1;
        if(event!==scene?.event){
          resetEvent?.();event=scene?.event;
          resetEvent=event?state.events.preview(event):null;
        }
        const subject=rest?scene:null;
        if(subject!==following){
          following=subject;train=null;
          traffic.follow=subject?.motion==='car'?{moto:false,last:null}:null;
        }
        let target=subject?.motion==='car'?traffic.follow?.last:null;
        if(subject?.motion==='train'){
          if(!train){
            let nearest=2000;
            for(const run of transit.running)if(run.cars&&transit.active(run.route)){
              const p=transit.locate(run),distance=Math.hypot(p.x-scene.x,-p.n-scene.z);
              if(distance<nearest){nearest=distance;train=run;}
            }
          }
          if(train){
            const p=transit.locate(train);
            target={x:p.x,z:-p.n};
          }
        }
        if(target){
          camera.position.x+=target.x-controls.target.x;
          camera.position.z+=target.z-controls.target.z;
          controls.target.x=target.x;controls.target.z=target.z;
        }
        state.weather=scene?.weather??old.weather;
        density=scene?.cars??old.density;
        pedestrianDensity=scene?.people??old.pedestrianDensity;
        if(scene?.time!=null||scene?.motion==='lapse'){
          const start=scene.time??360;
          const span=scene.motion==='lapse'?((scene.until??1080)-start+1440)%1440:0;
          minutes=shiftMinutes(start+span*progress,-zoneAt(controls.target.x,controls.target.z));
          state.clock='paused';
        }else if(state.clock!==old.clock||old.clock==='paused'){
          minutes=old.minutes;state.clock=old.clock;
        }
      };
    },area:()=>$('area').textContent,
    current:()=>measure({pos:camera.position,tgt:controls.target}),
    phone,
    resolution(scale){fineScale=scale;sizeAll();},
    // Draw and copy in one task, like a photo.
    snapshot(copy){
      drawScene(performance.now(),lastView.active,lastView.height);
      return copy(canvas);
    },
    go:v=>move(sharedView(v)),
    place(v){
      const {pos,tgt}=sharedView(v);
      camera.position.copy(pos);controls.target.copy(tgt);
    },
    film:explore.film,sound:cityAudio.record});
  const landmarkView=id=>()=>destinations.jumps.get(id).view;
  speedTest=createSpeedTest({
    places:[['Monas',()=>{const {center:[x,n],height,bearing,elevation}=monasView;return [x,-n,height,bearing,elevation];}],
      ['Bandung',landmarkView('gedungSate')],['Borobudur',landmarkView('candiBorobudur')],['Prambanan',landmarkView('prambanan')],['Yogyakarta',()=>[391000,178600,3000,0,52]],['Surabaya',landmarkView('tuguPahlawan')],
      ['Suramadu',landmarkView('suramadu')],['Bromo',()=>[bromoX,bromoZ,1500,150,24]],
      ['Jawa',()=>{
        const {x,z,height,width,bearing=0,elevation}=regionView('jawa',camera.aspect<1);
        return [x,z,Math.max(height,width/camera.aspect),bearing,elevation,0,false];
      }]].map(([name,view])=>({name,view})),
    look(view,turn){
      const [x,z,height,bearing,elevation,y,fit]=view(),{pos,tgt}=vista(x,z,height,bearing+turn,elevation,y,fit);
      camera.position.copy(pos);controls.target.copy(tgt);
    },
    loading:()=>viewport.waiting||loading(),
    begin(){
      const back=[camera.position.clone(),controls.target.clone()];
      fly=null;glide.stop();transit.track(null);
      controls.enabled=false;
      document.body.dataset.speed='';
      return ()=>{
        controls.enabled=true;
        delete document.body.dataset.speed;
        fly=null;
        camera.position.copy(back[0]);controls.target.copy(back[1]);
      };
    },
    async facts(){
      const agent=navigator.userAgent,gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info');
      const hints=await navigator.userAgentData?.getHighEntropyValues?.(['model','platformVersion']).catch(()=>null);
      return {device:deviceName(agent,hints??{}),browser:browserName(agent),
        graphics:gl.getParameter(info?info.UNMASKED_RENDERER_WEBGL:gl.RENDERER),
        screen:innerWidth+' × '+innerHeight+', digambar '+canvas.width+' × '+canvas.height+' piksel',saving:eco};
    }
  });
  $('speedTest').onclick=()=>speedTest.start();
  // A game sets its own traffic and weather and gives the old ones back.
  function conditions({weather,density:cars,time}){
    const old=[state.weather,density,minutes,state.clock],pick=mode=>document.querySelector('#weather [data-mode="'+mode+'"]').click();
    if(weather)pick(weather);
    if(cars!==undefined)density=cars;
    if(time!==undefined){minutes=time;state.clock='paused';}
    return ()=>{if(weather)pick(old[0]);density=old[1];if(time!==undefined){minutes=old[2];state.clock=old[3];}};
  }
  // A picture of another place, taken behind a cover once its models are there.
  async function picture(view){
    const cover=$('cover'),back=[camera.position.clone(),controls.target.clone()],undo=conditions({weather:'sun',time:9.5*60});
    cover.hidden=false;
    const {pos,tgt}=vista(...view);
    fly=null;camera.position.copy(pos);controls.target.copy(tgt);
    try{
      const from=performance.now();
      for(let calm=0;calm<4&&performance.now()-from<15000;){
        await new Promise(done=>setTimeout(done,250));
        calm=performance.now()-from<1500||viewport.waiting||loading()?0:calm+1;
      }
      fly=null;
      drawScene(performance.now(),lastView.active,lastView.height);
      const shot=document.createElement('canvas');
      shot.width=720;shot.height=480;
      const k=Math.min(canvas.width/3,canvas.height/2);
      shot.getContext('2d').drawImage(canvas,(canvas.width-3*k)/2,(canvas.height-2*k)/2,3*k,2*k,0,0,720,480);
      return shot;
    }finally{
      undo();
      camera.position.copy(back[0]);controls.target.copy(back[1]);
      cover.hidden=true;
    }
  }
  // The whole island, or one part of it from its first place to its last.
  const partView=area=>{
    if(!area)return overview();
    const list=inArea(spots,area),span=k=>{const all=list.map(p=>p[k]);return [Math.min(...all),Math.max(...all)];};
    const [west,east]=span('x'),[north,south]=span('z');
    const height=Math.max((south-north)*1.7,(east-west)*1.12/camera.aspect);
    // On a phone the panel covers the lower half.
    return vista((west+east)/2,(north+south)/2+(camera.aspect<1?height*.24:0),height,0,62,0,false);
  };
  const arcade=lazyArcade({world,roads:D.roads,covered:gameData.onDeck,glow:glowTex,buildings:D.buildings,towers:modelled,water:{polys:D.waterPolys,lines:D.waterLines},voice:cityAudio.play,
    dining:gameData.dining,places:gameData.places,tiles:()=>region.tiles,
    move,vista,overview:partView,picture,landmarks:()=>spots,
    explore,traffic,transit,scale:()=>tall.scale.y,store,conditions,loading:()=>viewport.waiting||loading(),sound:cityAudio.effect,aspect:()=>camera.aspect,
    start:()=>({x:controls.target.x,n:-controls.target.z})});
  const themed=()=>import('./theme-tour.js').then(m=>m.createThemes({places:[...spots,...peaks],tour,stopOf:v=>measure(vista(...v))}));
  games=createGames({arcade,tour,themed,icons:known(hunt),places:spots,peaks,props,sound:cityAudio.effect,
    move,vista,target:()=>controls.target,
    simulation:{open(create,panel){
      disaster=create({...panel,world,buildings:D.buildings,tiles:()=>districts.loadedBlocks(),scale:()=>tall.scale.y});
      disaster.menu();
    }},
    onMode(mode){
      if(disaster){disaster.close();disaster=null;state.events.drill=null;}
      explore.close();
      interact.close();
      if(!mode)return;
      explore.exit();
      if(transit.state.mode||transit.state.route)$('exitTransit').click();
    }});
  async function suggest(place){
    const {x,z}=place??controls.target;
    const view=viewLink({pos:camera.position,tgt:controls.target});
    explore.close();
    try{
      const {openContribution}=await import('./community.js');
      openContribution({x,z,view,name:place?.name??''});
    }catch(error){
      console.warn(error);
      toast(document.documentElement.lang==='en'?'Could not load form.':'Formulir belum bisa dimuat.');
    }
  }
  $('coverageOpen').onclick=async()=>{
    const {openCoverage}=await import('./coverage.js');
    openCoverage((lon,lat)=>{
      explore.close();
      move(vista((lon-LON0)*KX,(LAT0-lat)*KY,3200,0,67));
    });
  };
  $('communityOpen').onclick=()=>suggest();
  interact=createInteraction({suggest,canvas,world,tall,viewport,mats,transit,traffic,photo,games,props,places:spots,
    pedestrians:updatePedestrians,labels:updateLabels,buildings:()=>D.buildings,
    sound:cityAudio.effect,view:()=>lastView,blocked:()=>!!explore.mode||games.mode==='quiz'||games.mode==='education'||games.mode==='disaster',
    zoom:{
      enabled:()=>controls.enabled&&controls.enableZoom&&controls.enablePan,
      distance:viewDistance,minimum:()=>controls.minDistance/reach,
      move(point,distance){
        move(viewOf(point,distance));
        fly.duration=.3;
      }
    },
    go:t=>move(placeView(t)),
    save:t=>explore.add(t.name,placeView(t)),
    share:t=>shareLink(viewLink(placeView(t)),t.name+' · INDOMAP')
  });
  // Places near the middle of the map join the collection.
  if(window.self===window.top)setInterval(()=>{
    if(document.hidden||explore.mode||photo.active)return;
    games.look({x:controls.target.x,z:controls.target.z,height:lastView?.height??1e9,time:performance.now(),night:G.uNight.value>.6,rain:!!rain?.visible,aspect:camera.aspect});
  },500);
  $('shareView').onclick=()=>shareLink(viewLink({pos:camera.position,tgt:controls.target}),'INDOMAP');
  const guide=createGuide();
  let asking=null,askAgain=0;
  wantToday=()=>{
    if(asking)return asking;
    if(performance.now()<askAgain)return Promise.reject();
    return asking=import('./today.js').then(({createToday})=>today=createToday({world,uniforms:clouds.uniforms,events:()=>state.events,
      onOpen(){explore.close();guide.end();},
      realtime(){document.querySelector('#weather [data-mode="realtime"]').click();$('weatherNow').click();},
      // Without a place: the whole island.
      go(v){
        explore.exit();
        if(v){move(vista(...v));return;}
        const {x,z,height,width,bearing=0,elevation}=regionView('jawa',camera.aspect<1);
        move(vista(x,z,Math.max(height,width/camera.aspect),bearing,elevation,0,false));
      }})).catch(error=>{asking=null;askAgain=performance.now()+15000;console.warn('Panel hari ini belum tersedia',error);throw error;});
  };
  for(const button of document.querySelectorAll('[data-daily]'))button.onclick=()=>{
    wantToday().then(panel=>panel.open(),()=>toast('Panel belum bisa dimuat. Periksa koneksi, lalu coba lagi.'));
  };
  createAbout({onOpen:()=>{explore.close();guide.end();},guide:guide.open,go(v){explore.exit();move(vista(...v));}});
  function accept(challenge){
    guide.end();
    games.invite(challenge);
    // A reload later on should not bring the challenge back.
    history.replaceState(null,'',location.pathname+location.search);
  }
  if(invited)ready.then(()=>{toast('Tantangan siap',1200);accept(invited);});
  // #tour=candi opens a themed tour. The panel sorts out unknown names.
  function openTheme(){
    const id=/^#tour=([a-z-]{2,20})$/.exec(location.hash)?.[1];
    if(!id)return false;
    guide.end();
    games.themes(id);
    history.replaceState(null,'',location.pathname+location.search);
    return true;
  }
  ready.then(openTheme);
  function openShared(v){
    if(v.minutes!==undefined)minutes=v.minutes;
    if(v.weather)document.querySelector('#weather [data-mode="'+v.weather+'"]').click();
  }
  openShared(asked);
  addEventListener('hashchange',()=>{
    const challenge=decodeChallenge(location.hash);
    if(challenge){explore.exit();accept(challenge);return;}
    if(/^#tour=/.test(location.hash)){explore.exit();openTheme();return;}
    const v=decodeView(location.hash),wanted=news(location.hash);
    if(wanted.hide)hideParts(wanted.hide);
    if(wanted.language)changeLanguage(wanted.language);
    openShared(wanted);
    if(!v||!wanted.view)return;
    explore.exit();
    move(sharedView(v));
  });
  const locate=$('myLocation');
  locate.onclick=async()=>{
    if(locate.disabled)return;
    if(!navigator.geolocation){
      toast('Lokasi tidak tersedia. Gunakan HTTPS dan periksa pengaturan browser.',5000);
      return;
    }
    locate.disabled=true;
    locate.setAttribute('aria-busy','true');
    try{
      const {coords}=await new Promise((resolve,reject)=>
        navigator.geolocation.getCurrentPosition(resolve,reject,{enableHighAccuracy:true,timeout:15000}));
      const p=at(coords.longitude,coords.latitude);
      // The first map is interactive before the other islands finish loading.
      if(!onLand(p)){
        await extended;
        if(!onLand(p)){
          toast(overviews?'Lokasi Anda di luar cakupan peta.':'Peta belum tersedia. Periksa koneksi dan coba lagi.',4500);
          return;
        }
      }
      explore.exit();
      move(vista(p.x,p.z,Math.min(2400,Math.max(350,coords.accuracy*3)),0,65,0,false));
    }catch(error){
      if(error.code===1)toast('Izinkan akses lokasi di pengaturan situs, lalu coba lagi.',5000);
      else if(error.code===3)toast('Pencarian lokasi terlalu lama. Coba lagi.',4000);
      else toast('Lokasi tidak ditemukan. Aktifkan layanan lokasi dan coba lagi.',4500);
    }finally{
      locate.disabled=false;
      locate.removeAttribute('aria-busy');
    }
  };
  $('home').onclick = () => move(homeView());
  $('hi').onclick = () => move(thamrin());
  $('overview').onclick = () => move(overview());
  $('region').onchange = e => {
    const id = e.target.value;
    if (!id) return;
    const preset=destinations.jumps.get(id),summit=mountainView(id);
    if(preset?.event){
      if(state.mode||state.route)$('exitTransit').click();
      state.events.open(preset.event);
      return;
    }
    if(id==='cgk')cgk.show();
    state.preview=preset?.scene;
    if(state.preview){
      minutes=preset.h*60;
      if(state.preview==='jumat')document.querySelector('#days [data-mode="friday"]').click();
      if(['school','lunch','officeIn','officeOut','campusOut'].includes(state.preview))document.querySelector('#days [data-mode="work"]').click();
      document.querySelector('#speeds [data-speed="1"]').click();
    }
    if(preset?.flood){
      document.querySelector('#weather [data-mode="storm"]').click();
      G.uFlood.value=1;
    }
    if(preset?.smog){
      minutes=440;
      document.querySelector('#weather [data-mode="smog"]').click();
    }
    preset?.onVisit?.();
    if(id==='helicopter'||id==='helipad'){
      helicopter.replay(id==='helipad');
      watchHelicopter();
    }
    else if (preset?.boarding) {
      const day=calendarDays(state.day,false,transit.data.holidays)[0];
      const trip=boardingTarget(transit.data,preset.boarding,day,minutes*60);
      if(!trip)return;
      if(state.mode||state.route)$('exitTransit').click();
      minutes=(trip.start-2.2)/60;
      document.querySelector('#speeds [data-speed="1"]').click();
      // Keep the platform cutaway visible on tall, narrow phones.
      trip.view[2]=Math.min(44,trip.view[2]*Math.max(1,1.35/camera.aspect));
      move(vista(...trip.view,false));
    }
    else if (preset?.follow) {
      updateSites(0,preset);
      move(vista(...preset.view));
      fly.follow=preset.follow;
      fly.strip=preset.strip;
      fly.elapsed=0;
    }
    else if (summit) move(vista(...summit));
    else if (regionView(id)) {
      // A tall screen shows a long region from end to end when it lies on its side.
      const {x,z,height,width,bearing=0,elevation}=regionView(id,camera.aspect<1);
      move(vista(x,z,Math.max(height,width/camera.aspect),bearing,elevation,0,false));
    }
    else if (id === 'tangkuban') move(vista(85900,63500,Math.max(3900,5900/camera.aspect),18,24,260,false));
    else if (id === 'cikalong') move(vista(66900,67050,900,-24,30,20));
    else if (id === 'main') move(overview());
    else if (id === 'hi') move(thamrin());
    else if (camera.aspect<.85 && destinations.jumps.get(id)?.portrait) {
      move(vista(...destinations.jumps.get(id).portrait));
    }
    else if (icons[id] || venueViews[id] || destinations.jumps.has(id)) {
      const [x,z,height,bearing,elevation,y]=icons[id]?.view ?? venueViews[id] ?? destinations.jumps.get(id).view;
      // Leave clearance for the two-row dock on compact screens.
      move(vista(x,z,height*(size.w<=980?1.16:1),bearing,elevation,y));
    }
    else if (pedestrianViews[id]) move(vista(...pedestrianViews[id],false));
    else if (id === 'pgn') move(vista(-2197,-2386,128,20,26,17));
    else if (id === 'pusat') move(homeView());
    else if (id === 'utara') {
      // Frame the coast along the long edge of the screen.
      move(camera.aspect<.85 ? vista(210,-6280,2250,-72,51,0,false) :
        vista(540,-6400,clamp(2850/camera.aspect,1040,3100),-9,47,0,false));
    }
    else {
      const [lon,lat,size] = regionalAreas[id]?.slice(1) ?? areas[id];
      const p = at(lon,lat);
      move(vista(p.x,p.z,size,31,41));
    }
    e.target.value = '';
  };
  controls.addEventListener('start', () => { manualCamera(); glide.stop(); interacting = true; });
  controls.addEventListener('end', () => { interacting = false; });
  setupRotation(canvas,controls,()=>{manualCamera();glide.stop();});
  const areasForHud = labels.slice();
  for(const m of mountains)areasForHud.push(['Gunung '+m.name,new THREE.Vector3(m.x,m.rise,-m.n)]);
  areasForHud.push(['Jakarta Utara · Ancol',new THREE.Vector3(540,0,-6400)]);
  areasForHud.push(['Jakarta Utara · Ancol',new THREE.Vector3(210,0,-6280)]);
  for (const option of $('region').options) {
    const preset = icons[option.value]?.view ?? venueViews[option.value] ?? pedestrianViews[option.value] ?? destinations.jumps.get(option.value)?.view;
    if (preset && !destinations.jumps.get(option.value)?.scene && !destinations.jumps.get(option.value)?.event && !destinations.jumps.get(option.value)?.flood && option.value!=='monas') areasForHud.push([option.text,new THREE.Vector3(preset[0],0,preset[1])]);
  }
  updateMap = navigation({ ...region, roads:D.roads, inPoly }, areasForHud, controls, state,
    p => (LAT0 - p.z / KY).toFixed(5) + '°  ' + (LON0 + p.x / KX).toFixed(5) + '°',
    (p,drag) => {
      if(!drag)return flyTo(p,Math.min(2400,viewDistance()));
      manualCamera();
      glide.stop();
      transit.track(null);
      camera.position.sub(controls.target).add(p);
      controls.target.copy(p);
    });
}

// ------------------------------------------------------------------ loop
const fpsEl = $('fps');
let last = performance.now(), fN = 0, fT = 0;
let displayedMinute=-1, displayedSecond=-1, shadowTime=-Infinity, nextFrame=0;
function shadowCam(now,riding) {
  // While driving or flying something enters the view in almost every frame.
  if(!shadows || (eco || riding) && now-shadowTime<(eco ? 180 : 120))return;
  // kotak bayangan mengikuti area yang sedang dilihat; peta hanya dirender ulang bila perlu
  const dist = viewDistance(), R = clamp(dist * (realistic ? .84 : .56) * Math.max(1, camera.aspect / 1.55), 260, riding ? 700 : 7000);
  const key = [Math.round(controls.target.x / (R * .1)), Math.round(controls.target.z / (R * .1)), Math.round(Math.log(R) * 8), Math.round(minutes / 4), sun.castShadow, tall.scale.y].join();
  if (key === lastShadow) return;
  shadowTime=now;
  lastShadow = key;
  const c = sun.shadow.camera;
  c.left = -R; c.right = R; c.top = R; c.bottom = -R; c.near = 100; c.far = 14000;
  c.updateProjectionMatrix();
  renderer.shadowMap.needsUpdate = true;
}
// The camera turns about its target on level ground. Where a slope would hide
// the target the picture is taken by this one, further up.
const above=new THREE.PerspectiveCamera(),raised={by:0,at:0,aim:new THREE.Vector3()};
function overSlopes(now) {
  const sunk=buried(controls.target);
  const want=sunk+clearance(camera.position,controls.target,sunk),pace=1-Math.exp(-Math.min(200,now-raised.at)/120);
  raised.at=now;
  raised.by=want>raised.by*1.6+40 ? want : raised.by+(want-raised.by)*pace;
  if(raised.by<.05)return camera;
  above.copy(camera,false);
  above.position.y+=raised.by;
  above.lookAt(raised.aim.copy(controls.target).setY(controls.target.y+Math.min(sunk,raised.by)));
  return above;
}
const flashFog = new THREE.Color('#b9c6ea'), lerp = THREE.MathUtils.lerp;
const lastView = {active:camera, height:1};
function prepareView(now,lens,reading,storm,cover=0,haze=0,flash=0) {
  if(leaflet)leaflet.position();
  else if(!lens)controls.update();
  lookFrom(lens?.position ?? controls.target);
  const dist = camera.position.distanceTo(controls.target);
  camera.near = Math.max(3, dist * .19); camera.far = dist * 6 + 20000; camera.updateProjectionMatrix();
  scene.fog.near = reading?.fog ? dist*.9 : dist*1.4+2000;
  scene.fog.far = reading?.fog ? dist*1.5+800 : dist*4+16000;
  if(fly?.flight?.intercity)scene.fog.far+=controls.target.y*2;
  if(haze){
    scene.fog.near=lerp(scene.fog.near,dist*.5,haze);
    scene.fog.far=lerp(scene.fog.far,dist*2+750,haze);
  }
  applyTime(cover,haze);
  G.uFine.value=rich()&&resolution>.8?1:0;
  if(rich()){
    // The sky lights the walls from all sides now, so the flat fill can go down.
    const day=1-G.uNight.value;
    skylight.update(.30+.28*day);
    hemi.intensity*=1-.34*day;
    sun.intensity*=1+.22*day;
    if(realistic&&!lens&&!reading?.fog&&!haze){
      scene.fog.near=dist*.75+150;
      scene.fog.far=dist*3.2+11000;
    }
  } else skylight.update(0);
  if (storm) { sun.intensity *= .32; hemi.intensity *= .56; }
  // The flash lights everything from the clouds, also between two minutes.
  G.uFlash.value = flash;
  hemi.intensity += 2.6*flash; sun.intensity += .9*flash;
  scene.fog.color.copy(G.uHorizon.value).lerp(flashFog,.35*flash);

  G.uTime.value = now / 1000;
  // The sea follows the view in the steps of its origin, so waves stay put. The
  // depth buffer needs more than 5 m between land and sea from very high up.
  const centre=lens?.position ?? controls.target;
  sea?.position.set(home(centre.x),-5-clamp((dist-60000)*1e-4,0,120)-Math.max(0,dist-2e6)*4e-5,home(centre.z));
  const active = lens ?? (leaflet || state.ortho ? ortho : overSlopes(now));
  sky.position.copy((state.ortho&&!lens?camera:active).position); sky.scale.setScalar((lens??camera).far * .9);
  if(lens){scene.fog.near=reading?.fog?45:lens.far*.36;scene.fog.far=reading?.fog?280:lens.far*.98;
    if(haze){scene.fog.near=lerp(scene.fog.near,30,haze);scene.fog.far=lerp(scene.fog.far,Math.max(620,lens.position.y*5),haze);}}
  if(!reading?.fog&&(lens||dist<60000)){
    const mist=THREE.MathUtils.smoothstep(relief.base,350,2200)*cover;
    scene.fog.near*=1-.48*mist;
    scene.fog.far*=1-.61*mist;
  }
  const height = leaflet?.height || (lens ? Math.max(35,lens.position.y*1.8) : dist * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  if (leaflet?.height) leaflet.project(ortho);
  else if (!lens && (leaflet || state.ortho)) {
    ortho.position.copy(camera.position);
    ortho.quaternion.copy(camera.quaternion);
    ortho.top = height / 2; ortho.bottom = -ortho.top;
    ortho.right = ortho.top * camera.aspect; ortho.left = -ortho.right;
    ortho.far = camera.far; ortho.updateProjectionMatrix();
  }
  const changed=viewport.sync(active,tall.scale.y,height,eco,mats.street.opacity>0,!!lens);
  lastView.active=active;lastView.height=height;
  return {active,height,changed};
}

const focusAxis = new THREE.Vector3(), focusOffset = new THREE.Vector3();
const [bromoX,bromoZ]=mountainView('bromo');
function drawScene(now,active,height,lens) {
  // The shadow map belongs to the origin it was drawn from.
  const at = lens?.position ?? controls.target;
  if (originMoved(at)) renderer.shadowMap.needsUpdate = true;
  shadowCam(now,!!lens);
  const focus = photo?.point ? active.getWorldDirection(focusAxis).dot(focusOffset.copy(photo.point).sub(active.position)) :
    camera.position.distanceTo(controls.target);
  // Count the scene and the post-processing pass together.
  const info=renderer.info,automaticReset=info.autoReset;
  info.autoReset=false;
  info.reset();
  try{drawNearby(scene,active,at,()=>{drawRelief();paintScene(active,height,lens,focus);});}
  finally{info.autoReset=automaticReset;}
}
function paintScene(active,height,lens,focus) {
  const night = G.uNight.value;
  const real = realistic && rich() && !photo?.active, lit = tiltOn || real || !!photo?.active;
  if (!lens && finish && (lit || night > .05)) {
    finish.look(real);
    finish.uniforms.uHaze.value.set(scene.fog.near,scene.fog.far);
    finish.uniforms.uPhoto.value=photo?.active?1:0;
    renderer.setRenderTarget(finish.target);
    renderer.render(scene, active);
    // Keep distant summits in focus in the panoramas above the caldera.
    const distance=Math.hypot(controls.target.x-bromoX,controls.target.z-bromoZ);
    const blur=1-.88*THREE.MathUtils.smoothstep(height,3500,7500)*(1-THREE.MathUtils.smoothstep(distance,1500,5500));
    finish.draw(active, focus, height, night, lit ? 1 : 0, photo?.active ? photo.blur : fly?.flight?.intercity ? blur*(1-THREE.MathUtils.smoothstep(controls.target.y,100,1600)) : blur);
  } else if (!phone) finish.drawPlain(scene, active);
  else {
    renderer.setRenderTarget(null);
    renderer.render(scene, active);
  }
}

// The map can be moved while it is being built. Everything that is ready is on
// screen, new objects are spread over the frames. A slow graphics card draws
// less often, so that most of the time goes to the building itself.
let building = true, drawnLayers = 0, detailed = false;
const previewAt=performance.now()+350;
const drawing = {from:-Infinity, cost:0, due:true, open:false, now:false};
// Put what was just made on screen before the next long step.
async function show() {
  drawing.now = true;
  // Go on right after that frame, not only when the next one is due.
  await raf(); await new Promise(done => setTimeout(done));
}
function drawMap(now) {
  if (!building) return;
  requestAnimationFrame(drawMap);
  // The next frame only comes when the last picture is finished.
  if (drawing.open) {
    drawing.cost=Math.min(1500,performance.now()-drawing.from);
    drawing.open=false;
    // Include the frames already drawn before the controls become available.
    const quality=automatic(drawing.cost,phone&&eco&&!document.hidden);
    if(quality!==resolution){resolution=quality;sizeAll();}
  }
  const {active,height,changed}=prepareView(now);
  const refresh = changed || viewport.waiting || drawnLayers !== viewport.layers.length;
  drawnLayers = viewport.layers.length;
  if (refresh && viewport.update(viewport,performance.now()+(drawing.now ? 32 : 12))) lastShadow=null;
  updateDetails?.(controls.target,viewport,refresh || !detailed);
  detailed = !!updateDetails;
  if (changed || lastShadow === null) drawing.due = true;
  // Avoid compiling a temporary grass-only scene on a fast connection.
  // A slow network still gets a preview, and dragging always takes priority.
  if(!drawnLayers && !drawing.now && !interacting && now<previewAt)return;
  if (!drawing.due || !interacting && !drawing.now && performance.now() - drawing.from < drawing.cost * 3) return;
  drawing.now = false;
  drawing.from = performance.now(); drawing.due = false; drawing.open = true;
  drawScene(now,active,height);
  delete document.documentElement.dataset.blank;
}

const heliScreen=new THREE.Vector3();
const heliButton=$('heliWatch'),heliTitle=heliButton.querySelector('span'),heliAction=heliButton.querySelector('strong');
function helicopterLabel(active,height,lens){
  const {hudScale}=size;
  const following=!!fly?.helicopter;
  if(!following&&(helicopter.ended||!showLabels||lens||fly||transit.state.tracked||transit.state.mode||height>3000)){
    if(!heliButton.hidden)heliButton.hidden=true;
    return;
  }
  projectOn(heliScreen.copy(helicopter.position),active);
  const x=following?size.w/2:(1+heliScreen.x)*size.w/2;
  const y=following?98:(1-heliScreen.y)*size.h/2-19*hudScale-4*size.h/height;
  const hidden=!following&&(Math.abs(heliScreen.z)>1||x<70||x>size.w-70||y<76||(y<175*hudScale&&x>size.w-145*hudScale)||y>size.h-150);
  if(heliButton.hidden!==hidden)heliButton.hidden=hidden;
  if(hidden)return;
  heliButton.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%) scale('+hudScale+')';
  const title=following?helicopter.phase:'Helikopter';
  if(heliTitle.textContent!==title)heliTitle.textContent=title;
  if(heliButton.classList.contains('following')!==following){
    heliButton.classList.toggle('following',following);
    heliAction.textContent=following?'Lepas ×':'Ikuti';
    heliButton.title=following?'Berhenti mengikuti helikopter (Esc)':'Ikuti helikopter dari Monas ke Bundaran HI';
  }
}

// Steps for a video that is drawn one frame at a time. Its clock moves a fixed
// amount per frame and stands still while tiles in view are loading.
let steps = null;
function stepClock(clip) {
  steps ??= {now:last, date:Date.now(), since:performance.now(), hold:true, late:false};
  const ms = steps.hold ? 0 : 1000 / clip.fps;
  steps.now += ms; steps.date += ms;
  return ms;
}
// True when this frame is complete. Give up on a slow tile after four seconds.
function stepDone() {
  const waiting = loading(), time = performance.now();
  if (!waiting) steps.late = false;
  else if (!steps.late && time - steps.since > 4000) steps.late = true;
  steps.hold = waiting && !steps.late;
  if (!steps.hold) steps.since = time;
  return !steps.hold;
}

function displayClock(minutes){
  const m = Math.floor(minutes);
  if(m!==displayedMinute){
    displayedMinute=m;
    $('clockMinute').textContent = String((m / 60) | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    $('time').value=m;
  }
  const second=Math.floor(minutes*60)%60;
  if(second!==displayedSecond){
    displayedSecond=second;
    $('clockSeconds').textContent=String(second).padStart(2,'0');
  }
}

function loop(now, first=false) {
  requestAnimationFrame(loop);
  const clip = tour?.clip;
  if (clip?.full) return;
  if (steps && !clip) { steps = null; last = now; }
  const ms = clip ? stepClock(clip) : now - last;
  if (clip) now = steps.now;
  // Carry over vsync jitter instead of skipping another full refresh on a
  // late frame.
  if (eco && !clip && now < nextFrame-1) return;
  nextFrame=eco && !clip ? Math.max(now-8,nextFrame)+1000/30 : 0;
  last = now;
  const dt = Math.min(ms / 1000, .1);
  // The moment of this frame, not of this line, or the trains would jerk.
  const time=clip ? steps.date : Date.now()-Math.max(0,performance.now()-now);
  if (state.clock === 'live') minutes = (time / 60000 + 420) % 1440;
  if (state.clock === 'play') minutes = (minutes + state.speed * ms / 60000) % 1440;
  if(explore.mode==='film')explore.update(dt);
  frameTime=time;
  offset=zoneAt(controls.target.x,controls.target.z);
  localMinutes=shiftMinutes(minutes,offset);
  const reading = localWeather(state.weather==='realtime' && state.weatherSource,
    LAT0-controls.target.z/KY,LON0+controls.target.x/KX,minutes,state.clock==='live',time);
  // From high up the island has its own clouds everywhere, not those of one place.
  const wide=today?.far>.5&&state.weather==='realtime';
  const {mode:weather,wet,cloud,haze=0}=wide?{mode:'sun',wet:false,cloud:.12}:sceneWeather(state.weather,localMinutes,reading);
  const storm = weather === 'storm';
  G.uFlood.value=runoff(G.uFlood.value,storm||reading?.drops>1,dt);
  raining = rain.visible = wet;
  G.uSurfaceWater.value=drying(G.uSurfaceWater.value,wet,dt,G.uSunAmt.value);
  rainSlow = storm ? .32 : raining ? .55 : 1;
  const wind = Number.isFinite(reading?.wind) ? clamp(reading.wind/12,0,3) : storm ? 3 : 1;
  G.uWind.value = state.wind ? wind : 0;
  const day=updateDay(state.day,localMinutes,transit.data.holidays,time,offset);
  transit.setClock(minutes,state.day,state.clock==='live'&&state.day==='today',time);
  const lens=explore.mode==='film'?undefined:explore.update(dt);
  speedTest?.frame(ms,now);
  helicopter.update(dt);
  if(!updateTransport && !retryTransport && loadTransport){
    const {x,z}=controls.target;
    if(x>45000||x< -85000||Math.hypot(x+20060,z+7310)<13000||Math.hypot(x-6228,z-9426)<9000)loadTransport();
  }
  updateTransport?.(minutes,controls.target);
  if(fly?.flight?.routeId!=='air:cgk')cgk.release();
  cgk.update(controls.target,minutes,time,fly?.strip||games?.mode==='pilot');
  if(transit.state.tracked) {
    const p=transit.locate(transit.state.tracked);
    const target=fly?.t1 ?? controls.target;
    const offset=new THREE.Vector3(p.x,p.y,-p.n).sub(target);
    target.add(offset);
    (fly?.p1 ?? camera.position).add(offset);
  }
  if (fly) {
    if(fly.follow){
      fly.elapsed+=dt;
      if(fly.manual){
        // OrbitControls and the zoom buttons change the live offset. Preserve
        // it instead of restoring the preset on every simulation frame.
        fly.p1.subVectors(camera.position,controls.target).add(fly.t1);
        fly.t=1;
      }
      const delta=fly.follow(fly.elapsed).sub(fly.t1);
      fly.t1.add(delta);
      fly.p1.add(delta);
    }
    fly.t = Math.min(1, fly.t + dt / (fly.duration??1.6)); const k = fly.t * fly.t * (3 - 2 * fly.t);
    controls.target.lerpVectors(fly.t0, fly.t1, k); camera.position.lerpVectors(fly.p0, fly.p1, k);
    if (fly.t >= 1 && !fly.aircraft && !fly.ferry && (fly.helicopter?helicopter.ended:!fly.follow||fly.elapsed>=16)) fly = null;
  }
  // Any other movement of the camera takes over from the buttons.
  vehicleOrbit(!!(transit.state.tracked||fly?.aircraft));
  if((fly&&!fly.manual)||lens||clip)glide.stop();
  else if(glide.step(dt,arm.subVectors(camera.position,controls.target),YA,controls.minDistance,controls.maxDistance))
    camera.position.addVectors(controls.target,arm);
  const liveMap=!clip&&!fineScale&&!photo?.active&&!document.hidden;
  const quality=automatic(ms,phone&&eco&&liveMap)*adaptiveMap(ms,liveMap&&!lens&&!(phone&&eco));
  const rangeChanged=viewport.range!==quality;
  viewport.range=quality;
  const share=quality*(eco ? easeSaving : easeDesktop)(ms,!!lens && !clip && !document.hidden);
  if(share!==resolution){resolution=share;sizeAll();}
  const flash=lightning.update(dt,storm,{camera:lens??camera,target:controls.target,street:!!lens,
    height:lens?0:lastView.height},cityAudio.thunder);
  const {active,height,changed:cameraChanged}=prepareView(now,lens,reading,storm,cloud,haze,flash);
  clouds.update(active,height,cloud,storm,dt);
  if(state.weather==='realtime'&&!today)wantToday?.().catch(()=>{});
  if(today){
    const at=midnightOf(time)+minutes*60000;
    today.update(dt,{height,pixels:size.h,ratio:renderer.getPixelRatio(),time:at,live:state.weather==='realtime'});
    seaLevel(today.tide(LAT0-controls.target.z/KY,LON0+controls.target.x/KX,at));
  }
  updateNature?.(dt,controls.target,height,localMinutes/60,G.uNight.value,eco);
  cgk.camera(active);
  // Lapisan simulasi yang baru ditambahkan juga perlu sinkronisasi awal.
  const changed=first || cameraChanged || rangeChanged;
  // A video waits for everything, live views spread new objects over frames.
  const due=clip ? Infinity : performance.now()+(lens ? ridingShare : frameShare(ms));
  if((changed || transit.state.dirty || viewport.waiting) && viewport.update(viewport,due))lastShadow=null;
  transit.state.dirty=false;
  const traveling=fly && fly.t<.85;
  const defer=phone && eco && (interacting || traveling || glide.moving);
  overviews?.(controls.target,height*Math.max(1,camera.aspect),fly?.t1);
  if(!corridorsPending&&controls.target.x>48000&&height<14000)loadCorridors();
  updateRelief?.(controls.target,height*Math.max(1,camera.aspect));
  updateCover?.(controls.target,height*Math.max(1,camera.aspect));
  const tilesChanged=districts(viewport,controls.target,changed,traveling || defer,due);
  if(tilesChanged)lastShadow=null;
  if(updateInfra?.(viewport,controls.target,changed,due,fly?.t1))lastShadow=null;
  updateDetails(controls.target,viewport,changed,defer);
  const sound=cityAudio.sample();
  controlsRoad.begin(minutes*60,transit.running);
  state.events.update(active,viewport,dt*activitySpeed,{minutes,night:G.uNight.value,boom:cityAudio.boom,drum:cityAudio.drum,bell:cityAudio.bell,power:cityAudio.power,port:cityAudio.port,play:cityAudio.play});
  state.events.drill=disaster?.update(dt,raining,G.uWind.value);
  const vehicles=traffic.update(viewport,changed,controls.target,dt*activitySpeed,density,localMinutes/60,day,rainSlow,transit,sound,state.events,pedestrianDensity,G.uFlood.value,state.clock==="live"?null:state.preview);
  controlsRoad.end(dt,localMinutes/60);
  showFlow(dt,height);
  updateSites(dt,null,fly?.strip);
  updateFerry(minutes);
  state.followingFerry=fly?.ferry;
  if (sound) cityAudio.update(sound,weather,localMinutes/60,height,reading?.drops);
  updatePedestrians(viewport,changed||tilesChanged,dt*activitySpeed,localMinutes/60,day,weather,pedestrianDensity,state.events);
  if(!$('options').hidden) $('vehicleCount').textContent=vehicles.toLocaleString(document.documentElement.lang==='en'?'en-GB':'id-ID');
  if (raining) updateRain(now / (storm ? 580 : 1000),storm,reading?.drops,lens);
  interact.update(dt,active);
  props.update(dt);
  const shake=disaster?.shake()||0;
  if(shake)active.position.x+=shake;
  try{drawScene(now,active,height,lens);}
  finally{if(shake){active.position.x-=shake;active.updateMatrixWorld();}}
  if (!clip || stepDone()) tour.capture();
  updateLogo(viewport.waiting||loading(),performance.now());
  updateMap(active, height);
  updateLabels(viewport,changed||tilesChanged,showLabels,state.events);
  captureActivity?.();
  helicopterLabel(active,height,lens);
  if(!$('daySheet').hidden){
    const visit=$('worldVisit');
    const id=worldActivity(minutes/60,state.events.active,day);
    const place=id&&destinations.jumps.get(id);
    visit.hidden=!place;
    if(place&&visit.dataset.place!==id){
      visit.dataset.place=id;
      visit.querySelector('span').textContent='Lihat · '+place.name;
    }
  }
  displayClock(localMinutes);
  const zone=zoneName(offset);
  if($('clockZone').textContent!==zone)$('clockZone').textContent=zone;
  const phase=reading?.name==='Gerimis' ? 'Gerimis' : storm ? 'Badai' : raining ? 'Hujan' :
    haze ? 'Polusi' : weather==='cloud' ? 'Berawan' : phaseAt(localMinutes / 60);
  if($('phase').textContent!==phase)$('phase').textContent=phase;
  // No figure for Realtime: the providers do not report the air quality.
  const air=state.weather==='realtime'?null:airQuality(weather,localMinutes);
  showAir(air,height);
  const airText=weather==='smog'?`ISPU ${air.value} · ${air.name.toLowerCase()} · PM2,5 ${air.dust} µg/m³ (angka simulasi)`:'';
  if($('airQuality').textContent!==airText){$('airQuality').textContent=airText;$('airQuality').hidden=!airText;}
  fN++; fT += ms;
  if (fT > 500) {
    fpsEl.textContent = Math.round(fN * 1000 / fT) + ' fps';
    if(!$('options').hidden&&$('renderStats').open){
      const {render,memory}=renderer.info;
      const heap=performance.memory?.usedJSHeapSize;
      const en=document.documentElement.lang==='en';
      const tiles=districts.resident?.();
      $('frameStats').textContent=[fpsEl.textContent,(fT/fN).toFixed(1)+' ms',
        Math.round(resolution*100)+'%',render.calls+' draw calls',
        render.triangles.toLocaleString(en?'en':'id')+(en?' triangles':' segitiga'),
        memory.geometries+(en?' geometries':' geometri'),memory.textures+(en?' textures':' tekstur'),
        tiles!=null&&tiles+(en?' tiles':' petak'),heap&&'JS '+Math.round(heap/1048576)+' MiB'].filter(Boolean).join(' \u00b7 ');
    }
    fN = 0; fT = 0;
  }
}

// Lines of the exodus on the map from far away, with a note that they are made up.
let flowMap;
function showFlow(dt,height){
  const flow=state.events.flow;
  if(!flow&&!flowMap)return;
  if(flow&&!flowMap){flowMap=flow.ways.flowLines();world.add(flowMap.mesh);}
  const shown=flowMap.update(dt,{height,pixels:size.h,hour:minutes/60,back:flow?.back,on:!!flow});
  if($('flowNote').hidden===shown)$('flowNote').hidden=!shown;
  if(shown&&$('flowWay').dataset.back!==String(!!flow.back)){
    $('flowWay').dataset.back=String(!!flow.back);
    $('flowWay').textContent=flow.back?'Arus balik':'Arus mudik';
  }
}

function countCity() {
  const roadCount = D.roads.length+moreRoads+region.tiles.reduce((n,t)=>n+t.roads,0);
  $('stats').innerHTML = `<div><b>${B_COUNT.toLocaleString(document.documentElement.lang==='en'?'en-GB':'id-ID')}</b>gedung</div><div><b>${roadCount.toLocaleString(document.documentElement.lang==='en'?'en-GB':'id-ID')}</b>ruas jalan</div><div><span id="vehicleCount">${$('vehicleCount')?.textContent??0}</span>kendaraan terlihat</div>`;
}

holdFleets();
let extended;
export const ready = build().finally(() => { building=false; }).then(async () => {
  ui();
  countCity();
  changeLanguage = await setupLanguage(asked.language);
  last=performance.now();
  loop(await raf(), true);
  // What the first picture can do without comes in steps, with frames in between.
  extended=(async()=>{
    await raf(); await raf();
    open();
    await releaseFleets(raf);
    await extendMap();
  })().catch(error=>console.warn('Wilayah di luar peta pertama belum tersedia',error));
});
createInstall($('install'),ready);
