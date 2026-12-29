import { facet, hipped, pitched, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    pwtKA:[264157.99,136844.48,1.7075,88.1,14,11,[[44,-7,44,3.2,3.2,3.2,3.2,7,-18.7,7,-18.7,2.4,-44,2.5,-44,-7]]],
    peronPwt:[264145.29,136890.01,1.7075,181.5,42.5,8,[[-.6,11.8,-.7,21.2,-90.7,21.2,-90.6,-21.2,33.3,-21.2,33.2,-9.3,90.7,-9.3,90.7,9.5,87.4,9.5,87.4,11.8]]],
    teratai:[265333.45,138204.81,0,46,46,117,[[-9.5,-23,9.5,-23,23,-9.5,23,9.5,9.5,23,-9.5,23,-23,9.5,-23,-9.5]]]
  };
}

export function rows({ group, pi, white, stone, dado, glass, tile, dark, red, post, canopy, kai }){
  // Purwokerto: a flat grey verandah before the hipped hall, long platform roofs.
  function purwokerto(k){
    const {box}=k,grey=0x7e868a;
    for(const [x,w] of [[-31.4,25],[23.6,40.6]]){
      box(white,x,2.3,-2.2,w,4.6,9.4);
      box(dado,x,.55,-2.2,w+.16,1.1,9.56);
      pitched(k,x,-2.2,w+1,11.6,4.6,2.5,tile);
      row(k,wall(x,2.5,0,w),Math.round(w/4.2),1.3,2.2,2.2,{color:glass,trim:0xffffff});
    }
    box(white,-7.8,3,-1.2,22,6,11.4);
    hipped(k,-7.8,-1,22,12,6.1,3.9,tile,{over:1.5});
    row(k,wall(-7.8,4.5,0,20),5,.2,3,3.1,{color:dark,trim:stone});
    box(grey,-7.8,4.55,9.2,38,.95,10.2);
    box(0xc9cccc,-7.8,5.06,9.2,37.6,.1,9.8);
    for(let i=0;i<=6;i++){
      const x=-26+i*6.1;
      box(0x8d9497,x,2.05,13.4,.85,4.1,.85);
      box(0x8d9497,x,2.05,6,.6,4.1,.6);
      if(i<6&&i!==3){
        box(0xb39a62,x+3.05,1.25,13.5,5.2,.1,.12);
        box(0xb39a62,x+3.05,.3,13.5,5.2,.1,.12);
        if(k.detail)for(let j=0;j<9;j++)box(0xb39a62,x+.8+j*.56,.78,13.5,.08,.9,.08);
      }
    }
    kai(k,-4.6,5.75,13.9,'Purwokerto',1.35);
    box(0x92989a,-46,.35,-9.4,178,.7,4.4);
    box(0xe4b63c,-46,.72,-11.4,178,.05,.24);
    box(0x92989a,-46,.35,-25.4,178,.7,2.6);
    canopy(k,-46,-9.6,176,6.6,5.8,0x7d868a,[-8.2]);
    canopy(k,-46,-25.4,176,8.6,5.8,0x7d868a,[-25.4]);
  }

  // The lotus tower: a glass skirt inside red petals, a gridded shaft, a glazed
  // deck and three rings of petals up to 117 m.
  function lotus(k){
    const {box}=k,concrete=0xd8d2c4,grid=0xb3ab9a,leaf=0x44615c,pane=0x2c6f9d,n=k.detail?32:16;
    const radius=y=>y<30?6.9+9.6*(1-y/30)**2.1:6.9-.7*Math.sin(Math.min(1,(y-30)/56)*pi);
    const spot=(r,a,y)=>[Math.sin(a)*r,y,Math.cos(a)*r];
    const band=(y0,y1,r0,r1,color,m=n)=>{
      for(let i=0;i<m;i++){
        const a=i*2*pi/m,b=(i+1)*2*pi/m,c=(a+b)/2;
        facet(k,color,[spot(r0,a,y0),spot(r0,b,y0),spot(r1,b,y1),spot(r1,a,y1)],[Math.sin(c),0,Math.cos(c)]);
      }
    };
    k.shape(post,0xc8c4b8,0,.25,0,46,.5,46);
    k.shape(post,0xa9604c,0,.32,0,39,.6,39);
    for(const [y0,y1,color] of [[.6,6,pane],[6,12,pane],[12,17,pane],[17,24,concrete],[24,30,concrete]])band(y0,y1,radius(y0),radius(y1),color);
    for(let i=0;i<8;i++){
      const y=30+i*7;
      band(y,y+7,radius(y),radius(y+7),concrete);
      band(y+.1,y+.7,radius(y)+.14,radius(y)+.14,grid);
      const m=16;
      if(k.detail)for(let j=0;j<m;j++){
        const a=(j+.5)*2*pi/m,f=k.frame(...[0,2].map(q=>spot(radius(y+3.5)+.02,a,0)[q]),a);
        f(0x7f8f93,0,y+2.4,0,1.5,1.9,.18);f(0x7f8f93,0,y+5.2,0,1.5,1.9,.18);
      }
    }
    for(let j=0;j<16;j++){
      const a=j*2*pi/16;
      for(let i=0;i<6;i++)k.beam(i<3?0xe7e4da:concrete,spot(radius(i*5)+.12,a,Math.max(.6,i*5)),spot(radius(i*5+5)+.12,a,i*5+5),i<3?.2:.32);
    }
    // Glazed decks with a ring that lights up.
    band(86,89.5,6.9,9.6,concrete);
    k.shape(post,0xe9e6dd,0,89.7,0,19.8,.6,19.8);
    band(90,94,9.5,9.9,0x5fa8b8);
    for(let j=0;j<24;j++){const a=j*pi/12;k.beam(white,spot(9.6,a,90),spot(10,a,94),.11);}
    k.shape(post,0xe9e6dd,0,94.2,0,20.4,.7,20.4);
    k.shape(post,0x7db7a8,0,95,0,17.6,1.2,17.6);
    band(95.4,99,8.6,8.2,0x5fa8b8);
    k.shape(post,leaf,0,99.2,0,17,.5,17);
    // Petals: a keel, a broad shoulder and a pointed tip.
    const petal=(a,base,r0,r1,y1,r2,y2,wide,color)=>{
      const s=wide/2,p=(r,y,u)=>[Math.sin(a)*r+Math.cos(a)*u,y,Math.cos(a)*r-Math.sin(a)*u];
      const foot=p(r0,base,0),keel=p(r1+.7,(base+y1)/2+.6,0),tip=p(r2,y2,0);
      for(const e of [-1,1]){
        const edge=p(r1-.5,y1,e*s),low=p(r0,base+.4,e*s*.45);
        const up=[Math.sin(a),-.4,Math.cos(a)];
        for(const [out,c] of [[up,color],[up.map(v=>-v),0x5b7a72]]){
          facet(k,c,[foot,low,keel],out);facet(k,c,[low,edge,keel],out);facet(k,c,[keel,edge,tip],out);
        }
        if(k.detail){k.beam(0x8fb0a4,edge,tip,.11);k.beam(0x8fb0a4,low,edge,.11);}
      }
      k.beam(0x8fb0a4,foot,keel,.13);k.beam(0x8fb0a4,keel,tip,.13);
    };
    for(let i=0;i<8;i++){
      const a=i*pi/4;
      petal(a+pi/8,95.5,8.6,12.4,98.4,15.6,100.4,8.4,leaf);
      petal(a,97.8,7.8,11,103,14,107.6,8.8,0x4b6b65);
      petal(a+pi/8,99,5.6,8.2,107,9.6,113,7.6,0x54766f);
    }
    for(let i=0;i<4;i++)petal(i*pi/2,99.5,2.6,4.8,109,1,117,6.4,0x5d8179);
    // Red petal gateways around the skirt.
    for(let i=0;i<4;i++){
      const a=i*pi/2,g=(u,y,out)=>[Math.sin(a)*out+Math.cos(a)*u,y,Math.cos(a)*out-Math.sin(a)*u];
      const side=t=>6.4*Math.sin(Math.min(1,.28+t*.95)*pi)**.75*(t<1?1:0);
      for(const s of [-1,1])for(let j=0;j<8;j++){
        const t=j/8,u=(j+1)/8,q=(t,d,out)=>g(s*Math.max(0,side(t)-d),.4+22*t,out-t*3.2);
        const w=t=>1.9*(1-t*.55);
        for(const [out,dir] of [[20.2,1],[18.6,-1]])
          facet(k,red,[q(t,0,out),q(u,0,out),q(u,w(u),out),q(t,w(t),out)],[Math.sin(a)*dir,0,Math.cos(a)*dir]);
        facet(k,0xb01e23,[q(t,0,20.2),q(u,0,20.2),q(u,0,18.6),q(t,0,18.6)],[Math.cos(a)*s,.2,-Math.sin(a)*s]);
        facet(k,0xb01e23,[q(t,w(t),20.2),q(u,w(u),20.2),q(u,w(u),18.6),q(t,w(t),18.6)],[-Math.cos(a)*s,-.2,Math.sin(a)*s]);
      }
      const door=k.frame(Math.sin(a)*16.4,Math.cos(a)*16.4,a);
      door(0xe9e6dd,0,4.6,1,7,.4,4.4);door(dark,0,2.4,.4,4.6,4,1);
    }
    box(dark,0,117,0,.1,2,.1);
  }

  return [
    {group,id:'pwtKA',name:'Stasiun Purwokerto',kind:'transit',h:12,parts:['peronPwt'],pad:12,draw:purwokerto,view:{zoom:112,bearing:78,pitch:24}},
    {group,id:'teratai',name:'Menara Teratai Purwokerto',alias:['Menara Pandang Teratai Purwokerto','Menara Pandang Teratai'],kind:'landmark',h:118,pad:12,draw:lotus,view:{zoom:175,bearing:28,pitch:14}}
  ];
}
