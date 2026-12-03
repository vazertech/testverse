(function(){
  "use strict";
  const C=window.MooFaceCore,$=id=>document.getElementById?document.getElementById(id):document.querySelector("#"+id);
  class ReferenceRig {
    constructor(face){
      this.face=face;this.current=this.from=this.target=C.EX.soft;this.started=0;this.duration=400;
      this.gaze={x:0,y:0};this.look={x:0,y:0};this.voice=0;this.round=0;this.reduced=false;
      this.blinkAt=0;this.nextBlink=performance.now()+2400;this.last=0;this.cache=new Map();this.times=[];this.gaps=[];
      this.tactile=null;this.touchStrength=0;this.touchEnd=0;this.touchActive=false;this.pull={x:0,y:0};this.flush={left:0,right:0};
      this.frame=this.frame.bind(this);this.raf=requestAnimationFrame(this.frame);
      let framing="closeup";try{framing=localStorage.getItem("moo.face.framing")||framing;}catch(_){}
      this.frameView(framing);const select=$("framing-select");if(select)select.addEventListener("change",()=>{this.frameView(select.value);try{localStorage.setItem("moo.face.framing",this.framing);}catch(_){}});
      this.onVisibility=()=>{cancelAnimationFrame(this.raf);if(!document.hidden&&!this.resting){this.last=0;this.raf=requestAnimationFrame(this.frame);}};
      document.addEventListener("visibilitychange",this.onVisibility);
    }
    attr(id,key,value){const node=$(id),cache=id+key;if(node&&this.cache.get(cache)!==String(value)){node.setAttribute(key,String(value));this.cache.set(cache,String(value));}}
    frameView(mode){this.framing=mode==="full"?"full":"closeup";this.reframe(false);const select=$("framing-select");if(select)select.value=this.framing;this.photo?.frameView(this.framing);}
    sideView(on,glide=true){this.side=!!on;this.reframe(glide);this.photo?.sideView(this.side);}
    photoPoint(x,y){return this.face.dataset.style==="photo"&&this.photo?this.photo.point(x,y):null;}
    reframe(glide){
      const to=this.side?[78.7,-17.6,.118]:this.framing==="full"?[72.896,-20.25,.128]:[35.36,-35,.23];
      if(glide&&!this.reduced&&this.stage&&this.stage.some((v,i)=>v!==to[i]))this.stageTween={from:this.stage,to,started:performance.now()};
      else{this.stageTween=null;this.placeStage(to);}
    }
    placeStage(at){this.stage=at;const n=v=>String(+v.toFixed(4)).replace(/^(-?)0\./,"$1.");this.attr("reference-stage","transform",`translate(${n(at[0])} ${n(at[1])}) scale(${n(at[2])})`);}
    set(name,pose,duration=420){this.face.dataset.x=name;this.from=this.current;this.target=pose||C.EX[name]||C.EX.soft;this.started=performance.now();this.duration=this.reduced?80:duration;this.legacy?.set(name,pose,duration);this.photo?.set(name);}
    gazeTo(x,y){this.gaze={x:C.clamp(x,-7,7),y:C.clamp(y,-3.5,3.5)};this.legacy?.gazeTo(x,y);this.photo?.gazeTo(x,y);}
    blink(){this.blinkAt=performance.now();this.legacy?.blink();this.photo?.blink();}
    setResting(value){
      this.resting=value;this.onVisibility();this.photo?.setResting(value);
      if(value&&this.legacy){this.legacy.destroy();this.legacy=null;}
    }
    speak(v,round=0,hum=false){this.voice=C.clamp(v,0,1);this.round=C.clamp(round,0,1);this.legacy?.speak(v,round);this.photo?.speak(this.voice,this.round,hum);}
    touch(kind,side="left",x=0,y=0){this.tactile={kind,side,x,y,started:performance.now()};this.touchActive=true;this.touchEnd=Infinity;this.face.dataset.touch=kind;this.photo?.touch(kind,side);}
    releaseTouch(hold=0){this.touchActive=false;this.touchEnd=performance.now()+Math.max(0,hold);if(this.tactile){this.tactile.x=0;this.tactile.y=0;}this.photo?.releaseTouch(hold);}
    spin(dx,dy,phase){return this.face.dataset.style==="photo"&&this.photo?this.photo.spin(dx,dy,phase):false;}
    frame(now){
      this.raf=requestAnimationFrame(this.frame);if(document.hidden||now-this.last<32)return;
      const start=performance.now(),dt=this.last?now-this.last:33;this.last=now;
      if(this.stageTween){
        const g=this.stageTween,u=C.clamp((now-g.started)/520,0,1),k=1-(1-u)**3;
        if(u>=1){this.stageTween=null;this.placeStage(g.to);}else this.placeStage(g.from.map((v,i)=>v+(g.to[i]-v)*k));
      }
      if(this.face.dataset.style==="signature"){
        if(!this.legacy){this.legacy=new window.MooLegacyAvatarRig(this.face);this.legacy.set(this.face.dataset.x,this.target);}
        this.legacy.reduced=this.reduced;return;
      }
      if(this.legacy){this.legacy.destroy();this.legacy=null;}
      if(this.face.dataset.style==="photo"){
        if(!this.photo&&window.MooPhotoRig){this.photo=new window.MooPhotoRig(this.face);this.photo.frameView(this.framing);this.photo.sideView(this.side);this.photo.set(this.face.dataset.x);}
        if(this.photo){
          this.photo.reduced=this.reduced;this.photo.p.still=this.reduced;
          const line=this.reactionAudio;
          if(line){const tick=Math.max(0,(line.player.currentTime||0)*25),i=Math.floor(tick),at=n=>parseInt(line.levels[n]||"0",16)/15;this.photo.line(at(i)+(at(i+1)-at(i))*(tick-i),line.mood,line.player);}
          else this.photo.line(null);
        }
        return;
      }
      if(this.photo){this.photo.destroy();this.photo=null;}
      this.attr("look","transform","translate(0 0)");this.attr("body-motion","transform","translate(0 0)");
      const t=C.clamp((now-this.started)/this.duration,0,1),e=1-(1-t)**3;
      let p=t<1?C.mix([this.from,this.target],[1-e,e]):this.target;this.current=p;
      const active=this.touchActive||now<this.touchEnd,targetStrength=active?1:0;
      this.touchStrength+=(targetStrength-this.touchStrength)*Math.min(1,dt/(active?90:220));
      const tactile=this.tactile;
      if(tactile&&this.touchStrength>.005){
        const names={headpat:"relieved",headstroke:"relieved",praise:now-tactile.started<650?"flustered":"smug",cheekpull:"pouty",cheekpoke:"shy",cheekstroke:"shy",chinrub:"relieved",noseboop:"surprised",earpoke:"curious",tease:"annoyed",eyepoke:tactile.side==="left"?"wink":"winkRight"};
        const weight=this.touchStrength*({eyepoke:1,headpat:.92,headstroke:.92,chinrub:.9,cheekpull:.8,praise:.8}[tactile.kind]||.7);
        p=C.mix([p,C.EX[names[tactile.kind]]||C.EX.soft],[1-weight,weight]);
      }else if(!active){this.tactile=null;this.face.dataset.touch="";}
      const reaction=this.reactionAudio;
      if(reaction)p=C.EX[reaction.mood];
      const pullTarget=this.touchActive&&tactile?.kind==="cheekpull"?window.MooFaceTouch.cheek(tactile.side,tactile.x,tactile.y):{x:0,y:0};
      this.pull.x+=(pullTarget.x-this.pull.x)*Math.min(1,dt/(this.touchActive?75:180));this.pull.y+=(pullTarget.y-this.pull.y)*Math.min(1,dt/(this.touchActive?75:180));
      if(now>this.nextBlink){if(!["sleepy","giggle","happy","wink","winkRight","relieved","acknowledged"].includes(this.face.dataset.x))this.blink();this.nextBlink=now+2800+Math.random()*4200;}
      const b=this.blinkAt?(now-this.blinkAt)/185:2,closing=b>=0&&b<1?Math.sin(Math.PI*b)**.7:0;
      const direct=this.face.classList.contains("talk");
      const roll=this.face.dataset.x==="eyeRoll"&&!this.reduced&&!direct ? C.clamp((now-this.started)/1150,0,1) : 0;
      const arc=Math.PI*roll,rollX=12*Math.sin(2*arc),rollY=-12*Math.sin(arc)**2;
      if(direct)p={...p,left:C.EX.listening.left,right:C.EX.listening.right,icon:0,daze:0};
      this.look.x+=((direct?0:this.gaze.x+p.gx+(this.side?3.5:0))-this.look.x)*Math.min(1,dt/140);this.look.y+=((direct?0:this.gaze.y+p.gy)-this.look.y)*Math.min(1,dt/160);
      for(const [side,points,cx] of [["left",p.left,281],["right",p.right,419]]){
        const height=Math.max(...points.map(a=>a[1]))-Math.min(...points.map(a=>a[1]));
        const area=Math.abs(points.reduce((sum,a,i)=>{const b=points[(i+1)%points.length];return sum+a[0]*b[1]-a[1]*b[0];},0)/2);
        const naturallyClosed=height<13||area<130,openness=C.clamp((height-6)/26,0,1)*(1-closing),icon=C.clamp(p.icon||0,0,1);
        const eyeOpacity=(naturallyClosed||closing>.9?0:1)*(1-icon)*(1-(p.daze||0)),q=openness;
        const width=Math.max(...points.map(a=>a[0]))-Math.min(...points.map(a=>a[0])),half=39*C.clamp(width/28,.82,1.1),l=cx-half,r=cx+half;
        const top=points.filter(a=>a[1]<0),left=top.filter(a=>a[0]< -5),right=top.filter(a=>a[0]>5),mean=a=>a.reduce((n,p)=>n+p[1],0)/(a.length||1);
        const tilt=C.clamp((mean(right)-mean(left))/20*.65,-.24,.24)*q;
        const y0=420-8*q-half*tilt,y1=420-42*q-25*tilt,y2=420-45*q+17*tilt,y3=420-9*q+half*tilt;
        const upper=`M${l} ${y0}C${cx-25} ${y1} ${cx+17} ${y2} ${r} ${y3}`;
        const white=upper+`C${cx+half*.87} ${420+23*q} ${cx-half*.59} ${420+29*q} ${l} ${y0}Z`;
        this.attr("ref-eye-white-"+side,"d",white);this.attr("ref-upper-lash-"+side,"d",upper);
        this.attr("ref-eye-moving-"+side,"opacity",eyeOpacity);
        const at=t=>{const u=1-t;return [u*u*u*l+3*u*u*t*(cx-25)+3*u*t*t*(cx+17)+t*t*t*r,u*u*u*y0+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3];};
        const sign=side==="left"?-1:1;
        this.attr("ref-lash-"+side,"d",[0,.13,.27].map((t,i)=>{const [x,y]=at(side==="left"?t:1-t);return `M${x} ${y}l${sign*[9,5,3][i]} ${[-8,-8,-6][i]}`;}).join(""));
        this.attr("ref-iris-"+side,"transform",`translate(${(C.clamp(this.look.x*.85,-7,7)+rollX).toFixed(2)} ${(C.clamp(this.look.y*.85,-4,4)+rollY).toFixed(2)})`);
        const pupil=1 + .16*p.mist - .22*p.heat + .10*p.blush;
        this.attr("ref-pupil-"+side,"transform",`translate(${cx} 418) scale(${pupil.toFixed(3)}) translate(${-cx} -418)`);
        const cheekTouch=tactile?.side===side&&["cheekpull","cheekpoke","cheekstroke"].includes(tactile.kind);
        const warmth=C.clamp(p.blush+(cheekTouch ? .42*this.touchStrength : 0),0,1);
        this.flush[side]+=(warmth-this.flush[side])*Math.min(1,dt/(this.reduced?55:warmth>this.flush[side]?210:620));
        this.attr("ref-cheek-"+side,"opacity",Math.sqrt(this.flush[side]).toFixed(3));
        const gleam=C.clamp(p.glint+(tactile?.kind==="praise" ? .8*this.touchStrength : 0),0,1);
        this.attr("ref-gleam-"+side,"opacity",(gleam*eyeOpacity).toFixed(2));
        const closedPoints=closing>.75?C.EX.sleepy[side]:points;
        this.attr("ref-eye-closed-"+side,"d",C.path(closedPoints));this.attr("ref-eye-closed-"+side,"transform",`translate(${cx} 420) scale(2.6 1.1)`);
        this.attr("ref-eye-closed-"+side,"opacity",icon>.5||(p.daze||0)>.5?0:1-C.clamp(eyeOpacity*1.8,0,1));
        this.attr("ref-eye-icon-"+side,"d",C.path(points));this.attr("ref-eye-icon-"+side,"transform",`translate(${cx} 420) scale(2.5 1.6)`);this.attr("ref-eye-icon-"+side,"opacity",icon);
        this.attr("ref-eye-icon-"+side,"fill",["excited","celebrate"].includes(this.face.dataset.x)?"#d4ad56":"#c66d8b");
        const brow=side==="left"?p.browL:p.browR,bx=side==="left"?297:403;
        this.attr("ref-brow-"+side,"transform",`translate(0 ${(p.heat*4-p.mist*4-p.browShow*2).toFixed(2)}) rotate(${C.clamp(brow,-11,11).toFixed(2)} ${bx} 362)`);
      }
      const tick=Math.max(0,(reaction?.player.currentTime||0)*25),index=Math.floor(tick);
      const sample=i=>parseInt(reaction?.levels[i]||"0",16)/15;
      const v=reaction?sample(index)+(sample(index+1)-sample(index))*(tick-index):this.voice;
      const speaking=!!reaction||direct,open=speaking?Math.max(0,(v-.045)*8):p.mh;
      const w=speaking?5.8-this.round*2.7+v*1.4:p.mw,curve=direct?1.3:p.curve;
      let d;if(open>.3)d=`M${-w} 0Q${-w} ${-open*.7} 0 ${-open*.55}Q${w} ${-open*.7} ${w} 0Q${w} ${open*1.3} 0 ${open*1.3}Q${-w} ${open*1.3} ${-w} 0Z`;
      else if(curve>0)d=`M${-w} 0Q${-w} ${curve*1.8} 0 ${curve*.6}Q${w} ${curve*1.8} ${w} 0`;
      else d=`M${-w} 0Q0 ${curve*2} ${w} 0`;
      this.attr("ref-mouth-position","opacity",1);this.attr("ref-mouth-path","d",d);this.attr("ref-mouth-path","fill",open>.3?"#382932":"none");this.attr("ref-mouth-details","opacity",open>.3?1:0);
      const flush=C.clamp(p.blush,0,1);
      this.attr("ref-blush","opacity",.93);
      this.attr("ref-blush-lines","opacity",C.clamp(.36+flush*1.1,0,.92));
      this.attr("ref-nose-flush","opacity",flush*flush*.72);
      this.attr("ref-temper","opacity",p.heat*.87);
      this.attr("ref-wet-lashes","opacity",p.mist*(1-closing));
      this.attr("ref-grumpy","opacity",C.clamp(-p.curve/5,0,.52));
      this.attr("ref-dizzy","opacity",p.daze||0);
      const puff=C.clamp(-p.curve/4,0,1)*3,chin=535+v*1.2+(tactile?.kind==="chinrub"?this.touchStrength:0),left=Math.min(0,this.pull.x),right=Math.max(0,this.pull.x),py=this.pull.y;
      this.attr("ref-jaw","d",`M233 369Q265 345 338 278Q397 345 473 375L471 435Q${469+puff+right} ${493+py*.4} ${424+right*.25} ${516+py*.15}Q391 ${chin} 350 ${chin}Q303 ${chin} ${271+left*.25} ${516+py*.15}Q${231-puff+left} ${491+py*.4} 230 438Z`);
      this.attr("ref-mouth-position","transform",`translate(${350+this.pull.x*.16} ${485+py*.1}) scale(${2.4+Math.abs(this.pull.x)*.018} 2.2)`);
      const nose=tactile?.kind==="noseboop"?1-this.touchStrength*.12:1;
      this.attr("ref-nose","transform",`translate(345 449) scale(${nose}) translate(-345 -449)`);
      this.times.push(performance.now()-start);this.gaps.push(dt);if(this.times.length>240){this.times.shift();this.gaps.shift();}
    }
    audit(){const pct=(a,p)=>[...a].sort((x,y)=>x-y)[Math.floor((a.length-1)*p)]||0;return {framing:this.framing,sideView:!!this.side,frames:this.times.length,renderP95:pct(this.times,.95),gapP95:pct(this.gaps,.95),fixedTransform:$("reference-stage").getAttribute("transform"),pose:this.face.dataset.x,touch:this.tactile?.kind||"",side:this.tactile?.side||"",pull:{...this.pull}};}
    destroy(){cancelAnimationFrame(this.raf);document.removeEventListener?.("visibilitychange",this.onVisibility);this.legacy?.destroy();this.photo?.destroy();}
  }
  window.MooReferenceRig=ReferenceRig;
})();
