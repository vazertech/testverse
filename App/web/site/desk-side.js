"use strict";
(function(){
  const $=s=>document.querySelector(s);
  const WORDS={
    show:["show me","show","open up","open","display","pull up","bring up","let me see","dikhao","dikha do","dikhado","dikhana",
      "dikhaiye","dikhaye","dikha","kholo","khol do","dekhna hai","dekhni hai","dekhna","dekhni",
      "दिखाओ","दिखा दो","दिखादो","दिखाना","दिखाइए","दिखाइये","दिखा","खोलो","खोल दो","देखना है","देखनी है","देखना","देखनी",
      "शो मी","शो","ओपन"],
    log:["health log","food log","sleep log","daily log","log book","logbook","logs","log","diary","journal","tracker",
      "हेल्थ लॉग","फूड लॉग","स्लीप लॉग","लॉग बुक","लॉगबुक","लॉग्स","लॉग","लोग","डायरी","जर्नल","ट्रैकर"],
    todo:["to do list","to do's","to dos","to do","todo list","todos","todo","2 do list","2 do","task list","tasks list","tasks",
      "task","checklist","check list","kaam ki list","kaamon ki list",
      "टू डू लिस्ट","टू डू","टूडू लिस्ट","टूडू","टु डू लिस्ट","टु डू","टास्क लिस्ट","टास्क्स","टास्क","चेकलिस्ट","चेक लिस्ट",
      "काम की लिस्ट","कामों की लिस्ट"],
    weak:["list","kaam","लिस्ट","काम"],
    pulse:["pulse","पल्स"],
    open:["pending","remaining","left","baaki","baki","bache hue","bache","bachi","not done","undone","incomplete","adhure",
      "बाकी","बचे हुए","बचे","बची","पेंडिंग","अधूरे"],
    done:["done","completed","complete","finished","ho gaye","ho chuke","पूरे","हो गए","हो चुके","कंप्लीट","डन"],
    today:["today's","todays","today","aaj ke","aaj ki","aaj ka","aaj","आज के","आज की","आज का","आज","टुडे"],
    close:["close it","close this","close that","close","hide it","hide this","hide that","hide","go back","back","wapas aao",
      "wapas aa jao","wapas jao","wapas","band karo","band kar do","band","बंद करो","बंद कर दो","बंद","वापस आओ","वापस आ जाओ",
      "वापस जाओ","वापस","क्लोज़ इट","क्लोज इट","क्लोज़","क्लोज","हाइड","गो बैक","बैक"],
    fill:["please","pls","me","my","mine","the","a","an","of","for","to","can","could","would","will","you","i","want","wanna",
      "need","us","just","only","all","items","item","ones","one","view","panel","screen","wali","wale","wala","ki","ke","ka",
      "ko","mera","meri","mere","mujhe","mujhko","zara","jara","sirf","abhi","now","moo","momo","hey","ok","okay","achha","acha",
      "accha","chalo","na","do","kar","karo","hai","hain","ise","isko","yeh","ye","this","that","it","and","aur","from","in","on",
      "प्लीज़","प्लीज","मेरा","मेरी","मेरे","मुझे","मुझको","ज़रा","जरा","सिर्फ","सिर्फ़","अभी","मू","मोमो","की","के","का","को",
      "वाली","वाले","वाला","तो","ओके","अच्छा","चलो","ना","कर","करो","है","हैं","दो","और","इसे","इसको","ये","यह","सारे","सारी","सब"]
  };
  const ORDER=Object.entries(WORDS).flatMap(([kind,list])=>list.map(p=>[kind,p])).sort((a,b)=>b[1].length-a[1].length);
  const FILTERS=["all","open","today","pulse","done"];
  function ask(text,isOpen=false){
    const words=String(text||"").toLowerCase().replace(/[‘’`]/g,"'").replace(/[^a-z0-9'ऀ-ॣ०-ॿ]+/gu," ").trim();
    if(!words||words.split(" ").length>14)return null;
    let rest=" "+words+" ";const found=new Set(),shown=new Set();
    for(const [kind,phrase] of ORDER){
      if(kind==="close"&&!isOpen)continue;
      while(rest.includes(" "+phrase+" ")){rest=rest.replace(" "+phrase+" "," ");found.add(kind);if(kind==="show")shown.add(phrase);}
    }
    const only=!rest.trim();
    if(found.has("close")&&!found.has("show"))return only?{close:true,only:true}:null;
    if(!found.has("show"))return null;
    const view=found.has("todo")?"todo":found.has("log")?"log":found.has("weak")||found.has("pulse")?"todo":null;
    if(!view)return null;
    const openOnes=found.has("open")||((shown.has("open")||shown.has("ओपन"))&&shown.size>1);
    const filter=view!=="todo"?"all":found.has("pulse")?"pulse":openOnes?"open":found.has("done")?"done":found.has("today")?"today":"all";
    return {view,filter,only};
  }

  async function call(url,body){
    const options=body===undefined?{cache:"no-store"}:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)};
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
    try{
      const r=await fetch(url,{...options,signal:controller.signal});let data=null;
      try{data=await r.json();}catch(_){}
      if(!r.ok)throw new Error(typeof data?.detail==="string"?data.detail:"Moo couldn’t do that.");
      return data;
    }finally{clearTimeout(timer);}
  }
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const num=v=>String(Math.round(Number(v)*10)/10);
  function entryText(e){
    const d=e.data||{},t=e.text||"",join=a=>a.filter(Boolean).join(" · ");
    if(e.kind==="meal")return [t||"Meal",join([d.kcal!=null&&d.kcal+" kcal",d.protein!=null&&d.protein+" g protein"])];
    if(e.kind==="sleep")return ["Slept "+num(d.hours||0)+" h",d.bed&&d.wake?d.bed+" to "+d.wake:""];
    if(e.kind==="water")return ["Water",num(d.liters||0)+" L"];
    if(e.kind==="weight")return ["Weight",num(d.kg||0)+" kg"];
    if(e.kind==="workout")return [t||"Workout",d.minutes?d.minutes+" min":""];
    if(e.kind==="steps")return ["Steps",String(d.steps||0)];
    if(e.kind==="work")return ["Work",num(d.hours||0)+" h"];
    if(e.kind==="mood")return [t||"Mood",join([d.mood&&"mood "+d.mood+"/5",d.energy&&"energy "+d.energy+"/5",d.stress&&"stress "+d.stress+"/5"])];
    return [t||e.kind,e.kind==="symptom"?"Symptom":"Note"];
  }

  class Panel {
    constructor(options={}){
      this.options=options;this.isOpen=false;this.view="log";this.filter="all";this.kind="";this.token=0;this.noteTimer=null;
      this.data={health:null,tasks:null,pulse:null};
      try{if(localStorage.getItem("moo.desk.side.view")==="todo")this.view="todo";}catch(_){}
      $("#side-close").addEventListener("click",()=>{if(this.isOpen)this.sound("close");this.close();});
      $("#side-tab-log").addEventListener("click",()=>this.open("log"));
      $("#side-tab-todo").addEventListener("click",()=>this.open("todo"));
      for(const kind of ["sleep","meal","water","weight","workout","note"])$("#log-add-"+kind).addEventListener("click",()=>this.pick(kind));
      for(const filter of FILTERS)$("#todo-filter-"+filter).addEventListener("click",()=>{this.filter=filter;this.render();});
      $("#log-form").addEventListener("submit",e=>{e.preventDefault();this.saveEntry();});
      $("#todo-add").addEventListener("submit",e=>{e.preventDefault();this.addTask();});
      for(const name of ["pointerdown","input"])$("#side").addEventListener(name,()=>this.options.onTouch?.());
    }
    open(view,filter){
      if(view)this.view=view==="todo"?"todo":"log";
      if(filter)this.filter=FILTERS.includes(filter)?filter:"all";
      try{localStorage.setItem("moo.desk.side.view",this.view);}catch(_){}
      const was=this.isOpen;this.isOpen=true;$("#side").hidden=false;document.body.dataset.view="side";
      if(!was)this.options.onView?.(true);
      this.render();return this.refresh();
    }
    close(){
      if(!this.isOpen)return;
      this.isOpen=false;++this.token;this.pick("");$("#side").hidden=true;document.body.dataset.view="face";
      document.activeElement?.blur?.();this.options.onView?.(false);
    }
    sound(name){this.options.onSound?.(name);}
    note(text){
      clearTimeout(this.noteTimer);$("#side-note").textContent=text||"";
      if(text)this.noteTimer=setTimeout(()=>{$("#side-note").textContent="";},5000);
    }
    async refresh(){
      if(!this.isOpen)return;
      const token=++this.token,view=this.view;
      try{
        if(view==="log"){
          const [health,deck]=await Promise.all([call("/api/health"),call("/api/deck?parts=activity").catch(()=>null)]);
          if(token!==this.token)return;this.data.health=health;this.data.pc=deck?.activity?.today||null;
        }
        else{
          const [tasks,pulse]=await Promise.all([call("/api/tasks"),call("/api/tasks/pulse").catch(()=>null)]);
          if(token!==this.token)return;this.data.tasks=tasks;this.data.pulse=pulse;
        }
        this.render();
      }catch(_){if(token===this.token)this.note("Moo isn’t answering. This may be an older list.");}
    }
    render(){
      const log=this.view==="log";
      $("#side-log").hidden=!log;$("#side-todo").hidden=log;
      $("#side-tab-log").setAttribute("aria-selected",String(log));$("#side-tab-todo").setAttribute("aria-selected",String(!log));
      $("#side").dataset.view=this.view;
      if(log)this.renderLog();else this.renderTodo();
    }
    renderLog(){
      const health=this.data.health,row=health?.row||{},goal=health?.targets||{};
      $("#log-sum").replaceChildren(...[["Sleep",row.sleep_h,goal.sleep_h,"h"],["Food",row.kcal,goal.kcal,"kcal"],
        ["Protein",row.protein_g,goal.protein_g,"g"],["Water",row.water_l,goal.water_l,"L"]].map(([name,value,target,unit])=>{
        const chip=el("div","sum");chip.appendChild(el("small","",name));
        chip.appendChild(el("b","",value==null?"–":num(value)));
        chip.appendChild(el("span","",target?" / "+num(target)+" "+unit:" "+unit));return chip;
      }));
      const pc=this.data.pc;
      if(pc&&pc.active>=60){
        const m=Math.round(pc.active/60),chip=el("div","sum");chip.appendChild(el("small","","On the PC"));
        chip.appendChild(el("b","",m<60?String(m):Math.floor(m/60)+":"+String(m%60).padStart(2,"0")));
        chip.appendChild(el("span","",m<60?" min":" h"+(pc.apps?.[0]?" · "+pc.apps[0].app:"")));$("#log-sum").appendChild(chip);
      }
      const list=$("#log-list");
      if(!health){list.replaceChildren(el("li","empty","Reading today’s log…"));return;}
      const entries=[...(health.entries||[])].reverse();
      if(!entries.length){list.replaceChildren(el("li","empty","Nothing logged today. Tap above, or tell her what you ate or how you slept."));return;}
      list.replaceChildren(...entries.map(entry=>{
        const [title,detail]=entryText(entry),item=el("li","entry"),what=el("span","what");
        item.dataset.entry=String(entry.id);item.appendChild(el("span","at",String(entry.at||"").slice(11,16)));
        what.appendChild(el("b","",title));if(detail)what.appendChild(el("small","",detail));item.appendChild(what);
        const undo=el("button","undo","Undo");undo.type="button";undo.setAttribute("aria-label","Undo: "+title);
        undo.addEventListener("click",()=>this.undoEntry(entry.id,undo));item.appendChild(undo);return item;
      }));
    }
    pick(kind){
      if(kind==="water"){this.logEntry("water","",{glasses:1});return;}
      this.kind=this.kind===kind?"":kind;const form=$("#log-form");form.hidden=!this.kind;form.dataset.kind=this.kind;
      for(const k of ["sleep","meal","weight","workout","note"])$("#log-add-"+k).setAttribute("aria-pressed",String(k===this.kind));
      const first={sleep:"#log-bed",meal:"#log-food",weight:"#log-kg",workout:"#log-workout",note:"#log-note-text"}[this.kind];
      if(first)$(first).focus?.();
    }
    saveEntry(){
      const value=id=>String($(id).value||"").trim();
      if(this.kind==="sleep"){
        const bed=value("#log-bed"),wake=value("#log-wake");
        if(!bed||!wake){this.note("Set when you slept and when you woke.");return;}
        return this.logEntry("sleep","",{bed,wake});
      }
      if(this.kind==="meal"){const text=value("#log-food");if(!text){this.note("Type what you ate.");return;}return this.logEntry("meal",text,{});}
      if(this.kind==="weight"){const kg=Number(value("#log-kg"));if(!(kg>0)){this.note("Type your weight in kg.");return;}return this.logEntry("weight","",{kg});}
      if(this.kind==="workout"){
        const text=value("#log-workout"),minutes=value("#log-min");
        if(!text&&!minutes){this.note("Type what you did, or for how long.");return;}
        return this.logEntry("workout",text,minutes?{minutes:Number(minutes)}:{});
      }
      if(this.kind==="note"){const text=value("#log-note-text");if(!text){this.note("Type the note.");return;}return this.logEntry("note",text,{});}
    }
    async logEntry(kind,text,data){
      try{
        await call("/api/health/log",{kind,text,data});
        for(const id of ["#log-bed","#log-wake","#log-food","#log-kg","#log-workout","#log-min","#log-note-text"])$(id).value="";
        if(this.kind)this.pick(this.kind);
        this.note(kind==="water"?"One glass of water added.":"Saved.");this.sound("save");this.options.onSaved?.();await this.refresh();
      }catch(e){this.sound("error");this.note(e.message);}
    }
    async undoEntry(id,button){
      button.disabled=true;
      try{await call("/api/health/log/"+encodeURIComponent(id)+"/undo",{});this.note("Removed from today’s log.");this.sound("undo");await this.refresh();}
      catch(e){button.disabled=false;this.sound("error");this.note(e.message);}
    }
    renderTodo(){
      for(const f of FILTERS)$("#todo-filter-"+f).setAttribute("aria-pressed",String(f===this.filter));
      const day=this.data.tasks,pulse=this.data.pulse||{items:[],more:0},f=this.filter,list=$("#todo-list");
      if(!day){$("#todo-count").textContent="";list.replaceChildren(el("li","empty","Reading your list…"));return;}
      $("#todo-count").textContent=day.open+" open · "+day.done+" done";
      const tasks=(day.tasks||[]).filter(t=>f==="open"?!t.done:f==="done"?t.done:f==="pulse"?t.source==="pulse":true);
      const items=f==="done"?[]:(pulse.items||[]).filter(i=>f!=="today"||["today","overdue"].includes(i.when));
      const rows=tasks.map(task=>{
        const item=el("li","task"+(task.done?" done":"")),box=el("input"),what=el("label","what");
        box.type="checkbox";box.checked=!!task.done;box.id="todo-box-"+task.id;box.dataset.task=String(task.id);what.htmlFor=box.id;
        box.addEventListener("change",()=>this.tick(task,box));
        what.appendChild(el("b","",task.title));
        const small=[task.at,task.late?"from "+task.from:"",task.repeat!=="once"?task.repeat.replace("days:","").replace(/,/g," "):"",task.source==="pulse"?"Pulse":""].filter(Boolean).join(" · ");
        if(small)what.appendChild(el("small","",small));
        item.appendChild(box);item.appendChild(what);return item;
      });
      if(items.length){
        rows.push(el("li","group","From Pulse · tick these in Pulse"));
        for(const work of items){
          const item=el("li","pulse"+(work.when==="overdue"?" late":"")),what=el("span","what");
          item.appendChild(el("span","key",work.key));what.appendChild(el("b","",work.title));
          const small=[work.state,work.when==="overdue"?"overdue":work.when==="today"?"due today":work.due?"due "+work.due:""].filter(Boolean).join(" · ");
          if(small)what.appendChild(el("small","",small));item.appendChild(what);rows.push(item);
        }
        if(pulse.more>0&&f!=="today")rows.push(el("li","more","and "+pulse.more+" more in Pulse"));
      }
      if(!rows.length)rows.push(el("li","empty",f==="all"?"No tasks today. Add one above, or tell her.":"Nothing here."));
      list.replaceChildren(...rows);
    }
    async tick(task,box){
      const done=!!box.checked;box.disabled=true;
      try{
        this.data.tasks=await call("/api/tasks/"+encodeURIComponent(task.id)+"/done",{done});
        this.sound(done?"tick":"untick");if(done)this.options.onTick?.();
        this.render();
      }catch(e){box.checked=!done;box.disabled=false;this.sound("error");this.note(e.message);}
    }
    async addTask(){
      const input=$("#todo-new"),title=String(input.value||"").trim();
      if(!title){this.note("Type the task first.");return;}
      try{await call("/api/tasks",{title});input.value="";this.note("Added.");this.sound("save");this.options.onSaved?.();await this.refresh();}
      catch(e){this.sound("error");this.note(e.message);}
    }
  }
  window.MooDeskSide={ask,Panel,FILTERS};
})();
