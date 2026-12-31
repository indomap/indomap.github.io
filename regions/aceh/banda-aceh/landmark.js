import { site, circle, minaret, wood, white, gold, slate, red, ink, sides, skin, hall, stairs, mosque } from '../../sumatra-architecture.js';

export const sites=[
  site("baiturrahmanAceh","Masjid Raya Baiturrahman",95.317197,5.553626,1.22,100,133,55,177,k=>{
    k.box(0xe5dbca,0,.21,52,99,.42,52);
    mosque(k,74,57,14,ink,7,43);
    // The three white entrance gables project beyond the arcade.
    for(const x of [-22.2,0,22.2]){
      k.box(white,x,13.6,30,14.8,2.8,3);
      for(const s of sides){
        k.beam(white,[x+s*7,14,30],[x,19,30],1.5);
        k.box(white,x+s*6.8,8,30,1.35,16,1.7);
      }
      if(k.detail){
        skin(k,white,(u,v)=>[x+7*u,14+(1-Math.abs(u))*2.45*(1+v),30],2,1);
        for(const t of sides)for(let j=0;j<10;j++){
          const p=a=>[x+3.42*t+3.2*Math.cos(a),8+4.5*Math.sin(a),30.5];
          k.beam(white,p(j*Math.PI/10),p((j+1)*Math.PI/10),.88);
        }
      }
    }
    for(const s of sides)for(let i=0;i<3;i++)for(let j=0;j<2;j++){
      const x=s*(15+i*13),z=46+j*15;
      circle(k,gold,6,.5,12,x,z);
      // Folded fabric rises at the mast and at each corner.
      skin(k,white,(u,v)=>[x+6.4*u,11+3*(1-Math.max(Math.abs(u),Math.abs(v)))+1.3*Math.abs(u*v),z+6.4*v],k.detail?10:3,k.detail?10:3);
      for(const a of sides)for(const b of sides)
        k.beam(gold,[x,9,z],[x+6.3*a,12.2,z+6.3*b],.13);
      k.box(gold,x,14,z,.25,2,.25);
    }
    k.box(white,0,.55,53,16,.4,35);
    k.box(0x204847,0,.8,53,14,.16,33);
    for(const s of sides)k.box(slate,s*8,.8,53,.6,.25,35);
    minaret(k,0,76,53,ink,8);
  },32),
  site("tsunamiAceh","Museum Tsunami Aceh",95.315207,5.547791,-0.19,106,66,28,126,k=>{
    for(let j=-4;j<=4;j++)for(const s of sides)k.box(slate,j*8,4,s*12,1.4,8,1.4);
    // An asymmetric swept shell on stilts with a rising roof and oculus.
    const rim=a=>{
      const x=49*Math.sin(a),z=29*Math.cos(a)*(1+.21*Math.sin(a));
      return [x,20+4*Math.sin(a+.7)+1.7*Math.cos(2*a),z];
    };
    const n=k.detail?96:40;
    for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
      const [x,y,z]=rim(a),[u,h,v]=rim(b);
      const f=k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x)),l=Math.hypot(u-x,v-z);
      f(0x574f49,0,(y+5)/2,0,l+.4,y-5,1);
      if(k.detail)for(let j=1;j<5;j++)f(0xd5cfc5,0,5+(y-5)*j/5,1,l+.12,.23,.48);
      f(white,0,y,0,l+.5,1.2,2.1);
      f(white,0,5,0,l+.35,.7,1.6);
      for(let j=0;j<5;j++){
        const lo=5+(y-5)*j/5,hi=lo+(y-5)/5;
        const p=(t,H)=>[x+(u-x)*t+1.05*Math.sin(a),H,z+(v-z)*t+1.05*Math.cos(a)];
        k.beam(white,p(0,lo),p(.5,hi),.45);
        k.beam(white,p(.5,hi),p(1,lo),.45);
      }
      const m=k.m,j=m.next;
      m.c.setHex(0x81837e);
      m.vertex(14,22,0);m.vertex(x,y,z);m.vertex(u,h,v);
      m.indices.push(j,j+1,j+2);
    }
    circle(k,0x746f69,23,19,9,14,0);
    circle(k,white,27.5,19.5,.5,14,0);
    circle(k,ink,27.8,16,.2,14,0);
    stairs(k,0,28,10,5,16);
  },38),
  site("pltdApung","Kapal PLTD Apung",95.306792,5.546418,-1.5,64,22,22,88,k=>{
    k.box(ink,0,3,0,62,6,18);
    k.box(red,0,1,0,62,1.8,18.2);
    k.box(white,0,6,0,63,.6,18.6);
    hall(k,-8,0,35,14,6.2,6,white,null,10);
    hall(k,19,0,11,15,6.2,8,white,null,6);
    for(let i=0;i<5;i++)circle(k,slate,14,1.5,6,-19+i*5,-4);
    for(const s of sides)for(let i=-15;i<=15;i++)k.box(gold,i*2,6.8,s*9,.09,1.5,.09);
    k.beam(white,[21,14,0],[21,22,0],.16);
  },32),
  site("rumohAceh","Rumoh Aceh · Museum Aceh",95.320973,5.549332,-0.03,35,17,15,51,k=>{
    for(let i=-4;i<=4;i++)for(const z of [-5,0,5])circle(k,wood,1.6,.43,3.2,i*3.5,z);
    hall(k,0,0,29,11,3,4,wood,null,9);
    for(const s of sides)k.box(gold,0,3.6,s*5.6,29,.5,.2);
    skin(k,0x57382b,(u,v)=>[u*16,7+6*(1-Math.abs(v)),v*7],1,2);
    for(const s of sides)for(let i=0;i<8;i++)k.box(i%2?red:gold,s*14.5,7+i*.65,0,.3,.7,11-i*1.35);
    stairs(k,0,5.8,2.7,3,9);
  },32)
];
