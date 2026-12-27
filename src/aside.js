// Run a long calculation next to the page, so that drawing goes on. `work` may
// only use its arguments: its source text is all that the worker gets. It
// returns typed arrays. Without a worker the page does the work itself.
export function aside(work,...args) {
  if(typeof Worker==='undefined'||typeof document==='undefined')return Promise.resolve(work(...args));
  return new Promise((done,fail)=>{
    const url=URL.createObjectURL(new Blob([`onmessage=e=>{const r=(${work})(...e.data);postMessage(r,r.map(a=>a.buffer));}`],{type:'text/javascript'}));
    const worker=new Worker(url),end=()=>{worker.terminate();URL.revokeObjectURL(url);};
    worker.onmessage=e=>{end();done(e.data);};
    worker.onerror=e=>{e.preventDefault();end();try{done(work(...args));}catch(error){fail(error);}};
    worker.postMessage(args);
  });
}

// Many lists of coordinates as one, quick to hand over: list i ends at ends[i].
export function joined(lists) {
  const ends=new Uint32Array(lists.length);
  let n=0;
  lists.forEach((list,i)=>{ends[i]=n+=list.length;});
  const all=new Float64Array(n);
  lists.forEach((list,i)=>all.set(list,i?ends[i-1]:0));
  return {all,ends};
}
