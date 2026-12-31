import { sign } from '../../../src/models/bsd-landmarks.js';
import { grow } from '../../../src/models/state-companies/kit.js';
import { facet, hipped, pitched, round, row, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    gedongSongo:[387911,113053,-1.828,30,30,10,[[-14,-14,14,-14,14,14,-14,14]]],
    museumAmbarawa:[394678.15,119850.72,.1737,93,25.5,14.5,[[46.5,12.7,46.5,-12.7,-46.5,-12.7,-46.5,12.7]]]
  };
}

export function rows({ group, pi, white, dark, red, deep, black, cone, spike, leaf, disc, bell, bellFar, turned, around, plain, stair, courses, site, tube, barrel, warm, sand1 }){
  function tower(k,x,z,w,h,yaw,{tiers=3,top=true}={}){
    const t=turned(k,x,z,yaw),b=t.box,s=w/2,a=h*.17,c=a+h*.3;
    let y=courses(t,-3,[[w*2.05,w*2.05,3.12,0x7d7565],[w*1.75,w*1.75,a*.34],[w*1.68,w*1.68,a*.14,sand1],[w*1.58,w*1.58,a*.3],[w*1.66,w*1.66,a*.18,sand1],[w*1.22,w*1.22,a*.2],[w*1.12,w*1.12,a*.2,sand1]]);
    const f=y;y=courses(t,y,[[w,w,c-y,0x91866f]]);
    around(t,4,q=>{
      for(const u of [-.44,-.2,.2,.44])q.box(sand1,u*w,(f+c)/2,s,w*.1,c-f,.18);
      q.box(deep,0,(f+c)/2-.1,s,w*.2,(c-f)*.62,.24);q.box(sand1,0,f+(c-f)*.86,s+.06,w*.3,.24,.26);
    });
    let r=w;
    for(let i=0;i<=tiers;i++){
      const step=(h*.92-c)/3.6*(1-i*.05);
      if(i){const g=y;y=courses(t,y,[[r*.92,r*.92,step*.55]]);around(t,4,q=>{q.box(warm,0,g+step*.32,r*.46,r*.3,step*.6,.3);q.box(deep,0,g+step*.26,r*.46+.16,r*.13,step*.36,.06);});}
      y=courses(t,y,[[r*1.06,r*1.06,step*.13,sand1],[r*1.2,r*1.2,step*.17],[r*1.1,r*1.1,step*.11,sand1]]);
      if(i<tiers)for(const u of [-1,1])for(const v of [-1,1]){const e=r*.47;tube(t,warm,u*e,v*e,y,y+step*.36,r*.1,r*.09,4);t.shape(k.detail?bell:bellFar,0x7a705f,u*e,y+step*.36,v*e,r*.2,step*.4,r*.2);}
      if(i<tiers)around(t,4,q=>q.shape(spike,sand1,0,y+step*.14,r*.5,r*.42,step*.34,.4));
      r*=.76;
    }
    if(top&&tiers>2){y=courses(t,y,[[r*.8,r*.8,h*.03],[r*.95,r*.95,h*.015,sand1]]);t.shape(k.detail?bell:bellFar,warm,0,y,0,r*.7,h-y,r*.7);}
    // Porch with a gabled front, doorway and winged steps.
    const d=w*.3,m=w*.42,o=s+d;
    b(0x91866f,0,f+(c-f)*.44,s+d/2,m,(c-f)*.88,d);b(sand1,0,f+(c-f)*.9,s+d/2,m*1.24,.24,d*1.3);
    t.shape(spike,warm,0,f+(c-f)*.9+h*.05,s+d*.6,m*1.5,h*.1,d*1.6);
    b(black,0,f+(c-f)*.36,o+.02,m*.42,(c-f)*.7,.1);
    stair(t,0,o,m*.7,k.detail?6:3,f,k.detail?w*.075:w*.15);
    for(const u of [-1,1])b(sand1,u*m*.45,f*.42,o+w*.2,.26,f*.84,w*.42);
  }

  function songo(k,p){
    const flat=k.detail?k:turned(k,0,0),ground=(x,z)=>k.ground(x,z),grass=0x66783a,wall0=0x7d7565;
    const ruin=(x,y,z,w)=>{for(let i=0;i<4;i++)flat.box(i%2?sand1:warm,x+(i-1.5)*w*.12,y+.25+i*.32,z+(i%2-.5)*w*.12,w*(1-i*.2),.5+i*.3,w*(.85-i*.18));};
    const foot=Math.min(...p.path.map(v=>ground(v.x,v.y)),0)-1.5;
    plain(flat,grow(p.path,-.2),foot,-.02,wall0,grass);plain(flat,grow(p.path,1.3),foot,-1.3,wall0,grass);
    tower(flat,.8,-4.9,4,10,0);tower(flat,-6.2,-5.1,2.9,7.2,0);
    // The long low cell of Semar looks back at the main temple.
    const q=turned(flat,3,7,pi);
    courses(q,-3,[[4.6,3.7,3.4],[4.2,3.3,.25,sand1],[3.6,2.7,.2],[3.3,2.4,1.35,0x91866f],[3.7,2.8,.2,sand1],[4,3.1,.2]]);
    hipped(q,0,0,3.7,2.8,2.7,1,warm,{over:.1,cut:.75,eave:sand1});q.box(black,0,1.5,1.24,.8,1.2,.08);
    ruin(-6.4,-.1,7.6,3);
    // Other terraces, each on its own height, held by a low wall of stone.
    const terrace=(key,draw)=>{
      const path=p.parts[key],x=(path[0].x+path[2].x)/2,z=(path[0].y+path[2].y)/2,y=Math.max(...path.map(v=>ground((v.x+x)/2,(v.y+z)/2)));
      const low=Math.min(...path.map(v=>ground(v.x,v.y)),y)-1.5;
      plain(k,grow(path,-.3),low,y,wall0,grass);
      draw(turned({...flat,small:true},x,z,0,y));
    };
    terrace('songo2',t=>{tower(t,0,-1,4,9,0);t.box(warm,0,.4,7.4,4.2,1.1,2.6);t.box(sand1,0,1,7.4,3.6,.24,2);});
    terrace('songo4',t=>{tower(t,2,-3,4,8.6,0);for(const [x,z,w] of [[-7,-6,3.4],[-7,1,2.8],[-6,7.6,3],[1.6,8.4,3.2],[8.6,5,2.8],[9,-6,2.4]]){t.box(warm,x,.4,z,w,.9,w);t.box(sand1,x,.95,z,w*.8,.3,w*.8);t.box(warm,x+.2,1.4,z,w*.45,.8,w*.4);}});
    terrace('songo5',t=>{tower(t,0,-2,3.9,8.4,0);for(const x of [-6.6,6.8])t.box(warm,x,.4,3,3,.9,3.4);});
    terrace('songo1',t=>tower(t,0,-1,4.4,8.4,0,{tiers:2,top:false}));
    // Pines of the Ungaran slope between the terraces.
    for(let i=0;i<(k.detail?150:50);i++){
      const x=-40+(i*137%430),z=-250+(i*89%430),clear=[[0,0],[93,-79],[34,212],[251,200]].every(([a,b])=>Math.hypot(x-a,z-b)>(a?24:46)),y=ground(x,z),h=9+i%5;
      if(!clear||x+z>330||z<-210&&x>330)continue;
      k.box(0x5d4334,x,y+h*.2,z,.6,h*.5,.6);
      for(const [r,e,c] of k.detail?[[.42,.5,0x3f6440],[.3,.74,0x4f7848]]:[[.4,.62,0x466c43]])k.shape(cone,c,x,y+h*e,z,h*r,h*.52,h*r);
    }
  }

  // Steam engine along local x, chimney at +x, with its tender behind.
  function steamer(k,x,z,yaw=0,tender=true){
    const t=turned(k,x,z,yaw,.35),b=t.box,coal=0x23262a,r=[-1,1];
    for(const s of r)b(0x5d5a55,tender?-2.2:0,-.12,s*.55,tender?14:9,.16,.14);
    b(coal,0,1.2,0,8.4,.4,1.9);t.shape(barrel,coal,1.1,2.25,0,5.6,1.75,1.75);t.shape(barrel,0x34383c,3.95,2.25,0,.3,1.5,1.5);
    tube(t,coal,3.1,0,3,4.3,.26,.2,10);tube(t,coal,3.1,0,4.3,4.75,.24,.48,10);
    for(const u of [.2,1.7])t.shape(leaf,coal,u,3.2,0,.95,1.1,.95);
    b(coal,-2.7,2.7,0,2,2.6,2.3);b(0x3a3f44,-2.8,4.1,0,2.9,.2,2.7);for(const s of r)b(0xb9c7c8,-2.6,3.2,s*1.17,1,.8,.06);
    b(red,4.35,1.05,0,.3,.75,2.3);for(const s of r)t.shape(disc,0x4a4f54,4.6,1.1,s*.7,.4,.4,.3,pi/2);
    t.shape(leaf,0xf4e8b5,4.05,3.4,0,.45,.45,.45);b(white,4.13,2.65,0,.06,.32,1);
    for(const s of r){
      for(const u of [-2.4,-1,.4])t.shape(disc,0x9b2b25,u,.72,s*.8,1.35,1.35,.22);
      t.shape(disc,0x3a3f44,2.7,.45,s*.8,.85,.85,.2);t.shape(barrel,coal,2.8,1.1,s*1.05,1.3,.75,.65);t.box(0xc8ccc9,-.2,.75,s*.98,3.4,.16,.1);
    }
    if(!tender)return;
    b(coal,-6.4,1.9,0,4.2,1.9,2.2);b(0x15171a,-6.2,2.95,0,3,.4,1.6);
    for(const s of r)for(const u of [-7.6,-5.2])t.shape(disc,0x3a3f44,u,.45,s*.8,.9,.9,.2);
  }

  // Ambarawa, the station of Willem I: a wide iron roof over the platforms with a
  // raised strip of light under the ridge, seen from the forecourt at its east end.
  function ambarawa(k,p){
    const {box}=k,d=k.detail,tin=0x9aa3a3,rusty=0x9a8272,blue=0x8ea6b5,iron=0x6f8896,c=k.frame(46.4,0,pi/2);
    // Two slopes on each side, then the ridge cap.
    const y=v=>12.4-(Math.abs(v)/13.6)*6.4,L=47;
    for(const s of [-1,1]){
      for(const [a,b,h,q] of [[0,7.4,.5,tin],[7,13.6,0,s>0?rusty:tin]]){
        const w=[[-L,y(a)+h,s*a],[L,y(a)+h,s*a],[L,y(b)+h,s*b],[-L,y(b)+h,s*b]];
        facet(k,q,w);facet(k,0x65706f,w.map(([x,e,z])=>[x,e-.22,z]),[0,-1,0]);
      }
      box(iron,0,5.9,s*13.5,94,.3,.24);
      const m=d?11:5;
      for(let i=0;i<=m;i++)for(const v of [5.4,12.4]){
        const x=-45+i*90/m;box(iron,x,y(v)/2,s*v,.32,y(v),.32);
        if(d)for(const e of [-1,1])k.beam(iron,[x,y(v)-2,s*v],[x+e*2.2,y(v)-.3,s*v],.09);
      }
      if(d)for(let i=0;i<=11;i++)k.beam(iron,[-45+i*8.18,5.7,s*13],[-45+i*8.18,y(0)-.4,0],.1);
    }
    box(0x7f8887,0,13.1,0,90,.8,2.6);box(tin,0,13.7,0,91,.3,3.6);
    for(const [x,o] of [[46.4,1],[-46.4,-1]]){
      // Glazed band between the roof and the corrugated gable.
      const e=(h,q,z,g)=>facet(k,q,[[x+g*o,h[0],-13.2],[x+g*o,h[0],13.2],[x+g*o,h[1],13.2],[x+g*o,h[2],0],[x+g*o,h[1],-13.2]],[o*z,0,0]);
      for(const s of [1,-1]){e([5.4,5.9,12],dark,s,0);e([4.6,5,9.7],blue,s,.1);}
      if(d)for(let i=-8;i<=8;i++)if(i%8)box(iron,x+.14*o,(y(i*1.5)+y(i*1.5)-2.3)/2,i*1.5,.1,2.1,.14);
      box(iron,x,4.7,0,.5,.3,26.6);
    }
    c(0x26292b,0,6.9,.35,6,1.9,.12);c(white,0,6.9,.4,5.7,1.6,.12);
    sign(k,wall(46.8,0,pi/2,6),'AMBARAWA',7.15,.8,'#22262a',.12);
    // Red and white bunting on the porch.
    facet(k,0xc9b99c,[[46.6,5,-5.4],[46.6,5,5.4],[50.2,3.9,5.8],[50.2,3.9,-5.8]]);facet(k,0x8d8069,[[46.6,4.9,-5.4],[46.6,4.9,5.4],[50.2,3.8,5.8],[50.2,3.8,-5.8]],[0,-1,0]);
    for(const s of [-1,1])box(iron,50,1.95,s*5.5,.22,3.9,.22);
    if(d)for(let i=0;i<12;i++)facet(k,i%2?red:0xffffff,[[50.25,3.95,-5.7+i*.95],[50.25,3.95,-4.75+i*.95],[50.25,3.2,-5.22+i*.95]],[1,0,0]);
    // Platform with the two white station buildings of 1907.
    box(0xb98f63,0,.4,-1.4,92,.8,17);box(0xe3dccb,0,.45,7.2,92,.9,.3);
    for(const [x,w] of [[-20,30],[22,26]]){
      box(0xf0ece0,x,2.9,-2,w,4.2,7);box(0x4d5a4c,x,1.4,-2,w+.1,1.2,7.1);box(0x4d5a4c,x,4.9,-2,w+.3,.25,7.3);
      for(const s of [-1,1])row(k,wall(x,-2+s*3.5,s>0?0:pi,w),d?8:4,1.9,1.5,2.4,{color:0x5b3f2c,trim:0x9a4b36});
      row(k,wall(x+w/2,-2,pi/2,7),2,1.9,1.4,2.4,{color:0x5b3f2c,trim:0x9a4b36});
    }
    steamer(k,37,10.2);
    // More engines on the lawn and beneath the long shelter by the street.
    for(const [x,z] of [[88,-2.6],[108,-2.6]]){box(0x8fa35a,x-1,.06,z,18,.12,5);steamer(k,x,z,0,true);}
    const sh=[22,118];box(0xb3b8b4,70,.2,-33,94,.4,6.4);pitched(k,70,-33,95,6.6,4.6,.6,0xb9bfbf,-.008);
    for(let i=0;i<=(d?12:5);i++)for(const s of [-1,1])box(iron,sh[0]+2+i*92/(d?12:5),2.4,-33+s*2.7,.2,4.6,.2);
    for(let i=0;i<4;i++)steamer(k,38+i*23,-33,.0,i%2>0);
    // Turntable in the west and the engine shed in the south.
    const v=p.parts.ambTable,tx=(v[0].x+v[1].x)/2,tz=(v[0].y+v[2].y)/2;
    tube(k,0xb7ad97,tx,tz,0,.3,8.4,8.4,28);tube(k,0x8d8577,tx,tz,.3,.45,6.6,6.6,28);box(iron,tx,.8,tz,13,.6,1.8);
    const q=turned(k,42.8,38.6,-.125);
    q.box(0xe9e9e2,0,3,0,23,6,22);pitched(q,0,0,24,24,6,4.2,0x9c8a7c);
    for(const s of [-1,1]){
      facet(q,0x5f87a8,[[s*11.55,6,-11.5],[s*11.55,6,11.5],[s*11.55,10,0]],[s,0,0]);
      for(const z of [-6,0,6])q.shape(round,dark,s*11.4,0,z,4.4,5.2,.4,s*pi/2);
      row(q,wall(s*11.6,0,s*pi/2,10),3,6.3,2.2,1.7,{color:0xc7d4d6,trim:0xffffff,step:2.6});
    }
  }

  return [
    {group,id:'gedongSongo',base:1370.2,name:'Candi Gedong Songo',alias:['Gedong Songo','Candi Gedongsongo'],kind:'culture',h:13.6,parts:['songo2','songo4','songo5','songo1'],pad:2,draw:songo,view:{zoom:53,bearing:-124,pitch:30}},
    {group,id:'museumAmbarawa',name:'Museum Kereta Api Ambarawa',alias:['Stasiun Ambarawa','Museum Kereta Ambarawa'],kind:'culture',h:14.5,parts:['ambDepot','ambTable','ambLawn','ambShed'],pad:3,draw:site(ambarawa),view:{zoom:84,bearing:112,pitch:17}}
  ];
}
