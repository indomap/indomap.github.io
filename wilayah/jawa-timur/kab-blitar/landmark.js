export function plans(){
  return {
    penataran:[594777.54,202858.99,-.4478,220,130,12,[[-105,-65,-85,-65,-83,-30,-20,-34,-17,-58,68,-65,71,10,87,25,107,26,110,63,73,65,71,25,53,22,-110,25]]]
  };
}

export function rows({ group, sides, stone, shadow, grass, shrine }){
  function penataran(k){
    const {box,tree,detail}=k;
    box(grass,-19,.29,-3,175,.55,49);
    box(grass,25,.29,-36,82,.55,37);
    box(0xd5bf95,-16,.65,-3,174,.2,3);
    for(const x of [-42,7]){
      box(stone,x,1.24,9,2.4,1.64,20);
      box(stone,x,1.24,-17,2.4,1.64,21);
      for(const s of sides)for(let i=0;i<5;i++)
        box(shadow,x,2.3+i*.62,-3+s*5,4-i*.54,.66,4.4-i*.54);
    }
    // Pendopo Teras and the dated temple on the western court.
    for(let i=0;i<3;i++)box(i%2?shadow:stone,-77,1+i*.64,8,27-i*1.6,.67,13-i*1.6);
    shrine(k,-54,-15,.68);
    shrine(k,-13,-15,.55);
    for(let i=0;i<3;i++){
      const w=35-i*5,d=31-i*4;
      box(stone,42,2.1+i*3.1,-18,w,3.15,d);
      box(shadow,42,3.63+i*3.1,-18,w+1.3,.56,d+1.3);
      if(detail)for(const s of sides)for(let j=-3;j<=3;j++)
        box(0xab9780,42+j*(w-3)/7,2.1+i*3.1,-18+s*d/2,2.55,1.64,.6);
    }
    for(const s of sides)for(let j=0;j<15;j++)
      box(0x9c907b,18+j,1+j*.62,-18+s*7,1.08,.7,3);
    for(const x of [33,51])for(const z of [-25,-11])box(shadow,x,10.7,z,2.8,1.34,2.8);
    if(detail)for(let i=0;i<10;i++)tree(i*16-94,17,6+i%3);
  }

  return [
    {group,id:'penataran',name:'Candi Penataran',alias:['Candi Panataran'],kind:'culture',h:12,draw:penataran,view:{zoom:178,bearing:328,pitch:37,scaled:false}}
  ];
}
