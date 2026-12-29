import * as THREE from 'three';
import { grow, vec, walls } from '../../../src/models/state-companies/kit.js';
import { facet, hipped } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    candiBorobudur:[372820.3,157714.6,1.5708,127,127.3,36,[[-60.9,-3.5,-63.9,-2,-63.9,2.3,-60.9,3.8,-60.9,24.8,-57.9,25.6,-58,41.7,-50.4,42,-49.9,47.2,-44.2,47.5,-43.7,59,-27.3,59,-26.5,61.8,-4,61.5,-3.2,64.4,1,64.4,1.9,61.5,22.9,61.5,23.8,58.8,39.2,58.7,40,55.7,52.5,55.4,52.5,42.6,56.3,41.8,56.2,26.3,60,25.5,59.9,3.3,63.1,1.7,63,-2.6,59.9,-3.9,59.8,-23.8,57.1,-24.6,57,-41.7,53.9,-42.5,53.6,-54,41.7,-54,40.8,-56.3,23.6,-56.2,22.7,-59.3,2.5,-59.2,1.8,-62.8,-3.1,-62.8,-4,-59.2,-25.3,-59.3,-26.2,-57,-42.4,-56.7,-43.2,-53.9,-54.7,-53.7,-54.9,-43,-57.7,-42.2,-57.7,-25.3,-60.7,-24.4]]],
    gerejaAyam:[370243,157460,1.65,18,54,29,[[-8.8,-27,8.8,-27,8.8,9,7.8,12,7.8,24,5,26,-5,26,-7.8,24,-7.8,12,-8.8,9]]],
    mendut:[375719.22,157365.95,-2.1491,23,30.6,20.5,[[-11.5,6.4,-6.5,6.4,-6.5,11.4,-1.6,11.5,-1.6,15.2,3.1,15.3,3.1,11.8,6.2,11.8,6.2,7.6,11.5,7.6,11.5,-15.1,-11.5,-15.3]]],
    pawon:[374562.61,157513.31,-1.9172,11.7,17.1,13.5,[[5.8,8.6,5.8,-8.5,-5.8,-8.6,-5.8,8.5]]]
  };
}

export function rows({ group, pi, andesite, pale, deep, black, cone, spike, leaf, disc, lathe, bell, bellFar, turned, around, plain, terraces, mandala, stair, courses, stupa, shade, grain, site, lump, greens, person }){
  function borobudur(k){
    const d=k.detail,tone=i=>i%2?0x5f5b53:0x57534b,top0=0x6a665d,edgy=0x7a766b;
    let floor=0;
    terraces.forEach((q,i)=>{
      const path=mandala(q),y=q[5],n=q[6];
      plain(k,path,Math.max(0,floor-.5),y,tone(i),top0);
      if(d)plain(k,grow(path,.35),y-.55,y-.1,edgy,top0);
      if(d)plain(k,grow(path,.4),floor-.1,floor+.7,edgy,top0);
      floor=y;
      if(!n)return;
      // Balustrade with Buddha niches, open where the stairs pass.
      walls(path,(p,r,len,x,z,yaw)=>{
        const mid=Math.hypot(x,z)>10&&Math.min(Math.abs(x),Math.abs(z))<.5&&len>5,f=k.frame(x,z,yaw),t=turned(k,x,z,yaw);
        const spans=mid?[[-len/2,-1.7],[1.7,len/2]]:[[-len/2,len/2]];
        for(const [a,b] of spans){
          const w=b-a,u=(a+b)/2;
          if(d){f(tone(i+1),u,y+.75,-.55,w,1.5,.9);f(edgy,u,y+1.55,-.5,w+.1,.22,1.2);}
          else for(const [v,h,v1,o] of [[0,0,0,[0,0,1]],[0,1.6,-1,[0,1,0]]])facet(t,tone(i+1),[[a,y+h,v],[b,y+h,v],[b,y+(o[1]?h:1.6-h),v1],[a,y+(o[1]?h:1.6-h),v1]],o);
          const m=Math.round(len>30?n*.4/2:w/(d?3.7:14))||(w>2?1:0),g=w/m;
          for(let j=0;j<m;j++){
            const c=a+(j+.5)*g;
            if(!d){t.shape(spike,0x55514a,c,y+2.5,-.55,1.7,2,1.4);continue;}
            f(tone(i),c,y+2.45,-.6,1.75,1.8,1.15);
            facet(t,black,[[c-.5,y+1.8,.02],[c+.5,y+1.8,.02],[c+.5,y+3.1,.02],[c-.5,y+3.1,.02]],[0,0,1]);facet(t,0x8f8a7f,[[c-.3,y+1.8,.1],[c+.3,y+1.8,.1],[c,y+2.8,.1]],[0,0,1]);
            facet(t,edgy,[[c-1,y+3.36,.2],[c+1,y+3.36,.2],[c+1,y+3.36,-1.3],[c-1,y+3.36,-1.3]]);t.shape(spike,0x57534c,c,y+4.1,-.6,1.2,1.3,1);
            if(j<m-1)t.shape(spike,0x57534c,c+g/2,y+2,-.5,.8,.8,.7);
          }
        }
      });
    });
    // Stairs on the four axes, with an arch at every gallery.
    around(k,4,q=>{
      let from=0,edge=0;
      terraces.forEach(([a,,,,,y],i)=>{
        const run=i<2?3.4:2.9,m=d?Math.round((y-from)/.32):0;
        if(!d){
          const l=from,h=y+.05,o=a+run;facet(q,0x8a867b,[[-1.4,l,o],[1.4,l,o],[1.4,h,a],[-1.4,h,a]],[0,1,1]);
          for(const e of [-1.4,1.4])facet(q,0x8a867b,[[e,l,o],[e,l,a],[e,h,a]],[e,0,0]);
        }
        for(let j=0;j<m;j++){const h=(y-from)*(1-j/m);q.box(0x8a867b,0,from+h/2,a+run*(j+.5)/m,2.7,h,run/m+.02);}
        for(const s of [-1,1])q.beam(edgy,[s*1.55,from+.5,a+run],[s*1.55,y+.6,a+.2],.28);
        if(i>1&&!d)q.box(0x4d4943,0,y+2.6,a-.6,4,5,1.6);
        if(i>1&&d){
          for(const s of [-1,1])q.box(0x4d4943,s*1.55,y+1.9,a-.6,.8,3.8,1.5);
          q.box(0x4d4943,0,y+4.2,a-.6,4.2,1,1.7);q.box(edgy,0,y+4.8,a-.6,4.6,.25,1.9);q.shape(spike,0x55514a,0,y+5.7,a-.6,2.4,1.7,1.5);
          q.box(black,0,y+1.9,a-1.2,2.3,3.6,.2);
        }
        from=y;
      });
    });
    // Round terraces with 32, 24 and 16 latticed stupas.
    const top=[[25.8,21.6,23.4,32],[19.8,23.1,17.4,24],[13.4,24.6,11.5,16]];
    for(const [r,y,ring,n] of top){
      k.shape(new THREE.CylinderGeometry(.5,.5,1,d?48:18),0x625e55,0,y-.9,0,2*r,1.8,2*r);
      if(d)k.shape(new THREE.CylinderGeometry(.5,.5,1,48),edgy,0,y-.3,0,2*r+.5,.3,2*r+.5);
      around(k,n,q=>{
        q.shape(d?bell:bellFar,0x4d4943,0,y,ring,3.6,3.7,3.6);
        if(d)for(let j=0;j<8;j++){
          const e=turned(q,0,ring,j*pi/4);
          for(const [h,o,c] of [[.95,1.54,0],[1.5,1.44,pi/8]]){const u=turned(e,0,0,c);facet(u,black,[[-.24,y+h,o],[0,y+h-.3,o+.02],[.24,y+h,o],[0,y+h+.3,o-.06]],[0,0,1]);}
        }
      });
    }
    // Main stupa.
    k.shape(lathe([[.5,0],[.5,.06],[.46,.08],[.46,.13],[.42,.16],[.4,.2],[.415,.42],[.4,.6],[.35,.76],[.24,.9],[.12,.97],[0,1]],d?36:18),0x55514a,0,24.6,0,17.6,7,17.6);
    k.box(edgy,0,31.9,0,3,1.3,3);k.box(0x4d4943,0,32.7,0,3.5,.35,3.5);
    k.shape(new THREE.CylinderGeometry(.3,.5,1,8),0x55514a,0,34.1,0,2.4,2.6,2.4);
  }

  // A skin over rows of points, each with a colour for its own place.
  function skin(k,rows,paint,closed=true){
    const m=k.m,start=m.next,n=rows[0].length;
    rows.forEach((row,j)=>row.forEach((p,i)=>{m.c.setHex(paint(p,i/n,j));m.vertex(...p);}));
    for(let j=0;j+1<rows.length;j++)for(let i=0;i<(closed?n:n-1);i++){
      const a=start+j*n+i,b=start+j*n+(i+1)%n;m.indices.push(a,b,b+n,a,b+n,a+n);
    }
  }

  function drawChickenChurch(k,p){
    const flat=k.detail?k:turned(k,0,0),full=k.detail,{box}=flat,{sin,cos,abs,sign:side}=Math;
    const pale=0xe6e3d9,worn=0x3f3d37,lime=0xf6f4ee,redLip=0xb8332e,shadow=0x23211f,paving=0xb3ada0;
    const low=(...ring)=>Math.min(0,...ring.map(([u,v])=>k.ground(u,v)))-1.2;
    const slab=(ring,top,color,roof=color)=>plain(flat,vec(ring),low(...ring),top,color,roof);
    // Yards on the ridge: the sunburst square before the bird and the path beside it.
    slab([[-14,25],[14,25],[11,42],[0,46],[-11,42]],.12,0x8b8578,paving);
    slab([[-14,-22],[-7,-22],[-7,25],[-14,25]],.1,0x8b8578,paving);
    for(let i=0;i<(full?17:0);i++){const a=(i/16-.5)*pi*.95;flat.beam(0xdcd6c8,[sin(a)*2.4,.14,31+cos(a)*2.4],[sin(a)*10,.14,31+cos(a)*10],.09);}
    slab([[-9.4,-27.4],[9.4,-27.4],[9.4,25.6],[-9.4,25.6]],.35,0x77736a);

    // The long hall: straight walls under a rounded roof, in bands of concrete.
    const n=full?20:10,arch=(v,w,h,foot=0,wall=4.6)=>[[w,foot,v],...Array.from({length:n+1},(_,i)=>{const a=i/n*pi;return [w*side(cos(a))*abs(cos(a))**.8,wall+(h-wall)*sin(a)**.85,v];}),[-w,foot,v]];
    const spans=[[-27,5.4,8.6],[-25.4,6.8,9],[-23,8,9.3]];
    for(let v=-20;v<=8;v+=full?2:7)spans.push([v,8.3,9.6]);
    skin(flat,spans.map(([v,w,h])=>arch(v,w,h)),([x,y,z],a,j)=>y<4.7?pale:shade(pale,worn,.06+.26*grain(j>>1,Math.round(a*9))+(y<7.4?.3:0)),false);
    facet(flat,pale,arch(-27,5.4,8.6),[0,0,-1]);
    for(let v=-21;v<8;v+=3.6){const ring=arch(v,8.36,9.68);for(let i=1;i+1<ring.length-1;i+=full?1:2)flat.beam(0x9b968a,ring[i],ring[Math.min(i+(full?1:2),ring.length-2)],full?.1:.5);}
    // The folded wings, a darker shell where the hall meets the breast.
    skin(flat,[[5.5,8.5,9.8],[8.2,9.1,10.2],[10.4,8.6,9.9],[11.5,7.4,8.6]].map(([v,w,h])=>arch(v,w,h,0,4)),([,y],a,j)=>shade(0x8d887c,worn,.2+.6*grain(j,Math.round(a*13))),false);
    for(const s of [-1,1]){
      const q=turned(flat,s*8.3,0,s*pi/2),m=full?9:5;
      for(let i=0;i<m;i++){
        const u=-s*(-19.6+i*(full?2.9:5.6));
        q.box(0x31393b,u,2.5,.1,1.5,2.6,.2);q.box(lime,u,4.15,.6,2.1,.22,1.3);
        if(full){q.box(lime,u-1.35,2.3,.16,.5,4.4,.5);q.box(0xcfcabd,u,2.5,.24,.12,2.6,.1);q.box(0xcfcabd,u,2.5,.24,1.5,.12,.1);q.box(0x8fa39a,u,.8,.16,1.9,.7,.2);}
      }
    }
    box(0x3a2d25,-9,1.9,7.4,.5,3.4,2.4);box(lime,-9.4,3.9,7.4,1.8,.25,3.2);
    // Four roof lights in the arms of a cross.
    for(const [x,z] of [[0,0],[1.5,0],[-1.5,0],[0,1.7],[0,-1.7]]){box(0xcfcabd,x,9.6,-8+z,1.5,.3,1.6);if(x||z)box(shadow,x,9.72,-8+z,.7,.16,.7);}

    // Breast, neck and head in one skin. Rows: height, half width, half depth, middle, roundness.
    const form=[[0,7.7,8.4,16.4,.62],[3.4,7.8,8.5,16.4,.62],[6.4,7.9,8.6,16.4,.64],[7.4,7.75,8.4,16.3,.7],[8.5,7.25,7.9,16.1,.78],[9.7,6.5,7,15.9,.88],[11,5.8,6.1,15.8,.95],[12.6,5.3,5.5,15.7,1],[14.6,4.95,5.1,15.6,1],[17,4.75,4.85,15.5,1],[19.2,4.7,4.8,15.5,1],[21,4.5,4.6,15.4,1],[22.2,4.05,4.15,15.3,1],[23.1,3.35,3.4,15.2,1],[23.7,2.3,2.3,15.2,1],[23.9,.1,.1,15.2,1]];
    // The skin at a height and an angle from the front, `out` metres above it.
    const at=(y,a,out=0)=>{
      let i=1;while(i<form.length-1&&form[i][0]<y)i++;
      const f=form[i-1],g=form[i],t=Math.min(1,Math.max(0,(y-f[0])/(g[0]-f[0]))),[,w,d,mid,r]=f.map((v,j)=>v+(g[j]-v)*t),e=q=>side(q)*abs(q)**r;
      return [(w+out)*e(sin(a)),y,mid+(d+out)*e(cos(a))];
    };
    // Angles at even steps along the breast, whose outline has round corners.
    const steps=[0];
    for(let i=1;i<=360;i++){const [x,,z]=at(5,(i-1)/360*pi),[u,,v]=at(5,i/360*pi);steps.push(steps[i-1]+Math.hypot(u-x,v-z));}
    const turn=s=>{let i=1;const q=Math.min(abs(s),steps[360]-.001);while(steps[i]<q)i++;return side(s)*(i-1+(q-steps[i-1])/(steps[i]-steps[i-1]))/360*pi;};
    const ringN=full?64:20,heights=[],bearing=t=>turn((t>.5?t-1:t)*2*steps[360]);
    for(let i=0;i+1<form.length;i++){const a=form[i][0],b=form[i+1][0],m=full?Math.ceil((b-a)/.8):1;for(let j=0;j<m;j++)heights.push(a+(b-a)*j/m);}
    heights.push(23.9);
    const soot=(y,a)=>{
      const lane=Math.round(a*ringN/2/pi),run=grain(lane,3),long=grain(lane,7);
      if(y>22.3)return .4+.35*run;
      if(y>14)return abs(a)>2?.5+.35*run:run>.52?1-.55*long*(21-y)/7:.02;
      if(y>12)return run>.8?.35:.04;
      if(y>7.2)return y<10.6?.28+.6*run*(y<9.4?1:.6):.12+.2*run;
      return abs(a)>1.9?.5+.2*run:.02;
    };
    skin(flat,heights.map(y=>Array.from({length:ringN},(_,i)=>at(y,bearing(i/ringN)))),([,y],t)=>shade(pale,worn,soot(y,bearing(t))));
    const patchOn=(color,out,...points)=>facet(flat,color,points.map(([y,a])=>at(y,a,out)),[sin(points[0][1]),0,cos(points[0][1])]);
    // A collar of hanging triangles with a flower in each, and drips below them.
    const teeth=full?21:11,wide=full?1.62:3.1;
    for(let i=0;i<teeth;i++){
      const s=(i-(teeth-1)/2)*wide,on=(y,d)=>[y,turn(s+d)];
      patchOn(0x837e72,.16,on(7,-wide*.48),on(4.1,0),on(7,wide*.48));
      if(!full)continue;
      patchOn(0x46625e,.2,...Array.from({length:8},(_,j)=>on(6.25+.4*sin(j*pi/4),.4*cos(j*pi/4))));
      patchOn(0xd6d1c3,.23,...Array.from({length:6},(_,j)=>on(6.25+.17*sin(j*pi/3),.17*cos(j*pi/3))));
      patchOn(0x46625e,.18,...Array.from({length:6},(_,j)=>on(5+.24*sin(j*pi/3),wide/2+.24*cos(j*pi/3))));
      if(i%2)patchOn(0x57534a,.12,on(4.3,-.16),on(1.8+1.4*grain(i,1),-.1),on(1.8+1.4*grain(i,1),.1),on(4.3,.16));
    }
    for(let i=-5;i<=5;i++)if(i)patchOn(shadow,.06,[13.75,i*.36],[13.1,i*.36-.115],[12.45,i*.36],[13.1,i*.36+.115]);
    // Eyes: a drop of white with a star of four points.
    for(const s of [-1,1]){
      const eye=s*1.18,dot=(r,j,m)=>[20.9+r*sin(j/m*2*pi),eye+r*cos(j/m*2*pi)/4.6];
      patchOn(0x6b675d,.05,...Array.from({length:12},(_,j)=>dot(1.12,j,12)));
      patchOn(lime,.09,...Array.from({length:12},(_,j)=>dot(.98,j,12)));
      for(let j=0;j<4;j++){const tip=dot(1.25,j,4);patchOn(0x2f3b40,.14,dot(.2,j-.5,4),tip,dot(.2,j+.5,4));}
      patchOn(0x24343c,.18,...Array.from({length:8},(_,j)=>dot(.32,j,8)));
    }
    // The open beak, red inside.
    const root=18.6,tip=[0,21.7,27.2],chin=[0,19.1,25.8],hinge=s=>[s*2.35,20.15,root-.2],brow=s=>[s*1.7,22.4,root-.3],ridge=[0,22.75,root+.2];
    const roofIn=[0,21.25,root],bed=[0,19.05,root];
    facet(flat,shadow,[[-2.2,20.2,root+.85],[-1.5,21.6,root+.75],[1.5,21.6,root+.75],[2.2,20.2,root+.85],[1.5,19.2,root+.95],[-1.5,19.2,root+.95]],[0,0,1]);
    for(const s of [-1,1]){
      facet(flat,0xcdb3a6,[ridge,tip,brow(s)],[s*.4,1,0]);facet(flat,0xc58d80,[brow(s),tip,hinge(s)],[s,.3,.2]);
      facet(flat,redLip,[hinge(s),tip,roofIn],[-s*.1,-1,0]);flat.beam(redLip,hinge(s),tip,.16);
      facet(flat,0x9c2b28,[hinge(s),chin,bed],[0,1,0]);facet(flat,redLip,[hinge(s),chin,[0,17.7,root+.6]],[s,-.5,.2]);flat.beam(0xd0443d,hinge(s),chin,.16);
    }
    // The crown is a lookout: a ring, a rail and horns that lean outwards.
    const mid=15.2,ring=(r,y,a)=>[r*sin(a),y,mid+r*cos(a)],horns=9;
    skin(flat,[[3.1,22.9],[3.45,24.2],[3.25,24.25],[2.9,23.3]].map(([r,y])=>Array.from({length:full?36:14},(_,i)=>ring(r,y,i/(full?36:14)*2*pi))),()=>0xeceae3);
    flat.shape(disc.clone().rotateX(pi/2),0xa9a498,0,23.75,mid,6.2,.12,6.2);
    for(let i=0;i<horns;i++){
      const a=(i+.5)/horns*2*pi,h=.24,end=ring(5.1,27.6+(i%2)*.7,a),b=[ring(3.5,23.9,a-h),ring(3.5,23.9,a+h),ring(3.05,24.1,a+h*.8),ring(3.05,24.1,a-h*.8)];
      const c=[ring(3.95,25.4,a-h*.36),ring(3.95,25.4,a+h*.36),ring(3.6,25.5,a+h*.3),ring(3.6,25.5,a-h*.3)];
      for(let j=0;j<4;j++){
        const o=[[sin(a),0,cos(a)],[cos(a),0,-sin(a)],[-sin(a),0,-cos(a)],[-cos(a),0,sin(a)]][j],q=(j+1)%4;
        facet(flat,j%2?0xd5d2c9:0xf3f1eb,[b[j],b[q],c[q],c[j]],o);facet(flat,j%2?0xd5d2c9:0xf3f1eb,[c[j],c[q],end],o);
      }
      if(full){const t=(i+1)/horns*2*pi;for(const y of [24.7,25.1])flat.beam(0xc7ccce,ring(3.1,y,a),ring(3.1,y,t+.5/horns*2*pi),.035);}
    }
    if(full)for(const [a,c] of [[.4,0xc8433c],[1.5,0x2f6f9f],[2.7,0xe0b23c],[-1.1,0xf1f1ee]]){const q=ring(2.3,23.8,a);person(flat,c,...q,1.7);}

    // The tail: a raised neck of concrete and a fan of spoked wheels.
    skin(flat,[[-20.6,9.3,3.2],[-23.4,9.9,3.5],[-25.8,10.8,4.1],[-27.6,11.8,4.9]].map(([v,h,w])=>[[w*.96,7,v],[w,h-.4,v],[w*.9,h,v],[-w*.9,h,v],[-w,h-.4,v],[-w*.96,7,v]]),([,y])=>y>8?0xd9d5ca:0x9b968a,false);
    facet(flat,0x9b968a,[[-4.7,6,-27.6],[4.7,6,-27.6],[4.9,11.4,-27.6],[4.4,11.8,-27.6],[-4.4,11.8,-27.6],[-4.9,11.4,-27.6]],[0,0,-1]);
    const wheel=(x,y,r)=>{
      const m=full?16:8,q=i=>[x+r*cos(i/m*2*pi),y+r*sin(i/m*2*pi),-27.2];
      for(let i=0;i<m;i++){k.beam(0xe2dfd6,q(i),q(i+1),full?.11:.2);if(full||i%2)k.beam(0xc9c5ba,[x,y,-27.2],q(i),full?.06:.14);}
      if(full){const h=i=>[x+r*.5*cos(i/m*2*pi),y+r*.5*sin(i/m*2*pi),-27.2];for(let i=0;i<m;i++)k.beam(0xc9c5ba,h(i),h(i+1),.05);}
    };
    for(let i=0;i<5;i++){const a=(i-2)*.66;wheel(sin(a)*5.4,11.7+cos(a)*2.9,2-.12*abs(i-2));}
    wheel(-2.1,12.2,1.25);wheel(2.1,12.2,1.25);

    // The cafe behind the tail, with its roof terrace over the slope.
    const deck=[[-7.4,-28],[7.4,-28],[7.4,-38],[4.8,-43],[-4.8,-43],[-7.4,-38]],glassy=0x3d5059;
    slab(grow(vec(deck),.6).map(v=>[v.x,v.y]),.2,0x7e868c);
    plain(flat,grow(vec(deck),-1.2),.2,4.2,0x8fa2b4);plain(flat,vec(deck),4.2,4.6,lime,0x74777a);
    walls(vec(deck),(a,b,len,x,z,yaw)=>{
      const f=flat.frame(x,z,yaw),m=Math.max(2,Math.round(len/3));
      f(lime,0,5.55,-.15,len,.14,.16);f(glassy,0,2.3,-1.12,len*.72,2.4,.12);
      for(let i=0;i<=m;i++){f(lime,(i/m-.5)*(len-.3),2.2,-.25,.32,4.1,.32);f(lime,(i/m-.5)*(len-.3),5.1,-.15,.18,1,.18);}
      if(full)for(let i=0;i<len*2;i++)f(0xdedbd2,(i+.5)/len/2*len-len/2,5.05,-.15,.07,.9,.07);
    });
    if(full)for(const [x,z,c] of [[-4.4,-31,0xb8332e],[0,-31.5,0x2f7a5a],[4.4,-31,0xe0b23c],[-3.2,-37,0x2f7a5a],[3.2,-37,0xb8332e]]){
      box(0x6b4a33,x,5.35,z,1.2,.1,1.2);box(0x4b4f52,x,5.9,z,.08,2.6,.08);flat.shape(cone,c,x,7.4,z,2.9,.8,2.9);
      for(const s of [-1,1])box(0x8a6243,x+s*1,5,z,.5,.8,.5);
    }
    // Pavilions below the path on the south side.
    const pavilion=(x,z,w,d,h,roof,wall)=>{
      const c=[[x-w/2-1,z-d/2-1],[x+w/2+1,z-d/2-1],[x+w/2+1,z+d/2+1],[x-w/2-1,z+d/2+1]],y=Math.min(0,k.ground(x,z)+1);
      plain(flat,vec(c),low(...c),y+.15,0x8a8171,paving);
      const q=turned(flat,x,z,0,y);
      for(const a of [-1,1])for(const b of [-1,0,1])q.box(0x6b4a33,a*(w/2-.3),h/2,b*(d/2-.3),.3,h,.3);
      if(wall)q.box(wall,0,h/2,0,w-.8,h-.4,d-.8);else for(const s of [-1,1])q.box(0x8a6243,s*(w/2-.3),.7,0,.12,.9,d-.6);
      hipped(q,0,0,w,d,h,Math.min(w,d)*.36,roof,{over:.8});
    };
    pavilion(-14,-37.4,6.4,7,3.4,0x5f9a96,0xe4ddcb);pavilion(-21.6,-37.6,6.6,7.4,3.2,0x6f9a5c);pavilion(-23.6,-27.4,7.4,10,3.4,0xa5402f,0xe9dfc8);
    // Two angels on their pedestals, a bed of flowers, benches and visitors.
    for(const s of [-1,1]){
      box(lime,s*7,1,27.4,1,2,1);flat.shape(cone,0xd8c9a0,s*7,3,27.4,.95,2,.95);flat.shape(leaf,0xd8c9a0,s*7,4.2,27.4,.5,.6,.5);
      for(const e of [-1,1])flat.beam(0xe6dcbc,[s*7+e*.2,3.4,27.2],[s*7+e*1.05,4.5,27],.16);
    }
    for(let i=0;i<(full?22:8);i++){const x=(i/(full?21:7)-.5)*11.6;flat.shape(full?leaf:lump,full&&i%4===0?0xd0532f:i%4===2?0xd9a92c:greens[i%4],x,.55,27.1+.5*(i%3),1.1,1+.3*(i%2),1);}
    if(full){
      for(const s of [-1,1]){box(0x7b3a2a,s*9.4,.6,36,.6,.1,2);box(0x7b3a2a,s*9.7,1,36,.1,.7,2);box(0x33363a,s*9.4,.3,36,.4,.5,1.6);}
      for(const [x,z,c] of [[-3,35,0xc8433c],[-2.2,35.4,0x2d5f8b],[3.4,38,0xe0b23c],[5,33,0x3f8a5b],[-11.4,12,0xf0f0ec],[-11.8,2,0x8a4b8f],[-11,-9,0x2d5f8b]])person(flat,c,x,.12,z,1.7);
    }
  }

  // Candi Mendut: a broad terrace, a tall carved body and a roof without its crown.
  function mendut(k){
    const cz=-4.4,b=(w,d,h,c)=>[w,d,h,c],t=turned(k,0,cz);
    const base=(g,a,e,c)=>plain(k,grow(vec([[-11.2,6],[-6.3,6],[-6.3,10.8],[6,10.8],[6,7.2],[11.2,7.2],[11.2,-14.8],[-11.2,-14.8]]),g),a,e,c,pale);
    base(.3,0,.7,andesite);base(0,.7,1.1,pale);base(-.7,1.1,4.3,andesite);base(-.3,4.3,4.7,pale);base(0,4.7,5.3,andesite);
    if(k.detail)walls(vec([[-10.5,5.3],[-7,5.3],[-7,10.1],[5.3,10.1],[5.3,6.5],[10.5,6.5],[10.5,-14.1],[-10.5,-14.1]]),(p,q,len,x,z,yaw)=>{const f=k.frame(x,z,yaw),n=Math.round(len/2);for(let i=0;i<n;i++){f(pale,((i+.5)/n-.5)*len,2.7,.03,1.3,2.2,.16);f(0xa09b8f,((i+.5)/n-.5)*len,2.7,.09,.8,1.6,.14);}});
    let y=courses(t,5.3,[b(15.6,15.6,.6,pale),b(14.8,14.8,.7),b(14,14,.5,pale),b(12.6,12.6,6.4),b(13.6,13.6,.5,pale),b(14.6,14.6,.6),b(15.2,15.2,.5,pale)]);
    around(t,4,q=>{
      for(const s of [-1,1]){q.box(andesite,s*4.9,10.3,6.35,2.6,6.4,.6);q.box(pale,s*4.9,10.4,6.62,1.7,4.6,.18);q.box(0xa09b8f,s*4.9,10.1,6.68,.8,3.2,.18);}
      q.box(andesite,0,10.3,6.5,5.6,6.4,.9);q.box(pale,0,10.4,6.93,4.6,4.8,.18);q.box(0xa09b8f,0,10,7,2.6,3.4,.16);
    });
    for(const [w,h,n] of [[12.4,2,5],[9.8,1.7,4],[7.6,1.3,3]]){
      around(t,4,q=>{for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*(w+1);if(i<n-1)stupa(q,u,y,w/2+.55,1.5,2.3);}q.box(pale,0,y+h*.5,w/2+.1,1.7,h*.9,.7);});
      y=courses(t,y,[b(w,w,h-.4),b(w+.7,w+.7,.4,pale)]);
    }
    courses(t,y,[b(5.4,5.4,.6),b(4.4,4.2,.3,deep)]);
    // Doorway passage and the long stair towards the northwest.
    k.box(andesite,0,7.8,4,6.4,5,4);k.box(pale,0,10.4,4,7,.45,4.6);k.box(andesite,0,10.9,3.4,5,.7,3);
    k.box(black,0,7.2,6.05,2.2,3.8,.2);
    stair(k,.75,10.7,3.5,k.detail?14:5,5.3,k.detail?.32:.9);
    for(const s of [-1,1])for(let i=0;i<6;i++)k.box(i%2?pale:andesite,.75+s*2.1,(5.7-i*.9)/2,11.1+i*.75,.7,5.7-i*.9,.78);
  }

  // Candi Pawon: one cell on a wide terrace, small stupas around a tall one.
  function pawon(k){
    const cz=-2.7,t=turned(k,0,cz);
    let y=courses(t,0,[[11.6,11.6,.5],[11,11,.3,pale],[10.2,10.2,.9],[10.8,10.8,.35,pale],[7.4,7.4,.35],[6.9,6.9,.35,pale],[5.8,5.8,3.4],[6.3,6.3,.3,pale],[6.9,6.9,.35],[7.3,7.3,.3,pale]]);
    around(t,4,(q,i)=>{
      q.box(andesite,0,4.4,2.95,3,3.4,.5);
      for(const s of [-1,1]){q.box(pale,s*2.2,4.4,2.92,.95,2.7,.14);q.box(deep,s*2.2,4.2,2.98,.45,1.8,.14);}
      if(i){q.box(pale,0,4,3.2,2.3,2.2,.14);q.box(deep,0,4,3.27,1.2,1.6,.12);for(const s of [-1,1])q.box(black,s*.5,5.5,3.2,.4,.45,.12);}
      for(let j=-2;j<=2;j++)q.shape(spike,andesite,j*1.55,7.4,3.4,1,.8,.5);
    });
    y=courses(t,y,[[5.4,5.4,.7],[5.8,5.8,.25,pale],[4.6,4.6,.7],[5,5,.25,pale]]);
    for(const x of [-1,1])for(const z of [-1,1])stupa(t,x*1.95,y,z*1.95,1.3,2.1);
    around(t,4,q=>q.box(andesite,0,y-.6,2.3,1.6,1.3,.7));
    y=courses(t,y,[[3,3,.55],[3.4,3.4,.2,pale],[2.2,2.2,.35]]);
    stupa(t,0,y,0,2.3,3);
    // Kala doorway and stair with curved wings.
    k.box(andesite,0,4.2,.9,2.9,3.6,1.9);k.box(pale,0,6.1,1,3.4,.4,2.2);k.box(pale,0,6.6,1.5,2,.8,.9);k.box(black,0,3.9,1.86,1.2,2.6,.1);
    stair(k,0,2.7,2.2,k.detail?8:4,2.05,k.detail?.42:.84);
    for(const s of [-1,1])for(let i=0;i<5;i++)k.box(i%2?andesite:pale,s*1.3,(2.4-i*.42)/2,3.1+i*.66,.45,2.4-i*.42,.68);
  }

  return [
    {group,id:'candiBorobudur',name:'Candi Borobudur',alias:['Borobudur'],kind:'culture',h:36,pad:6,draw:site(borobudur),view:{zoom:112,bearing:62,pitch:32}},
    {group,id:'gerejaAyam',base:327.4,name:'Gereja Ayam · Bukit Rhema',alias:['Gereja Ayam Magelang','Bukit Rhema','Rumah Doa Bukit Rhema','Gereja Merpati'],kind:'culture',h:29,parts:['ayamKafe','ayamPondok','ayamPlaza','ayamJalan'],pad:3,draw:drawChickenChurch,
    // The forest opens in front of the bird and along the path.
    keep:(u,v)=>u>-31&&u<15&&v>-46&&v<44||Math.abs(u+3)<25&&v>4&&v<64,view:{zoom:56,bearing:60,pitch:18}},
    {group,id:'mendut',name:'Candi Mendut',kind:'culture',h:21.5,pad:5,draw:site(mendut),view:{zoom:42,bearing:-88,pitch:19}},
    {group,id:'pawon',name:'Candi Pawon',kind:'culture',h:14,pad:3,draw:site(pawon),view:{zoom:26,bearing:-82,pitch:18}}
  ];
}
