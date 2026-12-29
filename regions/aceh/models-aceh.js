import { province } from '../province-kit.js';
import { sites as bandaaceh } from './banda-aceh/landmark.js';
import { sites as sabang } from './sabang/landmark.js';

export const {plans,rows}=province("Aceh",[...bandaaceh,...sabang]);
