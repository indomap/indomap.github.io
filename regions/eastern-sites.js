import {ShapeUtils,Vector2} from 'three';
import {wall,stone} from './eastern-architecture.js';
export {wall};
import {white,gold,wood,slate,red,green,globe,cone,circle,site,hall,stairs,sides,skin,ink,cream,figure,cross,gable,tier,cupola,minaret,stadium,stilt,bronze,sea,church} from './sulawesi-architecture.js';
export {white,gold,wood,slate,red,green,globe,cone,circle,site,hall,stairs,sides,skin,ink,cream,figure,cross,gable,tier,cupola,minaret,stadium,stilt,bronze,sea,church,stone};

// Surveyed perimeter in local metres. The last vertex closes the wall.
export function rampart(k,ring,height,depth,floor=.55){
  // The simplified shoreline can cut through the courtyard. Use the wall
  // perimeter as a floor, including the projecting corners of each bastion.
  const path=ring.slice(0,-1).map(([x,z])=>new Vector2(x,z));
  const base=k.m.next;
  k.m.c.setHex(0x96945f);
  for(const p of path)k.m.vertex(p.x,floor,p.y);
  for(const [a,b,c] of ShapeUtils.triangulateShape(path,[]))
    k.m.indices.push(base+a,base+c,base+b);
  for(let i=1;i<ring.length;i++){
    const [x,z]=ring[i-1],[u,v]=ring[i];
    if(x===u&&z===v)continue;
    wall(k,x,z,u,v,height,depth);
    const length=Math.hypot(u-x,v-z);
    const f=k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x));
    f(0x655848,0,.68,0,length+.6,1.35,depth+1);
    if(k.detail&&length>9){
      for(const side of sides)for(let j=0;j<Math.floor(length/3);j++){
        f(j%2?0x957f69:0xa59179,1.5+3*j-length/2,1.8+j%3*.62,side*depth/2,2.7,.54,.1);
      }
    }
  }
}

export function plinth(k,w,h,color){
  for(let i=0;i<4;i++)k.box(i%2?stone:white,0,(i+.5)*h*.08,0,w*(1-i*.09),h*.08,w*(1-i*.09));
  k.box(color,0,h*.65,0,w*.56,h*.68,w*.56);
  k.box(gold,0,h*.68,w*.282,w*.36,h*.26,.1);
  k.box(stone,0,h*.96,0,w*.68,h*.08,w*.68);
}

export function memorial(k,h,c){
  plinth(k,h*.52,h*.29,slate);
  for(const s of sides)for(const end of [false,true]){
    skin(k,c,(u,v)=>{
      const w=h*(.053-.029*v);
      return [w*(end?u:s),h*(.61+v*.32),w*(end?s:u)];
    },1,1);
  }
  k.shape(cone,gold,0,h*.96,0,h*.098,h*.08,h*.098);
}

export function mosque(k,w,h,dome,trim,towers){
  const y=h*.39;
  hall(k,0,0,w*.71,w*.65,0,y,white,null,9);
  k.box(trim,0,y,0,w*.78,.8,w*.72);
  cupola(k,0,0,y,w*.41,h*.31,dome);
  for(const s of sides){
    if(towers===2||s===1)minaret(k,s*w*.43,w*.4,h,trim,w*.1);
    for(let i=-4;i<=4;i++){
      k.box(trim,i*w*.085,y*.46,s*w*.35,w*.016,y*.92,w*.036);
      k.box(gold,i*w*.085,y*.92,s*w*.35,w*.086,.48,w*.045);
    }
  }
}

export function pier(k,w,d,tile,crane){
  k.box(stone,0,.75,0,w,1.5,d);
  hall(k,-w*.13,-d*.17,w*.55,d*.42,1.5,5,white,tile,7);
  for(let i=-4;i<=4;i++){
    circle(k,ink,1.8,.65,.8,w*i*.11,d*.47);
    k.box(ink,w*i*.11,.85,d*.5,1,1.7,.4);
  }
  if(crane){
    const x=w*.33;
    k.box(gold,x,8,0,2,14,2);
    k.beam(gold,[x-4,13,-4],[x+4,22,17],.85);
    k.beam(slate,[x+4,22,17],[x+4,9,17],.1);
    k.box(sea,x,13,1,3,3,3);
    for(let i=0;i<4;i++)k.box(i%2?red:sea,x-9,2.9,i*3-6,8,2.8,2.6);
  }
}
