'use strict';
const $ = id => document.getElementById(id);
const canvas = $('canvas');
const phase = $('phase');
const amount = $('amount');
const statusLine = $('status');
const veil = $('veil');
const advice = $('advice');
const meter = new URLSearchParams(location.search).has('meter');
let failed = false;
let ready = false;
let app;
const stand=new URLSearchParams(location.search).has("stand");
const duel=new URLSearchParams(location.search).has("duel");
const online=new URLSearchParams(location.search).has("online");
const signal = kind => {
  if (window.parent !== window) window.parent.postMessage({kind}, location.origin);
};
window.openInstituteRooms = (duel=false,conqueror=false,stand=false) => {
  if (window.parent !== window) {
    window.parent.postMessage({kind:stand?"open-stand":duel?"open-duel":"open-rooms",conqueror}, location.origin);
    return;
  }
  const url=new URL('../lobbies/',location.href);
  if(stand) url.searchParams.set("stand","1");
  if(duel) url.searchParams.set("duel","1");
  if(conqueror) url.searchParams.set("conqueror","1");
  location.assign(url);
};
const MB = value => (value / 1000000).toFixed(1);
const show = (progress,caption,detail) => {
  if (failed || ready) return;
  amount.value = Math.max(amount.value,progress);
  if (caption !== phase.textContent) phase.textContent = caption;
  statusLine.textContent = detail;
  if (online) window.InstituteBridge?.progress(progress,caption);
};
function problem(message) {
  if (failed) return;
  failed = true;
  if (online) window.InstituteBridge?.failed(message);
  veil.hidden = false;
  amount.hidden = true;
  phase.textContent = 'Couldn’t open the game';
  statusLine.textContent = message;
  $('support').hidden = false;
  advice.textContent = 'You can also download Windows x64. Extract the full ZIP and run The-Institute.exe.';
}
$('retry').onclick = () => location.reload();
window.addEventListener('message', e=>{
  if (e.origin === location.origin && e.source === parent && e.data?.kind === 'focus-battle') canvas.focus();
});
canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('webglcontextlost',()=>problem('The graphics connection was lost. Close other graphics-heavy tabs and reload.'));
window.addEventListener('error', e=>{
  if (!failed && /out of memory|memory access out of bounds|WebAssembly.RuntimeError|unreachable|allocation failed/i.test(e.message)) {
    problem('The browser ran out of resources. Close other tabs and try again.');
  }
});
const tips = [
 'Choose One player and press Enter. On a controller, press A to confirm.',
 'Call the soldiers around you with C. Press Y to take them with you.',
 'A sword can parry from the front. Dodge with Q when an enemy gets behind you.',
 'The chest starts empty. Look for iron, timber and fallen soldiers’ packs.',
 'Watch your gate. Closing the door on an enemy army only buys you time.',
 'One delivery ends a House. Only the last House standing wins.',
];
let tip=0;
const rotate = setInterval(()=>{
  if (failed || ready) { clearInterval(rotate);return; }
  advice.textContent = tips[tip++ % tips.length];
},8000);
function sceneReady(){
  if (ready || failed) return;
  ready=true;
  clearInterval(rotate);
  veil.hidden=true;
  canvas.focus();
  signal('battle-ready');
}
if (online) window.addEventListener('institute-ready',sceneReady,{once:true});
const log = (...items)=>{
  const msg=items.join(' ');
  console.log(msg);
  const line=msg.match(/LOAD (\d+)ms (\d+)% (.+)/);
  if (line) show(54+Number(line[2])*(online?.276:.44),line[3],'Building the valley  ·  '+line[2]+'%');
  if (msg.includes('INSTITUTE_READY') && !online) sceneReady();
};
const hex = buf => Array.from(new Uint8Array(buf),v=>v.toString(16).padStart(2,'0')).join('');
async function get(url,options={}) {
  const response = await fetch(url,{signal:AbortSignal.timeout(180000),...options});
  if (!response.ok) throw Error('The server could not provide a game file (' +response.status+ ').');
  return response;
}
async function readPack(index) {
  const pack = new Uint8Array(index.bytes);
  let cursor = 0, verified = 0;
  let bytes = 0;
  const total = index.parts.reduce((n,part)=>n+part[3],0);
  async function load(part, round) {
    const [name,offset,length,compressed,digest]=part;
    const response = await get(name+'?v='+digest.slice(0,16),round ? {cache:'reload'} : {});
    if (response.headers.get('content-length') && !response.headers.has('content-encoding') &&
        Number(response.headers.get('content-length')) !== compressed) throw Error('A game segment is incomplete.');
    const input = response.body.pipeThrough(new DecompressionStream('gzip')).getReader();
    let wrote=0;
    for (;;) {
      const piece=await input.read();
      if (piece.done) break;
      if (wrote+piece.value.length > length) throw Error('Unexpected game segment size.');
      pack.set(piece.value,offset+wrote);
      wrote+=piece.value.length;
    }
    if (wrote !== length || hex(await crypto.subtle.digest('SHA-256',pack.subarray(offset,offset+length))) !== digest)
      throw Error('A game segment did not pass verification.');
    bytes+=compressed;
    verified++;
    show(3+46*verified/index.parts.length,'Loading the game',MB(bytes)+' / '+MB(total)+' MB of game data  ·  '+verified+' of '+index.parts.length);
  }
  async function worker() {
    while (cursor<index.parts.length && !failed) {
      const part=index.parts[cursor++];
      for (let i=0; i<3; i++) {
        try { await load(part,i);break; }
        catch (e) {
          if (i===2) throw e;
          await new Promise(r=>setTimeout(r,600*(i+1)));
        }
      }
    }
  }
  await Promise.all([worker(),worker(),worker()]);
  if (!failed && verified!==index.parts.length) throw Error('The download stopped early.');
  return pack.buffer;
}
async function boot() {
  if (online && !window.InstituteBridge) throw Error('Open an online room before loading this battle.');
  if (!window.WebAssembly || !window.DecompressionStream || !window.AbortSignal?.timeout || !window.crypto?.subtle)
    throw Error('Open this page over HTTPS in a current desktop browser with WebAssembly support.');
  show(1,'Checking the field','Preparing WebGL 2');
  const index = await (await get('index.json',{cache:'no-cache'})).json();
  let end=0;
  for (const [name,offset,size,z,sha] of index.parts) {
    if (!/^part-\d+\.bin$/.test(name) || !/^[a-f0-9]{64}$/.test(sha) || offset!==end || size<=0 || z<=0)
      throw Error('Invalid game data index. Please refresh the page.');
    end+=size;
  }
  if (end !== index.bytes || end<1000 || end>425000000) throw Error('The game data index is incomplete.');
  const script=document.createElement('script');
  script.src='game.js?v='+index.files['game.js'][1].slice(0,16);
  await new Promise((resolve,reject)=>{
    script.onload=resolve;
    script.onerror=()=>reject(Error('Could not load the game engine.'));
    document.head.append(script);
  });
  const missing=Engine.getMissingFeatures({threads:false});
  if (missing.length) throw Error('This browser needs '+missing.join(', ')+'. Enable hardware acceleration or use another browser.');
  show(3,'Loading the game',MB(index.transfer)+' MB including engine files');
  const engine = new Engine({
    executable:'game',canvas,canvasResizePolicy:online?0:2,focusCanvas:true,ensureCrossOriginIsolationHeaders:false,
    fileSizes:{'game.wasm':index.files['game.wasm'][0]},
    onPrint:log,
    onPrintError:(...args)=>{
      const s=args.join(' ');
      console.warn(s);
      if (/out of memory|memory access out of bounds|WebGL context lost|cannot open.*game\.pck|uncaught runtimeerror/i.test(s))
        problem('The game could not run in this tab. Try closing other tabs before you reload.');
    },
    onExit:code=>{
      if (!code && parent!==window) signal('battle-exit');
      else if (!code) location.replace('../');
      else problem('The game closed before it could finish. Please reload to begin again.');
    }
  });
  app=engine;
  const setup=engine.init('game');
  const mount=readPack(index).then(buffer=>engine.preloadFile(buffer,'game.pck'));
  await Promise.all([setup,mount]);
  if (failed) return;
  show(52,'Opening the valley',stand?'Preparing the mountain keep':duel?'Preparing the two castles':'Preparing the five Houses');
  await new Promise(r=>requestAnimationFrame(r));
  const args=['--main-pack','game.pck','--','--play','--meter'];
  if (online) args.push('--online');
  if (stand) args.push('--stand');
  else if (duel) args.push('--duel');
  if (meter) args.push('--web-report','--adaptive-log','--trace-music');
  await engine.start({args});
}
boot().catch(error=>{
  console.warn(error);
  problem(error.name==='RangeError'?'The browser needs more free memory. Close some tabs and reload.':
    (error.message === 'Failed to fetch' ? 'A game download was interrupted. Check your connection and try again.' : String(error.message||error)));
});
