import { mass, rect, walls } from '../../../src/models/state-companies/kit.js';
import { at, shrub, sign, trees } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, round, row, spot, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    balaiCrb:[190647.1,58132.0,1.8620,77.9,43.6,5,[[-19.0,-12.1,-17.9,-1.1,-23.3,-0.5,-23.5,-2.1,-38.9,-0.5,-38.4,6.2,-17.4,4.0,-16.3,14.8,-3.9,16.3,-1.3,19.1,2.1,21.8,5.2,21.3,7.7,18.1,7.5,15.1,17.9,13.3,17.6,11.2,21.7,10.8,20.6,-0.2,38.9,-1.8,37.3,-18.2,24.3,-16.8,25.5,-5.8,20.1,-5.3,19.0,-16.1,5.7,-14.8,3.9,-18.9,0.8,-21.8,-2.9,-21.4,-5.1,-18.1,-6.0,-15.9,-5.9,-13.5]]],
    stasiunCrb:[190393.8,57908.7,1.8550,146.9,31.0,5,[[-73.3,13.1,73.4,3,72.6,-15.5,-72.6,-6.6]]],
    stasiunCrbPeron:[190408.7,58043.1,1.8550,269.9,21.5,5,[[134.7,-10.7,-134.9,5.2,-134.6,10.7,134.9,-5.1]]],
    sitiInggil:[192090,60237,0.05,46,40,6,[[-23,20,23,20,23,-20,-23,-20]]],
    keratonHall:[192118,60440,0.05,52,60,9,[[-26,30,26,30,26,-30,-26,-30]]],
    taqwa:[190709.0,58451.9,-0.2880,65.0,49.5,5,[[24.6,-8.7,24.8,-11.5,18.1,-12.1,19.1,-21.2,-16.2,-24.7,-18.0,-9.9,-19.9,1.7,-19.6,3.7,-32.5,13.8,-29.4,18.7,-22.8,19.3,21.3,24.7,22.4,12.4,29.4,9.5,32.5,-1.2,29.0,-8.2]]],
    taqwaHall:[190723.3,58418.3,-0.2880,59.2,31.4,5,[[-24.2,-14.2,-27.8,-10.5,-29.6,6.5,-20.0,8.0,-20.3,11.5,21.7,15.7,22.7,5.8,28.7,6.3,29.6,-2.7,23.1,-3.3,24.1,-12.6,-2.0,-15.7]]],
    taqwaMinaret:[190691.8,58485.9,-0.2880,13,13,9,[[-6.5,6.5,6.5,6.5,6.5,-6.5,-6.5,-6.5]]],
    sunyaragi:[189062,61345,-0.04,92,46,8,[[-46,23,46,23,46,-23,-46,-23]]],
    bat:[192006.5,59474.9,-1.1370,103.2,137.3,5,[[38.4,18.9,42.5,-3.5,51.6,-52.3,-45.8,-68.6,-50.4,-42.9,-51.6,-14.6,-49.8,15.4,-42.3,65.1,29.2,68.6]]],
    ciptaRasa:[192002.0,60174.1,-0.2880,52.7,42.3,5,[[17.4,21.2,17.7,13.3,25.5,13.5,26.4,-12.9,18.6,-13.2,18.8,-20.2,-15.4,-21.2,-15.6,-16.0,-25.2,-16.3,-26.4,19.9]]]
  };
}

export function rows({ pi, white, brick, clay, shingle, pane, dark, teak, spire, rock, drum, onion, crb }){
  // City hall of 1927: white blocks that step up to the middle, a round porch and
  // two square towers with golden shrimps, the sign of the city.
  function drawCityHall(k,p){
    mass(k,p.path,0,8.6,{style:'plain',wall:white,roof:0x8fa9a0,parapet:.9});
    walls(p.path,(a,b,len,x,z,yaw)=>{
      if(len<7)return;
      const f=wall(x,z,yaw,len),n=Math.max(2,Math.round(len/3.4));
      row(k,f,n,1.2,1.5,2.3,{color:pane,trim:white,step:(len-1.4)/n});row(k,f,n,5,1.5,2.2,{color:pane,trim:white,step:(len-1.4)/n});
    });
    mass(k,rect(1,0,27,25),0,12.6,{style:'plain',wall:white,roof:0x5fa798,parapet:1});
    row(k,wall(1,12.5,0,27),7,9.4,1.6,2.1,{color:pane,trim:white,step:3.3});
    for(const s of [-1,1]){
      const u=1+s*10.8;
      k.box(white,u,8,11.4,5.4,16,5.4);k.box(white,u,16.7,11.4,3.8,1.4,3.8);
      row(k,wall(u,14.1,0,5),3,2,.8,12,{color:pane,step:1.4});
      // Four shrimps climb each tower.
      for(const [a,b] of [[-1.9,0],[1.9,0],[0,1.9],[0,-1.9]]){k.beam(0xd8a83a,[u+a*1.4,15.9,11.4+b*1.4],[u+a*.5,18.7,11.4+b*.5],.42);if(k.detail)k.beam(0xd8a83a,[u+a*1.4,15.9,11.4+b*1.4],[u+a*1.9,17.1,11.4+b*1.9],.2);}
    }
    k.shape(drum,white,3,2.4,17,10,4.8,9);k.shape(drum,0x8fa9a0,3,5,17,10.8,.5,9.8);
    row(k,wall(3,21.7,0,8),3,.4,1.7,3.6,{color:dark,step:2.4});
    sign(k,wall(1,12.5,0,20),'BALAI KOTA',7.6,1,'#3a3a34',.35);
    for(const u of [-28,-14,16,30])shrub(k,u,0,24,2.8);
  }

  // Station of 1912 with two towers. The platforms and their roofs lie behind it.
  function stasiun(k,p){
    const clay=0x765348;
    mass(k,rect(0,1.5,118,13),0,6.4,{style:'plain',wall:white,roof:clay,parapet:0});
    for(const s of [-1,1]){hipped(k,s*37,1.5,44,13,6.4,4.6,clay,{over:1.1});row(k,wall(s*37,8,0,42),9,.6,2.2,4.2,{geo:round,color:pane,trim:white,step:4.4});}
    // Middle hall with a large arched window between the towers.
    mass(k,rect(0,2.5,30,17),0,11,{style:'plain',wall:white,roof:clay,parapet:0});
    pitched(k,0,2.5,19,30,11,6,clay,pi/2);
    facet(k,white,[[-15,11,11],[15,11,11],[0,16.6,11]],[0,0,1]);
    row(k,wall(0,11,0,26),3,.3,4.2,4.6,{geo:round,color:pane,trim:0xe3dccb,step:6.4});
    row(k,wall(0,11,0,26),1,6.6,10,6.4,{geo:round,color:pane,trim:0xe3dccb});
    sign(k,wall(0,11,0,26),'CIREBON',5.7,1.3,'#26323a',.4);
    for(const s of [-1,1]){
      k.box(white,s*17.4,8,7.4,7,16,7);k.box(0xe3dccb,s*17.4,16.2,7.4,7.7,.5,7.7);
      row(k,wall(s*17.4,10.9,0,7),2,11.6,1.3,3,{geo:round,color:pane,step:2.6});row(k,wall(s*17.4,10.9,0,7),1,1,2,4,{geo:round,color:pane});
      k.shape(spire,clay,s*17.4,19.2,7.4,8.6,5.6,8.6);k.box(0xd9b24a,s*17.4,22.6,7.4,.2,1.8,.2);
      sign(k,wall(s*17.4,10.9,0,7),s<0?'KAARTJES':'BAGAGE',9.8,.8,'#26323a',.3);
    }
    // Glass porch along the drive, taxi lane and the wide roof over the platforms.
    k.box(0x9db8bf,0,4.6,14.6,74,.22,5.4);for(let i=-6;i<=6;i++)k.box(white,i*6,2.3,17,.3,4.6,.3);
    pitched(k,-4,-17,82,24,7.4,3,0xc9c2b2);
    for(let i=-4;i<=4;i++)for(const s of [-1,1])k.box(0x8b9499,i*9.4-4,3.7,-17+s*8,.5,7.4,.5);
    k.box(0xc9c6bd,-4,.55,-16.5,140,1,9);
    // The other platforms run on for 270 m on slim posts.
    const far=spot(p,190408.7,58043.1,1.855+.0588),part=(u,y,v,w,h,d,c)=>{const [x,z]=at(far,u,v);k.frame(x,z,far.yaw)(c,0,y,0,w,h,d);};
    for(const v of [-5.5,5.5]){part(0,.55,v,262,1,6,0xc9c6bd);part(0,5.6,v,230,.35,7.4,0xb9bfc0);part(0,6,v,230,.5,1,0x9aa2a5);for(let i=-9;i<=9;i++)part(i*12,3.2,v,.35,4.8,.35,0x7d878c);}
    if(k.detail)for(let i=0;i<9;i++)k.tree((i-4)*15,24,5.5+i%2);
  }

  // Sultan's palace: the terrace of red brick with five open halls, and the
  // white palace with its broad tiled roof further south.
  function keraton(k,p){
    mass(k,rect(0,0,46,40),0,1.1,{style:'plain',wall:brick,roof:0xb9a88d,parapet:0});
    const wallRun=(x0,z0,x1,z1)=>{
      const len=Math.hypot(x1-x0,z1-z0),yaw=Math.atan2(z0-z1,x1-x0),g=k.frame((x0+x1)/2,(z0+z1)/2,yaw);
      g(brick,0,1.9,0,len,3.8,.9);g(0x8a3a25,0,3.9,0,len+.3,.35,1.3);
      const n=Math.max(1,Math.round(len/5.5));for(let i=0;i<=n;i++){const u=(i/n-.5)*len;g(brick,u,2.4,0,1.5,4.8,1.5);g(0x8a3a25,u,5,0,1.1,.7,1.1);}
    };
    wallRun(-23,-20,-4,-20);wallRun(4,-20,23,-20);wallRun(-23,20,-4,20);wallRun(4,20,23,20);wallRun(-23,-20,-23,20);wallRun(23,-20,23,20);
    // Split gates without a roof, stepped like those of Majapahit.
    for(const z of [-20,20])for(const s of [-1,1])for(let i=0;i<5;i++)k.box(i%2?0x8a3a25:brick,s*(4.4+i*.42),1.1+i*1.5,z,3-i*.5,1.55,2.6-i*.3);
    const joglo=(x,z,w,d,h,peak)=>{
      k.box(0xc9b391,x,1.3,z,w,.4,d);
      const n=w>9?4:2;for(let i=0;i<n;i++)for(const s of [-1,1])k.box(teak,x+(i/(n-1)-.5)*(w-1.6),h/2+1.2,z+s*(d/2-.8),.34,h,.34);
      hipped(k,x,z,w,d,h+1.2,1.6,shingle,{over:1,cut:.55,eave:teak});hipped(k,x,z,w*.52,d*.52,h+2.6,peak,shingle,{over:.2,eave:teak});
    };
    joglo(0,3,13,13,4,3.6);joglo(-14,3,8,9,3.4,2.4);joglo(14,3,8,9,3.4,2.4);joglo(-13,-11,7,7,3,2);joglo(13,-11,7,7,3,2);
    // The palace lies two hundred metres behind the terrace.
    const h=spot(p,192118,60440,.05),g=(u,v)=>at(h,u,v),box=(c,u,y,v,a,b,d)=>{const [x,z]=g(u,v);k.box(c,x,y,z,a,b,d);};
    for(const [u,v,w,d,y,r] of [[0,10,44,20,5.4,5],[0,-9,30,19,5.4,6],[0,-23,20,10,4.6,3.4]]){
      const [x,z]=g(u,v);mass(k,rect(x,z,w,d),0,y,{style:'plain',wall:white,roof:clay,parapet:0});hipped(k,x,z,w,d,y,r,clay,{over:1.5});
      row(k,wall(x,z-d/2,pi,w),Math.max(3,Math.round(w/4)),.4,1.7,3.4,{geo:round,color:pane,trim:white});
      row(k,wall(x,z+d/2,0,w),Math.max(3,Math.round(w/4)),.4,1.7,3.4,{geo:round,color:pane,trim:white});
    }
    for(const s of [-1,1]){box(0xf7f5ee,s*3.4,1,-33,2.2,1.4,3.2);box(0xf7f5ee,s*3.4,2.2,-34.2,1.2,1.4,1.2);}
    const [x,z]=g(0,-42);k.shape(drum,0x6f934f,x,.3,z,20,.6,20);trees(k,wall(x,z,0,20),3,6,0,6);
    if(k.detail)for(let i=0;i<8;i++)for(const s of [-1,1])k.tree(s*(30+i%3*5),30+i*20,8+i%3);
  }

  // Great mosque: broad red roofs in two tiers and a tall slender minaret.
  function taqwa(k,p){
    mass(k,p.path,0,9,{style:'plain',wall:white,roof:0xe4ddcb,parapet:.8});
    walls(p.path,(a,b,len,x,z,yaw)=>{if(len>7)row(k,wall(x,z,yaw,len),Math.max(2,Math.round(len/4.4)),.8,2.6,6.4,{geo:round,color:pane,trim:0xd9c79c,step:(len-1.4)/Math.max(2,Math.round(len/4.4))});});
    hipped(k,-1,0,37,43,9.2,6.4,clay,{over:1.6,cut:.62});
    mass(k,rect(-1,0,17,19),13,17.4,{style:'plain',wall:white,roof:clay,parapet:0});
    hipped(k,-1,0,17,19,17.4,6,clay,{over:1.4});
    for(const a of [-1,1])for(const b of [-1,1]){k.box(white,-1+a*13,13.6,b*15,2.4,4.6,2.4);k.shape(onion,0x3c4a50,-1+a*13,15.9,b*15,3.2,3.6,3.2);}
    k.shape(onion,0xd8b04a,-1,23,0,2.6,4,2.6);
    hipped(k,23,2,16,15,9.2,3.6,clay,{over:1});
    // Hall of the Islamic centre on the north side.
    mass(k,p.parts.taqwaHall,0,9.4,{style:'plain',wall:white,roof:0xd9d5c9,parapet:.8});
    walls(p.parts.taqwaHall,(a,b,len,x,z,yaw)=>{if(len>8)row(k,wall(x,z,yaw,len),Math.round(len/4),1,2.2,6.4,{color:pane,trim:white,step:(len-1.4)/Math.round(len/4)});});
    const h=spot(p,190714,58412);hipped(k,h.x,h.z,38,25,9.6,5.4,clay,{over:1});
    // Minaret, 65 m.
    const m=spot(p,190691.8,58485.9),y=(c,a,b,w)=>k.box(c,m.x,(a+b)/2,m.z,w,b-a,w);
    y(0x4a5054,0,8,9);y(0xd9d5c9,8,34,5.4);
    for(const q of [18,27,36,45]){y(0x4a5054,q,q+.9,7.6);if(k.detail)y(0x9fb0b4,q+.9,q+1.9,7.2);}
    y(0xd9d5c9,34,49,4.6);k.shape(drum,0xd9d5c9,m.x,51,m.z,3.6,5,3.6);k.shape(onion,0x3c4a50,m.x,53,m.z,5,6.4,5);k.box(0xd8b04a,m.x,61.4,m.z,.35,5.6,.35);
    for(const q of [0,pi/2,pi,-pi/2])row(k,wall(m.x+2.72*Math.sin(q),m.z+2.72*Math.cos(q),q,5),1,10,1.4,6.6,{geo:round,color:dark});
    sign(k,wall(28,17,0,16),'AT-TAQWA',5,1.4,'#b58a2c',.4);
  }

  // Royal retreat built like caves of dark coral stone, with walls, stairs and
  // small brick rooms between the rocks.
  function sunyaragi(k){
    const n=k.detail?1:0,stone=[0x54483d,0x463b33,0x605245,0x3b332d];
    const hill=(x,z,w,d,h,seed)=>{
      const many=n?22:9;
      for(let i=0;i<many;i++){
        const a=i*2.4+seed,r=Math.sqrt(i/many)*.42,q=1-r*1.5,s=.34+.2*Math.abs(Math.sin(i*7.1+seed));
        k.shape(rock,stone[(i+seed)%4|0],x+Math.cos(a)*r*w,h*(.2+q*.3),z+Math.sin(a)*r*d,w*s,h*(.4+.5*q),d*s*1.2,a);
      }
      k.shape(rock,stone[1],x,h*.55,z,w*.3,h*.9,d*.34,seed);
    };
    k.box(0x8c9a5a,0,.18,0,90,.3,44);
    hill(27,-4,26,26,12,1);hill(8,-9,20,17,9,2);hill(-12,-10,17,15,7,3);hill(-32,-8,15,16,7.6,4);hill(38,10,13,12,7,5);
    const wallAt=(x,z,w,d,h)=>{k.box(0x84705d,x,h/2,z,w,h,d);if(n)for(let i=0;i<w/3;i++)k.box(0x5a4c41,x-w/2+1.5+i*3,h+.35,z,1,.7,d+.1);};
    wallAt(-20,4,40,1.1,2.4);wallAt(-20,14,40,1.1,1.8);wallAt(12,8,22,1.1,2.8);wallAt(0,9,1.1,11,2.2);wallAt(-40,9,1.1,11,2.2);
    // The square gate house and doorways into the rock.
    for(const [x,z,w,h] of [[27,9,7,6],[-30,3,5,4.6],[7,1,5,4.4]]){k.box(0x9a5b41,x,h/2,z,w,h,w*.8);k.box(0x1f1a17,x,h*.36,z+w*.41,w*.36,h*.72,.2);k.shape(spire,shingle,x,h+1.2,z,w*1.15,2.4,w);}
    k.box(0x3f6b68,-20,.4,9,36,.2,8);
    if(n)for(let i=0;i<9;i++)shrub(k,-40+i*10,0,20,2.4);
  }

  // Cigarette factory of 1924 with a white art deco front.
  function bat(k){
    const clay=0x674d43;
    const shed=(x,z,l,w,h,rise,roof=clay)=>{mass(k,rect(x,z,l,w),0,h,{style:'plain',wall:white,roof,parapet:0});hipped(k,x,z,l,w,h,rise,roof,{over:.8});for(const s of [-1,1])row(k,wall(x,z+s*w/2,s>0?0:pi,l),Math.round(l/5),1.2,3,h*.3,{color:pane,trim:white});for(const s of [-1,1])row(k,wall(x,z+s*w/2,s>0?0:pi,l),Math.round(l/5),h*.56,3,h*.28,{color:pane,trim:white});};
    shed(-8,44,82,40,11,7);k.box(0xf0ede6,-8,17.4,42,68,1.2,9);
    shed(-6,2,88,21,11,6);
    mass(k,rect(-6,18,80,9),0,8,{style:'plain',wall:white,roof:0xc9b9a2,parapet:.5});
    shed(-20,-50,58,17,7,3,0xe9e8e3);shed(33,-43,15,32,6.5,3.6,0xd2693f);shed(6,-24,26,13,7,.4,0x8a8d86);
    // Front towards the street: high middle part, pilasters and rounded corner.
    const f=wall(39.5,28,pi/2,72),g=k.frame(f.x,f.z,f.yaw);
    g(white,0,6.6,0,72,13.2,2.6);g(white,0,8.4,.5,26,16.8,2.8);g(white,0,17.2,.5,14,1.6,2.8);
    for(let i=-8;i<=8;i++)if(Math.abs(i)>3)g(0xe2ddd0,i*4.1,6.8,1.5,.9,13.6,.6);
    for(let i=-3;i<=3;i++)g(0xe2ddd0,i*3.9,8.6,2.1,.8,16.4,.6);
    row(k,f,17,1.3,2.5,3.4,{color:pane,step:4.1,out:1.4});row(k,f,17,6.6,2.5,3.8,{color:pane,step:4.1,out:1.4});
    g(0x3a6f9c,0,5.4,2.6,70,.4,2.2);
    sign(k,f,'BRITISH AMERICAN TOBACCO',14.4,1.3,'#3b3a36',2.1);
  }

  // Mosque of 1498 without a minaret: a three-tier hall of teak and long porches
  // inside a wall of red brick.
  function ciptaRasa(k,p){
    mass(k,p.path,0,3.6,{style:'plain',wall:0x9c4a33,roof:0x5a4334,parapet:0});
    hipped(k,-12.5,0,25,31,4,4.4,shingle,{over:1.6,cut:.42,eave:teak});
    mass(k,rect(-12.5,0,14.6,20),7.4,9.4,{style:'plain',wall:teak,roof:shingle,parapet:0});
    hipped(k,-12.5,0,15,20.6,9.4,3,shingle,{over:.8,cut:.45,eave:teak});
    hipped(k,-12.5,0,8.6,13,12.6,4,shingle,{over:.6,eave:teak});
    for(const u of [6.8,19])pitched(k,u,0,33,12.6,4,4,shingle,pi/2);
    k.box(0xb9bec0,12.9,4.6,0,.5,.4,33);
    walls(p.path,(a,b,len,x,z,yaw)=>{
      if(len<7)return;
      const g=k.frame(x,z,yaw),n=Math.round(len/4.4);
      g(brick,0,1.6,4,len+7,3.2,.8);g(0x8a3a25,0,3.4,4,len+7.3,.4,1.2);
      for(let i=0;i<=n;i++){g(brick,(i/n-.5)*(len+7),2.1,4,1.2,4.2,1.2);if(k.detail)g(0xe9e4d4,(i/n-.5)*(len+7),2.6,4.65,.5,.5,.1);}
    });
    // Main gate on the east side.
    const g=k.frame(31,2,pi/2);g(brick,0,3.4,0,7,6.8,2);g(0x1f1a17,0,2,1.02,2.6,4,.1);g(0x8a3a25,0,7,0,8,.6,2.6);g(brick,0,7.8,0,4.6,1.2,1.8);g(0x8a3a25,0,8.6,0,2.6,.6,1.4);
  }

  return [
    {id:'balaiCrb',group:crb,name:'Balai Kota Cirebon',kind:'culture',h:20,pad:10,draw:drawCityHall,view:{zoom:110,bearing:78,pitch:28}},
    {id:'stasiunCrb',group:crb,name:'Stasiun Cirebon · Kejaksan',kind:'transit',h:25,pad:22,parts:['stasiunCrbPeron'],keep:(u,v)=>v<0&&v>-34&&Math.abs(u)<74||u<-60&&v<-4&&v>-42,draw:stasiun,view:{zoom:86,bearing:92,pitch:16}},
    {id:'kasepuhan',plan:'sitiInggil',group:crb,name:'Keraton Kasepuhan',kind:'culture',h:15,pad:14,parts:['keratonHall'],keep:(u,v)=>Math.abs(u)<9&&v>0&&v<190||Math.abs(u)<30&&Math.abs(v)<28,draw:keraton,view:{zoom:120,bearing:160,pitch:36}},
    {id:'taqwa',group:crb,name:'Masjid Raya At-Taqwa Cirebon',kind:'culture',h:65,pad:12,parts:['taqwaHall','taqwaMinaret'],draw:taqwa,view:{zoom:190,bearing:120,pitch:26}},
    {id:'sunyaragi',group:crb,name:'Gua Sunyaragi',kind:'culture',h:12.5,pad:6,draw:sunyaragi,view:{zoom:110,bearing:14,pitch:30}},
    {id:'batCrb',plan:'bat',group:crb,name:'Gedung BAT Cirebon',kind:'culture',h:20,pad:8,draw:bat,view:{zoom:145,bearing:48,pitch:21}},
    {id:'ciptaRasa',group:crb,name:'Masjid Agung Sang Cipta Rasa',kind:'culture',h:18,pad:12,keep:(u,v)=>Math.abs(u)<37&&Math.abs(v)<31,draw:ciptaRasa,view:{zoom:86,bearing:62,pitch:23}}
  ];
}
