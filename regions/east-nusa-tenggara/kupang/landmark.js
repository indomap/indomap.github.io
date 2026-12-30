import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("oepoi","Stadion Oepoi",123.617039,-10.175745,1.44,197,144,17,311,k=>{
    N.stadium(k,194,140,17,N.sea,.56,true);
  },30),
  N.site("nurussaadah","Masjid Raya Nurussaâ€™adah",123.579285,-10.164565,-0.3,46,44,28,73,k=>{
    N.mosque(k,43,28,N.green,N.cream,1);
  },30),
  N.site("museumNTT","Museum Daerah Nusa Tenggara Timur",123.619602,-10.158958,1.87,53,49,16,84,k=>{
    N.hall(k,0,-8,49,21,1,6,N.white,N.tile,11);
    N.hall(k,0,9,17,13,1,7,N.sand,null,3);
    N.tier(k,0,9,8,22,19,8,N.red,N.wood);
    N.stairs(k,0,16,9,1,5);
  },30)
];
