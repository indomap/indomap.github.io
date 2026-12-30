import {siteCatalog} from './models/sites.js';
import * as T from 'three';
import {prepareNetwork,elevation} from './transit.js';
import {buildTransitLayer} from './transit-layer.js';
import {addCentralTracks} from './central-tracks.js';
import {ribbonGeometry,stitchLines} from './ribbons.js';

// Register the diorama's physical railway batches once. Leaflet supplies its
// own view bounds and height field instead of the main scene's relief shader.
export function railNetwork(raw,flyovers=[]){
  const networkData=prepareNetwork(raw,flyovers);
  const {routes,stops}=networkData;
  const stations=siteCatalog(networkData).sites.filter(s=>s.stop&&s.draw);
  const network={
    routes:routes.filter(r=>r.mode!=='kai'),
    stops:Object.fromEntries(Object.entries(stops).filter(([,s])=>s.anchor))
  };
  const batches=[];
  const adapter={scale:1,batch(parent,items,bounds,build,{level}){
    if(!items.length||!level({height:1,scale:1}))return;
    batches.push({items:items.map(row=>({row,box:bounds(row)})),build,level});
  }};
  buildTransitLayer(null,adapter,network,()=>false,{},elevation);
  return {batches,network:networkData,stations};
}

export function railway(group,data,view,quality,w,h){
  const {x,z,height}=view;
  const west=x-w/2,east=x+w/2,north=z-h/2,south=z+h/2;
  const visible=({min,max})=>min.x<=east&&max.x>=west&&min.z<=south&&max.z>=north;
  const rails=(data.core?.rails??[]).filter(({pts})=>{
    for(let i=2;i<pts.length;i+=2){
      if(Math.min(pts[i-2],pts[i])<=east&&Math.max(pts[i-2],pts[i])>=west&&
        Math.min(-pts[i-1],-pts[i+1])<=south&&Math.max(-pts[i-1],-pts[i+1])>=north)return true;
    }
    return false;
  });
  addCentralTracks(rails,(rows,y,material,cast=false)=>{
    const geometry=ribbonGeometry(stitchLines(rows),(a,n)=>y(a,n)+data.height(a,-n),'rail');
    const track=new T.Mesh(geometry,material);
    track.name=cast?'rail-viaduct':'rails';
    track.receiveShadow=true;track.castShadow=cast;
    group.add(track);
  });
  const eco=quality.name==='low',camera={height,scale:1,eco,phone:eco};
  for(const {items,build,level} of data.rail?.batches??[]){
    const mode=level(camera);
    if(!mode)continue;
    const rows=items.filter(item=>visible(item.box)).map(item=>item.row);
    if(!rows.length)continue;
    const part=build(rows,mode);
    part.name='rail-transit';
    part.traverse(o=>{
      if(o.isInstancedMesh){
        const m=o.instanceMatrix.array;
        for(let i=0;i<o.count*16;i+=16)m[i+13]+=data.height(m[i+12]+o.position.x,m[i+14]+o.position.z);
      }else if(o.geometry){
        const p=o.geometry.attributes.position;
        for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+data.height(p.getX(i)+o.position.x,p.getZ(i)+o.position.z));
        o.geometry.computeBoundingSphere();
      }
    });
    group.add(part);
  }
}
