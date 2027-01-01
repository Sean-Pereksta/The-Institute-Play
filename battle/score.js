// Use the same output as the game. The online mixer copies that output to
// the guest. No second AudioContext, capture permission or microphone.
(()=>{
  'use strict';
  if(!globalThis.AudioNode || !globalThis.OfflineAudioContext || !globalThis.AudioContext)return;
  const index={"rate":32000,"guard":4000,"tracks":{"menu":{"source":"2cfcc0f8677dccf661490c3ec6c585c1fcbabbe903776f7b62d5b10c624888b1","hash":"2cfcc0f8677dccf661490c3ec6c585c1fcbabbe903776f7b62d5b10c624888b1","stream":true,"bytes":1805193},"peace":{"source":"b4d92a30c4f5bc91f1759c3a5623b4f842dc92ca899260bf8c368fe7662e44c9","hash":"8115b18dfd4f270fc9bb6734f4b5aae85517d017e6e2bad0cec7893306b86cd6","samples":4096000,"chunks":[[0,103170,256000],[103170,104675,256000],[207845,106750,256000],[314595,115103,256000],[429698,109560,256000],[539258,114539,256000],[653797,111950,256000],[765747,109861,256000],[875608,111615,256000],[987223,110416,256000],[1097639,109723,256000],[1207362,109525,256000],[1316887,109243,256000],[1426130,108038,256000],[1534168,99896,256000],[1634064,100317,256000]]},"battle":{"source":"270431e913cc4ca463b845d67ad6b367425e55463ec85f84bd7effc172940abd","hash":"aa41a9a36e1c54272008f15af0927f8b414b113669dc710437de00edb6ba057e","samples":3200000,"chunks":[[0,116983,256000],[116983,125619,256000],[242602,122824,256000],[365426,122506,256000],[487932,125281,256000],[613213,126869,256000],[740082,120951,256000],[861033,108438,256000],[969471,125846,256000],[1095317,129043,256000],[1224360,127909,256000],[1352269,127389,256000],[1479658,62722,128000]]},"alarm":{"source":"16aa817652251315c700cf031387d90055d7df538e3297df05345e82a3386d02","hash":"113c9735189964d27e0860939dfddc89dd0304c6d09d26508ed73150ec448cde","samples":3072000,"chunks":[[0,119246,256000],[119246,119079,256000],[238325,119235,256000],[357560,120279,256000],[477839,120418,256000],[598257,120367,256000],[718624,118247,256000],[836871,118976,256000],[955847,120770,256000],[1076617,118273,256000],[1194890,118108,256000],[1312998,120541,256000]]},"escape":{"source":"fe4c30e6824ef7a619bbb556c7cdc4e87ecac133cb3f4b5c215767c1845f6272","hash":"fc58d9d285ad6b9b0566ac5401ba6a3dc709726bf6cca5114e86a9c60460bf47","samples":3072000,"chunks":[[0,122473,256000],[122473,123080,256000],[245553,125220,256000],[370773,126493,256000],[497266,124591,256000],[621857,126851,256000],[748708,119889,256000],[868597,120004,256000],[988601,125381,256000],[1113982,126929,256000],[1240911,122475,256000],[1363386,127787,256000]]}}};
  if(!index)return;
  const {tracks,guard,rate}=index, lead=guard/rate, overlap=.016;
  const log=new URLSearchParams(location.search).has("meter");
  const decoder=new OfflineAudioContext(2,1,rate);
  const assets=new Map(),voices=new Map(),first=new Map();
  let bus=null,report=0,decoded=0,underruns=0,slowest=0;
  let setBus;
  const connected=new Promise(resolve=>{setBus=resolve;});
  // Observe the first normal speaker connection, then immediately restore the
  // existing link. Connections made by the online relay still go through it.
  const connect=AudioNode.prototype.connect;
  function observe(...args){
    const result=connect.apply(this,args);
    const context=this.context;
    if(!bus && context && context.destination===args[0] && context instanceof AudioContext){
      if(AudioNode.prototype.connect===observe)AudioNode.prototype.connect=connect;
      bus=context.createGain();
      connect.call(bus,context.destination);
      setBus(context);
    }
    return result;
  }
  AudioNode.prototype.connect=observe;
  function record(problem,id){
    if(log||report++<2)console.warn('Music unavailable',id,String(problem).slice(0,120));
  }
  function read(id){
    if(!assets.has(id)){
      const item=tracks[id];
      const task=fetch('music-'+id+'.bin?v='+item.hash.slice(0,16),{priority:'low',signal:AbortSignal.timeout(55000)})
        .then(async r=>{
          if(!r.ok)throw Error('score response '+r.status);
          const compressed=await r.arrayBuffer();
          const tail=item.chunks?.at(-1);
          if(compressed.byteLength!==(item.stream?item.bytes:tail[0]+tail[1]))throw Error('short music file');
          const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',compressed)),b=>b.toString(16).padStart(2,'0')).join('');
          if(digest!==item.hash)throw Error('score checksum mismatch');
          return compressed;
        }).catch(err=>{assets.delete(id);throw err});
      assets.set(id,task);
    }
    return assets.get(id);
  }
  async function decode(id,i){
    const [position,length,samples]=tracks[id].chunks[i];
    const file=await read(id);
    const start=performance.now();
    // decodeAudioData uses the browser codec workers. Keep at most the first
    // block of each piece plus the short scheduling queue of each audible song.
    const block=await decoder.decodeAudioData(file.slice(position,position+length));
    if(block.numberOfChannels!==2 || block.length<samples+guard+rate*overlap)throw Error('incomplete audio block');
    ++decoded;
    slowest=Math.max(slowest,performance.now()-start);
    return block;
  }
  function opening(id){
    if(!first.has(id)){
      // The title plays through potentially long synchronous field setup.
      // Use a native stream there, so it needs no JS timers or PCM bank.
      const input=tracks[id].stream?read(id).then(data=>
        URL.createObjectURL(new Blob([data],{type:'audio/ogg'}))):decode(id,0);
      const task=input.catch(err=>{first.delete(id);throw err});
      first.set(id,task);
    }
    return first.get(id);
  }
  function prepare(id){
    if(!Object.hasOwn(tracks,id))return;
    opening(id).catch(err=>record(err,id));
  }
  function alive(v){return voices.get(v.id)===v;}
  function level(id,n){
    const v=voices.get(id);
    if(!v)return;
    v.target=Math.max(0,Math.min(1.5,n));
    if(v.out)v.out.gain.setTargetAtTime(v.target,v.out.context.currentTime,.013);
  }
  function stop(id){
    const v=voices.get(id);
    if(!v)return;
    voices.delete(id);
    clearTimeout(v.timer);
    if(!v.out)return;
    const t=v.out.context.currentTime;
    v.out.gain.cancelScheduledValues(t);
    v.out.gain.setTargetAtTime(0,t,.004);
    for(const src of v.nodes){try{src.stop(t+.026)}catch{}}
    if(v.cancel)v.cancel.abort();
    setTimeout(()=>{
      if(v.media){
        v.media.pause();
        v.link.disconnect();
        v.media.removeAttribute('src');
        v.media.load();
      }
      v.out.disconnect();v.nodes.clear();
    },70);
  }
  function playBlock(v,buf,i,due,isStart){
    if(!alive(v))return;
    const ctx=v.out.context,parts=tracks[v.id].chunks;
    const seconds=parts[i][2]/rate;
    const edge=isStart?0:overlap;
    if(due-edge<ctx.currentTime){
      ++underruns;
      if(log)console.warn("Music late",v.id,i,Math.round((ctx.currentTime-due+edge)*1000),"ms");
      due=ctx.currentTime+edge+.025;
    }
    const node=ctx.createBufferSource(),env=ctx.createGain();
    node.buffer=buf;
    node.connect(env).connect(v.out);
    const t=due-edge;
    const end=due+seconds;
    // Sum two identical short lead-ins with complementary linear ramps.
    env.gain.setValueAtTime(0,t);
    env.gain.linearRampToValueAtTime(1,due+(isStart ? .018 : overlap));
    env.gain.setValueAtTime(1,end-overlap);
    env.gain.linearRampToValueAtTime(0,end+overlap);
    v.nodes.add(node);
    node.onended=()=>{v.nodes.delete(node);node.disconnect();env.disconnect()};
    node.start(t,lead-edge,seconds+edge+overlap);
    const next=(i+1)%parts.length;
    // A short queue covers gameplay without holding the whole piece.
    // A suspended tab cannot produce buffers while its clock is stopped.
    function ahead(){
      if(!alive(v))return;
      const left=end-ctx.currentTime;
      if(left>8.4){v.timer=setTimeout(ahead,Math.max(120,(left-8.1)*1000));return;}
      (next?decode(v.id,next):opening(v.id)).then(
        b=>playBlock(v,b,next,end,false),
        error=>{if(alive(v)){record(error,v.id);stop(v.id)}}
      );
    }
    if(end-ctx.currentTime<=8.4)ahead();
    else v.timer=setTimeout(ahead,Math.max(120,(end-ctx.currentTime-8.1)*1000));
  }
  function stream(v,ctx,url){
    const media=v.media=new Audio();
    media.preload='auto';media.loop=true;
    v.link=ctx.createMediaElementSource(media);
    v.link.connect(v.out);
    v.cancel=new AbortController();
    const opts={signal:v.cancel.signal,capture:true};
    function fail(err){
      if(alive(v)){record(err,v.id);stop(v.id);}
    }
    let waiting=false;
    function begin(){
      if(!alive(v))return;
      media.play().then(()=>{
        v.cancel.abort();
        if(log)console.log("Music playing",v.id,"stream");
      }).catch(err=>{
        if(!alive(v))return;
        if(err.name!=='NotAllowedError'){fail(err);return;}
        if(waiting)return;
        waiting=true;
        // A guest can arrive before the first accepted user gesture.
        for(const name of ['pointerup','keydown','touchend'])
          window.addEventListener(name,begin,opts);
      });
    }
    media.addEventListener('error',()=>fail(media.error?.message||'stream error'),{once:true});
    media.src=url;
    begin();
  }
  function start(id,n){
    if(!Object.hasOwn(tracks,id))return;
    stop(id);
    const v={id,nodes:new Set(),target:n,started:-1,timer:0,out:null};
    voices.set(id,v);
    Promise.all([connected,opening(id)]).then(([ctx,buf])=>{
      if(!alive(v))return;
      v.out=ctx.createGain();v.out.gain.value=v.target;v.out.connect(bus);
      if(tracks[id].stream){stream(v,ctx,buf);return;}
      v.started=ctx.currentTime+.032;
      playBlock(v,buf,0,v.started,true);
      if(log)console.log("Music playing",id,buf.length,buf.sampleRate);
    }).catch(err=>{if(alive(v)){record(err,id);stop(id)}});
  }
  function position(id){
    const v=voices.get(id);
    if(v?.media)return v.media.currentTime;
    return v?.out?Math.max(0,v.out.context.currentTime-v.started)%(tracks[id].samples/rate):0;
  }
  const api={prepare,start,stop,position,level};
  if(log)api.summary=()=>({decoded,underruns,slowestMs:Math.round(slowest),prepared:first.size,stream:voices.get('menu')?.media?.currentTime||0,playing:[...voices.keys()],scheduled:[...voices.values()].reduce((n,v)=>n+v.nodes.size,0),maxBlock:8+lead*2});
  window.InstituteMusic=Object.freeze(api);
  window.addEventListener('pagehide',()=>{for(const id of voices.keys())stop(id);});
})();
