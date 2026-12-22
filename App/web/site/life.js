"use strict";
(function () {
  const B = window.MooBoot;
  if (!B || B.ui !== "v2") return;

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const I = (n, z) => (window.MooIcons ? window.MooIcons.svg(n, z) : "");
  const fmt = n => String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const trim = n => String(Math.round((Number(n) || 0) * 100) / 100);
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const say = t => { if (typeof toast === "function") toast(t); };
  const live = el => !!(el && document.documentElement.contains(el));
  const fine = () => { try { return matchMedia("(pointer: fine)").matches; } catch (e) { return false; } };
  const why = (err, plain) => {
    try { const d = JSON.parse(String((err && err.message) || "")).detail; return typeof d === "string" && d ? d : plain; } catch (e) { return plain; }
  };
  const oops = x => { try { console.error("Moo:", x); } catch (e) { /* no console */ } say("That didn't work. Try again."); };
  const safe = fn => function (e) {
    try { const r = fn.call(this, e); if (r && typeof r.catch === "function") r.catch(oops); } catch (x) { oops(x); }
  };
  const post = (path, body) => api(path, { method: "POST", body: body || {} });
  const changed = detail => { try { window.dispatchEvent(new CustomEvent("moo:life", { detail })); } catch (e) { /* an old browser: no redraw */ } };
  const wired = new WeakSet();
  function wire(box, map) {
    if (wired.has(box)) return;
    wired.add(box);
    Object.keys(map).forEach(k => box.addEventListener(k, map[k]));
  }
  const WAIT = '<div class="v2-card v2-nil"><p>Loading…</p></div>';
  const failHtml = (text, attr) => `<div class="v2-card v2-nil"><p>${text}</p><button type="button" class="v2-ghost" ${attr}>Try again</button></div>`;

  const KIND = {
    ate: ["Ate", "fork-knife"], water: ["Water", "drop"], did: ["Did", "lightning"], felt: ["Felt", "smiley"],
    sleep: ["Sleep", "moon"], note: ["Note", "note-pencil"], gym: ["Gym", "barbell"], weight: ["Weight", "scales"],
    steps: ["Steps", "footprints"], work: ["Work", "timer"], symptom: ["Symptom", "warning"], pc: ["PC", "clock"],
  };
  const kindOf = k => KIND[k] || KIND.note;

  const J = { box: null, d: null, open: "", edit: "", busy: false };
  const DAY_MS = 86400000;
  const iso = n => new Date(n * DAY_MS).toISOString().slice(0,10);
  const ordinal = d => Date.parse(d + "T00:00:00Z") / DAY_MS;
  const stamp = (y,m,d) => Date.UTC(y,m,d) / DAY_MS;
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const shortDate = d => `${+d.slice(8)} ${months[+d.slice(5,7)-1].slice(0,3)} ${d.slice(0,4)}`;
  const dayAt = (d,t) => !d ? t : !t ? d : iso(ordinal(d) + (t < "06:00" ? 1 : 0)) + " " + t;
  const localDay = () => {
    const d = new Date();
    if (d.getHours() < 6) d.setDate(d.getDate()-1);
    return iso(stamp(d.getFullYear(),d.getMonth(),d.getDate()));
  };
  const birthdayAt = (birth,age) => {
    const y=Number(birth.slice(0,4))+age, m=+birth.slice(5,7)-1;
    return Math.min(stamp(y,m,+birth.slice(8)),stamp(y,m+1,0));
  };
  const spanOf = (mode,focus,birth) => {
    const y=+focus.slice(0,4), m=+focus.slice(5,7)-1;
    if(mode==="life") return birth ? [ordinal(birth),birthdayAt(birth,70)] : null;
    return mode==="month" ? [stamp(y,m,1),stamp(y,m+1,1)] : [stamp(y,0,1),stamp(y+1,0,1)];
  };
  const totals = (cal,from,end) => {
    let events=0, days=0;
    for(const [d,n] of cal.counts) if(d>=from && d<end){events+=n;days++;}
    return {events,days};
  };
  const eventN = n => fmt(n)+(n===1?" event":" events");
  const dotAt = (cal,n) => (n===cal.today ? "now " : n<cal.today ? "past " : "") + (cal.counts.has(n)?"logged":"");
  function yearDots(cal, y) {
    return '<div class="jd-year">'+months.map((name,i)=>{
      const start=stamp(y,i,1), end=stamp(y,i+1,1), count=totals(cal,start,end).events;
      let dots="";
      for(let n=start;n<end;n++) dots+=`<i class="${dotAt(cal,n)}" aria-hidden="true"></i>`;
      return `<button type="button" data-jd="month" data-date="${iso(start)}" aria-label="${name} ${y}, ${eventN(count)}" ${start>cal.today?"disabled":""}><span>${name.slice(0,3)}</span>${dots}</button>`;
    }).join("")+'</div>';
  }
  function monthDots(cal,start,end) {
    let h='<div class="jd-month">'+["M","T","W","T","F","S","S"].map(d=>`<span>${d}</span>`).join("");
    h+='<span></span>'.repeat((new Date(start*DAY_MS).getUTCDay()+6)%7);
    for(let n=start;n<end;n++){
      const d=iso(n);
      h+=`<button type="button" data-jd="day" data-date="${d}" aria-label="${shortDate(d)}, ${eventN(cal.counts.get(n)||0)}" aria-pressed="${d===cal.selected}" ${n>cal.today?"disabled":""}><i class="${dotAt(cal,n)}"></i>${n-start+1}</button>`;
    }
    return h+"</div>";
  }
  function lifeDots(cal) {
    let h='<div class="jd-life">';
    for(let a=0;a<70;a+=10){
      const start=birthdayAt(cal.birth,a), end=birthdayAt(cal.birth,a+10);
      const count=totals(cal,start,end);
      const label=`Age ${a}–${a+9}`;
      h+=`<button type="button" data-jd="decade" data-age="${a}" aria-label="${label}, ${eventN(count.events)}, ${fmt(end-start)} days" ${start>cal.today?"disabled":""}>
        <span>${label}<small>${count.events?eventN(count.events):iso(start).slice(0,4)}</small></span>
        <canvas aria-hidden="true" width="976" height="240" data-age="${a}"></canvas></button>`;
    }
    return h+"</div>";
  }
  function paintLife(cal,box) {
    const css=getComputedStyle(box);
    const ink=["--ink","--jd-future","--jd-event","--jd-now"].map(k=>css.getPropertyValue(k).trim());
    for(const canvas of box.querySelectorAll(".jd-life canvas")){
      const ctx=canvas.getContext("2d"), age=+canvas.dataset.age;
      if(!ctx)continue;
      ctx.clearRect(0,0,976,240);
      const markers=[];
      for(let a=age;a<age+10;a++){
        const start=birthdayAt(cal.birth,a), end=birthdayAt(cal.birth,a+1);
        for(let n=start;n<end;n++){
          const x=4+(n-start)%122*8, y=4+((a-age)*3+Math.floor((n-start)/122))*8;
          const c=n===cal.today?3:cal.counts.has(n)?2:n<cal.today?0:1;
          if(c>1){markers.push([x,y,c]);continue;}
          ctx.fillStyle=ink[c];
          ctx.beginPath();ctx.arc(x,y,2.6,0,2*Math.PI);ctx.fill();
        }
      }
      for(const [x,y,c] of markers){
        ctx.beginPath();ctx.fillStyle=ink[c];ctx.arc(x,y,c===3?6:4,0,Math.PI*2);ctx.fill();
      }
    }
  }
  const addHistory = (day,title="Add a past event") =>
    `<button type="button" class="jd-add" data-jd="add" data-date="${day}">${I("plus-b",16)}${title}</button>`;
  const birthForm = cal => `<form class="jd-birth"><label>When were you born?<input type="date" name="birth" aria-label="Birthday" min="1900-01-01" max="${iso(cal.today)}" value="${esc(cal.birth)}" required></label>
    <p>Start the 70-year view on your birthday. This saves the date in your Journal on your PC.</p>
    <div>${cal.birth?'<button type="button" data-jd="cancelBirth">Cancel</button>':""}<button type="submit">Save birthday</button></div></form>`;
  function calendarHtml(cal) {
    const selected=cal.mode, life=selected==="life", month=selected==="month", d=cal.focus;
    const y=+d.slice(0,4), m=+d.slice(5,7)-1, span=spanOf(selected,d,cal.birth);
    let h=`<div class="jd-head"><h2>Your days</h2>${I("calendar-blank",20)}</div><div class="jd-seg" role="group" aria-label="Journal period">`+
      ["month","year","life"].map((k,i)=>`<button type="button" data-jd="mode" data-mode="${k}" aria-pressed="${k===selected}">${["Month","Year","Life"][i]}</button>`).join("")+"</div>";
    if(!cal.loaded) return h+`<p role="status">${cal.error?"Connect to your PC to load your days.":"Loading your days…"}</p>`+(cal.error?'<button type="button" class="jd-add" data-jd="retry">Retry</button>':"");
    if(cal.error || cal.kept) h+='<p class="jd-help" role="status">Showing saved events from the previous sync. <button type="button" data-jd="retry">Retry</button></p>';
    if(life && (!span || cal.setting)) return h+birthForm(cal);
    const [start,end]=span, total=end-start, passed=clamp(cal.today-start,0,total), left=total-passed;
    const {events,days}=totals(cal,start,end);
    const title=life?"70 years":(month?months[m]+" ":"")+y;
    const sub=life?shortDate(iso(start))+" – "+shortDate(iso(end-1)):"";
    const nav=(act,caption,symbol,disable)=>`<button type="button" data-jd="${act}" aria-label="${caption} ${selected}" ${disable?"disabled":""}>${symbol}</button>`;
    h+=`<div class="jd-nav"><b>${title}</b>${life?(cal.locked?"":'<button type="button" data-jd="setBirth">Edit birthday</button>'):
      (end<=cal.today?'<button type="button" data-jd="current">Today</button>':"")+nav("prev","Previous","‹",start<=stamp(1900,0,1))+nav("next","Next","›",end>cal.today)}</div>`;
    if(sub)h+=`<p class="jd-range">${sub}</p>`;
    h+=`<div class="jd-fig"><strong>${fmt(passed)}</strong><span>of ${fmt(total)} days passed</span><b>${(Math.floor(passed*1000/total)/10).toLocaleString("en-US")}%</b></div>
      <p class="jd-left">${left?fmt(left)+(left===1?" day":" days")+" left, including today":"Completed"}</p>`;
    h+=life?lifeDots(cal):month?monthDots(cal,start,end):yearDots(cal,y);
    h+=`<div class="jd-legend"><span><i class="past"></i>Passed</span><span><i class="logged"></i>Event</span><span><i class="now"></i>Today</span><span><i></i>Ahead</span></div>
      <div class="jd-total"><b>${eventN(events)}</b> on ${fmt(days)} ${days===1?"day":"days"}</div>
      <p class="jd-help">${life?"One dot per day. Tap a decade to explore its years.":month?"Tap a day to read or add an event.":"One dot per day. Tap a month to explore it."}</p>`;
    if(life && cal.decade!=null){
      let choices="";
      const a=cal.decade, first=+iso(birthdayAt(cal.birth,a)).slice(0,4), last=+iso(birthdayAt(cal.birth,a+10)-1).slice(0,4);
      for(let j=first;j<=last && stamp(j,0,1)<=cal.today;j++){
        const n=totals(cal,Math.max(stamp(j,0,1),birthdayAt(cal.birth,a)),Math.min(stamp(j+1,0,1),birthdayAt(cal.birth,a+10))).events;
        choices+=`<button type="button" data-jd="year" data-date="${j}-01-01">${j}<small>${eventN(n)}</small></button>`;
      }
      h+=`<div class="jd-years"><b>Age ${a}–${a+9}</b>${choices}</div>`;
    }
    const hint=cal.selected || iso(Math.min(end-1,cal.today));
    if(!cal.selected) h+=addHistory(hint);
    return h+'<div class="jd-detail"></div>';
  }
  function calendarDraw(cal) {
    if(J.cal!==cal || !live(J.box))return;
    const el=J.box.querySelector(".jd-map");
    if(!el)return;
    el.innerHTML=calendarHtml(cal);
    if(cal.mode==="life")paintLife(cal,el);
    detailDraw(cal);
  }
  const journalRead = path => window.MooMX?.journalRead ? window.MooMX.journalRead(path) : api(path);
  function detailDraw(cal) {
    const el=J.box?.querySelector(".jd-detail");
    if(!el || J.cal!==cal || !cal.selected)return;
    const records=cal.entries;
    el.innerHTML=`<div class="jd-detailhead"><b>${shortDate(cal.selected)}</b>${addHistory(cal.selected,"Add event")}</div>`+
      (cal.dayKept?'<p role="status">Saved on this phone. <button type="button" data-jd="retryDay">Refresh</button></p>':"")+
      (cal.detailError?'<button type="button" class="jd-add" data-jd="retryDay">Reconnect to load events</button>':
       !records?'<p role="status">Loading events…</p>':
       records.length?'<ul class="v2-lst">'+records.map(x=>entryHtml(x,cal)).join("")+'</ul>':'<p>No events on this day yet.</p>');
  }
  async function detailLoad(cal) {
    const date=cal.selected, seq=++cal.detailSeq;
    if(!date)return;
    cal.entries=null;cal.dayKept=cal.detailError=false;cal.edit=cal.open="";detailDraw(cal);
    try{
      const r=await journalRead("/api/journal?day="+encodeURIComponent(date));
      if(seq!==cal.detailSeq || date!==cal.selected || J.cal!==cal)return;
      cal.dayKept=!!r.kept;
      cal.entries=r.days?.find(x=>x.day===date)?.entries || [];
    }catch(_){if(seq!==cal.detailSeq || date!==cal.selected)return;cal.detailError=true;}
    detailDraw(cal);
  }
  function calendarData(cal,r) {
    if(!r || !Array.isArray(r.counts) || !Number.isFinite(ordinal(r.today))) throw Error("Missing days");
    cal.kept=!!r.kept;
    const current=cal.kept?localDay():r.today;
    cal.today=ordinal(current); cal.birth=r.birthday || ""; cal.locked=!!r.locked;
    if(!cal.focus)cal.focus=current;
    cal.counts=new Map(r.counts.map(([d,n])=>[ordinal(d),+n]));
    cal.loaded=true;cal.error=false;
    if(!cal.kept) window.dispatchEvent(new CustomEvent("moo:journalCounts",{detail:r.counts}));
  }
  async function calendarLoad(cal) {
    if(!cal || !live(J.box))return;
    const seq=++cal.seq;
    try{
      const r=await journalRead("/api/journal/timeline");
      if(J.cal!==cal || seq!==cal.seq)return;
      calendarData(cal,r);
    }catch(_){if(J.cal!==cal || seq!==cal.seq)return;cal.error=true;}
    calendarDraw(cal);
    if(cal.selected)await detailLoad(cal);
  }
  function jump(el){
    if(el)el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  function historySheet(day) {
    sheet('<form class="jd-past" autocomplete="off"><fieldset><h3>Add a Journal event</h3>'+dayField(day)
      + '<div class="jd-fields"><label class="field">Entry<select name="kind"><option value="did">Did</option><option value="note">Note</option></select></label>'
      + '<label class="field">Time, optional<input type="time" name="at"></label></div>'
      + '<label class="field">What happened?<textarea name="text" required rows="5" maxlength="600" placeholder="Something you did or want to remember"></textarea></label>'
      + '<p role="status" aria-live="polite">Leave the time blank if you only remember the date.</p>'
      + '<div class="row-actions"><label class="jd-also"><input name="again" type="checkbox">Add another</label>'
      + '<button type="button" class="btn ghost" data-close>Cancel</button><button type="submit" class="btn">Save</button></div>'
      + '</fieldset></form>',root=>{
      const f=root.querySelector(".jd-past"), fields=f.elements, msg=f.querySelector("[role=status]"), group=f.querySelector("fieldset");
      fields.entryDay.required=true;
      f.onsubmit=safe(async e=>{
        e.preventDefault();
        if(group.disabled)return;
        const text=fields.text.value.trim(), date=fields.entryDay.value, kind=fields.kind.value;
        if(!text){msg.textContent="Write a few words about this day.";fields.text.focus();return;}
        const body={kind,text,at:dayAt(date,fields.at.value)};
        group.disabled=true;msg.textContent="Saving…";
        try{
          const r=await post("/api/journal",body);
          const message=r?.queued?"Waiting for your PC. It will appear after sync.":"Saved for "+shortDate(date)+".";
          const shown=live(f) && !f.closest(".sheet")?.hidden;
          if(shown && fields.again.checked){
            group.disabled=false;fields.text.value="";fields.at.value="";msg.textContent=message;fields.text.focus();
          }else if(shown){closeSheet();say(message);}
          changed({kind,from:"add",day:shown?date:"",queued:!!r?.queued});
        }catch(err){msg.textContent=why(err,"Couldn’t save. Your words are still here. Try again.");}
        finally {group.disabled=false;}
      });
    });
  }
  function calendarAct(b) {
    const cal=J.cal, act=b.dataset.jd, d=b.dataset.date;
    if(!cal)return;
    if(act==="jump")return jump(J.box.querySelector(".jd-map"));
    if(act==="retry")return calendarLoad(cal);
    if(act==="retryDay")return detailLoad(cal);
    if(act==="add")return historySheet(d);
    const span=spanOf(cal.mode,cal.focus || localDay(),cal.birth);
    cal.setting=false;
    if(act==="mode"){
      if(cal.mode===b.dataset.mode)return;
      const reset=cal.mode==="life" || !cal.focus;
      cal.mode=b.dataset.mode;
      if(reset)cal.focus=iso(cal.today);
    }else if(act==="setBirth")cal.setting=true;
    else if(act==="month" || act==="year"){cal.focus=d;cal.mode=act;}
    else if(act==="current")cal.focus=iso(cal.today);
    else if(act==="next" || act==="prev"){
      const y=+cal.focus.slice(0,4), m=+cal.focus.slice(5,7)-1;
      cal.focus=iso(act==="next"?span[1]:cal.mode==="year"?stamp(y-1,0,1):stamp(y,m-1,1));
    }
    cal.decade=act==="decade"?Number(b.dataset.age):null;
    cal.selected=act==="day"?d:"";
    cal.entries=null;cal.dayKept=cal.detailError=false;cal.detailSeq++;
    calendarDraw(cal);
    if(cal.selected){
      jump(J.box.querySelector(".jd-detail"));
      return detailLoad(cal);
    }
    if(cal.decade!=null)jump(J.box.querySelector(".jd-years"));
    else if(act==="year" || act==="month")jump(J.box.querySelector(".jd-map"));
  }
  const SRC = { chat: "You told Moo in chat", page: "From the tracker", iphone: "From your iPhone", pc: "From this PC", gym: "From the Gym tab", usage: "Counted on your PC" };
  const dayField = (day="") => `<label class="jd-when">Date<input type="date" name="entryDay" aria-label="Event date" min="1900-01-01" max="${localDay()}" value="${esc(day)}"></label>`;
  function entryDay(e) {
    const day=e.at.slice(0,10);
    return e.time && e.time<"06:00" ? iso(ordinal(day)-1) : day;
  }
  function entryHtml(e, o) {
    o = o || {};
    const k = kindOf(e.kind), id = esc(e.id), open = o.open === e.id;
    let h = `<li class="v2-ent" data-k="${esc(e.kind)}"><button type="button" class="v2-er" data-j="open" data-id="${id}" aria-expanded="${open}">`
      + `<span class="v2-kb">${I(k[1], 18)}</span><span class="v2-etx"><span class="v2-kd">${esc(e.label || k[0])}</span>`
      + `<span class="v2-et">${esc(e.text)}</span>${e.meta ? `<small>${esc(e.meta)}</small>` : ""}</span><time>${esc(e.time)}</time></button>`;
    if (open && e.edit && o.edit === e.id) {
      h += `<form class="v2-edit" data-j="save" data-id="${id}" autocomplete="off">`
        + (["did","note"].includes(e.kind)
          ? `<textarea name="text" rows="4" maxlength="600" aria-label="What happened">${esc(e.text)}</textarea>` + dayField(entryDay(e))
          : `<input name="text" value="${esc(e.text)}" maxlength="600" aria-label="What happened" enterkeyhint="done">`)
        + `<input name="at" type="time" value="${esc(e.time)}" aria-label="At"><button type="submit">Save</button></form>`;
    } else if (open) {
      h += '<div class="v2-acts">'
        + (e.edit ? `<button type="button" data-j="edit" data-id="${id}">${I("pencil-simple", 15)}Edit</button>` : "")
        + (e.src === "usage" ? "" : `<button type="button" data-j="undo" data-id="${id}">${I("arrow-counter-clockwise-b", 15)}Undo</button>`)
        + (SRC[e.src] ? `<small>${SRC[e.src]}</small>` : "") + "</div>";
    }
    return h + "</li>";
  }
  const dayHead = (a, b, withAdd) => `<div class="v2-dayh"><h2>${esc(a)}</h2>${b ? `<span>${esc(b)}</span>` : ""}`
    + (withAdd ? `<button type="button" data-j="add">${I("plus-b", 13)}Add</button>` : "") + "</div>";
  function daysHtml(d, o) {
    const days = (d && d.days) || [], hasToday = !!days.length && days[0].day === d.today;
    let h = "";
    if (!hasToday) {
      h += dayHead("Today", "", true) + '<div class="v2-card v2-nil"><p>'
        + (days.length ? "Nothing logged today yet." : "Your journal is empty. Log what you ate, did or felt, and it stays here by day.")
        + '</p><button type="button" class="v2-ghost" data-j="add">Add an event</button></div>';
    }
    days.forEach((x, i) => {
      const label = String(x.label || x.day || ""), at = label.indexOf(" · ");
      h += dayHead(at < 0 ? label : label.slice(0, at), at < 0 ? "" : label.slice(at + 3), hasToday && i === 0)
        + `<ul class="v2-card v2-lst">${(x.entries || []).map(e => entryHtml(e, o)).join("")}</ul>`;
    });
    if (d && d.more) h += '<button type="button" class="v2-ghost" data-j="more">Earlier days</button>';
    return h;
  }
  function drawJournal() {
    if (live(J.box) && J.d) J.box.querySelector(".jd-list").innerHTML = daysHtml(J.d, J);
  }
  function refreshJournal() {
    return Promise.all([loadJournal(), calendarLoad(J.cal)]);
  }
  function loadJournal() {
    const n = clamp(J.d ? J.d.days.length : 14, 14, 60);
    const seq=++J.cal.listSeq, cal=J.cal;
    return api("/api/journal?n=" + n).then(d => { if(J.cal===cal && seq===cal.listSeq){ J.d=d;drawJournal(); } })
      .catch(() => { if (live(J.box) && J.cal===cal && !J.d) J.box.querySelector(".jd-list").innerHTML = failHtml("Couldn't load your journal.", 'data-j="reload"'); });
  }
  const entryOf = id => { let hit = null; ((J.d && J.d.days) || []).forEach(x => x.entries.forEach(e => { if (e.id === id) hit = e; })); return hit; };
  const onJournal = safe(e => {
    const map=e.target.closest("[data-jd]");
    if(map)return calendarAct(map);
    const b = e.target.closest("[data-j]");
    if (!b || b.tagName === "FORM") return;
    const act = b.dataset.j, id = b.dataset.id || "";
    const detail=b.closest(".jd-detail"), state=detail?J.cal:J;
    const redraw=()=>detail?detailDraw(state):drawJournal();
    if (act === "open") { state.open = state.open === id ? "" : id; state.edit = ""; redraw(); }
    else if (act === "edit") {
      state.edit = id; redraw();
      const f = (detail||J.box.querySelector(".jd-list")).querySelector(".v2-edit [name=text]"); if (f) f.focus();
    } else if (act === "add") add("event");
    else if (act === "reload") { J.box.querySelector(".jd-list").innerHTML = WAIT; return refreshJournal(); }
    else if (act === "more" && J.d && !J.busy) {
      J.busy = true;
      const cal=J.cal, seq=++cal.listSeq;
      return api("/api/journal?n=14&before=" + encodeURIComponent(J.d.next)).then(d => {
        if(J.cal!==cal || seq!==cal.listSeq)return;
        J.d = { today: J.d.today, days: J.d.days.concat(d.days || []), more: !!d.more, next: d.next || J.d.next };
        drawJournal();
      }).catch(() => say("Couldn't load the earlier days. Try again.")).then(() => { J.busy = false; });
    } else if (act === "undo" && !J.busy) {
      J.busy = true;
      return post("/api/journal/" + encodeURIComponent(id) + "/undo").then(() => {
        J.open = J.edit = "";
        say(id[0] === "p" ? "Taken off your journal. The session is planned again." : "Taken off your journal.");
        changed({ kind: "undo", from: "journal" });
        return refreshJournal();
      }).catch(err => say(why(err, "Couldn't undo that. Try again."))).then(() => { J.busy = false; });
    }
  });
  const onJournalSave = safe(async e => {
    const f = e.target;
    if (!f || f.tagName !== "FORM") return;
    e.preventDefault();
    const cal=J.cal;
    if(f.classList.contains("jd-birth")){
      if(f.querySelector("[type=submit]").disabled)return;
      f.querySelector("[type=submit]").disabled=true;
      const seq=++cal.seq;
      try {
        const r=await api("/api/journal/timeline",{method:"PUT",body:{birthday:f.elements.birth.value}});
        if(J.cal!==cal || seq!==cal.seq)return;
        calendarData(cal,r);cal.setting=false;calendarDraw(cal);
      } catch(err){say(why(err,"Reconnect to your PC to save your birthday."));}
      finally{f.querySelector("[type=submit]").disabled=false;}
      return;
    }
    const detail=f.closest(".jd-detail"), id=f.dataset.id||"";
    const was=detail?cal.entries?.find(x=>x.id===id):entryOf(id);
    if (!was || J.busy) return;
    const text = f.elements.text.value.trim(), at = f.elements.at.value, body = {};
    if (!text) { f.elements.text.focus(); return; }
    if (text !== was.text) body.text = text;
    const date = f.elements.entryDay?.value;
    if(date && (date!==entryDay(was) || at!==was.time)) body.at=dayAt(date,at);
    else if (at && at !== was.time) body.at = at;
    if (!Object.keys(body).length) {
      if(detail){cal.edit="";detailDraw(cal);}else{J.edit="";drawJournal();}
      return;
    }
    J.busy = true;
    return post("/api/journal/" + encodeURIComponent(id), body).then(() => {
      J.open = J.edit = ""; say("Saved."); changed({ kind: "edit", from: "journal" });
      if(detail && date && J.cal===cal && cal.selected===entryDay(was)){cal.focus=cal.selected=date;}
      return refreshJournal();
    }).catch(err => say(why(err, "Couldn't save that. Try again."))).then(() => { J.busy = false; });
  });

  const G = { box: null, d: null, at: 0, seq: 0, ex: null, v: {}, ask: "", list: false, more: null, busy: false, timer: 0, want: false,
              rest: null, rtick: 0, lib: null, ac: null };
  const L = { root: null, busy: false };
  const DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const ymd = day => /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(day || ""));
  const dowOf = day => { const m = ymd(day); return m ? DOW[new Date(+m[1], +m[2] - 1, +m[3]).getDay()] : ""; };
  const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
  const setTxt = (y, unit) => (unit === "min" ? Number(y.reps) + " min" : unit === "s" ? Number(y.reps) + " s"
    : Number(y.kg) > 0 ? trim(y.kg) + " kg × " + Number(y.reps) : Number(y.reps) + " reps");
  function didTxt(x) {
    const d = x.done || [];
    if (!d.length) return "";
    if (x.unit === "min") return Number(d[d.length - 1].reps) + " min";
    const kg = Number(d[0].kg) || 0, reps = Number(d[0].reps);
    if (d.every(y => Number(y.reps) === reps && (Number(y.kg) || 0) === kg)) return d.length + " × " + reps + (x.unit === "s" ? " s" : "") + (kg > 0 ? " at " + trim(kg) + " kg" : "");
    return d.map(y => setTxt(y, x.unit)).join(" · ");
  }
  function aimTxt(e) {
    const a = e.set || {};
    if (!e.target) return "";
    if (e.unit !== "reps") return Number(a.reps) + (e.unit === "min" ? " min" : " s");
    return Number(a.reps) + " reps" + (a.kg ? " at " + trim(a.kg) + " kg" : "");
  }
  const turnOf = d => ((d && d.cycle) || []).filter(c => c.next)[0] || null;
  const rotHtml = d => ((d && d.cycle) || []).length ? `<p class="v2-rot">${d.cycle.map(c => (c.next ? `<b>${esc(c.name)}</b>` : esc(c.name))).join(" → ")}</p>` : "";
  const gymKick = d => [dowOf(d && d.day), d && d.session ? String(d.session.name).toLowerCase() + " day" : turnOf(d) ? "next: " + String(turnOf(d).name).toLowerCase() : ""].filter(Boolean).join(" · ");
  function cur(ses, s) {
    const exs = ses.exercises || [];
    if (s.ex != null && exs[s.ex]) return s.ex;
    return ses.at == null || !exs[ses.at] ? -1 : Number(ses.at);
  }
  function vals(e, s) {
    const mine = (s.v || {})[e.i] || {}, a = e.set || {};
    return { kg: mine.kg !== undefined ? mine.kg : Number(a.kg) || 0, reps: mine.reps !== undefined ? mine.reps : Number(a.reps) || Number(e.lo) || 1 };
  }
  const inMin = v => Math.max(1, (Number(v && v.minutes) || 1) + Math.floor((Date.now() - (G.at || Date.now())) / 60000));
  function picHtml(e) {
    const id = /^\d{4}$/.test(String(e.pic || "")) ? e.pic : "";
    const pic = id ? `<div class="v2-pic"><img src="/static/gym/${id}-relaxation.svg" alt="" decoding="async"><img class="b" src="/static/gym/${id}-tension.svg" alt="${esc(e.name)}: how it goes" decoding="async"></div>`
      : `<div class="v2-pic none">${I("barbell", 46)}</div>`;
    return e.lib ? `<button type="button" class="v2-picb" data-g="how" aria-label="How to do ${esc(e.name)}">${pic}<span class="v2-howt">${I("book-open", 14)}How to</span></button>` : pic;
  }
  const rowHtml = (f, label, v, unit) => `<div class="v2-rw"><span>${label}</span><div class="v2-step">`
    + `<button type="button" data-g="adj" data-f="${f}" data-d="-1" aria-label="Less: ${label}">${I("minus-b", 18)}</button>`
    + `<label><input class="v2-num" data-f="${f}" inputmode="${f === "kg" ? "decimal" : "numeric"}" autocomplete="off" value="${v}" aria-label="${label}"><small>${unit}</small></label>`
    + `<button type="button" data-g="adj" data-f="${f}" data-d="1" aria-label="More: ${label}">${I("plus-b", 18)}</button></div></div>`;
  const listHtml = (exs, i, tap) => `<ul class="v2-lst v2-exl">${exs.map((x, j) => {
    const did = (x.done || []).length > 0, inner = `<span class="v2-xn"><b>${esc(x.name)}</b><small>${esc(did ? didTxt(x) : x.skipped ? "Skipped" : tap ? x.target : "Not done")}</small></span>${did ? I("check-b", 16) : ""}`;
    return tap ? `<li><button type="button" data-g="ex" data-i="${j}"${j === i ? ' aria-current="true"' : ""}>${inner}</button></li>` : `<li><div>${inner}</div></li>`;
  }).join("")}</ul>`;
  function workHtml(ses, s) {
    const exs = ses.exercises || [], i = cur(ses, s), e = exs[i], past = exs.filter(x => x.closed).length;
    let h = `<section class="v2-card v2-work" data-k="gym"><div class="v2-wtop"><span class="v2-tl">${I("barbell", 16)}${esc(ses.name)}${ses.focus ? " · " + esc(ses.focus) : ""}</span>`
      + `<span class="v2-pillf">${I("timer", 14)}<span id="lifeGymMin">${inMin(ses.visit)}</span> min</span></div>`
      + `<div class="v2-prog"><span class="v2-bar"><b style="width:${exs.length ? Math.round(past / exs.length * 100) : 0}%"></b></span>${!exs.length ? "No exercises yet" : e ? "Exercise " + (i + 1) + " of " + exs.length : past + " of " + exs.length}</div>`;
    const any = exs.some(x => (x.done || []).length);
    const addB = cls => `<button type="button" class="${cls}" data-g="add">${cls === "v2-big" ? "" : I("plus-b", 16)}Add exercise</button>`;
    if (!e && ses.free) {
      h += `<div class="v2-focus"><h3>${any ? "Anything else?" : "Open session"}</h3><p>${any ? "Add another exercise, or finish." : "Add an exercise from the library and log it set by set."}</p></div>`
        + addB("v2-big") + (any ? '<button type="button" class="v2-ghost v2-more" data-g="out">Finish session</button>' : "");
    } else if (!e) {
      h += any ? '<div class="v2-focus"><h3>All done</h3><p>Every exercise is in. Tap one below to add a set, or finish.</p></div><button type="button" class="v2-big" data-g="out">Finish session</button>'
        : '<div class="v2-focus"><h3>Nothing left</h3><p>You skipped them all. Tap one below to do it after all, or leave.</p></div>';
    } else {
      const x = vals(e, s), a = e.set || {}, d = e.done || [], n = d.length, of = Number(e.sets) || 1, goal = aimTxt(e);
      const one = !e.target || e.unit === "min";
      const full = !one && n >= of && s.more !== e.i;
      const last = !ses.free && exs.every(y => y.i === e.i || y.closed);
      h += picHtml(e) + `<div class="v2-focus"><h3>${esc(e.name)}</h3>` + (e.muscle ? `<small>${esc(e.muscle)}${e.best ? " · best " + esc(setTxt(e.best, e.unit)) : ""}</small>` : "")
        + (one ? (goal ? `<p class="v2-aim">Aim for <b>${esc(goal)}</b></p>` : "")
          : full ? `<p class="v2-aim"><b>${plural(n, "set")} in</b></p>`
          : `<p class="v2-aim">${n < of ? "Set " + (n + 1) + " of " + of : "Set " + (n + 1) + ", extra"}${goal ? ` · aim for <b>${esc(goal)}</b>` : ""}</p>`)
        + (a.why && !full ? `<p class="v2-why">${esc(a.why)}</p>` : "") + "</div>"
        + (n && !one ? `<div class="v2-sets">${d.map((y, k) => `<span${y.pr ? ' class="pr"' : ""}><i>${k + 1}</i>${esc(setTxt(y, e.unit))}${y.pr ? "<em>Best</em>" : ""}</span>`).join("")}<button type="button" data-g="unset">Undo last</button></div>` : "");
      if (one) {
        h += `<div class="v2-rws">${e.target ? rowHtml("reps", "Minutes", x.reps, "min") : ""}</div><button type="button" class="v2-big" data-g="done">Mark as done</button>`;
      } else if (full) {
        h += `<button type="button" class="v2-big" data-g="next">${last ? "Finish session" : "Next exercise"}</button>`
          + '<button type="button" class="v2-ghost v2-more" data-g="more">Add another set</button>';
      } else {
        h += `<div class="v2-rws">${e.unit === "s" ? rowHtml("reps", "Hold", x.reps, "s") : rowHtml("kg", "Weight", trim(x.kg), "kg") + rowHtml("reps", "Reps", x.reps, "reps")}</div>`
          + `<button type="button" class="v2-big" data-g="set">Save set ${n + 1}</button>`;
      }
      s = Object.assign({}, s, { early: !one && !full && n > 0 });
    }
    h += restHtml();
    h += s.ask === "out"
      ? `<div class="v2-links"><span>${any ? "Leave now? What you did is saved." : "Leave without training?"}</span>`
        + '<button type="button" data-g="out">Yes, leave</button><button type="button" data-g="ask" data-v="">Stay</button></div>'
      : `<div class="v2-links">${i > 0 ? '<button type="button" data-g="back">Back</button>' : ""}${e && !(e.done || []).length ? '<button type="button" data-g="skip">Skip</button>' : ""}`
        + (e && e.lib && !(e.done || []).length ? '<button type="button" data-g="swap">Swap</button>' : "")
        + (s.early ? '<button type="button" data-g="next">Next exercise</button>' : "")
        + (e ? `<button type="button" data-g="list">${s.list ? "Hide the list" : "All exercises"}</button>` : "") + '<button type="button" data-g="ask" data-v="out">Leave</button></div>';
    return h + ((s.list || !e) && exs.length ? listHtml(exs, i, true) + addB("v2-ghost v2-addx") : "") + "</section>";
  }
  function restHtml() {
    const r = G.rest;
    if (!r) return "";
    const left = Math.max(0, Math.ceil((r.end - Date.now()) / 1000));
    const t = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
    return `<div class="v2-rest${left ? "" : " over"}" id="lifeRest" role="timer" aria-live="off"><div class="v2-rtop">${I("timer", 16)}<b id="lifeRestT">${left ? "Rest " + t : "Rest over"}</b>`
      + `<span><button type="button" data-g="rest" data-d="-15" aria-label="15 seconds less">−15 s</button><button type="button" data-g="rest" data-d="0">Skip</button>`
      + `<button type="button" data-g="rest" data-d="15" aria-label="15 seconds more">+15 s</button></span></div>`
      + `<span class="v2-bar"><b id="lifeRestB" style="width:${r.total ? Math.round(left / r.total * 100) : 0}%"></b></span></div>`;
  }
  function restGo(secs, ex) {
    restStop();
    if (!(secs > 0)) return;
    G.rest = { end: Date.now() + secs * 1000, total: secs, ex, rang: false };
    if (typeof setInterval === "function") G.rtick = setInterval(safe(restTick), 1000);
  }
  function restStop() {
    if (G.rtick) { clearInterval(G.rtick); G.rtick = 0; }
    G.rest = null;
  }
  function restTick() {
    const r = G.rest;
    if (!r || !live(G.box)) return restStop();
    const left = Math.max(0, Math.ceil((r.end - Date.now()) / 1000));
    const t = document.getElementById("lifeRestT"), b = document.getElementById("lifeRestB"), box = document.getElementById("lifeRest");
    if (t) t.textContent = left ? "Rest " + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0") : "Rest over";
    if (b) b.style.width = (r.total ? Math.round(left / r.total * 100) : 0) + "%";
    if (box) box.classList.toggle("over", !left);
    if (!left && !r.rang) { r.rang = true; ding(); }
    if (Date.now() - r.end > 4000) { restStop(); if (box && box.parentNode) box.parentNode.removeChild(box); }
  }
  function ding() {
    try { if (navigator.vibrate) navigator.vibrate([180, 90, 180]); } catch (e) { /* no buzz */ }
    try {
      const ac = G.ac;
      if (!ac) return;
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = 880; g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.25, ac.currentTime + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.45);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.5);
    } catch (e) { /* no sound */ }
  }
  function soundOk() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!G.ac && AC) G.ac = new AC();
      if (G.ac && G.ac.state === "suspended") G.ac.resume();
    } catch (e) { G.ac = null; }
  }
  function idleHtml(d, s) {
    const ses = d.session, n = d.next;
    if (ses && ses.status === "done") {
      const exs = ses.exercises || [], did = exs.filter(x => (x.done || []).length).length, sets = exs.reduce((t, x) => t + (x.done || []).length, 0);
      const t = turnOf(d), sm = ses.summary || null, bests = (sm && sm.bests) || [], miss = (sm && sm.skipped) || [];
      const tile = (v, unit, label) => `<div class="v2-tile2"><strong>${v}${unit ? ` <small>${unit}</small>` : ""}</strong><em>${label}</em></div>`;
      return `<section class="v2-card v2-sum" data-k="gym"><span class="v2-tl">${I("check-b", 15)}Done today</span>`
        + `<div class="v2-ses"><b>${esc(ses.name)}</b></div>`
        + (sm ? `<div class="v2-tiles v2-top">${tile(Number(ses.minutes) || 0, "min", "Time") + tile(Number(sm.sets) || 0, "", "Sets")
          + tile(fmt(sm.volume), "kg", "Volume") + tile(bests.length, "", bests.length === 1 ? "New best" : "New bests")}</div>` : "")
        + (bests.length ? `<ul class="v2-lst v2-bests">${bests.map(x => `<li>${I("sparkle", 16)}<span class="v2-xn"><b>${esc(x.name)}</b><small>New best: ${esc(x.text)}</small></span></li>`).join("")}</ul>` : "")
        + `<p class="v2-sub v2-top">${sets ? did + " of " + plural(exs.length, "exercise") + " · " + plural(sets, "set") + ". " : ""}${miss.length && sets ? "Not done: " + esc(miss.join(", ")) + ". " : ""}It is in your journal too.${t ? " Next time: " + esc(t.name) + "." : ""}</p>`
        + (sets ? listHtml(exs, -1, false) : "") + '<button type="button" class="v2-ghost v2-top" data-g="plan" data-v="undo">Undo</button></section>';
    }
    if (ses) {
      const links = s.ask === "skip"
        ? '<div class="v2-links"><span>Skip today\'s session?</span><button type="button" data-g="plan" data-v="skip">Yes, skip</button><button type="button" data-g="ask" data-v="">Keep it</button></div>'
        : '<div class="v2-links"><button type="button" data-g="plan" data-v="done">Mark done</button><button type="button" data-g="plan" data-v="move">Move</button><button type="button" data-g="ask" data-v="skip">Skip</button></div>';
      return `<section class="v2-card v2-gin" data-k="gym"><span class="v2-tl">${I("barbell", 16)}Today's session</span>`
        + `<div class="v2-ses"><b>${esc(ses.name)}</b><span class="v2-pillf">${I("timer", 14)}${Number(ses.minutes) || 0} min</span></div>`
        + `<p class="v2-sub">${esc([ses.focus, plural((ses.exercises || []).length, "exercise")].filter(Boolean).join(" · "))}</p>`
        + (ses.note ? `<p class="v2-mv">${esc(ses.note)}</p>` : "") + rotHtml(d)
        + '<button type="button" class="v2-big v2-top" data-g="in">Get in</button>'
        + '<p class="v2-hint">Tap it at the gym. One exercise at a time, set by set.</p></section>' + links;
    }
    const t = turnOf(d), same = n && t && n.name === t.name;
    if (!t) return `<section class="v2-card v2-gin" data-k="gym"><span class="v2-tl">${I("barbell", 16)}Gym</span><div class="v2-ses"><b>No session today</b></div></section>`;
    return `<section class="v2-card v2-gin" data-k="gym"><span class="v2-tl">${I("barbell", 16)}Next up</span>`
      + `<div class="v2-ses"><b>${esc(t.name)}</b>${same ? `<span class="v2-pillf">${I("timer", 14)}${Number(n.minutes) || 0} min</span>` : ""}</div>`
      + `<p class="v2-sub">${esc([t.focus, same ? plural((n.exercises || []).length, "exercise") : ""].filter(Boolean).join(" · "))}</p>` + rotHtml(d)
      + '<button type="button" class="v2-big v2-top" data-g="in">Get in</button>'
      + `<p class="v2-hint">Not a planned gym day. Get in and ${esc(t.name)} counts for today.</p></section>`;
  }
  function gymHtml(d, s) {
    s = Object.assign({ ex: null, v: {}, ask: "", list: false, more: null }, s || {});
    const ses = d.session;
    if (ses && ses.visit && ses.status !== "done") return workHtml(ses, s);
    let h = idleHtml(d, s);
    const ls = d.lifts || [], given = ls.filter(l => l.reps != null).length;
    h += '<div class="v2-group">' + (ls.length ? `<button type="button" class="v2-item" data-g="lifts">${I("target", 22)}<span><b>Starting numbers</b>`
        + `<small>${given ? given + " of " + ls.length + " set" : "What you can lift now, so day one starts right"}</small></span>${I("caret-right-b", 16)}</button>` : "")
      + `<button type="button" class="v2-item" data-g="library">${I("book-open", 22)}<span><b>Exercise library</b>`
      + `<small>How to do each one, and the muscles it works</small></span>${I("caret-right-b", 16)}</button></div>`;
    const STATES = ["done", "planned", "missed", "moved", "skipped", "rest"];
    h += `<section class="v2-card"><h2>This week</h2><div class="v2-wk">${(d.week || []).map(w => {
      const st = STATES.includes(w.state) ? w.state : "rest";
      const mark = st === "done" ? I("check-b", 15) : st === "moved" || st === "missed" ? I("arrow-right-b", 14) : st === "skipped" ? I("x-b", 13) : Number(w.date);
      return `<div class="w-${st}${w.today ? " w-today" : ""}"><span>${esc(w.dow)}</span><i>${mark}</i><small>${esc(st === "rest" ? "Rest" : w.name)}</small></div>`;
    }).join("")}</div>${(d.moves || []).slice(-3).map(m => `<p class="v2-mv">${esc(m.label)} · ${esc(m.name)}: ${esc(m.note)}</p>`).join("")}</section>`;
    if ((d.ahead || []).length) {
      h += `<section class="v2-card"><h2>Coming up</h2><ul class="v2-lst v2-up">${d.ahead.slice(0, 5).map(a =>
        `<li><span class="v2-xn"><b>${esc(a.name)}</b><small>${esc(a.focus)}</small></span><em>${esc(a.label)}</em></li>`).join("")}</ul></section>`;
    }
    return h + '<p class="v2-credit">Exercise drawings: Everkinetic, CC BY-SA 4.0</p>';
  }
  function drawGym() {
    if (!live(G.box) || !G.d) return;
    G.box.innerHTML = gymHtml(G.d, G);
    const k = document.getElementById("uiKick");
    if (k) k.textContent = gymKick(G.d);
  }
  const gotGym = d => { G.d = d; G.at = Date.now(); G.seq++; };
  function loadGym() {
    const q = G.seq;
    return api("/api/gym").then(d => {
      if (q !== G.seq) return;
      gotGym(d); drawGym();
      if (G.want) { G.want = false; startSheet(); }
    }).catch(() => { G.want = false; if (live(G.box) && !G.d) G.box.innerHTML = failHtml("Couldn't load the gym plan.", 'data-g="reload"'); });
  }
  function gymDo(path, body, okText, stay) {
    if (G.busy) return null;
    G.busy = true; G.seq++;
    return post(path, body).then(d => {
      const at = typeof stay === "function" ? stay(d) : stay;
      restStop();
      gotGym(d); G.ex = at == null ? null : at; G.ask = ""; G.list = false; G.more = null;
      const t = typeof okText === "function" ? okText(d) : okText;
      drawGym();
      const sc = G.box && G.box.closest ? G.box.closest(".v2-page") : null;
      if (sc && at == null) sc.scrollTop = 0;
      if (t) say(t);
      changed({ kind: "gym", from: "gym" });
      return d;
    }).catch(err => { say(why(err, "That didn't save. Try again.")); if (!G.d) return loadGym(); }).then(r => { G.busy = false; return r; });
  }
  function checkIn() {
    try { G.want = true; } catch (x) { oops(x); }
    return true;
  }
  function plan(id, action, extra, okText) {
    if (G.busy) return null;
    G.busy = true; G.seq++;
    return post("/api/health/plan/" + Number(id), Object.assign({ action }, extra || {})).then(() => api("/api/gym")).then(d => {
      gotGym(d); G.ask = ""; G.ex = null; drawGym();
      const moved = action === "move" && !okText && (d.moves || []).filter(m => m.status === "moved").pop();
      say(okText || (moved ? moved.note : "Done."));
      changed({ kind: "plan", from: "gym" });
    }).catch(err => say(why(err, "Couldn't change the session. Try again."))).then(() => { G.busy = false; });
  }
  function liftsSheet() {
    if (typeof sheet !== "function" || !G.d) return;
    let last = "";
    const rows = (G.d.lifts || []).map(l => {
      const head = l.session !== last ? `<h3>${esc(l.session)}</h3>` : "";
      last = l.session;
      return head + `<div class="v2-lf" data-n="${esc(l.name)}" data-lo="${Number(l.lo) || 1}"><span><b>${esc(l.name)}</b><small>${Number(l.lo)} to ${Number(l.hi)} reps${l.trained ? " · your sessions decide now" : ""}</small></span>`
        + `<label><input data-f="kg" inputmode="decimal" autocomplete="off" placeholder="0" value="${l.kg != null ? trim(l.kg) : ""}" aria-label="${esc(l.name)}: weight in kg"><small>kg</small></label>`
        + `<label><input data-f="reps" inputmode="numeric" autocomplete="off" placeholder="${Number(l.lo) || 1}" value="${l.reps != null ? Number(l.reps) : ""}" aria-label="${esc(l.name)}: reps"><small>reps</small></label></div>`;
    }).join("");
    sheet('<form class="v2-add v2-lifts" id="lifeLifts"><h2>Starting numbers</h2>'
      + '<p class="v2-sub">The weight you can lift now for the reps shown. Fill in the ones you know; leave the weight empty for body weight. '
      + `Moo starts you there, then asks for one more rep a session, then more weight.</p>${rows}<button type="submit" class="v2-big">Save</button></form>`, b => {
      L.root = b.querySelector("#lifeLifts");
      wire(L.root, { submit: onLifts });
    });
  }
  const onLifts = safe(e => {
    e.preventDefault();
    if (L.busy || !L.root) return;
    const items = Array.from(L.root.querySelectorAll(".v2-lf")).map(r => {
      const kg = r.querySelector('[data-f="kg"]').value.trim().replace(",", "."), reps = r.querySelector('[data-f="reps"]').value.trim();
      return { name: r.dataset.n, kg, reps: reps || (kg ? r.dataset.lo : "") };
    }).filter(x => x.reps !== "");
    L.busy = true;
    return post("/api/gym/lifts", { items }).then(d => {
      gotGym(d);
      if (typeof closeSheet === "function") closeSheet();
      say("Saved. Your first sessions start from these."); drawGym();
    }).catch(err => say(why(err, "Couldn't save those. Try again."))).then(() => { L.busy = false; });
  });

  const GS = { root: null, kind: "", other: false, ex: -1, id: "", how: null, back: "", pick: "", q: "", mus: "", eq: "", busy: false, fail: false };
  const MAPS = ["chest", "shoulders", "biceps", "triceps", "lats", "traps", "abs", "obliques", "quads", "hamstrings", "glutes", "calves"];
  const thumb = id => (/^\d{4}$/.test(String(id || "")) ? `<span class="v2-th"><img src="/static/gym/${id}-tension.svg" alt="" decoding="async" loading="lazy"></span>` : `<span class="v2-th">${I("barbell", 18)}</span>`);
  const optHtml = (g, extra, icon, title, line) => `<button type="button" class="v2-opt" data-g="${g}"${extra}><i>${I(icon, 20)}</i><span><b>${esc(title)}</b>${line ? `<small>${esc(line)}</small>` : ""}</span>${I("caret-right-b", 16)}</button>`;
  const libRow = (a, g) => `<li><button type="button" data-g="${g}" data-id="${esc(a.id)}">${thumb(a.id)}<span class="v2-xn"><b>${esc(a.title)}</b><small>${esc(a.muscle_name)} · ${esc(a.equip_name)}</small></span>${I(g === "addx" ? "plus-r" : "caret-right-b", 16)}</button></li>`;
  const shut = label => `<button type="button" class="v2-ghost" data-g="shut">${label}</button>`;
  const curEx = () => { const ses = G.d && G.d.session; return ses && GS.ex >= 0 ? (ses.exercises || [])[GS.ex] || null : null; };
  function startHtml(d) {
    const ses = d.session, t = turnOf(d), cyc = d.cycle || [];
    const mine = ses && cyc.some(c => c.slot === ses.slot) ? ses.slot : t ? t.slot : "";
    const name = ses ? ses.name : t ? t.name : "your session", n = ses ? (ses.exercises || []).length : 0;
    const others = cyc.filter(c => c.slot !== mine);
    let h = '<h2>Get in</h2><p class="v2-sub">How do you want to train today?</p><div class="v2-opts">'
      + optHtml("go", ' data-m="next"', "play", "Start " + name, [ses ? "Today's session" : "Next in your rotation", n ? plural(n, "exercise") : (t && t.focus) || ""].filter(Boolean).join(" · "));
    if (others.length) {
      h += optHtml("other", ` aria-expanded="${GS.other}"`, "barbell", "Another part", others.map(c => c.name).join(" or "));
      if (GS.other) h += `<div class="v2-reps v2-parts">${others.map(c => `<button type="button" data-g="go" data-m="part" data-slot="${esc(c.slot)}">${esc(c.name)}</button>`).join("")}</div>`;
    }
    h += optHtml("go", ' data-m="short"', "timer", "Short session", "30 min · the first 3 exercises")
      + (d.last ? optHtml("go", ' data-m="repeat"', "arrow-counter-clockwise-r", "Repeat last session", d.last.name + " again") : "")
      + optHtml("go", ' data-m="free"', "note-pencil-r", "Just log", "Pick exercises as you go");
    return h + "</div>" + shut("Not now");
  }
  function mapHtml(h) {
    const main = h.main || {}, side = main.side || ((h.also || []).filter(m => m.side)[0] || {}).side;
    if (side !== "front" && side !== "back") return "";
    const on = [main].concat(h.also || []).filter(m => m && m.side === side && MAPS.includes(m.key));
    return `<div class="v2-map" aria-hidden="true"><img src="/static/gym/muscles/${side}.svg" alt="">`
      + on.map(m => `<img class="${m.key === main.key ? "m" : "a"}" src="/static/gym/muscles/${m.key}.svg" alt="">`).join("") + "</div>";
  }
  function howHtml() {
    const h = GS.how, close = GS.back ? '<button type="button" class="v2-ghost" data-g="back">Back to the library</button>' : shut("Close");
    if (GS.fail) return `<p class="v2-none">Couldn't load this exercise.</p>${close}`;
    if (!h) return '<p class="v2-none">Loading…</p>';
    if (GS.kind === "swap") return swapHtml(h);
    const ms = [h.main].concat(h.also || []).filter(Boolean), ex = curEx();
    let o = `<h2>${esc(h.title)}</h2><p class="v2-sub">${esc(h.muscle_name)} · ${esc(h.equip_name)}</p>`
      + `<div class="v2-howp">${picHtml({ pic: h.id, name: h.title })}${mapHtml(h)}</div>`;
    if ((h.steps || []).length) o += `<h3>How to do it</h3><ol class="v2-hsteps">${h.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`;
    if ((h.tips || []).length) o += `<h3>Tips</h3><ul class="v2-tips">${h.tips.map(s => `<li>${esc(s)}</li>`).join("")}</ul>`;
    if (ms.length) o += `<p class="v2-hint">Works: ${esc(ms.map(m => m.name).join(", "))}</p>`;
    if (ex && ex.lib === h.id && !(ex.done || []).length) o += '<button type="button" class="v2-ghost" data-g="swapgo">Swap for another</button>';
    return o + close;
  }
  function swapHtml(h) {
    const ex = curEx(), was = ex ? ex.name : h.title, alts = h.alts || [];
    if (GS.pick) {
      const p = alts.filter(a => a.id === GS.pick)[0];
      return `<h2>${esc(p ? p.title : "Swap")}</h2><p class="v2-sub">Instead of ${esc(was)}.</p><div class="v2-opts">`
        + optHtml("swapdo", ' data-keep="0"', "calendar-blank", "Just today", "Next time it is " + was + " again")
        + optHtml("swapdo", ' data-keep="1"', "arrow-right-b", "From now on", "Every time this part comes round")
        + '</div><button type="button" class="v2-ghost" data-g="unpick">Back</button>';
    }
    return `<h2>Swap ${esc(was)}</h2><p class="v2-sub">Machine taken, or not for you today? These work the ${esc(String(h.muscle_name).toLowerCase())} too.</p>`
      + (alts.length ? `<ul class="v2-lst v2-libl">${alts.map(a => libRow(a, "pick")).join("")}</ul>` : '<p class="v2-none">Nothing else for this muscle yet.</p>') + shut("Cancel");
  }
  function libHtml() {
    const lib = G.lib, chips = (list, f, now) => `<div class="v2-reps v2-chips" role="group" aria-label="${f === "mus" ? "Muscle" : "Equipment"}">`
      + [{ key: "", name: "All" }].concat(list || []).map(m => `<button type="button" data-g="${f}" data-v="${esc(m.key)}" aria-pressed="${now === m.key}">${esc(m.name)}</button>`).join("") + "</div>";
    return `<h2>${GS.kind === "add" ? "Add exercise" : "Exercise library"}</h2>`
      + `<div class="v2-fsr">${I("magnifying-glass-b", 16)}<input name="q" type="search" value="${esc(GS.q)}" placeholder="Search ${lib ? lib.items.length + " exercises" : "exercises"}" aria-label="Search exercises" enterkeyhint="search" autocomplete="off"></div>`
      + (lib ? chips(lib.muscles, "mus", GS.mus) + chips(lib.equips, "eq", GS.eq) : "")
      + `<div class="v2-glib" id="lifeGymLib">${libRows()}</div>` + shut("Close");
  }
  function libRows() {
    if (GS.fail) return "<p class=\"v2-none\">Couldn't load the library. Close it and try again.</p>";
    if (!G.lib) return '<p class="v2-none">Loading…</p>';
    const words = GS.q.toLowerCase().split(/\s+/).filter(Boolean);
    const all = (G.lib.items || []).filter(a => (!GS.mus || a.muscle === GS.mus) && (!GS.eq || a.equip === GS.eq)
      && words.every(w => String(a.title).toLowerCase().includes(w)));
    if (!all.length) return '<p class="v2-none">No exercise matches. Try fewer words.</p>';
    return `<ul class="v2-lst v2-libl">${all.slice(0, 40).map(a => libRow(a, GS.kind === "add" ? "addx" : "see")).join("")}</ul>`
      + (all.length > 40 ? `<p class="v2-hint">${all.length - 40} more: search or pick a muscle to narrow it down.</p>` : "");
  }
  function drawGs() {
    if (!live(GS.root) || !G.d) return;
    const a = document.activeElement, typing = !!(a && a.name === "q" && GS.root.contains(a));
    GS.root.dataset.kind = GS.kind;
    GS.root.innerHTML = GS.kind === "start" ? startHtml(G.d) : GS.kind === "add" || GS.kind === "lib" ? libHtml() : howHtml();
    const q = typing ? GS.root.querySelector('input[name="q"]') : null;
    if (q) { q.focus(); try { q.setSelectionRange(q.value.length, q.value.length); } catch (e) { /* a search box that has none */ } }
  }
  function loadHow() {
    const id = GS.id, root = GS.root;
    GS.how = null; GS.fail = false;
    return api("/api/gym/lib/" + encodeURIComponent(id)).then(h => { if (GS.root !== root || GS.id !== id) return; GS.how = h; drawGs(); })
      .catch(() => { if (GS.root !== root || GS.id !== id) return; GS.fail = true; drawGs(); });
  }
  function loadLib() {
    if (G.lib) return null;
    const root = GS.root;
    return api("/api/gym/lib").then(l => { G.lib = l; if (GS.root === root) drawGs(); })
      .catch(() => { if (GS.root === root) { GS.fail = true; drawGs(); } });
  }
  function openGs(kind, extra) {
    if (typeof sheet !== "function" || !G.d) return;
    Object.assign(GS, { kind, other: false, ex: -1, id: "", how: null, back: "", pick: "", q: "", mus: "", eq: "", busy: false, fail: false }, extra || {});
    sheet('<div class="v2-add v2-gs" id="lifeGymSheet"></div>', b => {
      GS.root = b.querySelector("#lifeGymSheet");
      wire(GS.root, { click: onGs, input: onGsInput });
      drawGs();
      if (kind === "how" || kind === "swap") loadHow();
      if (kind === "add" || kind === "lib") loadLib();
    });
  }
  const shutGs = () => { if (typeof closeSheet === "function") closeSheet(); };
  function startSheet() {
    const d = G.d, ses = d && d.session;
    if (!d) return null;
    if (ses && ses.status === "done") { say("Today's session is done already."); return null; }
    if (ses && (ses.visit || (ses.exercises || []).some(x => (x.done || []).length))) return gymDo("/api/gym/in", {}, "");
    return openGs("start");
  }
  const onGs = safe(e => {
    const b = e.target.closest("[data-g]");
    if (!b || !GS.root || !GS.root.contains(b)) return null;
    const g = b.dataset.g, ses = G.d && G.d.session;
    if (g === "shut") return shutGs();
    if (g === "other") { GS.other = !GS.other; return drawGs(); }
    if (g === "go") {
      const body = { mode: b.dataset.m };
      if (b.dataset.slot) body.slot = b.dataset.slot;
      const said = { short: "Short session: the first three exercises.", free: "Open session. Add exercises as you go.", repeat: "Same as last time." };
      shutGs();
      return gymDo("/api/gym/in", body, said[body.mode] || "");
    }
    if (g === "mus" || g === "eq") { GS[g] = b.dataset.v || ""; return drawGs(); }
    if (g === "see") { GS.back = GS.kind; GS.kind = "how"; GS.id = b.dataset.id || ""; drawGs(); return loadHow(); }
    if (g === "back") { GS.kind = GS.back || "lib"; GS.back = ""; GS.how = null; GS.fail = false; return drawGs(); }
    if (g === "swapgo") { GS.kind = "swap"; GS.pick = ""; return drawGs(); }
    if (g === "pick") { GS.pick = b.dataset.id || ""; return drawGs(); }
    if (g === "unpick") { GS.pick = ""; return drawGs(); }
    if (GS.busy || !ses) return null;
    if (g === "swapdo") {
      const ex = curEx(), keep = b.dataset.keep === "1";
      if (!ex || !GS.pick) return null;
      GS.busy = true; shutGs();
      return gymDo("/api/gym/swap", { plan_id: ses.id, ex: ex.i, lib: GS.pick, keep }, keep ? "Swapped. Your plan has it from now on." : "Swapped for today.",
        () => { delete G.v[ex.i]; return ex.i; });
    }
    if (g === "addx") {
      GS.busy = true; shutGs();
      return gymDo("/api/gym/add", { plan_id: ses.id, lib: b.dataset.id }, "", d2 => (d2.added == null ? null : Number(d2.added)));
    }
    return null;
  });
  const onGsInput = safe(e => {
    const t = e.target;
    if (!t || t.name !== "q" || !GS.root) return;
    GS.q = String(t.value || "").slice(0, 80);
    const box = GS.root.querySelector("#lifeGymLib");
    if (box) box.innerHTML = libRows();
  });

  const onGym = safe(e => {
    const b = e.target.closest("[data-g]"), d = G.d;
    if (!b) return;
    const act = b.dataset.g, ses = d && d.session;
    if (act === "reload") { G.box.innerHTML = WAIT; return loadGym(); }
    if (!d) return;
    if (act === "in") return startSheet();
    if (act === "lifts") return liftsSheet();
    if (act === "library") return openGs("lib");
    if (!ses) return;
    const i = cur(ses, G), ex = ses.exercises[i];
    const over = d2 => (d2.session && d2.session.status === "done" ? "Session done. It is in your journal too." : "");
    if (act === "ask") { G.ask = b.dataset.v || ""; drawGym(); }
    else if (act === "list") { G.list = !G.list; drawGym(); }
    else if (act === "ex") { G.ex = Number(b.dataset.i); G.list = false; G.more = null; drawGym(); }
    else if (act === "back" && i > 0) { G.ex = i - 1; G.more = null; drawGym(); }
    else if (act === "more" && ex) { G.ex = ex.i; G.more = ex.i; drawGym(); }
    else if (act === "adj" && ex) {
      const v = vals(ex, G), up = Number(b.dataset.d), f = b.dataset.f, m = G.v[ex.i] || (G.v[ex.i] = {});
      if (f === "kg") m.kg = clamp(Math.round((v.kg + up * 2.5) * 100) / 100, 0, 500);
      else m.reps = clamp(v.reps + up * (ex.unit === "reps" ? 1 : 5), 1, 600);
      const box = G.box && G.box.querySelector ? G.box.querySelector('.v2-num[data-f="' + f + '"]') : null;
      if (box) box.value = f === "kg" ? trim(m.kg) : m.reps; else drawGym();
    } else if (act === "set" && ex) {
      const v = vals(ex, G);
      soundOk();
      const p = gymDo("/api/gym/set", { plan_id: ses.id, ex: ex.i, reps: v.reps, kg: ex.unit === "reps" ? v.kg : null }, d2 => {
        delete G.v[ex.i];
        const e2 = d2.session && (d2.session.exercises || [])[ex.i], y = e2 && (e2.done || []).slice(-1)[0];
        return y && y.pr ? "New best: " + setTxt(y, e2.unit) : "";
      }, ex.i);
      return p && p.then(d2 => {
        const s2 = d2 && d2.session;
        if (s2 && s2.visit && Number(ex.rest) > 0 && (s2.exercises || []).some(x => !x.closed)) { restGo(Number(ex.rest), ex.i); drawGym(); }
      });
    } else if (act === "rest" && G.rest) {
      const dd = Number(b.dataset.d) || 0;
      if (!dd) { restStop(); drawGym(); return null; }
      G.rest.end = Math.max(Date.now(), G.rest.end + dd * 1000); G.rest.rang = false;
      G.rest.total = Math.max(G.rest.total, Math.ceil((G.rest.end - Date.now()) / 1000));
      restTick();
    } else if (act === "how" && ex && ex.lib) return openGs("how", { id: ex.lib, ex: ex.i });
    else if (act === "swap" && ex && ex.lib && !(ex.done || []).length) return openGs("swap", { id: ex.lib, ex: ex.i });
    else if (act === "add") return openGs("add");
    else if (act === "unset" && ex && (ex.done || []).length) {
      return gymDo("/api/gym/set/" + Number(ex.done[ex.done.length - 1].id) + "/undo", {}, "Taken back.", ex.i);
    } else if (act === "next" && ex) {
      return gymDo("/api/gym/done", { plan_id: ses.id, ex: ex.i }, d2 => { delete G.v[ex.i]; return over(d2); });
    } else if (act === "done" && ex) {
      const v = vals(ex, G);
      return gymDo("/api/gym/done", { plan_id: ses.id, ex: ex.i, reps: ex.target ? v.reps : 1, kg: null, sets: 1 }, d2 => { delete G.v[ex.i]; return over(d2); });
    } else if (act === "skip" && ex) return gymDo("/api/gym/skip", { plan_id: ses.id, ex: ex.i }, "");
    else if (act === "out") return gymDo("/api/gym/out", {}, d2 => (d2.session && d2.session.status === "done" ? "Session logged. It is in your journal too." : "Left. Nothing was logged."));
    else if (act === "plan") {
      const v = b.dataset.v;
      if (v === "done") return plan(ses.id, "done", { minutes: ses.minutes }, "Session logged. It is in your journal too.");
      if (v === "undo") return plan(ses.id, "undo", null, "Back to planned.");
      if (v === "skip") return plan(ses.id, "skip", null, "Skipped. The week shows it.");
      if (v === "move") return plan(ses.id, "move", null, "");
    }
  });
  const onGymInput = safe(e => {
    const t = e.target, ses = G.d && G.d.session;
    if (!t || !t.classList || !t.classList.contains("v2-num") || !ses) return;
    const ex = ses.exercises[cur(ses, G)], n = parseFloat(String(t.value).replace(",", "."));
    if (!ex || !isFinite(n)) return;
    const m = G.v[ex.i] || (G.v[ex.i] = {}), f = t.dataset.f;
    if (f === "kg") m.kg = clamp(Math.round(n * 100) / 100, 0, 500);
    else m.reps = clamp(Math.round(n), 1, 600);
  });
  function gymClock() {
    if (G.timer || typeof setInterval !== "function") return;
    G.timer = setInterval(safe(() => {
      const el = document.getElementById("lifeGymMin"), ses = G.d && G.d.session;
      if (el && ses && ses.visit && live(G.box)) el.textContent = inMin(ses.visit);
    }), 20000);
  }

  const A = { root: null, mode: "event", kind: "ate", rep: "once", q: "", draft: "", pick: {}, hours: 7, mood: 0,
              foods: null, by: {}, recent: [], stale: true, failed: false, busy: false };
  const REPS = [["once", "Once"], ["daily", "Daily"], ["weekdays", "Weekdays"], ["days:sat,sun", "Weekends"]];
  const EVENTS = ["ate", "water", "did", "felt", "sleep", "note"];
  const HINT = { did: "Walked 30 minutes", felt: "Calm, a bit sleepy", sleep: "How was it? (you can leave this empty)", note: "Anything worth keeping" };
  const WATER = [[0.25, "250 ml"], [0.5, "500 ml"], [0.75, "750 ml"], [1, "1 L"]];
  const picked = a => Object.keys(a.pick).filter(k => a.pick[k] > 0 && a.by[k]).map(k => ({ f: a.by[k], n: a.pick[k] }));
  const sum = (p, key) => p.reduce((t, x) => t + (Number(x.f[key]) || 0) * x.n, 0);
  function foodRows(a) {
    const F = a.foods;
    if (!F) return `<li class="v2-none">${a.failed ? "The food list didn't load. You can still type a meal and tap Log." : "Loading the food list…"}</li>`;
    const row = f => {
      const n = a.pick[f.key] || 0, key = esc(f.key);
      return `<li class="v2-fr${n ? " picked" : ""}"><button type="button" class="v2-fn" data-a="food" data-key="${key}" data-d="1"><b>${esc(f.name)}</b>`
        + `<small>${esc(f.serving)} · ${Number(f.kcal) || 0} kcal · ${trim(f.protein)} g protein</small></button><span class="v2-fq">`
        + (n ? `<button type="button" data-a="food" data-key="${key}" data-d="-1" aria-label="One less ${esc(f.name)}">${I("minus-b", 15)}</button><b>${n}</b>` : "")
        + `<button type="button" data-a="food" data-key="${key}" data-d="1" aria-label="Add ${esc(f.name)}">${I("plus-b", 15)}</button></span></li>`;
    };
    const q = String(a.q || "").trim().toLowerCase();
    if (q) {
      const named = f => String(f.name).toLowerCase().includes(q) || (f.aka || []).some(x => String(x).toLowerCase().includes(q));
      let hit = F.filter(named);
      hit.sort((x, y) => Number(String(y.name).toLowerCase().startsWith(q)) - Number(String(x.name).toLowerCase().startsWith(q)));
      if (!hit.length) hit = F.filter(f => String(f.cat).toLowerCase().includes(q));
      return hit.length ? hit.slice(0, 80).map(row).join("")
        : '<li class="v2-none">Not in the list. Tap Log to save it as typed, and Moo counts what she knows in it.</li>';
    }
    const top = (a.recent || []).map(k => a.by[k]).filter(Boolean);
    let h = top.length ? '<li class="v2-fc">You pick these most</li>' + top.map(row).join("") : "", c = null;
    F.forEach(f => { if (f.cat !== c) { c = f.cat; h += `<li class="v2-fc">${esc(c)}</li>`; } h += row(f); });
    return h;
  }
  function totHtml(a) {
    const p = picked(a);
    if (p.length) return `<b>${fmt(sum(p, "kcal"))} kcal · ${trim(sum(p, "protein"))} g protein</b><small>${esc(p.map(x => x.f.name + (x.n > 1 ? " ×" + x.n : "")).join(", "))}</small>`;
    return String(a.q || "").trim() ? "<b>Log it as typed</b><small>Moo works out the numbers</small>" : "<b>Nothing picked yet</b><small>Tap a food to add it</small>";
  }
  function addHtml(a) {
    const seg = '<div class="v2-seg2" role="group" aria-label="What to add">' + [["task", "Task", "goes to Today"], ["event", "Event", "goes to Journal"]].map(m =>
      `<button type="button" data-a="mode" data-v="${m[0]}" aria-pressed="${a.mode === m[0]}">${m[1]}<small>${m[2]}</small></button>`).join("") + "</div>";
    const at = note => `<label class="v2-at"><span>Time</span><input name="at" type="time"><small>${note}</small></label>`;
    if (a.mode === "task") {
      return seg + '<form class="v2-aform" data-a="task" autocomplete="off">'
        + `<div class="v2-line"><input name="title" value="${esc(a.draft)}" maxlength="200" placeholder="What needs doing?" aria-label="New task" enterkeyhint="done"><button type="submit">Add</button></div>`
        + '<div class="v2-reps" role="group" aria-label="Repeat">' + REPS.map(r => `<button type="button" data-a="rep" data-v="${r[0]}" aria-pressed="${a.rep === r[0]}">${r[1]}</button>`).join("") + "</div>"
        + at("if it has one") + '<p class="v2-hint">Shows in Today, with your Pulse to-dos.</p></form>';
    }
    const k = EVENTS.includes(a.kind) ? a.kind : "ate";
    let h = seg + '<div class="v2-kinds" role="group" aria-label="Kind of event">' + EVENTS.map(x =>
      `<button type="button" data-k="${x}" data-a="kind" data-v="${x}" aria-pressed="${k === x}">${I(KIND[x][1], 20)}${KIND[x][0]}</button>`).join("") + "</div>"
      + '<form class="v2-aform" data-a="log" autocomplete="off">';
    const now = at("now, unless you set one");
    if (k === "ate") {
      h += `<div class="v2-fsr">${I("magnifying-glass-b", 16)}<input name="q" type="search" value="${esc(a.q)}" placeholder="${a.foods ? "Search " + a.foods.length + " foods, or type a meal" : "Search foods, or type a meal"}" aria-label="Search foods, or type a meal" enterkeyhint="done"></div>`
        + `<ul class="v2-foods" id="lifeFoods">${foodRows(a)}</ul><div class="v2-totl"><div class="v2-tot" id="lifeTot">${totHtml(a)}</div><button type="submit">Log</button></div>${now}`;
    } else if (k === "water") {
      h += '<div class="v2-quick">' + WATER.map(w => `<button type="button" data-a="water" data-v="${w[0]}">${w[1]}</button>`).join("") + "</div>"
        + now + '<p class="v2-hint">One tap logs it, and Water on Today goes up.</p>';
    } else {
      if (k === "sleep") h += `<div class="v2-steps one"><div class="v2-step"><button type="button" data-a="hours" data-d="-1" aria-label="Less sleep">${I("minus-b", 18)}</button>`
        + `<span><b id="lifeHours">${trim(a.hours)}</b><small>hours</small></span><button type="button" data-a="hours" data-d="1" aria-label="More sleep">${I("plus-b", 18)}</button></div></div>`;
      if (k === "felt") h += '<div class="v2-moods" role="group" aria-label="How you feel, from 1 low to 5 great">' + [1, 2, 3, 4, 5].map(n =>
        `<button type="button" data-a="mood" data-v="${n}" aria-pressed="${a.mood === n}">${n}</button>`).join("") + "</div>";
      h += `<div class="v2-line"><input name="text" value="${esc(a.draft)}" maxlength="600" placeholder="${HINT[k]}" aria-label="${KIND[k][0]}" enterkeyhint="done"><button type="submit">Log</button></div>`
        + (["did","note"].includes(k)?dayField(a.eventDate)+at("optional for past days"):now) + `<p class="v2-hint">${k === "sleep" ? "Sleep on Today follows it." : k === "felt" ? "1 is low, 5 is great. Words alone are fine too." : "Leave the date blank for today or choose a past event."}</p>`;
    }
    return h + "</form>";
  }
  function drawAdd() {
    const r = A.root;
    if (!live(r)) return;
    r.dataset.mode = A.mode; r.dataset.kind = A.kind;
    r.innerHTML = addHtml(A);
  }
  function refreshFood(keep) {
    const r = A.root, fl = r && r.querySelector("#lifeFoods"), tt = r && r.querySelector("#lifeTot");
    if (!fl || !tt) return;
    const top = keep ? fl.scrollTop : 0;
    fl.innerHTML = foodRows(A); fl.scrollTop = top; tt.innerHTML = totHtml(A);
  }
  function focusMain() {
    if (!fine() || !live(A.root)) return;
    const f = A.root.querySelector('input:not([type="time"])');
    if (f) f.focus();
  }
  function loadFoods() {
    if (A.foods && !A.stale) return;
    A.stale = false;
    api("/api/foods").then(d => {
      A.foods = (d && d.foods) || []; A.recent = (d && d.recent) || []; A.by = {}; A.failed = false;
      A.foods.forEach(f => { A.by[f.key] = f; });
      if (live(A.root) && A.mode === "event" && A.kind === "ate") {
        const q = A.root.querySelector('input[name="q"]');
        if (q) q.placeholder = "Search " + A.foods.length + " foods, or type a meal";
        refreshFood(true);
      }
    }).catch(() => { A.stale = true; A.failed = !A.foods; refreshFood(true); });
  }
  function send(promise, okText, detail, plain) {
    A.busy = true;
    const origin=A.root;
    return promise.then(r => {
      if (origin===A.root && live(origin) && typeof closeSheet === "function") closeSheet();
      if(r?.queued) detail.queued=true;
      say(r?.queued?"Waiting for your PC. It will appear after sync.":okText);
      if (detail.kind === "ate") A.stale = true;
      changed(detail);
    }).catch(err => say(why(err, plain))).then(() => { A.busy = false; });
  }
  const logEvent = (body, okText, day="") => send(post("/api/journal", body), okText, { kind: body.kind, from: "add", day }, "Couldn't save that. Try again.");
  const press = (b, sel, on) => b.parentNode.querySelectorAll(sel).forEach(x => x.setAttribute("aria-pressed", String(x === b && on)));
  const onAdd = safe(e => {
    const b = e.target.closest("[data-a]");
    if (!b || b.tagName === "FORM") return;
    const act = b.dataset.a, v = b.dataset.v;
    if (act === "mode") { if (A.mode !== v) { A.mode = v; drawAdd(); focusMain(); } }
    else if (act === "kind") { if (A.kind !== v) { A.kind = v; drawAdd(); focusMain(); } }
    else if (act === "rep") { A.rep = v; press(b, '[data-a="rep"]', true); }
    else if (act === "mood") { A.mood = A.mood === Number(v) ? 0 : Number(v); press(b, '[data-a="mood"]', A.mood > 0); }
    else if (act === "hours") {
      A.hours = clamp(A.hours + 0.5 * Number(b.dataset.d), 0.5, 16);
      const out = A.root.querySelector("#lifeHours"); if (out) out.textContent = trim(A.hours);
    } else if (act === "food") {
      const k = b.dataset.key, n = clamp((A.pick[k] || 0) + Number(b.dataset.d), 0, 20);
      if (n) A.pick[k] = n; else delete A.pick[k];
      refreshFood(true);
    } else if (act === "water" && !A.busy) {
      const t = A.root.querySelector('input[name="at"]');
      return logEvent({ kind: "water", data: { liters: Number(v) }, at: t ? t.value : "" }, "Logged in your journal. Water updated.");
    }
  });
  const onAddInput = safe(e => {
    const t = e.target;
    if (t.name === "q") { A.q = t.value; refreshFood(false); }
    else if (t.name === "title" || t.name === "text") A.draft = t.value;
    else if (t.name === "entryDay") A.eventDate=t.value;
  });
  const onAddSubmit = safe(e => {
    const f = e.target;
    if (!f || f.tagName !== "FORM") return;
    e.preventDefault();
    if (A.busy) return;
    const val = n => (f.elements[n] ? f.elements[n].value.trim() : ""), at = val("at");
    const need = (n, text) => { if (f.elements[n]) f.elements[n].focus(); if (text) say(text); };
    if (f.dataset.a === "task") {
      const title = val("title");
      if (!title) { need("title"); return; }
      return send(post("/api/tasks", { title, repeat: A.rep, at }), "Added to Today's tasks.", { kind: "task", from: "add" }, "Couldn't add it. Try again.");
    }
    const k = A.kind;
    if (k === "ate") {
      const p = picked(A), q = A.q.trim();
      if (p.length) return logEvent({ kind: "ate", data: { items: p.map(x => ({ food: x.f.key, qty: x.n })) }, at }, "Logged in your journal. Energy and protein updated.");
      if (!q) { need("q", "Pick a food, or type what you ate."); return; }
      return logEvent({ kind: "ate", text: q, at }, "Logged in your journal. Energy and protein updated.");
    }
    const text = val("text");
    if (k === "sleep") return logEvent({ kind: "sleep", text, data: { hours: A.hours }, at }, "Logged in your journal. Sleep updated.");
    if (k === "felt") {
      if (!text && !A.mood) { need("text", "A few words, or tap how you feel."); return; }
      return logEvent({ kind: "felt", text, data: A.mood ? { mood: A.mood } : {}, at }, "Saved in your journal.");
    }
    if (!text) { need("text"); return; }
    const day=val("entryDay");
    return logEvent({ kind:k, text, at:dayAt(day,at) }, "Saved in your journal.",day);
  });
  const onAddDown = safe(e => { if (e.target.closest && e.target.closest(".v2-fq button, .v2-fn")) e.preventDefault(); });

  function add(mode) {
    try {
      if (typeof sheet !== "function") return true;
      A.mode = mode === "task" ? "task" : "event";
      A.eventDate="";
      A.rep = "once"; A.q = ""; A.draft = ""; A.pick = {}; A.hours = 7; A.mood = 0; A.busy = false;
      sheet('<div class="v2-add" id="lifeAdd"></div>', b => {
        A.root = b.querySelector("#lifeAdd");
        wire(A.root, { click: onAdd, input: onAddInput, submit: onAddSubmit, mousedown: onAddDown });
        drawAdd();
        loadFoods();
      });
    } catch (x) { oops(x); }
    return true;
  }
  function page(tab, box) {
    try {
      if (!box || (tab !== "journal" && tab !== "gym")) return true;
      if (tab === "journal") {
        J.box = box; J.open = J.edit = ""; J.busy = false;
        const cal=J.cal={mode:"year",today:ordinal(localDay()),focus:"",birth:"",selected:"",counts:new Map(),seq:0,listSeq:0,detailSeq:0};
        wire(box, { click: onJournal, submit: onJournalSave });
        box.innerHTML='<button type="button" class="jd-jump" data-jd="jump"><span aria-hidden="true"></span>Your days <b aria-hidden="true">↓</b></button>'
          +'<div class="v2-stack jd-list">'+WAIT+'</div><section class="v2-card jd-map" aria-label="Your days"></section>';
        if(J.d)drawJournal();
        calendarDraw(cal);
        refreshJournal();
      } else {
        G.box = box; G.ex = null; G.v = {}; G.ask = ""; G.list = false; G.busy = false;
        wire(box, { click: onGym, input: onGymInput });
        gymClock();
        if (G.d) drawGym(); else box.innerHTML = WAIT;
        loadGym();
      }
    } catch (x) { oops(x); }
    return true;
  }
  if (typeof window.addEventListener === "function") window.addEventListener("moo:life", safe(e => {
    const from = e.detail && e.detail.from;
    if (from !== "journal" && live(J.box)){
      const d=e.detail?.day, cal=J.cal;
      if(d && !e.detail.queued && cal){
        cal.mode="month";cal.selected=cal.focus=d;cal.decade=null;
        return refreshJournal().then(()=>{if(J.cal===cal && live(J.box) && cal.selected===d)jump(J.box.querySelector(".jd-map"));});
      }
      return refreshJournal();
    }
  }));

  window.MooLife = { page, add, checkIn, KIND, entryHtml, daysHtml, gymHtml, gymKick, foodRows, totHtml, addHtml };
})();
