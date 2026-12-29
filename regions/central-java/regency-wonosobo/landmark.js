import * as THREE from 'three';
import { within } from '../../../src/models/state-companies/kit.js';
import { hipped } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    telagaWarna:[341000,114170,0,440,525,14,[[-174,-169,-140,-215,-72,-250,28,-260,48,-252,60,-236,130,-209,153,-182,147,-157,170,-129,95,-45,57,-57,36,-53,18,-36,11,-7,-4,3,-40,4,-95,40,-148,88,-161,115,-157,169,-230,176,-256,161,-269,140,-271,86,-249,63,-229,24,-218,-32,-184,-107]]]
  };
}

export function rows({ group, cone, leaf, lump, greens, mixed }){
  // Telaga Warna and Telaga Pengilon, twins with waters of two colours.
  function drawTwinLakes(k,p){
    const {box}=k,d=k.detail,m=k.m;
    // Clear of the map's own water: its depth offset grows with distance.
    const water=(path,color)=>{
      const n=m.next;
      for(const v of path){m.c.setHex(color(v.x,v.y));m.vertex(v.x,d?2.6:9,v.y,v.x,v.y,4);}
      for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(path,[])){const [q,r,s]=[path[a],path[b],path[c]];(r.x-q.x)*(s.y-q.y)-(r.y-q.y)*(s.x-q.x)<0?m.indices.push(n+a,n+b,n+c):m.indices.push(n+a,n+c,n+b);}
    };
    // Sulphur turns the first lake from bright turquoise in the southwest to deep green.
    const far=(x,z)=>Math.min(1,Math.max(0,(x*.62-z*.78+240)/390));
    const tint=(x,z)=>{const t=far(x,z);return t<.35?mixed(0x5cae94,0x1c8a66,t/.35):mixed(0x1c8a66,0x245f2c,(t-.35)/.65);};
    const c0=[];
    p.path.forEach((a,i)=>{const b=p.path[(i+1)%p.path.length],q=Math.max(1,Math.round(a.distanceTo(b)/30));for(let j=0;j<q;j++)c0.push(a.clone().lerp(b,j/q));});
    water(c0,tint);water(p.parts.pengilon,()=>0x1b4250);
    // White sulphur crust and reeds on the shore.
    for(const [x,z,r,c] of [[-184,-228,13,0xe4d9c8],[-170,-240,10,0xd8c4b0],[-166,-216,8,0xefe8da],[-208,164,9,0xd9d6bd],[-246,166,8,0xe5dfc4]])k.shape(leaf,c,x,Math.max(0,k.ground(x,z))-.3,z,r*2,4,r*1.5);
    for(let i=0;i<(d?46:14);i++){const e=i/(d?46:14),x=2+Math.sin(i*7)*13-e*26,z=8+e*100;k.shape(lump,i%3?0xa7a35c:0x8c9a4c,x,.8+k.ground(x,z),z,4,3,4);}
    // Boardwalk over the marsh between the lakes, and two lookout decks.
    const way=[[18,22],[62,14],[98,6]];
    for(let i=1;i<way.length;i++){
      const [a,b]=[way[i-1],way[i]],y=v=>Math.max(3.2,k.ground(...v)+.7),l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(l/3);
      k.beam(0x8a6a48,[a[0],y(a),a[1]],[b[0],y(b),b[1]],.45);
      for(let j=0;j<=n;j++){const t=j/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,h=y(a)+(y(b)-y(a))*t;box(0x9a7a55,x,h+.45,z,1.5,.16,3.2);if(d)for(const s of [-1,1])box(0x7a5a3c,x,h+.6,z+s*1.5,.18,2.2,.18);}
    }
    for(const [x,z] of [[-268,118],[-8,150]]){const y=Math.max(3.2,k.ground(x,z)+.6);box(0x9a7a55,x,y,z,9,.4,7);for(const s of [-1,1])for(const t of [-1,1]){box(0x6f5238,x+s*4,y-1.6,z+t*3,.4,3.6,.4);box(0x6f5238,x+s*4,y+2,z+t*3,.3,3.8,.3);}hipped(k,x,z,8,6,y+3.9,2.2,0x5f4a3a,{over:.8,eave:0x6f5238});}
    // Mountain forest on the rim: a belt outside both shores and the ridge between them.
    const wet=(x,z)=>within(p.path,x,z)||within(p.parts.pengilon,x,z);
    for(let i=0;i<(d?950:240);i++){
      const a=i*2.39996,r=330*Math.sqrt((i+.5)/(d?950:240)),x=Math.cos(a)*r*1.02,z=Math.sin(a)*r;
      if([0,1,2,3].some(q=>wet(x+[9,-9,0,0][q],z+[0,0,9,-9][q]))||x<-196&&z<150||x< -90&&z<-228||z>262||z<-275||x>275||Math.abs(x-2)<26&&z>0&&z<118||Math.abs(z-14)<9&&x>0&&x<104)continue;
      const y=k.ground(x,z),h=11+i%6;
      if(d)k.box(0x5d4334,x,y+h*.2,z,.7,h*.45,.7);k.shape(d&&i%4?cone:lump,greens[i%3],x,y+h*.62,z,h*.62,h*(i%3?.95:.7),h*.62);
    }
  }

  return [
    {group,id:'telagaWarna',base:2058.2,name:'Telaga Warna dan Pengilon',alias:['Telaga Warna Dieng','Telaga Pengilon'],kind:'park',h:18,parts:['pengilon'],pad:60,draw:drawTwinLakes,view:{zoom:400,bearing:-18,pitch:34,scaled:false}}
  ];
}
