export function plans(){
  return {
    tasikKA:[153688.21,126144.90,-.876,74,16.5,13,[[-36.9,-8.3,-37,.7,-26.6,.7,-26.6,4.7,-9.7,4.7,-9.7,8.3,5.1,8.3,5.1,3.5,36.9,3.5,37,-6,28.9,-6,29,-8.3]]]
  };
}

export function rows({ group, station }){
  return [
    {group,id:'tasikKA',name:'Stasiun Tasikmalaya',kind:'transit',h:13,pad:25,draw:station,view:{zoom:75,bearing:-34,pitch:21}}
  ];
}
