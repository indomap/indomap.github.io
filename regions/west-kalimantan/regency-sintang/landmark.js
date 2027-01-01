import {site,stairs,hall} from '../../sumatra-architecture.js';
import {roof} from '../../province-kit.js';

export const sites=[
  site('daraJuanti','Keraton Dara Juanti · Sintang',111.491458,.083365,1.37,31,22,14,53,k=>{
    const yellow=0xffd440,green=0x167555,shingle=0x49433b;
    hall(k,0,-1,28,13,1.4,4.6,yellow,shingle,9);
    k.box(0xa69980,0,.7,0,29,1.4,17);
    k.box(green,0,6,6.9,30,.5,2.9);
    for(let i=-6;i<=6;i++){
      k.box(green,i*2.3,3.7,7.8,.29,4.6,.29);
      if(Math.abs(i)>1){
        k.box(yellow,i*2.3,2.4,7.8,2.3,.2,.25);
        for(let j=-2;j<=2;j++)k.box(green,i*2.3+j*.44,1.9,7.8,.12,1,.12);
      }
    }
    k.shape(roof,shingle,0,9,0,14,8,17);
    stairs(k,0,8,5,1.4,5);
    k.text('DARA JUANTI',0,5.6,8.2,7,0,'#16613b');
  })
];
