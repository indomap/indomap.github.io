import { facet } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    tumpakSewu:[673108,226545,0,250,250,112,[[-60,-98,20,-104,62,-90,86,-60,96,-10,92,52,70,84,30,100,-52,98,-96,62,-106,0,-96,-60]]]
  };
}

export function rows({ pi, ball, crown }){
  // Curtain of a thousand threads around a bowl in the gorge of the Glidik.
  function curtain(k){
    const {shape,beam,detail}=k,n=detail?64:28,flat=!k.ground(0,-125);
    const lump=detail?ball:crown,wet=0x4d463d,earth=0x7a5b42,moss=0x577a3a,leafy=0x44703a,water=0xf1f7f6;
    // Bearings run from the river mouth in the south, east about to the south-west.
    const from=.29*pi,to=1.94*pi,ang=t=>{const a=(from+(to-from)*t);return a;};
    const outer=112,noise=(i,j)=>Math.sin(i*2.13+j*1.7)*Math.cos(i*.77-j*2.9);
    const dir=a=>[Math.sin(a),Math.cos(a)];
    const radius=a=>74+5*Math.sin(a*2+.4)+4*Math.sin(a*5);
    const top=i=>{const [s,c]=dir(ang(i/n)),end=Math.min(1,i/n/.13,(1-i/n)/.13);
      const g=flat?88+10*Math.sin(ang(i/n)*1.5):Math.min(106,Math.max(62,k.ground(s*outer,c*outer)+5));return g*(.55+.45*end**.7);};
    const tops=[...Array(n+1)].map((_,i)=>top(i)),rim=i=>(tops[Math.max(0,i-1)]+2*tops[i]+tops[Math.min(n,i+1)])/4+noise(i,9)*1.6;
    const at=(i,h)=>{const a=ang(i/n),[s,c]=dir(a),y=rim(i)*h-(h?0:4),r=radius(a)-(h<.99?3.5*(1-h)+2.4*noise(i,Math.round(h*5)):0);return [s*r,y,c*r];};
    const steps=[0,.22,.45,.68,.88,1];
    for(let i=0;i<n;i++){
      const a=ang((i+.5)/n),[s,c]=dir(a),t=i/n;
      for(let j=1;j<6;j++)facet(k,j===5||(i*7+j*3)%11<2?moss:t<.3||t>.8?((i+j)%3?earth:0x8a6549):(i+j)%3?wet:0x5d5347,
        [at(i,steps[j-1]),at(i+1,steps[j-1]),at(i+1,steps[j]),at(i,steps[j])],[-s,.1,-c]);
      // Wooded ground from the lip back to the natural slope.
      const back=(i,q)=>{const [s,c]=dir(ang(i/n)),r=radius(ang(i/n)),o=r+(outer+8-r)*q,g=flat?rim(i)-6*q:k.ground(s*o,c*o)+.4;return [s*o,q<1?Math.max(g,rim(i)+(g-rim(i))*q*q):g-1,c*o];};
      for(const [p,q] of [[0,.33],[.33,.66],[.66,1]])facet(k,p?0x557f3d:leafy,[back(i,p),back(i+1,p),back(i+1,q),back(i,q)]);
      for(let j=0;j<(detail?3:i%2);j++){const [x,y,z]=back(i,.12+(i*5+j*3)%7*.12);shape(crown,[0x2f6236,0x3c7241,0x4f8240,0x64914a][(i+j)%4],x,y+3.5,z,9+i%4,10+j*3,9+i%3,i);}
    }
    // Water: many thin threads, thickest where the river goes over the lip.
    const m=detail?120:46;
    for(let i=0;i<m;i++){
      const t=.3+.5*i/m,a=ang(t),e=t*n,j=Math.floor(e),f=e-j,main=Math.abs(a-1.02*pi)<.13,[s,c]=dir(a);
      if(!main&&(i*13)%9<2)continue;
      const w=main?1.3:.16+(i*29%10)*.045,first=main||i%4?5:4-i%3%2;
      const p=(h,u)=>{const A=at(j,h),B=at(Math.min(n,j+1),h),out=1.3+(main?2.5*Math.sin((1-h)*pi*.6):1.1*(1-h))+(i%3)*.25;return [A[0]+(B[0]-A[0])*f-s*out+c*u,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f-c*out-s*u];};
      for(let q=first;q;q--){const h=steps[q]*.995,l=steps[q-1]+(q<2?.03:0),x=w*(2-h),y=w*(2-l);
        facet(k,q<2&&!main?0xdcebec:water,[p(h,-x),p(h,x),p(l,y),p(l,-y)],[-s,.05,-c]);}
    }
    // Floor of the bowl: gravel, braided streams and mist.
    const gy=(x,z)=>k.ground(x,z)+.9;
    const strip=(color,path,w,up=.35)=>{
      const pts=path.flatMap(([x,z],i)=>i<path.length-1?[0,1/3,2/3].map(t=>[x+(path[i+1][0]-x)*t,z+(path[i+1][1]-z)*t]):[[x,z]]);
      const q=pts.map(([x,z],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=w*(i%2?1.06:.94);
        return [-1,-.5,0,.5,1].map(s=>{const u=x-s*(b[1]-a[1])/l*r,v=z+s*(b[0]-a[0])/l*r;return [u,gy(u,v)+up,v];});});
      for(let i=1;i<q.length;i++)for(const j of [0,1,2,3])facet(k,color,[q[i-1][j],q[i-1][j+1],q[i][j+1],q[i][j]]);
    };
    strip(0x6c675b,[[-4,-66],[0,-46],[6,-24],[14,-2],[22,20],[30,42],[36,60],[40,76]],25,.1);
    strip(0x8a7f6b,[[4,-46],[10,-22],[22,2],[28,28],[40,56],[44,76]],5);
    for(const line of [[[-42,-20],[-20,-8],[2,-6],[17,4]],[[-52,18],[-30,34],[-4,40],[22,28]],[[-8,-54],[6,-30],[20,-2],[26,26],[38,54],[43,74]]])strip(0xb9d3d2,line,1.6,.6);
    for(let i=0;i<(detail?46:16);i++){
      const a=pi*(.75+1.15*(i*17%46)/46),r=48+(i*7%5)*3.4,x=r*Math.sin(a),z=r*Math.cos(a);
      shape(lump,i%3?0x5b564b:0x6f7a4c,x,gy(x,z)+.6,z,3+i%3,2.4,3.4+i%2,i);
    }
    for(let i=0;i<(detail?26:10);i++){
      const a=pi*(.86+.62*i/26*(detail?1:2.6)),r=61-i*7%5,x=r*Math.sin(a),z=r*Math.cos(a);
      shape(lump,i%2?0xe3eeec:0xcfdedb,x,gy(x,z)+.6,z,5+i*5%7,2+i*3%4,5,a);
    }
    // Second cascade over the mossy steps in the south-west.
    for(let i=0;i<6;i++){const x=-68+i*2.6,z=24+i*5,b=p=>[x+p*30,Math.max(gy(x+p*30,z+p*12)+.9,34*(1-p)**1.6),z+p*12];for(let q=0;q<4;q++)beam(water,b(q/4),b((q+1)/4),.5);}
  }

  return [
    {group:'Bromo dan Jember',id:'tumpakSewu',base:436,name:'Air Terjun Tumpak Sewu',alias:['Coban Sewu','Tumpak Sewu Semeru'],kind:'landmark',h:125,pad:30,draw:curtain,view:{zoom:190,bearing:18,pitch:30,scaled:false}}
  ];
}
