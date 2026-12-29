import { embankment, hipped } from '../../../src/models/kawasan/bogor.js';

export function plans({ rect }){
  return {
    candiSingosari:[645085.61,188643.11,1.0225,15.6,15.1,15,[rect(7.8,7.55)]],
    sutami:[621067.5,218726,1.3478,774,190,24,[[-389,-54,-337,-99,-266,-108,-185,-111,-81,-174,38,-165,164,-126,236,-77,395,-14,390,19,-390,19]]]
  };
}

export function rows({ group, sides, ivory, trim, steel, red, shrine }){
  function dam(k){
    const {box,beam,detail}=k;
    // Local X follows the service road. The reservoir lies on the positive Z side.
    embankment(k,{from:-400,to:400,top:12,width:10,
      up:{run:2.2,colors:[0x72934b,0x79994d,0x6b8b46]},down:{run:2,colors:[0x9f9987,0xaaa391]},road:steel});
    for(const s of sides)box(trim,0,12.42,s*4.8,770,1,.34);
    for(const x of [-370,370]){
      box(ivory,x,15,0,11,6,9);
      hipped(k,x,0,12,10,18,3,red);
    }
    if(detail)for(let i=-17;i<=17;i++){
      const x=20*i;
      box(ivory,x,12.04,0,7,.08,.28);
      beam(steel,[x,12,-4],[x,18,-4],.14);
      box(trim,x,18,-3,1,.29,2.5);
    }
  }

  return [[
    {group,id:'candiSingosari',name:'Candi Singosari',alias:['Candi Singhasari'],kind:'culture',h:15,draw:k=>shrine(k,0,0,1),view:{zoom:43,bearing:37,pitch:24,scaled:false}}
  ], [
    {group,id:'sutami',base:267,name:'Bendungan Sutami',alias:['Bendungan Karangkates'],kind:'landmark',h:24,pad:105,draw:dam,view:{zoom:646,bearing:185,pitch:36,scaled:false}}
  ]];
}
