// The application build replaces this fallback with per-band imports.
export async function tileDetails(bounds){
  const {localRecords}=await import('./local-details.js');
  return localRecords(bounds);
}
