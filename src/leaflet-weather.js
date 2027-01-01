import * as T from 'three';

// Rain lives in camera space, so panning never leaves the shower behind.
export function weather(camera,sky){
  const count=1300,seeds=Array.from({length:count},()=>[Math.random(),Math.random(),.6+Math.random()*.65]);
  const positions=new T.BufferAttribute(new Float32Array(count*6),3);
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',positions);
  const drops=new T.LineSegments(geometry,new T.LineBasicMaterial({
    color:0xd3e9f8,transparent:true,opacity:.34,depthTest:false,depthWrite:false,fog:false
  }));
  drops.renderOrder=100;drops.frustumCulled=false;drops.visible=false;
  camera.add(drops);
  let intensity,storm;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  return {
    configure(type,quality){
      storm=type==='storm';
      drops.visible=storm||type==='rain';
      drops.material.opacity=storm ? .52 : .31;
      geometry.setDrawRange(0,Math.min(count,quality.actors*(storm?7:4))*2);
      intensity=sky.intensity;
    },
    tick(time){
      if(!drops.visible)return false;
      const t=reduced.matches?0:time;
      // One diffuse, short flash per storm cycle, disabled with reduced motion.
      sky.intensity=intensity+(storm?2.2*Math.exp(-Math.pow((t%9-6)*6,2)):0);
      const m=camera.projectionMatrix.elements;
      const w=camera.isPerspectiveCamera?4/m[0]:camera.right*2,h=camera.isPerspectiveCamera?4/m[5]:camera.top*2;
      for(let i=0;i<geometry.drawRange.count/2;i++){
        const [u,v,s]=seeds[i],progress=(v+t*s*.85)%1;
        const x=((u+.12*progress)%1-.5)*w,y=(.5-progress)*h;
        positions.setXYZ(i*2,x,y,-2);
        positions.setXYZ(i*2+1,x+h*.003*s,y-h*.018*s,-2);
      }
      positions.needsUpdate=true;
      return !reduced.matches;
    },
    dispose(){geometry.dispose();drops.material.dispose();}
  };
}
