import { facet, pitched, round } from '../../../src/models/kawasan/bogor.js';

export function plans({ circle }){
  return {
    tuguMalang:[641779,198525,0,121,121,25,[circle(60)]],
    kayutangan:[641434.45,198922.11,-1.8284,15.1,40.4,34,[[-7.5,20.2,-7.5,-13,-4.6,-13,-4.6,-18,-3,-20.2,2,-20.2,4,-18,4,-13,7.5,-13,7.5,20.2]]]
  };
}

export function rows({ group, pi, sides, ivory, trim, stone, shadow, wood, brass, steel, glass, red, grass, drum, spire, taper, ball }){
  function tugu({shape,box,lake,beam,tree,detail}){
    const disk=(color,y,d,h)=>shape(drum,color,0,y,0,d,h,d);
    disk(grass,.35,119,.55);
    disk(ivory,.65,82,.25);
    disk(grass,.8,76,.13);
    lake(0,0,57.5,57.5);
    for(let i=0;i<8;i++){
      const a=i*pi/4+.18,x=Math.sin(a),z=Math.cos(a);
      box(0xcfbaa1,x*44,.74,z*44,3.6,.3,30,a);
      if(detail)for(const sign of sides){
        const b=a+sign*.21;
        tree(51*Math.sin(b),51*Math.cos(b),9+i%3);
        for(let j=0;j<5;j++){
          const c=b+sign*j*.037,r=19+Math.sin(i+j)*5;
          shape(drum,0x679554,r*Math.sin(c),1.23,r*Math.cos(c),2,.09,1.35,c);
          shape(ball,0xea91ad,r*Math.sin(c),1.43,r*Math.cos(c),.6,.32,.6);
        }
      }
    }
    for(let i=0;i<7;i++)disk(i%2?shadow:stone,1.38+i*.48,17-i*1.8,.53);
    disk(0x343d39,5.75,5.3,2.4);
    disk(red,7,5.8,.7);
    disk(brass,7.56,5.1,.45);
    shape(taper,shadow,0,14.7,0,3.65,14,3.65);
    shape(spire,brass,0,23.25,0,1.65,3.5,1.65);
    if(detail)for(const s of sides)for(const t of sides)
      beam(0xb7ac8d,[s*1.14,7.7,t*1.14],[s*.54,21.6,t*.54],.13);
  }

  function church(k){
    const {box,shape,beam,detail}=k;
    box(ivory,0,5.6,2.5,14.4,11,34);
    pitched(k,0,2.5,35,15.4,11,6.3,steel,pi/2);
    shape(drum,ivory,0,4.8,-15.3,9.5,9.6,9.5);
    shape(spire,steel,0,11.6,-15.3,10,4,10);
    for(const s of sides){
      const x=s*5.45;
      box(trim,x,9,18,4.1,18,4.6);
      for(const y of [1,10,13.6,17.8])box(0xcebea0,x,y,18,4.45,.52,4.95);
      shape(spire,0x46525a,x,24.7,18,5.15,13.6,5.15);
      box(brass,x,32.4,18,.18,3,.18);
      box(brass,x,33,18,1.6,.18,.18);
      for(const y of [3,10.4,14.2])shape(round,glass,x,y,20.33,1.65,y===3?5:2.95,.14);
      for(let i=0;i<7;i++){
        const z=-13+i*4.2;
        box(trim,7.28*s,5.6,z,.7,11.2,.6);
        if(detail)shape(round,glass,7.21*s,3,z+1.95,1.95,6,.15,s*pi/2);
      }
    }
    facet(k,ivory,[[-4,11,19.7],[4,11,19.7],[0,17.3,19.7]],[0,0,1]);
    for(const s of sides)beam(trim,[0,17.6,19.8],[s*4,11,19.8],.33);
    shape(round,stone,0,.1,19.6,5.3,6.9,.4);
    shape(round,wood,0,.1,20.05,4,5.9,.2);
    shape(ball,glass,0,9.7,19.55,4.2,4.2,.6);
    if(detail)for(let i=0;i<6;i++)beam(brass,[0,9.7,19.9],[1.9*Math.cos(i*pi/3),9.7+1.9*Math.sin(i*pi/3),19.9],.08);
  }

  return [
    {group,id:'tuguMalang',name:'Alun-Alun Tugu Malang',alias:['Alun-Alun Bundar Malang'],kind:'park',h:25,draw:tugu,view:{zoom:112,bearing:28,pitch:35,scaled:false}},
    {group,id:'kayutangan',name:'Gereja Kayutangan',alias:['Gereja Katolik Hati Kudus Yesus Kayutangan'],kind:'culture',h:34,draw:church,view:{zoom:86,bearing:232,pitch:21,scaled:false}}
  ];
}
