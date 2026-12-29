import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, round, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    madiunKA:[519015.42,158917.52,.0047,187.4,16.8,11,[[-59,-7.4,-48,-7.6,-48,-5.6,-2,-6,-2,-7.8,93.4,-8.4,93.7,8.4,76.5,8.4,76.4,-.9,57.4,-.9,57.6,5.4,43,5.5,43,4.6,-30.5,5,-30.5,7.9,-93.7,8.4,-93.7,-3.7]]],
    peronMN:[519055.76,158899.53,.009,175.3,23.6,10,[[-87,-12,-87,12,-42,12,-42,10,64,9,64,4,66,4,66,-4,88,-4,88,-12]]],
    pahlawanMadiun:[518472.6,159596.8,-.195,194,28,26,[[-105,-12,-55,-9,22,-12,22,9,-105,12]]],
    merlionMN:[518564.9,159614.9,0,18,16,9,[[-9,-8,9,-8,9,8,-9,8]]]
  };
}

export function rows({ group, pi, cream, white, ochre, tile, grey, slate, shade, gold, green, disc, cone, sphere, tree }){
  function station(k){
    const {box,beam}=k;
    for(const [x,z,w,d] of [[-62,1.8,63,12],[13.5,-1.2,88,12],[75,-4.6,36,7],[85,3.2,17,10]]){
      box(white,x,3,z,w,6,d);
      box(grey,x,.54,z,w+.3,1.08,d+.3);
      hipped(k,x,z,w,d,6,3,tile,{over:.65});
      row(k,wall(x,z+d/2,0,w-2),Math.floor(w/4),1.1,2.1,3.1,{trim:slate});
    }
    // Passenger entrance, with the projecting gable facing the station square.
    box(white,12,3.6,6,19,7.2,8);
    box(shade,12,2.7,10.1,13,5,.24);
    for(let i=-2;i<=2;i++)box(0xffda91,12+2.1*i,2.7,10.25,1.94,4,.18);
    pitched(k,12,7,13,22,7.2,3.7,tile,pi/2);
    facet(k,white,[[1,7.2,13.4],[23,7.2,13.4],[12,10.9,13.4]],[0,0,1]);
    for(const s of [-1,1]){
      box(white,12+8*s,3.6,12,.88,7.2,.88);
      beam(slate,[12,10.65,13.5],[12+10*s,7.3,13.5],.34);
    }
    box(slate,12,6.75,13.1,17,1.6,1.1);
    sign(k,wall(12,13.7,0,16),'KAI   Madiun',6.75,1.28,'#fff7ee',.06);
    for(const z of [-13,-23]){
      pitched(k,37,z,168,10,7.7,1.9,grey);
      for(let i=-6;i<=6;i++){
        const x=37+i*13;
        box(slate,x,3.9,z,.24,7.8,.24);
        if(k.detail)for(const s of [-1,1])beam(slate,[x,5.4,z],[x,7.7,z+4*s],.17);
      }
    }
  }

  function promenade(k){
    const {box,beam,shape}=k,x=-94;
    box(0xd9cda9,-39,.49,0,122,.46,13);
    for(const s of [-1,1]){
      box(0x337e8c,-35,.79,s*4.4,94,.2,2.2);
      for(let i=0;i<13;i++){
        const u=-80+i*8;
        if(Math.abs(u+27)<9)continue;
        box(slate,u,2.1,s*5.8,.13,4.2,.13);
        shape(sphere,0xffe7a9,u,4.35,s*5.8,.9,.9,.9);
        box(cream,u,1,s*2.4,1.2,1.1,1.2);
        shape(tree,green,u,2,s*2.4,2,1.7,2);
      }
    }
    // The Kaaba replica stands on the promenade west of the main road.
    box(white,-27,.92,3,17,.55,12);
    box(0x1c2025,-27,5,3,7.6,8,7.6);
    box(gold,-27,7.55,3,7.72,.56,7.72);
    box(gold,-25,4,6.84,1.6,3,.16);
    for(const s of [-1,1]){
      box(white,-27,2.2,3+s*5.5,16,2.3,.42);
      row(k,wall(-27,3+s*5.7,s>0?0:pi,16),9,1.15,1.34,1.85,{color:ochre,geo:round});
    }
    // Four curved lattice legs, two observation decks and the lit globe.
    const levels=[[.5,5.2],[4.6,3.35],[8.2,2.34],[13.4,1.3],[19,.76],[24,.43]];
    for(let j=1;j<levels.length;j++){
      const [a,r]=levels[j-1],[b,t]=levels[j];
      for(const i of [-1,1])for(const s of [-1,1]){
        const at=(y,w)=>[x+i*w,y,s*w];
        beam(ochre,at(a,r),at(b,t),.42);
        if(k.detail)for(let m=0;m<4;m++){
          const edge=(f,h)=>[x+i*(r+(t-r)*f),a+(b-a)*f,s*h*(r+(t-r)*f)];
          for(const h of [-1,1]){
            const p=edge(m/4,h),q=edge((m+1)/4,-h);
            beam(gold,p,q,.085);
            beam(gold,[x+p[2],p[1],p[0]-x],[x+q[2],q[1],q[0]-x],.085);
          }
        }
      }
      if(j<=2||j===5)box(slate,x,b,0,2*t+1,.55,2*t+1);
    }
    shape(sphere,gold,x,25,0,2.5,2.5,2.5);
    // Merlion fountain across Jalan Pahlawan.
    shape(disc,cream,94,.5,0,17,1,15);
    shape(disc,0x419bab,94,1,0,16,.22,14);
    shape(cone,white,96,3,0,4.2,5,4.2);
    shape(sphere,white,95.6,6,0,3.9,4.3,3.9);
    shape(sphere,cream,94.3,6.1,0,3,2.9,2.8);
    for(const s of [-1,1]){
      shape(sphere,white,95,7.65,s*1.1,.9,.95,.9);
      shape(sphere,shade,93.25,6.65,s*.65,.32,.32,.32);
      for(let j=0;j<5;j++)shape(cone,white,96+j*.48,4.8-j*.56,s*1.4,1.45,2.6,1.1);
    }
    for(let j=0;j<12;j++){
      const at=i=>[93-i*.48,5.55+.11*i-.04*i*i,0];
      beam(0x9fe4f2,at(j),at(j+1),.17);
    }
  }

  return [
    {group,id:'madiunKA',name:'Stasiun Madiun',kind:'transit',h:11.5,parts:['peronMN'],pad:10,draw:station,view:{zoom:83,bearing:17,pitch:20}},
    {group,id:'pahlawanMadiun',name:'Pahlawan Street Center',alias:['Pahlawan Street Center Madiun','Menara Eiffel Madiun'],kind:'park',h:27,parts:['merlionMN'],pad:13,draw:promenade,view:{zoom:142,bearing:157,pitch:29}}
  ];
}
