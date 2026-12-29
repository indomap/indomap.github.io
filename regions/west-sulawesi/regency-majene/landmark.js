import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("raudhatulMajene","Masjid Agung Raudhatul Abidin",118.967433,-3.54255,1.36,39,28,27,64,k=>{
    S.arcade(k,35,25,10,S.green);
    S.cupola(k,0,0,11,17,10,S.green);
    for(const s of S.sides)for(const t of S.sides)S.cupola(k,s*13,t*9,11,7,4,S.green);
  },30)
];
