import { circle,globe,white,gold,slate,poles } from '../../kalimantan.js';

const bronze=0x806044,copper=0xb28758,glass=0x274452;
function garuda(k){
  k.box(0x9c9a89,0,2,0,162,4,65);
  for(let j=0;j<5;j++){
    const w=134-j*8;
    k.box(glass,0,7+j*6,-4,w,6,44);
    k.box(bronze,0,10+j*6,-4,w+2,1,46);
  }
  // Each feather has an upward sweep, a receding tip and a separate copper edge.
  const count=k.detail?52:24;
  for(const s of [-1,1])for(let i=0;i<count;i++){
    const t=(i+.5)/count,x=s*(7+82*t),z=28-46*t*t;
    const top=48+29*Math.sin(t*1.68)-9*Math.sin(t*Math.PI),bottom=4+54*t**2;
    const step=82/count;
    k.box(i%4===0?copper:bronze,x,(top+bottom)/2,z,step*.82,top-bottom,7+14*(1-t),s*t*.42);
    k.beam(0xd1ac71,[x,top,z+3],[x+s*step*.55,top+1.1,z-4],step*.23);
    if(k.detail)k.box(0x493e36,x,(bottom+top)*.5,z+11-7*t,.24,top-bottom,.5);
  }
  for(let i=-6;i<=6;i++){
    const width=1.5,top=56-Math.abs(i)*1.1;
    k.box(copper,i*width,(top+8)/2,33-Math.abs(i)*.55,1.3,top-8,10);
  }
  k.shape(globe,bronze,0,52,34,20,14,15);
  k.beam(gold,[0,53,39],[4,51,46],2.1);
  k.box(glass,0,8,39,19,13,5);
  k.box(bronze,0,14.5,41,26,1,10);
  for(const s of [-1,1])for(let i=0;i<6;i++)k.tree(s*(26+8*i),35,7+i%3);
}
function negara(k){
  k.box(0xd7d2bb,0,.35,8,135,.7,112);
  k.box(white,0,11,-9,110,22,61);
  for(const s of [-1,1]){
    k.building(49*s,6,21,66,16,white,slate);
    for(let i=0;i<4;i++)k.tree(s*(37+i*7),53,7);
  }
  k.box(glass,0,12,23,74,18,2);
  for(let j=0;j<4;j++)k.box(slate,0,23+j*3,-7,121-j*18,3.1,69-j*12);
  for(let i=-6;i<=6;i++){
    circle(k,white,12,2.4,22,i*5.8,29);
    for(const y of [2,22])circle(k,gold,y,3,1,i*5.8,29);
  }
  k.box(white,0,24,28,81,3,15);
  k.box(gold,0,25.6,28,82,.5,16);
  for(let j=0;j<8;j++)k.box(white,0,.17*j,40-j,44,.34*j+.3,1.1);
  poles(k,0,55,30);
}
export const sites=[
  {id:'istanaGarudaIKN',name:'Istana Garuda',alias:['Kantor Presiden','Nusantara'],lon:116.6966,lat:-.95864,angle:.69,h:80,zoom:260,pitch:18,bearing:48,draw:garuda,
    outline:[[-93,-39,93,-39,93,22,26,47,-26,47,-93,22]]},
  {id:'istanaNegaraIKN',name:'Istana Negara IKN',lon:116.69787,lat:-.960062,angle:.69,h:36,zoom:225,pitch:28,draw:negara,
    outline:[[-67,-54,67,-54,67,46,-67,46]]}
];
