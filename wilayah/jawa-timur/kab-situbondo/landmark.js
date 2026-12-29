import { local, sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    alunSitubondo:[793552.3,168644.3,3.3536,152.9,156.9,18,[[74.8,67.5,76.4,-59,64.3,-73.8,-61.6,-78.4,-76.4,-66.3,-76.2,65.7,-64.6,78.4,68.4,78.4]]]
  };
}

export function rows({ group, sides, white, grey, red, gold, tile, drum, ball, cone }){
  function square(k,p){
    const {box,shape,detail,tree,beam}=k,at=(x,z)=>local(p,x,z);
    facet(k,0x86a053,p.path.map(v=>[v.x,.5,v.y]));
    const area=(x,z,w,d,color,y=.8)=>{const [u,v]=at(x,z);box(color,u,y-.15,v,w,.3,d);return [u,v];};
    // Red and cream zigzag paving along the road and around the column.
    const pave=(x0,x1,z0,z1)=>{
      if(!detail){box(0xd9a98d,(x0+x1)/2,.75,(z0+z1)/2,x1-x0,.3,z1-z0);return;}
      box(0xeadbb8,(x0+x1)/2,.65,(z0+z1)/2,x1-x0,.3,z1-z0);
      const n=Math.round((z1-z0)/2.4),d=(z1-z0)/n;
      for(let j=0;j<n;j++)for(let x=x0+1.2;x<x1-3;x+=3.6){
        const a=j%2?0:1.2,b=1.2-a,z=z0+j*d;
        facet(k,0xb4685c,[[x+a,.96,z],[x+a+1.8,.96,z],[x+b+1.8,.96,z+d],[x+b,.96,z+d]]);
      }
    };
    pave(-62,64,69,77.4);
    const [cx,cz]=at(793539,168580);
    pave(cx-15,cx+15,cz-10,69);
    // Column with the golden Garuda and the arms of the regency.
    box(grey,cx,1.3,cz,4.6,1.2,4.6);box(0x6d6f72,cx,2.4,cz,3.4,1.2,3.4);
    box(0xc9c8c2,cx,7.2,cz,1.7,8.6,1.7);
    for(const s of sides)for(const t of sides)box(0xdddbd4,cx+s*.8,7.2,cz+t*.8,.45,8.6,.45);
    box(0x55575a,cx,11.7,cz,2.6,.5,2.6);box(0x3c3d40,cx,12.1,cz,3.4,.4,3.4);
    shape(drum,white,cx,4.6,cz+1.15,1.5,2,.2);shape(ball,red,cx,4.7,cz+1.3,1.1,1.5,.16);
    shape(ball,gold,cx,13.6,cz,1.2,2.6,1.1);shape(ball,gold,cx,15.1,cz+.15,.72,.85,.8);
    shape(cone,0xf0bd42,cx,15.7,cz+.1,.3,.6,.5);beam(gold,[cx,15.05,cz+.4],[cx,14.9,cz+.95],.12);
    for(const s of sides){
      beam(gold,[cx+s*.3,12.3,cz+.1],[cx+s*.3,13,cz],.17);
      for(let i=0;i<6;i++)beam(i%2?0xf0bd42:gold,[cx+s*(.4+i*.08),14.2-i*.18,cz-.1],[cx+s*(1.3+i*.34),17-i*.52,cz-.35],.2);
    }
    // Letters on their low wall, read from the road.
    const v=cz+8.5;
    box(0x77736b,cx,1.4,v-.2,23,1.5,1.2);
    sign(k,wall(cx,v,0,22),'SITUBONDO',3.35,2.5,'#cf2430',.1);
    sign(k,wall(cx,v,0,22),'KOTA SANTRI',1.45,1.05,'#ffffff',.55);
    if(detail)for(let i=-4;i<=4;i++)if(i%3)shape(ball,0x4f8a3b,cx+i*2.4,1.1,v+1.5,1.9,1.2,1.3);
    // Sports field, sand court, terrace and stage.
    const [fx,fz]=area(793562,168672,108,62,0x9f9a5c);
    for(const s of sides){
      box(white,fx+s*50,2.2,fz+3.6,.18,2.6,.18);box(white,fx+s*50,2.2,fz-3.6,.18,2.6,.18);box(white,fx+s*50,3.5,fz,.18,.18,7.4);
    }
    area(793516,168625,38,34,0xd8b795);
    const [bx,bz]=area(793617,168676,13,30,0xe9e5da,1.1);
    for(let i=1;i<4;i++)box(0xdcd7ca,bx-i*1.6,1.1+i*.35,bz,13-i*3.2,.7,30);
    const [sx,sz]=area(793570,168711,30,9,white,1.6);
    box(white,sx,3.4,sz-3.6,13,4,.6);hipped(k,sx,sz-1,13,8,5.4,2,tile);
    for(const s of sides)box(white,sx+s*6,3.5,sz+2.2,.45,3.8,.45);
    // Rows of old trees around the fields.
    for(let i=0;i<13;i++)for(const s of sides)if(detail||i%2){
      tree(s*69,-52+i*8.8,10+i%3*1.6);
      if(Math.abs(i-6)<6&&(s<0||Math.abs(-60+i*10-sx)>18))tree(-60+i*10,s<0?-70:39+i%3*3,9+i%4);
    }
    for(let i=0;i<9;i++)if(Math.abs(-60+i*15-cx)>19)tree(-60+i*15,60+i%2*4,10+i%3);
    for(let i=0;i<8;i++)tree(-52+i*7,16+i%2*4,9+i%3);
  }

  return [
    {group,id:'alunSitubondo',name:'Alun-Alun Situbondo',alias:['Alun-alun Situbondo Kota Santri'],kind:'park',h:17.4,draw:square,view:{zoom:120,bearing:190,pitch:24,scaled:false}}
  ];
}
