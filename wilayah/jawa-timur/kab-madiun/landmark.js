import { sign } from '../../../src/models/bsd-landmarks.js';
import { hipped, raised, steps, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    alunMejayan:[533123,150447,-.0367,126,176,22,[[-63,-86,-63,86,60,87,61,-86]]]
  };
}

export function rows({ group, white, brick, green, disc, sphere, tree, crowd }){
  // Javanese roof: a wide low skirt below a steep crown.
  function joglo(k,x,z,w,d,y,rise,color){
    hipped(k,x,z,w,d,y,1.7,color,{cut:.46});
    const q=.27*Math.min(w,d)+.6;
    hipped(k,x,z,w-2*q,d-2*q,y+1.65,rise,color,{over:.3,eave:color});
    for(const s of [-1,1])k.box(brick,x+s*Math.max(.5,(w-d)/2),y+1.9+rise,z,.35,.8,.35);
  }

  function mejayan(k){
    const {box,shape}=k,pave=0xb98d6f,lawn=0x7d9f4c;
    box(lawn,-1,-.08,0,122,.64,171);
    for(const [x,z,w,d] of [[-41,-29,4,36],[41,-27,4,36],[0,-45,85,4],[0,-11,85,4],[0,-26,6,42],[0,8,4,36],[0,24,120,4]])box(pave,x,.3,z,w,.16+(w>d?.1:0),d);
    // Pendopo with two side pavilions, joined by pergolas.
    box(0x4b5358,0,.5,-56.3,23,1,20);
    box(0xd9d4c6,0,1.05,-56.3,22,.12,19);
    joglo(k,0,-56.3,20,18,6.2,7,0x4b5058);
    for(const s of [-1,1]){
      for(let i=0;i<5;i++)box(white,-8.6+i*4.3,3.5,-56.3+s*7.6,.5,5,.5);
      for(let i=1;i<3;i++)box(white,s*8.6,3.5,-64+i*5.1,.5,5,.5);
      const x=s*30.3;
      box(0x4b5358,x,.4,-56.3,14,.8,11);
      joglo(k,x,-56.3,13,10,4.6,3,0x4b5058);
      for(const u of [-5,0,5])for(const v of [-3.6,3.6])box(white,x+u,2.6,-56.3+v,.45,3.8,.45);
      box(0x8a9086,s*17,.2,-56.3,13,.4,6);
      for(const v of [-2.4,2.4]){
        box(green,s*17,3.9,-56.3+v,14,.4,.5);
        for(let i=0;i<4;i++)box(white,s*(12+i*3.4),2,-56.3+v,.5,3.8,.5);
      }
      if(k.detail)for(let i=0;i<8;i++)box(white,s*(11+i*1.7),4.2,-56.3,.25,.25,6.4);
    }
    steps(k,wall(0,-47,0,14),14,4,1,0,.5);
    // Flagpole on its paved stage.
    box(0xe4ddd0,0,.5,-32,12,.5,9);
    box(0xb0654e,0,.78,-32,9.5,.08,6.5);
    box(white,0,1.4,-32,1.3,1.4,1.3);
    shape(disc,0xe8eaea,0,11,-32,.22,19,.22);
    box(0xd3262b,1.3,20,-32,2.4,.8,.08);box(white,1.3,19.2,-32,2.4,.8,.08);
    for(let i=0;i<(k.detail?22:8);i++){
      const s=i%2?1:-1,j=i>>1;
      shape(sphere,j%2?0xa8623c:0x5c8a43,s*(j<6?7+j*5.6:12),1.2,j<6?-42.5:-40+(j-6)*6,1.9,2,1.9);
    }
    // Rows of trees along the streets and the old tree in the middle.
    for(const s of [-1,1])for(let i=0;i<24;i++)shape(tree,i%3?0x35693c:0x4a7f3f,s*(s<0?57:56),5,-76+i*6.6,8,9+i%3,8,i);
    for(let i=0;i<14;i++)for(const v of [58,72])if(!(i>11&&v>60))crowd(k,-46+i*6.7,v+i%2,3.2,8+i%3,i%2?0x3c7241:0x558a42);
    crowd(k,-3,36,8,14,0x2f6236);
    for(let i=0;i<6;i++){crowd(k,-50+i*8,-78,3.6,8);crowd(k,50-i*8,-78,3.6,8);}
    // Orange letters before white posts and the stone tower, on the main corner.
    const f=k.frame(42,81,.42),w=wall(42,81,.42,24);
    f(0xd8d2c4,0,.4,0,27,.8,3.4);
    for(let i=0;i<20;i++)f(white,-12.6+i*1.33,2.2+1.1*Math.sin(i*.33)**2+i*.1,-.9,.3,3+2.2*Math.sin(i*.33)**2+i*.2,.3);
    f(0x6d6659,-5.6,5,-2.2,1.5,9.6,1.5);
    for(const y of [3.4,6.4,9.4])f(0x6d6659,-4.2,y,-2.2,3.4,1,1.5);
    sign(k,w,'ALUN-ALUN REKSOGATI',2.3,1.6,'#ea7a22',.4);
    sign(k,w,'beyond clean & green',1.15,.62,'#2c8a78',1,4);
  }

  return [
    {group,id:'alunMejayan',name:'Alun-Alun Mejayan',alias:['Alun-Alun Reksogati','Alun-Alun Caruban','Pendopo Ronggo Djoemeno'],kind:'park',h:22,pad:4,draw:k=>mejayan(raised(k,.5)),view:{zoom:125,bearing:14,pitch:30}}
  ];
}
