import * as THREE from 'three';
import {heightAt,relief,summits} from './relief.js';
import {water} from './disaster-model.js';

const terrain=(x,z)=>Math.max(heightAt(x,z),summits.height(x,z));
const tau=Math.PI*2;
export function effects(world,s,scale){
  const group=new THREE.Group();
  group.name='Simulasi bencana 3D';
  group.position.set(s.x,0,s.z);
  world.add(group);
  const wet=s.kind==='flood'||s.kind==='wave';
  let surface;
  if(wet){
    const geometry=new THREE.PlaneGeometry(s.radius*2,s.radius*2,72,72);
    geometry.rotateX(-Math.PI/2);
    const material=new THREE.MeshPhongMaterial({transparent:true,opacity:.82,depthWrite:false,side:THREE.DoubleSide,
      vertexColors:true,shininess:72,specular:0x97dbff});
    // The water surface is level. Only the terrain underneath is draped.
    material.defines={RELIEF_OFF:1};
    geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(geometry.attributes.position.count*4),4));
    surface=new THREE.Mesh(geometry,material);
    surface.frustumCulled=false;
    group.add(surface);
  }
  const pose=new THREE.Object3D(),tint=new THREE.Color();
  function batch(geometry,mat,limit){
    const mesh=new THREE.InstancedMesh(geometry,mat,limit);
    mesh.frustumCulled=false;mesh.count=0;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    group.add(mesh);
    return (x,y,z,w,h,d,color,angle=0)=>{
      if(mesh.count>=limit)return;
      pose.position.set(x,y,z);pose.scale.set(w,h,d);pose.rotation.set(0,angle,0);
      pose.updateMatrix();
      mesh.setMatrixAt(mesh.count,pose.matrix);
      mesh.setColorAt(mesh.count++,tint.setHex(color));
    };
  }
  const smoke=batch(new THREE.IcosahedronGeometry(1,1),new THREE.MeshLambertMaterial({transparent:true,opacity:.54,depthWrite:false}),180);
  const rock=batch(new THREE.DodecahedronGeometry(1),new THREE.MeshLambertMaterial(),220);
  const glow=batch(new THREE.IcosahedronGeometry(1),new THREE.MeshBasicMaterial(),400);
  const blue=new THREE.Color(0x108cb4),foam=new THREE.Color(0xc8fbff);
  function waves(t){
    const g=surface.geometry,{position:p,color:c}=g.attributes;
    surface.position.y=heightAt(s.x,s.z)-relief.base;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i),h=water(s,x,z);
      const ripple=Math.sin(x*.24+z*.36+t*2.8)*Math.cos(z*.28-t*1.9);
      p.setY(i,h+.19*ripple);
      tint.copy(blue).lerp(foam,Math.min(1,Math.max(0,ripple*.28+(s.kind==='wave'?h/24:0))));
      const edge=Math.min(1,Math.max(0,(1-Math.hypot(x,z)/s.radius)*6));
      const alpha=edge*Math.max(0,Math.min(1,h*.8));
      c.setXYZW(i,tint.r,tint.g,tint.b,alpha);
    }
    p.needsUpdate=c.needsUpdate=true;
    g.computeVertexNormals();
  }
  function plume(x,y,z,size,i,t){
    const a=i*2.4,f=(t*.17+i*.217)%1,r=size*(.24+f*.85);
    smoke(x+Math.sin(a)*r+f*f*size*s.wind,y+size*(.9+f*4),z+Math.cos(a)*r,r,r*.86,r,
      f<.4?0x3b3637:f<.72?0x605b59:0x928e89);
  }
  function burn(t){
    for(const f of s.fires){
      const x=f.x-s.x,z=f.z-s.z,y=f.h*scale(),w=f.width*s.power;
      for(let i=0;i<10;i++){
        const a=i*2.4,h=w*(1.2+.52*Math.sin(t*8+i*3));
        glow(x+Math.cos(a)*w*.62,y+h*.36,z+Math.sin(a)*w*.62,w*.42,h*.8,w*.46,i%3?0xff5311:0xffdd42);
        plume(x,y,z,w,i,t);
      }
    }
  }
  function rubble(t){
    for(let i=0;i<180;i++){
      const a=i*2.4,r=s.radius*Math.sqrt((i+.5)/180)*.85;
      const age=t-r/s.radius*5;
      if(age<0)continue;
      const x=r*Math.cos(a),z=r*Math.sin(a),w=(.7+i%5*.55)*s.power;
      rock(x,w*.38+Math.max(0,age*(9-age*6))*w,z,w,w*.76,w*1.24,i%2?0x887364:0x635853,a);
      if(age<9){
        const size=(2+age)*s.power;
        smoke(x+age*s.wind,age*1.7,z,size,size*.74,size,0xb3987d);
      }
    }
  }
  // Trace the downhill branches again when the relief tiles change.
  let lava=[],version=-1;
  function eruption(t){
    const r=s.radius,top=terrain(s.x,s.z)-heightAt(s.x,s.z);
    if(version!==relief.version||lava[0]?.top!==top){
      version=relief.version;lava=[];
      for(let j=0;j<5;j++){
        let x=0,z=0;
        for(let i=0;i<58;i++){
          let best=Infinity,point;
          for(let k=-3;k<=3;k++){
            const angle=j*tau/5+k*.34+Math.sin(i*.31+j)*.21;
            const u=x+Math.cos(angle)*r/58,v=z+Math.sin(angle)*r/58;
            const h=terrain(s.x+u,s.z+v)+Math.abs(k)*.55;
            if(h<best){best=h;point={x:u,z:v,i,top};}
          }
          lava.push(point);x=point.x;z=point.z;
        }
      }
    }
    for(const {x,z,i} of lava)if(i<58*s.progress){
      const w=r*.017*s.power;
      glow(x,terrain(s.x+x,s.z+z)-heightAt(s.x+x,s.z+z)+1,z,w,w*.74,w,Math.sin(i-t*4)>.4?0xffb515:0xff4206);
    }
    for(let i=0;i<85;i++){
      const f=(t*.21+i*.013)%1,a=i*2.4,d=f*r*.62;
      const x=Math.cos(a)*d,z=Math.sin(a)*d,w=r*.009;
      glow(x,terrain(s.x,s.z)-heightAt(s.x+x,s.z+z)+r*s.power*f*(1-f),z,w,w,w,0xff9b18);
      plume(0,top,0,r*.18*s.power,i,t*.48);
      const drift=r*((i*.49+t*.04)%1);
      rock(drift*s.wind,top+r*(((i*.79-t*.12)%1+1)%1),Math.cos(a)*r*.44,w*.35,w*.4,w*.35,0x463e3c);
    }
  }
  return {
    draw(){
      for(const m of group.children)if(m.isInstancedMesh)m.count=0;
      if(wet)waves(s.time);
      else if(s.kind==='fire')burn(s.time);
      else if(s.kind==='quake')rubble(s.time);
      else eruption(s.time);
      for(const m of group.children)if(m.isInstancedMesh&&m.count){
        m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;
      }
    },
    dispose(){
      world.remove(group);
      for(const mesh of group.children){
        mesh.dispose?.();mesh.geometry.dispose();mesh.material.dispose();
      }
    }
  };
}
