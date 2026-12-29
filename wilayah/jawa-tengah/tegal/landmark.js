import { facet, hipped, pitched, round, row, steps, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    tegalKA:[255366.47,75852.54,-1.5645,83.8,11.7,15,[[-41.9,1.3,-41.9,-5.9,41.9,-5.9,41.9,-.4,30.3,-.4,30.3,.9,4.2,.9,4.2,5.9,-7.2,5.9,-7.2,1.3]]],
    peronTegal:[255382.21,75853.11,-1.5645,85.4,18.7,8,[[-42.7,9.4,-42.7,-9.2,42.7,-9.4,42.7,9.2]]],
    birao:[255259.7,75778.52,.0213,106.5,27.5,20,[[-53.3,-13.7,-53.3,8.3,-12,8.3,-12,13.7,11.8,13.7,11.7,8.4,53.3,8.4,53.3,-13.7,14.6,-13.7]]]
  };
}

export function rows({ group, pi, white, stone, dado, glass, tile, rust, steel, dark, red, wood, canopy, kai }){
  // Tegal: long low wings, a two-storey hall with an arched window and a roof lantern.
  function tegal(k){
    const {box}=k;
    for(const [x,w] of [[-26,31.8],[23.6,36.6]]){
      box(white,x,2.4,-2.6,w,4.8,6.4);
      box(dado,x,.6,-2.6,w+.16,1.2,6.56);
      pitched(k,x,-2.4,w+1.4,9.6,4.7,2.9,tile);
      pitched(k,x,-2.4,w*.5,4.6,6.5,1.65,rust);
      row(k,wall(x,.6,0,w),Math.round(w/4),1.2,1.9,2.4,{color:glass,trim:white});
      box(steel,x,3.75,2.5,w,.2,3.8);
      for(let i=0;i<=5;i++)box(white,x+(i/5-.5)*(w-1),1.85,4.2,.26,3.7,.26);
    }
    box(white,-1.5,2.3,0,18,4.6,11.8);
    box(dado,-1.5,.65,.05,18.2,1.3,11.9);
    row(k,wall(-1.5,5.9,0,18),5,.1,2.5,3.6,{color:dark,trim:stone,geo:round,step:3.45});
    box(0x2f6fa3,-1.5,3.9,6.2,3.4,.7,.2);
    box(steel,-1.5,4.75,1.3,19.4,.3,14);
    // Upper hall with cut corners.
    box(white,-1.5,7.4,0,12.6,5.4,9.4);
    box(white,-1.5,7.4,0,15,5.4,6.2);
    for(const s of [-1,1]){
      facet(k,white,[[-1.5+s*6.3,4.8,4.7],[-1.5+s*7.5,4.8,3.1],[-1.5+s*7.5,10.1,3.1],[-1.5+s*6.3,10.1,4.7]],[s,0,1]);
      row(k,wall(-1.5+s*4.4,4.7,0,3),1,5.6,2.3,3.2,{color:glass,trim:0xffffff});
      row(k,wall(-1.5+s*7.5,0,s*pi/2,6),2,6.2,1.1,2.1,{color:glass,trim:0xffffff,step:2.6});
      box(wood,-1.5+s*7.4,9.6,0,1.6,.24,8);
    }
    row(k,wall(-1.5,4.7,0,5),1,5.6,3.5,3.9,{color:glass,trim:0xffffff,geo:round});
    for(let i=-1;i<=1;i++)box(white,-1.5+i*1.1,7.2,5.05,.12,3.2,.12);
    hipped(k,-1.5,0,15.4,10.4,10.1,4.6,tile,{over:1.2});
    facet(k,tile,[[-4.4,10.2,6],[-1.5,11.9,6],[-1.5,11.9,2.6],[-4.4,10.2,4.2]]);
    facet(k,tile,[[1.4,10.2,6],[-1.5,11.9,6],[-1.5,11.9,2.6],[1.4,10.2,4.2]]);
    facet(k,white,[[-3.9,10.1,5.8],[.9,10.1,5.8],[-1.5,11.6,5.8]],[0,0,1]);
    box(stone,-1.5,14.6,0,2.7,1.1,1.8);
    hipped(k,-1.5,0,3,2.1,15.1,1.3,rust,{over:.55});
    box(dark,-1.5,17,0,.09,1.8,.09);
    kai(k,-.6,5.5,6.6,'Tegal',1.35);
    box(stone,9.5,5.5,13,.11,11,.11);
    for(let i=0;i<2;i++)box(i?red:white,10.7,9.7+i*.75,13,2.3,.75,.06);
    box(0x8f9698,0,.35,-7.6,84,.7,3);
    box(0xe4b63c,0,.72,-8.8,84,.05,.22);
    canopy(k,.7,-15.8,85,18.4,6.7,0x7d868a,[-7.3,-23.6]);
  }

  // Birao, the office of the Semarang–Cheribon steam tram: arcades between towers.
  function birao(k){
    const {box}=k,roof=0x633329;
    for(const s of [-1,1]){
      const x=s*34;
      box(white,x,5.3,-2.7,38.4,10.6,18);
      box(dado,x,.55,-2.7,38.7,1.1,18.3);
      pitched(k,x,-2.7,39.6,20,10.5,5.6,roof);
      for(const [z,yaw] of [[6.3,0],[-11.7,pi]]){
        row(k,wall(x,z,yaw,37),k.detail?11:6,1.1,2.1,3.7,{color:0x3a4a50,trim:0xffffff,geo:round});
        row(k,wall(x,z,yaw,37),k.detail?11:6,6.6,2.1,2.5,{color:glass,trim:0xffffff});
        box(white,x,5.9,z*1.04,38.6,.35,1.1);
      }
      if(k.detail)for(let i=-1;i<=1;i++){
        box(white,x+i*11,12.7,4.5,2.6,2,3);
        row(k,wall(x+i*11,6,0,2),1,12,1.5,1.1,{color:glass});
        pitched(k,x+i*11,4,3.8,3.4,13.6,1,roof,pi/2);
      }
      // Square stair towers with a stepped crown on both sides of the entrance.
      box(white,s*14,8.8,-1,7.6,17.6,12);
      box(dado,s*14,.55,-1,7.9,1.1,12.3);
      box(white,s*14,18.6,-1.6,6,2,8.4);
      box(stone,s*14,17.6,-1,8.2,.45,12.6);
      box(stone,s*14,19.7,-1.6,6.5,.3,8.9);
      row(k,wall(s*14,5,0,7),1,1.4,2.2,4,{color:glass,trim:0xffffff,geo:round});
      row(k,wall(s*14,5,0,7),1,7.4,2,4.4,{color:glass,trim:0xffffff});
      row(k,wall(s*14,5,0,5),3,14.2,.7,1.4,{color:dark});
      row(k,wall(s*17.8,-1,s*pi/2,10),2,12.7,1.2,2,{color:glass});
      // End pavilions.
      box(white,s*50.8,6,-2.7,5,12,21.5);
      pitched(k,s*50.8,-2.7,23,6.6,12,3,roof,pi/2);
      row(k,wall(s*50.8,8.05,0,4),1,6.8,2,3,{color:glass,trim:0xffffff,geo:round});
    }
    box(white,0,6.6,1,20.8,13.2,24);
    box(dado,0,.55,1,21,1.1,24.3);
    hipped(k,0,0,21,23,13.2,5,roof,{over:.6});
    row(k,wall(0,13,0,20),5,1.1,2.4,4.1,{color:0x3a4a50,trim:0xffffff,geo:round});
    row(k,wall(0,13,0,20),5,7.4,2.3,3.6,{color:glass,trim:0xffffff});
    box(wood,0,5.9,15.2,9.6,.35,4.6);
    for(const s of [-1,1]){
      box(white,s*4.2,3,16.9,.45,5.7,.45);
      box(white,s*9.7,7.4,13.2,1,13.6,.7);
    }
    steps(k,wall(0,13.2,0,8),8,4,1.05,0,.5);
    box(white,0,-.2+7.05,14,20,.24,1.7);
  }

  return [
    {group,id:'tegalKA',name:'Stasiun Tegal',kind:'transit',h:18,parts:['peronTegal'],pad:12,draw:tegal,view:{zoom:92,bearing:-68,pitch:21}},
    {group,id:'birao',name:'Gedung Birao Tegal',alias:['Gedung SCS','Lawang Satus'],kind:'culture',h:20,pad:10,draw:birao,view:{zoom:118,bearing:24,pitch:22}}
  ];
}
