import {boxRing,instanceBox,extent} from './footprints.js';
import {degrees} from './houses.js';
import audit from './house-audit.json' with {type:'json'};

const types={tongkonan:'Tongkonan',gadang:'Rumah Gadang',krong:'Rumoh Aceh',omo:'Rumah adat Nias',betang:'Rumah Betang'};

export function pickedBuilding(object,index){
  const entry=object.userData.houseInfo?.[index];
  if(!entry){
    if(!object.userData.mode&&object.name!=='buildings')return null;
    const tag=object.userData.tags?.[index];
    return {...instanceBox(object,index),tag,name:tag?.name};
  }
  const {way,x,n,a,w,d,h,form}=entry;
  return {ring:boxRing(x,-n,a,w/2,d/2),h,name:audit[way][0],way,form};
}

export function buildingInfo({ring,h,way,form,tag}){
  const {x,z}=extent(ring),[lon,lat]=degrees(x,-z);
  let area=0;
  for(let j=0,i=ring.length-2;j<ring.length;i=j,j+=2)
    area+=(ring[i]-x)*(ring[j+1]-z)-(ring[j]-x)*(ring[i+1]-z);
  const info={area:Math.round(Math.abs(area)/2),height:Math.round(h*10)/10,lat,lon};
  if(tag)return {...info,...tag,type:tag.kind==='yes'?undefined:tag.kind,url:'https://www.openstreetmap.org/way/'+tag.way};
  if(!way)return info;
  const [name,offset,overlap]=audit[way];
  return {...info,name,type:types[form],offset,overlap,url:'https://www.openstreetmap.org/way/'+way};
}

export function infoLines(info,en=false){
  const {lat,lon,height,area,offset,overlap}=info;
  const lines=[lat.toFixed(6)+', '+lon.toFixed(6),
    (en?'Model footprint ':'Tapak model ')+area+' m² · '+(en?'height ':'tinggi ')+height+' m'];
  if(info.url)lines.push((en?'Overlap with OSM ':'Irisan terhadap gabungan tapak OSM dan model ')+overlap+'%',
    (en?'Center offset ':'Selisih pusat ')+offset+' m',
    en?'Illustrative architecture.':'Arsitektur ilustratif.');
  else lines.push(en?'Model estimate. No matched OSM ID.':'Perkiraan model. Belum ada ID OSM yang dicocokkan.');
  if(info.source){
    if(info.kind&&info.kind!=='yes')lines.push('OSM · building='+info.kind);
    if(info.material)lines.push((en?'Material':'Bahan')+' · '+info.material);
    if(info.roof)lines.push((en?'Roof':'Atap')+' · '+info.roof);
    if(info.floors)lines.push(info.floors+(en?' floors':' lantai'));
    lines.push(info.source==='height'?'OSM ? height':info.source==='building:levels'?
      (en?'Height estimated from floors':'Tinggi diperkirakan dari jumlah lantai'):(en?'Estimated height':'Perkiraan tinggi'));
  }
  return lines.filter(Boolean);
}
