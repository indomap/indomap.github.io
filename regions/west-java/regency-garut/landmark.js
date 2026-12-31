import { sign } from '../../../src/models/bsd-landmarks.js';
import { hipped, round, row, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    garutKA:[118236.66,114116.57,-.0266,88.8,13.5,14,[[-44.4,6.8,-44.4,-6.8,44.4,-6.8,44.4,6.7]]],
    cibatuKA:[126646.23,101586.28,.3155,62.6,11.4,9,[[-31.3,-5.7,-31.3,3.9,1.8,3.9,1.8,5.7,8.4,5.7,8.4,3.8,31.3,3.9,31.3,-5.6]]],
    agungGarut:[117935.41,114404.41,1.1395,51.6,50.2,38,[[25.5,-25.1,25.8,25.1,-25.5,25.1,-25.8,-25.1]]],
    cangkuang:[119944.5,101877.2,1.57,4.7,4.7,8,[[-2.35,-2.35,2.35,-2.35,2.35,2.35,.63,2.35,.63,3.85,-.63,3.85,-.63,2.35,-2.35,2.35]]]
  };
}

export function rows({ group, pi, white, steel, glass, terra, stone, black, green, dome, station }){
  function mosque(k){
    const {box}=k,cream=0xe5c580;
    box(cream,0,5.3,0,44,10.6,44);
    hipped(k,0,0,47,47,10.5,6.5,0x65372e,{cut:.54});
    k.shape(dome,0x92a2ab,0,17,0,21,17,21);
    for(let i=0;i<(k.detail?20:10);i++){
      const a=i*2*pi/(k.detail?20:10);
      for(let j=0;j<6;j++){
        const rib=t=>[10.54*Math.cos(a)*Math.cos(t),17+8.56*Math.sin(t),10.54*Math.sin(a)*Math.cos(t)];
        k.beam(steel,rib(j*pi/12),rib((j+1)*pi/12),.069);
      }
    }
    for(let i=0;i<4;i++){
      const yaw=i*pi/2,f=k.frame(0,0,yaw);
      row(k,wall(22*Math.sin(yaw),22*Math.cos(yaw),yaw,32),7,1,3.3,7.4,{color:glass,trim:white,geo:round});
      f(white,0,9,23,34,.6,4);
      for(let j=-3;j<=3;j++){
        f(stone,j*4.8,5,24,.78,10,.76);
        f(black,j*4.8,1.2,24,1.22,2.4,1.2);
      }
    }
    for(const x of [-21,21])for(const z of [-21,21]){
      box(cream,x,14,z,6.7,28,6.7);
      for(const [y,w] of [[6,8],[16,7.8],[27,7.6],[29,5.6]])box(black,x,y,z,w,.65,w);
      box(cream,x,28,z,5,2,5);
      for(let i=0;i<4;i++){
        const f=k.frame(x,z,i*pi/2);
        f(steel,0,11,3.4,.45,9.6,.12);
        f(steel,0,21,3.43,1.2,1.2,.12);
        for(const s of [-1,1])f(glass,s*1.3,5,3.42,1.35,1.66,.15);
      }
      for(let i=0;i<8;i++){
        const a=i*pi/4,q=y=>[x+Math.cos(a)*1.6,y,z+Math.sin(a)*1.6];
        k.beam(steel,q(29),q(31),.08);k.beam(steel,q(31),[x,36,z],.085);
      }
    }
    steps(k,wall(0,24,0,32),31,6,1.25,0,.51);
    box(green,0,8.8,24.8,14,1.9,.38);
    sign(k,wall(0,25,0,14),'MASJID AGUNG GARUT',8.8,.76,'#ffe8ac',.04);
  }

  function temple(k){
    const {box}=k,andesite=0x615e57;
    box(0x75914d,0,.08,0,15,.16,15);
    for(const [y,w,h] of [[0,4.7,.3],[.3,4.5,.33],[.63,4,.79],[1.42,4.5,.25],[1.67,2.9,2.63],[4.3,3.6,.35],[4.65,3.1,.58],[5.23,2.7,.58],[5.81,2.1,.55],[6.36,1.48,.5],[6.86,.9,.54],[7.4,.5,.46]]){
      box(andesite,0,y+h/2,0,w,h,w);
      box(0x888479,0,y+h-.06,0,w+.09,.12,w+.09);
      if(y>=4.3&&y<=6.36)for(const x of [-1,1])for(const z of [-1,1]){
        box(black,x*(w/2-.25),y+h+.1,z*(w/2-.25),.5,.42,.5);
        box(andesite,x*(w/2-.25),y+h+.44,z*(w/2-.25),.28,.36,.28);
      }
    }
    box(0x201f1e,0,2.77,1.51,1.07,2.2,.14);
    for(const s of [-1,1]){
      box(0x827d74,s*.72,2.9,1.64,.35,2.46,.45);
      for(let i=0;i<5;i++)box(andesite,s*.76,.93-i*.16,2.16+i*.35,.3,1.6-i*.27,.4);
    }
    steps(k,wall(0,1.64,0,2),.94,6,1.67,0,.38);
    if(k.detail)for(let i=0;i<8;i++)box(0x514f49,0,1.77+i*.31,0,2.93,.018,2.93);
  }

  return [[
    {group,id:'agungGarut',name:'Masjid Agung Garut',kind:'culture',h:37,draw:mosque,view:{zoom:81,bearing:75,pitch:17}},
    {group,id:'garutKA',name:'Stasiun Garut',kind:'transit',h:14,pad:19,draw:station,view:{zoom:85,bearing:12,pitch:21}},
    {group,id:'cibatuKA',name:'Stasiun Cibatu',kind:'transit',h:9,pad:28,draw:station,view:{zoom:64,bearing:34,pitch:20}}
  ], [
    {group,id:'cangkuang',name:'Candi Cangkuang',kind:'culture',h:8,pad:9,draw:temple,view:{zoom:19.5,bearing:285,pitch:32}}
  ]];
}
