import * as K from '../../borneo-kit.js';
export const sites=[
  K.site("batiwakkal","Museum Batiwakkal",117.491985,2.159924,2.71,44,32,15,68,k=>{
    K.court(k,43,31,K.yellow,K.iron,false);
  },30),
  K.site("sambaliung","Keraton Sambaliung",117.499513,2.164685,0.45,34,25,16,52,k=>{
    K.hall(k,0,0,31,18,0,5,K.yellow,K.green,7);
    K.hall(k,0,0,26,14,6,5,K.yellow,K.iron,7);
    K.stilt(k,0,9,12,7,4,K.yellow,K.green,1);
    K.stairs(k,0,14,6,1,4);
  },30)
];
