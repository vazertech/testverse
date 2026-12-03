(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.MooFaceTouch=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,Number.isFinite(n)?n:0));
  function region(p,style="frieren"){
    if(style==="photo")return p.zone||"background";
    if(style!=="frieren"){
      if(p.y>84&&p.y<110&&(p.x<62||p.x>178))return p.x<120?"cheek-left":"cheek-right";
      if(p.y>23&&p.y<89&&p.x>35&&p.x<100)return "eye-left";
      if(p.y>23&&p.y<89&&p.x>140&&p.x<205)return "eye-right";
      return "background";
    }
    if(Math.hypot(p.x-345,p.y-448)<15)return "nose";
    if(p.y>505&&p.y<540&&p.x>285&&p.x<415)return "chin";
    if(p.y>450&&p.y<510&&p.x>230&&p.x<475&&(p.x<315||p.x>390))return p.x<350?"cheek-left":"cheek-right";
    if(p.y>370&&p.y<455&&p.x>225&&p.x<325)return "eye-left";
    if(p.y>370&&p.y<455&&p.x>370&&p.x<475)return "eye-right";
    if(p.y>365&&p.y<447&&p.x>105&&p.x<205)return "ear-left";
    if(p.y>365&&p.y<447&&p.x>515&&p.x<635)return "ear-right";
    if(p.x>185&&p.x<525&&p.y>180&&p.y<370)return "head";
    if(p.x>245&&p.x<490&&p.y>=540&&p.y<820)return "body";
    return "background";
  }
  function release(d){
    if(d.area.startsWith("cheek"))return d.moved?(d.turns>=2?"cheekstroke":"cheekpull"):"cheekpoke";
    if(d.area==="head")return d.moved?(d.turns>=2?"praise":"headstroke"):"headpat";
    if(d.area==="chin")return "chinrub";
    if(d.area==="nose")return "noseboop";
    if(d.area.startsWith("eye"))return "eyepoke";
    if(d.area.startsWith("ear"))return "earpoke";
    return "tap";
  }
  function cheek(side,x,y){return {x:side==="left"?-clamp(-x,-4,14):clamp(x,-4,14),y:clamp(y,-9,9)};}
  function bind(options){
    const {face,rig}=options;let down=null,headTaps=[],pokes=[];
    const point=options.point||function(e){const svg=document.querySelector("#art"),stage=document.querySelector(face.dataset.style==="frieren"?"#reference-stage":"#look"),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(stage.getScreenCTM().inverse());};
    const finishGesture=(kind,side,d)=>{
      const now=Date.now(),gesture=kind;
      if(kind==="headpat"){headTaps=headTaps.filter(t=>now-t<1900);headTaps.push(now);if(headTaps.length>=3){kind="praise";headTaps=[];}}
      if(["cheekpoke","eyepoke","noseboop"].includes(kind)){pokes=pokes.filter(t=>now-t<1700);pokes.push(now);if(pokes.length>=4){kind="tease";pokes=[];}}
      if(kind!=="tap"){
        rig.touch?.(kind,side);rig.releaseTouch?.(kind==="praise"?1700:kind==="headpat"?500:kind==="cheekpull"?350:950);
        if(["headpat","headstroke","chinrub"].includes(kind))rig.blink();
      }
      face.dataset.lastGesture=kind;options.onGesture?.({type:kind,gesture,side,area:d.area});
    };
    const end=e=>{
      if(!down||(e&&e.pointerId!==down.id))return;
      const d=down;down=null;clearTimeout(d.timer);
      if(face.hasPointerCapture?.(d.id))face.releasePointerCapture(d.id);
      options.onTouchEnd?.();
      if(d.spun){rig.spin?.(0,0,"end");return;}
      if(!e||e.type!=="pointerup"){if(d.held)options.onTalkEnd?.(false);rig.releaseTouch?.();rig.gazeTo(0,0);return;}
      if(d.held){options.onTalkEnd?.(true);return;}
      let kind=release(d);if(d.area==="head"&&!d.moved&&Date.now()-d.started>1100)kind="praise";
      finishGesture(kind,d.area.endsWith("right")?"right":"left",d);rig.gazeTo(0,0);
    };
    face.addEventListener("pointerdown",e=>{
      if((e.button!==undefined&&e.button!==0)||e.isPrimary===false||down||options.canInteract?.()===false)return;
      e.preventDefault();const p=point(e),area=region(p,face.dataset.style);face.setPointerCapture?.(e.pointerId);options.onTouchStart?.();
      down={id:e.pointerId,x:e.clientX,y:e.clientY,lx:e.clientX,path:0,turns:0,dir:0,moved:false,held:false,area,p,started:Date.now()};
      const current=down;
      if(["background","body"].includes(area)&&options.onTalkStart)down.timer=setTimeout(()=>{if(down===current&&!down.moved&&options.canTalk?.()!==false){down.held=true;options.onTalkStart();}},450);
      else if(area==="head")down.timer=setTimeout(()=>{if(down===current&&!down.moved)rig.touch?.("headpat");},420);
    });
    face.addEventListener("pointermove",e=>{
      if(!down||e.pointerId!==down.id||down.held)return;
      if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>10){down.moved=true;clearTimeout(down.timer);}
      if(!down.moved)return;
      if((down.area==="body"||down.area==="background")&&rig.spin?.(e.clientX-down.x,e.clientY-down.y,"move")){down.spun=true;options.onTouchMove?.();return;}
      const dx=e.clientX-down.lx,dir=Math.sign(dx);if(Math.abs(dx)>3){if(dir&&down.dir&&dir!==down.dir)down.turns++;down.dir=dir;}
      down.path+=Math.abs(dx);down.lx=e.clientX;const p=point(e),side=down.area.endsWith("right")?"right":"left";
      if(down.area.startsWith("cheek"))rig.touch?.("cheekpull",side,p.x-down.p.x,p.y-down.p.y);
      else if(down.area==="head")rig.touch?.("headstroke",side);
      else if(down.area==="chin")rig.touch?.("chinrub",side);
      options.onTouchMove?.();rig.gazeTo((p.x-(face.dataset.style==="signature"?120:350))/18,(p.y-(face.dataset.style==="signature"?60:420))/25);
    });
    for(const event of ["pointerup","pointercancel","lostpointercapture"])face.addEventListener(event,end);
    face.addEventListener("contextmenu",e=>e.preventDefault());
    if(typeof window!=="undefined")window.addEventListener("blur",()=>end(null));
    if(typeof document!=="undefined")document.addEventListener("visibilitychange",()=>{if(document.hidden)end(null);});
    return {cancel:()=>end(null),praise:()=>finishGesture("praise","left",{area:"head"})};
  }
  class GestureSounds {
    constructor(folder,rig){
      this.folder=folder;this.rig=rig;this.last=new Map();this.previous=null;this.player=null;
    }
    stop(){
      if(this.player){this.player.onplaying=this.player.onended=this.player.onerror=null;this.player.pause();}
      this.player=null;this.rig.reactionAudio=null;
    }
    play(kind,gesture=kind){
      if(document.hidden)return;
      const now=Date.now();
      const repeat=this.previous?.gesture===gesture && now-this.previous.at<=5000;
      this.previous=repeat?null:{gesture,at:now};
      if(!repeat)return;
      const moods={
        cheekpull:["angry","angry","annoyed"],tease:["angry","annoyed","angry"],
        eyepoke:["surprised","annoyed","angry"],noseboop:["surprised","giggle","surprised"],
        headpat:["relieved","happy","curious"],headstroke:["relieved","relieved","happy"],
        praise:["giggle","flustered","proud"],cheekpoke:["surprised","giggle","cheeky"],
        cheekstroke:["relieved","shy","happy"],chinrub:["relieved","giggle","relieved"],
        earpoke:["surprised","giggle","cheeky"],tap:["curious","thinking","soft"]
      };
      if(!moods[kind])return;
      const prev=this.last.get(kind),choice=prev===undefined?1:(prev+1)%3;
      this.last.set(kind,choice);
      this.line(kind+"-"+choice,moods[kind][choice]);
    }
    line(clip,mood){
      this.stop();
      const player=new Audio();this.player=player;player.volume=.55;
      player.onplaying=()=>{
        if(this.player===player)this.rig.reactionAudio={player,mood,levels:window.MooGestureEnvelopes?.[clip]||""};
      };
      const finish=()=>{if(this.player===player)this.stop();};
      player.onended=player.onerror=finish;
      player.src=this.folder+clip+".mp3";player.play().catch(finish);
    }
  }
  return {region,release,cheek,bind,GestureSounds};
});
