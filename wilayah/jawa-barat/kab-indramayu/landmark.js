import { pitched } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    kilangBalongan:[172502.7,21748.1,.5603,1530.8,1928.8,95,[[337.6,-921.5,294.2,-927.5,-58.1,-964.4,-462.8,-960.9,-673.7,-963.4,-765.4,-666.8,-758.4,197,-717.3,366.8,-461.3,775.3,-254.1,964.4,-153.9,673.1,4,665.9,160,586.7,690,250,690,175,765.4,-634.3,583,-847.9,583.3,-906.7,358,-918.2]]]
  };
}

export function rows({ pi, ball, tanks, units, crown8, kerb, sphere, tube, lying, crb }){
  function kilang(k,p){
    const {box,beam,shape,detail}=k,steel=0x9aa3a6,silver=0xc6cccd,rust=0x9d8877;
    const parts=tanks.split(' ').map(t=>t.split(',').map(Number));
    for(const [u,v,r,kind] of parts){
      if(kind===2){
        if(!detail){shape(crown8,0xe3e7e6,u,r,v,2*r,2*r,2*r);continue;}
        for(let i=0;i<4;i++){const a=(i+.5)*pi/2;box(silver,u+Math.cos(a)*r*.8,r*.6,v+Math.sin(a)*r*.8,.7,r*1.2,.7);}
        shape(sphere,0xe3e7e6,u,r+2,v,2*r,2*r,2*r);continue;
      }
      const h=r>16?14:r>10?12:9;
      if(detail&&r>12)box(0x8f7d62,u,.2,v,2*r+9,.4,2*r+9);shape(detail?kerb:tube,kind?(detail?0xd8d2c6:0xb99a82):0xeff0ec,u,h/2,v,2*r,h,2*r);
      if(detail)shape(kerb,kind?0xa86f4e:0xf7f7f3,u,h+.1,v,2*r-1,kind?.5:1,2*r-1);
      if(detail&&r>16){const q=(t,y)=>[u+Math.cos(t+u)*(r+.7),y,v+Math.sin(t+u)*(r+.7)];beam(steel,q(0,0),q(.4,h/2),.4);beam(steel,q(.4,h/2),q(.8,h),.4);}
    }
    const vessel=(u,v,r,h,c=silver)=>{if(!detail)return box(c,u,h/2+r/2,v,1.8*r,h+r,1.8*r);shape(tube,c,u,h/2,v,2*r,h,2*r);shape(sphere,c,u,h,v,2*r,2*r,2*r);if(detail)for(const y of r>1.5?[.5,.85]:[])shape(tube,steel,u,y*h,v,2*r+2.4,.4,2*r+2.4);box(steel,u+r+.6,h/2,v,.6,h,.6);};
    const frame=(u,v,w,d,h)=>{if(!detail)return box(0xa79a8e,u,h/2,v,w,h,d);const n=Math.round(h/7);for(const a of [-1,1])for(const b of [-1,0,1])box(rust,u+a*w/2,h/2,v+b*d/2,.8,h,.8);for(let i=1;i<=n;i++)box(i%2?steel:rust,u,i*h/n,v,w+1,.7,d+1);if(detail)for(let i=0;i<n;i++)shape(lying,silver,u,Math.max(w*.27,(i+.45)*h/n),v,w*.6,w*.5,d*.7);};
    units.forEach(([u,v,w,d],j)=>{
      box(0xaeaba3,u,.2,v,w+6,.4,d+6);
      const n=Math.max(2,Math.round(d/26)),wide=w>d;
      const m=wide?Math.max(2,Math.round(w/26)):n;
      for(let i=0;i<m;i++){
        const s=((i+.5)/m-.5)*(wide?w:d),a=u+(wide?s:-w*.18),b=v+(wide?-d*.18:s),e=(i*5+j*3)%4,x=u+(wide?s:w*.3),z=v+(wide?d*.3:s);
        if(e<2)frame(a,b,8,13,14+(i*7+j*5)%3*7);else shape(lying,silver,a,5,b,6,6,15);
        vessel(x,z,2.1+(i+j)%3*.8,26+(i*11+j*7)%5*6.5,(i+j)%3?silver:0xe3e5e1);
        if(detail)vessel(x+4,z+5,1.1,15+(i*3+j)%4*4);
      }
      // Furnace with its own stack.
      if(j%3===0){box(0x8b8178,u,7,v+(wide?0:d/2-6),10,9,8);vessel(u,v+(wide?0:d/2-6),1.2,34,0xb7b0a4);}
    });
    // Catalytic cracker: the reactor beside the wide regenerator.
    frame(-134,328,18,20,42);vessel(-122,316,6,46,0xd5d8d5);vessel(-146,314,3.6,58,0xe3e5e1);beam(silver,[-146,56,314],[-122,50,316],1.5);beam(silver,[-122,34,316],[-108,14,330],1.3);
    // Pipe racks along the roads.
    for(const [a,b,c,d] of [[-232,-900,-215,-330],[-502,-760,-470,205],[-640,222,150,190],[-227,178,-196,408],[-62,175,-22,405]]){
      const l=Math.hypot(c-a,d-b),yaw=Math.atan2(-(d-b),c-a),f=k.frame((a+c)/2,(b+d)/2,yaw),n=Math.round(l/36);
      if(!detail){f(silver,0,5.6,0,l,1,8);continue;}
      for(let i=0;i<5;i++)f([silver,0xe0b23a,steel,silver,0xb9643f][i],0,5.2+i%2*1.3,(i-2)*1.7,l,.8,.9);
      for(let i=0;i<=n;i++)f(rust,(i/n-.5)*l,2.5,0,.7,5,9);
    }
    for(const [a,b,c,d] of [[158,150,359,349],[158,140,521,330],[158,130,671,206]])for(const o of [0,2.4])beam(silver,[a,2.4,b+o],[c,2.4,d+o],.7);
    // Halls, offices and boilers.
    for(const [u,v,w,d,h] of [[-13,-44,60,60,11],[-134,-37,46,64,11],[-192,-36,40,62,10],[-88,-38,36,62,10],[-285,486,116,20,12],[-239,762,88,24,8],[-588,-820,30,34,9]]){box(0xe6e7e2,u,h/2,v,w,h,d);pitched(k,u,v,w+1,d+1,h,3,0xd3d9da);}
    // Striped chimneys of the power house and the heaters.
    for(const [u,v,h] of [[-346,535,52],[-308,538,52],[-262,535,52],[-227,527,52],[-129,383,46],[-171,383,46],[13,520,38],[21,518,38],[38,517,38],[55,517,38]])if(!detail)box(h>40?0xd07a66:0xc4c8c6,u,h/2,v,4,h,4);else for(let i=0;i<5;i++)shape(tube,i%2?0xf2f1ec:h>40?0xc4432f:0xb9bfbf,u,(i+.5)*h/5,v,5.4-i*.6,h/5,5.4-i*.6);
    // Flares: slim stacks held by guys, with the flame on top.
    for(const [u,v,h] of [[359,349,64],[521,337,76],[671,206,76]]){
      for(let i=0;i<6;i++)shape(tube,i%2?0xf2f1ec:0xc4432f,u,(i+.5)*h/6,v,2.6,h/6,2.6);
      for(let i=0;i<3;i++){const a=i*2*pi/3+.4;beam(steel,[u,h*.8,v],[u+Math.cos(a)*16,0,v+Math.sin(a)*16],.22);}
      k.m.shape(ball,0xf59a2c,u,h+5,v,4.6,11,4.6,0,false,true);k.m.shape(ball,0xffd36a,u+1,h+3.6,v,3,6,3,0,false,true);
    }
  }

  return [
    {id:'kilangBalongan',group:crb,name:'Kilang Balongan',alias:['Pertamina RU VI Balongan'],kind:'landmark',h:92,pad:5,draw:kilang,view:{zoom:680,bearing:28,pitch:30,scaled:false}}
  ];
}
