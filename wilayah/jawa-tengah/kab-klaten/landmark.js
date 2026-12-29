import { at } from '../../../src/models/bsd-landmarks.js';

export function plans(){
  return {
    sewu:[404812.1,172744.4,1.5847,190.6,174.7,30,[[-94.5,-87.4,-95.3,87.4,93.3,86.8,95.3,-87.4]]]
  };
}

export function rows({ group, pi, dark, stone, ledge, deep, ratna, bell, rock, range, both, cross, plinth, chance }){
  // Candi Sewu: five towers on a cross, ringed by apit and 240 perwara temples.
  function sewu(k){
    const x=2.2,z=-1;
    const shrine=(u,v,w,y,h,o={})=>{
      cross(k,stone,u,o.base??0,v,w,y-(o.base??0));cross(k,ledge,u,y,v,w*1.1,h*.035);
      const n=o.n??3,rise=(h-y)*.62;
      range(n,i=>{const t=i/n,q=rise/n,s=w*(1-.62*t);cross(k,i%2?ledge:stone,u,y+q*i+h*.03,v,s*.92,q);if(k.detail)range(4,j=>{const [a,b]=at({x:u,z:v,yaw:j*pi/2},s*.4,s*.4);k.shape(bell,ledge,a,y+q*i+h*.03+q*.3,b,s*.22,q*1.25,s*.22);const [c,d]=at({x:u,z:v,yaw:j*pi/2},0,s*.48);k.shape(bell,ledge,c,y+q*i+h*.03+q*.3,d,s*.2,q*1.1,s*.2);});});
      k.shape(bell,stone,u,y+rise+h*.02,v,w*.46,h-y-rise-h*.02,w*.46);
    };
    k.box(0x9a917f,x,.1,z,46,.2,45);
    cross(k,stone,x,0,z,28.4,2.2);cross(k,ledge,x,2.2,z,28.8,.3);
    shrine(x,z,14,13.5,30,{base:2.4,n:4});
    range(4,i=>{
      const [u,v]=at({x,z,yaw:i*pi/2},0,9.6),g=k.frame(x,z,i*pi/2);
      shrine(u,v,7.4,10.4,20,{base:2.4});
      g(stone,0,5.1,14,4,5.2,2.2);g(dark,0,4.9,15.2,1.7,4,.2);both(s=>g(ledge,s*1.4,5,15.1,.6,4.8,.5));
      const [a,b]=at({x,z,yaw:i*pi/2},0,14);k.shape(ratna,ledge,a,7.6,b,3.4,2.8,2,i*pi/2);
      range(k.detail?6:2,j=>{const n=k.detail?6:2;g(ledge,0,(j+.5)*2.4/n,17.8-(j+.5)*2.4/n,3,2.4/n+.05,1.6);});
    });
    // Eight apit temples; the eastern pair stands complete.
    for(const [u,v] of [[12,53],[-12,53],[12,-53],[-12,-53],[57,11],[57,-11],[-57,11],[-57,-11]]){
      const full=v===53;cross(k,stone,x+u,0,v,9,1.2);
      if(full)shrine(x+u,v,6,6.4,13.5,{base:1.2,n:3});else{cross(k,stone,x+u,1.2,v,5.4,2.4+chance(u,v)*2);k.box(ledge,x+u+.8,4,v-.5,3,1.4,2.6);}
    }
    for(const [r,a,b,n,m] of [[0,25.5,26,8,8],[1,39.3,39.2,12,12],[2,73.8,68,22,20],[3,80.8,75,24,22]]){
      const put=(u,v,i,s)=>{
        const q=chance(i+r*30,s),g=x+u,y=1.6+q*(r<2?3:1.8);
        if(!k.detail){if(r!==2)plinth(k,q>.5?stone:deep,g-(r>2&&s>3?(s-4)*3.5:0),v-(r>2&&s<4?s*3.5:0),r>2&&s>3?12.4:5.4,y,r>2&&s<4?12.2:5.2);return;}
        k.box(stone,g,.5,v,5.8,1,5.6);k.box(q>.5?stone:deep,g,1+y/2,v,4.4,y,4.2);
        if(r<2&&q>.52||q>.93){k.box(ledge,g,1.2+y,v,5,.45,4.8);k.box(stone,g,2.1+y,v,3.4,1.5,3.2);k.shape(bell,ledge,g,2.8+y,v,2.1,3.2,2.1);}
        else if(q>.35)k.box(ledge,g-.6,1.3+y,v+.4,2.4,.8,2.2);
      };
      range(n,i=>both(s=>put((i/(n-1)*2-1)*a-(r>1&&s>0&&i===n/2-1?1.5:0)-(r>1&&s>0?1:0),s*b,i,s)));range(m-2,i=>both(s=>{const v=((i+1)/(m-1)*2-1)*b;(r<2||s<0||Math.abs(v-42.4)>3.4)&&put(s*a,v,i,s+4);}));
    }
    // Kneeling guardians at the eastern way.
    both(s=>{const g=x+s*4;k.box(ledge,g,.5,84,2,1,2);k.shape(rock,stone,g,1.9,84,1.8,2.2,1.9);k.shape(rock,stone,g,3.3,84.1,1.1,1.2,1.1);});
  }

  return [
    {group,id:'sewu',name:'Candi Sewu',kind:'culture',h:30.5,pad:3,draw:sewu,view:{zoom:112,bearing:64,pitch:24}}
  ];
}
