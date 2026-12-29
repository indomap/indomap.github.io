import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    baharilamongan:[611551,75764,-.07,164,44,25,[[-29,-13,31,-11,39,-10,54,-3,70,6,85,15,69,27,50,17.5,38,9,32,9,32,15,16,15,16,22,-14,22,-14,15,-28,15,-28,4,-42,8,-50,12.5,-57,20,-66,31,-79,26,-70,8,-61.5,-5,-42,-10]]]
  };
}

export function rows({ group, pi, ball, shell, thin, moved, limb, crab }){
  // Wisata Bahari Lamongan: an orange crab over the door of the long blue front.
  function bahari(k){
    const {box,detail}=k,azure=0x2f6fc8,deep=0x2150a8,pale=0x5aa9de,pane=0x8fb1b8;
    // Curved wings, two storeys behind a row of piers.
    const wing=(line,h)=>{
      for(let i=1;i<line.length;i++){
        const [a,b]=line[i-1],[c,d]=line[i],len=Math.hypot(c-a,d-b),g=k.frame((a+c)/2,(b+d)/2,Math.atan2(b-d,c-a));
        g(pale,0,h/2,-1,len+1.4,h,13);g(azure,0,h*.78,5.7,len+.6,h*.44,.6);g(0xb9b8ae,0,h+.15,-1,len+1.6,.3,13.4);
        g(0xd8b84a,0,3.9,6.4,len+1,.3,2.2);
        const n=Math.max(1,Math.round(len/(detail?4:9)));
        for(let j=0;j<n;j++){const u=((j+.5)/n-.5)*len;g(0x2b3a44,u,1.8,5.6,len/n-1,3.2,.3);g(pane,u,5,5.8,len/n-.7,1.5,.3);g(deep,u-len/n/2,2.7,6.3,.5,5.4,.7);}
      }
    };
    wing([[30,.5],[45,4],[59,11.5],[76,20.6]],9);wing([[-27,-3],[-44,.5],[-58,9],[-70,24]],9);
    for(const s of [-1,1]){
      const x=s*20.3;
      box(pale,x,4,1,18.6,8,25);box(azure,x,9.6,13.2,18.8,s>0?7.4:6,.7);box(s>0?deep:azure,x,8.2,1,18.6,3,24.4);box(0xb9b8ae,x,9.8,1,18.4,.3,24);
      box(0xd8b84a,x,3,14.2,18.6,.3,1.2);
      row(k,wall(x,13.5,0,18),5,.3,2.6,2.4,{color:0x2b3a44});row(k,wall(x,13.5,0,18),5,3.7,2.9,2,{color:pane,trim:azure});
      for(let i=0;i<6;i++)box(deep,x+(i-2.5)*3.65,3,14,.45,6,.8);
    }
    box(deep,.5,8,0,22,16,25);box(0xb9b8ae,.5,16.1,0,21.6,.3,24.6);
    // Porch below the crab.
    box(azure,0,6.8,14.4,17,1.8,5);box(0x20262b,-1,3,12.7,8,5.8,.3);
    for(const x of [-8,-5.4,3.4,6.6])box(azure,x,3,16,.9,6,.9);
    for(const x of [-6.7,5])box(pane,x,2.8,15.6,1.8,3.6,.3);
    box(pale,10.4,3.6,15.2,6.6,7.2,1.4);box(0xdfeee6,12,4,16,2.8,4.6,.2);box(deep,8.6,3.6,16,1.8,2.4,.2);
    box(0xc9c6ba,-1,.3,17.6,9,.6,2);
    sign(k,wall(20.5,13.6,0,18),'wisata',12,1.7,'#e8b93c',.1,-5.6);sign(k,wall(20.5,13.6,0,18),'bahari lamongan',9.8,1.7,'#e8b93c',.1,.2);
    [['W','#2438c8'],['B','#d8262c'],['L','#f1c62e']].forEach(([t,c],i)=>sign(k,wall(-20.3,13.6,0,18),t,9.6,2.2,c,.1,-2+i*2.8));
    // Seaweed behind the shell.
    for(let i=0;i<9;i++){
      const x=-6.6+i*1.75,h=5+3.4*Math.sin((i+.6)/9*pi),b=13.2+i%2*.7;
      // Flat blades that taper in an S.
      for(let j=0;j<5;j++){
        const q=(n,e)=>[x+.55*Math.sin(n*1.5+i)+e*(1.15-n*.22),12.5+h*n/5,b];
        for(const o of [1,-1])facet(k,j<3?0x2f9a5b:j<4?0x8fbb55:0xd9cf5c,[q(j,-1),q(j,1),q(j+1,1),q(j+1,-1)],[0,0,o]);
      }
    }
    crab(k,{c:shell,belly:0xe6b392,claw:0xd44a26,dark:0x2a2320,y:12,z:15.4,s:1.62,palm:[-3.1,-2.1,1.9],
      claws:[[3.2,0,1.2],[5.2,.1,2],[5.4,-1.6,2.5]],
      curl:[[[[-.8,-.9,.3],[-2,-1.7,.5],[-3.4,-1.7,.5],[-4.1,-1.1,.4]],1],[[[-1,.1,.3],[-2.3,.3,.4],[-3.5,-.3,.4]],1],[[[-1.4,-.5,.3],[-2.6,-.7,.4]],0]],
      legs:[[[3.4,.7,0],[6,1.6,.4],[8,-.4,.9],[8.6,-2.6,1]],[[3.4,.5,.4],[5.8,.9,.9],[7.1,-1,1.4],[6.7,-3.2,1.5]],[[3,1,-.4],[4.2,2.3,-.2]]]});
    // Striped lobster on the east wing.
    const e=moved(k,52,13.6,-.42);
    for(let i=0;i<8;i++)e.shape(ball,i%2?0x3b4a44:0xb9c3a6,-5+i*1.25,8.6+Math.sin(i*.45)*.9,1,1.9,2.3-i*.12,2.1);
    for(const s of [-1,1])limb(e,0x4f5f56,[[-5,8.6,1.4],[-7.6,9+s,2],[-9.4,8.4+s*1.6,1.8]],.42,.2);
    for(let i=0;i<4;i++)limb(e,0xcdd35c,[[5+i*1.5,8,.9],[5.6+i*1.5,10.5,.9],[4.8+i*1.5,13.4+i%2,.9]],.6,.15);
  }

  return [
    {group,id:'baharilamongan',name:'Wisata Bahari Lamongan',alias:['WBL','Tanjung Kodok'],kind:'landmark',h:25,pad:6,draw:thin(bahari),view:{zoom:82,bearing:10,pitch:15}}
  ];
}
