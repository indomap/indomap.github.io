import * as K from '../../borneo-kit.js';
import { arcade,cupola,minaret,gold,white,green } from '../../kalimantan.js';

function islamicCenter(k){
  k.box(0xd9cab2,0,.4,0,158,.8,152);
  arcade(k,104,92,22,0xb6794d);
  cupola(k,0,0,23,54,25,0xb77946);
  for(const s of [-1,1]){
    for(const t of [-1,1]){
      minaret(k,s*64,t*58,70,gold,10);
      cupola(k,s*35,t*30,23,19,10,gold);
    }
    minaret(k,s*25,67,46,green,7);
    for(let i=-3;i<=3;i++)k.tree(s*74,i*11,8);
  }
  minaret(k,-68,-92,99,gold,14);
  for(let i=-3;i<=3;i++){
    k.box(white,i*6,7,55,1,14,1);
    k.box(gold,i*6,14,52,6.1,1,10);
  }
}
export const sites=[
  {id:'islamicCenterSamarinda',name:'Islamic Center Samarinda',alias:['Masjid Baitul Muttaqien'],lon:117.119784,lat:-.502458,angle:-.34,h:100,zoom:305,draw:islamicCenter,
    outline:[[-77,-101,-58,-101,-58,-74,77,-74,77,74,-77,74]]},
  K.site("segiri","Stadion Segiri",117.149275,-0.493046,-1.55,207,151,26,319,k=>{
    K.stadium(k,205,149,26,0xe87229,.82,true);
  },49),
  K.site("darussalamSmd","Masjid Raya Darussalam Samarinda",117.147507,-0.503284,-0.34,82,46,42,126,k=>{
    K.arcade(k,73,39,13,K.green);
    K.cupola(k,0,0,14,29,15,K.green);
    for(const s of K.sides){
      K.cupola(k,s*23,0,14,16,8,K.green);
      K.minaret(k,s*37,19,42,K.green,5);
    }
  },30),
  K.site("pemungTawai","Lamin Pemung Tawai",117.229928,-0.37746,1.54,42,27,17,65,k=>{
    K.lamin(k,39,18,K.iron,0);
    for(const s of K.sides)K.hornbill(k,s*19,15,0,s);
  },30)
];
