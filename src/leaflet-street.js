import {vehicleMaterial} from './models/fleet.js';
import {buildVehicleGeometries} from './models/traffic-models.js';
import * as paint from './models/paint.js';
import {blockGeometry,roofOf,PLAIN} from './building-geometry.js';
import {districtMaterial} from './shaders.js';
import {treeGroup} from './trees.js';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {crossing} from './relief.js';
import {deckGeometry} from './flyovers.js';

// Merge painted pieces once per model, then draw all copies as instances.
function model(build){
  const parts=[];
  function part(geometry,paint,x,y,z){
    geometry.translate(x,y,z);
    const c=new T.Color(paint),count=geometry.attributes.position.count;
    const colors=new Float32Array(count*3);
    for(let i=0;i<count;i++)c.toArray(colors,i*3);
    geometry.setAttribute('color',new T.BufferAttribute(colors,3));
    parts.push(geometry.index?geometry.toNonIndexed():geometry);
  }
  const box=(paint,x,y,z,w,h,d)=>part(new T.BoxGeometry(w,h,d),paint,x,y,z);
  build(box,part);
  return mergeGeometries(parts);
}

// The source models face +X. Routes on this layer face +Z.
let vehicles;
function vehicle(kind){
  if(!vehicles){
    const {car,bus,moto}=buildVehicleGeometries(paint);
    vehicles={car,bus,motor:moto};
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
    const mesh=instances('buildings',blockGeometry(),buildings.length,districtMaterial());
    const painted=buildings.some(row=>roofOf(row[5]*1000));
    if(painted)mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(buildings.length*3),3);
    buildings.forEach(([a,b,u,v,d,angle],i)=>{
      if(painted)mesh.instanceColor.set(roofOf(angle*1000)??PLAIN,i*3);
      if(d>u){[u,d]=[d,u];angle+=Math.PI/2;}
      place(mesh,i,a,b,0,u,v,d,angle);
    });
  }
  if(trees.length&&library){
    const kinds=library.variants[Math.abs(Math.floor(x/512)+Math.floor(z/512))%4];
    const grove=treeGroup(kinds,library.material,trees.length);
    grove.name='trees';
    grove.position.set(x,0,z);
    const matrix=new T.Matrix4();
    grove.begin();
    for(const [a,b] of trees){
      const size=.72+Math.abs(Math.sin(a+b))*.52;
      grove.put(matrix.makeScale(size,size,size).setPosition(a-x,height(a,b),b-z),detail?2:3);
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
  const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({color:0x808589,side:T.DoubleSide}));
  mesh.name='flyovers';mesh.position.set(x,0,z);
  mesh.receiveShadow=mesh.castShadow=true;
  group.add(mesh);
}

export function streetLife(batch,routes,options,quality,view,detail){
  const {instances,place}=batch,animate=[];
  const colors=[0xe35c41,0xe7eaec,0x476b87,0xe8bf65,0x74777a];
  function moving(name,rows,geometry,people){
    if(!rows.length)return;
    const mesh=instances(name,geometry,rows.length,geometry.attributes.aPaint?vehicleMaterial():undefined);
    mesh.frustumCulled=false;mesh.castShadow=false;
    const legs=people?instances('legs',new T.BoxGeometry(.15,.76,.18),2*rows.length):null;
    if(legs){legs.frustumCulled=false;legs.castShadow=false;}
    const paint=new T.Color();
    rows.forEach((r,i)=>mesh.setColorAt(i,paint.setHex(people?0xffffff:colors[i%colors.length])));
    animate.push(t=>{
      for(let i=0;i<rows.length;i++){
        const {a,b,dx,dz,length,size,rise=0,end=0}=rows[i];
        const f=(i*.618+t*(people?1.3:9)/length)%1,off=(people?size/2+.7:size*.2)/length;
        const u=a+dx*f+dz*off,v=b+dz*f-dx*off;
        const y=.15+(rise||end?rise+(end-rise)*f:crossing(u,-v,true));
        const angle=Math.atan2(dx,dz);
        place(mesh,i,u,v,y,1,1,1,angle);
        if(legs)for(const sign of [-1,1]){
          const pitch=sign*Math.sin(t*8+i)*.48;
          const side=.1*sign,step=.38*Math.sin(pitch);
          place(legs,2*i+(sign>0?1:0),u+(dz*side-dx*step)/length,v-(dx*side+dz*step)/length,
            y+.42,1,1,1,angle,0x283449,pitch);
        }
      }
      mesh.instanceMatrix.needsUpdate=true;
      if(legs)legs.instanceMatrix.needsUpdate=true;
    });
  }
  const sample=n=>{
    const length=Math.min(routes.length,n);
    return Array.from({length},(_,i)=>routes[Math.floor(i*routes.length/length)]);
  };
  if(options.traffic&&view.height<6000&&routes.length){
    const cars=[],buses=[],bikes=[];
    sample(quality.actors).forEach((r,i)=>{
      if(detail&&i%9===2&&r.size>=12&&r.length>35)buses.push(r);
      else if(detail&&(i%4===1||r.size<5))bikes.push(r);
      else cars.push(r);
    });
    if(cars.length)moving('traffic',cars,detail?vehicle('car'):new T.BoxGeometry(1.8,1.6,4.3).translate(0,.8,0));
    if(buses.length)moving('bus',buses,vehicle('bus'));
    if(bikes.length)moving('motor',bikes,vehicle('motor'));
  }
  if(options.pedestrians&&routes.length&&view.height<1800){
    moving('pedestrians',sample(Math.floor(quality.actors*.6)),model((box,part)=>{
      box(0x4978a2,0,1.1,0,.44,.68,.28);
      part(new T.SphereGeometry(.19,7,5),0xc88f66,0,1.63,0);
      for(const side of [-1,1])box(0xb57b55,side*.28,1.1,0,.12,.55,.15);
    }),true);
  }
  return animate;
}
