import { vec, wordmark } from '../../../src/models/state-companies/kit.js';
import { hipped, round, row, spot, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    alunTemanggung:[369688,125465,-.1108,100,84,43,[[-49,42,51,42,51,-41,-49,-41]]]
  };
}

export function rows({ group, pi, white, glass, dark, leaf, disc, bulb, turned, around, plain, site, tube, lump, greens }){
  // Temanggung: a grass field between giant fig trees, with steps in its corners,
  // and west of it the great mosque with two banded minarets.
  function temanggung(k,p){
    const {box}=k,d=k.detail,cream=0xf0e6cf,sand=0xd9b98c,gold=0xc99b45,roof=0x5b4a43;
    plain(k,p.path,-.4,.2,0xa9a08f);
    plain(k,vec([[-36,-21],[-26,-29],[28,-29],[40,-19],[41,24],[31,33],[-28,33],[-38,24]]),-.4,.34,0x9fae58);
    for(const [x,z,r] of [[-38,-10,-1],[38,-10,1]])for(let i=0;i<3;i++)box(i%2?0xcfc8b8:0xe0dacb,x+r*i*1.1,.3+i*.35,z+4,1.1,.6+i*.7,17-i*1.5);
    // Red lettering along the field's edge, in front of the trees.
    box(0x807973,0,.67,32,29,.72,1);
    wordmark(k,'ALUN-ALUN TEMANGGUNG',0,2.03,32.38,2.36,0,'#ce3423');
    // Small stage with the town emblem.
    box(0xe9e5da,1,.8,-16,7,1.4,5);for(const s of [-1,1])for(const t of [-1,1])box(white,1+s*2.9,3.4,-16+t*2,.3,4,.3);
    box(0xf3f1ea,1,5.5,-16,7,.35,5);k.shape(disc,0x3d4a44,1,3.6,-18.2,2.4,2.4,.2);
    for(const [x,z,h] of [[-43,-32,19],[-44,-16,16],[-44,10,17],[-43,29,19],[-18,-34,15],[-2,-35,16],[18,-34,19],[34,-33,18],[45,-22,17],[46,4,20],[45,24,18],[26,36,17],[8,36,19],[-10,35,17],[-27,36,14]]){
      k.box(0x6b5140,x,h*.24,z,1.6,h*.5,1.6);
      for(let i=0;i<(d?4:2);i++){const a=i*1.9+x;k.shape(d?leaf:lump,greens[(i+Math.abs(z))%3],x+Math.sin(a)*h*.2,h*(.58+i%2*.1),z+Math.cos(a)*h*.2,h*.72,h*.56,h*.72);}
    }
    const s0=spot(p,369578.58,125487.95,1.32),t=turned(k,s0.x,s0.z,s0.yaw),b=t.box;
    b(cream,0,4.5,-1,35,9,44);b(0xf7f5ee,0,9.2,-1,36,.6,45);b(sand,0,.6,-1,35.2,1.2,44.2);
    if(d)for(let i=0;i<=17;i++)b(0xf7f5ee,(i-8.5)*2.05,10,21.3,1,1,.4);
    row(t,wall(0,21,0,34),7,.6,3.4,6,{color:0x4a3a30,trim:0xffffff,geo:round});
    for(const s of [-1,1])row(t,wall(s*17.5,-1,s*pi/2,43),d?9:5,1.2,2.4,4.8,{color:glass,trim:0xffffff,geo:round});
    // Three stacked roofs over the hall.
    b(cream,0,10.6,-2.5,20,2.4,20);hipped(t,0,-2.5,20,20,11.8,4.6,roof,{over:1.6,cut:.5});
    b(cream,0,17,-2.5,9.6,2,9.6);hipped(t,0,-2.5,9.6,9.6,17.8,3.6,roof,{over:1.3,cut:.72});
    b(cream,0,21.4,-2.5,3,.8,3);hipped(t,0,-2.5,3,3,21.8,1.8,roof,{over:.8});t.shape(bulb,gold,0,23.4,-2.5,.9,2.2,.9);
    for(const s of [-1,1]){
      b(cream,s*9.4,10.8,14.5,5.6,3,5.6);for(const e of [0,pi/2])row(t,wall(s*9.4+Math.sin(e)*2.82,14.5+Math.cos(e)*2.82,e,5),2,9.9,1.4,2,{color:dark,geo:round});
      hipped(t,s*9.4,14.5,5.6,5.6,12.3,2.8,roof,{over:.8});
      // Minaret.
      const q=turned(t,s*15.2,20.4),o=(c,a,e,r,w=r,m=d?16:8)=>tube(q,c,0,0,a,e,r,w,m),ring=(y,r)=>{o(0xf7f5ee,y,y+.5,r*.86,r*1.2,8);o(cream,y+.5,y+1.3,r*1.2,r*1.2,8);if(d)around(q,8,e=>e.box(0x8d7a5c,0,y+.95,r*1.13,.5,.4,.12));};
      q.box(cream,0,5.6,0,6,11.2,6);q.box(sand,0,4,0,6.2,1,6.2);ring(11.2,3.1);
      o(0xfaf8f2,12.5,20,2.5,2.4,8);around(q,8,e=>row(e,wall(0,2.3,0,2),1,14,1,3,{color:0x5a4a3a,trim:0xffffff,geo:round}));
      ring(20,2.3);o(sand,21.3,27,1.95,1.85);ring(27,1.8);o(0xfaf8f2,28.3,32,1.55);ring(32,1.45);o(0xfaf8f2,33.3,36.4,1.2);ring(36.4,1.05);
      if(d)around(q,4,e=>{row(e,wall(0,1.5,0,2),1,29.2,.7,2,{color:0x5a4a3a,geo:round});row(e,wall(0,1.16,0,2),1,33.9,.6,1.8,{color:0x5a4a3a,geo:round});});
      q.shape(bulb,gold,0,37.6,0,1.7,3.4,1.7);q.box(gold,0,41.6,0,.16,1.8,.16);
    }
  }

  return [
    {group,id:'alunTemanggung',name:'Alun-Alun Temanggung',alias:['Masjid Agung Darussalam Temanggung'],kind:'landmark',h:43,parts:['masjidTmg'],pad:3,draw:site(temanggung),view:{zoom:112,bearing:78,pitch:24}}
  ];
}
