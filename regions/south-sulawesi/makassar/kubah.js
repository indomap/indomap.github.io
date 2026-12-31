// The outer colonnade is separated from the rising prayer hall by an open court.
const cream=0xfff5dc,brick=0x9a4636,shade=0x672f29,red=0xaf1733,
  orange=0xf56815,yellow=0xffba15,glass=0x384042,roof=0x775946;
const tau=2*Math.PI;

export function mosque({m,detail,frame}){
  function face(color,...points){
    const start=m.next;
    m.c.setHex(color);
    for(const p of points)m.vertex(...p);
    for(let i=2;i<points.length;i++)m.indices.push(start,start+i-1,start+i);
  }
  function point(x,z,a,r,y){
    return [x+r*Math.sin(a),y,z+r*Math.cos(a)];
  }
  // A strip between two regular polygons. Sloped strips form the dome profiles.
  function band(x,z,n,r,y,R,Y,color,turn=0){
    for(let j=0;j<n;j++){
      const a=turn+tau*j/n,b=turn+tau*(j+1)/n;
      const p=point(x,z,a,r,y),q=point(x,z,b,r,y),t=point(x,z,a,R,Y);
      if(R)face(color,p,q,point(x,z,b,R,Y),t);
      else face(color,p,q,t);
    }
  }
  function dome(x,z,y,r,main=false){
    const n=main?64:detail?16:8;
    const profile=main?
      [[.95,0],[1,.18,red],[.975,.34,orange],[.91,.5,yellow],[.8,.64,yellow],
        [.62,.79,orange],[.4,.9,orange],[.16,.96,yellow],[0,1,yellow]]:
      detail?[[.9,0],[1,.21,red],[.97,.4,orange],[.82,.62,yellow],[.45,.87,cream],[0,1.2,cream]]:
        [[1,0],[.88,.54,orange],[0,1.17,cream]];
    for(let i=1;i<profile.length;i++){
      const [a,b]=profile[i-1],[c,d,color]=profile[i];
      band(x,z,n,r*a,y+r*b,r*c,y+r*d,color);
    }
    if(!detail&&!main)return;
    // White sawtooth edge and inset red diamonds follow the curved crown.
    const p=(a,w,h)=>point(x,z,a,w*r,y+h*r);
    const count=main?20:8,step=tau/count;
    for(let i=0;i<count;i++){
      const a=i*step;
      face(cream,p(a,.994,.35),p(a+step/2,.82,.65),p(a,.65,.8),p(a-step/2,.82,.65));
      face(red,p(a,.962,.53),p(a+step*.26,.86,.65),p(a,.72,.76),p(a-step*.26,.86,.65));
      if(main){
        face(red,p(a,.65,.8),p(a+.085,.52,.87),p(a,.37,.94),p(a-.085,.52,.87));
        for(const s of [-1,1]){
          const t=a+s*step*.24;
          face(red,p(t,.962,.48),p(t+.026,.928,.53),p(t,.90,.58),p(t-.026,.928,.53));
        }
      }
    }
    if(!main)band(x,z,5,r*.052,y+r*1.1,0,y+r*1.48,cream);
  }
  function tower(a,r,bottom,top,w){
    const [x,,z]=point(0,0,a,r,0);
    band(x,z,8,w,bottom,w,top,brick,a+Math.PI/8);
    const panel=(u,h,d)=>[x+w*(Math.cos(a)*u+Math.sin(a)*d),h,z+w*(Math.cos(a)*d-Math.sin(a)*u)];
    for(const [size,d,color] of detail?[[.42,.96,cream],[.29,.99,0xe7c4a5]]:[[.4,.96,cream]]){
      const shoulder=top-w*(1.7-size);
      face(color,panel(-size,bottom,d),panel(size,bottom,d),panel(size,shoulder,d),
        panel(0,shoulder+size*w*2,d),panel(-size,shoulder,d));
    }
    if(detail){
      band(x,z,8,w,top-.4,w*1.1,top,cream,a+Math.PI/8);
      band(x,z,8,w*1.1,top,w*.92,top+.12,cream,a+Math.PI/8);
    }
    dome(x,z,top,w*.96);
  }

  // Low polygonal perimeter, stairways, and grey paving in alternating courses.
  band(0,0,32,43,0,43,2.6,cream);
  band(0,0,32,43,2.6,0,2.6,0xb8b2a9);
  if(detail){
    for(let j=0;j<7;j++){
      const r=28+j*2;
      for(let i=0;i<80;i++){
        const a=i*tau/80,b=(i+1)*tau/80;
        face([0x9d9d9b,0x89878a,0xb9b7b6][(i+j)%3],point(0,0,a,r,2.66),point(0,0,b,r,2.66),
          point(0,0,b,r+2,2.66),point(0,0,a,r+2,2.66));
      }
    }
    // Openings in the low parapet align with each flight of steps.
    for(let i=0;i<32;i++){
      const t=i*tau/32,f=frame(42*Math.sin(t),42*Math.cos(t),t);
      if(i%4)f(cream,0,3.12,0,8.4,.88,.52);
      else for(const side of [-1,1])f(cream,side*3.7,3.12,0,1.1,.88,.52);
    }
    for(let i=0;i<8;i++){
      const a=i*tau/8,f=frame(43*Math.sin(a),43*Math.cos(a),a);
      for(let j=0;j<9;j++)f(0xb7ae9f,0,.15*(9-j),j*.46,6,.3*(9-j),.55);
    }
  }
  // Pointed arches between the perimeter towers.
  for(let i=0;i<16;i++){
    const a=i*tau/16,f=frame(40*Math.sin(a),40*Math.cos(a),a);
    for(const s of [-1,1])for(let j=0;j<(detail?9:2);j++){
      const n=detail?9:2,t=(j+.5)/n,h=1.1+3.5*t*t;
      f(j%2?brick:shade,s*5.6*t,10.3-h/2,0,5.7/n,h,1.4);
      f(cream,s*5.6*t,10.3-h,0,5.7/n,.35,1.58);
    }
  }
  // Six staggered ranks of sixteen towers, plus the two entrance towers.
  const step=tau/16;
  if(detail){
    band(0,0,16,28,5.6,28,6.1,cream,step/2);
    band(0,0,16,28,6.1,25,6.1,roof,step/2);
  }
  for(let i=0;i<16;i++)tower((i+.5)*step,41,0,10.6,2.7);
  for(const s of [-1,1])tower(s*.16,31,2.6,11,2);
  for(let j=0;j<5;j++){
    const r=26-j*3.8,y=9+j*3.35,a=(j%2)*step/2;
    band(0,0,16,r,2.6,r,y,cream,a);
    band(0,0,16,r,y,r-3.8,y+.9,roof,a);
    if(detail){
      band(0,0,16,r+.14,y-.55,r+.14,y,brick,a);
      for(let i=0;i<16;i++){
        const t=a+(i+.5)*step,x=Math.sin(t),z=Math.cos(t);
        const f=frame(r*.983*x,r*.983*z,t);
        for(const s of [-1,1])f(glass,s*r*.04,y-1.9,0,r*.064,2,.18);
        f(cream,0,y-3.15,0,r*.34,.34,.9);
      }
    }
    for(let i=0;i<16;i++)tower(i*step+a,r,j?y-4.2:2.6,y+3.4,2.12-.12*j);
  }
  band(0,0,32,10.3,21,10.3,25,shade);
  dome(0,0,25,10.6,true);
}
