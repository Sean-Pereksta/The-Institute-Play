'use strict';
const $ = (name) => document.getElementById(name);
const shortcuts = [
  ["Gallery · battlefield", "F3", "Tap R3"],
  ["Gallery · practice", "F6", "Tap L3"],
  ["Move / look", "WASD / Mouse", "Left / right stick"],
  ["Sprint / jump", "Shift / Space", "L3 / A"],
  ["Lock on / release", "Tap or hold N", "Tap or hold R3"],
  ["Strike / heavy", "Tap or hold left click", "Tap or hold RT"],
  ["Parry / guard", "Tap or hold right click", "Tap or hold LT"],
  ["Front kick", "Tap both mouse buttons", "Tap L2 + R2 (LT + RT)"],
  ["Dodge", "Q", "B"],
  ["Interact / mount", "E", "X"],
  ["Switch / inventory", "R / U", "Tap or hold Y"],
  ["Call / orders", "Hold C / G", "Hold LB / RB"],
  ["Follow me", "Y", "D-pad up"],
  ["Attack nearby / ahead", "F / 6", "LB + X / LB + A"],
  ["Map / proficiency", "M / F7", "Tap or hold View"],
  ["Music volume", "[ or ]", "D-pad down in help"],
  ["Pause / manual", "Tab", "Start"]
];
const params = new URLSearchParams(location.search);

const options = Array.from(document.querySelectorAll('[data-input]'));
const help = $('help');
let frame;
let playing = false;
let controls = 1;
function bindings(index) {
  controls = index;
  $('manual-link').href = index === 2 ? 'manual.html?controller=1' : 'manual.html';
  options.forEach(btn => btn.setAttribute('aria-pressed', String(+btn.dataset.input === index)));
  $('keys').replaceChildren(...shortcuts.flatMap(row => ['dt','dd'].map((tag,n) => {
    const el = document.createElement(tag);
    el.textContent = row[n ? index : 0];
    return el;
  })));
  $('hint').textContent = index === 2
    ? "Hold LB and press RB to give orders to the soldiers in your circle. View is the small button with two overlapping squares."
    : "Hold C and press G to give orders to the soldiers in your circle. Click inside the game to capture the mouse.";
}
options.forEach(btn => btn.onclick = () => bindings(+btn.dataset.input));

document.querySelectorAll('[data-controls]').forEach(b => b.onclick = () => {
  let pad = false;
  try { pad = navigator.getGamepads && Array.from(navigator.getGamepads()).some(p => p?.connected); } catch {}
  bindings(pad ? 2 : controls);
  help.showModal();
  pollLanding();
});
function focusGame() {
  if (frame && !document.querySelector('dialog[open]')) {
    frame.focus();
    frame.contentWindow.postMessage({kind:'focus-battle'},location.origin);
  }
}
help.onclose = focusGame;
function launch() {
  if (frame) return;
  $('landing').hidden = true;
  $('stage').hidden = false;
  frame = document.createElement('iframe');
  frame.title = 'The Institute game';
  frame.allow = 'autoplay; fullscreen; gamepad';
  frame.src = 'battle/index.html?v=092' + (params.has('meter') ? '&meter' : '');
  $('arena').append(frame);
  frame.focus();
}
function finish() {
  if (!frame) return;
  playing = false;
  frame.remove();
  frame = null;
  $('stage').hidden = true;
  $('landing').hidden = false;
  if (params.has('play')) {
    params.delete('play');
    history.replaceState(null,'',location.pathname + (params.size ? '?' + params : ''));
  }
  $('launch').focus({preventScroll:true});
  pollLanding();
}
$('launch').onclick = launch;
$('leave').onclick = () => {
  if (!playing) return finish();
  $('confirm').returnValue = 'keep';
  $('confirm').showModal();
  pollLanding();
};
$('confirm').onclose = () => $('confirm').returnValue === 'exit' ? finish() : focusGame();
window.addEventListener('message', event => {
  if (event.origin !== location.origin || !frame || event.source !== frame.contentWindow) return;
  if (event.data?.kind === 'battle-ready') {
    playing = true;
    focusGame();
  }
  if (event.data?.kind === 'battle-exit') finish();
  if (['open-duel','open-rooms','open-stand'].includes(event.data?.kind)) {
    const url=new URL('lobbies/',location.href);
    if(params.has('hub')) url.searchParams.set('hub','1');
    if(event.data.kind==='open-stand') url.searchParams.set('stand','1');
    if(event.data.kind==='open-duel') url.searchParams.set('duel','1');
    if(event.data.conqueror===true) url.searchParams.set('conqueror','1');
    location.assign(url);
  }
});
const view = $('arena');
if (!document.fullscreenEnabled) $('fullscreen').hidden = true;
$('fullscreen').onclick = async () => {
  try { await view.requestFullscreen(); }
  catch { $('fullscreen').hidden = true; }
  focusGame();
};
document.addEventListener('fullscreenchange', focusGame);
$('watch').onclick = () => {
  $('cinema').showModal();
  pollLanding();
  if (!$('film').src) $('film').src = 'highlights.mp4';
  $('film').play().catch(()=>{});
};
document.querySelectorAll('[data-movie]').forEach(button=>button.onclick=()=>{
  const film=$('film');
  if(film.getAttribute('src')!==button.dataset.movie) film.src=button.dataset.movie;
  document.querySelectorAll('[data-movie]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  film.play().catch(()=>{});
});
$('cinema').onclose = () => $('film').pause();
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
});
if (params.get('play') === '1') launch();
else fetch('battle/index.json').then(r=>r.json()).then(data=>{
  if (data.transfer > 0) $('transfer').textContent = Math.ceil(data.transfer / 1000000) + ' MB in browser';
}).catch(()=>{});


// The landing screen and its dialogs use the same controls as the rooms.
// The battle owns controller input while the landing screen is hidden.
// Poll again when a dialog opens, the tab returns or the player leaves.
let lastPad='',padRepeat=0,padScheduled=false;
function pollLanding(){
  if(padScheduled||document.hidden)return;
  padScheduled=true;
  requestAnimationFrame(navigateLanding);
}
function navigateLanding(t){
  padScheduled=false;
  if(document.hidden)return;
  const modal=document.querySelector('dialog[open]');
  if(!modal&&frame)return;
  pollLanding();
  let pad;
  try{pad=Array.from(navigator.getGamepads()).find(p=>p?.connected);}catch{return;}
  if(!pad)return;
  const down=i=>pad.buttons[i]?.pressed;
  const [x=0,y=0]=pad.axes;
  const k=down(1)?'back':down(0)||down(9)?'ok':down(12)||down(14)||y<-.62||x<-.62?'prev':down(13)||down(15)||y>.62||x>.62?'next':'';
  if(!k||document.documentElement.dataset.records){lastPad=k;return;}
  if(lastPad===k&&(t<padRepeat||k==='ok'||k==='back'))return;
  padRepeat=t+(lastPad===k?140:360);lastPad=k;
  if(k==='back'){if(modal)modal.close();return;}
  const scope=modal||$('landing');
  const list=[...scope.querySelectorAll('a[href],button:not(:disabled)')].filter(el=>el.getClientRects().length);
  const i=list.indexOf(document.activeElement);
  if(k==='ok'&&i>=0){list[i].click();return;}
  const selected=i<0?(modal?list[0]:$('launch')):list[(i+list.length+(k==='prev'?-1:1))%list.length];
  if(!selected)return;
  document.querySelector('[data-pad]')?.removeAttribute('data-pad');
  selected.setAttribute('data-pad','');
  selected.focus({preventScroll:true});selected.scrollIntoView({block:'nearest'});
}
window.addEventListener('pointerdown',()=>document.querySelector('[data-pad]')?.removeAttribute('data-pad'),true);
document.addEventListener('visibilitychange',pollLanding);
pollLanding();
