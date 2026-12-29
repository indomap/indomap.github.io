import { hipped } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    keratonSumenep:[777777.63,91426.81,-.155,114.23,92.95,18,[[-53.5,40.1,-57.1,-38,31.1,-46.5,57.1,-25.7,55.8,46.5,15.4,46.5]]],
    agungSumenep:[777328.84,91395.98,1.3987,71.07,51.07,25,[[35.4,-23,35.5,12.3,17.3,12.3,17.3,25.5,-18,25.5,-18.1,13,-35.4,13,-35.5,-22.6,-17.3,-22.6,-17.3,-25.5,18.5,-25.5,18.5,-23]]],
    kalianget:[786842,96680,.81,224,60,16,[[-112,-28,112,-28,112,2,62,2,57,13,27,13,27,4,-112,4]]]
  };
}

export function rows({ group, white, stone, steel, gold, clay, red, glass, wood, sides, mosque }){
  function port(k){
    const {box,building,text}=k,w=215;
    box(stone,0,1,-12,w,2,30);
    const x=37;
    building(-55,-19,60,15,6,white,0x4880a1,0,2);
    text('PELABUHAN KALIANGET',-55,6.4,-11,24);
    for(let i=-w/2+3;i<w/2;i+=7){
      box(steel,i,1,3.2,1.6,2.3,.8);
      box(gold,i,2.6,2,.27,1.3,.27);
    }
    const end=6;
    box(steel,x,2,end-3,12,.6,14);
    for(const s of sides){
      box(gold,x+s*5,8,end,.9,14,.9);
      box(steel,x+s*5,15,end,2,1.6,2);
      k.beam(gold,[x+s*5,2,end-9],[x+s*5,12,end],.23);
      box(gold,x+s*5,3.1,end-6,.24,.25,11);
    }
    box(gold,x,14,end,10,1,.9);
    // Roll-on ramp, open vehicle deck and raised wheelhouse.
    const ship=k.frame(x,end+26,0);
    ship(0x263e56,0,1,0,13,2,48);
    ship(red,0,.45,0,13.2,.7,48.3);
    ship(white,0,6.5,0,13,.9,45);
    for(const s of sides){
      for(let i=-4;i<=4;i++)ship(white,6*s,4,i*5,.7,4,.8);
      ship(white,s*6,7.4,0,.4,1.1,45);
      ship(0x347eba,s*6,5.8,0,.8,1.2,42);
    }
    ship(white,0,8.4,3,11,3,29);
    ship(glass,0,9,3,11.1,1.2,29.2);
    ship(white,0,10.8,12,12,2.2,8);
    ship(glass,0,11.3,12,12.2,1,8.1);
    ship(steel,0,13,10,.4,6,.4);
    if(k.detail)for(let i=-2;i<=2;i++)ship(i%2?steel:gold,2,3.3,i*6,3,2.5,5);
  }

  function palace(k){
    const {box}=k;
    box(0xddd1ad,0,.4,0,101,.7,77);
    for(const s of sides){
      k.building(s*38,-8,15,49,5,white,clay);
      box(white,26*s,2,38,42,4,1.5);
      box(clay,26*s,4,38,43,.8,2.3);
      for(let i=0;i<5;i++)k.tree(27*s,10+i*6,7+i%2);
    }
    k.building(0,-28,51,17,6,white,clay);
    box(white,0,1,0,45,1,33);
    box(red,0,1.6,0,12,.15,30);
    for(const s of sides)for(let i=-4;i<=4;i++){
      const x=i*5,z=14*s;
      box(wood,x,4.7,z,.75,6.8,.75);
      for(const y of [2,7.3])box(gold,x,y,z,1.2,.9,1.2);
    }
    hipped(k,0,0,46,33,8,5,clay,{cut:.57});
    hipped(k,0,0,25,15,13,5,clay);
    for(const s of sides){
      box(white,s*6,3,38,5,6,4);
      hipped(k,s*6,38,5,4,6,2,clay);
    }
    box(wood,0,6,38,9,1,4);
    hipped(k,0,38,9,4,7,3,clay);
  }

  return [
    {group,id:'keratonSumenep',name:'Keraton Sumenep',kind:'culture',h:18,draw:palace,view:{zoom:108,bearing:10,pitch:30}},
    {group,id:'agungSumenep',name:'Masjid Agung Sumenep',alias:["Masjid Agung Jami' Sumenep"],kind:'culture',h:25,draw:mosque,view:{zoom:84,bearing:92,pitch:24}},
    {group,id:'kalianget',name:'Pelabuhan Kalianget',kind:'transit',h:16,draw:port,pad:65,view:{zoom:183,bearing:18,pitch:28,scaled:false}}
  ];
}
