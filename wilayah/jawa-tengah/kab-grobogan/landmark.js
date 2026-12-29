import { facet } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    bledugKuwu:[474350,103535,0,240,120,10,[Array.from({length:24},(_,i)=>[120*Math.cos(i*Math.PI/12),60*Math.sin(i*Math.PI/12)]).flat()]]
  };
}

export function rows({ group, pi, wood, puff, rock, lump }){
  function kuwu(k){
    const mud=0x6a6963,wet=0x4b4c49,crust=0xa39f92,n=k.detail?72:24;
    const blot=(x,z,a,b,y,c,rough,seed)=>{
      const r=i=>{const t=i*2*pi/n;return 1+rough*(Math.sin(t*3+seed)*.5+Math.sin(t*7+seed*2)*.3+Math.sin(t*13+seed*3)*.2);},q=(i,h,g=1)=>{const t=i*2*pi/n;return [x+a*r(i)*g*Math.cos(t),h,z+b*r(i)*g*Math.sin(t)];};
      for(let i=0;i<n;i++){facet(k,c,[[x,y,z],q(i,y),q(i+1,y)]);facet(k,c,[q(i,y),q(i+1,y),q(i+1,Math.max(.02,y-.3),1.012),q(i,Math.max(.02,y-.3),1.012)],[0,1,0]);}
    };
    blot(0,0,112,55,.15,0x8d897c,.07,1);
    for(const [x,z,s,seed] of [[45,0,1,2],[-70,2,.62,5]]){
      let y=.3;
      for(const [r,c] of [[52,0x827f74],[49,crust],[46.5,0x7f7c72],[44,crust],[41,0x88857a],[38.5,crust],[35,mud],[30,0x5a5a55],[21,wet]]){blot(x,z,r*s,r*s*.98,y,c,r>31?.045:.02,seed+r);y+=.15;}
    }
    // Cracked plates of old mud around the craters.
    if(k.detail)for(let i=0;i<150;i++){
      const a=i*2.4,t=.55+.42*((i*.618)%1),x=108*t*Math.cos(a),z=52*t*Math.sin(a);
      if(Math.hypot(x-45,z)<54||Math.hypot(x+70,z-2)<34)continue;
      k.shape(rock,i%3?crust:0x6f6d65,x,.2,z,2.4+i%4,.3,1.2+i%3*.6,a);
    }
    // The large bubble, torn open over a ball of steam.
    const top=1.4,x=45;
    k.shape(lump,mud,x,top,0,15,4.8,15);k.shape(lump,wet,x+.6,top-.6,.5,20,1.8,19);
    for(const [u,y,v,s] of [[0,5.2,0,9.4],[-1.8,7,1,6],[2,7.4,-.6,5.6],[.3,8.6,.4,4.4],[8.5,2.6,-1.5,6],[11.5,2.2,-2.5,5],[7.6,4.2,-2,4.6],[13.6,1.8,-2,3.2]])k.shape(puff,0xf0f1ef,x+u,top+y,v,s,s*.9,s);
    const m=k.detail?54:14;
    for(let i=0;i<m;i++){
      const a=i*2.399,h=(i+.5)/m,r=4.7*Math.sqrt(1-(h*.86)**2)+.35,s=.4+Math.abs(Math.sin(i*127.1)*438.5%1)**3*2.2;
      k.shape(rock,i%4?0x3c3b38:mud,x+Math.cos(a)*r,top+3.6+h*6+s*.3,Math.sin(a)*r,s*1.3,s*.9,s,a);
    }
    // The other crater: a closed dome, and two small ones.
    k.shape(lump,mud,-70,1.4,2,9,3.7,9);k.shape(lump,wet,-70,1.1,2,12,1.2,12);
    k.shape(lump,0x77756e,-62,1.2,-4,3,1,3);k.shape(lump,0x77756e,32,1.2,9,4,1.3,4);
    // Salt makers: split bamboo with brine, and their blue awnings.
    if(k.detail)for(let i=0;i<5;i++){
      const f=k.frame(-24+i*13,-46+(i%2)*3-Math.abs(i-2)*-1.5,.2*i);
      for(let j=0;j<6;j++)f(j%2?0xd9cfb0:0xf2f0e6,j*.8,.8,0,.3,.14,4);
      for(const s of [-1,1])f(wood,2,.55,s*1.7,5,.12,.12);
      if(i%2){f(0x2f62b0,-2.2,2.2,0,2.6,.1,2.6);for(const s of [-1,1])f(wood,-2.2+s*1.2,1.2,1.2,.1,2.1,.1);}
    }
  }

  return [
    {group,id:'bledugKuwu',name:'Bledug Kuwu',kind:'landmark',h:12.5,pad:2,draw:kuwu,view:{zoom:120,bearing:15,pitch:18}}
  ];
}
