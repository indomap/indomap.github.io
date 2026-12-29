// Sculpted cross sections in local metres. The same faces are used for
// the two plaza studies and for the figures on the complete monument.
import { drum } from './architecture.js';

const bronze=0x527568,light=0x759081,shade=0x324f49,dark=0x253c39,
  edge=0x98a18a,gilt=0xcba052,ochre=0x8d673a,silver=0xbcbdb5;

// Each section is [distance along axis, transverse offset, depth, radii].
// Tapered sections let the beak hook down and the feathers curl outwards.
function sculpt(k,x=0,y=0,z=0,scale=1,yaw=0){
  const c=Math.cos(yaw),s=Math.sin(yaw),m=k.m;
  function loft(color,axis,rows,n=k.detail?14:7){
    const start=m.next;
    m.c.setHex(color);
    for(const [t,u,v,r,h] of rows)for(let j=0;j<n;j++){
      const a=j*2*Math.PI/n,b=u+r*Math.sin(a),d=v+h*Math.cos(a);
      const [X,Y,Z]=axis==='y'?[b,t,d]:axis==='z'?[b,d,t]:[t,b,d];
      m.vertex(x+scale*(c*X+s*Z),y+scale*Y,z+scale*(c*Z-s*X),0,0,0);
    }
    const flip=(axis!=='y')!==(rows[0][0]>rows.at(-1)[0]);
    for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){
      const a=start+i*n+j,b=start+i*n+(j+1)%n;
      if(flip)m.indices.push(a,a+n,b,b,a+n,b+n);
      else m.indices.push(a,b,a+n,b,b+n,a+n);
    }
    const end=start+(rows.length-1)*n;
    for(let j=1;j<n-1;j++){
      if(flip)m.indices.push(start,start+j,start+j+1,end,end+j+1,end+j);
      else m.indices.push(start,start+j+1,start+j,end,end+j,end+j+1);
    }
  }
  function oval(color,x,y,z,w,h,d){
    const count=k.detail?7:3;
    loft(color,'y',Array.from({length:count+1},(_,i)=>{
      const a=Math.PI*i/count,r=Math.sin(a)/2;
      return [y-Math.cos(a)*h/2,x,z,w*r,d*r];
    }),k.detail?10:6);
  }
  return {loft,oval,detail:k.detail};
}

// The original study of Wisnu ends at the upper arms. The sash crosses
// one shoulder and the pendant follows the curve of the collar.
function wisnu({loft,oval,detail},crown){
  loft(bronze,'y',[[0,0,0,3.7,2],[3,0,0,4,2.1],[7,0,0,5.5,2.5],[10,0,0,5.3,2],[11,0,0,2.4,1.9],[13,0,0,1.75,1.6]]);
  for(const side of [-1,1]){
    oval(bronze,side*2.1,7.8,1.54,5,3.1,2.25);
    loft(bronze,'y',[[6,side*5.5,0,1.3,1.65],[9,side*5,0,1.85,2],[10.5,side*4.6,0,1.3,1.4]]);
    oval(shade,side*5.55,6.3,0,3,.6,3.65);
    oval(light,side*4.4,10.4,0,5,.65,4);
    for(let j=0;j<5;j++)oval(j%2?edge:light,side*j*.78,8.5+j*j*.103,2.75-j*.12,.92,.85,.6);
  }
  loft(shade,'y',[[0,3.1,1.3,.7,.35],[7,3.7,2.25,.8,.4],[10.5,3.7,1.55,.85,.75]]);
  oval(gilt,0,8.3,2.95,1.1,1.45,.6);
  // Jaw, cheeks, temples, nose and closed eyelids.
  loft(light,'y',[[11.5,0,1,.72,.95],[12.2,0,.6,1.58,1.8],[13.8,0,.42,2.14,2.15],[16,0,.14,2.22,2.18],[17,0,0,1.9,1.9]]);
  loft(bronze,'y',[[13.15,0,2.48,.48,.38],[13.45,0,2.67,.38,.46],[15,0,2.27,.22,.23]]);
  oval(shade,0,12.8,2.55,1.33,.19,.26);
  oval(light,0,12.59,2.44,1.08,.24,.3);
  oval(edge,0,20.2,0,2.6,.46,2.6);
  for(const y of [15.5,16.1])oval(crown,0,y,0,5.55,.44,5.55);
  for(const side of [-1,1]){
    oval(shade,side*.96,14.22,2.35,1.25,.2,.24);
    oval(bronze,side*.98,14.65,2.26,1.62,.32,.35);
    oval(bronze,side*2.14,13.55,.15,.64,2.4,1.1);
    oval(crown,side*2.12,12.6,.54,.64,.86,.53);
    if(detail)for(let j=0;j<7;j++)oval(edge,side*j*.62,9.2+j*j*.039,2.72-j*.09,.36,.45,.32);
  }
  loft(crown,'y',[[15.4,0,0,2.55,2.54],[16.4,0,0,2.8,2.6],[18.3,0,0,2,2],[19.6,0,0,1.24,1.24],[20.2,0,0,1.32,1.32],[22.5,0,0,.12,.12]]);
  for(let i=-4;i<=4;i++){
    const a=i*.41;
    loft(crown===gilt?ochre:bronze,'y',[[16,2.55*Math.sin(a),2.5*Math.cos(a),.43,.38],[17,2.54*Math.sin(a),2.45*Math.cos(a),.51,.4],[19,1.8*Math.sin(a),1.8*Math.cos(a),.04,.04]],6);
  }
  oval(gilt,0,16,2.65,.96,1.7,.63);
}

function bird({loft,oval,detail}){
  loft(shade,'y',[[0,0,-2,7,4],[4,0,-2,5.6,4.6],[9,0,-1,5,5],[13,0,-1,4,4]]);
  oval(bronze,0,10,0,13,11,12);
  // Upper and lower mandibles with a recessed opening.
  loft(bronze,'z',[[3,0,10,4,2.1],[6.5,0,10,3.45,2.15],[10,0,9.55,2.35,1.45],[13,0,9.75,1.55,1.25],[14.4,0,9.15,.95,1.2],[15,0,8.4,.52,.88],[14.85,0,7.5,.09,.1]]);
  loft(dark,'z',[[3,0,8,4,.9],[7,0,7.7,2.7,.55],[10,0,7,1,.19]]);
  loft(bronze,'z',[[2,0,7.4,4,1.65],[7,0,6.7,3,.94],[11,0,6.1,1.5,.5],[13,0,6.55,.16,.12]]);
  for(const side of [-1,1]){
    oval(shade,side*3.55,11.95,4.25,4,3.3,2.4);
    oval(light,side*3.65,11.8,5.1,2.5,2.25,1.7);
    oval(dark,side*2.13,10.97,8.1,.94,.7,.89);
    loft(light,'x',[[side*1,12.4,5,.5,.6],[side*4,13.65,4,1,1.55],[side*6,14.3,2,.85,1],[side*7,16,0,.06,.06]]);
    for(let j=0;j<4;j++){
      const h=7+j*1.1;
      loft(j%2?light:bronze,'x',[[side*4,h,1,1,2],[side*7,h+.8,-1,1.3,1.8],[side*9,h+3,-4,.08,.1]],6);
    }
    if(detail)for(let j=0;j<10;j++){
      const a=j*.58;
      oval(light,side*(5.9+Math.sin(a)),9+Math.cos(a)*1.45,2.2,.76,.86,.9);
    }
  }
  for(let j=-2;j<=2;j++)oval(bronze,j*1.2,15-Math.abs(j)*.5,1,1.7,2.3,3.5);
}

export function plazaWisnu(k){
  k.shape(drum,shade,0,.6,0,16,1.2,12);
  k.shape(drum,edge,0,1.35,0,17,.4,13);
  wisnu(sculpt(k,0,1.55,0,1),bronze);
}

export function plazaGaruda(k){
  // Open forecourt towards Lotus Pond, with low stone steps under the bust.
  k.box(0x829554,0,.14,25,42,.28,36);
  for(let i=0;i<4;i++)k.box(0xb6aa92,0,.33+i*.16,11-i,32-i*.6,.33,1.2);
  k.box(0xb6a785,0,.6,0,30,1.2,15);
  const kit=sculpt(k,0,1.2,0);
  for(const side of [-1,1]){
    kit.loft(shade,'y',[[0,side*8,-2,6,5],[6,side*8,-3,6,5],[10,side*8,-4,5,4],[12,side*7,-5,3,3]]);
    // Raised scrolls on the stone panels beside the head.
    for(let j=0;j<2;j++){
      const x=side*(8.3+j*3.1),y=6.4+j*1.4;
      kit.oval(bronze,x,y,1,5,5.5,3);
      if(k.detail)for(let i=0;i<24;i++){
        const a=i*.37,r=.25+i*.085;
        kit.oval(light,x+side*r*Math.cos(a),y+r*Math.sin(a),2.42-r*.22,.55+r*.23,.55+r*.23,.78);
      }
    }
    for(let i=0;i<5;i++)kit.loft(bronze,'x',[[side*3,2+i,2,.48,1],[side*9,1+i,2,.6,1],[side*13,3+i,0,.38,1]],6);
  }
  bird(sculpt(k,0,1.2,0,1,.83));
}

function pedestal(k){
  const wall=0xb3b6b2,glass=0x304046;
  k.box(wall,0,9,0,60,18,46);
  for(const side of [-1,1]){
    for(let i=0;i<4;i++)k.box(i%2?wall:0x818987,0,8,side*(23+i*.6),27-i*2,17-i*1.5,1);
    k.box(glass,0,6,side*25.4,16,12,.6);
  }
  k.box(0x858d8e,0,19,0,62,2,48);
  k.box(wall,0,24,0,44,9,35);
  for(let j=0;j<2;j++){
    const w=50+j*5,d=38+j*4,y=29+j*7;
    k.box(silver,0,y,0,w+2,2,d+2);
    k.box(glass,0,y+3.5,0,w,5,d);
    for(const side of [-1,1]){
      for(let i=-10;i<=10;i++)k.box(wall,i*w/20,y+3.5,side*d/2,.62,5,1);
      for(let i=-6;i<=6;i++)k.box(wall,side*w/2,y+3.5,i*d/12,1,5,.69);
    }
  }
  k.box(silver,0,43,0,58,2,45);
  k.box(wall,0,45,0,49,2,38);
}

export function garuda(k){
  pedestal(k);
  const {loft,oval}=sculpt(k);
  // The broad, upturned tail rises behind the crown in overlapping rows.
  loft(shade,'y',[[46,0,-9,16,7],[85,0,-13,21,8],[104,0,-13,21,7],[121,0,-12,8,5],[122,0,-12,4,3]]);
  for(let j=0;j<5;j++)for(let i=-3;i<=3;i++){
    const x=i*(6-j*.6),y=86+j*7-Math.abs(i)*1.6;
    loft((i+j)%2?bronze:shade,'y',[[y-8,x,-7,3,2],[y,x,-6+j*.9,4-j*.26,3],[y+3,x,-6+j*.9,3.8-j*.25,3],[y+8,x*.91,-10,2.2,1]],5);
  }
  for(const side of [-1,1]){
    // Primary feathers turn upwards at the ends, secondary feathers overlap.
    for(let i=0;i<11;i++){
      const tip=26+8*Math.sin(i*.31),h=106-i*4.3;
      loft(i%2?bronze:light,'x',[[side*7,66-i,0,4,3],[side*18,h-14,0,5,3],[side*(tip-2),h-7,-3,4,2.4],[side*tip,h,-5,.25,.45]],6);
      if(k.detail)loft(edge,'x',[[side*11,68-i,3,.32,.5],[side*19,h-13,3,.48,.42],[side*(tip-1),h-5,-1,.15,.2]],5);
    }
    for(let j=0;j<7;j++)loft(j%2?shade:bronze,'x',[[side*4,74-j*3,5,3,3],[side*17,80-j*3,4,3,3],[side*24,88-j*3,2,.3,.3]],6);
    // Bent legs and talons on the cornice.
    oval(bronze,side*12,56,9,14,16,15);
    oval(shade,side*10,49,13,14,7,13);
    for(let j=-1;j<=1;j++)loft(light,'z',[[13,side*10+j*3.6,50,2.6,3],[19,side*10+j*3.6,49,2,2.7],[22,side*10+j*3.6,46,.45,.45]],7);
    loft(bronze,'y',[[57,side*15,9,4,5],[71,side*16,7,4,4],[77,side*11,6,5,5]]);
    oval(light,side*14,72,9,10,8,9);
    oval(ochre,side*15,64,8,9,2,10);
  }
  oval(shade,0,62,3,28,31,24);
  for(let i=-3;i<=3;i++)loft(bronze,'y',[[46,1.9*i,17,1.9,1.6],[50,1.65*i,19,2.3,1.8],[56,1.4*i,16,1.5,1]],6);
  for(let i=0;i<3;i++)oval(i===1?light:bronze,0,54+i*3,14,21,4.5,6);
  bird(sculpt(k,0,60,8,1.53,-.64));
  wisnu(sculpt(k,0,80,0,1.25),gilt);
  for(const side of [-1,1]){
    loft(bronze,'y',[[80,side*10,5,2,2],[82,side*10,2,2.2,2.2],[90,side*7,0,2.1,2]]);
    loft(light,'z',[[2,side*10,81,2,2],[8,side*10,83,1.6,1.6],[11,side*9,84,1.85,1.6]]);
  }
}
