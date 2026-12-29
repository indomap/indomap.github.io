import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("pakaya","Menara Pakaya Limboto",122.98004,0.62733,-0.09,32,32,65,119,k=>{
    S.lattice(k,[[0,14],[8,10],[16,7],[23,5],[31,3.5],[39,2.8],[49,2],[56,1.5]],0x9e9c94);
    for(const [y,w] of [[16,19],[31,12],[51,9]]){
      k.box(S.slate,0,y,0,w,1,w);
      k.box(S.sea,0,y+1.4,0,w-2,2,w-2);
      k.box(S.white,0,y+2.5,0,w,.4,w);
    }
    S.circle(k,S.red,60,.65,10);
  },18),
  S.site("habibieGorontalo","Patung B.J. Habibie Gorontalo",122.844838,0.649674,0,11,11,13,31,k=>{
    S.circle(k,S.slate,.6,10,1.2);
    S.circle(k,S.white,3,4,4);
    k.box(S.ink,0,3,2,2,1.5,.25);
    S.figure(k,0,5,0,7,S.bronze,true);
    k.box(S.ink,0,12,0,1.35,.45,1.2);
  },19)
];
