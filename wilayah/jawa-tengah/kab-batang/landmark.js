import { pitched, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    pltuBatang:[328397.36,79490.16,-.5692,328,311,204,[[-128,66,200,66,200,-60,112,-60,112,-245,-128,-245]]]
  };
}

export function rows({ group, pi, glass, steel, spike, turned, site, tube }){
  // Batang power station: a long turbine hall, two boiler houses, their filters
  // and one banded chimney with the flues of both units. North is at the back.
  function pltu(k){
    const {box}=k,clad=0xeeeae0,grey=0x8d999f,navy=0x35617f,shade=0x55636b,m=k.detail?20:8;
    box(clad,12,16,8,244,32,26);box(navy,12,29,8,244.4,2.4,26.4);box(shade,12,5,8,244.5,10,26.5);
    box(clad,12,33.4,4,232,2.8,9);
    for(let i=0;i<m;i++){const u=-104+i*232/(m-1);box(grey,u,35.3,4,4,1.2,6);row(k,wall(u,21.3,0,8),1,14,6,8,{color:glass});}
    // Coal bunkers between the hall and the boilers, and the gallery that fills them.
    box(clad,-8,43,-28,216,16,13);box(navy,-8,50,-28,216.4,1.6,13.4);
    for(let i=0;i<=12;i++)box(grey,-114+i*17.7,17.5,-28,1.6,35,11);
    const gallery=(a,b,r)=>{k.beam(clad,a,b,r);if(k.detail)k.beam(navy,[a[0],a[1]+r,a[2]],[b[0],b[1]+r,b[2]],.7);};
    gallery([99,47,-28],[188,40,-24],3);gallery([188,36,-22],[165,16,54],2.6);
    box(clad,190,34,-24,13,20,13);box(clad,165,9,58,12,18,11);
    for(const [x,z] of [[185,-29],[195,-29],[185,-19],[195,-19]])box(grey,x,12,z,1.2,24,1.2);
    box(grey,140,21,-26,1.4,42,6);box(grey,176,13,18,1.4,26,5);
    for(const u of [-80,40]){
      const t=turned(k,u,-62),b=t.box;
      b(0x9aa5aa,0,30,0,38,56,28);
      // Open steel frame below, cladding above.
      for(const y of [12,24,36,48])for(const s of [-1,1]){b(grey,0,y,s*22,62,1.3,1.3);b(grey,s*30.5,y,0,1.3,1.3,45);}
      for(let i=0;i<=5;i++)for(const s of [-1,1])b(grey,-30.5+i*12.2,26,s*22,1.6,52,1.6);
      for(const s of [-1,1])for(const z of [-7.5,7.5])b(grey,s*30.5,26,z,1.6,52,1.6);
      if(k.detail)for(const s of [-1,1])for(let j=0;j<4;j++)for(const e of [-1,1])t.beam(grey,[e*30.5,j*12,s*22],[e*18.3,j*12+12,s*22],.35);
      b(clad,0,60.5,0,64,17,47);b(navy,0,55,0,64.5,3,47.5);b(navy,0,66.6,0,64.5,1.6,47.5);
      b(shade,0,71,0,44,4.4,26);b(clad,0,73.6,0,46,.9,28);
      for(let i=0;i<(k.detail?7:3);i++)b(shade,(i-(k.detail?3:1))*(k.detail?8.6:19),61,23.6,k.detail?4:9,6,.5);
      // Catalyst house, ducts, dust filters and the scrubber.
      b(clad,0,33,-32,42,26,16);b(grey,0,10,-32,38,20,12);
      for(const s of [-1,1])b(grey,s*12,25,-60,9,9,44);
      for(const s of [-1,1]){
        b(0xb9bfbe,s*11.6,17,-99,21,15,46);pitched(t,s*11.6,-99,47,21.6,24.6,2.6,0xd9d9d2,pi/2);
        for(let i=0;i<4;i++){t.shape(spike,grey,s*11.6,7,-116+i*11.4,19*1.4,-6,10.5*1.4);b(steel,s*20,4.7,-116+i*11.4,1,9.4,1);b(steel,s*3,4.7,-116+i*11.4,1,9.4,1);}
      }
      b(clad,u<0?-6:6,13,-134,26,26,16);
      tube(t,clad,0,-155,0,30,9.5);tube(t,grey,0,-155,30,36,9.5,3.5);
      k.beam(clad,[u,34,-217],[-8.8,34,-223.5],3.6);
    }
    box(0x5f8a94,-8,15,-145,18,30,47);box(clad,-8,30.4,-145,18.6,.8,47.6);
    // Chimney, 200 m by comparison with the boilers, banded near the top.
    const r=y=>10.4-y*.0165;
    tube(k,0xa9adaa,-8.8,-223.5,0,140,r(0),r(140));
    for(let i=0;i<8;i++)tube(k,i%2?0xf0ede4:0xd2502c,-8.8,-223.5,140+i*7,147+i*7,r(140+i*7),r(147+i*7));
    tube(k,shade,-8.8,-223.5,196,198,r(196));for(const s of [-1,1])tube(k,0xc4c6c1,-8.8+s*3.3,-223.5,196,202,2.4);
    for(const [x,z,q] of [[-88,54,8.2],[25,54,8.2],[-112,46,5]]){tube(k,0xf4f2ea,x,z,0,q*1.5,q);tube(k,0xe2dfd4,x,z,q*1.5,q*1.8,q,q*.25);}
    for(const x of [-52,60])for(let i=0;i<3;i++){box(0x9aa79f,x+i*13,4,32,9,8,8);box(grey,x+i*13,4,37,7,6,1.6);for(const s of [-1,0,1])box(0x6d4a35,x+i*13+s*2.4,9.6,32,.7,3.4,.7);}
  }

  return [
    {group,id:'pltuBatang',name:'PLTU Batang',alias:['PLTU Ujungnegoro','Pembangkit Batang'],kind:'landmark',h:203,pad:6,draw:site(pltu),view:{zoom:300,bearing:-22,pitch:17}}
  ];
}
