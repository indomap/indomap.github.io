import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    adiSoemarmo:[433187,147243,-2.9273,311.4,153.6,24,[[133.3,-43.6,140.2,-42.2,150.4,-32.8,107.4,14.2,111.2,25.2,95.7,25.9,95.1,38.1,83.8,42.8,76,31.9,76.1,21.7,63,20.9,18.4,23.5,18.3,33.7,-4.9,31.7,-6.1,23.2,-69.6,23.7,-71.5,-5.3,-99.9,-6.4,-117.7,0,-134.9,-.7,-157.1,-11.7,-157.3,-34.2,-133.4,-45.4,-119.1,-45.4,-69.1,-30.4,-60.2,-38.7,-59.6,-69.3,-147.7,-69,-145.7,-106.4,154.1,-110.8]]],
    apronSoc:[433381,147364.6,-2.9273,663.1,141.4,1,[[331.6,70.7,330.6,-70.7,-331.6,-70.5,-331,70.4]]],
    landasanSoc:[434059,147558,0.2193,2596.2,45.9,1,[[1298.1,22.9,-1297.9,22.2,-1298.1,-22.9,1297.9,-22.2]]]
  };
}

export function rows({ group, pi, white, gold, disc, on, range, both, flat, lane }){
  // Adi Soemarmo: a cross of red tiled roofs behind a gabled porch, a pier with
  // two pyramids along the apron, white covered walks to the car park. +u is west.
  function soemarmo(k,p){
    const {box}=k,roof=0xb24a2c,brown=0x93402f,pink=0xc0614a,pale=0xf0e8d6,grey=0x7a858c,walk=0xf2f3f0;
    const wing=(x,z,w,d,y,rise,c,o={})=>{box(pale,x,y/2,z,w-2,y,d-2);box(grey,x,.5,z,w-1.8,1,d-1.8);for(const [f,l] of [[wall(x,z+d/2-1,0),w],[wall(x,z-d/2+1,pi),w],[wall(x+w/2-1,z,pi/2),d],[wall(x-w/2+1,z,-pi/2),d]]){const n=Math.max(1,Math.round((l-4)/(k.detail?5:20)));row(k,{...f,len:l-3},n,1.3,(l-4)/n-1,y-3,{color:0x44626e});}hipped(k,x,z,w-2,d-2,y,rise,c,{over:1.4,...o});};
    // Flat roofs between the wings.
    for(const [x,z,w,d,h] of [[0,-24,150,36,5.6],[96,-26,58,30,5.6],[86,6,34,44,5.4],[-82,-17,34,8,4.4]]){box(pale,x,h/2,z,w,h,d);box(0xb9b5a8,x,h+.2,z,w+.6,.5,d+.6);}
    wing(41,-1,38,32,8,5.4,brown);wing(-36,-3,46,28,8,5.4,brown);
    // Main hall: a wide skirt around the steep joglo crown.
    wing(0,-1,44,36,8.6,4.6,roof,{cut:.5});box(pale,0,13.6,-1,23,1.6,15);hipped(k,0,-1,23,15,14.2,8.6,roof,{over:1.4});box(gold,0,23,-1,.3,1.2,.3);
    wing(92.6,-49.4,82,24,8.4,6,pink);if(k.detail)for(const u of [66,80,96,108])box(0x4a4b4a,u,11.6,-44,6,.5,3.4);
    wing(-1.4,-54,54,14,8,4,brown);for(const u of [40.5,-43]){wing(u,-54,29,28,9,4.4,roof,{cut:.42});hipped(k,u,-54,17.6,16.6,13.8,5.4,roof,{over:.6});}
    wing(87,-2,38,18,6.6,5,pink);wing(90,23,12,30,6.4,4.4,pink);wing(-83,-17,30,7,4.6,2,brown);
    // The small older cross in the east.
    wing(-126,-23,50,24,6,5.6,brown);wing(-126,-22,20,42,6,6.4,brown);
    // Porch: grey columns, a tiled skirt and a gable with a carved field.
    const z=27;
    for(const u of [-8,-3.4,3.4,8])for(const v of k.detail?[z-6,z+5]:[z+5]){box(grey,u,2.2,v,1.3,4.4,1.3);box(pale,u,5.6,v,1.1,2.6,1.1);both(s=>k.beam(pale,[u,5.4,v],[u+s*1.8,7.4,v],.16));}
    box(pale,0,6.4,z+5,17.4,2,.7);hipped(k,0,z,18,13,7.4,2.2,roof,{over:2,cut:.36,eave:brown});
    box(grey,0,9.9,z,16,1.4,11);facet(k,0xe8d3a0,[[-7.6,10.4,z+5.8],[7.6,10.4,z+5.8],[0,14.4,z+5.8]],[0,0,1]);
    pitched(k,0,z,15,19,10,5.2,roof,pi/2);both(s=>k.beam(0x7a3323,[s*9.6,10,z+7.6],[0,15.5,z+7.6],.3));
    if(k.detail){range(3,i=>k.shape(disc,0xd2b679,(i-1)*2.9,11.5+(i%2)*.8,z+5.9,1.8,1.8,.16));
      sign(k,wall(0,z+5.4,0),'BANDAR UDARA',6.95,.62,'#3a3a3a',.1);sign(k,wall(0,z+5.4,0),'ADI SOEMARMO',6.05,.95,'#3a3a3a',.1);}
    // Drop-off canopy and covered walks.
    for(const [x,w] of [[36,50],[-38.5,57]]){pitched(k,x,22,w,8,4.6,1,0xb8424a);range(Math.round(w/8),i=>box(grey,x-w/2+4+i*8,2.3,25,.35,4.6,.35));}
    for(const [a,b] of [[[69,50.8],[-67,52]],[[41.7,53],[42.4,27]],[[-41.4,54],[-40.8,27]],[[2,134],[2.7,96]],[[2.7,96],[.5,73]],[[.5,73],[0,34]],[[18,134],[-3,135.4]]]){
      const l=lane(k,a,b,5,4,.35,walk);lane(k,a,b,3,4.35,.4,walk);const n=Math.round(l/(k.detail?9:30));range(n+1,i=>{const t=i/n;box(0x9aa3a6,a[0]+(b[0]-a[0])*t,1.9,a[1]+(b[1]-a[1])*t,.3,3.8,.3);});}
    // Boarding bridges.
    for(const path of [[[44.7,-68],[44.3,-90],[19,-99]],[[-41.6,-68],[-41.8,-89],[-54,-95]],[[-60,-65],[-128,-65],[-128.6,-86],[-144,-86]],[[-128.6,-86],[-112,-96]],[[131.8,-62],[134,-95],[106,-98]],[[134,-98],[117,-115]]])range(path.length-1,i=>{const [a,b]=[path[i],path[i+1]];lane(k,a,b,3.4,6,3,0xd6d8d2);lane(k,a,b,3.6,6.3,1.1,0x5d7a86);box(0x8f9597,b[0],2.3,b[1],1.6,4.6,1.6);});
    // Apron, two taxiways and the runway 08/26.
    facet(k,0xbdb5a4,[[167.8,.4,-89.4],[167.9,.4,-230.6],[-495.3,.4,-230.6],[-494.7,.4,-89.7]]);
    for(const q of [[[70,-228],[73,-454],[87,-492]],[[-175,-228],[-179,-447],[-190,-492]]])range(2,i=>{flat(k,q[i],q[i+1],22,.45,0x77797a);flat(k,q[i],q[i+1],.8,.62,0xe2b93b);});
    flat(k,[160,-222],[-488,-222],.8,.6,0xe2b93b);
    const r=on(k,p,'landasanSoc');flat(r,[-1298,0],[1298,0],45,.6,0x55595b);
    both(s=>{flat(r,[-1296,s*21],[1296,s*21],.9,.78,white);range(8,i=>flat(r,[s*1290,-18+i*5.1],[s*1260,-18+i*5.1],2.4,.8,white));});range(k.detail?42:0,i=>flat(r,[-1230+i*60,0],[-1200+i*60,0],.9,.8,white));
  }

  return [
    {group,id:'adiSoemarmo',name:'Bandara Adi Soemarmo · Boyolali',alias:['Bandar Udara Adi Soemarmo','Bandar Udara Adi Sumarmo','Adi Soemarmo International Airport'],kind:'transit',h:25,parts:['apronSoc','landasanSoc'],pad:3,draw:soemarmo,view:{zoom:230,bearing:190,pitch:27}}
  ];
}
