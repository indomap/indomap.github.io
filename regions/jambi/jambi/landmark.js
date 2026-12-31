import { site, circle, cupola, roof, cone, white, gold, slate, green, ink, cream, sides, hall, clock } from '../../sumatra-architecture.js';

// OSM pedestrian centreline, east and south of the clock tower in metres.
const walk=[[6,9],[25,29],[34,40],[43,58],[53,80],[64,99],[80,120],[103,145],[123,162],[142,174],[164,186],[212,203],[238,219],[263,237],[289,265],[304,286],[315,307],[323,331],[328,362]];
function crossing(k){
  const height=j=>1.1+7.6*Math.min(1,j/3,(walk.length-1-j)/3);
  for(let i=1;i<walk.length;i++){
    const [x,z]=walk[i-1],[u,v]=walk[i],angle=Math.atan2(z-v,u-x);
    const length=Math.hypot(u-x,v-z),f=k.frame((x+u)/2,(z+v)/2,angle);
    const y=height(i-1),h=height(i);
    // Approach ramps descend into the promenade on both banks.
    const n=y===h?1:8;
    for(let j=0;j<n;j++){
      const u=length*((j+.5)/n-.5),level=y+(h-y)*(j+.5)/n;
      f(0x8c9193,u,level,0,length/n+.7,1.25,6);
      for(const s of sides)f(green,u,level+1.53,s*2.9,length/n+.7,.24,.22);
    }
    if(i<5||i>14||i===9||i===10){
      f(white,0,(y+h)/4,0,1.7,(y+h)/2,4);
      f(slate,0,1,0,3.5,1.5,6);
    }
    for(const s of sides)for(let j=0;j<=4;j++)
      f(white,(j/5-.5)*length,y+(h-y)*j/5+1,s*2.9,.25,1.2,.25);
  }
  // Single, offset pylons on opposite banks of the S bend.
  for(const [i,s] of [[5,1],[13,-1]]){
    const [cx,cz]=walk[i],x=cx+7*s,z=cz-5*s;
    k.box(slate,x,2,z,10,2,10);
    for(const u of sides)for(const v of sides)k.box(white,x+u*3,1,z+v*3,1.3,2,1.3);
    k.box(0xb5b4ae,x,19,z,3.8,34,3.8);
    k.box(white,x,42,z,2.3,15,2.3);
    k.box(gold,x,51,z,.6,4,.6);
    k.beam(slate,[cx,7.6,cz],[x,7.6,z],1);
    for(const d of sides)for(let j=1;j<=8;j++){
      const a=walk[i+d*Math.floor(j/2)],b=walk[i+d*Math.ceil(j/2)];
      k.beam(slate,[x,31+2*j,z],[(a[0]+b[0])/2+2*s,9,(a[1]+b[1])/2-2*s],.105);
    }
  }
}
export const sites=[
  {...site("gentalaArasy","Menara Gentala Arasy",103.614269,-1.585081,0,25,25,82,355,k=>{
    crossing(k);
    hall(k,0,0,21,19,0,9,cream,green,5);
    k.box(white,0,35,0,9,54,9);
    for(const y of [12,53,64]){
      circle(k,green,y,16,2);
      circle(k,gold,y+1,16.4,.5);
    }
    for(const s of sides)for(const t of sides)k.box(gold,s*4.5,34,t*4.5,1,52,1);
    for(const y of [17,49,55,64])k.box(green,0,y,0,13,1,13);
    k.box(cream,0,59,0,11,9,11);
    clock(k,59,4,5.6);
    k.shape(roof,green,0,68,0,14,8,14);
    k.shape(cone,gold,0,75,0,3,10,3);
  },32),bearing:21,outline:[[13,-13,-13,-13,-13,13,2,13,3,19,21,33,29,43,48,83,59,102,75,124,99,149,119,167,162,191,209,208,235,224,259,242,284,269,299,289,309,309,317,332,322,364,327,368,332,367,334,362,329,330,321,305,309,283,294,261,267,232,241,214,215,198,166,181,145,169,127,157,107,141,85,116,69,96,58,77,39,37,29,25,13,11]]},
  site("kerisSiginjai","Tugu Keris Siginjai",103.607862,-1.630512,0,34,34,30,55,k=>{
    circle(k,slate,1,32,2);
    for(let i=0;i<9;i++){
      const a=i*Math.PI*2/9;
      k.beam(gold,[13*Math.sin(a),1,13*Math.cos(a)],[3*Math.sin(a),14,3*Math.cos(a)],.6);
    }
    circle(k,ink,14,8,2);
    for(let i=0;i<14;i++)k.box(gold,.6*Math.sin(i),15+i,0,3-i*.19,1.32,1.1);
    k.box(gold,0,15,0,7,1,2);
  },32),
  site("alfalahJambi","Masjid Agung Al-Falah",103.608285,-1.594178,1.15,82,78,39,132,k=>{
    k.box(white,0,.75,0,74,1.5,65);
    for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++){
      circle(k,white,7,1.3,12,i*6.8,j*7);
      if(k.detail)circle(k,gold,12,2,1,i*6.8,j*7);
    }
    k.box(white,0,13,0,76,1.7,66);
    cupola(k,0,0,14,32,15,gold);
  },32)
];
