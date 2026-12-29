import * as THREE from 'three';
import { facet } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    klayar:[455190,225960,0,460,390,22,[[-250,40,-258,-160,-245,-198,-205,-206,-145,-196,-85,-170,-20,-128,15,-88,42,-45,58,-10,78,0,112,14,128,40,130,86,188,100,196,140,192,166,60,162,-20,130,-70,108,-165,48]]]
  };
}

export function rows({ group, pi, cone, tree, palm }){
  // Weathered limestone: the outline of a rock, narrowing in layers.
  function crag(k,ring,low,h,{lean=.72,colors=[0x5b564a,0xa8946e,0xcbb88f],cap=0x6f8445}={}){
    const m=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0]),n=ring.length,rows=[[low,1.04],[low+h*.22,1],[low+h*.45,.88],[low+h*.62,.95],[low+h,lean]];
    const at=(i,j)=>{const [x,z]=ring[i%n],[y,s]=rows[j],q=s*(1+.09*Math.sin(i%n*2.7+j*1.9));return [m[0]+(x-m[0])*q,y+(j?h*.05*Math.sin(i%n*3.1+j):0),m[1]+(z-m[1])*q];};
    for(let i=0;i<n;i++){
      for(let j=1;j<rows.length;j++){
        const a=at(i,j-1),b=at(i+1,j-1),c=at(i+1,j),d=at(i,j),o=[(a[2]-b[2]),0,(b[0]-a[0])],s=o[0]*(a[0]-m[0])+o[2]*(a[2]-m[1])>0?1:-1,p=[o[0]*s,.3,o[2]*s],tone=colors[Math.min(2,(j+(i%3?0:1))>>1)];
        facet(k,tone,[a,b,c],p);facet(k,tone,[a,c,d],p);
      }
      facet(k,cap,[at(i,4),at(i+1,4),[m[0],low+h*1.04,m[1]]]);
    }
  }

  function klayar(k){
    const sand=0xe9d3a6,deep=0x0d4d5c,shallow=0x43a5a8,foam=0xeef5f2,W=(...p)=>p.map(([x,z])=>[x-455190,z-225960]);
    const fill=(color,y,ring)=>{const v=ring.map(([x,z])=>new THREE.Vector2(x,z));for(const t of THREE.ShapeUtils.triangulateShape(v,[]))facet(k,color,t.map(i=>[ring[i][0],y,ring[i][1]]));};
    // Waterline from west to east, then round the cove; the beach lies behind it.
    const n=k.detail?72:28,curve=(...p)=>{const c=new THREE.CatmullRomCurve3(W(...p).map(([x,z])=>new THREE.Vector3(x,0,z)));return [...Array(n+1)].map((_,i)=>{const v=c.getPoint(i/n);return [v.x,v.z];});};
    // Waterline from west to east, then round the cove; the beach lies behind it.
    const line=curve([454934,225772],[454950,225769],[454985,225765],[455013,225768],[455045,225776],[455075,225788],[455100,225809],[455134,225821],[455165,225836],[455196,225869],[455220,225894],[455235,225920],[455237,225950],[455240,225978],[455254,225990],[455275,225990],[455293,225995],[455306,226010],[455311,226032],[455307,226050]);
    const back=curve([454930,225762],[454938,225752],[454966,225746],[455011,225745],[455044,225752],[455070,225761],[455095,225756],[455112,225765],[455138,225775],[455160,225799],[455196,225840],[455222,225872],[455238,225893],[455250,225930],[455266,225959],[455287,225966],[455312,225977],[455327,225994],[455338,226018],[455330,226036]);
    fill(deep,.62,[...line,...W([455300,226112],[455215,226083],[455140,226066],[455026,226005],[454946,225988],[454934,225960])]);
    const edge=W([454946,225988],[455026,226006],[455140,226067],[455215,226084],[455296,226121]);
    for(let i=1;i<edge.length;i++){
      const [a,b]=edge[i-1],[c,d]=edge[i],m=Math.round(Math.hypot(c-a,d-b)/13);
      for(let j=0;j<m;j++){
        const p=t=>[a+(c-a)*t,b+(d-b)*t],[x,z]=p(j/m),[u,v]=p((j+1)/m),r=5+4*Math.sin(j*2.1+i)**2;
        facet(k,j%3?deep:0x1c6473,[[x,.62,z],[u,.62,v],[u,-5.2,v+9],[x,-5.2,z+9]],[0,.5,1]);
        if(j%3)facet(k,foam,[[x,.8,z-r*.4],[u,.8,v-r*.3],[u,-.9,v+3.4],[x,-.9,z+3.4]],[0,1,.4]);
      }
    }
    const lay=(v,y)=>Math.max(y,k.ground(...v)+.45),mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    const sea=(j,t)=>{const a=line[j],b=line[Math.max(0,j-1)],c=line[Math.min(n,j+1)],l=Math.hypot(c[0]-b[0],c[1]-b[1]);return [a[0]-(c[1]-b[1])/l*t,a[1]+(c[0]-b[0])/l*t];};
    // Shallows and broken lines of surf follow the shore.
    const surf=(j,r,w)=>j<0||j>n?0:r+w*Math.sin(j*.9)+w*Math.sin(j*.37+1);
    for(let i=1;i<=n;i++){
      const t=i/n,bands=[[()=>0,j=>surf(j,24,2),.74,shallow],[j=>surf(j,24,2),j=>surf(j,43,3),.7,0x1f7c89],[()=>-2,j=>surf(j,2.6,1.1),.9,foam]];
      if(t<.62&&i%9>1)bands.push([j=>surf(j,18,2),j=>surf(j,18,2)+3.2*Math.abs(Math.sin(j*pi/9)),.88,foam],[j=>surf(j,34,3),j=>surf(j,34,3)+2.6*Math.abs(Math.sin(j*pi/9+.6)),.86,foam]);
      for(const [r,q,y,c] of bands)if(t<.86||c===foam)facet(k,c,[sea(i-1,r(i-1)),sea(i,r(i)),sea(i,q(i)),sea(i-1,q(i-1))].map(([x,z])=>[x,y,z]));
      for(let j=0;j<4;j++){
        const p=(a,b)=>{const v=mix(line[a],back[a],b);return [v[0],lay(v,.95),v[1]];};
        facet(k,j?sand:0xc9ae80,[p(i-1,j/4),p(i,j/4),p(i,(j+1)/4),p(i-1,(j+1)/4)]);
      }
    }
    // Western islet, the terrace of the pinnacles and the green headland.
    const reef={lean:.97,colors:[0x3f3d35,0x5e5949,0x716a56],cap:0x77705a};
    crag(k,W([455144,225991],[455176,225983],[455211,225985],[455232,225995],[455250,226008],[455230,226024],[455202,226043],[455162,226071],[455142,226043],[455137,226020]),-5,8.4,reef);
    crag(k,W([455154,226003],[455172,225997],[455192,225996],[455222,226005],[455206,226019],[455182,226022],[455160,226034]),1,13,{lean:.8});
    crag(k,W([455205,226087],[455234,226072],[455274,226053],[455312,226058],[455318,226088],[455295,226110],[455257,226103],[455226,226101]),-5,9.6,reef);
    crag(k,W([455300,226058],[455332,226054],[455378,226064],[455386,226098],[455382,226120],[455340,226121],[455300,226111]),-5,17,{lean:.83});
    crag(k,W([455236,226078],[455262,226067],[455300,226062],[455306,226076],[455270,226084],[455240,226088]),3,6.4,{lean:.9,cap:0xbfae88});
    // The sphinx with its flat head, and the pair of smaller pinnacles.
    // Western cliff that closes the bay.
    crag(k,W([454928,225766],[454946,225764],[454952,225800],[454944,225850],[454953,225905],[454948,225960],[454958,225992],[454946,225996],[454930,225982]),-5,14,{lean:.9});
    const tower=(x,z,r,y,h,head)=>{
      const o=(q,dx=0)=>Array.from({length:9},(_,i)=>[x-455190+dx+q*Math.cos(i*.698)*(1+.2*Math.sin(i*2.3)),z-225960+q*.8*Math.sin(i*.698)*(1+.2*Math.cos(i*3.1))]);
      crag(k,o(r),y,h,{lean:.52,cap:0xd2c29b});
      crag(k,o(r*.62,r*.12),y+h*.93,head,{lean:.95,colors:[0xb7a47c,0xcdbb93,0xb09b72],cap:0xd8c9a4});
    };
    tower(455294,226067,10.5,7,10,5.4);
    tower(455259,226076,5.6,7.5,7,3.4);
    tower(455245,226080,5,7,8.6,3);
    // Spray of the sea flute, through a hole in the terrace.
    for(let i=0;i<9;i++)k.shape(tree,i%2?0xffffff:0xe6f3f3,455226-455190+Math.sin(i*2.4)*i*.24,5+i*1.35,226089-225960+Math.cos(i*2.4)*i*.2,1.2+i*.34,2.1,1.2+i*.34,i);
    for(let i=0;i<(k.detail?34:14);i++){
      const a=i*2.4,[u,v,r,y]=i%5<2?[-5,46,17,14.3]:[156,130,27,12.3],q=r*Math.sqrt((i+.5)/40);
      k.shape(tree,[0x3f6f39,0x587f3f,0x2f5f35][i%3],u+q*Math.cos(a)*1.4,y+.6,v+q*Math.sin(a)*.62,5,3.6,5,i);
    }
    for(let i=0;i<13;i++){const j=(.1+i*.064)*n|0,[x,z]=mix(back[j],line[j],.14);palm(k,x,z,7+i%4,Math.max(0,k.ground(x,z)-.5));}
    if(k.detail)for(let i=0;i<26;i++){
      const j=3+i*2.4|0,[x,z]=mix(line[j],back[j],.42+i%3*.13),y=lay([x,z],.9);
      k.box(0x77513c,x,y+1.2,z,.1,2.4,.1);k.shape(cone,[0xda5942,0xeaba3b,0x3492b0][i%3],x,y+2.6,z,3.6,1,3.6);
    }
  }

  return [
    {group,id:'klayar',base:0,name:'Pantai Klayar',alias:['Seruling Samudra Klayar','Seruling Laut'],kind:'park',h:24,pad:12,draw:klayar,view:{zoom:215,bearing:158,pitch:40,scaled:false,minY:-6}}
  ];
}
