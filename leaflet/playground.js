import {setupLanguage} from './language.js';
import {rendererControls} from './renderer.js';
import {mapControls} from './controls.js';
import places from '../assets/modules/leaflet-places.js';

const $=selector=>document.querySelector(selector);
const switches={
  buildings:['Bangunan','Buildings'],landmarks:['Landmark','Landmarks'],
  roads:['Jalan','Roads'],trees:['Pohon','Trees'],traffic:['Kendaraan','Traffic'],
  trains:['Kereta','Trains'],buses:['Bus terjadwal','Scheduled buses'],
  streetFurniture:['Fasilitas jalan','Street furniture'],lighting:['Lampu malam','Night lighting'],
  pedestrians:['Pejalan kaki','Pedestrians'],terrain:['Relief','Terrain'],shadows:['Bayangan','Shadows']
};
for(const [key,[id,en]] of Object.entries(switches)){
  const label=document.createElement('label'),text=document.createElement('span'),input=document.createElement('input');
  label.className='toggle';
  text.textContent=id;
  text.dataset.en=en;
  input.type='checkbox';
  input.id=key;
  label.append(text,input);
  $('#layers').append(label);
}

const bounds=[[-11.2,94.5],[6.3,141.1]];
const mapOptions={minZoom:6,maxZoom:20,maxBounds:bounds};
const query=new URLSearchParams(location.search);
function locationFrom(key){
  const value=query.get(key);
  if(!/^-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?$/.test(value))return;
  const pair=value.split(',').map(Number);
  if(L.latLngBounds(bounds).contains(pair))return pair;
}
const start=locationFrom('center'),zoom=Number(query.get('zoom'));
const map=L.map('map',{...mapOptions,zoomControl:false}).setView(start??places[0].slice(1,3),
  Number.isInteger(zoom)&&zoom>=6&&zoom<=20?zoom:places[0][3]);
L.control.zoom({position:'topright'}).addTo(map);
new ResizeObserver(()=>map.invalidateSize({pan:true,animate:false})).observe($('#map'));
const renderer=rendererControls(map);
const search=$('#search'),results=$('#results'),pin=$('#pin');
const marker=L.marker(map.getCenter(),{draggable:true}).addTo(map);
const coordinates=({lat,lng})=>[+lat.toFixed(7),+lng.toFixed(7)];
let english=false;
const translate=(id,en)=>english?en:id;

function updateView(){
  $('#coords').textContent=coordinates(map.getCenter()).join(', ');
  $('#zoom').value=map.getZoom();
  $('#zoom + output').value=map.getZoom();
}
map.on('move',updateView);
$('#zoom').oninput=e=>map.setZoom(e.target.valueAsNumber,{animate:false});
function movePin(point){
  marker.setLatLng(point);
  if(pin.checked)marker.addTo(map);
  else marker.remove();
}
pin.onchange=()=>movePin(marker.getLatLng());
function showPin(){search.value=coordinates(marker.getLatLng()).join(', ');}
marker.on('dragend',showPin);
map.on('click',e=>{
  if(!pin.checked)return;
  movePin(e.latlng);
  showPin();
});

let matches=[],active=-1;
function closeResults(){
  results.hidden=true;
  search.setAttribute('aria-expanded','false');
  search.removeAttribute('aria-activedescendant');
}
function selectPlace([name,lat,lng,zoom]){
  closeResults();
  search.value=name;
  map.setView([lat,lng],zoom,{animate:false});
  movePin([lat,lng]);
  updateView();
}
function highlight(i){
  if(!matches.length)return;
  active=(i+matches.length)%matches.length;
  for(const el of results.children)el.setAttribute('aria-selected',el===results.children[active]);
  const selected=results.children[active];
  search.setAttribute('aria-activedescendant',selected.id);
  selected.scrollIntoView({block:'nearest'});
}
function suggest(){
  const q=search.value.toLowerCase().trim();
  const pair=q.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if(pair){
    const point=pair.slice(1).map(Number);
    matches=L.latLngBounds(bounds).contains(point)?[[q,...point,17]]:[];
  }else{
    const words=q.split(/\s+/);
    const score=name=>name===q?0:name.startsWith(q)?1:2;
    matches=places.filter(([name])=>words.every(word=>name.toLowerCase().includes(word)))
      .sort(([a],[b])=>score(a.toLowerCase())-score(b.toLowerCase())).slice(0,10);
  }
  results.replaceChildren();
  search.removeAttribute('aria-activedescendant');
  results.hidden=false;
  search.setAttribute('aria-expanded','true');
  for(const [i,row] of matches.entries()){
    const option=document.createElement('div');
    option.id='place-'+i;
    option.setAttribute('role','option');
    option.textContent=row[0];
    option.onclick=()=>selectPlace(row);
    results.append(option);
  }
  if(!matches.length){
    const empty=document.createElement('div');
    empty.textContent=translate('Lokasi tidak ditemukan','No matching location');
    results.append(empty);
  }
  highlight(0);
}
search.onfocus=()=>search.select();
search.oninput=suggest;
search.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();closeResults();}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    if(results.hidden)suggest();
    else highlight(active+(e.key==='ArrowDown'?1:-1));
  }
  if(e.key==='Enter'&&!results.hidden&&matches.length){e.preventDefault();selectPlace(matches[active]);}
};
results.onmousedown=e=>e.preventDefault();
search.onblur=closeResults;
function resetLocation(){
  pin.checked=true;
  selectPlace(places[0]);
}
$('#reset').onclick=()=>{
  resetLocation();
  renderer.reset();
};
if(start){
  pin.checked=query.get('pin')!=='false';
  movePin(locationFrom('marker')??start);
  showPin();updateView();
}else resetLocation();
mapControls(map);
let clearShare;
$('#share').onclick=async()=>{
  const url=new URL(location.href);
  url.search=new URLSearchParams({...renderer.settings(),center:coordinates(map.getCenter()),
    zoom:map.getZoom(),marker:coordinates(marker.getLatLng()),pin:pin.checked});
  try{
    await navigator.clipboard.writeText(url.href);
    $('#share').textContent=translate('Disalin','Copied');
    clearTimeout(clearShare);
    clearShare=setTimeout(()=>$('#share').textContent=translate('Bagikan','Share'),1800);
  }catch{window.prompt(translate('Salin tautan','Copy link'),url.href);}
};

const dialog=$('dialog'),code=$('code');
function generate(){
  const base=new URL('../',location.href).href;
  const options=renderer.options();
  const center=JSON.stringify(coordinates(map.getCenter()));
  const point=JSON.stringify(coordinates(marker.getLatLng()));
  code.textContent=`<!doctype html>
<html lang="${english?'en':'id'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>INDOMAP · Leaflet</title>
<link rel="stylesheet" href="${base}assets/leaflet/leaflet.css">
<style>body{margin:0}#map{height:100vh;height:100dvh}</style>
</head>
<body>
<div id="map"></div>
<script src="${base}assets/leaflet/leaflet.js"></script>
<script src="${base}leaflet-indomap.js"></script>
<script>
const map = L.map('map', ${JSON.stringify(mapOptions)})
  .setView(${center}, ${map.getZoom()});
const layer = L.indomap(${JSON.stringify(options,null,2)}).addTo(map);${pin.checked?`
L.marker(${point}, {draggable:true}).addTo(map);`:''}
</script>
</body>
</html>`;
}
$('#export').onclick=()=>{
  $('#feedback').textContent='';
  generate();
  dialog.showModal();
};
$('#close').onclick=()=>dialog.close();
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(code.textContent);
    $('#feedback').textContent=translate('Kode disalin','Code copied');
  }catch{
    getSelection().selectAllChildren(code);
    $('#feedback').textContent=translate('Tekan Ctrl+C atau ⌘C untuk menyalin','Press Ctrl+C or ⌘C to copy');
  }
};
$('#download').onclick=()=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([code.textContent],{type:'text/html;charset=utf-8'}));
  a.download='leaflet-indomap.html';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
setupLanguage(lang=>{
  english=lang==='en';
  search.placeholder=translate('Tempat atau lintang, bujur','Place or latitude, longitude');
  marker.options.alt=translate('Penanda lokasi','Location marker');
  if(marker.getElement())marker.getElement().alt=marker.options.alt;
  for(const [key,id,en] of [['in','Perbesar','Zoom in'],['out','Perkecil','Zoom out']]){
    const button=$('.leaflet-control-zoom-'+key);
    button.title=translate(id,en);
    button.setAttribute('aria-label',button.title);
  }
  if(dialog.open)generate();
});
