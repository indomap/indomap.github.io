import {mapOf} from './regions.js';
import {KX,KY,LAT0,LON0} from './jakpus.js';

// Offsets from the WIB service clock used by timetables, weather and shared URLs.
const central=new Set(['bali','lombok','sumbawa','flores','alor','sumba','timor',
  'southkalimantan','eastkalimantan','northkalimantan','gorontalo']);
export const zoneName=offset=>offset===120?'WIT':offset===60?'WITA':'WIB';
export const shiftMinutes=(minutes,offset)=>(minutes+offset+1440)%1440;

export function zoneOffset(x,z){
  const id=mapOf(x,z,1);
  if(id.endsWith('papua')||id.endsWith('maluku'))return 120;
  if(central.has(id)||id.endsWith('sulawesi'))return 60;
  if(id!=='jawa'&&id!=='java')return 0;
  // Offshore or between simplified islands. Keep the nearest island group's time.
  const lon=LON0+x/KX,lat=LAT0-z/KY;
  if(lon>=127||lon>=124.5&&lat<1&&lat>-7)return 120;
  return lon>=115||lon>=114.43&&lat<-7.9?60:0;
}

export function cameraZone(){
  let east,north,offset;
  return (x,z)=>{
    // Avoid scanning the provincial borders for small camera movements.
    if(offset===undefined||Math.abs(x-east)>50||Math.abs(z-north)>50){
      east=x;north=z;
      offset=zoneOffset(x,z);
    }
    return offset;
  };
}
