import { hipped } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    arjunaDieng:[339957.54,113201.54,-1.6174,9.2,8.8,9.5,[[-21.4,-7.4,-21.4,1.4,-30.6,1.4,-30.6,-7.4]]]
  };
}

export function rows({ group, pi, andesite, pale, deep, black, turned, around, stair, courses }){
  // The Arjuna group at Dieng: square cells whose roofs repeat them in small.
  function dieng(k){
    k=turned({...k,small:true},-26,-3);
    const cell=(x,z,w,h,yaw,{porch=1.1,base=1,deepB=0}={})=>{
      const t=turned(k,x,z,yaw),u=h-base,s=w/2;
      let y=courses(t,0,[[w+1.7,w+1.7+deepB,base*.6],[w+1.4,w+1.4+deepB,base*.4,pale],[w+.8,w+.8,.3],[w+.5,w+.5,.22,pale],[w+.2,w+.2,.2]]);
      const top=base+u*.42,body=top-y;
      y=courses(t,y,[[w-.3,w-.3,body-.55],[w,w,.2,pale],[w+.45,w+.45,.2],[w+.2,w+.2,.15,pale]]);
      if(k.detail)around(t,4,q=>{
        const f=base+.72,m=f+(body-.55)/2;
        for(const e of [-s+.3,-.52,.52,s-.3])q.box(pale,e,m,s-.12,.28,body-.6,.16);
        q.box(deep,0,m,s-.12,.62,body*.5,.12);q.box(pale,0,m+body*.32,s-.08,.95,.22,.2);
      });
      // Three shrinking storeys with corner turrets.
      let r=w-.5,step=(h-y)/3.65;
      for(let i=0;i<3;i++){
        const c=r;
        if(k.detail)for(const a of [-1,1])for(const b of [-1,1])t.box(andesite,a*(c/2+.02),y+step*.34,b*(c/2+.02),.42-i*.08,step*.68,.42-i*.08);
        const q0=y;y=courses(t,y,[[r-.35,r-.35,step*.62],[r,r,step*.16,pale],[r-.15,r-.15,step*.14]]);
        if(k.detail)around(t,4,q=>{q.box(andesite,0,q0+step*.36,r/2-.12,r*.34,step*.72,.36);q.box(deep,0,q0+step*.32,r/2+.07,r*.16,step*.42,.06);});
        step*=.97;r*=.7;
      }
      courses(t,y,[[r,r,(h-y)*.4],[r*1.2,r*1.2,(h-y)*.2,pale],[r*.6,r*.6,(h-y)*.4]]);
      if(porch){
        const z1=s+porch/2-.1,b=base+.3;
        t.box(andesite,0,b+body*.4,z1,1.7,body*.8,porch);t.box(pale,0,b+body*.82,z1,2.1,.2,porch+.3);t.box(andesite,0,b+body*.93,z1,1.5,.35,porch);
        t.box(black,0,b+body*.33,s+porch-.08,.75,body*.6,.1);
        stair(t,0,s+porch,1.4,4,base+.2,.27);
        for(const e of [-1,1])t.box(andesite,e*.82,(base+.3)/2,s+porch+.5,.24,base+.3,1.05);
      }
    };
    k.box(0x9b9689,0,.06,0,9.2,.12,8.8);
    cell(0,0,4.2,9,0,{base:1.1,porch:.95});
    // Semar, the long low cell that faces Arjuna.
    const q=turned(k,-.6,10.9,pi-.05);
    courses(q,0,[[5.6,4.4,.5],[5.3,4.1,.2,pale],[4.7,3.4,.2],[4.4,3.1,1.9],[4.8,3.5,.2,pale],[5.1,3.8,.2]]);
    hipped(q,0,0,4.9,3.6,3.2,.55,andesite,{over:.1,cut:.55,eave:pale});
    q.box(andesite,0,1.7,1.7,1.5,2,.5);q.box(black,0,1.7,1.98,.75,1.6,.06);
    for(const s of [-1,1]){q.box(black,s*1.6,2.1,1.55,.3,.45,.1);for(let i=-1;i<2;i++)q.box(black,s*2.2,2.1,i,.1,.45,.3);}
    stair(q,0,1.9,1.3,3,.8,.24);
    cell(26.6,2.2,3.2,7.2,-.03,{porch:.8,base:.8});
    cell(37.4,2.3,3.3,8.2,-.03,{porch:.9,base:1.5,deepB:.3});
    cell(51.2,2,2.9,6.5,-.03,{porch:.95,base:.5});
    // Bases of two vanished temples.
    for(const z of [11.6,-7.8]){k.box(andesite,36.9,.3,z,4.4,.6,3.6);k.box(pale,36.9,.7,z,3.8,.2,3);}
  }

  return [
    {group,id:'arjunaDieng',name:'Kompleks Candi Arjuna Dieng',alias:['Candi Arjuna','Candi Dieng','Candi Semar','Candi Srikandi','Candi Puntadewa','Candi Sembadra'],kind:'culture',h:9.6,parts:['dieng2','dieng3','dieng4','dieng5'],pad:3,draw:dieng,view:{zoom:50,bearing:-50,pitch:20}}
  ];
}
