import { mass } from '../../../src/models/state-companies/kit.js';
import { at } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, raised, spot } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    astanaGunungJati:[188694.2,54195.6,.326,97.9,164,28,[[-6.3,-82,49,-58,30.6,14.9,42,25.1,29.1,82,-15.8,64.7,-45.1,39,-49,-12,-22.5,-55.8]]]
  };
}

export function rows({ pi, clay, teak, ball, roundtree, slope, dish, ring, crb }){
  // Astana Gunung Sembung: white split gates, the porch below the hill where
  // plates from China cover the wall, and terraces up to the tomb.
  function astana(k,p){
    const {box,shape,detail}=k,lime=0xf3f1ea,old=0xd9d6ca,to=(x,z,yaw)=>spot(p,x,z,yaw);
    const hill=to(188687,54165),court=0xb9ab95;
    mass(k,p.path,-.3,.15,{style:'plain',wall:0x8a8d62,roof:0x73834c,parapet:0});
    // Paving in front of the porch and up to the gate.
    facet(k,court,[[-30,.3,42],[32,.3,42],[32,.3,54],[-30,.3,49]]);facet(k,court,[[20,.32,54],[32,.32,54],[31,.32,76],[22,.32,74]]);
    // The wooded hill in three steps with white walls.
    for(const [w,d,y,h] of [[70,74,0,4.6],[52,54,4.6,4.4],[33,33,9,3.4]]){
      shape(slope,0x5d7a3e,hill.x,y+h/2,hill.z,w,h,d);
      const n=detail?28:8,a=w*.43,b=d*.43;
      for(let i=0;i<n;i++){const q=t=>[hill.x+a*Math.cos(t),y+h+.4,hill.z+b*Math.sin(t)],t=i*2*pi/n;if(Math.abs(Math.atan2(Math.cos(t),Math.sin(t)))>.16)k.beam(lime,q(t),q(t+2*pi/n),.5);}
    }
    // Stairs from the porch to the tomb.
    for(let i=0;i<(detail?24:8);i++){const n=detail?24:8,t=(i+.5)/n;box(old,hill.x,(1-t)*12.4+.2,hill.z+12+t*26,4,.7,27/n+.3);}
    // The tomb below a grey roof in two tiers.
    const top=raised(k,12.4),j=k.frame(hill.x,hill.z,0);
    top.box(lime,hill.x,.4,hill.z,16,.8,16);top.box(lime,hill.x,2.6,hill.z-1,9.4,4,9.4);
    for(const a of [-1,0,1])for(const b of [-1,1]){j(teak,a*5.8,14.8,b*5.8,.35,4.4,.35);}
    hipped(k,hill.x,hill.z,13,13,17,2.6,0x77736c,{over:1,cut:.5,eave:teak});hipped(k,hill.x,hill.z,7,7,19.6,3.6,0x77736c,{over:.4,eave:teak});shape(ball,0xd8b04a,hill.x,23.6,hill.z,.7,1.2,.7);
    const house=to(188673,54177);top.box(lime,house.x,0,house.z,7,5,6);
    // Porch: open halls on teak posts below long tiled roofs.
    const hall=(x,z,w,d,y,r,turn=0)=>{
      const o=to(x,z),a=o.x,b=o.z;hipped(k,a,b,turn?d:w,turn?w:d,y,r,turn?0xa04a30:clay,{over:1,eave:teak,yaw:turn?pi/2:0});
      const n=Math.max(1,Math.round(w/(detail?4:12)));for(let i=0;i<=n;i++)for(const s of [-1,1])box(teak,a+(i/n-.5)*(w-1),y/2,b+s*(d/2-.5),.36,y,.36);
      box(0xcbbfa8,a,.4,b,w,.5,d);
    };
    hall(188721,54222.5,20.6,15,4.6,4.4);hall(188736.6,54219,10.3,18.6,5,3.8,1);hall(188707.4,54227,7.8,15,4.4,2.8,1);hall(188692,54230.5,12,8,4,2.4);hall(188677.5,54236,18,8,4,3);
    // White wall with the gate Pasujudan; saucers and plates in rows.
    const w=to(188718,54221.5),face=(u,y,s,c,out=.4)=>k.shape(dish,c,w.x+u,y,w.z+out,s,s,.24);
    box(lime,w.x+4,2.6,w.z,46,4.6,.7);box(lime,w.x,5,w.z,14,1.2,.8);box(lime,w.x,2.9,w.z+.2,5.4,5.4,.8);
    box(0x4a2d22,w.x,2.4,w.z+.7,2.7,4.2,.24);for(const [s,h] of [[1.9,.5],[1.1,1]])box(0x4a2d22,w.x,4.5+h/2,w.z+.7,s,h,.24);
    if(detail)for(let i=0;i<52;i++){const u=-18.4+(i%26)*1.72,y=i<26?3.7:2.5;if(Math.abs(u)>3)face(u,y+.3*Math.sin(i*2.4),.7+.3*(i%3),[0x2f5f98,0x4f86a8,0x6b8f55,0xb58a3a,0x355d86][i%5]);}
    for(const s of [-1,1]){box(old,w.x+s*11,1.1,w.z+.8,16,.5,1);shape(ball,0x54504a,w.x+s*3.6,1.2,w.z+1.4,1.3,1.7,1.3);}
    // Split gate at the head of the street, white with blue-grey balls.
    const e=to(188741.5,54259,0),g=k.frame(e.x,e.z,e.yaw);
    const knob=(u,y,r)=>{if(!detail)return;const [a,b]=at(e,u,0);shape(ball,0x8ba0ab,a,y,b,r,r,r);};
    for(const s of [-1,1]){
      for(const [i,[y,h,a,b]] of [[0,1.3,2.6,2.6],[1.3,1.6,2,2],[2.9,.4,2.8,2.6],[3.3,1.5,1.7,1.7],[4.8,.4,2.5,2.3],[5.2,.9,1.4,1.5],[6.1,.35,1.8,1.8],[6.45,.7,.9,1]].entries())g(i%2&&i>1?lime:i?old:lime,s*(1.4+a/2),y+h/2+.15,0,a,h,b);
      knob(s*1.95,7.7,.8);
      // Lower side pillars with round ears, and the wall to them.
      for(const [y,h,a] of [[0,1.6,1.9],[1.6,1.2,1.4],[2.8,.35,2],[3.15,.6,1.1]])g(lime,s*6.2,y+h/2+.15,0,a,h,a);
      knob(s*6.2,4.5,.6);{const [a,b]=at(e,s*4.9,.1);shape(ring,old,a,2.7,b,1.7,1.7,1.7,e.yaw);}
      g(lime,s*4.6,1.2,0,2.6,2,.7);
    }
    // White graves and the frangipani of the lower yard.
    if(detail)for(let i=0;i<34;i++){const u=-26+(i%9)*5+(i%2),v=45+Math.floor(i/9)*4.4;if(u<16&&v<49+(u+30)*.32)box(i%3?lime:0xa6a294,u,.6,v,.8,.9,1.9);}
    const n=detail?46:11;
    for(let i=0;i<n;i++){
      const a=i*2.4,r=.5+.5*((i*7)%n)/n,u=hill.x+Math.cos(a)*r*35,v=hill.z+Math.sin(a)*r*37;
      if(Math.abs(u-hill.x)<4.6&&v>hill.z||r<.56&&Math.sin(a)>.2)continue;
      roundtree(k,u,v,7.5+i%4,r>.86?3.2:r>.66?6.8:9.2);
    }
    for(const [u,v,h] of [[-22,47,9],[-10,53,9],[4,52,10],[12,61,9]])roundtree(k,u,v,h);
  }

  return [
    {id:'astanaGunungJati',group:crb,name:'Makam Sunan Gunung Jati',alias:['Astana Gunung Sembung'],kind:'culture',h:27,pad:3,draw:astana,view:{zoom:150,bearing:22,pitch:30}}
  ];
}
