import { mass } from '../../../src/models/state-companies/kit.js';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, round, row, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    agungRatu:[-31516.73,89213.75,-.8964,47.2,45.5,35,[[-23.6,-.2,-11.5,17.5,1.8,11.6,2.8,13.7,3.9,13.2,9.3,11.1,19.4,22.8,23.6,22.2,23.6,19.4,15.5,-2.9,23.6,-6,19.5,-16.7,11,-13.3,6.8,-22.8,-17.7,-11.9,-14.9,-4.6]]],
    situGunung:[10516.21,71696.27,.6335,443.6,2,48,[[-221.8,-1,-121.5,-1,121.5,-1,221.8,-1,221.8,1,121.5,1,-121.5,1,-221.8,1]]]
  };
}

export function rows({ pi, ivory, plaster, slate, glass, steel, stone, wood, teal, forest, gold, inkBlue, cap, shaft, finial, leaf, group }){
  // Green galleries, a broad white central dome and two unequal towers.
  function mosque(k,p){
    const yaw=2.01,c=Math.cos(yaw),s=Math.sin(yaw),f=k.frame(-1,-2,yaw);
    const place=(u,v)=>[-1+c*u+s*v,-2-s*u+c*v];
    mass(k,p.path,0,1.1,{style:'plain',wall:stone,roof:plaster,parapet:0});
    f(forest,0,6.8,0,30,12,27);
    for(let j=0;j<4;j++){
      const a=yaw+j*pi/2,len=j%2?27:30,depth=j%2?15:13.5;
      const face=wall(-1+depth*Math.sin(a),-2+depth*Math.cos(a),a,len);
      for(const y of [1.1,6.8]){
        row(k,face,9,y,2.24,4.4,{geo:round,trim:teal,color:glass,step:len/9});
        k.frame(-1,-2,a)(teal,0,y+.56,depth+.42,len+.7,1.08,.52);
        if(k.detail)for(let i=-4;i<=4;i++)k.frame(-1,-2,a)(ivory,i*len/9,y+3,depth+.36,.13,3,.18);
      }
      for(let i=-5;i<=5;i++)k.frame(-1,-2,a)(plaster,i*len/10,6.7,depth+.55,.32,12.6,.52);
    }
    for(const y of [6.4,12.4]){
      f(ivory,0,y,0,32,.44,29);
      f(teal,0,y+.53,0,32.3,.65,29.3);
    }
    hipped(k,-1,-2,32,29,13.4,2.1,forest,{yaw,cut:.34});
    k.shape(shaft,plaster,-1,15.4,-2,21,1.8,21);
    k.shape(cap,ivory,-1,16,-2,22,15,22);
    k.shape(finial,gold,-1,24.25,-2,1.1,3,1.1);
    const [x,z]=place(0,18);
    f(inkBlue,0,3.2,14,8,6,.75);
    for(const side of [-1,1]){
      f(ivory,side*5,7.45,20,.92,14.9,.92);
      f(stone,side*5,1.1,20,1.48,2.2,1.48);
      f(ivory,side*4.75,13.5,17,1.24,2.8,6.3);
    }
    for(let j=0;j<18;j++){
      const arch=t=>{const [u,v]=place(5*Math.cos(t),20);return [u,11.4+3.2*Math.sin(t),v];};
      k.beam(ivory,arch(j*pi/18),arch((j+1)*pi/18),.52);
    }
    hipped(k,x,z,12,8,15.1,1.85,forest,{yaw});
    steps(k,wall(x,z,yaw,12),9.8,6,1.1,2,.41);
    for(const side of [-1,1]){
      const [a,b]=place(side*17,side>0?15:14),height=side>0?33:16;
      const g=k.frame(a,b,yaw);
      g(slate,0,3,0,5,6,5);
      for(let j=0;j<4;j++){
        const turn=yaw+j*pi/2,face=k.frame(a,b,turn);
        face(ivory,0,height/2+.3,0,3.4,height,3.4);
        for(let t=0;t<4;t++){
          const h=(height-6)/4;
          face(0x244d50,0,5+(t+.5)*h,1.72,1.24,h-.52,.12);
          face(stone,0,5+t*h,1.76,3.8,.25,.35);
        }
        for(const i of [-1,1]){
          const point=(r,y)=>[a+i*r*Math.cos(turn)+r*Math.sin(turn),y,b-i*r*Math.sin(turn)+r*Math.cos(turn)];
          k.beam(ivory,point(2.8,1),point(1.46,height),.44);
        }
      }
      k.shape(shaft,stone,a,height,b,4.68,.52,4.68);
      k.shape(cap,ivory,a,height+.22,b,4.94,5,4.94);
      k.shape(finial,gold,a,height+3.15,b,.5,1.6,.5);
    }
    sign(k,wall(x,z,yaw,10),'MASJID AGUNG',6.6,.67,'#f6df87',2.5);
  }

  // The flat map cannot cut a ravine. Two forested spurs carry the timber
  // approach paths, with a 243 m suspended deck and steel stays between them.
  function bridge(k){
    const half=121.5,height=35,deck=x=>height-6.8*(1-(x/half)**2);
    const woodDark=0x684739,wire=0x565d5c;
    const spans=k.detail?72:24;
    const step=2*half/spans;
    for(let i=0;i<spans;i++){
      const x=-half+i*step,b=x+step,y=deck(x),v=deck(b);
      facet(k,i%3?wood:woodDark,[[x,y,-.95],[x,y,.95],[b,v,.95],[b,v,-.95]]);
      facet(k,woodDark,[[x,y-.16,-.95],[x,y-.16,.95],[b,v-.16,.95],[b,v-.16,-.95]],[0,-1,0]);
      for(const s of [-1,1]){
        const rail=(h,r,color)=>k.beam(color,[x,y+h,s*.93],[b,v+h,s*.93],r);
        rail(-.08,.115,wire);rail(1.34,.095,plaster);
        if(k.detail){
          for(let j=1;j<=3;j++)rail(.33*j,.026,wire);
          k.beam(slate,[x,y,s*.93],[x,y+1.38,s*.93],.048);
          k.beam(gold,[x,y+.025,s*.72],[b,v+.025,s*.72],.045);
        }
        if(!k.detail||i%2===0){
          const cable=u=>deck(u)+1.65+7.9*(u/half)**2;
          const q=x+step*(k.detail?2:1);
          k.beam(steel,[x,cable(x),s*1.34],[q,cable(q),s*1.34],.111);
          k.beam(steel,[x,cable(x),s*1.34],[x,y,s*.93],.065);
        }
      }
    }
    for(const side of [-1,1]){
      const x=side*half;
      // Forest on both sides of the ravine, clear of the deck.
      for(let i=0;i<(k.detail?150:40);i++){
        const u=-120+i*57%165,z=(i*73%101)-50,y=k.ground(x+side*u,z),r=5+(i%5)*.9;
        const room=u<4&&Math.abs(z)<9?deck(x+side*u)-y-2:99;
        if(u>=0&&Math.abs(z)<6||room<4)continue;
        const h=Math.min(r*1.5,room);
        k.shape(leaf,[0x2c593b,0x406b37,0x57783a,0x386044][i%4],x+side*u,y+h*.45,z,r*1.42,h,r*1.4);
      }
      // The path from the tower into the forest follows the ground.
      const path=(u,z)=>[x+side*u,u<8?height+.05+(k.ground(x+side*8,0)+.4-height)*u/8:k.ground(x+side*u,z)+.4,z];
      for(let i=0;i<13;i++){
        const u=i*4;
        facet(k,i%2?woodDark:wood,[path(u,-1.08),path(u,1.08),path(u+4,1.08),path(u+4,-1.08)]);
      }
      for(const s of [-1,1]){const y=k.ground(x,s*2);k.box(steel,x,(height+y)/2-1,s*2,1.4,height-y+2,1);}
      k.box(wood,x,height-.21,0,7,.51,5);
      for(const s of [-1,1]){
        k.box(woodDark,x,height+4.8,s*1.63,.64,10,.64);
        k.beam(wire,[x,height+9.55,s*1.35],[x+side*25,height-1,s*2.3],.14);
        k.beam(wood,[x,height+5,s*1.63],[x,height+7.65,-s*1.63],.12);
      }
      k.box(woodDark,x,height+9.2,0,1,.54,4);
      hipped(k,x,0,4.4,4.4,height+9.8,2.32,woodDark,{over:.45});
    }
  }

  return [
    {group,id:'agungRatu',name:'Masjid Agung Palabuhanratu',alias:['Masjid Agung Pelabuhan Ratu'],kind:'culture',h:38,pad:14,draw:mosque,keep:(u,v)=>Math.abs(u)<21&&Math.abs(v)<20,view:{zoom:103,bearing:45,pitch:24}},
    {group,id:'situGunung',base:1031,name:'Jembatan Gantung Situ Gunung',alias:['Situ Gunung Suspension Bridge'],kind:'park',h:48,pad:53,draw:bridge,keep:(u,v)=>Math.abs(v)<4||Math.abs(Math.abs(u)-140)<60&&Math.abs(v)<35,view:{zoom:283,bearing:55,pitch:22,scaled:false}}
  ];
}
