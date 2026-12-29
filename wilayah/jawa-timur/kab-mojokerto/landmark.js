import { sign } from '../../../src/models/bsd-landmarks.js';
import { hipped, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    museumMajapahit:[613722.734,152420.7667,-0.1505,39.9968,37.2013,14,[[-19.9,-18.6,20,-18.6,19.9,18.6,-20,18.6]]]
  };
}

export function rows({ group, cream, clay, slate }){
  function museum(k){
    const {box}=k;
    box(cream,0,4,0,40,8,36);
    hipped(k,0,0,40,36,8,7,clay);
    box(cream,0,15,0,18,2,13);
    hipped(k,0,0,18,13,16,4,clay);
    for(const s of [-1,1]){
      box(clay,s*13,4,18.2,11,4,.7);
      for(let i=0;i<4;i++)box(0xc46b4d,s*13,2.6+i*.9,18.6,10,.33,.34);
      box(0x733625,s*6,3,23,.8,6,.8);
    }
    box(slate,0,3,18.2,10,6,.6);
    hipped(k,0,20,14,10,6,4,clay);
    sign(k,wall(0,24,0,12),'MUSEUM MAJAPAHIT',5.5,.75,'#5e2e1a',.1);
  }

  return [
    {group,id:'museumMajapahit',name:'Museum Majapahit',alias:['Museum Trowulan'],kind:'culture',h:20,draw:museum,view:{zoom:58,bearing:11,pitch:24}}
  ];
}
