import {walkLines,walkMaterial} from './pavements.js';
import {drape} from './relief.js';
import {furnish} from './leaflet-furniture.js';
import {walkers} from './leaflet-motion.js';
import {railway} from './leaflet-rail.js';
import {parkMaterial} from './diorama-ground.js';
import {buildingGeometry,flatGeometry} from './building-geometry.js';
import {buildingMaterial,groundMaterial,roadMaterial,landOf,texGroundMaterial} from './shaders.js';
import {ribbonGeometry} from './ribbons.js';
import {place} from './origin.js';
import * as T from 'three';
import {roadWidths,riverWidths} from './jakpus.js';

import {batches,structures,decks,streetLife} from './leaflet-street.js';
import {regionalDeck,deckIndex} from './flyovers.js';
import {profile} from './leaflet-performance.js';
import {mappedHouses,lookOf} from './houses.js';
import {tagsFor} from './building-tags.js';
import {localRecords,detailLayer,waterHighlights} from './local-details.js';
import {houseRows,houseLayer} from './models/houses.js';
const paths=new WeakMap(),deckIndexes=new WeakMap(),housePicks=new WeakMap();
const widths=[22,20,16,12,9,6,4.5,4.2,9];

export function release(group){
  group.removeFromParent();
  group.traverse(o=>{
    if(o.isInstancedMesh)o.dispose();
    if(o.userData.sharedTree||o.userData.sharedHouse||o.userData.sharedDetail)return;
    o.geometry?.dispose();
    for(const m of [o.material].flat())if(m){
      m.map?.dispose();
      m.dispose();
    }
  });
}

// Paint the ground in map metres, then sample the same height grid as the buildings.
export function landscape(view,data,options,quality=profile('high',view.pixels.x,{}),night={value:0},previous,library,terrain){
  const detail=view.height<2200&&quality.name!=='low';
  const {x,z,width,height}=view,group=new T.Group();
  // A single diagonal-sized patch covers every heading while the dial moves.
  const diagonal=view.bearing||view.fov?Math.hypot(view.pixels.x,view.pixels.y):0;
  const textureWidth=diagonal||view.pixels.x,textureHeight=diagonal||view.pixels.y;
  const span=view.fov?2.65:1.35;
  const w=width*span*textureWidth/view.pixels.x,h=height*span*textureHeight/view.pixels.y;
  const inside=(a,b,pad=0)=>Math.abs(a-x)<w/2+pad&&Math.abs(b-z)<h/2+pad;
  // Keep the larger ground patch for panning. Tiny street props disappear
  // into the perspective fog well before its edge.
  const nearRadius=Math.hypot(width,height)*.7;
  const near=view.fov?(a,b,pad=0)=>(a-x)**2+(b-z)**2<(nearRadius+pad)**2:inside;
  const canvas=document.createElement('canvas');
  canvas.width=Math.min(3072,Math.ceil(textureWidth*quality.texture));
  canvas.height=Math.min(3072,Math.ceil(textureHeight*quality.texture));
  const ctx=canvas.getContext('2d');
  const masked=terrain&&detail;
  ctx.fillStyle=masked?'#0000ff':'#75b8c2';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.scale(canvas.width/w,canvas.height/h);
  ctx.translate(w/2-x,h/2-z);
  ctx.fillStyle=masked?'#ff0000':'#b8cda6';
  for(const {path,bounds:[a,b,c,d]} of data.land){
    if(a<x+w/2&&c>x-w/2&&b<-z+h/2&&d>-z-h/2)ctx.fill(path);
  }
  if(height>6000){
    // Sample only the visible part of the density and arterial road grids.
    const image=ctx.getImageData(0,0,canvas.width,canvas.height);
    const pixels=image.data;
    for(const {grid:[cols,rows,west,south,step],mask} of data.overview){
      for(let j=0;j<canvas.height;j++){
        const row=Math.floor((-z+h/2-j*h/canvas.height-south)/step);
        if(row<0||row>=rows)continue;
        for(let i=0;i<canvas.width;i++){
          const col=Math.floor((x-w/2+i*w/canvas.width-west)/step);
          if(col<0||col>=cols)continue;
          const at=2*(row*cols+col),k=4*(j*canvas.width+i);
          if(pixels[k]===117)continue;
          const density=options.buildings?mask[at]/255:0,road=mask[at+1];
          pixels[k]=184+50*density;
          pixels[k+1]=205-16*density;
          pixels[k+2]=166+12*density;
          if(road<95){pixels[k]=110;pixels[k+1]=178;pixels[k+2]=190;}
          else if(options.roads&&road>154){pixels[k]=249;pixels[k+1]=229;pixels[k+2]=182;}
        }
      }
    }
    ctx.putImageData(image,0,0);
  }

  function line(pts){
    let path=paths.get(pts);
    if(path)return path;
    path=new Path2D();path.moveTo(pts[0],-pts[1]);
    for(let i=2;i<pts.length;i+=2)path.lineTo(pts[i],-pts[i+1]);
    paths.set(pts,path);
    return path;
  }
  const rows=[],routes=[],bridges=[],sectors=new Map(),lamps=[];
  // Snap geometry batches to the map, independent of the moving ground texture.
  const cell=height<2500?512:2048;
  function bucket(a,b){
    const i=Math.floor(a/cell),j=Math.floor(b/cell),key=i+','+j;
    const cx=(i+.5)*cell,cz=(j+.5)*cell;
    if(!inside(cx,cz,cell/2))return;
    if(!sectors.has(key))sectors.set(key,{cx,cz,buildings:[],trees:[],parcels:[],homes:[]});
    return sectors.get(key);
  }
  const sites=(data.models??[]).filter(m=>m.site).map(m=>m.site);
  const occupied=(a,b,h)=>data.covered?.(a,b)||h<=12&&data.furniture?.occupied(a,-b)||
    sites.some(s=>s.plan?a===s.x&&b===s.z:h<=s.h+5&&s.contains?.(a,b));
  function addBuilding(a,b,u,v,d,angle,tag){
    if(occupied(a,b,v))return;
    if(height>5000&&Math.max(u,d,v)<height/360)return;
    bucket(a,b)?.buildings.push([a,b,u,tag?.height??v,d,angle,tag]);
  }
  function addTree(a,b,k=1){
    if(options.trees&&height<3800)bucket(a,b)?.trees.push([a,b,k]);
  }
  const park=masked?'#00ff00':'#80b275',water=masked?'#0000ff':'#64aebc';
  const fill=(p,color)=>{ctx.fillStyle=color;ctx.fill(line(p));};
  const stroke=(p,color,size)=>{ctx.strokeStyle=color;ctx.lineWidth=size;ctx.stroke(line(p));};
  ctx.lineCap=ctx.lineJoin='round';
  const visibleLine=p=>{
    for(let i=0;i<p.length;i+=2)if(inside(p[i],-p[i+1],350))return true;
    return false;
  };
  for(const tile of data.tiles){
    if(tile.bounds&&height<(detail?1050:450)){
      const records=localRecords(tile.bounds).concat(detail?waterHighlights(tile.water):[])
        .filter(([, ,e,n])=>near(e,-n,90));
      const faces=options.buildings&&detail&&tagsFor(tile.id,tile.blocks);
      if(records.length||faces?.size)group.add(detailLayer(tile,records,widths,{
        tags:faces,look:faces?.size?lookOf(tile):null,
        sea:(e,n)=>data.land.length>0&&!data.land.some(({path,bounds:[l,b,r,t]})=>
          e>=l&&e<=r&&n>=b&&n<=t&&ctx.isPointInPath(path,(e-x+w/2)*canvas.width/w,(-n-z+h/2)*canvas.height/h)),
        height:data.height,blocked:(a,b,h)=>!near(a,b,90)||occupied(a,b,h),roads:!!options.roads,trees:!!options.trees,
        stops:!!options.streetFurniture,water:detail
      }));
    }
    for(const p of tile.green){
      fill(p,park);
      for(let i=0;i<p.length;i+=6)addTree(p[i],-p[i+1]);
    }
    for(const p of tile.water)fill(p,water);
    for(const [i,[cls,p]] of tile.roads.entries())if(visibleLine(p)){
      const grade=data.grades?.[tile.id]?.[i];
      if(grade&&p.length>=4){bridges.push(regionalDeck(p,grade));continue;}
      if(cls===8)stroke(p,water,9);
      else rows.push([p,widths[cls]??5,cls,data.flow?.[tile.id]?.[i]]);
    }
    const b=tile.blocks,tags=options.buildings?tagsFor(tile.id,b):null;
    let special;
    if(options.buildings&&height<1200){
      if(!housePicks.has(b))housePicks.set(b,mappedHouses(tile.id,b));
      const picked=housePicks.get(b).filter(([j])=>{
        const a=tile.x+b[j]/2,c=-tile.y-b[j+1]/2;
        return !occupied(a,c,b[j+5]/10)&&bucket(a,c);
      });
      special=new Set(picked.map(([j])=>j));
      for(const row of houseRows(tile,picked,null))bucket(row[1],-row[2]).homes.push(row);
    }
    if(options.buildings)for(let j=0;j<b.length;j+=6){
      if(special?.has(j))continue;
      const a=tile.x+b[j]/2,c=-tile.y-b[j+1]/2;
      addBuilding(a,c,b[j+2]/4,b[j+5]/10,b[j+3]/4,b[j+4]/1000,tags?.get(j));
    }
  }
  // Split long faces at relief grid boundaries before sampling the height.
  // A single plane across Monas would otherwise sink beneath the lawn.
  function followGround(geometry){
    if(!data.height.key)return geometry;
    drape(geometry);
    const p=geometry.attributes.position,{x,z}=geometry.userData.home;
    for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+data.height(x+p.getX(i),z+p.getZ(i)));
    return geometry;
  }
  const core=data.core;
  if(core){
    const parks=new Map();
    for(const {rings,cls} of core.greens){
      if(!masked){fill(rings[0],cls===5?'#a5a7a4':park);continue;}
      if(!visibleLine(rings[0]))continue;
      if(!parks.has(cls))parks.set(cls,[]);
      parks.get(cls).push(rings);
    }
    for(const [cls,polys] of parks){
      const geometry=followGround(flatGeometry(polys,.06+cls*.01));
      const patch=new T.Mesh(geometry,parkMaterial(terrain.tex,cls));
      patch.receiveShadow=true;
      group.add(patch);
    }
    for(const rings of core.waterPolys)fill(rings[0],water);
    for(const {pts,cls} of core.waterLines)stroke(pts,water,riverWidths[cls]??5);
    for(const [i,{pts,cls}] of core.roads.entries())if(visibleLine(pts))rows.push([pts,roadWidths[cls]??5,cls,data.flow?.core[i]]);
    if(options.trees&&core.groves){
      if(data.flyovers&&!deckIndexes.has(data.flyovers))deckIndexes.set(data.flyovers,deckIndex(data.flyovers));
      const onDeck=deckIndexes.get(data.flyovers);
      for(const [a,n,k] of core.groves)if(inside(a,-n,cell)&&!onDeck?.(a,n)&&!occupied(a,-n,0))addTree(a,-n,k);
    }
    if(options.buildings)for(const parcel of core.buildings){
      const {rings}=parcel;
      const p=rings[0];
      if(!inside(p[0],-p[1],cell+120))continue;
      let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
      for(let i=0;i<p.length;i+=2){
        left=Math.min(left,p[i]);right=Math.max(right,p[i]);
        top=Math.min(top,-p[i+1]);bottom=Math.max(bottom,-p[i+1]);
      }
      const a=(left+right)/2,b=(top+bottom)/2;
      if(data.furniture?.razed.has(parcel.id)||occupied(a,b,parcel.h))continue;
      bucket(a,b)?.parcels.push(parcel);
    }
  }
  if(data.furniture)furnish(group,data.furniture,near,data.height,height,detail);
  if(options.roads){
    railway(group,data,view,quality,w,h);
    for(const [p,size] of rows)stroke(p,masked?'#000':'#e2d6c0',size+(detail?3.6:1.8));
    if(!masked)for(const [p,size,cls] of rows)stroke(p,cls===7?'#645e5d':cls<4?'#767e83':'#959898',size);
    if(detail){
      for(const [kind,color,layer] of [['major','#45484c',4],['minor','#66686a',3],['rail','#645a51',5]]){
        const lines=rows.filter(([, ,cls])=>(cls===7?'rail':cls<5?'major':'minor')===kind)
          .map(([pts,w])=>({pts,w}));
        if(!lines.length)continue;
        if(kind==='major'){
          const walks=walkLines(lines);
          if(walks.length){
            const geo=followGround(ribbonGeometry(walks,()=>.15,'walk'));
            const walk=place(new T.Mesh(geo,walkMaterial()),geo.userData.home);
            walk.receiveShadow=true;
            group.add(walk);
          }
        }
        const geometry=followGround(ribbonGeometry(lines,()=>layer*.07,kind));
        const road=place(new T.Mesh(geometry,roadMaterial(color,kind,layer)),geometry.userData.home);
        road.receiveShadow=true;
        group.add(road);
      }
    }
  }
  for(const path of data.flyovers??[])if(path.sections.some(([a,n])=>inside(a,-n,60)))bridges.push(path);
  for(const [p,size,cls] of rows){
    if(cls>=7)continue;
    for(let i=2;i<p.length;i+=2){
      const a=p[i-2],b=-p[i-1],dx=p[i]-a,dz=-p[i+1]-b,length=Math.hypot(dx,dz);
      if(length>22&&inside(a+dx/2,b+dz/2)){
        routes.push({a,b,dx,dz,length,size});
        if(detail&&options.roads&&options.streetFurniture!==false&&cls<5&&near(a+dx/2,b+dz/2,length/2))for(let m=12;m<length;m+=36){
          lamps.push(a-x+(dx*m+dz*size*.49)/length,b-z+(dz*m-dx*size*.49)/length);
        }
      }
    }
  }
  const texture=new T.CanvasTexture(canvas);if(!masked)texture.colorSpace=T.SRGBColorSpace;
  const surface=new T.PlaneGeometry(w,h,quality.grid,quality.grid).rotateX(-Math.PI/2);
  const pos=surface.attributes.position;
  for(let i=0;i<pos.count;i++)pos.setY(i,data.height(x+pos.getX(i),z+pos.getZ(i)));
  surface.computeVertexNormals();
  const material=masked?landOf(texGroundMaterial(terrain.tex,0xffffff,'land'),terrain.grid)
    :groundMaterial(0xffffff,{grass:detail});
  const ground=new T.Mesh(surface,Object.assign(material,{map:texture,side:T.DoubleSide}));
  ground.position.set(x,0,z);ground.receiveShadow=true;
  group.add(ground);
  if(options.roads)decks(group,bridges,data.height,detail);
  if(lamps.length){
    const points=[],posts=[];
    for(let i=0;i<lamps.length;i+=2){
      const u=lamps[i],v=lamps[i+1],base=data.height(x+u,z+v);
      points.push(u,base+6,v);
      posts.push(u,base,v,u,base+6,v);
    }
    const poles=new T.BufferGeometry();
    poles.setAttribute('position',new T.Float32BufferAttribute(posts,3));
    const postsMesh=new T.LineSegments(poles,new T.LineBasicMaterial({color:0x606967}));
    postsMesh.position.set(x,0,z);
    group.add(postsMesh);
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
    const lights=new T.Points(geo,new T.PointsMaterial({color:0xffce7c,size:3,transparent:true,depthWrite:false}));
    lights.name='lamps';lights.position.set(x,0,z);
    group.add(lights);
  }
  const signature=[cell,detail,height<1200,!!data.furniture,!!data.flyovers,...sites.map(s=>s.id),data.coverageKey,height>5000?height:0,data.terrainKey,options.buildings,options.trees,
    options.landmarks,!!data.core,...data.tiles.map(t=>t.id).sort()].join('|');
  const retained=new Map();
  for(const [key,{cx,cz,buildings,trees,parcels,homes}] of sectors){
    const local=detail&&Math.hypot(cx-x,cz-z)<Math.max(700,width*.55);
    const id=key+':'+local;
    let chunk=previous?.signature===signature?previous.retained.get(id):null;
    if(!chunk){
      chunk=new T.Group();
      if(homes.length){
        const houses=houseLayer(cx,-cz,homes,data.height);
        houses.userData.update({height,visible:()=>true});
        for(const mesh of houses.children)mesh.frustumCulled=true;
        chunk.add(houses);
      }
      structures(batches(chunk,cx,cz,data.height),buildings,trees,local,library);
      if(parcels.length){
        const geo=buildingGeometry(parcels,local?1:height>6500?2:3);
        const {position,aCenter}=geo.attributes;
        for(let i=0;i<position.count;i++)
          position.setY(i,position.getY(i)+data.height(aCenter.getX(i),aCenter.getY(i)));
        geo.computeBoundingSphere();
        const mesh=new T.Mesh(geo,buildingMaterial());
        mesh.name='parcels';
        mesh.castShadow=mesh.receiveShadow=true;
        chunk.add(mesh);
      }
    }
    group.add(chunk);
    retained.set(id,chunk);
  }
  const animate=streetLife(batches(group,x,z,data.height),options,quality,view,detail,rows,bridges);
  if(options.pedestrians&&height<1150){
    const walks=data.walks??routes.map(({a,b,dx,dz,size,length})=>{
      const offset=(size/2+.7)/length,u=a+dz*offset,v=b-dx*offset;
      return ['street',u,v,u+dx,v+dz,.15];
    });
    animate.push(walkers(group,view,quality,walks,options,data.height));
  }
  return {group,animate,retained,signature};
}
