// Only hide the middle of the two service links under the southern straight.
// Match surveyed endpoints, not row indices. Leave changed map data alone.
export function serviceApproaches(pts){
  const [x,n,u,v,a,b]=pts;
  if(pts.length===4&&x===1047836&&n===-301139&&u===1047849&&v===-301064)
    return [[x,n,1047840,-301116],[1047845,-301087,u,v]];
  if(pts.length===6&&x===1048039&&n===-300908&&u===1048107&&v===-300949&&a===1048159&&b===-300976)
    return [[x,n,1048100,-300945],[1048131,-300961,a,b]];
  return [pts];
}
