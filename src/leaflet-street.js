import {vehicleMaterial,roadModel} from './models/fleet.js';
import {buildVehicleGeometries} from './models/traffic-models.js';
import * as paint from './models/paint.js';
import {blockGeometry,roofProfile,roofOf,PLAIN} from './building-geometry.js';
import {roadCells,minibusColor} from './traffic.js';
import {steer} from './lanes.js';
import {districtMaterial,roadMaterial} from './shaders.js';
import {treeGroup} from './trees.js';
import * as T from 'three';
import {crossing} from './relief.js';
import {deckGeometry} from './flyovers.js';

// The source models face +X. Routes on this layer face +Z.
let vehicles;
function vehicle(kind){
  if(!vehicles){
    const {car,moto,minibus,mikro}=buildVehicleGeometries(paint);
    vehicles={car,motor:moto,minibus,mikro};
    for(const geo of Object.values(vehicles))geo.rotateY(-Math.PI/2);
  }
  return vehicles[kind];
}

export function batches(group,x,z,height){
  const obj=new T.Object3D(),color=new T.Color();
  function instances(name,geometry,count,material){
    const mesh=new T.InstancedMesh(geometry,material??new T.MeshLambertMaterial({
      vertexColors:!!geometry.attributes.color,flatShading:true
    }),count);
    mesh.name=name;mesh.position.set(x,0,z);
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
    return mesh;
  }
  function place(mesh,i,a,b,y,sx,sy,sz,angle,paint,pitch=0){
    obj.position.set(a-x,height(a,b)+y,b-z);
    obj.scale.set(sx,sy,sz);
    obj.rotation.set(pitch,angle,0,'YXZ');obj.updateMatrix();
    mesh.setMatrixAt(i,obj.matrix);
    if(paint!==undefined)mesh.setColorAt(i,color.setHex(paint));
  }
  return {instances,place,group,x,z,height};
}


export function structures(batch,buildings,trees,detail,library){
  const {instances,place,group,x,z,height}=batch;
  if(buildings.length){
    const mesh=instances('buildings',blockGeometry(buildings.length),buildings.length,districtMaterial());
    buildings.forEach((row,i)=>mesh.geometry.attributes.aProfile.setX(i,roofProfile(row[6]?.roof)));
    if(buildings.some(row=>row[6]))mesh.userData.tags=buildings.map(row=>row[6]);
    const painted=buildings.some(row=>row[6]?.color||roofOf(row[5]*1000));
    if(painted)mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(buildings.length*3),3);
    buildings.forEach(([a,b,u,v,d,angle],i)=>{
      if(painted)mesh.instanceColor.set(mesh.userData.tags?.[i]?.color??roofOf(angle*1000)??PLAIN,i*3);
      if(d>u){[u,d]=[d,u];angle+=Math.PI/2;}
      place(mesh,i,a,b,0,u,v,d,angle);
    });
  }
  if(trees.length&&library){
    const kinds=library.variants[Math.abs(Math.floor(x/512)+Math.floor(z/512))%4];
    const grove=treeGroup(kinds,library.material,trees.length);
    grove.name='trees';
    grove.position.set(x,0,z);
    const matrix=new T.Matrix4(),scale=new T.Vector3();
    grove.begin();
    for(const [a,b,k] of trees){
      const size=k*(.65+Math.abs(Math.sin(a+b))*.65);
      grove.put(matrix.makeRotationY(a+b).scale(scale.setScalar(size)).setPosition(a-x,height(a,b),b-z),detail?2:3);
    }
    grove.end(detail);
    grove.children.forEach(o=>o.userData.sharedTree=true);
    group.add(grove);
  }
}

export function decks(group,paths,height,detail){
  if(!paths.length)return;
  const geo=deckGeometry(paths,1,detail),{x,z}=geo.userData.home;
  const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++)pos.setY(i,pos.getY(i)+height(x+pos.getX(i),z+pos.getZ(i)));
  const mesh=new T.Mesh(geo,roadMaterial('#484b50','flyover',2));
  mesh.name='flyovers';mesh.position.set(x,0,z);
  mesh.receiveShadow=mesh.castShadow=true;
  group.add(mesh);
}

export function streetLife(batch,options,quality,view,detail,roads,bridges){
  if(!options.traffic||view.height>=6000)return [];
  const routes=[];
  const radius=Math.hypot(view.width,view.height)*.7;
  const cells=roadCells(roads.map(([pts,,cls,flow])=>({pts,cls,flow})),bridges);
  for(const {rows} of cells)for(const {path,start,end,box} of rows){
    if(box.min.x>view.x+radius||box.max.x<view.x-radius||box.min.z>view.z+radius||box.max.z<view.z-radius)continue;
    const length=path.d[end]-path.d[start];
    if(length>12)routes.push({path,start,end,length});
  }
  const {instances,place}=batch,animate=[];
  const colors=[0xe35c41,0xe7eaec,0x476b87,0xe8bf65,0x74777a];
  function moving(name,rows,geometry){
    if(!rows.length)return;
    const mesh=instances(name,geometry,rows.length,geometry.attributes.aPaint?vehicleMaterial():undefined);
    mesh.frustumCulled=false;mesh.castShadow=false;
    const paint=new T.Color(),pose={};
    rows.forEach(({path},i)=>mesh.setColorAt(i,name==='minibus'||name==='mikro'?
      minibusColor(path.p[0],-path.p[1]):paint.setHex(colors[i%colors.length])));
    animate.push(t=>{
      for(let i=0;i<rows.length;i++){
        const {path,start,end,length}=rows[i],{d,dir,heights}=path;
        const along=(i*.618+t*(path.slow?4:9)/length)%1;
        const s=d[start]+length*(dir===1?along:1-along);
        let j=start;
        while(j+1<end&&d[j+1]<s)j++;
        const {x,n,ux,un}=steer(path,j,s,path.moto?3:5,pose);
        const slope=heights?(heights[j+1]-heights[j])/(d[j+1]-d[j]):0;
        const y=heights?1.22+heights[j]+slope*(s-d[j]):.31+crossing(x,n,true);
        place(mesh,i,x,-n,y,1,1,1,Math.atan2(ux*dir,-un*dir),undefined,-Math.atan(slope*dir));
      }
      mesh.instanceMatrix.needsUpdate=true;
    });
  }
  const sample=n=>{
    const length=Math.min(routes.length,n);
    return Array.from({length},(_,i)=>routes[Math.floor(i*routes.length/length)]);
  };
  if(routes.length){
    const cars=[],bikes=[],vans={minibus:[],mikro:[]};
    sample(quality.actors).forEach(r=>{
      if(detail&&r.path.moto)bikes.push(r);
      else{
        const p=r.path,kind=detail&&!p.slow&&roadModel((p.seed+p.lane)>>>0,p.cls,false,false);
        if(vans[kind])vans[kind].push(r);
        else cars.push(r);
      }
    });
    if(cars.length)moving('traffic',cars,detail?vehicle('car'):new T.BoxGeometry(1.8,1.6,4.3).translate(0,.8,0));
    if(bikes.length)moving('motor',bikes,vehicle('motor'));
    for(const [kind,list] of Object.entries(vans))if(list.length)moving(kind,list,vehicle(kind));
  }
  return animate;
}
