import { sign } from '../../../src/models/bsd-landmarks.js';
import { hipped, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans({ rect }){
  return {
    stasiunJember:[760162.37,219261.38,.8385,71,24.3,15,[[-35.5,-12,35.5,-12,35.5,6.5,-4,6.5,-4,12,-21,12,-21,6.5,-35.5,6.5]]],
    peronJR:[760133.09,219261.55,.8376,223.6,13,10,[rect(111.8,6.5)]],
    unej:[761609.33,219323.43,-.3961,136,91.4,27,[[-68,35,-56,28,-56,-23,-68,-31,-57,-46,-37,-31,-34,-15,-19,-17,-18,-25,24,-28,24,-38,43,-40,44,-27,65,-29,67,-5,61,-5,62,14,44,15,45,28,20,30,20,22,-32,22,-37,33,-57,45]]],
    papuma:[743492,249210,0,146,140,66,[[-74,35,-66,-58,15,-72,72,-44,46,8,46,47,33,61,18,68,2,67,-10,62,-27,41,-39,34]]]
  };
}

export function rows({ group, pi, sides, white, ivory, wood, glass, tile, green, gold, column, medallion, crag, station }){
  function campus(k){
    const {box,shape,detail}=k;
    for(const s of sides){
      box(ivory,13,9,s*18,92,18,16);
      hipped(k,13,s*18,93,17,18,5,tile);
      for(let i=0;i<4;i++)row(k,wall(13,26*s,s<0?pi:0,88),21,1.1+4.3*i,2.8,2.6,{color:glass});
    }
    box(white,-25,10,0,30,20,45);
    hipped(k,-25,0,32,46,20,6,tile);
    // Curved west colonnade, facing Taman Rektorat.
    for(let i=-6;i<=6;i++){
      const a=i*.18,x=-16-40*Math.cos(a),z=40*Math.sin(a),yaw=a-pi/2;
      box(white,x,10,z,7.6,20,12,yaw);
      for(let j=0;j<4;j++){
        const y=4.7*j;
        box(green,x-6*Math.cos(a),y+4.2,z+6*Math.sin(a),8,.9,.7,yaw);
        box(glass,x-6*Math.cos(a),y+2.25,z+6*Math.sin(a),6.6,2.9,.3,yaw);
      }
      if(detail)shape(column,white,x-7*Math.cos(a),10,z+7*Math.sin(a),1.1,20,1.1);
      box(tile,x,20.3,z,8.6,1,15,yaw);
    }
    box(green,-63,12,0,1,23,18);
    shape(medallion,gold,-63.7,17,0,.6,6,6);
    sign(k,wall(-64,0,-pi/2,18),'UNIVERSITAS JEMBER',11.6,1.05,'#ffffff',.1);
    box(white,-63,6,0,13,.7,22);
    for(const s of sides)shape(column,white,-68,3,s*9,1,6,1);
  }

  function cape(k){
    const {shape,box,tree,detail}=k;
    // The islets are smaller than the map's island cutoff. The three largest
    // outcrops follow the holes in the OpenFreeMap ocean polygons.
    for(const [x,z,w,d,h] of [[-6,-14,132,158,32],[144,15,118,126,63],
      [195,106,68,58,27],[-203,191,177,204,56],[382,-94,141,88,37],[344,60,38,31,14]]){
      for(let j=0;j<7;j++){
        const a=j*2.4,u=x+Math.cos(a)*w*.18,v=z+Math.sin(a)*d*.18;
        const y=h*(.59+.26*Math.cos(3*a));
        shape(crag,j%2?0x706861:0x968a76,u,y*.44,v,w*.78,y*1.06,d*.79,a);
        shape(crag,j%2?0x547431:0x365929,u,y*.83,v,w*.54,y*.51,d*.55,a);
      }
    }
    box(wood,0,31,-4,15,1.4,14);
    for(const s of sides)for(const t of sides)box(wood,s*6,30,-4+t*5,.68,12,.68);
    hipped(k,0,-4,15,14,36,6,tile);
    if(detail)for(let i=0;i<18;i++){
      const a=i*.34;
      tree(47*Math.cos(a),-13+55*Math.sin(a),11+i%4);
    }
  }

  return [[
    {group,id:'stasiunJember',name:'Stasiun Jember',kind:'transit',h:15,parts:['peronJR'],draw:station,view:{zoom:95,bearing:67,pitch:23,scaled:false}},
    {group,id:'unej',name:'Universitas Jember',alias:['Rektorat UNEJ'],kind:'campus',h:27,draw:campus,view:{zoom:184,bearing:264,pitch:21,scaled:false}}
  ], [
    {group,id:'papuma',name:'Tanjung Papuma',alias:['Pantai Papuma','Siti Hinggil'],kind:'park',h:66,pad:420,draw:cape,view:{zoom:694,bearing:25,pitch:32,scaled:false}}
  ]];
}
