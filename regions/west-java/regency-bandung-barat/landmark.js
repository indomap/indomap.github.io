import { mass } from '../../../src/models/state-companies/kit.js';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { gable } from '../../../src/models/roofs.js';
import { facet, row, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    bosscha:[86421.0,71110.0,0.0,20.0,20.0,14.0,[[-10.0,10.0,-10.0,-10.0,10.0,-10.0,10.0,10.0]]],
    whooshPadalarang:[73251.1,73063.3,-0.7332,330.0,44.0,24.0,[[-165.0,22.0,-165.0,-22.0,165.0,-22.0,165.0,22.0]]],
    padalarangHall:[73177.8,73051.4,-0.7484,127.2,49.8,11,[[-63.6,24.9,-63.6,-24.9,63.6,-24.9,62.8,24.9]]],
    ikeaBdg:[69847,75801,0,162,112,5,[[-81,-56,81,-56,81,56,-81,56]]],
    farmhouse:[85285.0,71960.0,-0.6482,32.1,23.4,5,[[-15.9,-11.7,-16.1,11.7,15.9,11.7,16.1,-11.7]]]
  };
}

export function rows({ pi, pane, drum, taper, dome, cone, platforms, canopies, hall, link, bdg, whoosh }){
  // The Zeiss dome of Bosscha Observatory near Lembang.
  function bosscha(k){
    const d=k.detail;
    k.shape(drum,0xb8b3a5,0,.4,0,18,.8,18);k.shape(drum,0xf4f3ee,0,3.6,0,14.4,6.6,14.4);k.shape(drum,0xd9dad6,0,6.9,0,15.4,.7,15.4);
    k.shape(dome,0xdfe4e6,0,7.2,0,14.6,14.6,14.6);
    if(d)for(let i=0;i<9;i++){const t=i*pi/9;for(let j=-6;j<6;j++){const q=a=>[Math.cos(t)*7.34*Math.sin(a),7.2+7.34*Math.cos(a),Math.sin(t)*7.34*Math.sin(a)];k.beam(0xb7bfc3,q(j*pi/12),q((j+1)*pi/12),.12);}}
    // The slit with the telescope looking out.
    for(let j=0;j<8;j++){const q=(x,a)=>[x,7.2+7.42*Math.cos(a),7.42*Math.sin(a)],a=.12+j*.14,b=a+.14;facet(k,0x2c3439,[q(-1.1,a),q(1.1,a),q(1.1,b),q(-1.1,b)],[0,Math.cos(a),Math.sin(a)]);}
    k.beam(0xf4f3ee,[0,8,0],[0,14.6,5.4],1.1);
    for(let i=0;i<8;i++){const a=i*pi/4+pi/8;k.frame(7.2*Math.sin(a),7.2*Math.cos(a),a)(pane,0,4,.05,1.2,2.6,.2);}
    k.box(0xf4f3ee,0,2.6,8.4,4.2,5.2,3.6);k.box(0x5a4332,0,1.8,10.3,1.8,3.4,.2);steps(k,wall(0,10.2,0,4),3,3,.8,.2);
  }

  function padalarang(k,p){platforms(k,326,0,10);canopies(k,300,11);hall(k,p,'padalarangHall',22,{name:'STASIUN PADALARANG',front:1,rise:5});link(k,p,'padalarangHall');}

  // IKEA Kota Baru Parahyangan.
  function ikea(k,p){
    const blue=0x0f5aa6,yellow=0xf6cf1f;
    mass(k,p.path,0,14,{style:'plain',wall:blue,roof:0xeceeec,parapet:1.4});
    k.box(yellow,0,14.6,56.3,163,.8,.5);k.box(blue,-10,6,66,80,12,20);k.box(0xf1f2ef,-10,12.2,66,81,.5,21);
    k.box(0x86a5b2,-10,3.4,76.2,60,6,.3);
    for(const f of [wall(-10,76.3,0,80),wall(-81.2,0,-pi/2,112),wall(81.2,0,pi/2,112)]){k.frame(f.x,f.z,f.yaw)(yellow,0,8.6,.2,26,6.4,.3);sign(k,f,'IKEA',8.8,4.6,'#0f5aa6',.6);}
    if(k.detail)for(let i=0;i<16;i++)k.box(0xb9bfbe,-66+(i%8)*18,15.2,-36+Math.floor(i/8)*40,5,1.6,3);
  }

  // Farmhouse Lembang: half-timbered gables and a windmill.
  function farmhouse(k,p){
    k.box(0xf3ead5,0,3.6,0,30,7.2,20);k.shape(gable,0x8c4a35,0,7.2,0,32,7.6,22);
    for(const s of [-1,1]){for(let i=0;i<7;i++)k.box(0x5b3f2f,(i-3)*4.7,3.6,s*10.1,.4,7.2,.3);k.box(0x5b3f2f,0,3.8,s*10.1,30,.4,.3);row(k,wall(0,s*10.1,s>0?0:pi,30),6,4.4,1.7,1.8,{color:pane,step:4.7});}
    k.shape(taper,0xefe4cc,22,6.5,-4,7,13,7);k.shape(cone,0x6e4a36,22,14.6,-4,7,3.4,7);
    for(let i=0;i<4;i++){const a=i*pi/2+.5;k.beam(0xf4efe2,[22,12.4,.2],[22+7*Math.cos(a),12.4+7*Math.sin(a),.2],.7);}
  }

  return [[
    {id:'bosscha',group:bdg,name:'Observatorium Bosscha · Lembang',kind:'culture',h:16,draw:bosscha,view:{zoom:62,bearing:28,pitch:24}}
  ], [
    {id:'ikeaBdg',group:bdg,name:'IKEA Kota Baru Parahyangan',kind:'mall',h:18,pad:26,draw:ikea,view:{zoom:260,bearing:18,pitch:32}}
  ], [
    {id:'farmhouse',group:bdg,name:'Farmhouse Lembang',kind:'culture',h:21,pad:16,draw:farmhouse,view:{zoom:90,bearing:20,pitch:30}}
  ], [
    {id:'whooshPadalarang',group:whoosh,name:'Stasiun Whoosh Padalarang',kind:'transit',h:28,parts:['padalarangHall'],draw:padalarang,view:{zoom:260,bearing:-62,pitch:32}}
  ]];
}
