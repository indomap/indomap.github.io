import { embankment, facet, hipped, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    wonorejo:[550056,203249.5,.7937,640,330,75,[[-268,-9,-268,30,-160,170,-20,215,60,190,190,80,262,8,262,-9]]],
    pelimpahWnr:[549960,203530,.7937,330,60,30,[[-118,-55,-95,-75,-58,-60,-30,-12,60,-14,190,-22,255,22,250,38,190,2,60,10,-60,12,-100,-20]]]
  };
}

export function rows({ group, white, steel, slate, blue }){
  // Rockfill dam of 1997-2001 with its side spillway and terraced quarry.
  function wonorejoDam(k){
    const {box,shape}=k,top=70,rock=0x938270;
    embankment(k,{from:-262,to:262,top,width:11,
      up:{run:2.6,colors:[0x8f8674,0x9a917f]},down:{run:2.15,drop:5,colors:[rock,0x877665,0x9b8b78]}});
    for(const s of [-1,1]){
      box(0xe7e3d8,0,top+.5,s*4.6,520,1,.4);
      if(k.detail)for(let i=-26;i<=26;i++){box(i%2?0x2f6fa8:white,i*10,top+1.2,s*4.6,.5,.5,.5);if(i%3===0){box(steel,i*10,top+4,s*4.9,.16,7,.16);box(steel,i*10,top+7.5,s*4,.9,.16,1.8);}}
    }
    for(let i=-21;i<=21;i++)box(0xf2efe6,i*12,top+.22,0,5,.06,.22);
    // Control house beside the crest, with a blue roof and the intake footbridge.
    box(0xd8d4c8,-284,top-3,-6,20,14,14);
    box(white,-284,top+7,-6,18,7,12);
    hipped(k,-284,-6,18,12,top+10.5,3,blue);
    row(k,wall(-284,0,0,17),5,top+5,2,2.4,{color:slate});
    box(0xb9b6ab,-279,top-1,-32,3,1.2,42);
    box(0xc9c6bb,-279,top-6,-55,9,20,9);
    box(white,-279,top+6,-55,8,5,8);
    hipped(k,-279,-55,8,8,top+8.5,2,blue);
    // Spillway chute, measured from the canal on the map.
    const line=[[549814,203440],[549853,203460],[549887,203475],[549950,203523],[550025,203593],[550106,203663],[550140,203684]].map(([x,z])=>{
      const a=x-550056,b=z-203249.5;return [a*.7012-b*.713,a*.713+b*.7012];});
    let y=top-7;
    for(let i=1;i<line.length;i++){
      const [a,b]=line[i-1],[c,d]=line[i],n=Math.ceil(Math.hypot(c-a,d-b)/14),l=Math.hypot(c-a,d-b),p=-(d-b)/l*7,q=(c-a)/l*7;
      for(let j=0;j<n;j++){
        const g=t=>[a+(c-a)*t,b+(d-b)*t],e=g(j/n),h=g((j+1)/n),lo=v=>k.detail||1?Math.max(k.ground(...v),k.ground(v[0]+p,v[1]+q),k.ground(v[0]-p,v[1]-q)):0;
        const y1=Math.min(y,Math.max(lo(h)+1.2,y-9));
        facet(k,i<3?0x2f6f7c:0xa9b9b6,[[e[0]+p,y,e[1]+q],[e[0]-p,y,e[1]-q],[h[0]-p,y1,h[1]-q],[h[0]+p,y1,h[1]+q]]);
        for(const s of [-1,1]){
          const u=[e[0]+s*p,e[1]+s*q],v=[h[0]+s*p,h[1]+s*q];
          for(const o of [-1,1])facet(k,0xcac5b6,[[u[0],y-12,u[1]],[v[0],y1-12,v[1]],[v[0],y1+3.4,v[1]],[u[0],y+3.4,u[1]]],[p*o,0,q*o]);
          k.beam(0xdedacd,[u[0],y+3.4,u[1]],[v[0],y1+3.4,v[1]],.7);
        }
        y=y1;
      }
    }
  }

  return [
    {group,id:'wonorejo',base:118,name:'Waduk Wonorejo',alias:['Bendungan Wonorejo'],kind:'landmark',h:85,parts:['pelimpahWnr'],pad:60,draw:wonorejoDam,view:{zoom:430,bearing:62,pitch:26,scaled:false}}
  ];
}
