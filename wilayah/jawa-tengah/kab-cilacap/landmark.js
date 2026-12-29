import * as THREE from 'three';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, pitched, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    cilacapKA:[240373.03,171879.24,1.5538,68.4,28.4,22,[[34.2,-14.2,34.2,7.8,18.5,7.8,18.5,14.2,-14.3,14.2,-14.3,7.5,-34.2,7.5,-34.2,-14.2]]]
  };
}

export function rows({ group, pi, dado, glass, dark, post, canopy }){
  // Cilacap, rebuilt in 1943: a flat colonnade and a clock tower.
  function cilacap(k){
    const {box}=k,pale=0xe9edf1,trim=0x8f9aa6;
    for(const [x,w] of [[-24.6,19],[26.4,15.6]]){
      box(pale,x,2.1,3.9,w,4.2,7);
      box(dado,x,.5,3.9,w+.14,1,7.14);
      pitched(k,x,3.9,w+.8,8.6,4.2,1.7,0x874233);
      row(k,wall(x,7.4,0,w),Math.round(w/3.6),1.3,1.9,1.7,{color:glass,trim:0xffffff});
    }
    box(pale,2.1,4.4,5.6,32.8,8.8,10.6);
    box(dado,2.1,.6,5.6,33,1.2,10.8);
    box(pale,2.1,8.9,7.3,34,1.1,14.6);
    box(trim,2.1,9.5,7.3,34.5,.24,15.1);
    for(let i=0;i<9;i++){
      if(i===4)continue;
      const x=-13.6+i*3.93;
      box(pale,x,4.3,13.7,.95,8.4,.95);
      box(dado,x,.9,13.7,1.05,1.8,1.05);
      if(i<8)row(k,wall(x+1.96,10.9,0,3),1,2.2,1.5,4.2,{color:glass,trim:0xffffff});
    }
    // Fins over the entrance and its canopy.
    for(let i=0;i<7;i++)box(i%2?dark:0xffffff,-.3+i*.78,6.6,11.3,.4,3,.9);
    box(dark,2.1,1.9,11,4.4,3.7,.2);
    box(trim,2.1,4.4,13.8,8.6,.4,6.6);
    for(const s of [-1,1])k.shape(post,pale,2.1+s*3.4,2.1,16.2,.42,4.2,.42);
    sign(k,wall(2.1,14.95,0,16),'STASIUN CILACAP',9.95,1.05,'#c2322b',.06);
    // Tower, slightly battered, with its round clock.
    const at=(y,s,t)=>[-17.2+s*(2.7-y*.026),y,9.6+t*(2.5-y*.024)];
    for(const [a,b] of [[[-1,1],[1,1]],[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]]])
      facet(k,pale,[at(0,...a),at(0,...b),at(21,...b),at(21,...a)],[a[0]+b[0],0,a[1]+b[1]]);
    box(trim,-17.2,21.1,9.6,4.7,.4,4.4);
    for(let i=0;i<4;i++){
      const yaw=i*pi/2,f=k.frame(-17.2,9.6,yaw),o=i%2?2.25:2.05;
      const g=new THREE.CylinderGeometry(.5,.5,1,20).rotateX(pi/2);
      k.shape(g,trim,-17.2+Math.sin(yaw)*o,18.4,9.6+Math.cos(yaw)*o,2.3,2.3,.3,yaw);
      k.shape(g,0xffffff,-17.2+Math.sin(yaw)*(o+.1),18.4,9.6+Math.cos(yaw)*(o+.1),1.9,1.9,.3,yaw);
      f(dark,0,18.75,o+.3,.1,.8,.05);f(dark,.28,18.4,o+.3,.6,.1,.05);f(dark,0,16.2,o,.4,1,.2);
    }
    box(0x92989a,0,.35,-1.5,68,.7,2.6);
    box(0x92989a,0,.35,-11.6,68,.7,4);
    canopy(k,0,-6.9,67,13.6,5.8,0x7d868a,[-.6,-12.4]);
  }

  return [
    {group,id:'cilacapKA',name:'Stasiun Cilacap',kind:'transit',h:23,pad:12,draw:cilacap,view:{zoom:78,bearing:70,pitch:19}}
  ];
}
