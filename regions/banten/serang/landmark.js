import { mass, walls } from '../../../src/models/state-companies/kit.js';
import { hipped, round, row, spot, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    masjidBanten:[-75373.2,-16051.3,-0.1523,42.2,36.5,20.0,[[-21.0,-18.3,21.1,-18.3,21.1,12.5,8.4,12.5,8.4,18.3,-21.1,18.3]]],
    menaraBanten:[-75334.6,-16039.9,-0.0692,11.0,10.9,24.0,[[-4.9,2.6,-5.5,-0.9,-2.4,-5.0,1.2,-5.4,2.9,-4.6,5.2,-1.8,5.1,1.9,2.8,4.7,-2.4,5.0]]],
    surosowan:[-75194.9,-15814.1,-0.2077,316.2,146.1,4.0,[[-153.4,-73.0,-130.1,-69.4,-128.8,-61.3,-5.4,-57.0,-2.2,-61.6,4.6,-63.8,10.7,-61.3,13.7,-56.9,134.2,-53.2,134.0,-61.3,158.1,-67.8,155.4,-46.9,149.6,-47.0,149.4,49.3,155.4,49.8,158.1,71.8,136.1,65.4,135.8,56.1,11.7,57.5,8.3,63.4,2.5,65.9,-5.5,64.0,-9.2,58.5,-134.9,60.0,-134.5,69.4,-158.1,73.0,-155.5,52.8,-147.8,52.2,-144.5,-51.5,-150.9,-52.1]]],
    speelwijk:[-75759.5,-16578.2,-0.4196,156.6,141.9,6.0,[[-78.3,-55.8,-62.5,-55.4,-63.2,-70.9,-23.3,-70.9,-23.1,-55.9,44.4,-55.7,44.0,-65.8,68.7,-69.4,65.0,-44.0,54.3,-43.1,56.2,34.6,70.8,35.1,78.3,70.9,42.0,64.1,40.7,52.5,-21.4,49.1,-23.1,58.2,-45.2,61.0,-47.2,-41.7,-69.3,-42.1]]]
  };
}

export function rows({ plans, white, stone, tile, teak, ink, gold, steel, pi, octagon, taper, dome, tip, palm, group }){
  function masjid(k,p){
    // The timber hall is set back behind a veranda. Five roofs get smaller
    // and steeper towards the gold finial.
    mass(k,p.path,0,.8,{style:'plain',wall:stone,roof:0xe8ddc7,parapet:0});
    k.box(white,-3,2.8,0,29,4.3,27);
    for(const s of [-1,1]){
      row(k,wall(-3,13.5*s,s===1?0:pi,28),7,1.1,2.1,3.1,{geo:round,color:teak,trim:stone});
      for(let i=-5;i<=5;i++){
        k.box(teak,i*3.8,2.6,16*s,.38,4,.38);
        k.box(white,i*3.8,1.1,16*s,.68,1.1,.68);
      }
      for(let i=-3;i<=3;i++)k.box(teak,s*19,2.6,i*4,.45,4,.45);
    }
    row(k,wall(11.5,0,pi/2,27),5,.9,2.8,3.5,{geo:round,color:teak,trim:stone});
    for(const [w,d,y,h,cut] of [[42,36,4.3,4.9,.31],[30,26,9.45,5.7,.71],[9,9,15.5,2.2,.63],[4.8,4.8,18.1,1.5,.63],[2.8,2.8,19.9,1.5,1]]){
      k.box(teak,0,y-.26,0,w,.55,d);
      hipped(k,0,0,w,d,y,h,0x90472f,{over:.84,cut,eave:teak});
      if(k.detail)for(const s of [-1,1])for(const t of [-1,1]){
        const a=w/2+.84,b=d/2+.84,r=Math.min(a,b)*cut;
        k.beam(0x893c28,[s*a,y+.08,t*b],[s*(a-r),y+h+.08,t*(b-r)],.14);
      }
    }
    k.shape(tip,gold,0,22,0,1.1,2,1.1);
    steps(k,wall(21,0,pi/2,9),8,4,.8,0);
    // Pale paving and low colonnades frame the forecourt around the tower.
    k.box(0xe8e2d5,41,.17,1,40,.24,46);
    for(const side of [-1,1]){
      const z=side*23;
      k.box(stone,19,.48,z,73,.42,6);
      k.box(teak,19,4.7,z,73,.31,6);
      hipped(k,19,z,73,6,4.85,2.15,0x873c2c,{over:.55,eave:teak});
      for(let j=0;j<=18;j++){
        const u=19+(j-9)*4;
        k.box(white,u,2.55,z-side*2.6,.48,4.1,.48);
        if(k.detail)k.box(white,u,2.55,z+side*2.6,.45,4.1,.45);
      }
    }
    // Free-standing octagonal lighthouse-like minaret, with corbelled gallery.
    const {x,z}=spot(p,plans.menaraBanten[0],plans.menaraBanten[1]);
    const tier=(geo,c,y,h,w)=>k.shape(geo,c,x,y+h/2,z,w,h,w);
    tier(octagon,stone,0,.65,11.6);
    tier(taper,white,.65,14.7,10.7);
    for(const [y,w,h,c] of [[1,10.9,.38,stone],[2,10.8,.24,white],[3,10.4,.3,white],[14,8.2,.3,stone],[14.6,8.5,.4,white],[15.2,9.1,.5,stone],[15.7,9.9,.55,white],[16.25,10.3,.34,ink],[16.6,10.6,.4,white],[17,6,2.5,white],[19.5,7,.32,stone],[19.82,4.7,1.9,white]]){
      tier(octagon,c,y,h,w);
    }
    k.shape(dome,white,x,21.7,z,4.9,3.8,4.9);
    tier(tip,gold,23.4,1.1,.74);
    for(let i=0;i<8;i++){
      const yaw=i*pi/4,f=k.frame(x,z,yaw);
      f(steel,0,18.1,4.75,4,.11,.11);
      for(let j=-2;j<=2;j++)f(steel,j*.79,17.55,4.75,.065,1.1,.065);
      f(ink,0,18.2,2.77,.6,1.15,.15);
      f(teak,0,8+(i%3)*1.5,4.26-(i%3)*.14,.28,.54,.12);
      if(k.detail)for(let j=-2;j<=2;j++)f(stone,j*.59,2.35,4.86,.26,.52,.16);
    }
    k.box(teak,x,1.74,z+4.85,1.6,2.7,.35);
    steps(k,wall(x,z+5,0,3),2.5,3,.65,0);
    for(let j=-2;j<=2;j++)palm(k,28+j*8,-18,10+Math.cos(j));
  }

  function ramparts(k,p,fort){
    const stoneWall=fort?0x716f62:0x904b36,cap=fort?0x999681:0xb26947;
    mass(k,p.path,0,.38,{style:'plain',wall:stoneWall,roof:fort?0x819854:0x859b4d,parapet:0});
    walls(p.path,(a,b,len,x,z,yaw)=>{
      const f=k.frame(x,z,yaw),high=fort?3.9:2.8;
      const gate=len>70&&z<0&&x>0;
      const segments=gate?[[-len/4-1.8,len/2-3.6],[len/4+1.8,len/2-3.6]]:[[0,len]];
      for(const [u,w] of segments){
        f(stoneWall,u,high/2,0,w+.5,high,fort?3.8:4.8);
        f(cap,u,high,-.5,w+.6,.35,fort?3:4.2);
        f(0x6d783e,u,high+.21,-.8,w,.16,2.1);
        if(k.detail)for(let i=0;i<Math.floor(w/4);i++){
          const q=u-w/2+2+4*i;
          f(i%2?cap:0x706051,q,high*.38+.5*Math.sin(i*7),fort?1.92:2.42,2+.5*Math.sin(i*3),.45,.15);
        }
      }
      if(gate){
        for(const s of [-1,1])f(stoneWall,s*4.2,2.4,0,2,4.8,5.2);
        if(fort)f(cap,0,4.6,0,10.4,1,4.8);
      }
    });
  }

  function keraton(k,p){
    ramparts(k,p,false);
    // Exposed brick footings and the sunken bathing pool Rara Denok.
    function court(x,z,w,d,h){
      for(const s of [-1,1]){
        k.box(0x9f553a,x,h/2+.38,z+s*d/2,w,h,1.3);
        k.box(0xb16649,x+s*w/2,h/2+.38,z,1.3,h,d);
      }
    }
    for(const [x,z,w,d] of [[-85,9,80,56],[-6,7,66,72],[52,-18,42,35],[53,25,35,28],[104,6,44,73]]){
      court(x,z,w,d,1.25);
      for(let i=-1;i<=1;i++)court(x+i*w*.285,z-d*.26,w*.24,d*.36,.86);
      for(const s of [-1,1])for(let i=-3;i<=3;i++)k.box(stone,x+i*w*.12,1.2,z+s*d*.41,1.2,1.8,1.2);
    }
    court(-83,18,32,18,1.4);
    k.box(0x52877a,-83,.56,18,30.8,.32,16.8);
    k.box(0xb88160,-83,1.1,18,8,1.5,6);
    steps(k,wall(-83,21,0,4),4,5,1.7,0);
    for(let i=0;i<8;i++)k.box(0x956044,-128+i*13,1.05,-36,8,1.4,6);
    for(const x of [-129,122])for(const z of [-42,43])k.tree(x,z,9);
  }

  function drawFort(k,p){
    ramparts(k,p,true);
    // Stone casemates and the sentry post still standing above the bastion.
    for(const [x,z,w] of [[-41,-47,57],[27,-46,41],[6,43,49]]){
      k.box(0x65665e,x,2.3,z,w,4.6,10);
      k.box(0x778347,x,4.68,z,w+.2,.38,10.3);
      const f=wall(x,z-Math.sign(z)*5,z<0?0:pi,w);
      row(k,f,Math.floor(w/7),.42,2.65,3.55,{geo:round,trim:stone,color:0x252521});
    }
    for(const [x,z] of [[-38,24],[30,-21],[-22,-8]])for(const s of [-1,1]){
      k.box(0x8a816c,x,1.4,z+s*7,15,2.6,1.2);
      k.box(0x6b695c,x+s*7,1.2,z,1.3,2,14);
    }
    k.shape(octagon,0x989684,65,6.3,62,5.2,5.8,5.2);
    k.shape(tip,0xafa58e,65,10.9,62,5.9,3.6,5.9);
    for(let i=0;i<4;i++)k.frame(65,62,i*pi/2)(ink,0,6.6,2.39,1.12,1.95,.18);
    for(let i=0;i<12;i++)k.box(0xa39b83,48+i*1.3,.52+i*.15,53,1.35,.72+i*.3,3.2);
    for(const [x,z] of [[-34,-30],[-30,33],[36,32],[46,-25]])k.tree(x,z,11);
  }

  return [
    {group,id:'masjidBanten',name:'Masjid Agung Banten',alias:['Menara Masjid Agung Banten'],kind:'culture',parts:['menaraBanten'],h:25,pad:22,keep:(u,v)=>u>-20&&u<60&&Math.abs(v)<28,draw:masjid,view:{zoom:98,bearing:108,pitch:26}},
    {group,id:'surosowan',name:'Keraton Surosowan',alias:['Benteng Diamant'],kind:'culture',h:11,pad:5,draw:keraton,view:{zoom:388,bearing:172,pitch:52}},
    {group,id:'speelwijk',name:'Benteng Speelwijk',kind:'culture',h:13,pad:8,draw:drawFort,view:{zoom:215,bearing:42,pitch:42}}
  ];
}
