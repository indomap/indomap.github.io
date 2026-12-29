import { sign } from '../../../src/models/bsd-landmarks.js';
import { hipped, round, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    pendemNgawi:[511261,133644,.494,65,145,15,[[-32,-57,-21,-57,-21,-73,21,-73,21,-57,32,-57,32,57,21,57,21,72,-21,72,-21,57,-32,57]]]
  };
}

export function rows({ group, pi, cream, white, ochre, tile, shade, brick, green, tree }){
  function fort(k){
    const {box}=k;
    box(0x899a56,0,.12,0,71,.24,150);
    box(0xd2b990,0,.26,0,32,.12,104);
    for(const side of [-1,1]){
      // Two storeys of barracks with galleries on both faces.
      const x=side*26.8;
      box(cream,x,4.6,0,11.5,9.2,113);
      hipped(k,x,0,11.5,113,9.2,3.9,tile,{over:.65});
      for(const y of [.6,4.8,8.8])box(white,x,y,0,12,.34,113.4);
      for(const s of [-1,1]){
        const f=wall(x+s*5.74,0,s*pi/2,110);
        for(const y of [.8,5.1]){
          row(k,f,23,y,2.7,3.15,{geo:round,color:shade,trim:white});
          if(k.detail)row(k,f,23,y,2.8,.55,{color:ochre,out:.45});
        }
        for(let i=-11;i<=11;i+=2)box(white,x+s*5.91,4.8,i*4.78,.48,8.3,.63);
      }
      const z=side*64.5;
      box(cream,0,4.6,z,41,9.2,16);
      hipped(k,0,z,41,16,9.2,4.6,tile);
      for(const s of [-1,1]){
        row(k,wall(0,z+s*8,s>0?0:pi,39),9,5.15,2.1,2.85,{geo:round,trim:white,color:shade});
        row(k,wall(0,z+s*8,s>0?0:pi,39),9,.7,2.65,3.45,{geo:round,trim:white,color:brick});
        box(white,0,4.65,z+s*8.1,41.6,.55,.56);
        const u=s*26.8,v=side*53;
        box(white,u,3.5,v,12,7,10);
        box(ochre,u,7,v,12.5,.5,10.5);
        box(cream,u,9.2,v,6.8,4.3,6.8);
        hipped(k,u,v,7,7,11.4,3.4,tile);
        row(k,wall(u,v+side*3.4,side>0?0:pi,6),2,7.4,1.5,3,{geo:round,color:shade});
      }
    }
    box(cream,0,3,-41,28,6,15.8);
    hipped(k,0,-41,28,16,6,3.8,tile);
    row(k,wall(0,-33,0,27),7,.7,2.7,4,{geo:round,color:brick});
    for(const s of [-1,1]){
      box(0x719249,0,.37,s*17,23,.1,22);
      for(let i=-2;i<=2;i++)k.shape(tree,green,s*13,2.1,i*12,4,5,4);
    }
    box(white,0,3,73,11,6,1);
    row(k,wall(0,73.5,0,8),1,.1,6,5.2,{geo:round,color:shade,trim:ochre});
    sign(k,wall(0,73.6,0,10),'VAN DEN BOSCH',5.65,.48,'#513526',.08);
  }

  return [
    {group,id:'pendemNgawi',name:'Benteng Van den Bosch',alias:['Benteng Pendem Ngawi'],kind:'culture',h:15,pad:9,draw:fort,view:{zoom:165,bearing:84,pitch:33}}
  ];
}
