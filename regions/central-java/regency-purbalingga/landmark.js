import { sign } from '../../../src/models/bsd-landmarks.js';
import { grow } from '../../../src/models/state-companies/kit.js';
import { facet, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    soedirman:[278353.7,134634.9,-.55,10.4,10.4,11,[[-5.1,-2.1,-2.1,-5.1,2.1,-5.1,5.1,-2.1,5.1,2.1,2.1,5.1,-2.1,5.1,-5.1,2.1]]]
  };
}

export function rows({ group, pi, dark, post, ball, rock, puff, half, flat }){
  // General Soedirman in his long coat, one foot on the rocks above the lettered plinth.
  function soedirman(k,p){
    const {shape,box,beam}=k,iron=0x4d4541,light=0x5d544d,shadow=0x3b3532;
    // The road around it lies some 1.2 m above the site.
    flat(k,p.path,0,1.5,0xd9d6cc,0x2f3234);flat(k,grow(p.path,-.5),1.4,1.65,0x4f7f3c);
    if(k.detail)for(let i=0;i<14;i++){const a=i*pi/7;shape(puff,i%2?0x3f7037:0xc7a93d,4*Math.sin(a),1.75,4*Math.cos(a),1,.6,1);}
    box(0x202224,0,2.4,0,4.2,3.4,3.7);box(0x2b2e30,0,4.15,0,4.4,.2,3.9);
    if(k.detail)for(let i=0;i<4;i++){const l=i%2?3.7:4.2,o=i%2?2.1:1.85;for(let j=0;j<18;j++)k.frame(0,0,i*pi/2)(0x34383a,(j/17-.5)*(l-.1),2.4,o+.02,.09,3.4,.08);}
    [['PANGLIMA BESAR',3.72,.36],['JENDERAL SOEDIRMAN',3.2,.33],['LAHIR 24 JANUARI 1916',2.7,.28],['DESA BANTAR BARANG',2.3,.28],['PURBALINGGA',1.92,.28]].forEach(([t,y,h])=>sign(k,wall(0,1.85,0,4),t,y,h,'#e3a63c',.1));
    for(const [x,y,z,w,h,d,a] of [[0,4.7,0,3.5,1.5,3,.3],[-.8,5.1,.3,1.9,1.4,1.9,.9],[.9,5,-.2,1.9,1.3,2,1.8],[.1,5.6,-.2,2.2,1.4,1.8,.5],[-.65,6,.45,1.4,1.1,1.3,1.2],[.6,5.7,.3,1.5,1,1.3,2.4]])shape(rock,y>5.3?light:shadow,x,y,z,w,h,d,a);
    // Figure 4.7 m tall; the left side of the viewer is his right.
    const y=6.05;
    beam(iron,[.28,y+.05,0],[.24,y+1.15,.02],.24);beam(iron,[.24,y+1.15,.02],[.2,y+2.2,-.05],.29);
    beam(iron,[-.6,y+.75,.62],[-.52,y+1.65,.5],.22);beam(iron,[-.52,y+1.65,.5],[-.18,y+2.15,-.02],.29);
    box(shadow,.3,y+.05,.18,.42,.26,.85);box(shadow,-.62,y+.68,.85,.42,.26,.85);
    const ringAt=(h,w,d,c=0)=>Array.from({length:10},(_,i)=>{const a=(i/9-.5)*2*pi*.86+pi;return [c+w*Math.sin(a),y+h,d*Math.cos(a)-.05];});
    const coat=[ringAt(.35,1,.7,.3),ringAt(1.2,.82,.6,.14),ringAt(2.2,.62,.45),ringAt(3,.74,.44),ringAt(3.62,.7,.36),ringAt(3.86,.28,.24)];
    for(let j=1;j<coat.length;j++)for(let i=0;i<9;i++){const q=[coat[j-1][i],coat[j-1][i+1],coat[j][i+1],coat[j][i]],o=[q[0][0]+q[1][0],0,q[0][2]+q[1][2]];
      facet(k,(i+j)%2?iron:light,q,o);facet(k,shadow,q,o.map(v=>-v));}
    shape(ball,iron,0,y+2.95,-.02,1.15,1.9,.72);box(light,0,y+2.25,.3,.9,.16,.2);
    for(const s of [-1,1])beam(light,[s*.12,y+3.75,.24],[s*.42,y+2.5,.42],.1);
    // Right hand on the knee, left arm hanging with the folds of the coat.
    beam(iron,[-.66,y+3.55,0],[-1,y+2.7,.14],.2);beam(iron,[-1,y+2.7,.14],[-.6,y+1.95,.55],.17);shape(ball,light,-.58,y+1.86,.6,.3,.28,.34);
    beam(iron,[.66,y+3.55,0],[.98,y+2.65,.05],.2);beam(iron,[.98,y+2.65,.05],[.9,y+1.85,.28],.17);shape(ball,light,.9,y+1.72,.32,.28,.32,.3);
    shape(post,iron,0,y+3.98,.02,.3,.4,.3);shape(ball,light,0,y+4.38,.04,.52,.68,.58);box(light,0,y+4.34,.34,.1,.16,.1);
    shape(half,shadow,0,y+4.44,-.02,.6,.36,.64);
    for(const s of [-1,1])for(const z of [3.4])beam(dark,[s*3,.8,z-1],[s*2.7,3.4,z-.6],.05);
  }

  return [
    {group,id:'soedirman',name:'Patung Jenderal Soedirman Purbalingga',kind:'culture',h:11.5,pad:3,draw:soedirman,view:{zoom:19,bearing:-24,pitch:9}}
  ];
}
