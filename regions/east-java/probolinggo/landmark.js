export function plans({ rect }){
  return {
    stasiunProbolinggo:[706183.25,172634.89,-.1033,74.5,26.2,15,[[-37,3,-37,-8,23.3,-8,23.4,-12.7,37.1,-13,37.2,0,24.1,.2,23.8,2.6,13.7,3.1,13.5,7.2,8.1,7.2,7.8,4.2,5.5,4.5,5.9,3.3,.6,3.2,.1,4.5,-9.4,4.9,-9.8,1.3]]],
    peronPB:[706187.47,172619.38,-.1015,40.6,14.8,9,[rect(20.3,7.4)]]
  };
}

export function rows({ group, station }){
  return [
    {group,id:'stasiunProbolinggo',name:'Stasiun Probolinggo',kind:'transit',h:15,parts:['peronPB'],draw:station,view:{zoom:77,bearing:15,pitch:21,scaled:false}}
  ];
}
