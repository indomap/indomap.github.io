import { hipped } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    kamal:[651485,109876,0,180,209,16,[[-46,-98,67,-98,67,-32,110,-16,149,54,149,111,130,111,96,52,89,9,35,3,42,31,26,31,18,0,9,0,9,35,-12,35,-12,-11,-46,-18]]],
    agungBangkalan:[654194,93728,1.2105,41,51,32,[[-16,-16,16,-16,16,15,20,15,20,35,-20,35,-20,15,-16,15]]],
    trunojoyo:[651548.46,104777.51,-.0378,57.83,53.43,43,[[-20.1,-26.7,-28.9,-20.4,-28.9,20,-20.6,26.7,17.7,25.8,27.9,18.4,28.9,-22.6,19.7,-26.7]]]
  };
}

export function rows({ group, white, stone, steel, clay, glass, sides, ferryTerminal, mosque }){
  function university(k){
    const {box}=k;
    box(white,0,3,0,54,6,42);
    hipped(k,0,0,54,42,6,4,clay,{cut:.42});
    box(glass,0,22,-2,36,30,32);
    for(const s of sides){
      box(white,s*19,22,-2,6,30,35);
      for(const z of [-18,14])for(const x of [9,16])box(white,s*x,22,z,1.4,30,2);
      box(steel,s*21,22,16,2,30,1);
    }
    for(let i=0;i<8;i++)box(stone,0,8+4*i,-2,37,.45,33);
    box(white,0,36,-2,46,2,37);
    for(const x of [-14,0,14])hipped(k,x,-2,14,26,37,6,0x713c34);
    box(white,0,36,16,18,5,2);
    k.text('UNIVERSITAS TRUNOJOYO MADURA',0,36,17.2,16);
    for(let i=-3;i<=3;i++)box(white,i*3.7,3.4,24,.85,6.8,.85);
    hipped(k,0,23,25,8,6.8,3,clay);
  }

  return [[
    {group,id:'kamal',name:'Pelabuhan Kamal',alias:['Feri Kamal','KMP Jokotole'],kind:'transit',h:16,draw:ferryTerminal,view:{zoom:184,bearing:49,pitch:30,scaled:false,minY:-7}}
  ], [
    {group,id:'agungBangkalan',name:'Masjid Agung Bangkalan',kind:'culture',h:32,draw:mosque,view:{zoom:78,bearing:86,pitch:25}},
    {group,id:'trunojoyo',name:'Universitas Trunojoyo Madura',alias:['Rektorat UTM'],kind:'campus',h:43,draw:university,view:{zoom:92,bearing:17,pitch:24}}
  ]];
}
