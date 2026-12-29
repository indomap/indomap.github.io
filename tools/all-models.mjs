// For the checks: the landmarks of every region from their source, without a browser.
import { pathToFileURL } from 'node:url';
import { attach } from '../src/models/regional-models.js';
import { landmarkFiles } from './build-regions.mjs';

// [id, URL of its landmark.js], and the names of the built files in assets/model.
export const areaFiles=landmarkFiles().map(([id,file])=>[id,pathToFileURL(file)]);
export const regionFiles=areaFiles.map(([id])=>id+'.js');

export async function regional(sites) {
  const areas={};
  for(const [id,url] of areaFiles)areas[id]=(await import(url)).rows;
  for(const rows of Object.values(areas))attach(rows,sites);
  return areas;
}
