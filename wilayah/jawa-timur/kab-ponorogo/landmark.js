import { facet, hipped, round, row, steps, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    agungPonorogo:[511874.8,186818.07,1.5233,45.5,48,24,[[-22.8,-24,22.7,-24,22.7,9.4,18.6,9.4,18.6,24,-16.3,24,-16.3,9.4,-22.8,9.4]]]
  };
}

export function rows({ group, pi, cream, white, ochre, shade, teal, brick, gold, disc, cone }){
  function mosque(k){
    const {box,shape}=k;
    box(0xd2c6ab,0,.65,0,46,1.3,50);
    box(white,0,5.1,-6,45.5,8.2,36);
    hipped(k,0,-6,45.5,36,9.2,5,0x443b33,{cut:.51});
    hipped(k,0,-6,24,21,14.2,8.2,0x54392d);
    shape(cone,gold,0,23,-6,.95,3,.95);
    box(cream,0,5.3,17,38,8.4,14);
    box(white,0,9.6,17,40,.68,15);
    box(teal,0,9.93,17,39,.2,14);
    for(const s of [-1,1]){
      row(k,wall(s*11.4,24,0,15.2),4,1.4,3,5.85,{color:shade,geo:round,trim:cream});
      for(let i=0;i<=4;i++){
        const x=s*(3.8+i*3.8);
        box(brick,x,3.8,24.25,.7,4.9,.66);
        box(white,x,6.3,24.25,1,.5,.9);
      }
      row(k,wall(s*22.8,-6,s*pi/2,33),9,1.5,2.55,6.5,{geo:round,trim:ochre});
    }
    row(k,wall(0,24.1,0,7),1,1.34,6.3,7.65,{geo:round,color:shade,trim:gold});
    for(let i=-11;i<=11;i++){
      const x=i*1.65;
      box(teal,x,8.31,24.2,1.45,1.25,.26);
      k.beam(gold,[x-.65,7.7,24.39],[x,8.9,24.39],.14);
      k.beam(gold,[x,8.9,24.39],[x+.65,7.7,24.39],.14);
    }
    steps(k,wall(0,24,0,38),38,6,1.34,.5,.45);
    // Bands of green and gold diamonds on the three domes of the porch.
    for(const x of [-11,0,11]){
      const r=x?3.05:5.45,n=k.detail?28:14;
      shape(disc,cream,x,10.55,17,2*r,1.2,2*r);
      const point=(i,j)=>{
        const a=2*pi*(i+(j%2)*.5)/n,t=j*pi/16;
        return [x+r*Math.cos(t)*Math.cos(a),11+r*Math.sin(t),17+r*Math.cos(t)*Math.sin(a)];
      };
      for(let j=0;j<8;j++)for(let i=0;i<n;i++){
        const c=[teal,0x224d50,gold,white][(i+j)%4];
        facet(k,c,[point(i,j),point(i+1,j),point(i,j+1)]);
        facet(k,j%2?teal:gold,[point(i+1,j),point(i+1,j+1),point(i,j+1)]);
      }
      shape(cone,gold,x,12+r,17,.58,2.55,.58);
    }
  }

  return [
    {group,id:'agungPonorogo',name:'Masjid Agung Ponorogo',alias:['Masjid Agung R.M.A.A. Tjokronegoro'],kind:'culture',h:25,pad:6,draw:mosque,view:{zoom:65,bearing:104,pitch:16}}
  ];
}
