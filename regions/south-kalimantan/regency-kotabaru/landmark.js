import * as K from '../../borneo-kit.js';

// Twin marlins rise from a shared fountain pool, facing the Laut Strait.
function marlin(k,s){
  const z=-1.5, tail=[s*12.6,3.5,z], mid=[s*8.4,7.6,z], back=[s*4.6,10.8,z], head=[s*2.6,11.8,z];
  K.circle(k,0xbcb6a8,2.1,7.8,3.4,s*8.6,z);
  const steel=0x2d7592, navy=0x1f5d78, silver=0xd4dde0;
  k.beam(steel,tail,mid,1.04);
  k.beam(steel,mid,back,.86);
  k.beam(steel,back,head,.56);
  // Pale belly on the seaward side.
  k.beam(silver,[tail[0]-s*.25,3.2,z-.62],[mid[0],6.85,z-.62],.5);
  k.beam(silver,[mid[0],6.85,z-.62],[back[0],9.75,z-.62],.4);
  k.beam(silver,[back[0],9.75,z-.62],[head[0],10.95,z-.62],.27);
  // Forked tail, dorsal fin and a small pectoral fin.
  k.beam(navy,tail,[s*15.6,6.2,z],.5);
  k.beam(navy,tail,[s*15.1,1.4,z],.5);
  k.shape(K.cone,navy,s*8.6,10.0,z,.46,4.2,2.3);
  k.beam(navy,[s*4.8,9.8,z],[s*3.3,8.3,z-1.7],.36);
  // Eyes on both flanks.
  for(const t of [-1,1]){
    const ez=z+t*.5;
    k.shape(K.globe,0xf5f3e9,s*3.55,11.5,ez,.42,.42,.2);
    k.shape(K.globe,0x182b34,s*3.62,11.5,ez+t*.06,.22,.22,.12);
  }
  // Long bill crosses the middle and meets the other marlin's bill.
  k.beam(navy,head,[s*.8,13.0,z],.26);
  k.beam(navy,[s*.8,13.0,z],[-s*2.2,14.2,z],.12);
}

function siringLaut(k){
  const stone=0xd8d2c3, pale=0xebe5d8, water=0x2f8aa8, steel=0x48555c, jet=0xc9eef8;
  // Paved waterfront esplanade, seaward railing and paving bands.
  k.box(pale,0,.28,0,192,.56,40);
  for(let i=-5;i<=5;i++)k.box(0xc9c2b4,i*17,.57,0,2.2,.03,38);
  for(let i=-3;i<=3;i++)k.box(0xcfc8ba,0,.57,i*5,190,.03,1.2);
  k.box(0xb9b3a6,0,1.0,-19.3,194,1.0,1.4);
  for(let i=-9;i<=9;i++)k.box(steel,i*10,1.9,-19.9,.34,1.1,.34);
  k.box(steel,0,2.45,-19.9,181,.22,.22);
  // Central pool with dancing jets around the twin marlin pedestals.
  K.circle(k,0xe4ded0,.8,28,1.2,0,-1);
  K.circle(k,water,1.33,25.4,.08,0,-1);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6, r=10.8, x=Math.sin(a)*r, z=-1+Math.cos(a)*r*.8, top=1.9+(i%3)*1.15;
    k.beam(jet,[x,1.3,z],[x,top,z],.075);
  }
  marlin(k,-1);
  marlin(k,1);
  k.beam(jet,[0,1.3,-1],[0,15.4,-1],.11);
  for(const s of [-1,1]){
    k.beam(jet,[s*1.4,13.2,-1.5],[0,16.2,-1.5],.11);
    k.beam(jet,[0,16.2,-1.5],[-s*1.9,14.4,-1.5],.09);
  }
  // Planters, trees and lamps along the inland and seaward paths.
  for(const x of [-84,-60,-36,36,60,84])k.tree(x,15.2,6.5+(Math.abs(x)/12)%2);
  for(const x of [-84,-60,-36,36,60,84])k.box(0x6d8d50,x,.62,15.2,11,.46,3.2);
  for(const x of [-78,-52,-26,26,52,78]){
    for(const z of [-15,8]){
      k.beam(steel,[x,0,z],[x,4.8,z],.13);
      k.shape(K.globe,0xfff1c9,x,5.15,z,.58,.7,.58);
    }
  }
  // Name sign near the road-side entrance.
  k.beam(steel,[-7.6,0,18.6],[-7.6,6.2,18.6],.24);
  k.beam(steel,[7.6,0,18.6],[7.6,6.2,18.6],.24);
  k.text('SIRING LAUT KOTABARU',0,5.2,18.75,15);
  // Panggung Apung Manjulang, a floating stage moored offshore.
  k.box(0x7a5c3f,44,.72,-48.5,30,1.0,14);
  k.box(0x263e4a,44,3.2,-54.6,24,4.1,.4);
  k.box(0x4e3f32,44,1.34,-47.5,27,.4,10);
  for(const x of [32,56]){
    for(const z of [-54,-43])k.beam(0x58432f,[x,1.1,z],[x,8.3,z],.28);
  }
  K.tier(k,44,-48.5,8.4,28,14,3.3,0x9d3c30,K.gold);
  for(const [x,z] of [[36,-54],[52,-54],[36,-43],[52,-43]])k.shape(K.globe,0xffd37a,x,8.0,z,.42,.5,.42);
  k.box(0x8b7a60,44,.95,-30.7,4.4,.4,22);
  for(const s of [-1,1])k.box(steel,44+s*2.2,1.4,-30.7,.18,.18,22);
}

export const sites=[
  {id:'siringLaut',name:'Taman Siring Laut · Tugu Ikan Todak Kembar',alias:['Siring Laut','Tugu Ikan Todak','Tugu Ikan Todak Kembar'],
    kind:'park',lon:116.2282,lat:-3.2353,angle:.704,h:17,zoom:240,bearing:48,pitch:30,draw:siringLaut,
    outline:[[-98,-58,98,-58,98,20,-98,20]]}
];
