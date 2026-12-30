// Local east/north offsets from the bridge centre. Follow the bends shared
// by both road tiles, tapering to street level before the first junction.
const axis=[[-444,30],[-225,89],[-179,95],[-94,95],[386,7],[585,-44],[720,-86]];
export const bounds={west:2364140,east:2364370,south:277926,north:279090};

export function rise(n){
  return 35*Math.max(0,Math.min(1,(n+444)/300,(720-n)/410));
}

export function roadRise(x,n){
  const y=n-278370;
  if(y<=-444||y>=720)return 0;
  for(let i=1;i<axis.length;i++){
    const [b,v]=axis[i];
    if(y>b)continue;
    const [a,u]=axis[i-1];
    const centre=u+(v-u)*(y-a)/(b-a);
    return Math.abs(x-2364253-centre)<20?rise(y):0;
  }
  return 0;
}
