import { facet } from '../../../src/models/kawasan/bogor.js';

export function plans({ x0, z0, angle, pi }){
  return {
    suramadu:[x0,z0,angle,5450,30,146,[[-2725,-15,2725,-15,2725,15,-2725,15]]],
    ujung:[652966,112466,pi,141,246,16,[[-8,-46,15,-86,79,-90,94,-8,127,162,51,162,40,106,24,81,17,22,-8,2]]],
    // Keep roadside vegetation out of the water across the coastal seam.
    ujungMouth:[652956,112166,0,150,86,1,[[-75,-43,75,-43,75,43,-75,43]]]
  };
}

export function rows({ half, group, white, stone, steel, gold, red, sides, centre, span, profile, rise, crossing, ferryTerminal }){
  function bridge(k){
    const {box,beam,detail}=k;
    k.m.group.userData.crossing=crossing;
    const surface=u=>rise(u)+1.2;
    function strip(a,b,z,w,y,color){
      const h=surface(a)+y,j=surface(b)+y;
      facet(k,color,[[a,h,z-w/2],[b,j,z-w/2],[b,j,z+w/2],[a,h,z+w/2]]);
    }
    for(let i=1;i<profile.length;i++){
      const a=profile[i-1][0],b=profile[i][0];
      strip(a,b,0,30,0,0x505862);
      strip(a,b,0,1,.04,stone);
      for(const s of sides){
        const z=s*15;
        facet(k,stone,[[a,surface(a)-2,z],[b,surface(b)-2,z],[b,surface(b)+.75,z],[a,surface(a)+.75,z]],[0,0,s]);
        strip(a,b,s*14.75,.52,.76,white);
        strip(a,b,s*10,.23,.04,white);
        strip(a,b,s*.77,.18,.04,gold);
        if(detail)for(let u=a;u<b;u+=14)strip(u,Math.min(u+6,b),s*5,.17,.05,white);
      }
    }
    for(const s of sides){
      for(let i=0;i<=9;i++){
        const u=centre+s*(409+i*672/9),h=surface(u)-1;
        box(stone,u,h/2,0,5,h,16);
        box(white,u,h-1,0,7,2,28);
      }
      for(let u=centre+s*1121;Math.abs(u)<half-95;u+=40*s){
        const h=surface(u)-1;
        if(detail)for(const t of sides)box(stone,u,h/2,t*8,2.1,h,3);
        else box(stone,u,h/2,0,2.5,h,16);
        box(stone,u,h-.5,0,3,1,27);
      }
      const u=centre+s*span;
      box(stone,u,3,0,22,6,53);
      for(const t of sides){
        const foot=t*20,neck=t*12;
        beam(white,[u,5,foot],[u,88,neck],3.6);
        beam(white,[u,88,neck],[u,145,neck],3.4);
        box(red,u,145,neck,6,2,6);
        for(const side of sides)for(let j=1;j<=18;j+=detail?1:2){
          const end=u+side*(24+j*(side===s?9:10.5));
          beam(0xd95235,[u,88+3*j,neck],[end,surface(end)+.3,t*14.6],detail?.22:.45);
        }
      }
      for(const y of [35,86,142])box(white,u,y,0,7,5,y===35?36:24);
    }
    if(detail)for(let u=-half+25;u<half;u+=48){
      const y=surface(u);
      box(steel,u,y+4,0,.21,8,.21);
      box(steel,u,y+8,0,.22,.2,5.6);
      for(const s of sides)k.light(white,u,y+7.9,s*2.6,.6,.21,1);
    }
  }

  return [[
    {group,id:'suramadu',name:'Jembatan Suramadu',kind:'landmark',h:146,draw:bridge,view:{zoom:675,bearing:48,pitch:17,portrait:[980,21,25],scaled:false}}
  ], [
    {group,id:'ujung',name:'Pelabuhan Ujung Surabaya',alias:['Feri Ujung'],kind:'transit',h:16,parts:['ujungMouth'],draw:ferryTerminal,view:{zoom:188,bearing:119,pitch:33,scaled:false,minY:-7}}
  ]];
}
