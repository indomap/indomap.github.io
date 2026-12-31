// A small MP4 writer for one H.264 track. The index goes before the pictures,
// so that a phone or a chat app can start playing before it has the whole file.
const text=s=>[...s].map(c=>c.charCodeAt(0));
const u16=v=>[v>>8&255,v&255];
const u32=v=>[v>>>24,v>>>16&255,v>>>8&255,v&255];
const zeros=n=>Array(n).fill(0);
const box=(type,...parts)=>{
  const body=parts.flat();
  return [...u32(body.length+8),...text(type),...body];
};
const table=rows=>[...u32(rows.length),...rows.flatMap(row=>row.flatMap(u32))];
const matrix=[0x10000,0,0,0,0x10000,0,0,0,0x40000000].flatMap(u32);
// Runs of equal values, as [count, value].
const runs=list=>list.reduce((out,v)=>{
  const last=out[out.length-1];
  if(last?.[1]===v)last[0]++;
  else out.push([1,v]);
  return out;
},[]);

// Frames come in the order the encoder made them: {data, key, shown}, where
// shown is the number of the frame on screen. config is the avcC record.
// Mono AAC-LC at 48 kHz. The audio chunk follows the video chunk in mdat.
function audioTrack(packets,start,length){
  const rate=48000;
  const descriptor=(tag,...parts)=>[tag,parts.flat().length,...parts.flat()];
  const decoder=descriptor(4,[0x40,0x15,0,8,0],u32(128000),u32(128000),descriptor(5,[0x11,0x88]));
  const esds=box('esds',u32(0),descriptor(3,[0,2,0],decoder,descriptor(6,[2])));
  const entry=box('mp4a',zeros(6),u16(1),zeros(8),u16(1),u16(16),zeros(4),u32(rate*65536),esds);
  return box('trak',
    box('tkhd',u32(3),zeros(8),u32(2),u32(0),u32(length),zeros(12),u16(0x100),u16(0),matrix,zeros(8)),
    box('mdia',
      box('mdhd',zeros(12),u32(rate),u32(packets.length*1024),u16(0x55c4),u16(0)),
      box('hdlr',zeros(8),text('soun'),zeros(12),text('Audio'),[0]),
      box('minf',box('smhd',zeros(8)),
        box('dinf',box('dref',u32(0),u32(1),box('url ',u32(1)))),
        box('stbl',box('stsd',u32(0),u32(1),entry),
          box('stts',u32(0),table([[packets.length,1024]])),
          box('stsc',u32(0),table([[1,packets.length,1]])),
          box('stsz',u32(0),u32(0),table(packets.map(p=>[p.length]))),
          box('stco',u32(0),table([[start]]))))));
}

export function mp4({frames,width,height,fps,config,audio=[]}){
  const videoBytes=frames.reduce((n,f)=>n+f.data.length,0);
  const packets=audio.slice(0,Math.ceil(frames.length*48000/fps/1024));
  // 90 kHz divides evenly by every common frame rate.
  const scale=90000,step=scale/fps,length=frames.length*step;
  const offsets=runs(frames.map((f,i)=>(f.shown-i)*step>>>0));
  const entry=box('avc1',zeros(6),u16(1),zeros(16),u16(width),u16(height),u32(0x480000),u32(0x480000),u32(0),u16(1),
    zeros(32),u16(24),u16(0xffff),box('avcC',[...config]));
  const index=start=>box('moov',
    box('mvhd',u32(0),u32(0),u32(0),u32(scale),u32(length),u32(0x10000),u16(0x100),zeros(10),matrix,zeros(24),u32(packets.length?3:2)),
    box('trak',
      box('tkhd',u32(3),u32(0),u32(0),u32(1),u32(0),u32(length),zeros(8),u16(0),u16(0),u16(0),u16(0),matrix,u32(width*65536),u32(height*65536)),
      box('mdia',
        box('mdhd',u32(0),u32(0),u32(0),u32(scale),u32(length),u16(0x55c4),u16(0)),
        box('hdlr',u32(0),u32(0),text('vide'),zeros(12),text('Video'),[0]),
        box('minf',
          box('vmhd',u32(1),zeros(8)),
          box('dinf',box('dref',u32(0),u32(1),box('url ',u32(1)))),
          box('stbl',
            box('stsd',u32(0),u32(1),entry),
            box('stts',u32(0),table([[frames.length,step]])),
            // Version 1 allows negative offsets.
            ...(offsets.length>1||offsets[0]?.[1]?[box('ctts',u32(0x1000000),table(offsets))]:[]),
            box('stss',u32(0),table(frames.flatMap((f,i)=>f.key?[[i+1]]:[]))),
            box('stsc',u32(0),table([[1,frames.length,1]])),
            box('stsz',u32(0),u32(0),table(frames.map(f=>[f.data.length]))),
            box('stco',u32(0),table([[start]]))
          )))),packets.length?audioTrack(packets,start+videoBytes,length):[]);
  const head=box('ftyp',text('isom'),u32(512),text('isomiso2avc1mp41'));
  const size=videoBytes+packets.reduce((n,p)=>n+p.length,0);
  if(size>0xff000000)throw Error("MP4 > 4 GB");
  const start=head.length+index(0).length+8;
  return [new Uint8Array([...head,...index(start),...u32(size+8),...text('mdat')]),...frames.map(f=>f.data),...packets];
}
