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

function vehicle(kind){
  return model((box,part)=>{
    const bike=kind==='motor',bus=kind==='bus';
    const w=bike ? .42 : bus ? 2.45 : 1.79,d=bike ? 1.85 : bus ? 10.7 : 4.3;
    const glass=0x29404d;
    box(0xffffff,0,.62,0,w,.7,d);
    if(bike){
      box(0x283746,0,1.15,-.16,.46,.62,.55);
      part(new T.IcosahedronGeometry(.22,1),0xe6b944,0,1.63,-.08);
      box(glass,0,1.05,.56,.72,.09,.1);
    }else{
      const h=bus?1.65:.62,y=.97+h/2,len=bus?d-.1:d*.65;
      box(glass,0,y,-.12,w*.94,h,len);
      box(0xffffff,0,.99+h,-.12,w*.94,.12,len-.1);
      for(let i=0;i<(bus?8:2);i++)box(0xe4e8e8,0,y,-.12-len*.42+i*(bus?1.25:1.4),w*.96,h,.08);
      if(bus)box(0x9faeb8,0,2.8,0,1.45,.25,3.2);
    }
    for(const side of [-1,1]){
      box(0xfff5cd,side*w*.33,.69,d/2,w*.22,.18,.06);
      box(0xc42e24,side*w*.33,.68,-d/2,w*.22,.16,.06);
      for(const end of [-1,1]){
        const r=bus ? .48 : .31;
        part(new T.CylinderGeometry(r,r,.21,8).rotateZ(Math.PI/2),0x20242a,
          side*(bike ? .04 : w*.47),r,end*d*.32);
      }
    }
  });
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
  return {instances,place};
}

const roofColors=[0xb16a48,0xbd7957,0x9d5440,0x879393,0xd0926a];
function facade(night){
  const mat=new T.MeshLambertMaterial();
  mat.onBeforeCompile=shader=>{
    shader.uniforms.night=night;
    shader.vertexShader='varying vec3 wall;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      wall=vec3(uv*vec2(abs(normal.x)>.5?dim.z:dim.x,dim.y),normal.y);
    `);
    shader.fragmentShader='varying vec3 wall; uniform float night;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 cell=wall.xy/vec2(3.1,3.6);
      vec2 pane=abs(fract(cell)-.5);
      float visible=1.-smoothstep(.22,.65,max(fwidth(cell.x),fwidth(cell.y)));
      float windowMask=visible*float(abs(wall.z)<.5 && pane.x<.34 && pane.y<.29 && wall.y>.8);
      float lit=step(.56,fract(sin(dot(floor(cell),vec2(26.5,36.4)))*723.3));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.19,.24),windowMask);
      totalEmissiveRadiance+=vec3(1.,.68,.29)*night*windowMask*lit;
    `);
  };
  return mat;
}

export function structures(batch,buildings,trees,detail,night){
  const {instances,place}=batch;
  if(buildings.length){
    const mesh=instances('buildings',new T.BoxGeometry(),buildings.length,detail?facade(night):undefined);
    const roofs=detail?instances('roofs',new T.ConeGeometry(.7071,1,4).rotateY(Math.PI/4),buildings.length):null;
    let count=0;
    buildings.forEach(([a,b,u,v,d,angle],i)=>{
      const seed=Math.abs(Math.floor(a*13+b*7));
      const roof=detail&&v<16&&Math.max(u,d)<36;
      const rise=roof?Math.min(v*.3,Math.min(u,d)*.33):0;
      place(mesh,i,a,b,(v-rise)/2,u,v-rise,d,angle,v>25?0xbecbd0:detail?0xf0e1c7:roofColors[seed%5]);
      if(roof)place(roofs,count++,a,b,v-rise/2,u+.55,rise,d+.55,angle,roofColors[seed%5]);
    });
    if(roofs)roofs.count=count;
  }
  if(trees.length){
    const tree=detail?model((box,part)=>{
      part(new T.CylinderGeometry(.16,.33,4.5,5),0x7a5230,0,2.25,0);
      for(const [u,y,v,r,c] of [[0,6,0,2.7,0x508b40],[1.4,4.6,.6,2,0x397441],[-1.2,5,-.6,2.1,0x659d50]])
        part(new T.IcosahedronGeometry(r,0),c,u,y,v);
    }):new T.IcosahedronGeometry(1,0);
    const mesh=instances('trees',tree,trees.length);
    trees.forEach(([a,b],i)=>{
      const size=.72+Math.abs(Math.sin(a+b))*.52;
      if(detail)place(mesh,i,a,b,0,size,size,size,a+b);
      else place(mesh,i,a,b,4,3,4*size,3,i,i%2?0x417944:0x598f43);
    });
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
    const mesh=instances(name,geometry,rows.length);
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
