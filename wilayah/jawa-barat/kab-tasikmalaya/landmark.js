import { pitched } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    cirahong:[164030.84,128085.49,1.4337,202,9,10,[[-101,-4.5,-52,-4.5,52,-4.5,101,-4.5,101,4.5,52,4.5,-52,4.5,-101,4.5]]],
    naga:[128051.6,130375.4,0,130,150,9,[[-77,68,-73,17,-40,1,-22,-50,31,-65,43,-8,39,45,34,69,-57,76]]]
  };
}

export function rows({ group, white, stone, black, wood, crown, homes }){
  // Keep the train on the top chord. The lower deck carries the narrow road.
  function bridge(k){
    const {box,beam}=k,iron=0x344848;
    box(wood,0,1.05,0,202,.36,4.2);
    box(iron,0,8.1,0,202,.58,9.4);
    for(const z of [-4.25,4.25]){
      box(iron,0,1.1,z,202,.45,.42);
      for(let j=0;j<=24;j++){
        const x=(j-12)*101/12;
        box(iron,x,4.5,z,.35,7.2,.4);
        if(j<24){
          beam(iron,[x,1.1,z],[x+101/12,8.1,z],.16);
          if(k.detail)beam(iron,[x,8.1,z],[x+101/12,1.1,z],.14);
        }
        if(j%8===0)box(stone,x,3.94,z,1.8,7.88,1.65);
        box(white,x,8.88,z,.1,1.21,.1);
      }
      box(white,0,9.45,z,202,.12,.12);
    }
    // Stone abutments cut into both rims, and the piers down into the gorge.
    for(const s of [-1,1]){
      const x=s*100,y=Math.min(k.ground(x,-5),k.ground(x,5),k.ground(x-s*9,0));
      box(stone,x+s*4,(y+6.9)/2-1,0,12,8.9-y,11.4);
      for(const v of [-1,1])box(0x68824d,x+s*6,(y+7.6)/2-1,v*7.4,16,9.6-y,3.6);
    }
    for(const x of [-67.3,-33.7,0,33.7,67.3]){
      const y=k.ground(x,0),h=.9-y;
      if(h>2)for(const q of [-1,1])for(const z of [-3.6,3.6]){
        beam(iron,[x+q*3,y-1,z*1.35],[x+q*1.2,.9,z],.3);
        if(k.detail)for(let j=0;j<Math.floor(h/7);j++)beam(iron,[x+q*3-q*1.8*j*7/h,y+j*7,z*1.3],[x-q*3+q*1.8*(j+1)*7/h,y+j*7+7,z*1.2],.1);
      }
      if(h>2)box(stone,x,y,0,10,3,13);
    }
    for(let j=-10;j<10;j++){
      const at=(i,z)=>[i*10.1,8.47,z+1.4*(i/10)**6];
      for(const z of [-2.8,-1.3,1.3,2.8])beam(black,at(j,z),at(j+1,z),.09);
      if(k.detail)for(let t=0;t<10;t++)box(wood,(j+t/10)*10.1,8.41,0,.26,.12,8);
    }
  }

  function village(k){
    const {box}=k;
    for(const [i,[x,z,w,d,yaw]] of homes.entries()){
      const f=k.frame(x,z,yaw),height=d>=8?4.7:3.22;
      f(wood,0,.4,0,w-.4,.68,d-.4);
      f(white,0,(height+.75)/2,0,w,height-.75,d);
      pitched(k,x,z,w+1,d+1,height,d*.36,i%4?0x393731:0x544942,yaw);
      f(black,0,height+d*.36+.27,0,w+1.36,.26,.32);
      if(k.detail){
        for(const s of [-1,1]){
          f(wood,s*w*.46,1.94,d*.5,.16,2.7,.16);
          f(black,s*w*.28,2.1,d*.5,.9,.83,.12);
        }
        f(wood,0,1.78,d*.5,1.1,2.1,.16);
        f(stone,0,.45,d*.5+.3,1.45,.8,.68);
      }
    }
    for(let j=0;j<29;j++){
      const x=49+8*Math.sin(j),z=j*5-66,h=6+(j%6);
      box(wood,x,h/2,z,.44,h,.44);
      k.shape(crown,j%2?0x2a6043:0x537537,x,h,z,7,8,7);
    }
  }

  return [[
    {group,id:'cirahong',base:213.6,name:'Jembatan Cirahong',kind:'transit',h:10,pad:146,draw:bridge,view:{zoom:182,bearing:115,pitch:16,scaled:false}}
  ], [
    {group,id:'naga',name:'Kampung Naga',kind:'culture',h:16,pad:16,draw:village,view:{zoom:159,bearing:36,pitch:34}}
  ]];
}
