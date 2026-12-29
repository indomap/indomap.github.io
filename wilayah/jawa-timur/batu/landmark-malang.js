import * as batu from './landmark.js';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, wall } from '../../../src/models/kawasan/bogor.js';

export function rows({ group, sides, ivory, trim, brass, steel, glass, red, ball }){
  function museum(k){
    batu.exhibits(k);
    const {detail}=k,x=92.16,z=-18.33,a=-.0767,box=k.frame(x,z,a);
    const point=([u,y,v])=>[x+u*Math.cos(a)+v*Math.sin(a),y,z-u*Math.sin(a)+v*Math.cos(a)];
    const shape=(g,c,u,y,v,w,h,d)=>k.shape(g,c,...point([u,y,v]),w,h,d,a);
    box(ivory,0,6,0,45,12,42);
    box(glass,0,8,21,42,6,.5);
    for(const s of sides){
      box(red,s*20,7,19,4.5,14,6);
      box(steel,s*21,14,19,5.8,.7,7);
      box(glass,s*22.55,8,0,.4,5.5,34);
      for(let i=-3;i<=3;i++)box(red,s*22.8,8,i*5,.48,6,.3);
    }
    box(steel,0,12.2,0,45.5,.55,42);
    box(glass,0,3.2,21.3,14,6.3,.6);
    box(brass,0,6.5,23,35,1.9,5.5);
    sign(k,wall(x,z,a,35),'MUSEUM ANGKUT',6.5,1.6,'#203d55',25.81);
    if(detail)for(let i=-7;i<=7;i++)box(trim,i*2.4,8,21.39,.25,6,.22);
    // The rooftop aircraft faces across the main hall.
    shape(ball,trim,0,16,-3,35,4.9,4.6);
    box(trim,-1,15.8,-3,5,.53,34);
    box(trim,12,16,-3,3,.43,13);
    facet(k,red,[[9,17,-3],[16,17,-3],[15,23,-3],[13,23,-3]].map(point),[0,0,1]);
    facet(k,red,[[9,17,-3],[16,17,-3],[15,23,-3],[13,23,-3]].map(point),[0,0,-1]);
    for(const s of sides){
      shape(ball,red,-2.8,14.7,-3+s*7,5,2.3,2.3);
      if(detail)for(let i=-5;i<6;i++)box(steel,i*2,16.6,-3+s*2.22,.95,.55,.3);
    }
  }

  return [
    {group,id:'museumAngkut',name:'Museum Angkut',alias:['Pasar Apung Nusantara','Gangster Town'],kind:'culture',h:23,draw:museum,view:{zoom:235,bearing:25,pitch:38,portrait:[445,69,47],scaled:false}}
  ];
}
