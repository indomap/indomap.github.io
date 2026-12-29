import { at } from '../../../src/models/bsd-landmarks.js';
import { embankment, facet, spot } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    karian:[-60938.9,25755.7,-0.5168,478.0,211.7,32.0,[[-236.8,41.9,-239.0,-34.5,-237.3,-63.0,-152.9,-105.8,14.7,-105.8,51.6,-98.0,86.6,-78.3,110.9,-41.7,157.9,-35.5,196.4,-17.3,223.3,13.3,239.0,66.0,228.4,76.7,190.3,35.0,150.1,23.2,-15.2,63.2,-76.7,105.8,-132.4,105.8,-174.3,40.2]]]
  };
}

export function rows({ white, tile, navy, gold, steel, group }){
  // Karian: a rock-fill embankment. On the flat map only its exposed downstream
  // face rises. The spillway lies on the western abutment, towards the Ciujung.
  function karian(k,p){
    const rock=0x968674,light=0xb3a491,concrete=0xc3c3b6;
    // The reservoir is on the -v side. A straight crest from hill to hill.
    embankment(k,{from:-250,to:200,top:39,width:10,up:{run:2.2,drop:6,colors:[light,rock]},down:{run:2,drop:6,colors:[rock,light]},road:steel});
    for(const s of [-1,1])k.beam(white,[-245,40.1,s*4.7],[190,40.1,s*4.7],.25);
    if(k.detail)k.beam(gold,[-240,39.1,0],[190,39.1,0],.12);
    const out=spot(p,-61168,25610,-.5),g=k.frame(out.x,out.z,out.yaw);
    const point=(x,y,z)=>{const [u,v]=at(out,x,z);return [u,y,v];};
    // The gates stand at the shore of the reservoir, the chute runs west to the river.
    const bed=v=>Math.max(...[-22,0,22].map(u=>k.ground(...at(out,u,v)))),course=[[-90,31]];
    for(let v=-66;v<=174;v+=24)course.push([v,Math.min(course.at(-1)[1]-.4,bed(v)+1.2)]);
    for(let i=1;i<course.length;i++){
      const [a,y]=course[i-1],[b,h]=course[i];
      for(const x of [-22,0,22])k.beam(concrete,point(x,y+1,a),point(x,h+1,b),2.3);
      for(const x of [-11,11]){
        facet(k,0xaccdd0,[point(x-10,y,a),point(x+10,y,a),point(x+10,h,b),point(x-10,h,b)]);
        if(k.detail)for(let n=-1;n<=1;n++)k.beam(white,point(x+n*5,y+.2,a),point(x+n*5,h+.2,b),.26);
      }
    }
    for(const x of [-22,0,22])g(concrete,x,33,-94,3.8,20,14);
    for(const x of [-11,11]){g(0x2b87b5,x,35,-96,18,8,2);g(concrete,x,27,-95,18,9,6);g(white,x,40.6,-94,19,1.6,4);}
    g(navy,0,44.4,-94,50,3,7);
    for(let i=0;i<4;i++){
      const y=k.ground(...at(out,-60,-30+i*16));
      g(white,-60,y+2,-30+i*16,11,6,12);g(tile,-60,y+5.4,-30+i*16,12,.8,13);
    }
  }

  return [
    {group,id:'karian',base:33.5,name:'Bendungan Karian',alias:['Waduk Karian'],kind:'landmark',h:47,pad:88,keep:(x,z)=>x< -205&&x> -310&&Math.abs(z)<148,draw:karian,view:{zoom:620,bearing:203,pitch:35}}
  ];
}
