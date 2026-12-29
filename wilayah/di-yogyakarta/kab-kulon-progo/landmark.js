import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    yia:[356786.8,189944.3,2.7856,466,303.8,20,[[233,-109.6,191.2,-109.3,191.2,-151.9,173.9,-151.8,173.9,-109.1,101,-108.6,101,-151.9,83.7,-151.8,83.6,-109.1,10.1,-108.6,10.1,-151.9,-7.2,-151.8,-7.2,-109.1,-80,-108.6,-80,-151.9,-97.3,-151.8,-97.3,-109.1,-170.4,-108.6,-170.4,-151.9,-187.7,-151.8,-187.7,-107.8,-233,-107.5,-233,-34.3,-111.3,-35.1,-111.3,151.9,82.1,150.9,82.7,-32.8,233,-33.8]]],
    yiaKanopi:[356870.5,189763.5,2.7906,214.8,94.4,20,[[106.7,47.2,107.4,-47.2,-106.7,-47.2,-107.4,47.2]]],
    yiaRunway:[356595,190582.5,-.3486,3250,46,1,[[-1625,23,1625,23,1625,-23,-1625,-23]]]
  };
}

export function rows({ group, pi, white, drum, octagon, onion, on, range, both, flat }){
  // Yogyakarta International Airport: cushioned roofs after the kawung batik,
  // a glazed canopy above the drive, five fixed bridges and the runway.
  function airport(k,p){
    const {box}=k,roof=0xefe6cf,cloud=0xf7f0de,pave=0xb9b4a8;
    facet(k,pave,[[-634,.5,-267],[-635,.5,-110],[600,.5,-110],[601,.5,-268]]);
    const taxi=[[[-100,-268],[-1,-315],[0,-473]],[[-190,-268],[-853,-321],[-852,-467],[-1592,-463],[-1640,-500],[-1645,-640]],[[600,-268],[720,-477]],[[-852,-476],[1496,-483],[1640,-489],[1655,-540],[1560,-650]],[[592,-478],[623,-540],[463,-636],[319,-662]],[[-688,-476],[-725,-540],[-559,-629],[-414,-657]]];
    for(const path of taxi)range(path.length-1,i=>{flat(k,path[i],path[i+1],24,.45,0x8c8a83);flat(k,path[i],path[i+1],.9,.62,0xe2b93b);});
    const r=on(k,p,'yiaRunway');
    flat(r,[-1628,0],[1628,0],46,.6,0x55595b);
    both(s=>{flat(r,[-1625,s*21.5],[1625,s*21.5],.9,.76,white);range(8,i=>flat(r,[s*1618,-18+i*5.1],[s*1588,-18+i*5.1],2.4,.78,white));for(const v of [-9,9])flat(r,[s*1330,v],[s*1270,v],7,.78,white);});
    range(k.detail?52:0,i=>flat(r,[-1540+i*60,0],[-1510+i*60,0],.9,.78,white));
    if(k.detail)range(54,i=>both(s=>r.box(0xffe2a0,(i/53-.5)*3250,.9,s*24,.7,.7,.7)));
    // Gate hall along the apron, then the main hall.
    const glazed=(x,z,w,d,h)=>{box(0xe6e0d0,x,h/2,z,w,h,d);for(const [u,v,l,yaw] of [[x,z+d/2,w,0],[x,z-d/2,w,pi],[x+w/2,z,d,pi/2],[x-w/2,z,d,-pi/2]]){
      const g=k.frame(u,v,yaw),n=Math.round(l/(k.detail?12:40));g(0x4f7480,0,h*.56,.2,l-2,h*.62,.3);range(n+1,i=>g(cloud,(i/n-.5)*(l-1),h*.52,.45,.9,h*.98,.8));g(0x9aa7a6,0,h*.42,.5,l,.5,.7);}};
    glazed(0,-71.5,458,70,13);box(roof,0,13.9,-71.5,466,1.8,75);
    glazed(-14.6,58,188,184,17);box(roof,-14.6,18,58,194,2,187);
    const pads=(x,z,w,d,n,m,y,rise,c)=>range(n,i=>range(m,j=>{const u=x+((i+.5)/n-.5)*w,v=z+((j+.5)/m-.5)*d;k.shape(onion.pad,c,u,y,v,w/n*1.08,rise*2,d/m*1.08);}));
    const f=k.detail?1:.3;
    pads(-14.6,58,190,182,10*f,10*f,18.7,2.6,cloud);
    if(k.detail){pads(0,-71.5,456,68,22,3,14.5,1.4,cloud);for(const [u,v] of [[-60,100],[25,100],[-15,60],[-60,20],[30,20],[-14,110]])box(0x7a8d92,u,21,v,7,1.6,7);}
    for(const u of [-179,-88.7,1.4,92.4,182.6]){
      box(0xd9dcda,u,7.9,-128,17,5.6,38);box(0x6f8b93,u,8.2,-128,17.3,2.6,37);
      for(const z of [-113,-143])box(0x8f9597,u,2.6,z,3,5.2,2);
      for(const s of [-1,1])k.beam(0xc9cdca,[u+s*3,7.4,-147],[u+s*3-(s<0?34:8),5.4,s<0?-150:-178],1.7);
    }
    // Kawung canopy on tree columns; the columns keep clear of the three drives.
    const c=on(k,p,'yiaKanopi'),steel=0xd8d2c2;
    c.box(steel,0,18.6,47,214,1.6,1.2);c.box(steel,0,18.6,-47,214,1.6,1.2);both(s=>c.box(steel,s*106.6,18.6,0,1.2,1.6,94));
    if(!k.detail)c.box(0x9fc0c6,0,18.8,0,212,.6,93);
    const n=k.detail?12:8,m=k.detail?5:3,cw=213/n,cd=93/m;
    range(n,i=>range(m,j=>{const u=((i+.5)/n-.5)*213,v=((j+.5)/m-.5)*93;
      if(k.detail)c.shape(octagon,0x9fc0c6,u,19,v,cw*.99,.5,cd*.99);c.shape(onion.pad,0xc3d6d6,u,19.2,v,cw*.86,5,cd*.86);
      if(k.detail){c.box(steel,u+cw/2,18.6,v,1.5,1.3,cd);c.box(steel,u,18.6,v+cd/2,cw,1.3,1.5);}}));
    range(k.detail?7:4,i=>{const q=k.detail?6:3,u=(i/q-.5)*188;for(const v of [-37,6.5,41]){c.shape(drum,steel,u,5,v,1.7,10,1.7);if(k.detail)for(const a of [[-7,-5],[7,-5],[-7,5],[7,5]])c.beam(steel,[u,9.5,v],[u+a[0],18,v+Math.max(-1e3,Math.min(47-v,a[1]))],.55);}});
    sign(c,wall(0,47.7,0,200),'YOGYAKARTA INTERNATIONAL AIRPORT',19.6,3,'#8a5a22',.2);
  }

  return [
    {group,id:'yia',name:'Bandara YIA · Kulon Progo',alias:['Bandara Internasional Yogyakarta','Yogyakarta International Airport'],kind:'transit',h:25,parts:['yiaKanopi','yiaRunway'],pad:6,draw:airport,view:{zoom:330,bearing:150,pitch:26}}
  ];
}
