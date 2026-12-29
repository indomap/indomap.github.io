import { sites as regencykotawaringintimur } from './regency-kotawaringin-timur/landmark.js';
import { sites as regencykotawaringinbarat } from './regency-kotawaringin-barat/landmark.js';
import { province } from '../kalimantan.js';
import { sites as palangkaraya } from './palangka-raya/landmark.js';

export const {plans,rows}=province('Kalimantan Tengah',[...palangkaraya,...regencykotawaringinbarat,...regencykotawaringintimur]);
