import { sign } from '../../../src/models/bsd-landmarks.js';
import { spot, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    kartiniJepara:[424119.03,45048.23,-.5934,16.4,15.2,8,[[-8.2,7.6,8.2,7.6,8.2,-7.6,-8.2,-7.6]]],
    jeparaA:[424109.59,45031.87,-2.1444,33.9,15.3,9,[[16.9,7.7,16.8,-7.7,-16.9,-7.7,-16.8,7.7]]],
    jeparaC:[424128.16,45032.95,1.0038,16.3,14.5,8,[[-8.2,-7.3,-8.1,7.3,8.2,7.3,8.1,-7.3]]],
    jeparaD:[424137.92,45057.85,-2.1211,21.5,12.4,8,[[-10.7,6.2,10.7,6.2,10.7,-6.2,-10.7,-6.2]]],
    jeparaE:[424151.18,45068.85,.9684,15.8,13.2,8,[[-7.9,-6.6,-7.8,6.6,7.9,6.6,7.8,-6.6]]],
    jeparaF:[424161.98,45079.1,.9818,13.2,12.8,8,[[6.5,-6.4,-6.6,-6.4,-6.5,6.4,6.6,6.4]]],
    jeparaGapura:[424111.8,45059,-.5934,16,2.4,9,[[-8,1.2,8,1.2,8,-1.2,-8,-1.2]]],
    tuguKartini:[423969,45780,0,7.6,7.6,10,[[-3.8,3.8,3.8,3.8,3.8,-3.8,-3.8,-3.8]]]
  };
}

export function rows({ group, cream, stone, tile, clay, bronze, post, ball, puff, drape, onion, tier, hall, person, gate, rim, crown }){
  function jepara(k,p){
    const {box}=k,blue=0x3c4668,sand=0xd9bd92,brown=0x7a3f24;
    hall(k,p,'jeparaA',5,4.6,{color:tile,walls:cream});
    for(const [key,h,r] of [['jeparaC',4.4,4.2],['jeparaD',4.6,4],['jeparaE',4.4,4],['jeparaF',4.2,3.8]])hall(k,p,key,h,r,{color:0xc9693f,walls:cream,over:.8});
    // Open pendopo between the two wings.
    box(stone,0,.25,0,15.6,.5,14.6);
    for(const u of [-7,-2.6,2.6,7])for(const v of [-6.4,-2.6,2.6,6.4])if(Math.abs(u)>6||Math.abs(v)>6||k.detail){box(brown,u,2.2,v,.34,3.5,.34);box(0xc9803f,u,.85,v,.66,.8,.66);}
    tier(k,0,0,16.8,15.8,4,7,6.4,5.7,0xc9693f);tier(k,0,0,7,6.4,5.75,2.6,.3,8.4,0xc9693f);
    box(brown,0,2.1,-6.7,14,3.2,.2);
    // Gate, seen from the street.
    const g=spot(p,424111.8,45059),x=g.x,z=g.z,put=(geo,c,y,d,o)=>k.shape(geo,c,x,y,z+o,1,1,d);
    put(gate,blue,0,.6,-.3);put(rim,sand,0,1.3,-.65);
    for(const s of [-1,1]){
      box(sand,x+s*4.35,4.5,z,.7,9,1.1);
      for(let i=0;i<4;i++)box(i%2?clay:0xa8392c,x+s*(5.9+i*.28),(5.8-i*1.35)/2,z,2.3,5.8-i*1.35,1.7+i*.14);
      box(clay,x+s*5.9,5.95,z,2.6,.35,1.9);
      box(blue,x+s*5.7,3.1,z+.95,1.1,3.7,.14);
      if(k.detail){
        for(let i=0;i<5;i++)k.shape(ball,0x8a90b4,x+s*5.7,1.7+i*.7,z+1.02,.7,.5,.1);
        for(let i=0;i<3;i++)k.shape(ball,0x8a90b4,x+s*(2.6+i*.45),6.4-i*.85,z+.32,.9,.6,.14);
        k.shape(ball,0x8a90b4,x+s*1.2,8.75,z+.2,1.5,.55,.5);
      }
    }
    box(sand,x,7.7,z,8.1,.95,1);put(crown,blue,8.3,.6,-.3);
    for(const s of [-1,1])k.beam(sand,[x+s*4.1,8.25,z],[x,9.85,z],.2);
    sign(k,wall(x,z+.5,0,8),'MUSEUM R.A KARTINI',7.7,.72,'#eef3fb',.06);
  }

  // Kartini with a torch and a schoolgirl beside her, on the roundabout.
  function tugu(k){
    const {box}=k,green=0x4f6b5c;
    k.shape(post,0xd8d6cd,0,.2,0,7.4,.4,7.4);k.shape(post,0x6f934f,0,.35,0,6.6,.4,6.6);
    box(green,0,1.1,0,4.2,1.4,3);box(0x34423f,0,2.4,0,3.7,1.3,2.6);box(green,0,3.3,0,4.1,.6,2.9);
    if(k.detail){
      for(let i=0;i<7;i++)for(const y of [1.1,3.3])k.shape(ball,0x9db3a2,(i-3)*.56,y,y>2?1.46:1.51,.44,.36,.12);
      for(const a of [-1,1])for(const b of [-1,1]){k.shape(drape,0x31302f,a*2.6,.95,b*1.9,1,.9,1);k.shape(puff,b>0?0xc65a86:0x5d8a3f,a*2.6,1.8,b*1.9,1.2,1.1,1.2);}
    }
    box(0x1f2526,0,2.4,1.34,2.6,1,.1);
    person(k,-.35,3.6,0,2.75,{arms:[[-1.15,1.62,.15],[.55,.75,.1]]});
    k.beam(bronze,[-3.4,7.95,.4],[-3.75,8.45,.42],.13);k.shape(onion,bronze,-3.8,8.4,.42,.5,.75,.5);
    person(k,1.15,3.6,.1,1.75,{arms:[[-.3,1.1,.1],[.2,.8,.3]]});
  }

  return [
    {group,id:'kartiniJepara',name:'Museum R.A. Kartini Jepara',alias:['Museum RA.Kartini'],kind:'culture',h:10.5,parts:['jeparaA','jeparaC','jeparaD','jeparaE','jeparaF','jeparaGapura'],pad:3,draw:jepara,view:{zoom:64,bearing:-22,pitch:25}},
    {group,id:'tuguKartini',name:'Tugu Kartini Jepara',alias:['Tugu Kartini'],kind:'landmark',h:10,pad:1,draw:tugu,view:{zoom:20,bearing:20,pitch:14}}
  ];
}
