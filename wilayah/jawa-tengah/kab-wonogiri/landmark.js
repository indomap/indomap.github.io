import * as THREE from 'three';
import { at } from '../../../src/models/bsd-landmarks.js';
import { embankment, facet, hipped, pitched, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    gajahMungkur:[452666,183238,-0.1980,112.7,297.7,44,[[-39.8,25.3,-38.2,-2.5,-29.8,-16.5,-16.5,-.8,-15.9,-43.7,-9.4,-250,9.7,-251.8,18.8,-58.8,20.4,-20.4,42.5,-21.8,64.3,-35.3,72.9,-12.6,66.3,45.9,46.7,39.6,24.3,19.6,20,8.2,-18.8,7.9,-34.5,31.4]]],
    tubuhWonogiri:[453030,183026,0.5667,732.1,18.3,44,[[-354.6,-5.2,377.4,-6.4,375.8,9.2,-353.7,12]]],
    pltaWonogiri:[452785.9,183053.2,-.7308,38.9,26.9,10,[[-19.5,-13.5,19.5,-13.5,19.5,13.5,-19.5,13.5]]],
    tangkiWonogiri:[452726,183142,-.198,30,20,12,[[-8,-9,24,-6,24,7,8,9,-8,9]]]
  };
}

export function rows({ group, pi, tau, white, glass, drum, disc, range, both, onGround, lane, lay, range2 }){
  // Wonogiri dam, y 0 at 112 m. The chute runs north (-v) from four gates, the
  // rockfill dam goes off to the north-east, the reservoir lies in the south.
  function wonogiri(k,p){
    const {box,beam}=k,blue=0x2d6fc4,dull=0x8d8b83,dark2=0x6f6e68,road=0x8f8a80,grassy=0x5f7d3e,floorAt=v=>15+(v+10)*.05,west=v=>-15.5-v*.029,east=v=>18+v*.0375;
    const d=onGround(k,p,'tubuhWonogiri');
    embankment(d,{from:-350,to:356,top:30,width:9,up:{run:2,colors:[0x7f8a55,0x8d7d68,0x857562]},down:{run:2.2,colors:[0x9b8f7c,0x8b806f]},road});
    // The rounded end of the dam beside the spillway.
    const cone2=range2(k.detail?13:7,i=>{const a=i*pi/(k.detail?12:6),x=-Math.sin(a),z=Math.cos(a);let l=0;while(l<90&&29.9-l/2.1>d.ground(-350+x*l,z*(4.5+l))-.4)l+=1.5;return [-350+x*l,29.9-l/2.1,z*(4.5+l)];});
    range(cone2.length-1,i=>facet(d,0x928672,[[-350,29.9,i<cone2.length/2-1?4.5:-4.5],cone2[i],cone2[i+1]]));
    if(k.detail)range(47,i=>both(s=>d.box(i%2?0xf0eee6:0x4f8a4a,-326+i*14.8,30.5,s*4.1,1,1,.3)));range(k.detail?12:0,i=>d.beam(0xb8bcbd,[-320+i*60,30,3.8],[-320+i*60,36,3.8],.12));
    // Chute: floor, side walls and the banks behind them.
    const n=k.detail?16:6;
    range(n,i=>{const a=-10-240*i/n,b=-10-240*(i+1)/n,fa=floorAt(a),fb=floorAt(b),h=v=>floorAt(v)+10.5+v*.018;
      facet(k,i%2?0xa19b8c:0x979183,[[west(a),fa,a],[east(a),fa,a],[east(b),fb,b],[west(b),fb,b]]);
      for(const [e,s] of [[west,-1],[east,1]]){facet(k,dull,[[e(a),fa,a],[e(b),fb,b],[e(b),h(b),b],[e(a),h(a),a]],[-s,0,0]);facet(k,0xb7b4a9,[[e(a),h(a),a],[e(b),h(b),b],[e(b)+s,h(b),b],[e(a)+s,h(a),a]]);
        const g=v=>k.ground(e(v)+s*17,v)-.6;facet(k,grassy,[[e(a)+s,h(a),a],[e(b)+s,h(b),b],[e(b)+s*17,g(b),b]]);facet(k,grassy,[[e(a)+s,h(a),a],[e(b)+s*17,g(b),b],[e(a)+s*17,g(a),a]]);}});
    // Weir, piers, radial gates, the road bridge and the hoist deck.
    box(dull,1.2,14,-5,36,10,12);facet(k,dull,[[-16,19,-11],[18,19,-11],[17.6,14.5,-22],[-15,14.5,-22]],[0,1,-1]);
    range(5,i=>{const u=-16.6+i*8.8;box(0xa3a095,u,19,-1,1.5,20,21);box(0xa3a095,u,28.2,-9,1.3,2,6);
      if(i<4){range(5,j=>{const a=-.5+j*.25;box(blue,u+4.4,23.2+Math.sin(a)*8,-1+(Math.cos(a)-1)*8,7.3,2.1,.4);});
        const c=u+4.4;box(0x3f7fd0,c,30.2,-7.5,4.6,1.4,2);both(s=>k.shape(disc,blue,c+s*2.6,30.6,-7.5,1.8,1.8,.7,pi/2));}});
    box(0xb0ada2,1,29.2,-7.6,37,.7,5.4);box(road,1,29.6,3.6,41,.9,8);both(s=>{const v=3.6+s*3.8;box(blue,1,31,v,40,.16,.12);range(k.detail?19:7,i=>box(0xeceae2,-18.6+i*39/(k.detail?18:6),30.5,v,.3,1.1,.3));});
    box(0xf1f0ea,1,34,-7.6,38.6,.3,5.6);both(s=>range(k.detail?10:4,i=>box(0xb8403a,-17.6+i*37.2/(k.detail?9:3),31.8,-7.6+s*2.4,.22,4.4,.22)));
    hipped(k,20.6,-4.1,4,4,33,1.4,blue,{over:.5});box(0xdfe3e6,20.6,31.5,-4.1,3.4,3,3.4);
    // Level yard of the intake behind its curved wall, and the yard in the west.
    const y=30.06,wallRing=(list,c)=>range(list.length-1,i=>{const [a,b]=[list[i],list[i+1]],m=[b[1]-a[1],0,a[0]-b[0]];for(const s of [1,-1])facet(k,c,[[a[0],12,a[1]],[b[0],12,b[1]],[b[0],y,b[1]],[a[0],y,a[1]]],m.map(v=>v*s));});
    const yard=[[18,-1.6],[32.5,-10.6],[68.4,-45.3],[80,-38.5],[68,-11.6],[59.6,12.5],[60.6,48],[44.5,39],[28.6,25.9],[20.8,12.1]],lot=[[-19.8,3],[-29.6,-10.4],[-38.9,-41.2],[-47.7,-39.4],[-39.2,28.3],[-26.3,21.6],[-18.4,9.8]];
    facet(k,road,[yard[0],yard[1],yard[4],yard[5],yard[7],yard[8],yard[9]].map(([u,v])=>[u,y,v]));facet(k,road,[yard[1],yard[2],yard[3],yard[4]].map(([u,v])=>[u,y,v]));facet(k,0x9a8f6a,[yard[5],yard[6],yard[7]].map(([u,v])=>[u,y,v]));
    facet(k,0x6c6b69,[lot[0],lot[1],lot[4],lot[5],lot[6]].map(([u,v])=>[u,y,v]));facet(k,0x6c6b69,[lot[1],lot[2],lot[3],lot[4]].map(([u,v])=>[u,y,v]));
    wallRing([...yard,yard[0]],dark2);wallRing([...lot,lot[0]],dark2);
    if(k.detail)for(const l of [yard.slice(5),lot.slice(4)])range(l.length-1,i=>lane(k,l[i],l[i+1],.2,y+1,.14,blue));
    // Intake tower: portal, red gate, overhanging hoist room and outside stairs.
    const t=k.frame(47.7,3.7,-pi/2+.1),b2=0x245aa6;both(s=>{t(blue,s*3.7,y+4.4,0,1.4,8.8,7.4);t(b2,s*3.7,y+4.4,3.75,.7,8.8,.3);});t(0xb23a32,0,y+3.6,2.2,6,7.2,.4);t(blue,0,y+7.6,2.4,6,1.2,.6);
    t(b2,0,y+9.2,0,10.6,.7,9);t(0x3c7ccc,0,y+11,0,10,3.2,8.4);row(k,at({x:47.7,z:3.7,yaw:-pi/2+.1},0,4.2).reduce((o,v,i)=>({...o,[i?'z':'x']:v}),{yaw:-pi/2+.1,len:9}),4,y+10.2,1.5,1.6,{color:glass});
    t(b2,0,y+13.1,0,12,1,10.4);t(0xc9ced2,0,y+13.75,0,10.8,.4,9.2);range(3,i=>{t(blue,6.6,y+1.8+i*2.8,(i%2?1:-1)*1.2,2.6,1.1,4.6);t(b2,6.6,y+2.8+i*2.8,(i%2?-1:1)*2.6,2.6,1.2,2);});
    // Surge tank on the knoll.
    const g=k.ground(40,-106)-1;k.shape(new THREE.CylinderGeometry(.5,.5,1,k.detail?28:14,1,true),0x3a78c8,40,g+5,-106,17.4,9,17.4);k.shape(drum,0xd6dade,40,g+9.6,-106,18.2,.5,18.2);k.shape(drum,0x20303a,40,g+9.7,-106,16,.5,16);
    if(k.detail)range(14,i=>{const a=i*tau/14;box(0xdfe3e6,40+Math.sin(a)*8.8,g+5,-106+Math.cos(a)*8.8,.5,9,.3,a);});k.frame(58,-101,-.8)(0x3468c0,0,k.ground(58,-101)+1.4,0,8.6,3.4,5);
    // Stone terraces with the name of the dam, read from the water.
    const lift=(u,v)=>k.ground(u,v)+1.8;
    const m=k.detail?14:5,us=[-86,-78,-68.6,-59,-50];range(m,i=>{const a=32+140*i/m,b=32+140*(i+1)/m;range(4,j=>facet(k,j%2?0x8a7a66:0x67665f,[[us[j],lift(us[j],a),a],[us[j+1],lift(us[j+1],a),a],[us[j+1],lift(us[j+1],b),b],[us[j],lift(us[j],b),b]]));});
    for(const [word,u,v,h] of [['BENDUNGAN',-73.4,142,5.6],['SERBAGUNA',-73.4,80,5.6],['WONOGIRI',-63.8,106.6,5.6]]){const up=k.ground(u-4,v),low=k.ground(u+4,v),tilt=Math.atan2(8,Math.max(.1,up-low));lay(k,word,u,Math.max((up+low)/2,k.ground(u,v),k.ground(u,v+18),k.ground(u,v-18))+2.7,v,h,pi/2,tilt,'#f7f6f0');}
    // Floating boom.
    const f=[[88,52],[125,64],[134,150],[85,150],[37,164]],l=k.ground(100,110)+.9;range(4,i=>beam(0xe0762c,[f[i][0],l,f[i][1]],[f[i+1][0],l,f[i+1][1]],.5));
    // Power house below the dam.
    const h=onGround(k,p,'pltaWonogiri'),e=Math.max(h.ground(-15,0),h.ground(15,0),h.ground(0,10),h.ground(0,-10));h.box(white,0,e+2,0,37,14,25);row(h,wall(0,12.5,0,36),8,e+3,2.6,2.4,{color:glass});row(h,wall(0,-12.5,pi,36),8,e+3,2.6,2.4,{color:glass});pitched(h,0,0,39,27,e+9,2.6,0xb4453c);
    lay(h,'P  L  T  A',0,e+10.9,6.8,5,0,1.36,'#ffffff');
  }

  return [
    {group,id:'gajahMungkur',base:112,name:'Waduk Gajah Mungkur · Wonogiri',alias:['Waduk Gajah Mungkur','Bendungan Serbaguna Wonogiri','Bendungan Wonogiri'],kind:'landmark',h:46,parts:['tubuhWonogiri','pltaWonogiri','tangkiWonogiri'],pad:60,draw:wonogiri,view:{zoom:210,bearing:60,pitch:24}}
  ];
}
