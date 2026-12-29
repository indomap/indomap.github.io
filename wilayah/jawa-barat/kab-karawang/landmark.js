export function plans(){
  return {
    whooshKarawang:[42481.1,20283.4,-0.7468,370.0,44.0,24.0,[[-185.0,22.0,-185.0,-22.0,185.0,-22.0,185.0,22.0]]],
    karawangHall:[42519.9,20255.4,-0.7426,160.4,41.6,11,[[-75.8,20.8,-80.2,-20.8,80.2,-20.8,76.6,20.1]]]
  };
}

export function rows({ platforms, canopies, hall, link, whoosh }){
  function karawang(k,p){platforms(k,366,0,10);canopies(k,360,12.5);hall(k,p,'karawangHall',18,{name:'STASIUN KARAWANG',front:-1,rise:4});link(k,p,'karawangHall');}

  return [
    {id:'whooshKarawang',group:whoosh,name:'Stasiun Whoosh Karawang',kind:'transit',h:26,parts:['karawangHall'],draw:karawang,view:{zoom:270,bearing:150,pitch:32}}
  ];
}
