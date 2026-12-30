import * as K from '../../borneo-kit.js';
import { jetty,boat,palm } from '../../island-kit.js';
export const sites=[
  {id:'klPulauDerawan',name:'Pulau Derawan',lon:118.24342,lat:2.28379,h:15,zoom:910,bearing:15,pitch:32,
    pad:560,outline:[[-8,-8,8,-8,8,8,-8,8]],draw:k=>{
      // Endpoints in metres from the OSM pier axes.
      for(const p of [[-274,-278,-324,-419,3],[-398,-131,-546,-163,5],[-357,-5,-461,60,3],[-261,62,-372,134,3],[-181,140,-276,282,5],[-72,192,-89,352,6],[6,179,24,255,0],[52,153,94,263,3],[140,155,202,242,3],[345,-3,513,190,6]])jetty(k,...p);
      for(let i=0;i<18;i++)palm(k,-160+i*17,122+30*Math.cos(i*.22),10+i%5);
      for(let i=0;i<6;i++)boat(k,-150+i*56,290+50*Math.sin(i),i*.9,0x28728b);
    }},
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
