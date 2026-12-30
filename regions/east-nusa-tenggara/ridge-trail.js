// OSM paths in local metres. Short spans let the terrain shader drape the
// walkway over the ridge instead of bridging depressions between waypoints.
export function ridgeTrail(k,path,summit){
  const wood=0x825137,stone=0xa39b89,rail=summit?stone:wood;
  for(let i=1;i<path.length;i++){
    const [x,z]=path[i-1],[u,v]=path[i],a=Math.atan2(z-v,u-x);
    const length=Math.hypot(u-x,v-z),n=Math.ceil(length/(k.detail?5:11));
    for(let j=0;j<n;j++){
      const t=(j+.5)/n,f=k.frame(x+t*(u-x),z+t*(v-z),a);
      f(summit?0xbab4a6:0xc39b72,0,.22,0,length/n+.16,.48,2.2);
      for(const s of [-1,1]){
        f(rail,0,1.48,s,length/n+.1,.13,.14);
        if(k.detail)f(rail,0,.84,s,.16,1.36,.16);
      }
    }
  }
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,f=k.frame(0,0,a);
    f(stone,0,.44,2.6,2.1,.88,5.4);
    if(i===0||i===15)continue;
    f(rail,0,1.5,5,.2,1.45,.2);
    f(rail,0,2.2,5,2,.16,.16);
  }
  if(summit){
    for(let i=0;i<4;i++)k.box(0x504d47,0,1.1+i*.48,0,4-i*.72,.5,4-i*.72);
    k.box(stone,0,3.7,0,.9,2,.9);
  }else{
    for(const s of [-1,1])k.box(wood,s*1.6,2.6,-3,.25,3.6,.25);
    k.box(wood,0,3.7,-3,4.4,1.4,.23);
    k.text('PADAR',0,3.7,-2.86,3.7);
  }
}
