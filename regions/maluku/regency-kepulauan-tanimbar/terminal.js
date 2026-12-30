import { wordmark } from '../../../src/models/state-companies/kit.js';

// Metres in the WPAS airfield grid. The long edge of the apron facade
// runs from (-342.6,89.6) to (-291.8,113.7). Local +z faces the car park.
const angle=-Math.atan2(24.1,50.8),c=Math.cos(angle),s=Math.sin(angle);
export function mathildaDropOff(x,z){
  const u=(x+329)*c-(z-125.5)*s,v=(x+329)*s+(z-125.5)*c;
  return Math.abs(u)<25&&v>15&&v<43;
}

export function mathildaTerminal(k){
  const point=(x,y,z)=>[-329+c*x+s*z,y,125.5-s*x+c*z];
  const box=k.frame(-329,125.5,angle);
  const white=0xe7e7e1,blue=0x204789,glass=0x334659,steel=0xaab8c6,roof=0x665764;
  const beam=(color,a,b,r)=>k.beam(color,point(...a),point(...b),r);
  const label=(text,x,y,z,h)=>wordmark(k,text,...point(x,y,z),h,angle+(z<0?Math.PI:0),'#ff7329','900');
  const panel=(color,...points)=>{
    const m=k.m,i=m.next;
    m.c.setHex(color);
    for(const p of points)m.vertex(...point(...p));
    m.indices.push(i,i+1,i+2);
    if(points.length===4)m.indices.push(i,i+2,i+3);
  };

  // Recessed hall between the two wider ends of the footprint.
  box(0x999a99,0,.23,-1,39,.46,52);
  box(glass,0,3.15,-2,39,5.7,37);
  box(white,0,5.9,-2,40,1,38);
  for(const side of [-1,1]){
    box(white,side*23.7,3,-23.5,9,6,7);
    box(white,side*23.7,3,7.6,9,6,13);
    box(0xa55344,side*23.7,6.1,7.6,9.6,.25,13.7);
    box(blue,side*23.7,.35,14.1,9,.7,.2);
    for(let j=0;j<4;j++)box(glass,side*(21+j*1.4),3.15,14.16,1.1,3.15,.15);
    box(blue,side*23.7,.3,-27,9,.6,.2);
    box(blue,side*27.9,3,-27,.66,6,.38);
    for(let j=0;j<4;j++){
      const x=side*(21+j*1.4);
      box(glass,x,2.95,-27.1,1.07,3.6,.15);
      box(white,x,2.85,-27.2,1.1,.13,.12);
    }
    // Shallow wing roofs flanking the steep central ridge.
    const a=side*8,b=side*20;
    const start=side>0?-21:17,end=-4-start;
    panel(0x92828a,[a,7.7,start],[a,7.7,end],[b,6.45,end],[b,6.45,start]);
    for(const z of [-21,17])panel(white,[a,6.35,z],[a,7.7,z],[b,6.45,z]);
    for(const z of [-21,17])beam(steel,[a,7.7,z],[b,6.45,z],.23);
  }
  // Gable glazing and metal roof. Both ends have a raised verge.
  for(const side of [-1,1]){
    const x=side*8.2;
    const ends=side>0?[-22,18]:[18,-22];
    const [a,b]=ends;
    panel(roof,[0,17.4,a],[0,17.4,b],[x,7.1,b],[x,7.1,a]);
    const z=side<0?-21:17;
    panel(glass,[-side*8.2,6.25,z],[side*8.2,6.25,z],[0,17.4,z]);
    for(const sign of [-1,1]){
      beam(blue,[0,17.5,z+side],[sign*8.3,7,z+side],.39);
      beam(white,[0,17.5,z+side*1.3],[sign*8.3,7,z+side*1.3],.12);
      beam(0x454157,[0,17.5,z+side],[sign*.64,18.6,z+side],.065);
    }
    if(k.detail){
      for(let j=-5;j<=5;j++){
        const h=10.9-Math.abs(j)*1.8;
        box(steel,j*1.34,6.4+h/2,z+side*.1,.066,h,.09);
      }
      for(let j=0;j<7;j++)box(steel,0,6.65+j*1.48,z+side*.1,15.6-j*2.18,.064,.1);
      for(let j=0;j<5;j++){
        for(let i=j-5;i<5-j;i+=2){
          const y=6.65+j*1.48,d=z+side*.14;
          for(const t of [-1,1])beam(steel,[(i+1)*1.34,y,d],[(i+1+t)*1.34,y+1.48,d],.032);
        }
      }
    }
  }
  // Airside colonnade, continuous transom and orange name above the fascia.
  box(white,0,5.85,-23.7,57.8,1,7.4);
  for(const y of [5.34,6.37])box(blue,0,y,-27.45,57.8,.1,.12);
  box(0x566b7b,0,4.56,-27,38,1.52,.2);
  for(let j=-2;j<=2;j++)box(blue,j*9.3,2.15,-26.64,.56,4.3,.64);
  label('BANDAR UDARA',8.45,6.94,-27.5,.85);
  label('MATHILDA BATLAYERI',-4.25,7.08,-27.5,1.29);
  // Apron service lane and pedestrian crossing to the terminal.
  box(0x737879,0,.23,-29.15,64,.46,3.3);
  for(const v of [-31,-37])box(white,-26,.46,v,198,.08,.16);
  for(let i=-2;i<=2;i++)box(white,2*i,.5,-34,1,.08,5.7);
  const lamp=k.frame(-329,125.5,angle,true);
  box(steel,23,7.5,-29,.26,15,.26);
  box(steel,23,14.9,-29,2.6,1.4,.2);
  for(const x of [22.2,23,23.8])for(const y of [14.6,15.2])lamp(white,x,y,-29.2,.64,.5,.3);
  if(k.detail){
    for(let i=-14;i<=14;i++)box(steel,i*1.32,4.56,-27.14,.052,1.52,.06);
    box(steel,0,4.56,-27.14,38,.06,.06);
    for(const z of [-20.57,16.57]){
      for(let i=-9;i<=9;i++)box(steel,i*2,2.9,z,.085,5.1,.14);
      for(const y of [1.5,2.7,3.9,5])box(steel,0,y,z,38,.085,.14);
      for(const x of [-8,4])box(0x172c3a,x,1.98,z+Math.sign(z)*.12,2.6,3.1,.14);
    }
    for(const x of [-8,4]){
      for(let j=0;j<4;j++)box(j%2?blue:0xbf4733,x,.41-j*.055,-26.8-j*.52,3,.14,.56);
    }
    for(const x of [-13,-2,10]){
      box(0x818481,x,.72,-26,5,.56,1.1);
      box(0x52723a,x,1.12,-26,4.7,.45,.96);
    }
  }
  // Landside covered drop-off with paired blue V supports.
  box(0x984e41,0,5.86,20.7,39.6,.42,9.2);
  box(white,0,5.58,25.25,39.6,.24,.27);
  for(const side of [-1,1]){
    for(const t of [-1,1])beam(blue,[side*11,.3,24],[side*11+t*4,5.65,24],.22);
    box(white,side*11,.48,24,1.5,.96,1.2);
    beam(white,[0,11,25.5],[side*5,5.8,25.5],.35);
    const a=side>0?17:26,b=43-a;
    panel(roof,[0,11,a],[0,11,b],[side*5,5.8,b],[side*5,5.8,a]);
  }
  label('BANDAR UDARA',0,7,25.8,.83);
  label('MATHILDA BATLAYERI',0,5.68,25.8,1.15);
}
