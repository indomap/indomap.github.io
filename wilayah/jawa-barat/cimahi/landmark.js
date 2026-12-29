import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, round, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    stasiunCimahi:[77580,77880,2.2955,72,40.8,12,[[36,-14.6,36,8,18,20.4,-26,20.4,-36,3,-36,-14.6]]],
    cimahiPagar:[77606.9,77860.2,2.2955,33,4.5,5,[[16.5,-2.2,16.5,2.2,-16.5,2.2,-16.5,-2.2]]],
    cimahiSelatan:[77549,77909.4,2.2955,64.4,18.6,13,[[32.2,9.3,32.2,-4.9,10.2,-4.9,10.2,-9.3,-7.2,-9.3,-7.2,-4.9,-32.2,-4.9,-32.2,9.3]]],
    cimahiTengah:[77563.8,77889,2.2955,208,5.8,7,[[104,2.9,104,-2.3,-104,-2.9,-104,2.3]]],
    cimahiTepi:[77548,77889.6,2.2955,228,5.8,7,[[114,2.9,114,-2.9,-114,-2.9,-114,2.1]]],
    cimahiLayang:[77486,77795.6,2.2955,6,25.8,12,[[-3,12.9,3,12.9,3,-12.9,-3,-12.9]]]
  };
}

export function rows({ pi, white, cream, pane, steel, post, bdg }){
  // Cimahi, 1884: tiled hall, two wide gabled porches, a roof over two tracks,
  // long platform roofs and a southern hall. Tracks run along local u.
  function cimahi(k,p){
    const {box}=k,mint=0xbfe3df,sea=0x3f9d92,tileC=0xb9573a,pale=0xe9ece6,grey=0x9fa7a4,metal=0xaeb5b8,mast=0x8fb9b6;
    box(0xb9b4a6,0,.5,-2.9,68,1,4.6);box(0xe8c63a,0,1.03,-4.7,68,.08,.3);
    box(pale,-4,2.9,2.9,45,5,7.2);box(sea,-4,.7,2.9,45.2,1.4,7.4);hipped(k,-4,2.9,45,7.2,5.4,2.9,tileC,{over:1.1});
    box(pale,26,2.5,-.4,15,4.2,5);hipped(k,26,-.4,15,5,4.6,1.8,tileC,{over:.8});box(pale,-30.6,2.5,-.4,7,4.2,5);hipped(k,-30.6,-.4,7,5,4.6,1.8,tileC,{over:.8});
    row(k,wall(12.5,6.5,0,10),3,1.6,2.2,2.5,{color:pane,trim:sea});row(k,wall(-4,-.7,pi,42),9,1.4,2.4,2.9,{color:pane,trim:sea});
    // Porches: open gable fronts on square posts, blue-green sheets above.
    for(const [u,v0,v1,w] of [[-2.2,6.4,14.4,15.4],[-18,6.4,9.8,12]]){
      const l=v1-v0,h=w/2+.9,y=5.2,r=3.6;
      pitched(k,u,(v0+v1)/2+.3,l+1.8,w+1.8,y,r,metal,pi/2);
      for(const s of [-1,1]){
        facet(k,0x63bdc4,[[u+s*(h-.5),y+.12,v0],[u+s*(h-.5),y+.12,v1],[u,y+r-.12,v1],[u,y+r-.12,v0]],[-s*.3,-1,0]);
        k.beam(metal,[u+s*h,y+.05,v1+1.25],[u,y+r+.05,v1+1.25],.26);
        if(k.detail)for(let i=1;i<5;i++)box(steel,u+s*h*i/5,y+r*(1-i/5)-.3,(v0+v1)/2,.12,.16,l);
        for(const z of [v1-.4,v0+1.2])box(mast,u+s*(w/2-.7),2.8,z,.6,5.4,.6);
        k.beam(steel,[u+s*(w/2-.7),4.6,v1-.4],[u+s*2.6,y+r-1.7,v1-.4],.13);
      }
      // The gable wall behind: three fan windows above a lean-to canopy.
      facet(k,mint,[[u-w/2,5,v0+.35],[u+w/2,5,v0+.35],[u,y+r-.3,v0+.35]],[0,0,1]);box(mint,u,2.7,v0+.1,w-1,5,.5);
      for(const i of [-1,0,1]){k.shape(round,sea,u+i*3.3,4.1,v0+.42,2.9,i?1.7:2,.14);k.shape(round,0x26353a,u+i*3.3,4.1,v0+.52,2.3,i?1.35:1.65,.14);if(k.detail)for(const a of [-.6,0,.6])k.beam(mint,[u+i*3.3,4.15,v0+.62],[u+i*3.3+Math.sin(a),4.15+1.2*Math.cos(a),v0+.62],.05);}
      box(0x55a9a8,u,3.75,v0+1.1,w-2,.16,1.7);box(0x2a383c,u,1.95,v0+.4,w-4,3,.12);for(let i=-3;i<=3;i++)box(mast,u+i*(w-4)/6,1.95,v0+.5,.16,3,.1);
    }
    box(0xc9c4b8,-4.5,.12,13.4,41,.24,13);
    // The high sheet roof over platform one and its two tracks.
    for(let i=0;i<8;i++){const u=-32+i*9.2;for(const z of [-3.6,-14.35])box(mast,u,4.2,z,.35,8.4,.35);k.beam(steel,[u,8.1,-14.4],[u,8.1,-.6],.14);}
    box(0x9db0a8,0,8.6,-7.3,69,.3,14);for(let i=0;i<(k.detail?17:0);i++)box(0x8b9f98,-32+i*4,8.82,-7.3,.2,.16,14);
    // Island platform and the southern platform under long roofs.
    for(const [u,v,len,c,over] of [[4,-18.1,202,0xeceeec,5.2],[14,-30.4,222,0xa9aeae,5.2]]){
      box(0xb9b4a6,u,.5,v,len,1,4.6);for(const s of [-1,1])box(0xe8c63a,u,1.03,v+s*2.1,len,.08,.25);
      pitched(k,u,v,len-8,over,5.1,.7,c);
      for(let i=0,n=Math.floor(len/(k.detail?9:18));i<n;i++){const x=u-len/2+7+i*(len-14)/(n-1);box(mast,x,3,v,.3,4.4,.3);if(k.detail&&i%3===1)box(0x4e7f86,x+3,1.35,v,2.4,.4,.7);}
      k.light(0xfff0c8,u,4.8,v,len-20,.08,.3);
    }
    // Southern hall with its square hipped centre.
    box(pale,-1.4,3,-40.4,62,6,12.4);pitched(k,-1.4,-40.4,63,13.6,6,3.1,0xc3c7c5);
    box(pale,0,4,-43,16.4,8,16.6);hipped(k,0,-43,16.4,16.6,8,4,0xe4e5e0,{over:.4});
    for(const s of [-1,1])row(k,wall(s*20-1,-46.6,pi,22),5,1.6,2.4,3,{color:pane,trim:sea});row(k,wall(0,-51.3,pi,15),4,1,3.4,2.8,{color:pane,trim:sea});
    sign(k,wall(0,-51.3,pi,15),'STASIUN CIMAHI',6.4,1.1,'#1f4f8a',.15);
    // Pedestrian bridge at the western end.
    box(white,125.5,7.7,-15.6,3.2,.35,26);for(const s of [-1,1]){box(white,125.5+s*1.55,8.4,-15.6,.12,1.1,26);if(k.detail)for(let i=0;i<8;i++)box(white,125.5+s*1.5,9.4,-27.6+i*3.45,.14,3,.14);}
    box(0xdfe5e6,125.5,10.9,-15.6,3.8,.25,26.4);for(const v of [-3.2,-18.2,-28.2])for(const s of [-1,1])box(white,125.5+s*1.3,3.8,v,.4,7.6,.4);
    // Pierced screen by the street with the big letters.
    for(let i=0;i<(k.detail?26:0);i++)for(let j=0;j<4;j++)box(0xa9a797,-13+i*.62,1+j*.52,33.33,.3,.3,.08);
    box(cream,-5.2,1.6,33,17,2.5,.6);for(const u of [-14.2,3.8])box(cream,u,1.8,33,1.1,3.6,1.1);
    for(const [u,w] of [[-16.4,3.4],[8.4,8]]){box(0x2f7a5f,u,2.6,33,w,.12,.12);box(cream,u,.4,33,w,.8,.4);for(let i=0;i<=(k.detail?w*2.5:0);i++)box(0x2f7a5f,u-w/2+i*.4,1.7,33,.07,1.9,.07);}
    const f=wall(-5.2,33.3,0,17);sign(k,f,'K',1.9,2,'#1d3f8f',.5,-6.6);sign(k,f,'A',1.9,2,'#e2502c',.5,-5.1);sign(k,f,'I',1.9,2,'#1d3f8f',.5,-3.95);sign(k,f,'Cimahi',1.9,1.7,'#5f86b8',.5,2.2);
    k.shape(post,white,13,5,18.6,.14,10,.14);box(0xd0202b,13.8,9.5,18.6,1.5,.5,.05);box(0xffffff,13.8,9,18.6,1.5,.5,.05);
    for(const [u,v,h] of [[-23,18,6],[9,18,6]])k.tree(u,v,h);
  }

  return [
    {id:'stasiunCimahi',group:bdg,name:'Stasiun Cimahi',kind:'transit',h:15,parts:['cimahiPagar','cimahiSelatan','cimahiTengah','cimahiTepi','cimahiLayang'],pad:2,draw:cimahi,view:{zoom:105,bearing:108,pitch:24}}
  ];
}
