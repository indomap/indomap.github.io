import { facet, hipped, round, row, spot, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    alunKajen:[305058.5,93480.6,-.0985,208,207.6,14,[[-103.7,-103.7,-104,103.8,103.7,103.8,104,-103.8]]],
    kajenMasjid:[304903.7,93453.4,1.1027,75.9,35.5,27,[[-37.9,-13.2,-37.8,4.9,-34.7,4.9,-35.2,10.1,-16.1,10.7,-16.5,17.7,23.9,17.7,23.9,10.5,37.2,10.6,37.9,-12.6,20.3,-13.7,18.6,-15.7,-14.2,-17.7,-15.2,-12.4]]]
  };
}

export function rows({ group, pi, white, dark, drum, octa, cone, onion, half, tip, shapeOf, lawn, gilt, turned, part, flat, trail, arc, shade, jets, crescent, arch }){
  function kajen(k,p){
    const at=(x,z,r)=>spot(p,x,z,r),W=(x,z)=>{const q=at(x,z);return [q.x,q.z];},T=(q,w,c,y=.52)=>trail(k,q,w,y,c),earth=0xb3744c;
    flat(k,p.path,0,.35,lawn,0x9a9385);
    // Running track of red earth, sports court and the walk to the southern road.
    const o=at(305065,93414),r=16;
    T([...arc(o.x+34,o.z,r,pi,0,12),...arc(o.x-34,o.z,r,0,-pi,12),[o.x+34,o.z-r]],3.4,earth);
    T([W(304985,93458),W(305010,93478),W(305046,93484)],9,0xa88558,.5);
    const c=at(304993,93541.5);k.frame(c.x,c.z,c.yaw)(0xb4b0a6,0,.45,0,51,.3,37);k.frame(c.x,c.z,c.yaw)(0x3f9a6e,0,.72,0,40,.1,27);
    k.frame(c.x,c.z,c.yaw)(white,0,.85,0,.2,.05,27);for(const s of [-1,1])for(const g of [0,1])k.frame(c.x,c.z,c.yaw)(white,g?0:s*19.9,.85,g?s*13.4:0,g?40:.2,.05,g?.2:27);
    for(let i=0;i<4;i++)T([W(305050.6-i*.7,93497+i*21),W(305050-i*.7,93518+i*21-3)],i===1?6:6.4,i%2?0xc99d86:0xd8c3a6,.62);
    // Skate park: grey spirals round a yellow bowl.
    const v=at(305078,93531),y=at(305108,93508);
    for(const [q,w] of [[17,4.4],[24,4.6]])T(arc(v.x,v.z,q,-2.5,1.3,18),w,0xa7a193,.6);
    T([...arc(y.x,y.z,8,-2.2,1.2,10),[y.x+5,y.z+16],[y.x+12,y.z+24],[y.x+18,y.z+30]],9,0xe0bd55,.7);
    T([...arc(y.x,y.z,16,-2.4,1.5,12),[y.x+22,y.z+18],[y.x+26,y.z+34]],4.2,0xd9cbb2,.6);
    // Yellow gate of four folded leaves, set crosswise.
    const g=at(305048,93558);
    for(let i=0;i<4;i++){
      const f=turned(k,{x:g.x,z:g.z,yaw:g.yaw+pi/4+i*pi/2});
      for(const s of [-1,1]){const e=f.frame(s*1.7,3.4,s*pi/4);
        e(white,0,2.9,0,3.6,5.2,.4);e(0xf0bd2b,0,2.9,0,2.9,4.6,.62);
        for(const d of [1,-1]){e(0xb5452f,0,3.9,d*.36,.7,1.4,.1);e(dark,s*-.7,1.2,d*.36,1.2,1.8,.1);}}
    }
    const q=at(305052,93519.5),m=turned(k,at(305052,93519.5,.0));
    k.shape(drum,0xd2b79f,q.x,.45,q.z,21,.5,21);k.shape(drum,0x3c4042,q.x,.7,q.z,14.4,.9,14.4);k.m.shape(drum,0x4b8f92,q.x,1.12,q.z,13.6,.16,13.6,0,true);
    m.shape(drum,0x3c4042,0,1.1,0,4,.8,4);
    if(k.detail)jets(k,q.x,q.z,1.1,1,5.4,16);
    m.shape(octa,0xddd6c8,0,4.6,0,1.55,7.4,1.55);m.shape(drum,gilt,0,8.4,0,2.9,.3,2.9);
    m.shape(crescent,0xd2a740,0,8.6,0,1,1,1);
    // The open book on its rest.
    const s=[[0,8.7],[2.1,11.4],[1.65,11.75],[-.35,9.25]],b=[[0,8.7],[-2.6,9.4],[-2.5,9.9],[-.1,9.35]];
    for(const [l,out] of [[s,-1],[b,1]]){
      const G=shapeOf(l,3.1);m.shape(G,0xefe9da,0,0,0,1,1,1);
      const d=l===s?[.42,-.33]:[-.07,-.3],h=shapeOf([l[0],l[1],[l[1][0]+d[0]*.5,l[1][1]+d[1]*.5],[l[0][0]+d[0]*.5,l[0][1]+d[1]*.5]],3.3);m.shape(h,l===s?0x6f5638:0x7b848b,0,0,0,1,1,1);
    }
    if(k.detail)for(let i=0;i<8;i++)m.beam(0x8b8574,[-.6-i*.25,9.62+i*.045,-1.3],[-.6-i*.25,9.62+i*.045,1.3],.04);
    for(const z of [-8.6,8.6])for(const x of [-6,6]){m.box(dark,x,1.05,z,2.6,.12,.7);m.box(dark,x,1.5,z+Math.sign(z)*.35,2.6,.6,.08);}
    shade(k,p,[[304969,93375],[304985,93373],[305012,93374],[305032,93378],[305062,93378],[305113,93382],[305160,93392],[304968,93408],[304966,93425],[304956,93470],[305050,93475],[305158,93425],[305157,93440],[305152,93480],[305149,93505],[305147,93530],[305143,93560],[304958,93565],[304996,93568],[305108,93548]],12);
    if(k.detail)for(let i=0;i<16;i++){const [x,z]=W(305012+i*8.4,93576+i*.83);k.shape(cone,0x3f6f3c,x,2.6,z,1.7,5,1.7);}
    masjidKajen(k,p);
  }

  function masjidKajen(k,p){
    const m=part(k,p,'kajenMasjid'),{box}=m,cream=0xf1e5cb,coral=0xd8926f;
    const block=(x,z,w,d,h)=>{box(cream,x,h/2,z,w,h,d);box(coral,x,.5,z,w+.3,1,d+.3);box(coral,x,h-.5,z,w+.3,.3,d+.3);box(coral,x,h,z,w+.7,.5,d+.7);
      if(k.detail)for(let y=2;y<h-1;y+=1.3)box(0xd9cbb0,x,y,z,w+.1,.1,d+.1);};
    block(28.6,-2,16.6,22,8.6);block(-25.6,-3.6,19,18,8.6);block(2.4,-3,34.6,26,9.6);
    box(0xdedacb,2.4,9.95,-3,31,.3,23);
    for(const x of [27.4,-24.6]){
      m.shape(drum,0xc9c5b8,x,9.3,-3.4,11.4,1.2,11.4);m.shape(half,0xefeee8,x,9.8,-3.4,10.4,4.6,10.4);m.shape(tip,gilt,x,14.3,-3.4,.8,1.8,.8);
      if(k.detail)for(let i=0;i<16;i++){const a=i*pi/8,q=(r,y)=>[x+r*5.25*Math.sin(a),9.8+y*4.6,-3.4+r*5.25*Math.cos(a)];m.beam(0xc3c2ba,q(1,0),q(.95,.3),.07);m.beam(0xc3c2ba,q(.95,.3),q(.73,.66),.07);m.beam(0xc3c2ba,q(.73,.66),q(.37,.92),.07);}
    }
    box(cream,2.4,11,-2,20,2,20);hipped(m,2.4,-2,19,19,12,10.5,0x7d4a3f,{over:1.4,eave:coral});m.shape(tip,0xd8d9d6,2.4,22.2,-2,1.3,2.6,1.3);
    // Arcade between two portals.
    box(cream,3.4,6.6,13.4,37,1.8,7.4);box(coral,3.4,7.6,13.4,37.6,.35,8);box(0x39423f,3.4,8.1,15.6,14,.8,.3);
    for(let i=0;i<=7;i++){
      const x=-9.6+i*3.7;
      if(i<7&&!k.detail)m.box(coral,x+1.85,5.3,16.8,3.7,1.2,.9);
      if(i<7&&k.detail){m.shape(arch,coral,x+1.85,0,16.7,1,1,.9);m.shape(arch,cream,x+1.85,.02,17,.94,.97,.7);}
      m.box(cream,x,2,17,.62,4,.62);if(k.detail)for(const [y,h] of [[.4,.8],[3.9,.4]])m.shape(octa,coral,x,y,17,1,h,1);
    }
    box(dark,3.4,2.6,10.4,30,4.6,.3);
    for(const [x,t] of [[-13.4,-1],[20.6,1]]){
      box(cream,x,4.6,14.2,6,9.2,7.4);box(coral,x,9.2,14.2,6.6,.4,8);box(coral,x,.5,14.2,6.2,1,7.6);
      row(m,wall(x,17.9,0,5),1,.4,2.4,4.6,{color:dark,trim:coral,geo:round});box(0x5d9a92,x,7.2,17.95,1.5,2.2,.12);
      // Minarets: square foot, flared octagon galleries, a columned lantern.
      const u=x+t*7.6,z=8.4;
      box(cream,u,6.6,z,5,13.2,5);box(coral,u,13.2,z,5.6,.5,5.6);for(const s of [-1,1])box(coral,u+s*2.3,6.4,z+2.4,.6,12.8,.4);
      for(const [y0,y1,a,b,c] of [[13.4,15,3.4,3.4,cream],[15,17,3.4,5.6,coral],[17,17.8,5.6,5.6,cream],[17.8,19.4,2.6,2.4,cream],[19.4,20.4,2.4,3.6,coral],[20.4,20.9,3.6,3.6,cream],[23.2,23.8,3,3,coral]]){
        const e=[a,b].map(d=>Array.from({length:8},(_,i)=>[u+d/2*Math.sin((i+.5)*pi/4),z+d/2*Math.cos((i+.5)*pi/4)]));
        for(let i=0;i<8;i++){const j=(i+1)%8;facet(m,c,[[e[0][i][0],y0,e[0][i][1]],[e[0][j][0],y0,e[0][j][1]],[e[1][j][0],y1,e[1][j][1]],[e[1][i][0],y1,e[1][i][1]]],[Math.sin((i+1)*pi/4),0,Math.cos((i+1)*pi/4)]);}
        m.shape(octa,c,u,y1-.05,z,b,.1,b);
      }
      for(let i=0;i<8;i+=k.detail?1:2)m.shape(octa,cream,u+1.1*Math.sin(i*pi/4),22,z+1.1*Math.cos(i*pi/4),.3,2.4,.3);
      m.shape(onion,coral,u,23.8,z,2.6,2.6,2.6);m.shape(tip,gilt,u,26.2,z,.6,1.4,.6);
    }
  }

  return [
    {group,id:'alunKajen',name:'Alun-Alun Kajen',alias:['Tugu Al-Quran Kajen','Masjid Agung Al-Muhtaram Kajen'],kind:'landmark',h:28,parts:['kajenMasjid'],pad:6,draw:kajen,view:{zoom:205,bearing:48,pitch:26}}
  ];
}
