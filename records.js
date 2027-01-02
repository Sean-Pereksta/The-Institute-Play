// The public game never receives Firebase credentials. A lobby launch can
// send a wave checkpoint to its own parent, independently on each screen.
(()=>{
  "use strict";
  const allowed=new Set(["https://catnmice.com","https://www.catnmice.com"]);
  const referrer=document.referrer && new URL(document.referrer).origin;
  const params=new URLSearchParams(location.search);
  const hub=parent!==window && params.get("hub")==="1";
  const target=allowed.has(referrer)?referrer:"https://catnmice.com";
  const buttons=[...document.querySelectorAll("[data-records]")];
  let board=location.pathname.includes("/lobbies/")?"coop1":"solo1";
  function post(data) {
    if(!hub) return;
    parent.postMessage(data,target);
    // Navigation from the landing page to a room can change document.referrer.
    if(!allowed.has(referrer)) parent.postMessage(data,"https://www.catnmice.com");
  }
  if(hub) {
    for (const a of document.querySelectorAll("a[href]")) {
      const u=new URL(a.href,location.href);
      if(u.origin!==location.origin || !/\/The-Institute-Play\/(lobbies\/)?$/i.test(u.pathname)) continue;
      u.searchParams.set("hub","1");
      a.href=u.href;
    }
  }
  function status(state) {
    const title={
      saving:"Saving your Last Stand record", saved:"Last Stand record saved", guest:"Sign in at the Cat’N Mice lobby to save records",
      changed:"Profile changed. Reopen the game to save records", offline:"Score service unavailable", retry:"Waiting to sync your score"
    }[state] || "Last Stand records";
    for(const btn of buttons){
      btn.title=title;
      btn.setAttribute("aria-label",title);
      btn.dataset.state=state;
    }
  }
  const boardKeys=["","solo","coop","trio","squad","five"];
  window.instituteBoard=(seats,skill)=>{
    if(Number.isInteger(skill)&&skill>=0&&skill<=4&&Number.isInteger(seats)&&boardKeys[seats])board=boardKeys[seats]+skill;
  };
  window.instituteRecord=(waves,defeated,skill,seats,ended)=>{
    if(!Number.isSafeInteger(waves) || !Number.isSafeInteger(defeated) || waves<0 || defeated<0 ||
       !Number.isInteger(skill) || skill<0 || skill>4 || ![1,2,3,4,5].includes(seats) || typeof ended!=="boolean") return;
    window.instituteBoard(seats,skill);
    post({type:"institute-score",waves,defeated,skill,seats,ended});
  };
  for(const button of buttons) button.addEventListener("click",async()=>{
    if (!hub) {
      window.open("https://catnmice.com/game/the-institute/?scores=1&board="+board,"_blank","noopener");
      return;
    }
    const view=document.querySelector("#arena iframe, #view iframe");
    if (document.pointerLockElement) document.exitPointerLock();
    if (view?.contentDocument?.pointerLockElement) view.contentDocument.exitPointerLock();
    if(document.fullscreenElement) await document.exitFullscreen().catch(()=>{});
    document.documentElement.dataset.records="open";
    view?.contentWindow?.InstituteBridge?.neutral?.();
    post({type:"institute-scores",board});
  });
  window.addEventListener("message",event=>{
    if(!hub || event.source!==parent || !allowed.has(event.origin)) return;
    if(event.data?.type==="institute-status") status(event.data.state);
    if(event.data?.type==="institute-resume") {
      delete document.documentElement.dataset.records;
      const view=document.querySelector("#arena iframe, #view iframe");
      if(view){
        view.focus();
        view.contentWindow.postMessage({kind:"focus-battle"},location.origin);
      } else buttons.find(b=>b.getClientRects().length)?.focus();
    }
  });
  status(hub?"waiting":"guest");
})();
