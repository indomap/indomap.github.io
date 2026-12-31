import { facet } from '../../../src/models/area/bogor.js';

export function plans({ circle }){
  return {
    gumul:[578500.08,180700.98,-.3151,94,94,26,[circle(47)]],
    dhoho:[566028.46,174751.3,-.9623,180.4,144.5,28,[[-90,-65,-83,-72,83,-72,89,-65,90,47,84,56,46,56,32,70,26,72,-26,72,-46,57,-82,57,-87,53]]],
    apronDhoho:[566028.46,174751.3,-.9623,610,155,1,[[-285,-74,-285,-95,-235,-95,-235,-227,287,-229,287,-204,343,-204,343,-172,275,-172,275,-95,322,-95,322,-74]]],
    runwayDhoho:[566028.46,174751.3,-.9623,3294,45,1,[[-2951,-543,343,-572,343,-526,-2951,-497]]]
  };
}

export function rows({ group, pi, sides, ivory, trim, wood, brass, steel, glass, grass, drum, ball }){
  function gumul(k){
    const {box,shape,frame,detail}=k;
    shape(drum,grass,0,.35,0,92,.6,92);
    if(detail)for(let i=0;i<32;i++){
      const border=frame(0,0,i*pi/16);
      border(0x98968b,0,.72,40,7.95,.14,3.8);
      if(i%8)border(0x3e7136,0,1.07,37,6.9,.8,1.35);
    }
    shape(drum,0xc0784f,0,.79,0,52,.46,52);
    for(let i=0;i<4;i++){
      const wall=frame(0,0,i*pi/2);
      wall(ivory,0,.86,29,8,.4,34);
      // Arched openings pass all the way through both axes.
      for(let j=0;j<12;j++){
        const x=j-5.5,h=11+5*Math.sqrt(1-(x/6)**2);
        wall(ivory,x,(h+17)/2,10,1.01,17-h,8.1);
        if(detail)wall(brass,x,h+.45,14.12,1.03,.88,.44);
      }
      for(const s of sides){
        wall(0xd3b48b,10*s,9,10,8,16,8);
        wall(0xa48860,10*s,1.95,10,8.6,2,8.6);
        wall(0xc49054,10*s,8.6,14.1,5,9.9,.44);
        if(detail){
          for(let j=0;j<5;j++)wall(0xd9b574,10*s,4.8+1.9*j,14.37,4.3,.98,.3);
          for(const v of [6.3,13.7])wall(trim,v*s,9.7,14.28,.68,13.8,.64);
        }
      }
      wall(0x9d7542,0,20.6,14.11,27,4,.32);
      if(detail)for(let j=-9;j<=9;j++)wall(ivory,j*1.4,20.6,14.35,.54,3.6,.48);
    }
    for(const [y,w,h,c] of [[17.6,29.9,1.5,ivory],[20.6,28,4.6,0xd6be88],[23.2,30,.85,wood],[24,29,.8,brass]])
      box(c,0,y,0,w,h,w);
    shape(drum,steel,0,24.7,0,11,1,11);
    shape(ball,0x858787,0,25,0,9,2,9);
  }

  // Terminal roof curves towards a circular skylight over the forecourt.
  function airport(k){
    const {box,beam,shape,detail,text}=k;
    // Runway 14/32, the apron and the taxiway follow OSM ways
    // 717055317, 1155729370 and 704722523 in the terminal's frame.
    const runway=k.frame(-1304,-534.5,Math.atan2(29,3294));
    runway(0x555b60,0,.35,0,3294,.58,45);
    for(let i=-26;i<=26;i++)runway(trim,i*60,.7,0,28,.1,1.4);
    for(const s of sides){
      runway(trim,0,.69,s*21,3294,.1,.65);
      for(let i=-5;i<=5;i++)if(i)runway(trim,s*1600,.7,i*3.6,36,.1,1.9);
    }
    box(0xb4b9b8,26,.33,-150,522,.55,153);
    box(0xb4b9b8,19,.31,-84,607,.52,21);
    const taxi=[[-867,-539],[-740,-539],[-656,-521],[-552,-476],[-474,-428],[-459,-403],[-455,-243],[-439,-225],[-407,-217],[-211,-228],[300,-227],[320,-240],[330,-263],[332,-508],[322,-534],[288,-549]];
    for(let i=1;i<taxi.length;i++){
      const [x,z]=taxi[i-1],[u,v]=taxi[i],t=k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x));
      t(0x777b7c,0,.29,0,Math.hypot(u-x,v-z)+6,.53,23);
      t(brass,0,.66,0,Math.hypot(u-x,v-z)+1,.1,.62);
    }
    shape(drum,trim,-771,10,-211,10,20,10);
    shape(drum,glass,-771,23,-211,16,6,16);
    shape(drum,brass,-771,26.6,-211,18,1.2,18);
    box(steel,0,3.5,-13,170,7,108);
    box(glass,0,11,-13,169,9,106);
    box(0xbdbbb4,0,7,-13,173,.8,110);
    const spans=detail?64:28;
    const roof=(i,r)=>{
      const a=2*pi*i/spans,c=Math.cos(a),s=Math.sin(a);
      const edge=1/Math.max(Math.abs(c)/90,Math.abs(s)/(s>0?39:105));
      const d=13+(edge-13)*r;
      return [c*d,17.3+6.8*(1-r)**2+3.6*(c*d/90)**2,33+s*d];
    };
    for(let i=0;i<spans;i++){
      for(let j=0;j<5;j++){
        const a=roof(i,j/5),b=roof(i+1,j/5),c=roof(i+1,(j+1)/5),d=roof(i,(j+1)/5);
        facet(k,(i+j)%2?0x63969d:0x70a2aa,[a,b,c,d]);
        facet(k,0xb79a72,[a,b,c,d].map(([x,y,z])=>[x,y-.35,z]),[0,-1,0]);
      }
      beam(brass,roof(i,0),roof(i+1,0),.48);
      beam(ivory,roof(i,1),roof(i+1,1),.55);
    }
    for(let i=-5;i<=5;i++){
      const x=i*15;
      for(const s of sides)beam(trim,[x,0,52],[x+5*s,17.8,54],.64);
      if(detail)for(let j=-1;j<=1;j++)box(0x99aab2,x+j*5,11.7,40.2,.36,9.4,.65);
    }
    for(const x of [-50,-10,33]){
      box(steel,x,6,-85,6,4,39);
      box(trim,x,8.2,-85,6.5,.52,39);
      shape(drum,ivory,x,4,-105,7,8,7);
      box(trim,x-12,6,-110,29,4,4,.38);
      box(brass,x,.74,-158,.5,.1,90);
    }
    text('DHOHO',0,12,40.8,24);
  }

  return [
    {group,id:'gumul',name:'Simpang Lima Gumul',alias:['Monumen SLG'],kind:'landmark',h:26,draw:gumul,view:{zoom:105,bearing:35,pitch:34,scaled:false}},
    {group,id:'dhoho',name:'Bandara Dhoho',alias:['Bandar Udara Internasional Dhoho Kediri'],kind:'transit',h:28,parts:['apronDhoho','runwayDhoho'],draw:airport,view:{zoom:284,bearing:333,pitch:22,scaled:false}}
  ];
}
