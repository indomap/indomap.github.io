import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("deVerwachting","Benteng De Verwachting",125.979912,-2.055282,0,75,58,11,118,k=>{
    N.rampart(k,[[-6,20],[-26,20],[-34,26],[-34,14],[-29,10],[-29,-20],[29,-20],[29,10],[34,14],[34,26],[26,20],[6,20]],4,3);
    for(const s of N.sides)k.box(N.stone,5*s,2,20,4,4,6);
    N.hall(k,0,20,14,8,4,4,N.cream,N.red,3);
  },44)
];
