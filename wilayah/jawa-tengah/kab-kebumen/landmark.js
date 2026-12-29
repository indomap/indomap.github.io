import * as THREE from 'three';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, round, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    wijck:[296874.7,156761.1,-1.287,83.5,83.6,10,[[19.2,41.8,41.8,13.8,39,-19,12.3,-41.8,-19.3,-39.4,-41.8,-15.9,-41.7,20.6,-18.5,41.8]]]
  };
}

export function rows({ pi, white, steel, drum, cone, flat }){
  // Fort Van der Wijck: eight red-brick ranges of two storeys round a sandy court.
  function fort(k){
    const [O,I]=[[[19.2,41.7],[41.7,13.7],[39,-19],[12.3,-41.7],[-19.3,-39.4],[-41.7,-15.9],[-41.6,20.5],[-18.5,41.7]],[[6.4,25.9],[25.9,3.2],[25.1,-6.6],[1.2,-23.5],[-9.4,-22.8],[-26.5,-1],[-26.8,6.4],[-4.6,26.8]]].map(l=>l.map(q=>new THREE.Vector2(...q)));
    const brick=0xbd4638,deep=0x9c2f27,roof=0x9a6660,H=9.2,mix=(a,b,t)=>[a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t],n=k.detail?9:4;
    flat(k,I,.05,.3,0xc2b48f);k.shape(drum,0xaca083,0,.33,1,15,.12,15);k.shape(drum,0xd2c69f,0,.45,1,7,.12,7);
    for(let i=0;i<8;i++){
      const j=(i+1)%8,V=(q,y)=>[q[0],y,q[1]],o0=O[i],o1=O[j],i0=I[i],i1=I[j];
      const side=(a,b,inside)=>{
        const len=a.distanceTo(b),mid=[(a.x+b.x)/2,(a.y+b.y)/2];let yaw=Math.atan2(b.y-a.y,-(b.x-a.x))+pi/2;
        yaw=Math.atan2(-(b.y-a.y),b.x-a.x);if((Math.sin(yaw)*mid[0]+Math.cos(yaw)*mid[1]>0)===inside)yaw+=pi;
        const f=wall(...mid,yaw,len),g=k.frame(...mid,yaw);
        facet(k,brick,[[a.x,0,a.y],[b.x,0,b.y],[b.x,H,b.y],[a.x,H,a.y]],[Math.sin(yaw),0,Math.cos(yaw)]);
        g(deep,0,H+.2,-.3,len+.5,.9,1.3);g(0xd8705c,0,H-.55,.08,len,.22,.3);g(deep,0,4.7,.06,len,.28,.24);g(0x8f8a80,0,.35,.05,len,.7,.25);
        const m=Math.max(1,Math.round(len/6.2)),gate=len>24&&i%2===1,step=len/m;
        for(let t=0;t<m;t++){
          const u=(t-(m-1)/2)*step;
          row(k,f,1,5.7,1.5,2.1,{u,color:0x46302b,trim:0xe4d5c4,geo:round});
          if(!(gate&&Math.abs(u)<3.5))row(k,f,1,1.4,inside?1.9:1.2,inside?2.6:1.6,{u,color:0x46302b,trim:inside?deep:0xe4d5c4,geo:round});
          if(k.detail&&!inside)g(0xd9d2c4,u,7.95,.35,2.1,.12,.8);
        }
        if(gate){row(k,f,1,.1,3.6,4,{color:0x2a2220,trim:0x4b4744,geo:round,depth:.3});}
        if(k.detail)for(const s of [-1,1])g(deep,s*(len/2-.4),4.6,.1,.8,9,.35);
        return f;
      };
      const f=side(o0,o1,false);side(i0,i1,true);
      // A walk along the parapet, then brick vaults that run across the range.
      const e0=mix(o0,i0,.26),e1=mix(o1,i1,.26);
      facet(k,0xa67c72,[V([o0.x,o0.y],H+.3),V([o1.x,o1.y],H+.3),V(e1,H+.3),V(e0,H+.3)]);
      const E0=new THREE.Vector2(...e0),E1=new THREE.Vector2(...e1);
      for(let t=0;t<n;t++){
        const a=t/n,b=(t+1)/n,c=(a+b)/2;
        for(const [u,h,v,w,shadeOf] of [[a,H,c,H+1.1,roof],[c,H+1.1,b,H,0x865650]])facet(k,shadeOf,[V(mix(E0,E1,u),h+.35),V(mix(E0,E1,v),w+.35),V(mix(i0,i1,v),w+.35),V(mix(i0,i1,u),h+.35)]);
        facet(k,deep,[V(mix(E0,E1,a),H+.3),V(mix(E0,E1,b),H+.3),V(mix(E0,E1,c),H+1.45)],[Math.sin(f.yaw),0,Math.cos(f.yaw)]);
      }
      // Rails of the little roof train.
      for(const t of [.1,.16]){const a=mix(o0,i0,t),b=mix(o1,i1,t);k.beam(0x4c4f52,V(a,H+.5),V(b,H+.5),.09);}
      if(i===7){
        const g=k.frame(f.x,f.z,f.yaw);
        g(0x35657f,0,H+1.9,-.2,15,1.2,.25);for(const s of [-1,0,1])g(steel,s*6.6,H+1,-.4,.2,1.8,.2);
        sign(k,f,'KERETA WISATA ATAS BENTENG',H+1.9,.85,'#ffffff',-.02);
        for(let c=0;c<4;c++){const u=9.5+c*2.35;g(0x2f5f9e,u,H+1.05,-2.4,2,.7,1.3);g(0x37b5b0,u,H+2.3,-2.4,2.2,.14,1.6);for(const s of [-1,1])for(const z of [-1,1])g(white,u+s*.9,H+1.8,-2.4+z*.6,.08,1,.08);}
        g(0xb9b5aa,0,H+1.7,-9,9,.2,5);for(const s of [-1,1])for(const z of [-11,-7])g(steel,s*4,H+1,z,.16,1.5,.16);
      }
    }
    k.box(0x8c9497,17,H+1.4,16.5,2,2.2,2);k.shape(cone,0x6d7579,17,H+2.9,16.5,2.8,.9,2.8);
  }

  return [
    {group:'Semarang dan Kedu',id:'wijck',name:'Benteng Van der Wijck',alias:['Benteng Gombong'],kind:'culture',h:13,pad:5,draw:fort,view:{zoom:96,bearing:-62,pitch:32}}
  ];
}
