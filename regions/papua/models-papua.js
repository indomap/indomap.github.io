import { sites as regencysupiori } from './regency-supiori/landmark.js';
import { sites as regencykeerom } from './regency-keerom/landmark.js';
import { sites as regencywaropen } from './regency-waropen/landmark.js';
import { sites as regencysarmi } from './regency-sarmi/landmark.js';
import { sites as regencymamberamoraya } from './regency-mamberamo-raya/landmark.js';
import { sites as regencykepulauanyapen } from './regency-kepulauan-yapen/landmark.js';
import { sites as regencybiaknumfor } from './regency-biak-numfor/landmark.js';
import { province } from '../province-kit.js';
import { sites as jayapura } from './jayapura/landmark.js';
import { sites as kabJayapura } from './regency-jayapura/landmark.js';

export const {plans,rows}=province('Papua',[...jayapura,...kabJayapura,...regencybiaknumfor,...regencykepulauanyapen,...regencymamberamoraya,...regencysarmi,...regencywaropen,...regencykeerom,...regencysupiori]);
