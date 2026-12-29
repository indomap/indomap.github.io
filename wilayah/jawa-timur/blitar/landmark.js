import { hipped } from '../../../src/models/kawasan/bogor.js';

export function plans({ rect }){
  return {
    makamSoekarno:[591098.09,210403.52,-.4849,22.7,23.8,14,[rect(11.35,11.9)]]
  };
}

export function rows({ group, sides, trim, shadow, wood, brass }){
  function mausoleum(k){
    const {box,detail}=k;
    box(0xcbb794,0,.4,0,22.7,.8,23.8);
    for(const s of sides)for(let i=-2;i<=2;i++){
      box(wood,s*9,3.2,i*4.5,.59,5,.59);
      if(Math.abs(i)<2)box(wood,i*4.5,3.2,s*9,.59,5,.59);
    }
    hipped(k,0,0,21,22,5.3,2.6,0x634c3a,{cut:.53,eave:wood});
    hipped(k,0,0,10.2,11.2,7.95,5.2,0x473f37,{over:.42,eave:brass});
    box(brass,0,13.35,0,.56,.5,2.35);
    for(let i=-1;i<=1;i++){
      box(trim,i*3,1.16,0,2.1,.74,4.3);
      box(0x923e39,i*3,1.57,0,1.58,.18,3.6);
      box(shadow,i*3,2.06,-1.96,1.72,1.47,.4);
      if(detail)for(let j=-1;j<=1;j++)box(0xe79790,i*3+j*.5,1.71,0,.24,.1,3.2);
    }
    if(detail)for(const s of sides)for(let i=-8;i<=8;i++)
      box(brass,i,4.87,s*9,.23,.74,.26);
  }

  return [
    {group,id:'makamSoekarno',name:'Makam Soekarno',alias:['Makam Bung Karno'],kind:'culture',h:14,draw:mausoleum,view:{zoom:52,bearing:310,pitch:28,scaled:false}}
  ];
}
