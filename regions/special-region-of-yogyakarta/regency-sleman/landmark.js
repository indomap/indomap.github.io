import { at } from '../../../src/models/bsd-landmarks.js';

export function plans(){
  return {
    prambanan:[404639.5,173640.5,1.5826,186,180,47,[[-93,-80,93,-80,93,100,-93,100]]],
    ratuBoko:[404314.9,175562.1,-1.5992,60,42,9,[[-30,-15,30,-15,30,14.5,5.5,14.5,5.5,26,-5.5,26,-5.5,14.5,-30,14.5]]]
  };
}

export function rows({ group, pi, dark, stone, ledge, deep, ratna, range, both, cross, plinth, chance }){
  // Hindu temple: moulded foot, two-storey cella, shrinking storeys full of ratna.
  function drawTemple(k,x,z,{h,foot,f,w,body,n,doors=1,yaw=0}){
    const far=!k.detail,top=h*.87,N=far?w>10?5:w>5?4:2:n;
    cross(k,stone,x,0,z,foot,f*.8);cross(k,ledge,x,f*.8,z,foot*1.02,f*.2);
    if(!far){
      cross(k,ledge,x,0,z,foot*1.03,f*.18);
      // Parapet with small ratna around the terrace.
      if(foot>12)range(4,i=>{const g=k.frame(x,z,i*pi/2),r=foot*.49,s=foot/32;both(e=>{g(stone,e*foot*.165,f+s*.8,r,foot*.21,s*1.6,s*.8);g(stone,e*foot*.34,f+s*.8,foot*.39,foot*.12,s*1.6,s*.8);
        for(const [u,v] of foot>25?[[.09,.49],[.17,.49],[.25,.49],[.34,.4],[.39,.39]]:foot>16?[[.1,.49],[.25,.49],[.39,.39]]:[[.12,.49],[.39,.39]]){const [a,b]=at({x,z,yaw:i*pi/2},e*foot*u,foot*v);k.shape(ratna,ledge,a,f+s*1.5,b,s*1.9,s*2.9,s*1.9);}});});
    }
    const b=body-f,s=w/17;
    if(far)cross(k,stone,x,f,z,w,b);else{
    cross(k,ledge,x,f,z,w*1.12,b*.12);cross(k,stone,x,f+b*.12,z,w,b*.4);cross(k,ledge,x,f+b*.5,z,w*1.07,b*.06);cross(k,stone,x,f+b*.56,z,w*.98,b*.36);cross(k,ledge,x,f+b*.92,z,w*1.1,b*.08);}
    if(!far&&w>10)range(4,i=>{const g=k.frame(x,z,i*pi/2);both(e=>{g(deep,e*w*.19,f+b*.32,w*.5,w*.075,b*.24,.3);g(deep,e*w*.19,f+b*.74,w*.49,w*.075,b*.2,.3);});});
    range(4,i=>{
      if(far?i||w<10:i&&w<5)return;
      const g=k.frame(x,z,i*pi/2),real=i%4===0||doors>1,r=w*.5;
      g(stone,0,f+b*.24,r+w*.06,w*.27,b*.48,w*.14);g(ledge,0,f+b*.5,r+w*.06,w*.31,b*.05,w*.18);g(dark,0,f+b*.2,r+w*.12,w*.11,b*.34,w*.05);
      if(!far){const [a,c]=at({x,z,yaw:i*pi/2},0,r+w*.06);k.shape(ratna,stone,a,f+b*.52,c,w*.2,b*.32,w*.14,i*pi/2);}
      if(real){const m=far?3:7,l=f*1.05;range(m,j=>g(ledge,0,f*(j+.5)/m/1,foot*.5+(1-(j+.5)/m)*l-l/m,w*.15+.9*s,f/m+.05,l/m*2));both(e=>g(stone,e*(w*.12+.6*s),f*.42,foot*.5+l*.36,.5*s+.2,f*.84,l*.75));}
    });
    range(N,i=>{
      const t=i/N,u=(i+1)/N,y0=body+(top-body)*(1-(1-t)**1.2),y1=body+(top-body)*(1-(1-u)**1.2),v=w*(1-.77*t**1.08),q=y1-y0;
      if(far){cross(k,i%2?ledge:stone,x,y0,z,v*1.04,q);return;}
      cross(k,ledge,x,y0,z,v*1.04,q*.16);cross(k,stone,x,y0+q*.16,z,v*.86,q*.66);cross(k,ledge,x,y0+q*.8,z,v*.95,q*.2);
      range(4,j=>{for(const [a,b] of [[.42,.42],...(w>8?[[0,.52]]:[]),...(w>10&&v>5?[[.24,.52],[-.24,.52]]:[])]){const [m,o]=at({x,z,yaw:j*pi/2},v*a,v*b*.97);k.shape(ratna,i%2?stone:ledge,m,y0+q*.12,o,v*.13+.12,q*(a?.95:1.15),v*.13+.12);}});
    });
    cross(k,ledge,x,top,z,w*.24,h*.012);k.shape(ratna,stone,x,top,z,w*.24,h*.13,w*.24);
  }

  // Trees and low courtyard wall with four gates.
  function court(k,a,b,h,gap,side){
    for(const [x,z,l,t] of [[0,b,a,0],[0,-b,a,0],[a,0,b,1],[-a,0,b,1]]){
      const g=k.frame(x,z,t*pi/2),o=t?-side:1.2;
      both(s=>{const n=l-gap-s*o,m=o+s*(gap+n/2);g(stone,m,h/2,0,n,h,1.6);g(ledge,m,h+.1,0,n,.25,2);g(stone,o+s*(gap+.6),h*.9,0,2,h*1.8,2.6);const [u,v]=at({x,z,yaw:t*pi/2},o+s*(gap+.6),0);if(k.detail)k.shape(ratna,ledge,u,h*1.8,v,1.9,h*.9,1.9);});
    }
  }

  function prambanan(k){
    court(k,54.5,54.5,2,2.4,2.8);
    k.box(0xada592,0,.1,0,107,.2,107);
    drawTemple(k,2.6,-15.9,{h:47,foot:32,f:4,w:17.5,body:17,n:7,doors:4});
    for(const u of [39.2,-34.4])drawTemple(k,u,-16.5,{h:33,foot:21.6,f:3,w:12,body:12.5,n:6});
    for(const [u,v,h] of [[1.7,32.6,25],[-35.2,32.8,22],[39.2,33.3,22]])drawTemple({...k,frame:(x,z,a)=>k.frame(x,z,a+pi)},u,v,{h,foot:13.6,f:2.4,w:8.4,body:h*.4,n:5});
    for(const u of [-44.8,46.9])drawTemple(k,u,10.2,{h:16,foot:6.9,f:1.2,w:4.6,body:6.2,n:4});
    if(k.detail)for(const u of [-28,28])for(const v of [-46,44])k.tree(u*1.6,v,7);
    // 224 lesser temples in four squares. Few stand again, most are plinths.
    range(4,r=>{
      const n=12+2*r,half=61.3+r*11.1;
      range(n,i=>range(4,s=>{
        if(i===n-1)return;
        const [u,v]=at({x:s%2?0:1.2,z:s%2?2.8:0,yaw:s*pi/2},(i/(n-1)*2-1)*half,half);
        if(v<-78||Math.abs(u)>90)return;
        const q=chance(i+r*20,s);
        if(!r&&(s===0&&(i===5||i===6||i===10)||s===1&&i===0||s===2&&i===5||s===3&&i===10)){drawTemple(k,u,v,{h:14,foot:6.2,f:1.3,w:4.2,body:6,n:3});return;}
        if(!k.detail){plinth(k,deep,u,v,6,1.4);return;}
        k.box(stone,u,.45,v,6.4,.9,6.4);
        if(q>.25)k.box(deep,u+(q-.5),1.1+q*.7,v-(q-.5),4+q,1+q*1.6,4.6-q);
        if(q>.7)k.box(ledge,u-.6,2.4+q,v+.5,2.2,1.2,1.8);
      }));
    });
  }

  // Ratu Boko: two gates one behind the other, with three and five doorways.
  function boko(k){
    const {box}=k,pale=0x8d8576,moss=0x6f8f4a;
    box(0x9b937f,0,1.1,3.6,16,2.2,20.4);box(moss,-19,0,3.4,22,4,20);box(moss,19,0,3.4,22,4,20);
    both(s=>{box(pale,s*19,.85,13.8,22,3.7,.9);box(pale,s*19,2.1,-6.8,22,4.2,.9);box(moss,s*19,1.75,-11,22,3.5,8);});
    box(0x9b937f,0,1.9,-10.8,16,3.8,8.4);
    const door=(x,z,y,w,h,roofed,d=3)=>{
      both(s=>box(stone,x+s*(w/2+.45),y+h/2,z,.9,h,d));box(ledge,x,y+h+.3,z,w+2.4,.6,d+.5);
      box(pale,x,y+.1,z,w+2.2,.2,d+.4);
      if(roofed){const t=w+1.9;for(const [i,s] of [[0,1],[1,.78],[2,.56],[3,.32]])box(i%2?ledge:stone,x,y+h+.6+i*h*.13+h*.065,z,t*s,h*.13,d*s);k.shape(ratna,ledge,x,y+h*1.1+.6,z,t*.3,h*.34,t*.3);}
    };
    // Outer gate, seen first from the west.
    door(0,9.4,2.2,1.9,4,true);both(s=>door(s*4.3,9.4,2.2,1.4,3.3,true,2.6));
    // Inner gate: the middle doorway has lost its roof.
    door(0,-8.6,3.8,2.7,4.9,false,3.2);both(s=>{door(s*4.5,-8.6,3.8,1.5,3.5,true);door(s*7.6,-8.6,3.8,.95,2.4,true,2.2);});
    const flight=(x,z,w,y0,y1,l)=>{const n=k.detail?9:3,h=y1-y0;range(n,i=>box(ledge,x,y0+h*(i+.5)/n-h/n*.02,z+l*(1-(i+.5)/n),w,h/n+.04,l/n));if(k.detail)range(n,i=>i&&box(deep,x,y0+h*i/n/2,z+l*(1-(i+.5)/n),w,h*i/n,l/n-.04));both(s=>{box(pale,x+s*(w/2+.4),y0+h*.35,z+l*.55,.7,h*.7,l*.9);box(pale,x+s*(w/2+.4),y0+h*.75,z+l*.2,.7,h*.6,l*.4);});};
    flight(0,14,4.4,0,2.2,5);both(s=>flight(s*5.6,13.8,2,0,2.2,4));
    flight(0,-6.5,4,2.2,3.8,3.6);both(s=>flight(s*5,-6.5,1.8,2.2,3.8,3));
    box(0xb3ab98,0,.08,22.5,4.6,.16,7);
    if(k.detail)for(const [x,z] of [[-25,4],[25,0],[-22,-11],[24,-11]])k.tree(x,z,8);
  }

  return [[
    {group,id:'prambanan',name:'Candi Prambanan',alias:['Candi Rara Jonggrang','Candi Siwa'],kind:'culture',h:47.5,pad:4,draw:prambanan,view:{zoom:122,bearing:58,pitch:17}}
  ], [
    {group,id:'ratuBoko',base:197.3,name:'Gapura Ratu Boko',alias:['Keraton Ratu Boko','Kawasan Candi Ratu Boko'],kind:'culture',h:11,pad:2,draw:boko,view:{zoom:42,bearing:-72,pitch:16}}
  ]];
}
