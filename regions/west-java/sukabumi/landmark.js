import { mass } from '../../../src/models/state-companies/kit.js';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, round, row, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    stasiunSmi:[10455.38,82216.57,-.2568,66.7,13.7,9,[[-33.3,-4.8,-5.4,-4.8,-5.4,-6.8,2.3,-6.8,12.4,-6.8,12.4,-4.9,33.3,-4.9,33.3,6.8,31,6.8,-28.9,6.8,-33.3,6.8]]],
    juangSmi:[10224.62,81548.37,-.809,49.8,31.6,15,[[-16.7,-15.8,-16.8,-3.7,-24.8,-3.7,-24.9,15.8,24.7,15.8,24.9,-15.8]]]
  };
}

export function rows({ pi, ivory, plaster, slate, glass, steel, stone, forest, gold, inkBlue, group }){
  function station(k,p){
    const {box}=k,front=wall(3.5,-6.8,pi,18);
    mass(k,p.path,0,5.2,{style:'plain',wall:ivory,roof:slate,parapet:0});
    pitched(k,0,1,69,14.6,5.2,2.55,steel);
    box(ivory,3.5,3.2,-.1,18,6.4,13.5);
    pitched(k,3.5,0,15.4,19.2,6.35,2.5,slate,pi/2);
    facet(k,ivory,[[-6.1,6.35,-7.7],[13.1,6.35,-7.7],[3.5,8.85,-7.7]],[0,0,-1]);
    box(ivory,3.5,5.8,-7.23,18,1.25,1);
    row(k,front,3,.46,2.95,4.64,{geo:round,color:glass,trim:stone,step:4.6});
    box(steel,3.5,5.3,-8.95,16.8,.2,3.8);
    box(slate,3.5,4.28,-10.95,5.5,.95,.24);
    sign(k,front,'SUKABUMI',6.63,1.04,'#283044',1.06);
    sign(k,front,'SUKABUMI',4.32,.51,'#ffffff',4.33);
    for(const s of [-1,1]){
      const x=s<0?-19.4:22.9,w=s<0?27:20;
      row(k,wall(x,-4.9,pi,w),s<0?7:5,1.1,1.68,2.7,{color:glass,trim:stone});
      box(steel,x,4.45,-6.4,w,.22,3.9);
      box(slate,x,.63,-4.9,w,1.25,.2);
      k.beam(slate,[3.5+7.5*s,5.28,-10.8],[3.5+7.5*s,6.22,-7.7],.065);
      for(let i=-1;i<=1;i++)box(0x788983,3.5+s*4.6+i*.85,1.84,-7.24,.74,2.76,.17);
      if(k.detail)for(let j=0;j<5;j++)box(ivory,3.5+s*4.6,1+j*.49,-7.34,2.4,.05,.04);
    }
    steps(k,front,15,3,.45,.37,.42);
    box(stone,0,.36,8,111,.72,2.8);
    box(gold,0,.736,9,109,.035,.27);
    pitched(k,0,7.9,105,5.9,4.6,.85,steel);
    for(let i=-8;i<=8;i++){
      const x=i*6.25;
      box(ivory,x,2.7,8.5,.25,4,.25);
      box(slate,x,1.28,8.5,.34,1.2,.34);
      if(k.detail)for(const s of [-1,1])k.beam(steel,[x,3.58,8.5],[x+s*1.6,4.65,8.5],.075);
    }
    row(k,wall(0,6.8,0,64),12,.9,2.15,3.05,{geo:round,color:glass,step:5.1});
    box(inkBlue,0,3.95,8.67,9,1.25,.25);
    sign(k,wall(0,8.8,0,9),'SUKABUMI',3.93,.78,'#ffffff',.06);
    if(k.detail)for(let i=-5;i<=5;i++)box(0xd4d6dd,i*2.5,.3,-12,.22,.6,.22);
  }

  function juang(k,p){
    const {box}=k,blue=0x394968,base=0x504e4c;
    mass(k,p.path,0,11.45,{style:'plain',wall:ivory,roof:stone,parapet:.45});
    hipped(k,3.75,-1,36,25,11.5,3.3,0x806255,{over:0});
    box(base,0,.6,15.9,49.6,1.2,.33);
    for(const s of [-1,1]){
      for(const x of [s*13.4,s*22.1]){
        const f=wall(x,16.82,0,5);
        box(plaster,x,6.52,15.84,5.35,13.04,2.04);
        box(ivory,x,12.78,16,5.86,.44,2.5);
        box(0xd1cbbd,x,12.33,16,5.7,.19,2.44);
        row(k,f,1,1.08,1.35,10.25,{geo:round,trim:ivory,color:0xdcd6c7,out:.2});
        for(let j=-3;j<=3;j++)box(ivory,x+j*.78,13.28,16.8,.41,.58,.7);
      }
      for(const x of [s*7.65,s*17.7])for(const y of [1.55,6.68]){
        row(k,wall(x,15.91,0,4.2),2,y+1.95,1.35,.95,{geo:round,color:glass,step:1.76});
        box(ivory,x,y+1.87,16.44,4.3,.18,1.27);
        for(const side of [-1,1]){
          box(glass,x+.88*side,y+.9,15.99,1.38,1.74,.22);
          if(k.detail){
            box(ivory,x+.88*side,y+.9,16.14,.105,1.75,.11);
            box(ivory,x+.88*side,y+.9,16.14,1.46,.1,.12);
          }
        }
      }
      row(k,wall(s*17.7,16.1,0,3),1,.06,2.52,3.55,{geo:round,color:0x403736});
      box(ivory,5.1*s,2.57,22.58,.79,5.14,.79);
      box(stone,5.1*s,.58,22.58,1.16,1.16,1.16);
      row(k,wall(24.9*s,0,s*pi/2,23),6,2,1.4,3.8,{color:glass,trim:stone,step:3.7});
    }
    for(let i=-13;i<=13;i++)box(ivory,i*.78,11.96,15.59,.42,.52,.5);
    box(0x382d24,0,2.32,16.1,9,4.64,.4);
    box(plaster,0,5.23,19.7,13,.5,8.6);
    pitched(k,0,19.7,8.8,13.2,5.5,3.47,blue,pi/2);
    facet(k,ivory,[[-6.6,5.5,24.1],[6.6,5.5,24.1],[0,8.97,24.1]],[0,0,1]);
    box(forest,0,6.73,24.19,1.15,1.24,.14);
    box(gold,0,6.85,24.3,.58,.66,.08);
    sign(k,wall(0,15.86,0,22),'G E D U N G   J U A N G   4 5',12.99,1.05,'#45382c',.4);
    sign(k,wall(0,15.86,0,18),'PEMERINTAH KOTA',10.47,.62,'#292b30',.18);
    sign(k,wall(0,15.86,0,18),'SUKABUMI',9.39,.9,'#292b30',.18);
    if(k.detail){
      box(steel,-15,7.3,28,.13,14.6,.13);
      for(let i=0;i<2;i++)box(i?0xcf2d31:ivory,-13.27,13+i*.88,28,3.42,.88,.1);
      for(const s of [-1,1])for(let i=0;i<5;i++)box(0x48643a,s*(8+i*2),.56,25,1.94,1.1,1.15);
    }
  }

  return [
    {group,id:'stasiunSmi',name:'Stasiun Sukabumi',kind:'transit',h:10,pad:24,draw:station,view:{zoom:79,bearing:178,pitch:23}},
    {group,id:'juangSmi',name:'Gedung Juang ’45 Sukabumi',alias:['Gedung Juang 45'],kind:'culture',h:16,pad:16,draw:juang,view:{zoom:72,bearing:-29,pitch:22}}
  ];
}
