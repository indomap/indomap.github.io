import { circle, white, gold, green, cone } from '../../province-kit.js';

export const sites=[
  {id:'mtqKendari',name:'Tugu Religi Sultra',lon:122.517353,lat:-3.97567,h:100,zoom:185,pitch:22,
    outline:[[-38,-38,38,-38,38,38,-38,38]],draw:k=>{
      for(let i=0;i<5;i++)circle(k,i%2?gold:white,i+1,72-8*i,2);
      for(let i=0;i<4;i++){
        const a=i*Math.PI/2,x=Math.sin(a),z=Math.cos(a);
        k.beam(white,[18*x,5,18*z],[3*x,76,3*z],3);
        k.beam(gold,[21*x,5,21*z],[6*x,76,6*z],.75);
      }
      circle(k,green,76,17,5);
      circle(k,white,79,20,1);
      k.shape(cone,gold,0,89,0,14,21,14);
      k.text('MTQ',0,7,20,13);
    }}
];
