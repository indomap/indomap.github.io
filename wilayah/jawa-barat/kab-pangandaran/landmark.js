import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    nusawiru:[183034.35,170097.83,.3055,1403,30,20,[[-701.5,-15,701.5,-15,701.5,15,-701.5,15]]],
    apronNusa:[182969.04,170229.76,.3063,284,183,1,[[-111.6,-65.8,-141.8,-91.5,-129.5,6.4,-131.8,91.5,-98.5,89.8,-98.4,67.8,127.6,68.3,128,-74.1,141.8,-91,93.6,-90.9,102.8,-84.1]]],
    pantaiPgd:[201427,167758,-1.18,400,86,13,[[-200,65.8,-100,39.1,0,15.1,100,4,200,22.7,200,-10,100,-21,0,-12,-100,8,-200,12]]]
  };
}

export function rows({ group, pi, white, steel, blue, glass, terra, stone, black, gold, wood, green, cap }){
  function beach(k){
    const {box,beam}=k;
    const coast=[65.8,59.1,52.5,45.8,39.1,32.5,25.8,19.1,15.1,12.3,9.5,6.7,4,8.4,13.1,17.9,22.7];
    const width=[48,42,38,35,30,28,26,25,24,23,23,23,23,26,29,32,35];
    for(let i=0;i<16;i++){
      const x=i*25-200,z=coast[i],b=coast[i+1];
      const shore=u=>z+(b-z)*u/25;
      facet(k,0xe6c78c,[[x,.23,z-width[i]],[x+25,.23,b-width[i+1]],[x+25,.23,b-5],[x,.23,z-5]]);
      // Slope the wet sand down to the sea plane, five metres below land.
      for(const [start,end,y,h,c] of [[-5,1,.23,.12,0xc7ac75],[1,6,.12,-4.9,0xb59c70],[6,8,-4.9,-5.1,0xe3eee5]]){
        facet(k,c,[[x,y,z+start],[x+25,y,b+start],[x+25,h,b+end],[x,h,z+end]]);
      }
      const h=7+i%5;
      beam(wood,[x,0,z-22],[x+2,h,z-20],.26);
      for(let j=0;j<9;j++){
        const a=j*2*pi/9;
        const tip=(u,v,t)=>[x+2+u*Math.cos(a)-v*Math.sin(a),h+t,z-20+u*Math.sin(a)+v*Math.cos(a)];
        for(const s of [-1,1])facet(k,j%2?green:0x5a883d,[tip(0,0,0),tip(2,s*.65,1.1),tip(4.8,0,-.56)]);
      }
      for(let j=0;j<3;j++){
        const u=x+j*6.5,v=shore(j*6.5)-10-(i+j)%3;
        box(wood,u,1.23,v,.1,2.44,.1);
        k.shape(cap,[0xda5942,0xeaba3b,0x3492b0][(i+j)%3],u,2.6,v,4,1.12,4);
        box(0x3881a5,u,.32,v+1,2.9,.1,1);
      }
      if(i%3===0){
        const boat=k.frame(x+12,shore(12)+14,.18);
        const f=(color,u,y,...rest)=>boat(color,u,y-5,...rest);
        f(0x287ba1,0,.31,0,9,.65,1.4);
        for(const s of [-1,1]){
          f(gold,0,.7,s*.68,9,.17,.12);
          f(white,0,.2,s*2,6,.2,.17);
          f(wood,s*2,.72,0,.13,.13,4.4);
        }
        f(0xc84934,0,1.84,0,4,.21,1.8);
        for(const s of [-1,1])f(white,s*1.7,1.27,0,.1,1.24,.1);
      }
    }
  }

  function airport(k){
    const {box}=k;
    box(steel,0,.13,0,1403,.26,30);
    box(stone,-103,.11,124,257,.22,115);
    for(const s of [-1,1]){
      box(white,0,.28,s*14,1400,.04,.42);
      box(stone,-105+s*107,.12,46,20,.24,68);
      for(let j=-4;j<=4;j++)box(white,s*680,.28,j*2.7,28,.035,1.46);
      for(const side of [-1,1])box(white,s*548,.28,side*6.5,29,.035,4);
    }
    for(let j=-15;j<=15;j++)box(white,41*j,.28,0,20,.04,.6);
    for(let i=0;i<5;i++){
      const x=-202+i*48;
      box(gold,x,.23,121,.22,.02,55);
      box(gold,x,.23,148,10,.02,.28);
    }
    for(const x of [-218,-121]){
      box(0xcbcbd0,x,6,207,42,12,50);
      box(steel,x,5.6,181.8,38,11,.35);
      pitched(k,x,207,54,45,12,4,0x919393,pi/2);
      if(k.detail)for(let i=-5;i<=5;i++)box(stone,x+i*3.3,5.4,181.5,.13,10,.18);
    }
    box(white,-60,3,203,58,6,24);
    row(k,wall(-60,191,pi,56),16,.6,2.62,4.6,{color:glass});
    hipped(k,-60,203,59,26,6,5,terra);
    for(const x of [-80,-60,-40])pitched(k,x,198,31,14,6,5.8,terra,pi/2);
    box(steel,-60,4.1,188,58,.25,6);
    for(let j=-6;j<=6;j++)box(white,-60+j*4.6,2,186,.28,4,.28);
    sign(k,wall(-60,185,pi,32),'NUSAWIRU',5.15,1.68,'#ffffff',.35);
    box(white,5,7.4,197,6,14.8,6);
    box(glass,5,16,197,8,3,8);
    hipped(k,5,197,8,8,17.5,2.25,terra);
    // A parked twin-engine turboprop on the apron.
    const f=k.frame(-58,135,pi/2);
    f(white,0,2,0,15,2,2.2);f(blue,0,1.58,0,15.1,.45,2.24);
    f(white,0,3.1,0,2.4,.24,17);f(blue,-7,4,0,2,3,.24);
    f(white,-6,3,0,1.8,.24,6);f(glass,6,2.45,0,2,.64,2.27);
    for(const s of [-1,1]){
      f(blue,1,2.7,s*3,3.5,1.17,1.14);
      f(black,2.85,2.7,s*3,.11,3,.2);
      f(black,0,.68,s*1.2,.61,1.2,.27);
      for(let i=-4;i<5;i++)f(glass,i,2.43,s*1.1,.55,.51,.12);
    }
  }

  return [
    {group,id:'pantaiPgd',name:'Pantai Barat Pangandaran',alias:['Pantai Pangandaran'],kind:'park',h:13,pad:22,draw:beach,view:{scaled:false,minY:-6,zoom:213,bearing:-47,pitch:28}},
    {group,id:'nusawiru',name:'Bandara Nusawiru',kind:'transit',h:20,parts:['apronNusa'],keep:(x,z)=>z>171&&z<239&&x>-245&&x<14,pad:64,draw:airport,view:{zoom:666,bearing:179,pitch:37}}
  ];
}
