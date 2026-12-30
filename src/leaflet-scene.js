import * as T from 'three';
import {roadWidths,riverWidths} from './jakpus.js';

const palette=[0xd1b797,0xead9bb,0xc2896d,0xd5cfc4,0xbac4c9];
const widths=[22,20,16,12,9,6,4.5,4.2,9];

export function release(group){
  group.removeFromParent();
  group.traverse(o=>{
    if(o.isInstancedMesh)o.dispose();
    o.geometry?.dispose();
    for(const m of [o.material].flat())if(m){
      m.map?.dispose();
      m.dispose();
    }
  });
}

// Paint the ground in map metres, then sample the same height grid as the buildings.
export function landscape(view,data,options){
  const {x,z,width,height}=view,group=new T.Group();
  const w=width*1.35,h=height*1.35;
  const inside=(a,b,pad=0)=>Math.abs(a-x)<w/2+pad&&Math.abs(b-z)<h/2+pad;
  const canvas=document.createElement('canvas');
  canvas.width=Math.min(3072,Math.ceil(view.pixels.x*1.75));
  canvas.height=Math.min(3072,Math.ceil(view.pixels.y*1.75));
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#75b8c2';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.scale(canvas.width/w,canvas.height/h);
  ctx.translate(w/2-x,h/2-z);
  ctx.fillStyle='#b8cda6';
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
  const paths=new WeakMap();
  function line(pts){
    let path=paths.get(pts);
    if(path)return path;
    path=new Path2D();path.moveTo(pts[0],-pts[1]);
    for(let i=2;i<pts.length;i+=2)path.lineTo(pts[i],-pts[i+1]);
    paths.set(pts,path);
    return path;
  }
  const rows=[],buildings=[],trees=[],routes=[];
  const park='#80b275',water='#64aebc';
  const fill=(p,color)=>{ctx.fillStyle=color;ctx.fill(line(p));};
  const stroke=(p,color,size)=>{ctx.strokeStyle=color;ctx.lineWidth=size;ctx.stroke(line(p));};
  ctx.lineCap=ctx.lineJoin='round';
  const visibleLine=p=>{
    for(let i=0;i<p.length;i+=2)if(inside(p[i],-p[i+1],350))return true;
    return false;
  };
  for(const tile of data.tiles){
    for(const p of tile.green){
      fill(p,park);
      for(let i=0;i<p.length;i+=6)if(inside(p[i],-p[i+1]))trees.push([p[i],-p[i+1]]);
    }
    for(const p of tile.water)fill(p,water);
    for(const [cls,p] of tile.roads)if(visibleLine(p)){
      if(cls===8)stroke(p,water,9);
      else rows.push([p,widths[cls]??5,cls]);
    }
    const b=tile.blocks;
    if(options.buildings)for(let j=0;j<b.length;j+=6){
      const a=tile.x+b[j]/2,c=-tile.y-b[j+1]/2;
      if(inside(a,c))buildings.push([a,c,b[j+2]/4,b[j+5]/10,b[j+3]/4,b[j+4]/1000]);
    }
  }
  const core=data.core;
  if(core){
    for(const {rings} of core.greens)fill(rings[0],park);
    for(const rings of core.waterPolys)fill(rings[0],water);
    for(const {pts,cls} of core.waterLines)stroke(pts,water,riverWidths[cls]??5);
    for(const {pts,cls} of core.roads)if(visibleLine(pts))rows.push([pts,roadWidths[cls]??5,cls]);
    for(let i=0;i<core.trees.length;i+=2){
      const a=core.trees[i],b=-core.trees[i+1];
      if(inside(a,b))trees.push([a,b]);
    }
    if(options.buildings)for(const {rings,h} of core.buildings){
      const p=rings[0];
      if(!inside(p[0],-p[1],100))continue;
      let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
      for(let i=0;i<p.length;i+=2){
        left=Math.min(left,p[i]);right=Math.max(right,p[i]);
        top=Math.min(top,-p[i+1]);bottom=Math.max(bottom,-p[i+1]);
      }
      const a=(left+right)/2,b=(top+bottom)/2;
      if(options.landmarks&&Math.hypot(a+884,b+640)<95)continue;
      buildings.push([a,b,(right-left)*.85,h,(bottom-top)*.85,0]);
    }
  }
  if(options.roads){
    for(const [p,size] of rows)stroke(p,'#929995',size+1.8);
    for(const [p,size,cls] of rows)stroke(p,cls===7?'#645e5d':cls<4?'#f8dfae':'#f8f6ee',size);
  }
  for(const [p,size,cls] of rows){
    if(cls>=7)continue;
    for(let i=2;i<p.length;i+=2){
      const a=p[i-2],b=-p[i-1],dx=p[i]-a,dz=-p[i+1]-b,length=Math.hypot(dx,dz);
      if(length>22&&inside(a+dx/2,b+dz/2))routes.push({a,b,dx,dz,length,size});
    }
  }
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  const surface=new T.PlaneGeometry(w,h,80,80).rotateX(-Math.PI/2);
  const pos=surface.attributes.position;
  for(let i=0;i<pos.count;i++)pos.setY(i,data.height(x+pos.getX(i),z+pos.getZ(i)));
  surface.computeVertexNormals();
  const ground=new T.Mesh(surface,new T.MeshLambertMaterial({map:texture,side:T.DoubleSide}));
  ground.position.set(x,0,z);ground.receiveShadow=true;
  group.add(ground);
  const obj=new T.Object3D(),color=new T.Color();
  function instances(name,geometry,count){
    const mesh=new T.InstancedMesh(geometry,new T.MeshLambertMaterial({flatShading:true}),count);
    mesh.name=name;mesh.castShadow=true;mesh.receiveShadow=true;
    group.add(mesh);
    return mesh;
  }
  function place(mesh,i,a,b,y,sx,sy,sz,angle,paint){
    obj.position.set(a-x,data.height(a,b)+y,b-z);obj.scale.set(sx,sy,sz);
    obj.rotation.y=angle;obj.updateMatrix();
    mesh.setMatrixAt(i,obj.matrix);mesh.setColorAt(i,color.setHex(paint));
    mesh.position.set(x,0,z);
  }
  if(buildings.length){
    const mesh=instances('buildings',new T.BoxGeometry(),buildings.length);
    buildings.forEach(([a,b,u,v,d,angle],i)=>place(mesh,i,a,b,v/2,u,v,d,angle,v>25?0xbac6cb:palette[i%5]));
  }
  if(options.trees&&trees.length){
    const mesh=instances('trees',new T.IcosahedronGeometry(1,0),trees.length);
    trees.forEach(([a,b],i)=>place(mesh,i,a,b,4,3,4+i%3,3,i,i%2?0x417944:0x598f43));
  }
  const animate=[];
  for(const people of [false,true]){
    const name=people?'pedestrians':'traffic';
    if(!options[name]||!routes.length||height>(people?1800:6000))continue;
    const mesh=instances(name,new T.BoxGeometry(),Math.min(routes.length,people?180:300));
    mesh.frustumCulled=false;
    animate.push(t=>{
      for(let i=0;i<mesh.count;i++){
        const {a,b,dx,dz,length,size}=routes[Math.floor(i*routes.length/mesh.count)];
        const f=(i*.618+t*(people?1.3:9)/length)%1,offset=(people?size/2+1:size*.2)/length;
        const u=a+dx*f-dz*offset,v=b+dz*f+dx*offset;
        if(people)place(mesh,i,u,v,.95,.55,1.8,.48,0,0x274772);
        else place(mesh,i,u,v,1,2,1.7,4.4,Math.atan2(dx,dz),[0xe74233,0xffffff,0x346493,0xf4b029][i%4]);
      }
      mesh.instanceMatrix.needsUpdate=true;
    });
  }
  return {group,animate};
}
