"use strict";
(function () {
  const $ = s => document.querySelector(s), C = window.MooFaceCore;
  const face = $("#face"), cap = $("#cap"), dot = $("#dot"), rig = new window.MooAvatarRig(face);
  const query = new URLSearchParams(location.search), PIN = C.EX[query.get("x")] ? query.get("x") : "";
  const TILE = query.get("tile") === "1";
  const SLEEP_DELAY=5*60*1000, VOICE="/api/desk/voice";
  const S = { session:null, voiceReady:false, online:false, connected:false, busy:false, state:"idle", turn:0, holding:false,
    rec:null, reaction:null, reactionUntil:0, story:0, storyTimers:[], lastTouch:Date.now(), following:false,
    mood:{name:"soft",pose:C.EX.soft}, pendingEvent:null, preview:false, auditing:false, drive:false };
  const phone = typeof window.MooDesk?.getItem === "function" ? window.MooDesk : null;
  const read = key => {
    try { const v=phone?.getItem(key); if(v!=null) return v; } catch (_) {}
    try { const v=localStorage.getItem(key); if(v!=null&&phone) phone.setItem(key,v); return v; } catch (_) { return null; }
  };
  const save = (key,value) => { try { phone?.setItem(key,String(value)); } catch (_) {} try { localStorage.setItem(key,value); } catch (_) {} };
  const voiceSelect = $("#voice-provider");
  voiceSelect.value = read("moo.desk.ttsProvider") === "local" ? "local" : "elevenlabs";
  voiceSelect.addEventListener("change", () => save("moo.desk.ttsProvider", voiceSelect.value));
  let wake = null, captionTimer = null, recordTimer = null, turnAbort = null, audioContext = null, analyser = null, audioBuffer = null, spectrumBuffer = null, powerBuffer = null;
  const recorder = new window.MooMicrophone();
  const touchSounds=new window.MooFaceTouch.GestureSounds("/static/desk-prompts/",rig);
  const P = { q:[], playing:false, audio:new Audio(), waiting:[], token:0, watchdog:null, suspended:false, failed:false };
  P.audio.preload = "auto";
  if (TILE) document.body.classList.add("gallery-tile");
  const style = query.get("style") || read("moo.face.style") || "photo";
  face.dataset.style = ["signature","frieren"].includes(style) ? style : "photo"; $("#style-select").value = face.dataset.style;
  const quiet = read("moo.face.quiet") === "true" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.toggle("quiet",quiet); $("#motion-toggle").checked = quiet; rig.reduced = quiet;
  face.tabIndex = 0;

  function buzz(ms) { try { if (window.MooDesk) window.MooDesk.vibrate(ms); } catch (_) {} }
  function night() { const h = new Date().getHours(); return h >= 23 || h < 7; }
  const display = new window.MooDeskDisplay(rig,()=>S.busy||dialogsOpen()||TILE||PIN||S.auditing);
  function activity(){S.lastTouch=Date.now();face.classList.remove("dim");display.activity();}
  const sfx=new Audio(),SIDE_LINE_GAP=40000;let sideSpoke=0;
  function sideSound(name){
    if(document.hidden||S.rec)return;
    sfx.pause();sfx.volume=.45;sfx.src="/static/desk-prompts/sfx-"+name+".wav";sfx.play().catch(()=>{});
  }
  function sideLine(kind,moods){
    const free=()=>!document.hidden&&!S.busy&&!S.rec&&!P.playing&&!dialogsOpen();
    if(!free()||Date.now()-sideSpoke<SIDE_LINE_GAP)return;
    sideSpoke=Date.now();
    setTimeout(()=>{
      if(!free())return;
      const url=clipFor(kind),clip=url.slice(url.lastIndexOf("/")+1,-4);touchSounds.line(clip,moods[Number(clip.slice(-1))]);
    },350);
  }
  const side=new window.MooDeskSide.Panel({onView:on=>{rig.sideView?.(on);if(on)activity();},onTouch:activity,onSound:sideSound,
    onTick:()=>{avatarEvent({type:"task-complete"});sideLine("ticked",["proud","happy","giggle"]);},
    onSaved:()=>{avatarEvent({type:"activity"});sideLine("logged",["soft","happy","happy"]);}});
  $("#side-button").addEventListener("click",()=>{unlock();activity();sideSound(side.isOpen?"close":"open");if(side.isOpen)side.close();else side.open();});
  const deck=TILE||!window.MooDeskDeck?null:new window.MooDeskDeck.Deck({face,onSound:sideSound,onTouch:activity,
    onView:()=>activity(),onGesture:()=>{try{gestures.cancel();}catch(_){}},onError:message=>say("",message,true),
    canGesture:()=>!dialogsOpen()&&!S.auditing&&document.body.dataset.display!=="blank"});
  function checkPresence(){
    if(!S.busy&&!dialogsOpen())wake?.checkInput();
    display.update();
    if(display.mode==="blank"&&side.isOpen)side.close();
    if(display.mode==="blank")deck?.home();
    if(typeof window.MooDesk?.presence!=="function"){$("#presence-setting").hidden=true;return;}
    if(document.hidden)return;
    try{
      const p=JSON.parse(window.MooDesk.presence());$("#presence-toggle").checked=p.enabled===true;
      display.presence(p.enabled && p.running ? p.seenAgoMs : null);
      const labels={off:"Front camera stays off until you enable it.",permission:"Allow camera access to keep her awake while you’re here.",
        starting:"Opening the front camera…",running:"On this phone only. Nothing is saved or uploaded.",
        unsupported:"This phone cannot detect presence. Touch and voice still keep her awake.",unavailable:"Camera unavailable. Touch and voice still keep her awake."};
      $("#presence-status").textContent=labels[p.status]||labels.off;
      if(p.enabled===true&&p.running===true&&Number.isFinite(p.seenAgoMs)&&p.seenAgoMs>=0&&p.seenAgoMs<5000){
        S.lastTouch=Math.max(S.lastTouch,Date.now()-p.seenAgoMs);
        if(face.classList.contains("dim")){face.classList.remove("dim");settle();}
      }
    }catch(_){}
  }
  function dialogsOpen() { return $("#teach").open || $("#preferences").open; }
  function wakeIndicator(){
    const hearing=S.state==="listening",armed=document.body.dataset.wake==="armed"&&(!S.busy||S.retryTurn===S.turn);
    document.body.dataset.hearing=hearing?"listening":armed?"ready":"paused";
    const label=hearing?"Listening to your command":armed?"Waiting for Momo":"Momo paused";
    $("#wake-label").textContent=label;$("#wake-button").title=label;$("#wake-button").setAttribute("aria-label",label);
  }
  function state(name) {
    S.state = name; face.dataset.state = name; face.classList.toggle("rec",name === "listening"); $("#listen-label").setAttribute("aria-hidden",String(!["opening","listening"].includes(name)));
    wakeIndicator();if (name !== "idle") face.classList.remove("dim"); settle();
  }
  function settle() {
    if (["opening","listening"].includes(S.state)) { rig.set("listening",C.mix([C.EX.listening,S.mood.pose],[.90,.10]),260); return; }
    if (S.state === "thinking") { const cue=S.turnCue;rig.set(cue||"thinking",cue?C.EX[cue]:C.mix([C.EX.thinking,S.mood.pose],[.92,.08]),500); return; }
    if (S.state === "speaking") { const cue=S.turnCue;rig.set(cue||S.mood.name,cue?C.mix([C.EX[cue],S.mood.pose],[.85,.15]):S.mood.pose,450); return; }
    if (S.reaction && Date.now() < S.reactionUntil) { rig.set(S.reaction); return; }
    S.reaction = null;
    const sleepy = !display.always && !PIN && !dialogsOpen() && Date.now()-S.lastTouch >= SLEEP_DELAY;
    face.classList.toggle("dim",sleepy);
    if (PIN) rig.set(PIN);
    else if (sleepy) rig.set(night()?"sleepy":"soft");
    else if (!S.connected) rig.set("reconnecting");
    else if (!S.online) rig.set("offline");
    else if(S.mood.name==="sleepy")rig.set("soft",C.mix([C.EX.soft,S.mood.pose],[.85,.15]),650);
    else rig.set(S.mood.name,S.mood.pose,650);
  }
  function cancelStory() { ++S.story; S.storyTimers.forEach(clearTimeout); S.storyTimers = []; S.reaction = null; }
  function story(steps) {
    if (S.busy || dialogsOpen()) return;
    cancelStory(); const token = S.story;
    for (const [at,name,hold = 500] of steps) {
      S.storyTimers.push(setTimeout(() => {
        if (token !== S.story || S.busy) return;
        S.reaction = name; S.reactionUntil = Date.now()+hold; face.classList.remove("dim"); rig.set(name,undefined,at ? 380 : 220);
      },at));
    }
    const last = steps[steps.length-1];
    S.storyTimers.push(setTimeout(() => { if (token === S.story) { S.reaction = null; rig.gazeTo(0,0); settle(); } },last[0]+last[2]+60));
  }
  function heart(x=.5,y=.52) {
    if (rig.reduced) return;
    const h = document.createElement("span"); h.className="heart"; h.textContent="♥";
    h.style.left=(innerWidth*x)+"px"; h.style.top=(innerHeight*y)+"px"; document.body.appendChild(h); setTimeout(()=>h.remove(),1900);
  }
  function sourceHeart(x,y){
    if(face.dataset.style!=="frieren"){heart(.5,.35);return;}
    const p=$("#art").createSVGPoint();p.x=x;p.y=y;const screen=p.matrixTransform($("#reference-stage").getScreenCTM());heart(screen.x/innerWidth,screen.y/innerHeight);
  }
  function say(his,hers,hint=false) {
    $("#his").textContent=""; $("#her").textContent=hint ? hers||"" : "";
    clearTimeout(captionTimer); cap.classList.toggle("on",hint && !!hers); cap.classList.toggle("hint",hint);
    cap.setAttribute("aria-hidden",String(!hint));
    if (hint) captionTimer=setTimeout(clearCaption,4500);
  }
  function clearCaption(force=false) { if (S.busy&&!force) return; cap.classList.remove("on"); cap.setAttribute("aria-hidden","true"); }
  function releaseCaption() {
    clearTimeout(captionTimer);
    const time=Math.max(5500,Math.min(15000,$("#her").textContent.length*40)); captionTimer=setTimeout(clearCaption,time);
  }
  async function request(url,options={},ms=8000) {
    const controller=new AbortController(), external=options.signal;
    const abort=()=>controller.abort(); if (external) { if(external.aborted) abort(); else external.addEventListener("abort",abort,{once:true}); }
    const timer=setTimeout(abort,ms);
    try { const r=await fetch(url,{...options,signal:controller.signal}); if(!r.ok) throw Object.assign(new Error("HTTP "+r.status),{status:r.status}); return await r.json(); }
    finally { clearTimeout(timer); if(external) external.removeEventListener("abort",abort); }
  }
  let polling=false;
  async function poll() {
    if(polling||S.auditing) return; polling=true; const wasOnline=S.online, hadConnection=S.connected;
    try { S.mood=C.mood(await request("/api/mood",{cache:"no-store"})); S.online=true; }
    catch(_) { S.online=false; }
    finally { polling=false; S.connected=true; }
    dot.classList.toggle("on",S.online); dot.title=S.online ? "Moo is connected" : "Moo is offline"; dot.setAttribute("aria-label",dot.title);
    if(hadConnection && !wasOnline && S.online && !S.busy && !PIN) story([[0,"surprised",350],[380,"relieved",750],[1180,"shy",700]]);
    else settle();
  }
  async function findDesk() {
    try { const info=await request("/api/desk",{cache:"no-store"}); S.preview=info.preview===true; if(S.preview&&query.get("audit")==="1"){window.MooAvatarAudit=rig;window.MooAvatarAuditFreeze=freezeForAudit;} if(S.preview&&parent!==window)parent.postMessage({channel:"moo-avatar-ready"},location.origin); }
    catch(_) {}
  }
  async function voiceSession(signal){
    if(S.session)return S.session;
    let caps;try{caps=await request(VOICE+"/capabilities",{cache:"no-store",signal});}
    catch(e){if(e.status===404)e.deskUnavailable=true;throw e;}
    if(caps.protocol!=="desk-voice-v1"||caps.chat_history!==false||caps.language_gate!==true||
       !Array.isArray(caps.languages)||caps.languages.length!==2||!["hi","en"].every(l=>caps.languages.includes(l)))
      throw Object.assign(new Error("Desk voice unavailable"),{deskUnavailable:true});
    const session=await request(VOICE+"/sessions",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({languages:["hi","en"],language_hint:"hi",reply:"mix"}),signal});
    if(!/^[a-zA-Z0-9_-]{1,80}$/.test(session.id||""))throw new Error("Invalid desk session");
    S.voiceReady=true;S.session=session.id;return S.session;
  }
  function acceptedSpeech(result){
    const text=typeof result.text==="string"?result.text.trim():"";
    return result.accepted===true&&["hi","en"].includes(result.language)&&
      typeof result.recognition==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(result.recognition)&&
      /[a-zA-Z\u0900-\u097f]/u.test(text)&&!text.match(/[^\x20-\x7e\s\u0900-\u097f\u2000-\u206f]/u);
  }
  const CLOSE={
    end:["that's all","that is all","thats all","that's it","that is it","thats it","that'll be all","that will be all",
      "bye bye","bye","goodbye","good bye","see you","see ya","talk to you later","talk later","nothing else","nothing more",
      "i'm done","im done","i am done","done for now","never mind","nevermind","no thanks","no thank you",
      "bas itna hi","bas itna","bas","aur kuch nahi","kuch aur nahi","baad mein baat karte hain","baad me baat karte hain",
      "baad mein baat karenge","baad me baat karenge","rehne do","बस इतना ही","बस इतना","बस यही","बस","और कुछ नहीं",
      "कुछ और नहीं","बाय बाय","बाय","बाइ","गुडबाय","बाद में बात करते हैं","बाद में बात करेंगे","रहने दो","दैट्स ऑल","दैट्स इट",
      "नो थैंक्स"],
    night:["good night","goodnight","गुड नाइट","गुडनाइट","शुभ रात्रि"],
    thanks:["thank you so much","thank you very much","thank you","thankyou","thanku","thanks a lot","thanks","shukriya",
      "dhanyavaad","dhanyavad","dhanyawad","थैंक यू","थैंक्यू","थैंक्स","शुक्रिया","धन्यवाद"],
    ok:["ok","okay","okey","alright","all right","right","cool","great","fine","perfect","achha","acha","accha","theek hai",
      "thik hai","theek","ठीक है","ठीक","अच्छा","ओके","ऑलराइट","कूल"],
    fill:["chalo","moo","momo","ji","so","then","for now","now","no","nahi","abhi ke liye","चलो","मू","मोमो","जी","तो","अब",
      "नहीं","ना","अभी के लिए"]
  };
  const CLOSE_ORDER=Object.entries(CLOSE).flatMap(([kind,list])=>list.map(p=>[kind,p])).sort((a,b)=>b[1].length-a[1].length);
  function closer(text){
    const words=String(text||"").toLowerCase().replace(/[‘’`]/g,"'").replace(/[^a-z0-9'ऀ-ॣ०-ॿ]+/gu," ").trim();
    if(!words||words.split(" ").length>8)return null;
    let rest=" "+words+" ";const found=new Set();
    for(const [kind,phrase] of CLOSE_ORDER){
      while(rest.includes(" "+phrase+" ")){rest=rest.replace(" "+phrase+" "," ");found.add(kind);}
    }
    if(rest.trim())return null;
    if(found.has("night"))return "night";
    if(found.has("end")||(found.has("thanks")&&!S.asked))return "bye";
    return null;
  }

  function unlock() {
    if(!TILE && !document.fullscreenElement && query.get("fullscreen")==="1") document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{});
    if(audioContext) { audioContext.resume().catch(()=>{}); return; }
    try {
      audioContext=new (window.AudioContext||window.webkitAudioContext)();
      const source=audioContext.createMediaElementSource(P.audio); analyser=audioContext.createAnalyser(); analyser.fftSize=512;
      audioBuffer=new Uint8Array(analyser.fftSize); spectrumBuffer=new Uint8Array(analyser.frequencyBinCount); powerBuffer=new Float32Array(analyser.frequencyBinCount);
      source.connect(analyser); analyser.connect(audioContext.destination);
    } catch(_) { analyser=null; }
  }
  let lipsFrame=0, envelope=0;
  function lips() {
    if(!face.classList.contains("talk")) return;
    let level=0,round=.3,hum=false;
    if(analyser) {
      analyser.getByteTimeDomainData(audioBuffer); let sum=0;
      for(const n of audioBuffer) sum+=((n-128)/128)**2; level=Math.min(1,Math.sqrt(sum/audioBuffer.length)*5.5);
      analyser.getByteFrequencyData(spectrumBuffer); let low=0,high=0;
      for(let i=1;i<35;i++) { if(i<8) low+=spectrumBuffer[i]; else high+=spectrumBuffer[i]; }
      round=Math.max(0,Math.min(1,low/(high+1)));
      const rate=analyser.context?.sampleRate;
      if(analyser.getFloatFrequencyData&&rate) {
        analyser.getFloatFrequencyData(powerBuffer); const hz=rate/analyser.fftSize; let murmur=0,mid=0;
        for(let i=1;i<powerBuffer.length;i++){const f=i*hz,p=10**(powerBuffer[i]/10); if(f>=80&&f<400) murmur+=p; else if(f>=500&&f<2000) mid+=p;}
        hum=level>.04&&mid<.06*murmur;
      }
    }
    envelope+=(level-envelope)*(level>envelope?.5:.23); rig.speak(envelope,round,hum);
    lipsFrame=requestAnimationFrame(lips);
  }
  function speaking(on) {
    face.classList.toggle("talk",on); cancelAnimationFrame(lipsFrame);
    if(on) { clearCaption(true); state("speaking"); lips(); }
    else { envelope=0; rig.speak(0); if(S.busy) state("thinking"); }
  }
  function resolveAudio() { for(const done of P.waiting.splice(0)) done(); }
  function playCurrent() {
    if(document.hidden || !P.playing) { P.suspended=P.playing; return; }
    P.suspended=false; const token=P.token;
    const failed=()=>{if(token!==P.token)return;P.failed=true;say("","Phone audio didn’t start. Tap the mic to try again.",true);nextAudio();};
    clearTimeout(P.watchdog);P.watchdog=setTimeout(failed,90000);
    Promise.resolve(audioContext?.resume()).then(()=>{if(token===P.token&&!document.hidden)return P.audio.play();}).catch(failed);
  }
  function nextAudio() {
    clearTimeout(P.watchdog); P.audio.onended=null; P.audio.onerror=null; P.audio.onplaying=null;
    P.playing=false;
    if(document.hidden && P.q.length) return;
    const item=P.q.shift();
    if(!item) { P.playing=false; speaking(false); resolveAudio(); return; }
    P.playing=true; const token=P.token;
    let finished=false;
    const finish=()=>{if(!finished && token===P.token){finished=true;nextAudio();}};
    P.audio.onended=()=>{if(token===P.token)P.completedTurn=S.turn;finish();}; P.audio.onerror=()=>{P.failed=true;say("","Phone audio couldn’t load. Try again when Moo is connected.",true);finish();}; P.audio.onplaying=()=>{if(token===P.token) speaking(true);};
    const go=()=>{if(token!==P.token||!P.playing)return;P.audio.src=item;playCurrent();};
    const wait=window.MooPhotoMouth?.ready?.(item);
    if(wait) wait.then(go); else go();
  }
  function enqueue(url,turn) {
    if(turn!==S.turn) return;
    try { const u=new URL(url,location.href); if(u.origin!==location.origin) return; P.q.push(u.href); window.MooPhotoMouth?.want(u.href,P.audio); if(!P.playing) nextAudio(); } catch(_) {}
  }
  function drain() { return P.playing||P.q.length ? new Promise(resolve=>P.waiting.push(resolve)) : Promise.resolve(); }
  function stopAudio() {
    ++P.token; clearTimeout(P.watchdog); P.q=[]; P.playing=false; P.suspended=false;
    P.audio.onended=P.audio.onerror=P.audio.onplaying=null; P.audio.pause(); P.audio.removeAttribute("src"); P.audio.load(); speaking(false); resolveAudio();
  }
  async function finishTurn(turn,resumeWake=true) {
    if(turn!==S.turn) return;
    S.retryTurn=null;
    if(S.turnCue&&!S.reaction){S.reaction=S.turnCue;S.reactionUntil=Date.now()+1500;setTimeout(()=>{if(turn===S.turn&&!S.busy)settle();},1530);}
    S.turnCue=null; S.busy=false; S.holding=false; S.rec=null; activity(); state("idle"); rig.gazeTo(0,0); releaseCaption(); if(resumeWake)wake?.resume(0);
    if(S.pendingEvent) { const ev=S.pendingEvent; S.pendingEvent=null; avatarEvent(ev); }
    driveOn();
  }
  function drive(on){
    S.drive=!!on; document.body.dataset.drive=S.drive?"on":"";
    if(S.drive)driveOn(); else if(S.rec&&S.rec.mode==="followup")stopTalk(false);
  }
  function driveOn(){
    setTimeout(()=>{if(S.drive&&!S.busy&&!S.rec&&!document.hidden&&!dialogsOpen())startTalk("followup",Date.now()+DRIVE_WINDOW);},400);
  }
  window.MooDeskDrive={set:drive,get:()=>S.drive};
  async function cancelTurn(message="") {
    S.retryTurn=null;
    ++S.turn; turnAbort?.abort(); S.holding=false; clearTimeout(recordTimer); await recorder.stop(); S.rec=null;
    stopAudio(); S.busy=false; activity(); state("idle"); cancelStory(); settle();
    if(message) say("",message,true); else clearCaption(); wake?.resume();
  }
  const retryVariant=new Map();
  function clipFor(kind){
    const last=retryVariant.get(kind);
    const choice=last===undefined?Math.floor(Math.random()*3):(last+1+Math.floor(Math.random()*2))%3;
    retryVariant.set(kind,choice);return "/static/desk-prompts/"+kind+"-"+choice+".mp3";
  }
  function fillerFor(text){
    const line=String(text||"").toLowerCase();
    if(/\b(sad|tired|upset|worried|stressed|sick|hurt|lonely|thak|udaas|pareshan|bimar|dard)|थक|उदास|परेशान|बीमार|दर्द|टेंशन|अकेल|रोना/u.test(line))return "soft";
    if(/[?\uff1f]\s*$|^(what|how|when|who|why|where|which|can|could|should|is|are|do|does|will|kya|kaise|kab|kaun|kitn|kyu|kahan)\b|क्या|कैसे|कब|कौन|कितन|क्यों|कहाँ|कहां|बताओ/u.test(line))return "think";
    return "ack";
  }
  async function retryWithVoice(turn, kind, hint, listen=true){
    if(turn!==S.turn)return;
    S.retryTurn=null;await wake?.suspend();
    if(turn!==S.turn)return;
    if(!document.hidden){
      enqueue(clipFor(kind),turn);
      await drain();
    }
    if(turn!==S.turn)return;
    await finishTurn(turn,!listen||document.hidden||dialogsOpen());
    if(listen&&!document.hidden&&!dialogsOpen()&&turn===S.turn){
      await startTalk("followup");
    }
    if(hint&&(turn===S.turn||S.rec?.mode==="followup"))say("",hint,true);
  }
  async function ask(recognition,turn=S.turn,conversation=false,said="") {
    const ttsProvider = voiceSelect.value;
    const controller=new AbortController(); turnAbort=controller;
    const turnId="desk"+Date.now().toString(36),base=VOICE+"/sessions/"+encodeURIComponent(S.session);
    let finalIndex=-1,gotAudio=false,failed=false,seen=0,doneEvent=false,retryKind="reply";P.failed=false;
    const stopped=()=>turn!==S.turn||controller.signal.aborted;
    if(said&&!document.hidden)enqueue(clipFor(fillerFor(said)),turn);
    const wait=ms=>new Promise((resolve,reject)=>{
      const finish=()=>{clearTimeout(timer);controller.signal.removeEventListener("abort",abort);resolve();};
      const abort=()=>{clearTimeout(timer);controller.signal.removeEventListener("abort",abort);reject(new Error("Cancelled"));};
      const timer=setTimeout(finish,ms);controller.signal.addEventListener("abort",abort,{once:true});if(stopped())abort();
    });
    const visible=()=>new Promise((resolve,reject)=>{
      const clean=()=>{document.removeEventListener("visibilitychange",check);controller.signal.removeEventListener("abort",abort);};
      const check=()=>{if(!document.hidden){clean();resolve();}};
      const abort=()=>{clean();reject(new Error("Cancelled"));};
      document.addEventListener("visibilitychange",check);controller.signal.addEventListener("abort",abort,{once:true});if(stopped())abort();else check();
    });
    const handle=line=>{
      if(stopped())return;
      const body=line.split("\n").filter(l=>l.startsWith("data:")).map(l=>l.slice(5).trimStart()).join("\n");
      if(!body)return;seen++;let ev;try{ev=JSON.parse(body);}catch(_){return;}
      if(ev.type==="final"){finalIndex=ev.index;side.refresh();S.asked=/[?\uff1f][\s"'\u201d\u2019)\]]*$/u.test(String(ev.text||"").trim());S.turnCue=C.expression(ev.text)||S.turnCue||({happy:"happy",excited:"excited",sad:"sad",serious:"thinking"})[ev.mood];settle();if(!gotAudio&&!failed)say("","Preparing her voice…",true);}
      else if(ev.type==="audio"&&ev.url){gotAudio=true;S.turnCue=C.expression(ev.text)||S.turnCue;enqueue(ev.url,turn);}
      else if(ev.type==="error"){
        failed=true;retryKind=ev.code==="tts_provider_unavailable"?"audio":"reply";
        say("",ev.code==="tts_provider_unavailable" ? "That voice is unavailable. Choose another in Settings." : "Moo couldn’t finish this reply. Try again.",true);
      }
      else if(ev.type==="done")doneEvent=true;
    };
    const stream=async(url,options={})=>{
      const connection=new AbortController();let reader,timer,rejectWait;
      const disconnected=new Promise((_,reject)=>{rejectWait=reject;});
      const cut=()=>{connection.abort();rejectWait(new Error("Connection interrupted"));};
      const tick=()=>{clearTimeout(timer);timer=setTimeout(cut,35000);};
      controller.signal.addEventListener("abort",cut,{once:true});tick();
      try{
        const response=await Promise.race([fetch(url,{...options,signal:connection.signal}),disconnected]);
        if(!response.ok||!response.body){if(response.status===404)S.session=null;throw Object.assign(new Error("Desk voice unavailable"),{gone:response.status===404});}
        reader=response.body.getReader();const decoder=new TextDecoder();let buffer="";
        for(;;){
          const part=await Promise.race([reader.read(),disconnected]);tick();if(stopped())break;
          if(part.done){buffer+=decoder.decode();if(buffer.trim())handle(buffer);break;}
          buffer+=decoder.decode(part.value,{stream:true});buffer=buffer.replace(/\r\n/g,"\n");
          let split;while((split=buffer.indexOf("\n\n"))>=0){handle(buffer.slice(0,split));buffer=buffer.slice(split+2);}
        }
        if(!stopped()&&!doneEvent&&!failed)throw new Error("Reply stream ended early");
      }finally{
        clearTimeout(timer);controller.signal.removeEventListener("abort",cut);connection.abort();
        if(reader){await reader.cancel().catch(()=>{});reader.releaseLock();}
      }
    };
    try {
      let connected=false,lastError;
      try{await stream(base+"/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({recognition,turn:turnId,tts_provider:ttsProvider})});connected=true;}catch(e){lastError=e;}
      for(let attempt=0;!connected&&!stopped()&&!lastError?.gone&&attempt<12;attempt++){
        await visible();say("","Reconnecting to Moo’s reply…",true);await wait(Math.min(1000*(attempt+1),5000));
        try{
          await stream(base+"/live?since="+seen+"&turn="+encodeURIComponent(turnId),{cache:"no-store"});connected=true;
        }catch(e){lastError=e;}
      }
      if(stopped())return;
      if(!connected)throw lastError||new Error("Desk voice unavailable");
      if(!gotAudio && finalIndex>=0 && !failed) {
        const reply=await request(base+"/speak",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({turn:turnId,tts_provider:ttsProvider}),signal:controller.signal},180000);
        if(reply.url)enqueue(reply.url,turn);
        else{failed=true;say("","Moo’s voice wasn’t ready. Try again.",true);}
      }
    } catch(e) {
      if(stopped())return;
      failed=true;say("","Couldn’t finish Moo’s reply. Check her connection, then try again.",true);
    } finally { if(turnAbort===controller)turnAbort=null; }
    if(turn!==S.turn)return;
    await drain();
    if(turn!==S.turn)return;
    side.refresh();
    if(failed||P.failed){S.reaction="confused";S.reactionUntil=Date.now()+2200;}
    else clearCaption(true);
    const follow=conversation&&!failed&&!P.failed&&P.completedTurn===turn&&(S.drive||S.asked||!wake?.enabled);
    if(conversation&&(failed||P.failed)){await retryWithVoice(turn,P.failed?"audio":retryKind,$("#her").textContent);return;}
    await finishTurn(turn,!follow||document.hidden||dialogsOpen());
    if(follow&&turn===S.turn&&!document.hidden&&!dialogsOpen())await startTalk("followup");
  }
  async function pickUp(){
    if(S.busy||S.rec||document.hidden)return;
    const turn=++S.turn;S.busy=true;await wake?.suspend();if(turn!==S.turn)return;state("thinking");
    try{
      await voiceSession();if(turn!==S.turn)return;
      const r=await request(VOICE+"/sessions/"+encodeURIComponent(S.session)+"/hello",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({turn:"hello"+Date.now().toString(36),tts_provider:voiceSelect.value})},30000);
      if(turn!==S.turn)return;
      if(r.text)say("",r.text);
      if(r.url)enqueue(r.url,turn);
      await drain();
    }catch(_){}
    if(turn===S.turn)await finishTurn(turn);
  }
  const HEAR_MIN=.005, START=.12, END_PAUSE=1.3, MIN_VOICE=.3, BUMP=2.5, PRE_ROLL=6400, FOLLOW_WINDOW=10000, DRIVE_WINDOW=60000;
  let warmedAt=0;
  function warmUp(){
    if(Date.now()-warmedAt<30000)return;
    warmedAt=Date.now();
    fetch(VOICE+"/warm",{cache:"no-store"}).catch(()=>{});
  }
  async function startTalk(mode="hold",until=0,named=null) {
    if(S.busy || dialogsOpen()) return;
    touchSounds.stop();
    unlock(); cancelStory(); S.turnCue=null; S.busy=true; S.holding=true; const turn=++S.turn; activity();
    await wake?.suspend();
    if(!S.holding || turn!==S.turn) {await finishTurn(turn);return;}
    $("#listen-label").textContent="Opening microphone…";
    state("opening"); rig.gazeTo(0,0); say("","",false); warmUp();
    if(mode!=="followup")S.asked=false;
    const record={turn,mode,chunks:[],count:0,started:Date.now(),heard:false,speech:0,silent:0,voiced:0,until,settle:0,named}; S.rec=record;
    if(!(S.floor>0))S.floor=.004;
    const handsFree=mode!=="hold";
    const followup=mode==="followup";
    const matcher=mode==="wake"&&wake.model?new window.MooWakeCore.Extractor():null;
    const keyword=matcher?new window.MooWakeCore.Keyword(wake.model):null;
    function armDeadline(renew=false){
      clearTimeout(recordTimer);
      if(renew||!record.until)record.until=Date.now()+(followup?(S.drive?DRIVE_WINDOW:FOLLOW_WINDOW):mode==="wake"?8000:25000);
      recordTimer=setTimeout(()=>{
        if(S.rec!==record)return;
        if(handsFree&&record.heard)recordTimer=setTimeout(()=>{if(S.rec===record)stopTalk(true);},17000);
        else stopTalk(mode==="hold"||record.heard);
      },Math.max(0,record.until-Date.now()));
    }
    function ready(){
      $("#listen-label").textContent=handsFree ? "I’m listening · speak now" : "I’m listening · release to send";
      state("listening");buzz(25);armDeadline();
      record.settle=Date.now()+(followup?300:0);
    }
    function dropOld(keep){while(record.chunks.length&&record.count-record.chunks[0].length>=keep)record.count-=record.chunks.shift().length;}
    function fresh(){record.heard=false;record.speech=0;record.silent=0;record.voiced=0;dropOld(0);}
    function hear(pcm){
      let energy=0; for(const n of pcm) energy+=n*n; energy=Math.sqrt(energy/pcm.length);
      const dur=pcm.length/16000,thr=Math.max(HEAR_MIN,S.floor*3);
      if(!record.heard){
        if(Date.now()<record.settle){dropOld(0);return;}
        dropOld(PRE_ROLL);
        if(energy>thr)record.speech+=dur;
        else{record.speech=0;S.floor=S.floor*.95+energy*.05;}
        if(record.speech>=START){record.heard=true;record.voiced=record.speech;record.silent=0;}
        return;
      }
      if(energy>thr*.7)record.silent=0;else record.silent+=dur;
      if(energy>thr)record.voiced+=dur;
      if(record.silent>=END_PAUSE&&record.voiced>=MIN_VOICE)stopTalk(true);
      else if(record.silent>=BUMP&&record.voiced<MIN_VOICE){fresh();if(Date.now()>=record.until)stopTalk(false);}
      else if(record.count>=16000*25)stopTalk(true);
    }
    const capture=pcm=>{
        if(S.rec!==record || turn!==S.turn) return;
        if(followup&&!record.receiving){
          record.receiving=true;ready();
        }
        if(matcher){
          for(const frame of matcher.push(pcm)){
            if(keyword.push(frame)){
              fresh();armDeadline(true);buzz(25);return;
            }
          }
        }
        const remaining=16000*25-record.count;
        if(pcm.length>remaining)pcm=pcm.subarray(0,remaining);
        record.chunks.push(pcm); record.count+=pcm.length;
        if(handsFree)hear(pcm);
        else if(record.count>=16000*25) stopTalk(true);
    };
    async function open(attempt){
      const started=await recorder.start(capture);
      if(!started||S.rec!==record)return;
      if(!followup){ready();return;}
      if(record.receiving)return;
      recordTimer=setTimeout(()=>{
        if(S.rec!==record||record.receiving)return;
        if(attempt===0)open(1).catch(handleOpenError);
        else handleOpenError(new Error("No microphone samples"));
      },1800);
    }
    function handleOpenError(e){
      if(S.rec!==record||turn!==S.turn)return;
      S.rec=null;clearTimeout(recordTimer);
      if(S.drive)drive(false);
      recorder.stop().then(()=>{
        if(turn===S.turn)return retryWithVoice(turn,"mic",window.MooMicrophone.errorText(e),
          !followup&&e.name!=="NotAllowedError"&&e.name!=="SecurityError");
      });
    }
    try {
      await open(0);
    } catch(e) {
      handleOpenError(e);
    }
  }
  async function stopTalk(keep) {
    S.holding=false; const r=S.rec; S.rec=null; clearTimeout(recordTimer);
    await recorder.stop();
    if(!r) return;
    face.classList.remove("rec");
    if(r.turn!==S.turn) return;
    if(!keep || r.count<6400){
      if(r.mode==="followup"||r.mode==="wake"||(!r.count&&S.state==="opening")||(!keep&&r.mode==="hold"))await finishTurn(r.turn);
      else await retryWithVoice(r.turn,"quiet","I didn’t hear that. Speak when the dot turns blue.");
      return;
    }
    state("thinking");say("","Hearing you…",true);
    const lead=r.named?.length?r.named.length+4000:0,pcm=new Float32Array(lead+r.count); let offset=lead;
    if(lead)pcm.set(r.named,0);
    for(const chunk of r.chunks){pcm.set(chunk,offset);offset+=chunk.length;} r.chunks=[];
    const controller=new AbortController();turnAbort=controller;
    try {
      if(r.mode!=="hold"&&wake.enabled){S.retryTurn=r.turn;wake.resume(0);}
      const session=await voiceSession(controller.signal);
      if(r.turn!==S.turn)return;
      const transcript=await request(VOICE+"/sessions/"+encodeURIComponent(session)+"/transcribe",{method:"POST",headers:{"Content-Type":"audio/wav","X-Speech-Languages":"hi,en","X-Speech-Hint":"hi",...(lead?{"X-Desk-Wake":"name","X-Desk-Lead":String(lead)}:{})},body:toWav(pcm),signal:controller.signal},120000);
      if(r.turn!==S.turn)return; const text=(transcript.text||"").trim();
      if(!text){
        if(transcript.reason==="no_name"){await finishTurn(r.turn);return;}
        if(lead){await finishTurn(r.turn);say("","Didn’t catch that. Say “Momo” again.",true);return;}
        if(r.mode==="followup"||transcript.reason==="noise"){await listenOn(r);return;}
        const hints={too_quiet:"That was too quiet. Speak again when the dot turns blue.",
          uncertain_language:"I couldn’t identify the language. Try a full Hindi or English sentence.",
          unclear_words:"The words were unclear. Try again after the blue dot."};
        say("",hints[transcript.reason]||"Didn’t catch that. Try once more.",true);
        await retryWithVoice(r.turn,transcript.reason==="uncertain_language"?"language":transcript.reason==="too_quiet"?"quiet":"unclear",$("#her").textContent);return;
      }
      if(!acceptedSpeech(transcript)){if(r.mode==="followup"){await listenOn(r);return;}await retryWithVoice(r.turn,"language","Hindi or English, please. I didn’t catch that clearly.");return;}
      const closing=closer(text);
      if(closing){S.asked=false;drive(false);side.close();deck?.home();await retryWithVoice(r.turn,closing,(closing==="night"?"Good night. ":"Okay. ")+(wake?.enabled?"Say “Momo” when you need me.":"Tap the mic when you need me."),false);return;}
      const deckFirst=deck?.away?deck.ask(text):null;
      const view=deckFirst?null:window.MooDeskSide.ask(text,side.isOpen);
      if(view){
        if(view.close)side.close();else side.open(view.view,view.filter);
        if(view.only){S.asked=false;await retryWithVoice(r.turn,view.close?"hide":view.view==="todo"?"showtodo":"showlog","",false);return;}
      }
      const cmd=deckFirst||(view?null:deck?.ask(text));
      if(cmd){
        const done=deck.run(cmd);
        if(cmd.only){
          S.asked=false;await finishTurn(r.turn);if(cmd.hint)say("",cmd.hint,true);
          const line=await done;if(line&&r.turn===S.turn&&!S.busy)say("",line,true);return;
        }
      }
      if(!cmd?.nav)deck?.home();
      S.retryTurn=null;await wake.suspend();if(r.turn!==S.turn)return;
      S.turnCue=C.expression(text);settle();say("","Moo is thinking…",true);await ask(transcript.recognition,r.turn,true,text);
    } catch(e) {if(r.turn===S.turn){S.session=null;S.voiceReady=false;say("",e.deskUnavailable?"Desk voice isn’t connected yet. Try again after Moo is updated.":"Moo couldn’t finish hearing that. Check her connection and try again.",true);await retryWithVoice(r.turn,"connection",$("#her").textContent);}}
    finally {if(turnAbort===controller)turnAbort=null;}
  }
  async function listenOn(r){
    if(r.turn!==S.turn)return;
    const until=r.mode==="followup"&&r.until?r.until:Date.now()+FOLLOW_WINDOW;
    const more=Date.now()<until-1500&&!document.hidden&&!dialogsOpen();
    await finishTurn(r.turn,!more);
    if(more&&r.turn===S.turn)await startTalk("followup",until);
  }
  function toWav(pcm) {
    const buffer=new ArrayBuffer(44+pcm.length*2),view=new DataView(buffer);
    const word=(at,text)=>{for(let i=0;i<text.length;i++)view.setUint8(at+i,text.charCodeAt(i));};
    word(0,"RIFF");view.setUint32(4,36+pcm.length*2,true);word(8,"WAVE");word(12,"fmt ");view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);
    view.setUint32(24,16000,true);view.setUint32(28,32000,true);view.setUint16(32,2,true);view.setUint16(34,16,true);word(36,"data");view.setUint32(40,pcm.length*2,true);
    for(let i=0;i<pcm.length;i++){const n=Math.max(-1,Math.min(1,pcm[i]));view.setInt16(44+i*2,n<0?n*32768:n*32767,true);} return new Blob([buffer],{type:"audio/wav"});
  }

  function wakeState(name,detail) {
    document.body.dataset.wake=name;
    const labels={untrained:"Teach “Momo”",off:"Momo · muted",starting:"Momo · opening mic",armed:"Momo · ready",paused:"Momo · paused",woke:"Momo · heard you",error:"Momo · mic unavailable",teaching:"Teaching Momo",capturing:"Momo · learning",trained:"Momo · learned"};
    wakeIndicator();
    $("#wake-toggle").textContent=wake?.enabled?"Mute Momo":"Enable Momo";
    const count=wake?.samples.length||0; $("#takes").setAttribute("aria-label",`${count} of 3 voice examples`);
    $("#takes").querySelectorAll("i").forEach((el,i)=>el.classList.toggle("done",i<count || name==="trained"));
    $("#teach").dataset.recording=String(name==="capturing"); $("#take-button").disabled=["preparing","capturing"].includes(name);
    if(name==="teaching") {
      $("#teach-status").textContent=detail && !/^\d$/.test(detail)?detail:count?"Got it. Say it the same way once more.":"Find a quiet moment, then tap below.";
      $("#take-button").textContent=["Record first Momo","Record second Momo","Record last Momo"][count]||"Record first Momo";
    } else if(name==="preparing") {$("#teach-status").textContent="Opening the microphone. Wait for “Say Momo”…";$("#take-button").textContent="Getting ready…";}
    else if(name==="capturing") {$("#teach-status").textContent="Say Momo now, then pause…";$("#take-button").textContent="Listening on this device…";buzz(25);}
    else if(name==="trained") {$("#teach-status").textContent=detail||"All three learned. Enable Momo to begin.";$("#take-button").textContent="Enable Momo";}
    else if(name==="error" && detail) say("",detail,true);
  }
  wake=new window.MooWakeTracker({state:wakeState,wake:async clip=>{
    if(dialogsOpen()||document.hidden)return;
    if(S.busy&&S.retryTurn===S.turn)await cancelTurn();
    if(!S.busy){activity();rig.blink();startTalk("wake",0,clip);}
  }});
  async function teach() {activity();$("#preferences").close();await wake.enroll();$("#teach").showModal();}
  $("#wake-button").addEventListener("click",()=>{unlock();if(!wake.model)teach();else if(wake.enabled)wake.stop();else wake.start();});
  $("#settings-button").addEventListener("click",()=>{if(S.busy&&!(S.drive&&S.rec?.mode==="followup"))return;if(S.rec)stopTalk(false);activity();wake.suspend();$("#preferences").showModal();});
  $("#preferences").addEventListener("close",()=>driveOn());
  $("#preferences").addEventListener("close",()=>{if(!$("#teach").open)wake.resume();});
  $("#style-select").addEventListener("change",e=>{face.dataset.style=e.target.value;save("moo.face.style",e.target.value);});
  $("#motion-toggle").addEventListener("change",e=>{rig.reduced=e.target.checked;document.body.classList.toggle("quiet",rig.reduced);save("moo.face.quiet",String(rig.reduced));});
  $("#presence-toggle").addEventListener("change",e=>{activity();window.MooDesk?.setPresenceEnabled?.(e.target.checked);setTimeout(checkPresence,500);});
  $("#wake-toggle").addEventListener("click",async()=>{if(!wake.model){await teach();return;}if(wake.enabled)await wake.stop();else{$("#preferences").close();await wake.start();}});
  $("#retrain").addEventListener("click",teach); $("#forget-voice").addEventListener("click",()=>wake.forget());
  $("#take-button").addEventListener("click",async()=>{if(wake.state==="trained"){$("#teach").close();await wake.start();}else await wake.take();});
  $("#teach-close").addEventListener("click",()=>$("#teach").close());
  $("#teach").addEventListener("close",()=>{if(["teaching","preparing","capturing"].includes(wake.state))wake.cancelEnrollment();});

  let taps=[];
  function localPoint(e) {
    const photo=rig.photoPoint?.(e.clientX,e.clientY);if(photo)return photo;
    const point=$("#art").createSVGPoint();point.x=e.clientX;point.y=e.clientY;
    return point.matrixTransform((face.dataset.style==="frieren"?$("#reference-stage"):$("#look")).getScreenCTM().inverse());
  }
  function pet(side="left") {
    rig.gazeTo(side==="left"?-3:3,1);story(face.dataset.style==="frieren"?[[0,"surprised",300],[320,"pouty",500],[880,"shy",1100]]:[[0,"curious",300],[320,"relieved",700],[1060,"shy",1000]]);buzz(18);
    setTimeout(()=>heart(side==="left"?.28:.72,.63),900);
  }
  function tap(area) {
    if(S.busy){cancelTurn();return;}
    const now=Date.now();taps=taps.filter(t=>now-t<1700);taps.push(now);
    if(taps.length>=4){taps=[];story([[0,"angry",540],[560,"eyeRoll",1200],[1800,"smug",700]]);buzz(35);return;}
    if(area.startsWith("cheek")){pet(area.endsWith("left")?"left":"right");return;}
    if(area.startsWith("eye")){story([[0,area.endsWith("left")?"wink":"winkRight",650],[710,"cheeky",700]]);buzz(10);return;}
    story([[0,"surprised",280],[320,"happy",700],[1060,"shy",650]]);buzz(14);
  }
  const gestures=window.MooFaceTouch.bind({face,rig,point:localPoint,canInteract:()=>!S.auditing&&!dialogsOpen()&&S.state!=="listening"&&!deck?.zoomed,canTalk:()=>!S.busy&&!S.auditing,
    onTalkStart:()=>startTalk("hold"),onTalkEnd:keep=>stopTalk(keep),
    onTouchStart:()=>{touchSounds.stop();unlock();activity();if(!S.busy)cancelStory();},
    onTouchMove:()=>{S.following=true;},onTouchEnd:()=>{S.following=false;},
    onGesture:detail=>{if(!S.busy&&!dialogsOpen())touchSounds.play(detail.type,detail.gesture);buzz(detail.type==="cheekpull"?18:10);if(detail.type==="praise"){sourceHeart(340,285);setTimeout(()=>sourceHeart(370,270),230);}if(detail.type==="tease")story([[0,"annoyed",350],[380,"eyeRoll",1250],[1680,"cheeky",700]]);if(detail.type==="tap"&&!S.busy)tap("background");}
  });
  const talkButton=$("#talk-button");let talkPointer=null;
  talkButton.addEventListener("pointerdown",async e=>{if(e.button!==0||e.isPrimary===false||talkPointer!==null||dialogsOpen()||S.auditing)return;e.preventDefault();talkPointer=e.pointerId;talkButton.setPointerCapture(e.pointerId);if(S.busy)await cancelTurn();if(talkPointer===e.pointerId)startTalk("hold");});
  const endButton=e=>{if(talkPointer!==e.pointerId)return;talkPointer=null;if(talkButton.hasPointerCapture(e.pointerId))talkButton.releasePointerCapture(e.pointerId);stopTalk(e.type==="pointerup");};
  for(const event of ["pointerup","pointercancel","lostpointercapture"])talkButton.addEventListener(event,endButton);
  talkButton.addEventListener("contextmenu",e=>e.preventDefault());
  talkButton.addEventListener("keydown",e=>{if(["Space","Enter"].includes(e.code)&&!e.repeat){e.preventDefault();startTalk("hold");}});
  talkButton.addEventListener("keyup",e=>{if(["Space","Enter"].includes(e.code)){e.preventDefault();stopTalk(true);}});
  function freezeForAudit(enabled){
    S.auditing=!!enabled;cancelStory();gestures.cancel();rig.releaseTouch?.();rig.tactile=null;rig.touchStrength=0;
    if(rig.pull){rig.pull.x=0;rig.pull.y=0;}rig.blinkAt=0;rig.nextBlink=enabled?Infinity:performance.now()+2300;
    clearCaption();if(!enabled)settle();return S.auditing;
  }
  face.addEventListener("keydown",e=>{if(e.code==="Space"&&!e.repeat){e.preventDefault();startTalk("hold");}if(e.key==="Escape")cancelTurn();});
  face.addEventListener("keyup",e=>{if(e.code==="Space"){e.preventDefault();stopTalk(true);}});
  window.addEventListener("blur",()=>{gestures.cancel();talkPointer=null;rig.releaseTouch?.();if(S.rec)cancelTurn();});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){
      touchSounds.stop();
      wake.suspend();gestures.cancel();talkPointer=null;rig.releaseTouch?.();
      if(S.rec||S.holding)cancelTurn();
      else if(P.playing){P.audio.pause();P.suspended=true;clearTimeout(P.watchdog);}
    }else{poll();if(P.playing&&P.suspended)playCurrent();else if(P.q.length)nextAudio();if(!S.busy)wake.resume();driveOn();}
  });
  function idle() {
    if(!S.auditing&&!PIN&&!S.busy&&!S.reaction&&!S.following&&!dialogsOpen()&&!document.hidden&&S.online&&!face.classList.contains("dim")) {
      const name=S.mood.name;
      if(name==="love")story([[0,"shy",1100],[1160,"wink",600]]);
      else if(name==="happy"||name==="excited")story([[0,"cheeky",750],[800,"happy",650]]);
      else if(name==="pouty")story([[0,"curious",900],[960,"relieved",650]]);
      else if(name==="sad")story([[0,"relieved",1100]]);
      else if(Math.random()<.4)story([[0,"curious",950],[1000,"wink",550]]);
      else{rig.gazeTo(Math.random()<.5?-4:4,-1);setTimeout(()=>rig.gazeTo(0,0),1300);}
    }
    setTimeout(idle,18000+Math.random()*22000);
  }
  function avatarEvent(detail={}) {
    if(detail.type==="praise"){gestures.praise();return;}
    if(!["activity","task-complete","reconnecting","reconnected"].includes(detail.type))return;
    if(S.busy){S.pendingEvent=detail;return;}
    S.lastTouch=Date.now();
    if(detail.type==="task-complete")story([[0,"surprised",300],[350,"celebrate",1100],[1510,"relieved",800]]);
    else if(detail.type==="reconnected")story([[0,"surprised",350],[400,"happy",800],[1260,"shy",750]]);
    else if(detail.type==="reconnecting")story([[0,"reconnecting",1600]]);
    else story([[0,"acknowledged",650],[710,"happy",700]]);
  }
  window.addEventListener("moo:avatar",e=>avatarEvent(e.detail));
  window.addEventListener("message",e=>{
    if(!S.preview||e.origin!==location.origin||e.source!==parent||e.data?.channel!=="moo-studio")return;
    const data=e.data;
    if(data.action==="ready")parent.postMessage({channel:"moo-avatar-ready"},location.origin);
    if(data.action==="expression"&&C.EX[data.name]){cancelStory();S.reaction=data.name;S.reactionUntil=Date.now()+600000;rig.set(data.name);}
    if(data.action==="mood"){S.mood=C.mood(data.mood||{});S.reaction=null;S.online=true;S.connected=true;rig.set(S.mood.name,S.mood.pose);}
    if(data.action==="pet")pet("left");
    if(data.action==="eye")tap("eye-left");
    if(data.action==="praise")gestures.praise();
    if(["headpat","headstroke","chinrub","noseboop"].includes(data.action)){rig.touch?.(data.action);rig.releaseTouch?.(1100);}
    if(data.action==="cheekpull"){rig.touch?.("cheekpull","left",-14,3);setTimeout(()=>rig.releaseTouch?.(500),700);}
    if(data.action==="celebrate")avatarEvent({type:"task-complete"});
    if(data.action==="reconnect")avatarEvent({type:"reconnected"});
    if(data.action==="style"&&["signature","frieren","photo"].includes(data.style)){face.dataset.style=data.style;$("#style-select").value=data.style;}
    if(data.action==="speech"&&!S.busy){unlock();cancelStory();S.busy=true;const turn=++S.turn;wake.suspend();state("thinking");voiceSession().then(()=>ask("preview",turn)).catch(()=>finishTurn(turn));}
    if(data.action==="hush")cancelTurn();
    if(data.action==="listen"&&!S.busy){cancelStory();state("listening");setTimeout(()=>{if(!S.busy)state("idle");},4000);}
  });
  S.connected=false;rig.set(PIN||"soft");
  if(!TILE)say("",wake.enabled&&wake.model?"Say Momo · wait for blue · then speak":"Teach Momo for hands-free talk · or hold the mic",true);
  if(PIN&&TILE){S.connected=true;S.online=true;settle();}
  else{findDesk();poll();setInterval(poll,30000);setInterval(()=>{if(!S.busy&&!S.auditing)settle();},30000);setTimeout(idle,16000);}
  if(!TILE&&!PIN&&wake.enabled&&wake.model)wake.resume(800);
  if(!TILE&&!PIN&&query.get("call")==="1")pickUp();
  if(!TILE){checkPresence();setInterval(checkPresence,2000);setInterval(()=>{if(!document.hidden)side.refresh();},30000);}
  if(!TILE&&["log","todo"].includes(query.get("side"))){rig.sideView?.(true,false);side.open(query.get("side"),query.get("filter")||"all");}
})();
