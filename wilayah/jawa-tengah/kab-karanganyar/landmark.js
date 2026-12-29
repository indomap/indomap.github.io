import { facet, hipped, raised, steps, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    candiSukuh:[475456.2,159860.8,-1.5504,52.6,122.3,7,[[-19.8,51.5,7.5,61.2,20.9,45.3,25.2,4.8,26.3,-61.2,-26.3,-60.5,-26.3,14.7]]],
    candiCetho:[478353,156339.2,-1.8656,30,189,13,[[-15,-97,15,-97,15,92,-15,92]]]
  };
}

export function rows({ group, pi, dark, ledge, paving, drum, cone, ratna, rock, wedge, range, both }){
  // Candi Sukuh: a truncated pyramid with a steep stair, three low terraces west of it.
  function sukuh(k){
    const {box}=k,red=0x80695a,pale=0x9a8271,shade=0x64534a,lawn=0x7fa04c;
    // Three terraces that climb east; heights count from the court of the shrine.
    const second=-7.4,first=-11.9,low=raised(k,first),middle=raised(k,second);
    const ax=-4.7,gx=-12.4;
    for(const [z,l,w,y] of [[-26,68,46,.5],[-29,56,44,1]]){box(lawn,1,y-.25,z,w,.5,l);for(const [x,v,a,b] of [[1,z+l/2,w,.8],[1-w/2,z,.8,l],[1+w/2,z,.8,l]])box(red,x,y-.15,v,a,.9,b);}
    box(red,ax,.62,-19.5,4,1,17);
    // The two lower terraces with their walls, and the stairs between them.
    for(const [z,l,w,y] of [[8.5,29,46,second],[44,36,46,first]]){
      box(lawn,1,y-3.6,z,w,7.6,l);
      for(const s of [-1,1])box(red,1+s*w/2,y-3.4,z,.9,8.2,l);
      box(red,1,y-3.4,z+l/2,w,8.2,.9);
    }
    const climb=(x,z0,z1,y0,y1,w)=>{const n=k.detail?14:5,run=(z0-z1)/n,h=y1-y0;range(n,i=>box(ledge,x,(y0+y0+h*(i+1)/n)/2-.5,z0-run*(i+.5),w,h*(i+1)/n+1,run+.02));both(s=>facet(k,pale,[[x+s*(w/2+.1),y0+.3,z0],[x+s*(w/2+.9),y0+.3,z0],[x+s*(w/2+.9),y1+.5,z1],[x+s*(w/2+.1),y1+.5,z1]]));};
    for(const [z,y,h,x] of [[-6,1,-second,ax],[23,second+.2,second-first,-8]]){
      both(s=>{const a=s<0?-22:x+2,b=s<0?x-2:24;range(k.detail?4:2,i=>box(i%2?red:shade,(a+b)/2,y-h*(i+.5)/(k.detail?4:2)-.2,z+.2+i*.5,b-a,h/(k.detail?4:2)+.05,1.2));});
    }
    climb(ax,8,-6,second+.2,1,3.4);climb(-8,34,23,first+.2,second+.2,3.2);
    k.frame(-10,41,Math.atan2(-3,14))(paving,0,first+.25,0,2.4,.14,14);
    k.frame(-6.4,15.5,Math.atan2(-3.3,15))(paving,0,second+.25,0,2.4,.14,15);
    // Great pyramid.
    const cz=-37.6,n=k.detail?11:4,h=6.2,y0=1;
    range(n,i=>{const t=i/n,s=16.2-7.4*t;box(i%2?red:shade,ax,y0+h*(i+.5)/n,cz,s,h/n+.02,s*.96);});
    box(pale,ax,y0+h+.25,cz,9.4,.5,9.2);box(red,ax,y0+h+.7,cz,8.8,.4,8.6);box(shade,ax,y0+h+1.1,cz,1,.6,1);
    // Stair cut between two sloping cheeks.
    range(k.detail?12:4,i=>{const m=k.detail?12:4,t=(i+.5)/m;box(dark,ax,y0+(h-.3)*t/2,cz+8.7-3.9*t-.1,1.5,(h-.3)*t,3.9/m);});
    both(s=>{const u=ax+s*1.45;for(const e of [-1,1])facet(k,pale,[[u+e*.6,y0,cz+9.3],[u+e*.6,y0,cz+4],[u+e*.6,y0+h+.3,cz+4],[u+e*.6,y0+h+.3,cz+4.9]],[e,0,0]);facet(k,pale,[[u-.6,y0,cz+9.3],[u+.6,y0,cz+9.3],[u+.6,y0+h+.3,cz+4.9],[u-.6,y0+h+.3,cz+4.9]],[0,.6,1]);facet(k,ledge,[[u-.6,y0+h+.3,cz+4.9],[u+.6,y0+h+.3,cz+4.9],[u+.6,y0+h+.3,cz+4],[u-.6,y0+h+.3,cz+4]]);});
    // Small shrine, relief slabs, obelisk and giant statues in front.
    box(red,ax-6.4,2,-25.5,3.6,2,4.6);box(pale,ax-6.4,3.7,-25.5,2.8,1.6,3.2);box(shade,ax-6.4,4.8,-25.5,2,.7,2.2);box(dark,ax-6.4,2.9,-23.15,.7,1.4,.2);
    box(red,ax+7,1.5,-25,5,1,7);k.shape(ratna,pale,ax+7.6,2,-26.4,1.8,3.8,1.2);box(pale,ax+6,3,-22.2,.7,2.2,.6);
    range(4,i=>{box(pale,ax-14.5-i%2*.4,2,-27+i*3.4,.5,2,2.6);box(pale,ax+13,2,-28+i*3.6,.5,2,2.6);});
    both(s=>{const u=ax+s*3.4;box(shade,u,1.3,-19,1.4,.6,1.4);k.shape(rock,red,u,2.6,-19,1.5,2.2,1.3);k.shape(rock,red,u,3.8,-18.9,1.1,1.1,1.1);box(red,u,2.3,-18.2,.4,1.6,.4);});
    range(3,i=>{k.shape(rock,shade,ax+(i-1)*2.1,1.5,-27.6,2.2,.9,1.9);k.shape(drum,pale,ax+(i-1)*2.1,1.95,-27.6,1.7,.24,1.7);});
    // Paduraksa gate on the first terrace, seen from the west.
    const gz=45;range(4,i=>both(s=>low.box(i%2?pale:red,gx+s*(2.3-i*.12),.6+i*1,gz,2.7-i*.42,1.02,4.4-i*.4)));
    low.box(shade,gx,4.4,gz,4,.8,3.2);range(3,i=>low.box(i%2?red:pale,gx,5.05+i*.5,gz,3.4-i*.8,.5,2.9-i*.5));low.box(dark,gx,2,gz,1.2,3.9,2.6);
    steps(low,wall(gx,gz+2.2,0,2),1.6,4,.8,0,.4);
    // Middle gate ruins and the green lawns.
    both(s=>{middle.box(red,-8+s*2.6,1.2,21,1.8,2.4,2.2);middle.box(pale,-8+s*2.6,2.6,21,1.2,.6,1.5);});
    if(k.detail)for(const [x,z,q] of [[-18,30,6.5],[-20,19,6],[19,-4,7],[20,-50,7],[-18,-54,7],[14,22,6],[8,40,6.5]])k.tree(x,z,q);
  }

  // Candi Cetho: terraces in line up the slope of Lawu, split gates and a cubic shrine.
  function cetho(k){
    const {box}=k,mossy=0x6f6d66,pale=0x8f8b80,lawn=0x7fa04c,step=3.6;
    const levels=[[84,68],[68,46],[46,24],[24,-2],[-2,-22],[-22,-39],[-39,-57],[-57,-71],[-71,-96]];
    const top=v=>{const i=levels.findIndex(([a,b])=>v<=a&&v>=b);return i<0?0:(i+1)*step;};
    levels.forEach(([a,b],i)=>{
      const y=(i+1)*step,l=a-b,z=(a+b)/2;
      box(lawn,0,y-2.6,z,29,5.2,l);box(mossy,0,y-2.4,a,29.4,5.04,1);both(s=>box(mossy,s*14.5,y-2.4,z,.8,5.04,l));
      box(0xa39a87,0,y+.05,z,3,.12,l-1.2);
      // A stair in front of every wall, its lowest step on the terrace below.
      const n=k.detail?12:4,q=6/n;
      range(n,j=>box(pale,0,y-step+(step*(j+1)/n-.4)/2,a+6.4-q*(j+.5),2.8,step*(j+1)/n+.4,q+.02));
      both(s=>facet(k,mossy,[[s*1.5,y-step+.5,a+6.6],[s*2.3,y-step+.5,a+6.6],[s*2.3,y+.5,a+.4],[s*1.5,y+.5,a+.4]]));
      both(s=>facet(k,mossy,[[s*2.3,y-step-.4,a+6.6],[s*2.3,y-step+.5,a+6.6],[s*2.3,y+.5,a+.4],[s*2.3,y-step-.4,a+.4]],[s,0,0]));
    });
    // Split gate: each half is a stepped blade with a sheer inner face.
    const split=(v,h,g)=>both(s=>{const y=top(v-1),n=k.detail?8:4;box(mossy,s*(g+1.5),y+h*.06,v,3.2,h*.12,3);range(n,i=>{const t=i/n,w=2.7*(1-t)**.8+.3,q=h*.88/n;box(i%2?pale:mossy,s*(g+w/2),y+h*.12+q*(i+.5),v,w,q+.01,2.2*(1-t*.7));if(k.detail&&i<7)box(mossy,s*(g+w+.05),y+h*.12+q*(i+.95),v,.4,.5,.5);});});
    split(82.6,8.2,1.25);split(-23,4.2,1.1);split(-40.4,4.6,1.1);split(-58,4,1);split(-72,4,1);
    const pavilion=(x,z,w,d,h=3,r=3.4)=>{const y=top(z);box(pale,x,y+.4,z,w-.4,.8,d-.4);for(const a of [-1,1])for(const b of k.detail?[-1,0,1]:[-1,1])box(0x6a4630,x+a*(w/2-.9),y+.8+h/2,z+b*(d/2-.9),.24,h,.24);hipped(k,x,z,w,d,y+h+.8,.9,0x4d4a4a,{over:.5,cut:.3,eave:0x6a4630});hipped(k,x,z,w*.74,d*.76,y+h+1.7,r,0x4d4a4a,{over:.1,eave:0x6a4630});};
    both(s=>{pavilion(s*8.2,-28,7,7.4,2.8,2.8);pavilion(s*8.2,-46,7.8,10,3,3);pavilion(s*10,-62,4.6,5.6,2.6,2);pavilion(s*10,-74,4.4,4.2,2.6,1.8);pavilion(s*11,76,6,6,2.6,2.4);k.shape(rock,mossy,s*3.4,top(-19)+1,-19,1.3,2,1.3);k.shape(rock,mossy,s*3.4,top(-19)+2.1,-19,.9,.9,.9);});
    pavilion(-9,30,6.8,7);
    // Stone turtle, disc and triangle laid on the ground.
    const y=top(10);range(12,i=>{const a=i*pi/6;box(mossy,Math.sin(a)*3.2,y+.25,10+Math.cos(a)*3.2,1.7,.5,1.5);});k.shape(drum,pale,0,y+.3,10,4,.6,4);k.shape(rock,mossy,0,y+.4,14.6,1.8,.9,2.2);for(const a of [-1,1])for(const b of [-1,1])k.shape(rock,mossy,a*3.6,y+.3,10+b*3,2,.7,1.4);
    k.shape(wedge,pale,0,y+.35,17.6,3.4,.7,3.4,pi);
    // Main shrine: a truncated pyramid of two stages with a stair.
    const b=9*step;range(6,i=>box(i%2?pale:mossy,0,b+.4+i*.8,-87,12.8-i*.62,.82,12.4-i*.62));box(pale,0,b+5.1,-87,10,.5,9.6);range(3,i=>box(i%2?pale:mossy,0,b+5.7+i*.6,-87,5.6-i*.8,.62,5.4-i*.8));box(mossy,0,b+7.4,-87,1.6,1,1.6);
    range(6,i=>box(pale,0,b+(i+1)*.4,-80.2-i*.42+.9,2,(i+1)*.8,.44));both(s=>box(mossy,s*1.5,b+2,-80.2,.8,4,2.6));
    if(k.detail)for(const [x,z] of [[13,60],[-13,58],[-13,40],[12.5,36],[13,4],[-13,0],[12.8,-12],[-13,-90],[13,-90]]){const h=5.5;box(0x5a4632,x,top(z)+h*.2,z,.4,h*.4,.4);k.shape(cone,0x3f6e3c,x,top(z)+h*.62,z,2.6,h*.85,2.6);}
  }

  return [
    {group,id:'candiSukuh',base:1175.7,name:'Candi Sukuh',kind:'culture',h:9,pad:1,draw:sukuh,view:{zoom:66,bearing:-64,pitch:22}},
    {group,id:'candiCetho',base:1452,name:'Candi Cetho',alias:['Candi Ceto'],kind:'culture',h:41,pad:1,draw:cetho,view:{zoom:100,bearing:-72,pitch:26}}
  ];
}
