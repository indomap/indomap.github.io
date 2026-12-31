import { wordmark } from './state-companies/kit.js';

// Origin and yaw follow the long edge of each OSM terminal. Local +z faces
// the drop-off lane. Roof heights and ornamental panels are visual estimates.
export const terminals={
  WATO:[-129,877,-1.443,146,41,komodo],
  WAPP:[-18,-573,Math.PI,99,105,pattimura],
  WAJJ:[-771,-1037,2.527,155,49,sentani]
};
const ivory=0xf1efe3,glass=0x275465,steel=0x8d9ca4,brick=0xb3382c;
export function passengerHall(k,[x,z,a,w,d,design]){
  const c=Math.cos(a),s=Math.sin(a),box=k.frame(x,z,a);
  const point=(u,y,v)=>[x+c*u+s*v,y,z-s*u+c*v];
  const beam=(color,p,q,r)=>k.beam(color,point(...p),point(...q),r);
  function panel(color,...points){
    const m=k.m,i=m.next;
    m.c.setHex(color);
    for(const p of points)m.vertex(...point(...p));
    for(let j=2;j<points.length;j++)m.indices.push(i,i+j-1,i+j);
  }
  const label=(name,y,v,size)=>wordmark(k,name,...point(0,y,v),size,a,'#ffffff','900');
  box(steel,0,.45,0,w+2,.9,d+2);
  box(glass,0,7,0,w,13,d);
  for(const side of [-1,1]){
    for(const y of [1,6.4,13.4])box(ivory,0,y,side*d/2,w,.6,1);
    const n=Math.ceil(w/(k.detail?3:7));
    for(let i=0;i<=n;i++)box(steel,w*(i/n-.5),7,side*d/2,.23,13,.37);
  }
  const frame=(u,v,yaw)=>{
    const [east,,south]=point(u,0,v);
    return k.frame(east,south,a+yaw);
  };
  design({box,beam,panel,label,w,d,k,frame});
}
function komodo({box,beam,panel,label,w,d,k}){
  const edge=u=>15+2.3*Math.cos(u*Math.PI/24);
  const n=k.detail?72:36;
  for(let i=0;i<n;i++){
    const x=152*(i/n-.5),u=x+152/n;
    for(const s of [-1,1]){
      const v=s*26;
      panel(ivory,[x,edge(x),v],[u,edge(u),v],[u,edge(u)+4,0],[x,edge(x)+4,0]);
      panel(steel,[x,13,s*d/2],[u,13,s*d/2],[u,edge(u),v],[x,edge(x),v]);
      beam(ivory,[x,edge(x),v],[u,edge(u),v],.65);
    }
  }
  for(let i=-8;i<=8;i++){
    const x=i*8;
    for(const s of [-1,1])beam(i%2?0xad5836:0xe89b48,[x,1,21],[x+s*4,12.9,21],.72);
  }
  box(ivory,0,5.6,25,w-8,.6,10);
  box(0x293d45,0,10,22,56,5,1);
  label('KOMODO',10,22.6,4.6);
  // Covered walkway and boarding spine on the apron.
  for(const [x,v,width,depth] of [[25,-31,10,23],[25,-45,96,7]]){
    box(steel,x,5,v,width,.6,depth);
    for(let j=-1;j<=1;j++)box(ivory,x+j*width*.42,2.5,v,.5,5,.5);
  }
}
function pattimura({box,beam,panel,label,frame}){
  box(steel,0,13.8,0,100,1,107);
  for(const x of [-33,0,33]){
    const h=x===0?27:23;
    for(const s of [-1,1]){
      panel(ivory,[x,h,61],[x+s*17,14,61],[x+s*17,14,-48],[x,h,-48]);
      beam(0x754233,[x,h,61],[x+s*17,14,61],1.1);
      beam(ivory,[x,2,57],[x+s*12,14,57],.9);
    }
    panel(glass,[x-16,14,53],[x+16,14,53],[x,h,53]);
    for(let i=-4;i<=4;i++){
      const r=(h-14)*(1-Math.abs(i)/5);
      box(steel,x+i*3.2,14+r/2,53.4,.36,r,.4);
    }
  }
  for(let i=-10;i<=10;i++){
    const a=i*.068,x=79*Math.sin(a),v=79*Math.cos(a)-15;
    const f=frame(x,v,a);
    f(glass,0,7,0,5.5,13,.6);
    f(brick,0,13.8,0,5.6,1.1,1);
    for(let j=0;j<4;j++)f(steel,0,6.4+j*1.7,.5,5.6,.28,.4);
    box(ivory,x,7,v,.3,13,.8);
    box(steel,x,5,v+3,5.6,.45,9);
  }
  box(0x273b48,0,11,65,50,4,1);
  label('PATTIMURA',11,65.7,3.8);
  // Three apron boarding lounges and their connecting gallery.
  box(steel,77,4,-61,110,8,10);
  for(const x of [52,98,140]){
    box(glass,x,4,-84,20,8,21,.78);
    box(ivory,x,8,-84,22,.7,23,.78);
    box(steel,x,4,-72,7,8,18);
  }
}
function sentani({box,beam,panel,label,w}){
  box(steel,0,13.7,0,w+3,1,54);
  for(let i=0;i<32;i++){
    const p=(j,v)=>[46*Math.cos(j*Math.PI/32),13+12*Math.sin(j*Math.PI/32),v];
    panel(brick,p(i,34),p(i+1,34),p(i+1,-28),p(i,-28));
    panel(glass,p(i,25),p(i+1,25),[p(i+1,25)[0],13,25],[p(i,25)[0],13,25]);
    beam(0xe25337,p(i,34),p(i+1,34),1.2);
  }
  for(const x of [-30,-13,13,30])for(const s of [-1,1])
    beam(ivory,[x,0,31],[x+s*4,15,31],1);
  for(const s of [-1,1]){
    panel(0x245165,[0,25.6,35],[s*18,6,32],[0,6,39]);
    beam(steel,[0,25.6,35],[s*18,6,32],.65);
    for(let j=0;j<6;j++){
      const t=j/6;
      beam(steel,[0,25.6-19.6*t,35+4*t],[s*18*t,25.6-19.6*t,35-3*t],.25);
    }
    box(ivory,s*60,6,28,33,1,9);
    for(let i=0;i<8;i++)box(i%2?brick:0xe39939,s*(47+i*4),9,25,2,8,.6);
  }
  box(0x245387,0,5.4,32,140,.6,17);
  box(0x183649,0,12,38,41,5,1);
  label('SENTANI',12,38.7,4.7);
}
