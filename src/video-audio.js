// Audio blobs stay out of localStorage and the undo stack.
export async function media(key,blob){
  const db=await new Promise((resolve,reject)=>{
    const r=indexedDB.open('indomap-video',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('clips');
    r.onsuccess=()=>resolve(r.result);
    r.onerror=()=>reject(r.error);
  });
  try{
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('clips',blob?'readwrite':'readonly'),clips=tx.objectStore('clips');
      const r=blob?clips.put(blob,key):clips.get(key);
      tx.oncomplete=()=>resolve(r.result);
      tx.onabort=()=>reject(tx.error);
    });
  }finally{db.close();}
}

export async function microphone(){
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  const release=()=>stream.getTracks().forEach(t=>t.stop());
  try{
    const recorder=new MediaRecorder(stream),parts=[];
    recorder.ondataavailable=e=>parts.push(e.data);
    const result=new Promise((resolve,reject)=>{
      recorder.onstop=()=>{release();resolve(new Blob(parts,{type:recorder.mimeType}));};
      recorder.onerror=e=>{release();reject(e.error);};
    });
    recorder.start();
    return {result,stop(){if(recorder.state!=='inactive')recorder.stop();release();}};
  }catch(e){release();throw e;}
}

const rate=48000;
export async function soundtrack(track,seconds){
  if(seconds>900)throw Error('Audio maksimal 15 menit');
  const blob=await media(track.id);
  if(!blob)throw Error('Audio tidak ditemukan');
  const ctx=new OfflineAudioContext(1,Math.ceil(seconds*rate),rate);
  const audio=await ctx.decodeAudioData(await blob.arrayBuffer());
  const source=ctx.createBufferSource(),gain=ctx.createGain();
  source.buffer=audio;
  source.connect(gain).connect(ctx.destination);
  const start=track.delay,end=Math.min(seconds,start+audio.duration);
  if(start>=end)throw Error('Audio di luar durasi video');
  const fade=Math.min(track.fade,(end-start)/2);
  gain.gain.setValueAtTime(fade?0:track.volume,start);
  if(fade){
    gain.gain.linearRampToValueAtTime(track.volume,start+fade);
    gain.gain.setValueAtTime(track.volume,end-fade);
    gain.gain.linearRampToValueAtTime(0,end);
  }
  source.start(start);
  return ctx.startRendering();
}

export function listen(buffer,offset,city,record){
  if(!buffer)return city;
  const ctx=new AudioContext(),source=ctx.createBufferSource();
  source.buffer=buffer;
  const dest=record?ctx.createMediaStreamDestination():null;
  source.connect(ctx.destination);
  if(dest){
    source.connect(dest);
    if(city)ctx.createMediaStreamSource(new MediaStream([city.track])).connect(dest);
  }
  source.start(0,offset);
  return {track:dest?.stream.getAudioTracks()[0],stop(){city?.track.stop();city?.stop();ctx.close();}};
}

// AAC-LC uses 1024 samples per access unit.
export async function aac(buffer){
  const config={codec:'mp4a.40.2',sampleRate:rate,numberOfChannels:1,bitrate:128000};
  if(!globalThis.AudioEncoder||!(await AudioEncoder.isConfigSupported(config)).supported)throw Error('AAC');
  const packets=[],samples=buffer.getChannelData(0);
  let failure;
  const encoder=new AudioEncoder({output(chunk){
    const data=new Uint8Array(chunk.byteLength);
    chunk.copyTo(data);packets.push(data);
  },error:e=>{failure=e;}});
  try{
    encoder.configure(config);
    for(let i=0;i<samples.length;i+=1024){
      const data=samples.subarray(i,i+1024);
      const frame=new AudioData({format:'f32',numberOfFrames:data.length,numberOfChannels:1,sampleRate:rate,timestamp:Math.round(i*1e6/rate),data});
      encoder.encode(frame);frame.close();
      while(encoder.encodeQueueSize>16&&!failure)await new Promise(resolve=>setTimeout(resolve,4));
      if(failure)throw failure;
    }
    await encoder.flush();
    if(!packets.length)throw Error('AAC kosong');
    return packets;
  }finally{if(encoder.state!=='closed')encoder.close();}
}
