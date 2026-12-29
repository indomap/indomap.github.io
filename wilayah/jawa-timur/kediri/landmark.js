import { facet } from '../../../src/models/kawasan/bogor.js';

export function plans({ rect }){
  return {
    jembatanLama:[572464,180472.9,-.1263,163,11.6,18,[rect(81.5,5.8)]]
  };
}

export function rows({ group, pi, sides }){
  // The iron bridge of 1869. The map already draws its carriageway, which rises
  // 7.2 m to the middle; girders, screw piles, footways and railings follow it.
  function ironBridge(k){
    const {box,beam,detail}=k,iron=0x4d5556,rust=0x6b5a4c,rail=0xe9ecea,timber=0x8c7c68,L=81.4;
    const y=u=>8.35-7.2*Math.min(1,Math.abs(u)/81.6),n=detail?24:8,P=(u,dy,v)=>[u,y(u)+dy,v];
    for(let i=0;i<n;i++){
      const a=-L+2*L*i/n,b=a+2*L/n;
      facet(k,timber,[P(a,-1.12,-4),P(b,-1.12,-4),P(b,-1.12,4),P(a,-1.12,4)]);
      facet(k,rust,[P(a,-1.3,-4.3),P(b,-1.3,-4.3),P(b,-1.3,4.3),P(a,-1.3,4.3)],[0,-1,0]);
      for(const s of sides){
        for(const [v,o] of [[4.42,1],[4.2,-1]])facet(k,iron,[P(a,-1.75,s*v),P(b,-1.75,s*v),P(b,-.12,s*v),P(a,-.12,s*v)],[0,0,s*o]);
        for(const d of [-1.72,-.2])beam(rust,P(a,d,s*4.45),P(b,d,s*4.45),.16);
        facet(k,timber,[P(a,.06,s*4.1),P(b,.06,s*4.1),P(b,.06,s*5.5),P(a,.06,s*5.5)]);
        facet(k,rust,[P(a,-.12,s*4.4),P(b,-.12,s*4.4),P(b,-.12,s*5.5),P(a,-.12,s*5.5)],[0,-1,0]);
        facet(k,0x74665a,[P(a,-.12,s*5.5),P(b,-.12,s*5.5),P(b,.06,s*5.5),P(a,.06,s*5.5)],[0,0,s]);
        for(const h of detail?[.5,.85,1.2]:[.5,1.2])beam(rail,P(a,h,s*5.35),P(b,h,s*5.35),h>1?.08:.05);
        if(detail)for(let j=0;j<3;j++){
          const u=a+(j+.5)*(b-a)/3;
          box(rail,u,y(u)+.62,s*5.35,.12,1.16,.12);
          box(rust,u,y(u)-.95,s*4.5,.14,1.5,.12);
        }
      }
    }
    // Pairs of screw piles with crossed braces below every span.
    for(let i=-5;i<=5;i++){
      const u=i*12.2,t=y(u)-1.75;
      if(t<1.2)continue;
      for(const a of sides){
        box(rust,u+a*1.1,t-.1,0,.4,.4,9);
        for(const v of [-3.8,0,3.8])beam(iron,[u+a*1.1,0,v],[u+a*1.1,t,v],.24);
        if(detail&&t>2)for(const v of [-3.8,0]){beam(rust,[u+a*1.1,.7,v],[u+a*1.1,t-.4,v+3.8],.08);beam(rust,[u+a*1.1,t-.4,v],[u+a*1.1,.7,v+3.8],.08);}
      }
      for(const v of [-3.8,3.8])beam(rust,[u-1.1,t-.4,v],[u+1.1,.7,v],.08);
    }
    for(const s of sides)box(0xa49a86,s*77,.5,0,8,1,10.6);
    // Lamp arches over the roadway.
    for(let i=-3;i<=3;i++){
      const u=i*21,b=y(u),q=t=>[u,b+5.3+1.5*Math.sin(t*pi),-5.2+10.4*t];
      for(const s of sides){beam(0x596266,[u,b,s*5.2],[u,b+5.3,s*5.2],.09);box(0x3d464a,u,b+5.05,s*4.5,.35,.16,1);}
      const m=detail?8:3;for(let j=0;j<m;j++)beam(0x596266,q(j/m),q((j+1)/m),.07);
    }
  }

  return [
    {group,id:'jembatanLama',name:'Jembatan Lama Kediri',alias:['Brug Over den Brantas te Kediri','Jembatan Brantas Lama'],kind:'landmark',h:16,pad:1,extra:2,draw:ironBridge,view:{zoom:84,bearing:158,pitch:17,scaled:false}}
  ];
}
