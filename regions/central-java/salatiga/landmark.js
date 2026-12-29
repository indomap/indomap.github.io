import { sign } from '../../../src/models/bsd-landmarks.js';
import { vec } from '../../../src/models/state-companies/kit.js';
import { facet, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    lapPancasila:[405608.9,127049.9,-.3025,20,24,15,[[-11,-16,-4,-16,8,-12,8,12,-6,16,-11,16]]]
  };
}

export function rows({ group, pi, steel, disc, turned, plain, site, cyls, tube, lawn, tree, person, curl }){
  // Pancasila square of Salatiga: three local heroes on rocks below a dark roof
  // that sweeps up to a spire; the square itself is a wide lawn under old trees.
  function pancasila(k){
    const mid=k;k=turned(k,-64,-4);
    const {box}=k,d=k.detail,rock=0x6d4b33,black0=0x3a3c3d,gold=0xc6a04a,X=64,Z=4;
    const field=vec([[-50,-31],[-10,-34],[30,-32],[39,-16],[42,4],[36,22],[24,30],[-20,31],[-42,24],[-50,8]]);
    plain(k,vec([[-58,-37],[54,-37],[60,-12],[72,-8],[72,16],[58,20],[54,37],[-58,37]]),-.4,.2,0xb9aa94);
    plain(k,field,-.4,.38,lawn);
    // Coloured loops in the paving of the east side.
    for(let i=0;i<9;i++)tube(k,[0x9a5a48,0xc6a65a,0x6f6a62][i%3],50+3*Math.sin(i*1.3),-30+i*7.4,.2,.27+i%3*.04,2.6+i%2,2.6+i%2,18);
    // Stage and stand.
    plain(k,vec([[-14,-36.4],[34,-35],[31,-29],[14,-31],[12,-26],[4,-26],[2,-32]]),-.4,1.1,0xe0cfb2);
    box(0x74402f,-54,2.6,3,6,.4,32);for(let i=0;i<4;i++)box(0xbdb6a6,-55.6+i*1.4,1.5-i*.38,3,1.4,3-i*.76,31);for(let i=0;i<6;i++)box(steel,-51.6,1.4,-11+i*5.6,.2,2.6,.2);
    // Letters towards the street.
    const f=wall(50.2,-20,pi/2,24);box(black0,49.4,.9,-20,1.4,1.6,25);
    sign(k,f,'ALUN ALUN SALATIGA',2.75,1.9,'#d5d8d8',-.8);sign(k,f,'Pancasila',4.5,1.3,'#2c2f33',-.8,-4);
    // Fountain and plinth.
    tube(k,black0,X,Z,-.4,.9,9.6,9.6,36);k.m.shape(cyls['1/36'],0x3f8f93,X,.98,Z,17.6,.1,17.6,0,true);tube(k,0x2e3032,X,Z,.8,2.6,6.7,6.4,30);tube(k,0x55585a,X,Z,2.6,2.8,6.6,6.6,30);
    const t=turned({...mid,small:true},0,0,pi/2);
    for(let i=0;i<3;i++){
      const q=turned(t,0,0,(i+.5)*2*pi/3);
      // Leaning rocks at the corners, one hero on each side between them.
      q.beam(rock,[0,2.6,4],[0,7.4,2],1.15);q.beam(0x7d5a3f,[-.9,2.6,3.6],[-.5,6.6,2],.8);q.beam(0x5a3d2a,[.9,2.6,3.7],[.4,7,1.8],.85);
      const e=turned(t,0,0,i*2*pi/3);
      e.box(rock,0,5.4,2.1,3.2,.7,1.5);person(e,0x4d4f4d,0,5.75,2.3,2.7);e.box(0x4d4f4d,0,8.55,2.3,.6,.16,.6);
      if(d){e.beam(0xcfe4ea,[.9,2.9,4.6],[.6,5,3.4],.06);e.beam(0xcfe4ea,[-.9,2.9,4.6],[-.6,5,3.4],.06);}
    }
    tube(t,0x5a3d2a,0,0,5,8.2,1.7,1.5,6);
    // Roof of three hollow sides with a gold disc on each and curls at the corners.
    const lev=[[7.7,3.9],[8.2,3.2],[9.2,2.35],[10.6,1.55],[12.4,.8],[14.6,.05]],at=(i,[y,r])=>[r*Math.sin((i+.5)*2*pi/3),y,r*Math.cos((i+.5)*2*pi/3)];
    for(let i=0;i<3;i++){
      const a=(i+1)*2*pi/3,out=[Math.sin(a),.4,Math.cos(a)];
      for(let j=1;j<lev.length;j++){facet(t,j%2?0x3b3b3c:0x4b3a30,[at(i,lev[j-1]),at(i+1,lev[j-1]),at(i+1,lev[j]),at(i,lev[j])],out);t.beam(gold,at(i,lev[j-1]),at(i,lev[j]),.09);}
      t.beam(gold,at(i,lev[0]),at(i+1,lev[0]),.11);facet(t,0x2c2622,[at(i,lev[0]),at(i+1,lev[0]),[0,8.2,0]],[0,-1,0]);
      const q=turned(t,0,0,a);q.shape(disc,0x2b2d2f,0,10,1.02,1.75,1.75,.4);q.shape(disc,gold,0,10,1.12,1.4,1.4,.4);q.box(0x8a4a34,0,8.75,1.42,1.5,.4,.3);
      const [x,y,z]=at(i,lev[0]),c=(i+.5)*2*pi/3;t.shape(curl,gold,x*1.08,y+.35,z*1.08,1.1,1.1,1.1,c+pi/2);
    }
    // Rows of trees on the edges.
    for(let i=0;i<(d?34:20);i++){const m=d?34:20,s=i/m*4,e=s%1;const [x,z]=s<1?[-56+e*106,-35.4]:s<2?[45+3*Math.sin(e*9),-24+e*18+(e>.5?26:0)]:s<3?[50-e*106,34.6]:[-46.5,30-e*60];if(z<-30&&x>-14&&x<36)continue;tree(k,x,z,8+(i*5)%6);}
  }

  return [
    {group,id:'lapPancasila',name:'Lapangan Pancasila Salatiga',alias:['Alun-Alun Pancasila Salatiga','Monumen Pancasila Salatiga'],kind:'landmark',h:15.2,parts:['salaField'],pad:3,draw:site(pancasila),view:{zoom:44,bearing:128,pitch:17}}
  ];
}
