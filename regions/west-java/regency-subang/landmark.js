import { mass, vec } from '../../../src/models/state-companies/kit.js';
import { sign, trees } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, row, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    // The port is an island that the map does not have.
    pelabuhanPatimban:[118942.4,5039.1,-.4157,1231.1,1517.4,36,[[-587.8,93.2,-608.5,291.5,-611.8,388,-615.5,755.9,170.5,758.7,615.3,755.8,615.5,134.9,249.1,129.4,246,86,-63.3,86,-74.9,108.4,-73.2,-320.8,-68.3,-758,-567,-758.7,-579,-154.4]]],
    patimbanJembatan:[117888.0,5958.0,0,442.9,960.9,6,[[-210.5,480.5,221.5,-475.5,210.5,-480.5,-221.5,475.5]]],
    patimbanDermaga:[118576.2,6334.7,0,454.5,1080.0,6,[[-221.2,540.0,162.8,-126.0,227.3,-276.4,205.3,-540.0,198.3,-539.4,220.3,-277.1,156.7,-129.4,-227.3,536.5]]]
  };
}

export function rows({ pi, pane, paintwork, boxes, flat, along, glassy }){
  function patimban(k,p){
    const {box,beam,detail}=k,ring=vec([[-588,93],[-609,291],[-612,388],[-615.5,756],[170,758],[615,755.8],[615.5,135],[249,129],[-75,127],[-73,-321],[-68,-758],[-567,-758],[-579,-154]]);
    mass(k,ring,-7,2.4,{style:'plain',wall:0x8c8a82,roof:0xb9b0a0,parapet:0});
    const yard=0x777b7d,line=0xdfe0dc;
    flat(k,yard,2.6,[-483,-147],[-338,-147],[-394,724],[-600,724],[-594,300],[-575,112]);
    flat(k,yard,2.6,[-380,132],[212,132],[212,520],[-380,628]);
    flat(k,0xc9c5ba,2.6,[-420,-352],[-100,-352],[-100,108],[-390,108]);
    flat(k,0x8f9290,2.6,[-560,-352],[-440,-352],[-440,-180],[-560,-180]);
    flat(k,0xcdc9bf,2.6,[222,148],[600,148],[600,740],[222,740]);
    flat(k,0xa59a86,2.6,[-550,-740],[-110,-740],[-110,-372],[-550,-372]);
    // Quay edges with bollards, and lanes between the yards.
    for(const [x,z,w,d] of [[270,137,690,9],[-71,-325,9,860],[606,445,9,610]])box(0xd9d5ca,x,2.75,z,w,.6,d);
    if(detail)for(let i=-6;i<=20;i++){box(0xe0b23a,i*30-20,3.4,134,2.2,1,1.2);if(i>=0&&i<15)box(0xe0b23a,-68.5,3.4,-740+i*52,1.2,1,2.2);}
    if(detail)for(const v of [230,330,430])box(line,-84,2.72,v,586,.1,1.2);
    for(const u of [-310,-160,-10,130])box(line,u,2.72,380,1.2,.1,480);
    // Cars ready for export.
    for(const [u,v,n,m,odd] of [[-233,178,13,9,0],[-233,282,13,9,1],[-85,180,13,9,3],[62,180,11,9,5],[-335,280,4,18,2],[-85,282,13,9,4],[62,380,11,9,1]]){
      if(!detail){for(let j=0;j<m;j+=3)box(paintwork[(j+odd)%2],u,3.2,v+(j-(m-1)/2)*8.6,n*9,1.5,9);continue;}
      for(let i=0;i<n;i++)for(let j=0;j<m;j++)box(paintwork[(j*7+odd+(i*i*3+j)%5)%6],u+(i-(n-1)/2)*9.4,3.4,v+(j-(m-1)/2)*8.6,7.6,1.6,3.2);
    }
    // Container stacks in ten long rows.
    for(let i=0;i<10;i++)for(let j=0;j<(detail?9:3);j++){
      const n=detail?9:3,h=2.6*(1+(i*5+j*3)%4);
      box(boxes[(i*2+j*3+i*j)%6],-374+i*27,2.6+h/2,-110+(j-(n-1)/2)*171/n+15,12,h,171/n-1.4);
      if(detail&&h>5)box(boxes[(i+j*5+1)%6],-374+i*27,3.9,-110+(j-4)*19+15,12.2,2.5,17.8);
    }
    // Offices, customs and the halls beside them.
    const block=(u,v,w,d,h,roof)=>{box(0xf1efe7,u,2.4+h/2,v,w,h,d);hipped(k,u,v,w,d,2.4+h,Math.min(4,d*.22),roof,{over:1.4,cut:.7});for(const s of [-1,1])row(k,wall(u,v+s*d/2,s>0?0:pi,w),Math.round(w/8),4.4,5,h*.45,{color:pane});};
    for(const [u,v] of [[-330,650],[-241,651],[-150,650],[-238,693]])block(u,v,82,14,8,0x6fae9c);
    block(-8,686,56,46,11,0xe9ebe7);block(100,622,36,16,8,0xc9a35a);block(100,590,34,14,7,0x6fae9c);block(-10,590,40,18,7,0xdfe1dc);
    sign(k,wall(-241,658,0,82),'PELABUHAN PATIMBAN',9.2,2.3,'#1c4d7a',.4);
    trees(k,wall(-240,672,0,250),detail?16:6,detail?16:44,0,8);
    // Lamp masts.
    for(const [u,v] of [[-390,-20],[-250,-20],[-110,-20],[-390,-210],[-250,-210],[-380,200],[-160,230],[130,230],[-160,430],[130,430],[-500,150],[-500,420],[300,300],[480,300],[300,560],[480,560]])if(detail||u>0){beam(0xb9c0c2,[u,2.4,v],[u,32,v],.5);box(0xdfe5e6,u,32.6,v,5,1.2,5);}
    // The access bridge of a kilometre and the older trestle, both down to the shore.
    for(const [line,w] of [[[[-598.1, 1791.0], [-588.9, 741.9]],11],[[[200.5, 1916.1], [282.8, 1151.8], [281.2, 989.6], [154.9, 757.9]],6]])for(let i=1;i<line.length;i++){
      const [[a,b],[c,d]]=[line[i-1],line[i]],n=Math.hypot(c-a,d-b),deck=along(k,[a,b],[c,d]);
      deck(0xc9c5ba,0,2.2,0,n,.9,w);deck(0x6f7375,0,2.72,0,n,.12,w-1.6);
      for(const s of [-1,1])deck(0xe4e1d8,0,3.1,s*(w/2-.3),n,.9,.4);
      for(let j=1,m=Math.round(n/(detail?30:90));j<m;j++)deck(0xaaa69b,(j/m-.5)*n,-2,0,1.6,7.6,w*.7);
    }
    // Car carrier with its stern ramp down on the quay.
    const hull=vec([[-52,122],[-54,120],[-54,93],[-52,91],[112,91],[134,100],[140,106.5],[134,113],[112,122]]);
    mass(k,hull,-3,3,{style:'plain',wall:0x7a2f2b,roof:0x7a2f2b,parapet:0});mass(k,hull,3,11,{style:'plain',wall:0x24476b,roof:0x24476b,parapet:0});
    mass(k,hull,11,27,{style:'plain',wall:0xf3f3ee,roof:0xdfe3e1,parapet:1});
    for(const s of [-1,1])row(k,wall(28,106.5+s*15.5,s>0?0:pi,156),detail?26:9,20,2.2,1.3,{color:0x55707f});
    box(0xf6f6f2,100,29,106.5,16,5,27);row(k,wall(108,106.5,pi/2,27),7,29.2,2.6,1.6,{color:glassy});
    box(0x24476b,-34,30.5,106.5,9,8,7);box(0xf3f3ee,-34,31.5,106.5,9.2,1.6,7.2);
    facet(k,0x8b9499,[[-50,11,122.6],[-34,11,122.6],[-34,3.2,140],[-50,3.2,140]]);box(0x2f3a42,-42,7.2,122.4,16,7,.5);
  }

  return [
    {id:'pelabuhanPatimban',group:'Cianjur, Purwakarta dan Subang',name:'Pelabuhan Patimban',kind:'transit',h:37,pad:30,parts:['patimbanJembatan','patimbanDermaga'],minY:-9,draw:patimban,view:{zoom:900,bearing:200,pitch:34,scaled:false}}
  ];
}
