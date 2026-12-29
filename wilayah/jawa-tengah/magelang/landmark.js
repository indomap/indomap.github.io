import { facet, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    menaraAir:[374357.75,143204.45,.6686,29.9,29.5,24,[[-12.2,8.5,-8.1,12.5,-2.5,14.7,2.8,14.7,7.5,13,11.2,10.1,13.7,6.2,14.9,1.3,14.6,-3.3,12.9,-7.5,10.9,-10.1,7.1,-13.1,2.6,-14.7,-2.6,-14.7,-6.4,-13.6,-10.9,-10.3,-14,-5.4,-14.9,-1.2,-14.2,4.7]]]
  };
}

export function rows({ group, pi, red, turned, around, tube }){
  // A ring of n flat walls between two radii.
  function skirt(k,x,z,y0,y1,r0,r1,n,color){
    const q=(i,r,y)=>[x+r*Math.sin(i*2*pi/n),y,z+r*Math.cos(i*2*pi/n)];
    for(let i=0;i<n;i++)facet(k,color,[q(i-.5,r0,y0),q(i+.5,r0,y0),q(i+.5,r1,y1),q(i-.5,r1,y1)],[Math.sin(i*2*pi/n),.2,Math.cos(i*2*pi/n)]);
  }

  // Magelang water tower, 1920: a panelled tank of 21.2 m on two rings of columns,
  // white outside and blue within, over a base of rubble.
  function watertower(k){
    k={...k,small:true};
    const d=k.detail,blue=0x3b56b4,ice=0xdfe6f2,slats=0xb9c8dd,rubble=0x6f7072,n=16,y0=4.3;
    tube(k,rubble,0,0,-.6,1.7,14,13.8,32);tube(k,0xc9ccd2,0,0,1.7,1.9,14,14,32);
    tube(k,blue,0,0,1.7,4,11.4,11.4,16);skirt(k,0,0,3.9,4.3,12.9,12.9,16,0x8a909a);skirt(k,0,0,4.3,4.7,12.9,11,16,0x7b818c);tube(k,0x8a909a,0,0,3.85,3.95,12.8,12.8,16);
    tube(k,blue,0,0,4.4,15.4,2.3,2.3,16);
    around(k,n,(q,i)=>{
      const b=q.box,f=turned(q,0,0,pi/n);
      if(i%2===0||d)row(q,wall(0,11.42,0,3),1,2,1.5,1.4,{color:0x4f8fd0,trim:0xffffff});
      b(rubble,2.24,2.8,11.2,.8,2.3,.7);
      // Outer column with its bracket, inner column, and the ties between them.
      f.box(ice,0,(y0+14.6)/2,11.5,.75,14.6-y0,.85);f.box(ice,0,14.2,11.9,.9,1.3,1.7);f.box(ice,0,15.3,12.4,.7,1.5,1.5);
      f.box(blue,0,(y0+15)/2,7.4,.65,15-y0,.65);
      f.box(ice,0,9.7,9.5,.4,.5,4.2);f.box(blue,0,14.9,7,.45,.6,9.4);
      b(ice,0,9.7,11.3,4.5,.6,.5);b(blue,0,9.7,7.2,2.9,.45,.4);
      // Tank wall: slats in a blue frame between ribs that curl outwards.
      b(ice,0,16.4,12.5,5,.5,.35);b(blue,0,18.4,12.45,4.4,3.5,.2);
      for(let j=0;j<(d?4:1);j++){b(slats,d?(j-1.5)*1.05:0,18.4,12.56,d?.8:4,3,.14);if(d)b(0x8b7f86,(j-1.5)*1.05,19.5,12.66,.34,.3,.06);}
      b(ice,0,20.35,12.5,5,.45,.4);
      f.box(ice,0,17.8,12.9,.5,5.2,.6);f.box(ice,0,20.5,13.2,.5,.5,1.1);
    });
    skirt(k,0,0,15,16.3,11.4,12.6,n,0xcdd3de);tube(k,0x5a6273,0,0,14.9,15.05,11.4,11.4,n);
    skirt(k,0,0,16.2,20.6,12.4,12.4,n,ice);
    skirt(k,0,0,20.55,20.9,13.9,13.9,n,0x848b97);skirt(k,0,0,20.9,21.7,13.9,1.2,n,0x9aa0a8);tube(k,0x6c7380,0,0,20.5,20.6,13.8,13.8,n);
    tube(k,0x7d8490,0,0,21.5,22.2,1.3,1.3,12);
    for(let i=0;i<4;i++)k.box(i%2?0xffffff:red,0,22.5+i*.7,0,.28,.7,.28);
  }

  return [
    {group,id:'menaraAir',name:'Menara Air Magelang',alias:['Water Toren Magelang','Alun-Alun Magelang'],kind:'landmark',h:25.6,pad:3,draw:watertower,view:{zoom:42,bearing:38,pitch:12}}
  ];
}
