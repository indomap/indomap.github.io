import { facet } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    alunPamekasan:[735695,108261.14,-.0949,181,177,21,[[-80.8,-84.8,-71.8,-88.5,70.5,-88.5,82.9,-83.5,86.9,-77.1,90.5,-44.1,89.3,61,86.9,72,81.4,82.1,62.8,88.5,-81.8,84.1,-90.4,80.3]]],
    pamelingan:[735517.48,112005.08,1.1977,232.5,135.2,35,[[49,59,77,55,98,41,112,20,116,-4,111,-28,98,-49,77,-63,51,-68,-52,-68,-78,-62,-99,-49,-113,-27,-116,-3,-111,20,-98,41,-77,55,-51,59]]]
  };
}

export function rows({ group, pi, white, stone, steel, red, glass, sides, square }){
  function stadium(k){
    const {box,beam}=k;
    const point=(i,r,h)=>[Math.sign(Math.cos(i))*49+r*Math.cos(i),h,r*Math.sin(i)-3];
    const n=k.detail?80:32;
    for(let i=0;i<n;i++){
      const a=(i+.5)*2*pi/n,b=(i+1.5)*2*pi/n;
      for(const [r,h,q,y,color] of [[.1,1,47,1,0xb05b42],[47,1,51,4,stone],[51,4,56,7,red],
        [56,7,61,10,white],[61,10,66,13,red],[66,13,67,13,stone],[67,13,67,0,0xc3bcae]])
        facet(k,color,[point(a,r,h),point(b,r,h),point(b,q,y),point(a,q,y)],
          q===r?[Math.cos(a),0,Math.sin(a)]:[0,1,0]);
    }
    box(0xb05b42,0,.8,-3,99,.38,92);
    for(let i=-5;i<=5;i++)box(i%2?0x4c9949:0x65a151,i*9.57,1.1,-3,9.58,.15,68);
    for(const s of sides){
      box(white,0,1.2,-3+s*34,105,.1,.3);
      box(white,s*52.5,1.2,-3,.3,.1,68);
      box(white,s*36,1.2,-3,.3,.1,40);
      for(const t of sides){
        box(white,44*s,1.2,-3+t*20,16,.1,.3);
        beam(steel,[s*82,0,t*56],[s*82,32,t*56],.8);
        box(steel,s*82,32,t*56,10,5,1);
        k.light(white,s*82,32,t*55.4,9,4,.4);
      }
    }
    box(white,0,1.2,-3,.3,.1,68);
    box(glass,0,8,-65,86,16,10);
    for(let i=-6;i<=6;i++)box(stone,i*7,8,-70,1,16,1);
    box(0xe0e3df,0,18,-58,92,1.4,28);
    k.text('GELORA RATU PAMELINGAN',0,13,-70.6,54,pi);
  }

  return [
    {group,id:'alunPamekasan',name:'Alun-Alun Pamekasan',alias:['Arek Lancor','Monumen Arek Lancor Pamekasan'],kind:'park',h:21,draw:square,view:{zoom:108,bearing:24,pitch:36}},
    {group,id:'pamelingan',name:'Stadion Gelora Ratu Pamelingan',alias:['Stadion Gelora Madura Ratu Pamelingan'],kind:'landmark',h:35,draw:stadium,view:{zoom:228,bearing:33,pitch:40}}
  ];
}
