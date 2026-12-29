import { at, sign } from '../../../src/models/bsd-landmarks.js';
import { facet, raised, spot, steps, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    alunCiamis:[168006.5,126622.5,0,135,99,14,[[-67.5,35.5,-64.5,-30.5,-60.5,-38.5,-53.5,-46.5,-42.5,-49.5,51.5,-49.5,58.5,-47.5,62.5,-43.5,64.5,-38.5,67.5,38.5,65.5,43.5,61.5,48.5,-51.5,49.5,-62.5,45.5]]],
    masjidCms:[167781.5,126624.5,0,73,46,28,[[-25.5,-22.5,-0.5,-13.5,36.5,-13.5,36.5,23.5,-10.5,21.5,-36.5,8.5]]],
    menaraCms:[167822,126598.5,0,11,11,36,[[-5.5,-5.5,5.5,-5.5,5.5,5.5,-5.5,5.5]]],
    menaraCms2:[167821,126651.5,0,11,11,36,[[-5.5,-5.5,5.5,-5.5,5.5,5.5,-5.5,5.5]]]
  };
}

export function rows({ group, pi, ball, lowball, crown, eight, flare, disc, point, palm }){
  // Ciamis: the fountain square and, across the street, the great mosque between
  // its two minarets. Plan and paving follow satellite imagery.
  function ciamis(low,p){
    // The square lies just above the grass of the map.
    const k=raised(low,.6),{box,shape,detail}=k,grass=0x5f9a45,pave=0x9a948c,brick=0xc25b36,cream=0xeee6d3,leaf=0x2f6b55,pink=0xc45aa8;
    const orb=detail?ball:lowball,plate=detail?disc:eight;
    const flat=(c,y,...v)=>facet(k,c,v.map(([a,b])=>[a,y,b]));
    // Lawns round a loop path, and the avenue with hedges through the middle.
    const loop=(a,b,y,c,r)=>flat(c,y,...[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([s,t],j)=>Array.from({length:7},(_,i)=>{const w=(j+i/6)*pi/2;return [s*(a-r)+r*Math.cos(w),t*(b-r)+r*Math.sin(w)];})));
    {const q=p.path.map(v=>[v.x,v.y]);flat(0x5a9341,.12,...q);q.forEach((a,i)=>{const b=q[(i+1)%q.length],t=Math.sign(a[0]*b[1]-a[1]*b[0]);facet(k,0xd8d2c5,[[...a],[...b]].flatMap(([x,z],j)=>j?[[x,-.6,z],[x,.12,z]]:[[x,.12,z],[x,-.6,z]]),[(b[1]-a[1])*t,0,(a[0]-b[0])*t]);});}
    loop(54,40,.28,pave,22);loop(49,35.5,.44,grass,18);
    box(pave,0,.52,0,98,.2,13);
    for(const s of [-1,1])for(const [u,w] of [[-38,22],[28,42]]){box(0x3d7436,u,.9,s*7.2,w,1,1.2);box(0xd9d4c6,u,.7,s*.6,w,.2,.3);}
    const x=-10,z=-1;
    shape(eight,pave,x,.6,z,33,.5,33);
    for(let i=0;i<4;i++)if(detail||i%3===0)shape(eight,i%2?0xd8d2c5:0xbab3a6,x,.95+i*.3,z,24-i*2.4,.3,24-i*2.4);
    for(let i=0;i<4;i++){const a=i*pi/2+pi/4,f=k.frame(x+13.6*Math.cos(a),z-13.6*Math.sin(a),a+pi/2);f(0x8f4a86,0,1.4,0,8,1.1,.7);}
    // Fountain: a cream bowl, purple petals, then a green and a red dish.
    shape(plate,cream,x,2.8,z,8.6,1.8,8.6);k.m.shape(plate,0x58a9b8,x,3.62,z,7.8,.3,7.8,0,true);shape(flare,cream,x,4.2,z,5,1.9,5);
    shape(plate,pink,x,5.2,z,6.4,.5,6.4);
    for(let i=0;i<(detail?14:7);i++){const a=i*2*pi/(detail?14:7);shape(crown,i%2?0xd77cc0:0xa64592,x+3.2*Math.cos(a),5.2,z+3.2*Math.sin(a),1.3,.9,1.3);}
    shape(plate,0xe4c14a,x,5.9,z,1.8,1.2,1.8);shape(flare,0x4f9d5a,x,6.7,z,3.8,.6,3.8);shape(plate,cream,x,7.5,z,1,1.3,1);shape(flare,0xb8433a,x,8.3,z,2.4,.5,2.4);k.beam(0xdfe9ea,[x,8.5,z],[x,10.2,z],.14);
    // West wall with the name and a bed of brick, and the brick crescent opposite.
    const arc=(a,b,l,bow,y,c)=>{for(let i=-5;i<5;i++){const q=(j,e)=>[e-bow*(j/5)**2,j*l/5];flat(c,y,q(i,a),q(i+1,a),q(i+1,b),q(i,b));}};
    arc(-65,-58,24,-1.5,.5,cream);arc(-58,-53,25,-2,.6,brick);arc(52,61,26,-5,.5,brick);
    box(cream,-62.4,1.4,0,.9,2.2,40);for(const s of [-1,1]){shape(plate,cream,-62,1.6,s*24,4.4,2.8,4.4);shape(orb,pink,-62,3,s*24,5.6,5.2,5.6);}
    sign(k,wall(-62.9,0,-pi/2,40),'ALUN-ALUN CIAMIS',1.45,1.7,'#8f2f7d',.1);
    for(let i=0;i<10;i++)for(const s of [-1,1]){const u=-44+i*10.2;if(detail||(i+s)%5===0)k.tree(u,s*44.6,7+(i*3+s)%3);}
    for(const [u,v,h] of [[-20,-28,12],[-8,-31,12],[-14,30,11],[-2,32,12],[-55,-37,10],[-56,40,11],[56,-38,10],[58,38,10]])k.tree(u,v,h);
    if(detail)for(const u of [-40,-32,16,26,36])for(const s of [-1,1])palm(k,u,s*10.5,5.2);
    {const k=low,{box,shape}=k,flat=(c,y,...v)=>facet(k,c,v.map(([a,b])=>[a,y,b]));
    // Mosque hall below the great dome, turned towards Mecca.
    const o=spot(p,167764.5,126624,-.372),g=k.frame(o.x,o.z,o.yaw+pi/2),h=wall(o.x,o.z,o.yaw+pi/2,30);
    const tall=(f,n,w,y,e,gap,out=.05)=>{for(let i=0;i<n;i++){const [a,b]=at(f,(i-(n-1)/2)*gap,out);if(detail)shape(point,0xc9a85a,a,y-.25,b,w+.7,e+.6,.22,f.yaw);shape(point,0x2d6a58,a,y,b,w,e,.36,f.yaw);}};
    g(cream,0,5.4,0,30,10.8,25);g(leaf,0,10.2,0,31.4,.8,26.4);g(0xddd3bd,0,11,0,29.4,1,24.4);g(0x8d8f8b,0,11.4,0,28.6,.3,23.6);
    for(let i=0;i<4;i++){const a=i*pi/2,[u,v]=at(h,Math.sin(a)*15,Math.cos(a)*12.5);tall(wall(u,v,h.yaw+a,i%2?25:30),i%2?4:5,2,1.6,7.4,i%2?5.6:5.6);}
    const [du,dv]=at(h,0,-1);
    shape(plate,cream,du,12.4,dv,18.6,2,18.6);shape(plate,0xc9a85a,du,13.3,dv,18.9,.35,18.9);shape(orb,leaf,du,14.6,dv,18.2,19,18.2);
    // Gold star over the crown and gold triangles above the drum.
    const on=(t,e,b=.12)=>[du+(9.1+b)*Math.cos(e)*Math.cos(t),14.6+(9.5+b)*Math.sin(e),dv+(9.1+b)*Math.cos(e)*Math.sin(t)];
    const n=detail?12:6;for(let i=0;i<n;i++){const t=i*2*pi/n,w=pi/n;for(const [a,b,c] of [[on(t-w,1.22),on(t+w,1.22),on(t,.78)],[on(t-w*.8,.12),on(t+w*.8,.12),on(t,.5)]])facet(k,0xd8b04a,[a,b,c]);facet(k,0xd8b04a,[on(t-w,1.22),on(t+w,1.22),on(t,1.56)]);}
    k.beam(0xd8b04a,[du,24,dv],[du,27,dv],.16);shape(orb,0xd8b04a,du,25,dv,.9,.9,.9);
    for(const a of [-1,1])for(const b of [-1,1]){const [u,v]=at(h,a*13.6,b*11.1);shape(eight,cream,u,12.4,v,3,3,3);shape(eight,leaf,u,14,v,3.5,.35,3.5);shape(orb,leaf,u,14.8,v,2.6,3.2,2.6);if(detail)k.beam(0xd8b04a,[u,16,v],[u,17.4,v],.09);}
    // Wide porch: flat roof with a green edge on pointed arches.
    const q=(X,Z)=>{const e=spot(p,X,Z,0);return [e.x,e.z];},roof=[q(167780.5,126613.5),q(167795.5,126615),q(167795.5,126644),q(167771.5,126643.5)];
    const slabs=(y0,y1,c,t)=>{flat(t,y1,...roof);for(let i=0;i<4;i++){const [a,b]=[roof[i],roof[(i+1)%4]];facet(k,c,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[b[1]-a[1],0,a[0]-b[0]]);}};
    slabs(5,6.2,leaf,leaf);slabs(6.2,7.1,cream,0xd9d4c6);slabs(0,.8,0xcfcabd,0xe3ddcf);
    const e=spot(p,167795.5,126629.5,pi/2),f=wall(e.x,e.z,e.yaw,29);
    box(cream,e.x-7,2.9,e.z+.2,9,4.3,24);
    for(let i=0;i<7;i++){const [u,v]=at(f,(i-3)*4.7,-.5);box(cream,u,2.9,v,.8,4.2,.8);}
    tall(wall(e.x-2.5,e.z+.2,pi/2,24),5,3,.85,3.8,4.7);
    sign(k,f,'MASJID AGUNG CIAMIS',6.55,.75,'#2f6b55',.12);steps(k,f,24,3,.8,0,.5);
    // Red and grey stripes of the forecourt.
    const c=spot(p,167807,126629.5,0);for(let i=0;i<12;i++)box(i%2?0xb8726a:0x8d8681,c.x+.6,.2,c.z+(i-5.5)*2.9,15,.24,2.9);
    // Twin minarets of stone with green pointed windows and a wide gallery.
    for(const [X,Z] of [[167822,126598.5],[167821,126651.5]]){
      const m=spot(p,X,Z,0),t=(color,y,d,u,b=eight)=>shape(b,color,m.x,y+u/2,m.z,d,u,d);
      t(0xcfc4ae,0,9.4,1);t(cream,1,7,17);if(detail)for(let i=0;i<6;i++)t(0xb98f74,3.4+i*2.5,7.06,.22);
      for(let i=0;i<4;i++){const a=i*pi/2,w=wall(m.x+3.5*Math.sin(a),m.z+3.5*Math.cos(a),a,3);shape(point,leaf,w.x,2.2,w.z,2,14.4,.3,a);const [u,v]=at(w,0,.3);if(detail)shape(point,0x46606a,u,2.8,v,1.1,12.8,.12,a);}
      t(0xcdbfa4,17.6,11.6,2.6,flare);t(cream,20.2,11.6,1.8);t(leaf,22,12,.4);t(cream,22.4,8,1.6);t(leaf,24,8.8,.35);t(cream,24.3,5.6,2);t(leaf,26.3,6,.3);
      t(cream,26.6,3.2,4.2);for(let i=0;i<(detail?8:4);i++){const a=i*pi/(detail?4:2);if(detail)shape(point,leaf,m.x+1.6*Math.sin(a),27,m.z+1.6*Math.cos(a),.7,3.4,.12,a);}
      t(leaf,30.8,4,.35);t(cream,31.1,2.6,1.4);t(leaf,32.5,3,.25);shape(orb,0x3c5e6a,m.x,33.6,m.z,1.9,3,1.9);k.beam(0xc9d2d2,[m.x,35,m.z],[m.x,36.4,m.z],.09);
    }
    }
  }

  return [
    {group,id:'alunCiamis',name:'Alun-Alun Ciamis · Masjid Agung',alias:['Masjid Agung Ciamis','Taman Raflesia Ciamis'],kind:'culture',h:37,pad:3,parts:['masjidCms','menaraCms','menaraCms2'],draw:ciamis,view:{zoom:235,bearing:112,pitch:30}}
  ];
}
