import { circle,globe,white,gold,slate,poles } from '../../kalimantan.js';

const bronze=0x263639,copper=0x485553,glass=0x274452;
function garuda(k){
  k.box(0x9c9a89,0,2,0,162,4,65);
  for(let j=0;j<5;j++){
    const w=134-j*8;
    k.box(glass,0,7+j*6,-4,w,6,44);
    k.box(bronze,0,10+j*6,-4,w+2,1,46);
  }
  // The lamellae fan out from a narrow base. A second, lower sweep
  // leaves an opening under the outer flight feathers.
  const count=k.detail?72:34;
  for(const s of [-1,1])for(let i=0;i<count;i++){
    const t=i/(count-1),step=79/count;
    const top=51+27*t**2-6*Math.sin(t*Math.PI),z=30-49*t*t;
    const root=[s*(5+60*t),5+38*t**3,z-2];
    const tip=[s*(8+81*t),top,z+2];
    k.beam(i%4?bronze:copper,root,tip,step*.62);
    k.beam(0x536460,tip,[tip[0]+s*2,top+1,z-8],step*.64);
    if(i&&i%4===0){
      const prev=t-4/(count-1);
      for(const f of [.32,.68,.9]){
        const rib=u=>[s*(5+60*u+f*(3+21*u)),(5+38*u**3)*(1-f)+f*(51+27*u**2-6*Math.sin(u*Math.PI)),28-49*u*u+4*f];
        k.beam(bronze,rib(prev),rib(t),.55);
      }
    }
    const y=36+17*t*t;
    k.beam(i%3?0x344644:0x455453,[s*(4+56*t),4+24*t*t,z+4],
      [s*(7+72*t),y,z+10],step*.62);
  }
  for(let i=-7;i<=7;i++){
    const t=Math.abs(i);
    k.beam(copper,[i*.82,7,37],[i*1.55,55-t*1.4,35-t*.64],1.52);
  }
  // Swept crest, brow and hooked bill in profile.
  k.shape(globe,bronze,-1,54,35,19,14,17);
  for(let i=-3;i<=3;i++)k.beam(copper,[i*2,56,40],[i*2-6,62-Math.abs(i),28],2);
  k.beam(0x58635e,[-2,55,41],[8,53,45],4);
  k.beam(copper,[8,53,45],[8,49,46],2.2);
  k.shape(globe,0x241d1a,1,56,43,2,1.4,1);
  k.box(0xb8ab99,0,1.95,39,42,3.9,14);
  // Landscaped axis toward Istana Negara, following the slope in short spans.
  for(let j=0;j<14;j++){
    const z=58+j*6;
    k.box(0xcac1b0,0,.32,z,50,.64,6.1);
    for(const s of [-1,1]){
      k.box(0x647b41,s*18,.75,z,10,.4,5.8);
      if(j%2)k.tree(s*18,z,7);
    }
  }
  for(let j=0;j<10;j++)k.box(0xcabea5,0,.2*(10-j),46+j,38,.4*(10-j),1.1);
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
  k.box(white,0,22,-7,116,2,67);
  k.box(0x999d96,0,23,-9,108,1,57);
  k.box(white,0,24,-13,76,2,34);
  for(let i=-6;i<=6;i++){
    circle(k,white,12,2.4,22,i*5.8,29);
    for(const y of [2,22])circle(k,gold,y,3,1,i*5.8,29);
  }
  k.box(white,0,24,28,81,3,15);
  k.box(white,0,25.6,28,82,.5,16);
  k.shape(globe,gold,0,24.8,36,2.4,4,1);
  for(const s of [-1,1]){
    k.beam(gold,[0,25,36],[s*4,27,36],1.3);
    for(let i=0;i<4;i++)circle(k,white,10,2,19,s*(41+i*5),27);
  }
  for(let j=0;j<8;j++)k.box(white,0,.17*j,40-j,44,.34*j+.3,1.1);
  for(const s of [-1,1]){
    for(let i=0;i<10;i++){
      k.box(glass,s*(8+i*4),9,-39.6,2.7,14,.6);
      k.box(0xd9cbae,s*(8+i*4),10,-40,3,.4,.6);
    }
    k.box(0x627942,s*46,.8,42,28,.8,12);
    for(let j=0;j<5;j++)k.tree(s*(34+j*6),44,7);
  }
  k.box(0xa12120,0,.76,48,5,.1,15);
  poles(k,0,55,30);
}
export const sites=[
  {id:'istanaGarudaIKN',name:'Istana Garuda',alias:['Kantor Presiden','Nusantara'],lon:116.6966,lat:-.95864,angle:.69,h:81,zoom:218,pitch:14,bearing:42,draw:garuda,
    outline:[[-93,-39,93,-39,93,22,58,48,58,142,-58,142,-58,48,-93,22]]},
  {id:'istanaNegaraIKN',name:'Istana Negara IKN',lon:116.69787,lat:-.960062,angle:.69,h:36,zoom:225,pitch:28,draw:negara,
    outline:[[-67,-54,67,-54,67,65,-67,65]]}
];
