import { facet, raised } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    alunNganjuk:[560652,157096,-.0998,116,123,19,[[-52,-54,-52,62,53,69,63,-54]]]
  };
}

export function rows({ group, pi, white, gold, disc, sphere, palm, crowd }){
  function nganjuk(k){
    const {box,shape}=k,stone=0xd9cdb4;
    const at=(r,a,y,z=-16)=>[2+r*Math.sin(a),y,z+r*Math.cos(a)],n=k.detail?24:12;
    const lawn=[[-51,.2,-53],[61.6,.2,-53],[51.8,.2,67.6],[-51,.2,61]],low=([x,,z])=>[x,-.4,z];
    facet(k,0x6f9444,lawn);
    lawn.forEach((a,i)=>{const b=lawn[(i+1)%4];facet(k,0xb9ad99,[low(a),low(b),b,a],[a[0]+b[0],0,a[2]+b[2]]);});
    // Arched plaza that opens towards the south.
    for(let i=0;i<n;i++){
      const a=pi/2+i*pi/n,b=a+pi/n,m=(a+b)/2;
      facet(k,0xcdb69a,[at(0,0,.5),at(14,a,.5),at(14,b,.5)]);
      for(let j=0;j<3;j++){
        const r=14+j*1.7,y=.9+j*.45;
        facet(k,j%2?0xa9927a:stone,[at(r,a,y),at(r,b,y),at(r+1.7,b,y),at(r+1.7,a,y)]);
        facet(k,0x8e7b67,[at(r,a,y-.5),at(r,b,y-.5),at(r,b,y),at(r,a,y)],[-Math.sin(m),0,-Math.cos(m)]);
      }
      facet(k,stone,[at(19.1,a,.2),at(19.1,b,.2),at(19.1,b,1.8),at(19.1,a,1.8)],[Math.sin(m),0,Math.cos(m)]);
    }
    box(0xcdb69a,2,.38,-6,28,.24,20);
    for(let i=1;i<6;i++)box(0xa98872,2,.54,-16+i*3.4,27.6,.05,.4);
    for(const s of [-1,1])box(0x9a7660,2+s*17,.4,-6,5,.5,19);
    // Captain Kasihin on his pedestal.
    box(stone,2,1.1,-27,5,1.2,5);
    box(0x59534c,2,3,-27,2.4,3,2.4);
    const bronze=0x5b4a33;
    for(const s of [-1,1]){
      k.beam(bronze,[2+s*.35,4.5,-27],[2+s*.25,6,-27],.24);
      k.beam(bronze,[2+s*.6,7.2,-27],[2+s*.95,6.1,-26.7],.16);
    }
    box(bronze,2,6.7,-27,1.15,1.5,.6);
    shape(sphere,bronze,2,7.85,-27,.62,.75,.62);
    shape(disc,bronze,2,8.15,-27,.85,.16,.85);
    // Monument to the defenders of the homeland inside its round fountain.
    shape(disc,0xd8cdb9,1.3,.4,33,30,.4,30);
    shape(disc,0x20262c,1.3,.95,33,19,1.1,19);
    shape(disc,0x3f8fa6,1.3,1.5,33,17.6,.12,17.6);
    for(let i=0;i<4;i++)shape(disc,i%2?0x8c8171:0xb9ac97,1.3,1.75+i*.4,33,13-i*1.7,.44,13-i*1.7);
    const f=k.frame(1.3,33,0),p=(x,y,z)=>[1.3+x,y,33+z];
    for(const s of [-1,1])facet(k,0xe9dfc8,[p(-3.6,3.2,s*.8),p(3.6,3.2,s*.8),p(4,10.6,s*.6),p(-3.3,10.9,s*.6)],[0,0,s]);
    for(const s of [-1,1])facet(k,0xd2c6ad,[p(s*3.6,3.2,-.8),p(s*3.6,3.2,.8),p(s<0?-3.3:4,s<0?10.9:10.6,.6),p(s<0?-3.3:4,s<0?10.9:10.6,-.6)],[s,0,0]);
    facet(k,0xf1e8d4,[p(-3.3,10.9,-.6),p(-3.3,10.9,.6),p(4,10.6,.6),p(4,10.6,-.6)]);
    if(k.detail)for(let i=1;i<9;i++)f(0xcfc3aa,.1,3.2+i*.82,.77-i*.02,7.1,.05,.06);
    for(let i=0;i<5;i++){
      const u=-1.7+i*.85,y=i%2?5.6:5.2;
      f(gold,u,y+.7,.95,.7,1.5,.35);f(gold,u-.18,y-.55,.95,.25,1.1,.3);f(gold,u+.2,y-.5,.95,.25,1,.3);
      shape(sphere,gold,1.3+u,y+1.75,34,.55,.6,.5);shape(disc,gold,1.3+u,y+1.95,34,.75,.14,.6);
    }
    k.beam(gold,p(-1.6,5.9,1.3),p(2.5,6.3,1.3),.1);
    for(let i=0;i<(k.detail?20:10);i++){
      const a=i*pi/(k.detail?10:5),u=1.3+8.9*Math.sin(a),v=33+8.9*Math.cos(a),q=.72;
      k.beam(0xe2b23c,[u,2,v],[1.3+8.9*Math.sin(a+q/2),2,33+8.9*Math.cos(a+q/2)],.09);
      k.beam(0xcfeef4,[1.3+8*Math.sin(a),1.5,33+8*Math.cos(a)],[1.3+6.9*Math.sin(a),4,33+6.9*Math.cos(a)],.1);
    }
    // Sports court, paths between the beds and the canopy of old trees.
    box(0x4b7f9b,37,.35,38,13,.2,27);
    for(const v of [25,38,51])box(white,37,.5,v,12.6,.05,.3);
    box(0xcfc0a6,1.3,.32,56,6,.16,17);
    for(const s of [-1,1])box(0xcfc0a6,s*32+1,.34,8,36,.16,4);
    for(let i=0;i<(k.detail?60:34);i++){
      const u=-46+(i*37%101),v=-47+(i*61%107),e=(v+54)/123;
      if(Math.hypot(u-2,v+16)<27||Math.hypot(u-1.3,v-33)<22||Math.abs(u-37)<13&&Math.abs(v-38)<20||Math.abs(v-8)<7||u>56-e*9||Math.abs(u-1.3)<9&&v>40)continue;
      crowd(k,u,v,5+i%3,11+i%5,[0x2f6236,0x3c7241,0x4f8240][i%3]);
    }
    for(const [u,v] of [[-9,22],[-12,30],[-11,40],[12,22],[15,31],[14,42],[-6,52],[8,52]])palm(k,u,v,13);
  }

  return [
    {group,id:'alunNganjuk',name:'Alun-Alun Nganjuk',alias:['Monumen PETA Nganjuk','Patung Kapten Kasihin'],kind:'park',h:16,pad:3,draw:k=>nganjuk(raised(k,.5)),view:{zoom:112,bearing:12,pitch:38}}
  ];
}
