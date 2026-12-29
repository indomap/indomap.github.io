import { hipped, pitched } from '../../../src/models/kawasan/bogor.js';

export function plans({ rect }){
  return {
    poten:[677212,193694,.045,94,106,16,[rect(47,53)]],
    pltuPaiton:[745246,169223.5,.161,530,220,213,[[-265,-88,-98,-88,-98,-110,116,-110,116,-79,235,-79,235,79,116,79,116,110,-98,110,-98,88,-265,88]]]
  };
}

export function rows({ group, pi, sides, white, slate, wood, tile, stone, gold, column, stack }){
  function temple(k){
    const {box,detail}=k;
    box(0xc4ad84,0,.38,0,94,.35,106);
    for(const s of sides)box(stone,s*46,1.7,0,1.4,2.6,105);
    for(const z of [-52,-19,16,52]){
      for(const s of sides){
        box(stone,s*25,1.8,z,42,2.6,1.3);
        box(0x363534,s*25,3.2,z,43,.35,1.6);
        for(let j=0;j<6;j++)box(j%2?stone:slate,s*(4.5-j*.21),1.28+j*1.19,z,5-j*.7,1.25,4.8-j*.67);
        if(detail)for(let i=1;i<7;i++)box(slate,s*i*7,2,z,1.3,3.2,1.7);
      }
    }
    for(const [x,z,w,d,n] of [[-17,-17,39,5,1],[-14,17,10,10,5],[26,28,9,9,3],
      [23,-34,10,10,3],[-29,35,15,10,1],[-29,-36,13,9,1],[26,0,13,7,1]]){
      box(stone,x,1.1,z,w+1,1.3,d+1);
      for(const s of sides)for(const t of sides)box(wood,x+s*(w/2-1),3.3,z+t*(d/2-1),.47,3.4,.47);
      box(wood,x,4+n,z,w*.43,n*2,d*.43);
      for(let i=0;i<n;i++)hipped(k,x,z,w-i*1.42,d-i*1.42,5+i*2.15,2.4,0x302e2a,{eave:wood});
      box(gold,x,5.9+n*2.15,z,.42,1.4,.42);
    }
  }

  function plant(k){
    const {box,shape,detail,beam}=k;
    const blue=0x3073a2;
    // Turbine hall and twin bank of boilers, west of the coal yard.
    box(0x9e9b92,0,.55,0,525,.8,217);
    box(white,0,17,0,69,34,211);
    pitched(k,0,0,215,73,34,6,blue,pi/2);
    for(const s of sides){
      const z=s*54;
      box(0x93acb8,71,32,z,61,64,83);
      box(blue,72,69,z,56,11,84);
      box(slate,110,18,z,32,36,50);
      box(white,174,14,z,35,28,43);
      shape(stack,white,145,106,z,20,212,20);
      for(let i=0;i<4;i++)shape(column,tile,145,205-i*15,z,13.6+i*.52,7.5,13.6+i*.52);
      shape(column,slate,145,212,z,11,.4,11);
      for(let i=-2;i<=2;i++){
        box(blue,-35,19,z+18*i,1,15,13);
        if(detail){
          box(white,40,35,z+18*i,1.4,70,1.4);
          for(let j=0;j<5;j++)beam(white,[39,12*j,z+18*i-8],[39,12*j+12,z+18*i+8],1);
        }
      }
      for(let j=0;j<4;j++){
        const x=-120-35*j;
        box(slate,x,9,z,25,18,50);
        for(let i=-2;i<=2;i++)box(white,x,21,z+i*9,19,6,3);
      }
      beam(slate,[114,32,z],[145,13,z],9);
      beam(blue,[-245,18,z],[0,34,z],4);
    }
  }

  return [
    {group,id:'poten',name:'Pura Luhur Poten',alias:['Sanggar Agung Poten'],kind:'culture',h:18,draw:temple,view:{zoom:178,bearing:156,pitch:28,scaled:false}},
    {group,id:'pltuPaiton',name:'PLTU Paiton',kind:'landmark',h:213,draw:plant,view:{zoom:535,bearing:325,pitch:22,scaled:false}}
  ];
}
