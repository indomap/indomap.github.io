import * as THREE from 'three';
import { facet, hipped } from '../../../src/models/kawasan/bogor.js';

export function plans({ shore }){
  return {
    sarangan:[485050,165395,0,754,502,36,[shore]]
  };
}

export function rows({ shore, group, cream, white, tile, slate, brick, gold, blue, tree }){
  function lake(k){
    const {box,shape}=k;
    // Keep the shoreline concave and leave the built-up eastern bank free.
    const ring=[];
    for(let i=0;i<shore.length;i+=2)ring.push(new THREE.Vector2(shore[i],shore[i+1]));
    for(const tri of THREE.ShapeUtils.triangulateShape(ring,[]))
      facet(k,0x327f87,tri.map(i=>[ring[i].x,.71,ring[i].y]));
    // Forest on the hills around the lake; the ground itself rises there.
    for(let i=0;i<(k.detail?170:60);i++){
      const a=i*2.4,r=1.02+.24*((i*31%107)/107),x=370*r*Math.cos(a),z=250*r*Math.sin(a),y=k.ground(x,z);
      if(y>5)shape(tree,[0x30572e,0x377241,0x527d37,0x7a963f][i%4],x,y+5,z,12,13+i%9,12);
    }
    for(const [x,z] of [[360,3],[341,62],[365,116]]){
      box(0x77513c,x-16,1.35,z,47,.6,4.5);
      for(let i=0;i<8;i++){
        const u=x-37+i*5;
        for(const s of [-1,1])box(cream,u,1,z+s*2,.44,2,.44);
      }
      box(cream,x-32,1.3,z,11,1.1,10);
      for(const s of [-1,1])for(const t of [-1,1])box(brick,x-32+s*4,3.2,z+t*4,.35,4,.35);
      hipped(k,x-32,z,10,10,5.2,4,tile);
      for(let i=0;i<6;i++){
        const u=x-26+i*4,v=z+7;
        box(white,u,1.2,v,2.2,.95,8);
        box([blue,brick,gold][i%3],u,1.8,v,2.3,.38,7.8);
        box(slate,u,2.23,v,1.7,.64,4);
      }
    }
    for(let i=0;i<7;i++){
      const x=20+127*Math.sin(i*4),z=-104+34*i,f=k.frame(x,z,.35+i);
      f(white,0,1.22,0,9,1,2.8);
      f(i%2?blue:brick,0,1.83,0,9,.42,2.8);
      f(slate,0,2.4,0,4,1,2);
      for(const side of [-1,1])for(let j=0;j<6;j++)
        f(0xb6dcd4,-6-j*3,.79,side*(1.35+j*.7),2.8,.07,.64);
    }
  }

  return [
    {group,id:'sarangan',base:1291.9,name:'Telaga Sarangan',kind:'park',h:10,pad:95,draw:lake,view:{zoom:620,bearing:42,pitch:33,scaled:false}}
  ];
}
