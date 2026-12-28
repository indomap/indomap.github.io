// Point in polygon for many points against one ring. The edges are sorted into
// bands, so that a point only meets those at its own height. The answer is
// the same as from counting all edges.
export function within(r) {
  const n=r.length/2;
  let y0=Infinity,y1=-Infinity;
  for(let i=1;i<r.length;i+=2){if(r[i]<y0)y0=r[i];if(r[i]>y1)y1=r[i];}
  const count=Math.max(1,Math.min(512,n>>2)),step=(y1-y0)/count||1;
  const bandOf=y=>Math.max(0,Math.min(count-1,Math.floor((y-y0)/step)));
  const bands=Array.from({length:count},()=>[]);
  for(let i=0,j=n-1;i<n;j=i++){
    const yi=r[i*2+1],yj=r[j*2+1];
    if(yi===yj)continue;
    for(let b=bandOf(Math.min(yi,yj)),end=bandOf(Math.max(yi,yj));b<=end;b++)bands[b].push(r[i*2],yi,r[j*2],yj);
  }
  return (x,y)=>{
    if(!(y>=y0&&y<=y1))return false;
    const e=bands[bandOf(y)];
    let c=false;
    for(let i=0;i<e.length;i+=4){
      const yi=e[i+1],yj=e[i+3];
      if((yi>y)!==(yj>y)&&x<(e[i+2]-e[i])*(y-yi)/(yj-yi)+e[i])c=!c;
    }
    return c;
  };
}
