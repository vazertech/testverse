"use strict";
(function(){
  const NAMES=["moo","music","controls","pc","day"],LABELS=["Moo","Now playing","Controls","Workstation","Today"];
  const SMIN=.46,ZMAX=2.6,GAP=28,TOP=16,EDGE=.07,SLOP=12,IDLE_HOME=180000;

  const fold=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-़ͯ]/g,"").replace(/ँ/g,"ं")
    .replace(/[०-९]/g,d=>String(d.charCodeAt(0)-0x966)).normalize("NFC");
  const words=s=>fold(s).replace(/['‘’`´]/g,"").replace(/[^a-z0-9ऀ-ॣ॰-ॿ]+/gu," ").trim();
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const A=list=>"(?:"+[...new Set(list.split("|").map(s=>words(s)).filter(Boolean))].sort((a,b)=>b.length-a.length).map(esc).join("|")+")";
  const NUMS={ten:10,twenty:20,"twenty five":25,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,"seventy five":75,eighty:80,
    ninety:90,hundred:100,"one hundred":100,zero:0,full:100,max:100,maximum:100,half:50,das:10,bees:20,bis:20,pachees:25,
    pachchis:25,tees:30,chalees:40,chalis:40,pachas:50,pachaas:50,saath:60,sath:60,sattar:70,assi:80,nabbe:90,sau:100,
    poora:100,pura:100,aadha:50,adha:50,"दस":10,"बीस":20,"पच्चीस":25,"तीस":30,"चालीस":40,"पचास":50,"साठ":60,"सत्तर":70,
    "पचहत्तर":75,"अस्सी":80,"नब्बे":90,"सौ":100,"पूरा":100,"फुल":100,"मैक्स":100,"आधा":50,"हाफ":50,"जीरो":0};
  const NUM=Object.fromEntries(Object.entries(NUMS).map(([k,v])=>[words(k),v]));
  const G={
    v:A("volume|vol|awaaz|awaz|aawaz|aawaaz|avaaz|avaz|sound|वॉल्यूम|वोल्यूम|वॉल्युम|वाल्यूम|वॉल्यूम|आवाज|साउंड"),
    up:A("up|badhao|badha do|badhaao|badhado|barhao|bada do|tez karo|tez kar do|tez|zyada karo|jyada karo|zyada|jyada|increase karo|"+
      "increase|raise|बढाओ|बढा दो|बढादो|बढ़ाओ|तेज करो|तेज कर दो|तेज|ज्यादा करो|ज्यादा|अप|इनक्रीज करो|इनक्रीज"),
    down:A("down|kam karo|kam kar do|kam|ghatao|ghata do|dheere karo|dhire karo|dheere|dhire|halka karo|decrease|lower|reduce|"+
      "कम करो|कम कर दो|कम|घटाओ|घटा दो|धीरे करो|धीरे|हल्का करो|डाउन|डिक्रीज करो"),
    bit:A("thoda|thodi|thora|zara|jara|a bit|a little|little|bit|थोडा|थोडी|जरा|बहुत|bahut|a lot|zyada"),
    off:A("off|off karo|off kar do|band|band karo|band kar do|बंद|बंद करो|बंद कर दो|ऑफ|ओफ|ऑफ करो|ऑफ कर दो"),
    on:A("on|on karo|on kar do|chalu|chaalu|chalu karo|chalu kar do|kholo|khol do|चालू|चालू करो|चालू कर दो|ऑन|ओन|ऑन करो|ऑन कर दो|खोलो|खोल दो"),
    mute:A("mute|mute karo|mute kar do|म्यूट|म्यूट करो|म्यूट कर दो"),
    unmute:A("unmute|un mute|unmute karo|अनम्यूट|अन म्यूट|अनम्यूट करो"),
    mic:A("mic|mike|microphone|माइक|माईक|मायक|माइक्रोफोन"),
    pct:A("percent|per cent|pratishat|%|प्रतिशत|परसेंट|पर्सेंट"),
    song:A("song|songs|track|music|gaana|gana|gaane|gane|geet|सॉन्ग|सोंग|गाना|गाने|गीत|ट्रैक|म्यूजिक|मुजिक|संगीत"),
    next:A("next|agla|agle|aglaa|skip|नेक्स्ट|अगला|अगले|स्किप"),
    prev:A("previous|prev|pichla|pichhla|pichle|पिछला|पिछले|प्रीवियस"),
    page:A("page|screen|view|tab|card|पेज|स्क्रीन|व्यू|टैब"),
    pause:A("pause|stop|stop playing|roko|rok do|ruko|band karo|band kar do|band|पॉज|पोज|स्टॉप|रोको|रोक दो|रुको|बंद करो|बंद कर दो|बंद"),
    play:A("play|play karo|play kar do|resume|chalao|chala do|bajao|baja do|lagao|laga do|sunao|suna do|"+
      "प्ले|प्ले करो|प्ले कर दो|रिज्यूम|चलाओ|चला दो|बजाओ|बजा दो|लगाओ|लगा दो|सुनाओ|सुना दो"),
    playonly:A("play|play karo|play kar do|resume|resume karo|प्ले|प्ले करो|प्ले कर दो|रिज्यूम|रिज्यूम करो"),
    shuf:A("shuffle|शफल"),
    rep:A("repeat|loop|रिपीट|लूप"),
    pc:A("pc|computer|laptop|system|desktop|पीसी|कंप्यूटर|कम्प्यूटर|लैपटॉप|सिस्टम|डेस्कटॉप"),
    mon:A("monitor|monitors|display|displays|pc screen|pc ki screen|computer screen|मॉनिटर|मोनिटर|डिस्प्ले|पीसी स्क्रीन|पीसी की स्क्रीन|कंप्यूटर स्क्रीन"),
    open:A("open|launch|start|run|ओपन|लॉन्च|स्टार्ट"),
    openv:A("kholo|khol do|open karo|open kar do|open|chalao|chala do|start karo|launch karo|खोलो|खोल दो|ओपन करो|ओपन कर दो|ओपन|चलाओ|चला दो|स्टार्ट करो|लॉन्च करो"),
    show:A("show|show me|open|display|pull up|bring up|go to|switch to|take me to|शो|ओपन"),
    showv:A("dikhao|dikha do|dikhado|kholo|khol do|pe jao|par jao|pe chalo|दिखाओ|दिखा दो|दिखादो|खोलो|खोल दो|पे जाओ|पर जाओ|पे चलो|ओपन करो"),
    back:A("back|go back|go home|home|wapas|wapas aao|wapas jao|wapas aa jao|back to you|back to moo|back to momo|back to your face|"+
      "close|close this|close it|band karo|वापस|वापस आओ|वापस जाओ|वापस आ जाओ|बंद करो|बैक|गो बैक|क्लोज|होम")
  };
  const TARGETS={
    music:"music|music player|player|now playing|song|songs|gaana|gaane|म्यूजिक|म्यूजिक प्लेयर|प्लेयर|गाना|गाने|नाउ प्लेइंग",
    controls:"controls|control|control panel|buttons|कंट्रोल्स|कंट्रोल|कंट्रोल पैनल",
    pc:"workstation|work station|pc|pc stats|stats|computer|system|cpu|gpu|ram|usage|pc usage|performance|वर्कस्टेशन|वर्क स्टेशन|"+
      "पीसी|पीसी स्टैट्स|स्टैट्स|कंप्यूटर|सिस्टम|सीपीयू|जीपीयू|रैम",
    day:"today|my day|day|activity|activities|my activity|screen time|timeline|time log|work log|aaj ka din|aaj ka time|"+
      "aaj ka kaam|mera din|din ka hisaab|एक्टिविटी|आज का दिन|स्क्रीन टाइम|आज का टाइम|आज का काम|मेरा दिन|टाइमलाइन",
    moo:"your face|face|yourself|you|tumhara chehra|apna chehra|चेहरा|अपना चेहरा|तुम्हारा चेहरा|तुम्हें|तुम्हे|खुद को"
  };
  const TARGET_OF={};for(const [view,list] of Object.entries(TARGETS))for(const w of list.split("|"))TARGET_OF[words(w)]=view;
  G.tgt=A(Object.values(TARGETS).join("|"));
  G.num="(?:\\d{1,3}|"+A(Object.keys(NUMS).join("|")).slice(3);
  const FILL=new Set(("please pls plz momo moo mu hey hi ok okay acha achha accha chalo na zara jara thoda thodi bit little a an the my "+
    "me to can could would will you just now abhi i want wanna need it this that ye yeh isko ise iska karo kar do de dena dijiye kardo "+
    "karna hai hain ho di bhi ki ke ka ko se pe par mera meri mere mujhe for us pc again some something koi kuch ji please jaldi "+
    "प्लीज मोमो मू हे ओके अच्छा चलो ना जरा थोडा थोडी अभी ये यह इसको इसे इसका करो कर दो दे दीजिए करना है हैं हो भी की के का को से "+
    "पे पर मेरा मेरी मेरे मुझे तो जी कोई कुछ जल्दी पीसी").split(" ").map(words).filter(Boolean));
  const OFF_RE=new RegExp("(?:^| )"+G.off+"(?= |$)|(?:^| )(?:stop|no|बंद)(?= |$)","u");
  const num=w=>{const t=words(w);return /^\d+$/.test(t)?Math.min(100,Number(t)):NUM[t];};
  const RULES=[];
  const rule=(strong,src,make,when)=>RULES.push({strong,re:new RegExp("(?:^| )(?:"+src+")(?= |$)","u"),make,when});
  const BITS=m=>new RegExp("(?:^| )"+G.bit+"(?= |$)","u").test(m[0])?5:10;
  rule(true,"zoom out|show all|show everything|all pages|all screens|all views|overview|sab dikhao|sab kuch dikhao|saare pages|जूम आउट|सब दिखाओ|सब कुछ दिखाओ|सारे पेज",()=>({nav:"out"}));
  rule(true,"zoom in|जूम इन",()=>({nav:"in"}));
  rule(true,`${G.next} ${G.page}`,()=>({nav:"next"}));
  rule(true,`${G.prev} ${G.page}`,()=>({nav:"prev"}));
  rule(false,G.back,()=>({nav:"moo"}),o=>o.away);
  rule(true,`(?:${G.mute}|turn off|switch off)(?: the| my| pc| पीसी)? ${G.mic}|${G.mic}(?: ko| को)? (?:${G.off}|${G.mute})`,()=>({id:"mic.mute",value:true}));
  rule(true,`(?:${G.unmute}|turn on|switch on)(?: the| my| pc| पीसी)? ${G.mic}|${G.mic}(?: ko| को)? (?:${G.on}|${G.unmute})`,()=>({id:"mic.mute",value:false}));
  rule(true,`(?:set |make |turn |put )?(?:the )?${G.v}(?: ko| to| at| on| par| pe| को| पर| पे)? (${G.num})(?: ${G.pct})?`,m=>({id:"vol.set",value:num(m[1])}));
  rule(true,`(${G.num})(?: ${G.pct})? (?:pe |par |पे |पर )?${G.v}`,m=>({id:"vol.set",value:num(m[1])}));
  rule(true,`${G.v}(?: ko| को)?(?: ${G.bit})? ${G.up}|(?:turn up|increase|raise)(?: the)? ${G.v}|turn it up`,m=>({id:"vol.up",value:BITS(m)}));
  rule(false,`(?:${G.bit} )?(?:louder|tez karo|tez|तेज करो|तेज)`,m=>({id:"vol.up",value:BITS(m)}));
  rule(true,`${G.v}(?: ko| को)?(?: ${G.bit})? ${G.down}|(?:turn down|decrease|lower|reduce)(?: the)? ${G.v}|turn it down`,m=>({id:"vol.down",value:BITS(m)}));
  rule(false,`(?:${G.bit} )?(?:quieter|softer|dheere karo|dheere|धीरे करो|धीरे)`,m=>({id:"vol.down",value:BITS(m)}));
  rule(true,`${G.unmute}(?: the| my)? (?:${G.v}|speakers?|speaker|pc|पीसी)|${G.v}(?: ko| को)? (?:${G.on}|${G.unmute})|turn on the (?:sound|speakers|speaker)`,()=>({id:"vol.mute",value:false}));
  rule(false,G.unmute,()=>({id:"vol.mute",value:false}));
  rule(true,`${G.mute}(?: the| my)? (?:${G.v}|speakers|speaker|pc|पीसी|everything|sab|सब)|${G.v}(?: ko| को)? (?:${G.off}|${G.mute})|turn off the (?:sound|speakers|speaker)`,()=>({id:"vol.mute",value:true}));
  rule(false,`${G.mute}|silence`,()=>({id:"vol.mute",value:true}));
  rule(true,`(?:${G.pause})(?: the| this| ye| यह| ये)? ${G.song}|${G.song}(?: ko| को)? (?:${G.pause})`,()=>({id:"media.pause"}));
  rule(false,"pause|पॉज|पोज",()=>({id:"media.pause"}));
  rule(true,`skip(?: this| the| ye)? ${G.song}|${G.song} (?:badlo|badal do|change karo|बदलो|बदल दो|चेंज करो)|change(?: the| this)? ${G.song}|`+
    `(?:play|chalao|lagao|bajao)(?: the)? ${G.next} ${G.song}|${G.next} ${G.song} (?:${G.play})`,()=>({id:"media.next"}));
  rule(false,`${G.next}(?: ${G.song})?`,()=>({id:"media.next"}));
  rule(true,`(?:play|chalao|lagao|bajao)(?: the)? (?:${G.prev}|last) ${G.song}|${G.prev} ${G.song} (?:${G.play})|go back (?:a|one) ${G.song}`,()=>({id:"media.prev"}));
  rule(false,`${G.prev}(?: ${G.song})?|(?:last|back) ${G.song}`,()=>({id:"media.prev"}));
  rule(true,`(?:turn |switch )?(?:on |off )?(?:the )?${G.shuf}(?: mode)?(?: (?:${G.on}|${G.off}))?`,m=>({id:"media.shuffle",value:!OFF_RE.test(m[0])}));
  rule(true,`(?:${G.off}|stop|no) ${G.rep}(?:ing)?|${G.rep}(?: mode)? (?:${G.off})`,()=>({id:"media.repeat",value:"off"}));
  rule(true,`${G.rep}(?: the| my)? (?:all|everything|playlist|album|sab|सब|प्लेलिस्ट|पूरी प्लेलिस्ट)`,()=>({id:"media.repeat",value:"all"}));
  rule(true,`${G.rep}(?: this| the| ye| यह| ये)? (?:${G.song}|one|ek|एक)|(?:put |keep )?(?:it |this |ye )?on ${G.rep}|${G.song}(?: ko| को)? ${G.rep}(?: karo| pe daalo| करो| पे डालो)?`,()=>({id:"media.repeat",value:"track"}));
  rule(true,`lock(?: the| my)? (?:${G.pc}|screen|स्क्रीन)|${G.pc}(?: ko| को)? (?:lock|लॉक)`,()=>({id:"pc.lock"}));
  rule(true,`(?:sleep|suspend)(?: the| my)? ${G.pc}(?: now)?|put(?: the| my)? ${G.pc} to sleep|${G.pc}(?: ko| को)? `+
    `(?:sleep|suspend|स्लीप)(?: mode| मोड)?(?: (?:karo|kar do|pe daalo|par daalo|me daalo|करो|कर दो|पे डालो|में डालो))?|`+
    `${G.pc}(?: ko| को)? (?:sula do|sulao|सुला दो|सुलाओ)`,()=>({id:"pc.sleep"}));
  rule(true,`(?:turn|switch|put) off(?: the| my)? ${G.mon}|${G.mon}(?: ko| को)? (?:${G.off}|sleep)|sleep(?: the)? ${G.mon}`,()=>({id:"pc.screen"}));
  rule(true,`(?:${G.show})(?: the| my| me the| me)? (${G.tgt})(?: ${G.page})?|(${G.tgt})(?: ${G.page})?(?: ko| को)? (?:${G.showv})`,
    m=>({nav:TARGET_OF[words(m[1]||m[2])]||"music"}));
  rule(false,`(?:whats|what is) playing|what song is (?:this|playing)|which song is (?:this|playing)|(?:kaunsa|konsa|kaun sa|kon sa|कौनसा|कौन सा|कोनसा) ${G.song}(?: hai| है)?(?: (?:chal|baj|चल|बज) (?:raha|रहा)(?: hai| है)?)?`,()=>({nav:"music",tell:true}));
  rule(false,`(?:${G.play})(?: (?:the|some|koi|कोई|kuch|कुछ))? ${G.song}|${G.song}(?: ko| को)? (?:${G.play})|${G.playonly}`,()=>({id:"media.play"}));
  const PLAY_HEAD=new RegExp("^(?:play|put on|प्ले) (.+)$","u");
  const PLAY_TAIL=new RegExp("^(.+) "+G.play+"$","u");
  const NOT_MUSIC=new RegExp("(?:^| )"+A("cricket|football|game|games|khel|खेल|गेम|क्रिकेट|chess|ludo|bgmi|pubg|with|saath|साथ|role|"+
    "video|videos|movie|film|फिल्म|मूवी|वीडियो|youtube|यूट्यूब|ac|fan|light|lights|tv|पंखा|लाइट|एसी|टीवी|alarm|timer|अलार्म")+"(?= |$)","u");
  const HINTS={"mic.mute:true":"PC mic muted","mic.mute:false":"PC mic on","vol.up":"Volume up","vol.down":"Volume down",
    "vol.mute:true":"PC sound muted","vol.mute:false":"PC sound on","media.pause":"Paused","media.play":"Playing",
    "media.next":"Next song","media.prev":"Previous song","media.shuffle:true":"Shuffle on","media.shuffle:false":"Shuffle off",
    "media.repeat:off":"Repeat off","media.repeat:all":"Repeating the playlist","media.repeat:track":"Repeating this song",
    "pc.lock":"PC locked","pc.screen":"Monitors off","pc.sleep":"Workstation sleeps in 5 s"};
  const CANCEL=new RegExp("^(?:"+A("cancel|cancel it|cancel karo|cancel kar do|stop|stop it|no|nahi|nahin|na|wait|ruko|"+
    "ruk jao|mat karo|mat sulao|dont|do not|dont sleep|रुको|रुक जाओ|मत करो|मत सुलाओ|नहीं|ना|कैंसल|कैंसल करो")+")(?: .*)?$","u");

  function ask(text,o={}){
    const w=words(text);
    if(o.sleeping&&w&&CANCEL.test(w))return {id:"pc.sleep.cancel",only:true,hint:"Sleep cancelled"};
    if(!w||w.split(" ").length>14)return null;
    const padded=" "+w+" ";
    const apps=(o.apps||[]).flatMap(a=>[a.name,...(a.say||[])].map(s=>[words(s),a])).filter(([s])=>s);
    const tryRule=(r,extra)=>{
      if(r.when&&!r.when(o))return null;
      const m=padded.match(r.re);if(!m)return null;
      const rest=padded.replace(m[0]," ").trim().split(" ").filter(x=>x&&!FILL.has(x));
      const only=!rest.length;
      if(!r.strong&&!only)return null;
      const cmd=r.make(m,extra);if(!cmd)return null;
      return {...cmd,only};
    };
    let cmd=null;
    for(const r of RULES){
      if(!cmd&&apps.length&&r===RULES[APP_AT]){
        const names=A(apps.map(([s])=>s).join("|"));
        const re=new RegExp("(?:^| )(?:(?:"+G.open+") ("+names+")|("+names+")(?: app| ऐप)? (?:"+G.openv+"))(?= |$)","u");
        cmd=tryRule({strong:true,re,make:m=>{const said=words(m[1]||m[2]);const app=(apps.find(([s])=>s===said)||[])[1];return app?{id:"app.open",value:app.id,app:app.name}:null;}});
      }
      if(!cmd)cmd=tryRule(r);
      if(cmd)break;
    }
    if(!cmd){
      const core=w.split(" ");while(core.length&&FILL.has(core[0]))core.shift();while(core.length&&FILL.has(core[core.length-1]))core.pop();
      const line=core.join(" "),m=line.match(PLAY_HEAD)||line.match(PLAY_TAIL);
      const query=m?m[1].trim():"";
      if(query&&query.split(" ").length<=8&&!NOT_MUSIC.test(" "+query+" ")&&query.split(" ").some(x=>!FILL.has(x)))cmd={nav:"music",play:query,only:false};
    }
    if(!cmd)return null;
    const key=cmd.id?cmd.id+(cmd.value===true||cmd.value===false||typeof cmd.value==="string"&&cmd.id!=="app.open"?":"+cmd.value:""):"";
    cmd.hint=cmd.id==="vol.set"?"Volume "+cmd.value+"%":cmd.id==="app.open"?"Opening "+cmd.app:HINTS[key]||"";
    return cmd;
  }
  const APP_AT=RULES.findIndex(r=>r.re.source.includes(G.showv));

  const P={play:"M8 5v14l11-7z",pause:"M6 19h4V5H6v14zm8-14v14h4V5h-4z",next:"M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z",
    prev:"M6 6h2v12H6zm3.5 6l8.5 6V6z",
    shuffle:"M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",
    repeat:"M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z",
    repeatOne:"M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z",
    vol:"M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
    volOff:"M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z",
    mic:"M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z",
    micOff:"M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.09.9-3.28zm-4.02.17c0-.06.02-.11.02-.17V5c0-1.66-1.34-3-3-3S9 3.34 9 5v.18l5.98 5.99zM4.27 3L3 4.27l6.01 6.01V11c0 1.66 1.33 3 2.99 3 .22 0 .44-.03.65-.08l1.66 1.66c-.71.33-1.5.52-2.31.52-2.76 0-5.3-2.1-5.3-5.1H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c.91-.13 1.77-.45 2.54-.9L19.73 21 21 19.73 4.27 3z",
    lock:"M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",
    monitor:"M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z",
    moon:"M12.3 2a9.9 9.9 0 0 0-1.3 4.9 9.9 9.9 0 0 0 9.9 9.9c.4 0 .7 0 1.1-.1A10 10 0 1 1 12.3 2z",
    note:"M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z",
    minus:"M19 13H5v-2h14v2z",plus:"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"};
  const svg=(name,size=24)=>`<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="${P[name]}"/></svg>`;
  const slider=(k,label)=>`<div class="dk-slider" data-k="${k}" data-deck-nodrag role="slider" aria-label="${label}" aria-valuemin="0" aria-valuemax="100"><i class="fill"></i><i class="knob"></i></div>`;
  const moo=`<button class="dk-moo" aria-label="Back to Moo"><i class="dk-moo-dot"></i>Moo</button>`;
  const DAY_COLORS=["#1ed760","#4b9fff","#ff7a45","#c77dff","#ffd166","#ef476f","#06d6a0","#9aa0a6"];
  const dur=s=>{const m=Math.round((s||0)/60);return m<60?m+"m":Math.floor(m/60)+"h "+String(m%60).padStart(2,"0")+"m";};
  const hourName=h=>h===0?"12a":h<12?h+"a":h===12?"12p":(h-12)+"p";
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
  const TILE_COLORS=["#e13300","#1e3264","#8d67ab","#0d73ec","#af2896","#148a08","#ba5d07","#503750","#e8115b","#27856a"];
  const time=s=>{s=Math.max(0,Math.floor(Number(s)||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};
  const gb=b=>(b/1073741824).toFixed(b>=10737418240?0:1);
  const pctOf=(a,b)=>a!=null&&b?Math.round(100*a/b):null;

  class Deck{
    constructor(o){
      this.o=o;this.face=o.face;this.n=NAMES.length;this.c=0;this.t=0;this.anim=0;this.view="moo";this.off=false;
      this.fz=1;this.fx=0;this.fy=0;this.raf=0;
      this.pointers=new Map();this.mode=null;this.start=null;this.pinch=null;this.suppress=0;this.lastTouch=Date.now();
      this.st=null;this.apps=[];this.slide=null;this.holdVol=0;this.artKey=undefined;this.pos=null;this.polling=false;
      this.spark={cpu:[],ram:[],gpu:[],vram:[]};this.appsKey="";
      this.build();this.bind();this.layout();this.poll(true);
      setInterval(()=>this.tick(),500);
    }
    build(){
      const root=this.root=document.createElement("div");root.id="deck";
      root.innerHTML=`
<section class="deck-view dk-music is-empty" data-view="music" aria-label="Now playing">${moo}
  <div class="dk-art">${svg("note",64)}<img alt=""></div>
  <div class="dk-info">
    <div class="dk-eyebrow"><span class="dk-eq"><i></i><i></i><i></i></span><span class="dk-src">Nothing playing</span></div>
    <div class="dk-title">Nothing playing</div>
    <div class="dk-artist">Say “Momo, play …” or tap play</div>
    <div class="dk-progress"><span class="dk-time dk-pos">0:00</span>${slider("seek","Song position")}<span class="dk-time dk-dur">0:00</span></div>
    <div class="dk-transport">
      <button class="dk-ib" data-act="media.shuffle" aria-label="Shuffle">${svg("shuffle")}</button>
      <button class="dk-ib" data-act="media.prev" aria-label="Previous">${svg("prev",30)}</button>
      <button class="dk-play" data-act="media.toggle" aria-label="Play">${svg("play",32)}</button>
      <button class="dk-ib" data-act="media.next" aria-label="Next">${svg("next",30)}</button>
      <button class="dk-ib" data-act="media.repeat" aria-label="Repeat">${svg("repeat")}</button>
    </div>
    <div class="dk-volrow"><button class="dk-ib dk-volbtn" data-act="vol.mute" aria-label="Mute the PC">${svg("vol",20)}</button>${slider("vol","PC volume")}<span class="dk-volnum">–</span></div>
  </div>
</section>
<section class="deck-view dk-controls" data-view="controls" aria-label="Controls">${moo}
  <div class="dk-head"><h2>Controls</h2></div>
  <div class="dk-left">
    <div class="dk-toggles">
      <button class="dk-toggle dk-mic" data-act="mic.mute"><span class="dk-ticon">${svg("mic",26)}</span><span><span class="dk-tname">Mic</span><br><span class="dk-tstate">–</span></span></button>
      <button class="dk-toggle dk-sound" data-act="vol.mute"><span class="dk-ticon">${svg("vol",26)}</span><span><span class="dk-tname">Sound</span><br><span class="dk-tstate">–</span></span></button>
    </div>
    <div class="dk-card"><button class="dk-ib" data-act="vol.down" aria-label="Quieter">${svg("minus",20)}</button>${slider("vol","PC volume")}<button class="dk-ib" data-act="vol.up" aria-label="Louder">${svg("plus",20)}</button></div>
  </div>
  <div class="dk-right">
    <div class="dk-apps"></div>
    <div class="dk-pills"><button class="dk-pill" data-act="pc.lock">${svg("lock",17)}Lock PC</button><button class="dk-pill" data-act="pc.screen">${svg("monitor",17)}Monitors off</button><button class="dk-pill" data-act="pc.sleep">${svg("moon",17)}Sleep</button></div>
  </div>
  <div class="dk-mini" data-go="music">
    <div class="dk-mini-art">${svg("note",22)}<img alt=""></div>
    <div class="dk-mini-text"><b>Nothing playing</b><small>Tap to open the player</small></div>
    <button class="dk-ib" data-act="media.prev" aria-label="Previous">${svg("prev",24)}</button>
    <button class="dk-ib dk-mini-play" data-act="media.toggle" aria-label="Play">${svg("play",28)}</button>
    <button class="dk-ib" data-act="media.next" aria-label="Next">${svg("next",24)}</button>
    <div class="dk-mini-bar"><i></i></div>
  </div>
</section>
<section class="deck-view dk-pc" data-view="pc" aria-label="Workstation">${moo}
  <div class="dk-head"><h2>Workstation</h2></div>
  <div class="dk-tiles">${["cpu:CPU","ram:Memory","gpu:GPU","vram:Video memory"].map(x=>{const [k,name]=x.split(":");
    return `<div class="dk-tile" data-k="${k}"><svg class="spark" viewBox="0 0 59 100" preserveAspectRatio="none" aria-hidden="true"><path d=""/></svg><span class="k">${name}</span><span class="v">–</span><span class="s"></span></div>`;}).join("")}</div>
</section>
<section class="deck-view dk-day" data-view="day" aria-label="Today">${moo}
  <div class="dk-head"><h2>Today</h2><span class="dk-daytotal"></span><span class="dk-now"></span></div>
  <div class="dk-daybody">
    <div class="dk-chart"><div class="dk-hours" aria-label="Active time by hour"></div><div class="dk-hticks"></div>
      <div class="dk-dayfoot"><span class="dk-dayrest"></span><button class="dk-pill dk-pause" data-act="activity.pause">Pause</button></div></div>
    <ol class="dk-applist" aria-label="Apps today"></ol>
  </div>
  <div class="dk-dayempty">Nothing counted yet today.<small></small></div>
</section>
<div class="dk-dots">${NAMES.map(()=>"<i></i>").join("")}</div>
${LABELS.map(l=>`<span class="dk-label">${l}</span>`).join("")}`;
      document.body.appendChild(root);
      this.views=[this.face,...root.querySelectorAll(".deck-view")];
      this.labels=[...root.querySelectorAll(".dk-label")];this.dots=root.querySelector(".dk-dots");
      this.q=sel=>root.querySelector(sel);this.qa=sel=>[...root.querySelectorAll(sel)];
      for(const img of this.qa(".dk-art img,.dk-mini-art img")){img.addEventListener("error",()=>img.classList.remove("on"));}
      this.q(".dk-art img").addEventListener("load",e=>{this.qa(".dk-art img,.dk-mini-art img").forEach(i=>i.classList.add("on"));this.tint(e.target);});
      this.qa(".dk-slider").forEach(el=>this.bindSlider(el));
    }
    bind(){
      const cap={capture:true,passive:false};
      addEventListener("pointerdown",e=>this.down(e),cap);
      addEventListener("pointermove",e=>this.move(e),cap);
      for(const ev of ["pointerup","pointercancel"])addEventListener(ev,e=>this.up(e),cap);
      addEventListener("click",e=>{if(Date.now()<this.suppress){e.preventDefault();e.stopPropagation();}},true);
      addEventListener("wheel",e=>this.wheel(e),{passive:false});
      addEventListener("keydown",e=>{
        if(this.off||e.target.closest?.("input,textarea,select,dialog")||!this.o.canGesture?.())return;
        if(e.key==="ArrowRight"){this.go(Math.round(this.c)+1);}else if(e.key==="ArrowLeft"){this.go(Math.round(this.c)-1);}
        else if(e.key==="Escape"&&this.away)this.home();
      });
      addEventListener("resize",()=>this.layout());
      document.addEventListener("visibilitychange",()=>{if(!document.hidden)this.poll(true);});
      this.root.addEventListener("click",e=>this.click(e));
      setInterval(()=>{if(this.away&&Date.now()-this.lastTouch>IDLE_HOME&&!this.pointers.size)this.home();},5000);
    }
    get away(){return !this.off&&(Math.abs(this.c)>.001||this.t>.001);}
    get zoomed(){return !this.off&&this.t>.02;}
    scale(){return 1-this.t*(1-SMIN);}
    spacing(){return innerWidth*this.scale()+GAP*this.t;}
    band(c){const max=this.n-1;return c<0?c*.3:c>max?max+(c-max)*.3:c;}
    layout(){
      if(this.off)return;
      const W=innerWidth,H=innerHeight,S=this.scale(),sp=this.spacing(),y=-this.t*TOP,carded=this.t>.001;
      this.views.forEach((el,i)=>{
        const x=(i-this.c)*sp,seen=Math.abs(x)<W-.5;
        if(i===0&&!carded&&this.fz>1.0005)el.style.transform=`translate3d(${(x+this.fx).toFixed(2)}px,${this.fy.toFixed(2)}px,0) scale(${this.fz.toFixed(4)})`;
        else if(i===0&&!carded&&Math.abs(x)<.01)el.style.transform="";
        else el.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${S.toFixed(4)})`;
        if(i){const v=seen?"visible":"hidden";if(el.style.visibility!==v)el.style.visibility=v;}
        el.classList.toggle("dk-carded",carded);
        const label=this.labels[i];
        label.style.transform=`translate(${(W/2+x).toFixed(1)}px,${(H/2+y+H*S/2+12).toFixed(1)}px) translateX(-50%)`;
        label.style.opacity=seen?Math.max(0,(this.t-.3)/.7).toFixed(3):"0";
      });
      const at=Math.max(0,Math.min(this.n-1,Math.round(this.c)));
      [...this.dots.children].forEach((d,i)=>d.classList.toggle("on",i===at));
      document.body.classList.toggle("deck-away",this.away);
      document.body.classList.toggle("deck-zoomed",carded);
    }
    queue(){if(!this.raf)this.raf=requestAnimationFrame(()=>{this.raf=0;this.layout();});}
    moving(on){
      clearTimeout(this.movT);
      if(on)document.body.classList.add("deck-moving");
      else this.movT=setTimeout(()=>{if(!this.anim&&!this.pinch&&this.mode!=="drag")document.body.classList.remove("deck-moving");},250);
    }
    stopAnim(){if(this.anim){cancelAnimationFrame(this.anim);this.anim=0;}}
    animateTo(c1,t1,ms,face){
      this.stopAnim();c1=Math.max(0,Math.min(this.n-1,c1));
      face=t1>0?{z:1,x:0,y:0}:face||{z:this.fz,x:this.fx,y:this.fy};
      const c0=this.c,t0=this.t,z0=this.fz,x0=this.fx,y0=this.fy,begin=performance.now();
      ms=ms??(document.body.classList.contains("quiet")||document.hidden?0:Math.max(220,Math.min(420,260+Math.abs(c1-c0)*60+Math.abs(face.z-z0)*80)));
      this.moving(true);
      const step=now=>{
        const k=ms?Math.min(1,(now-begin)/ms):1,e=1-Math.pow(1-k,3);
        this.c=c0+(c1-c0)*e;this.t=t0+(t1-t0)*e;this.fz=z0+(face.z-z0)*e;this.fx=x0+(face.x-x0)*e;this.fy=y0+(face.y-y0)*e;
        if(k<1){this.layout();this.anim=requestAnimationFrame(step);}
        else{this.anim=0;this.c=c1;this.t=t1;this.fz=face.z;this.fx=face.x;this.fy=face.y;this.layout();this.settled();this.moving(false);}
      };
      if(!ms){step(begin);return;}
      this.anim=requestAnimationFrame(step);
    }
    settled(){
      const name=this.t>.5?"overview":NAMES[Math.round(this.c)];
      if(name!==this.view){this.view=name;this.o.onView?.(name);if(name!=="moo")this.poll(true);}
      this.dots.classList.add("on");clearTimeout(this.dotTimer);this.dotTimer=setTimeout(()=>this.dots.classList.remove("on"),1400);
    }
    go(i,full=true){if(this.off)return;this.lastTouch=Date.now();this.animateTo(Math.max(0,Math.min(this.n-1,i)),full?0:this.t);}
    home(){if(!this.off&&(this.c!==0||this.t!==0))this.animateTo(0,0);}
    nav(where){
      const at=Math.round(this.c);
      if(where==="out"){if(this.fz>1.01&&!this.away)this.animateTo(0,0,null,{z:1,x:0,y:0});else this.animateTo(at,1);}
      else if(where==="in"){
        if(this.t>.001)this.animateTo(at,0);
        else if(!this.away)this.animateTo(0,0,null,{z:Math.min(ZMAX,Math.max(1.8,this.fz*1.4)),x:0,y:0});
      }
      else if(where==="next")this.go(at+1);else if(where==="prev")this.go(at-1);
      else if(NAMES.includes(where))this.go(NAMES.indexOf(where));
    }

    down(e){
      if(this.off||(e.pointerType==="mouse"&&e.button!==0)||!this.o.canGesture?.())return;
      this.lastTouch=Date.now();if(this.away)this.o.onTouch?.();
      const zoomed=this.zoomed;
      this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(zoomed){e.stopPropagation();e.preventDefault();}
      if(this.pointers.size===2){this.startPinch();return;}
      if(this.pointers.size>2)return;
      const target=e.target instanceof Element?e.target:null;
      const onFace=!zoomed&&Math.abs(this.c)<.001&&!!target?.closest("#face");
      const edge=e.clientX<innerWidth*EDGE||e.clientX>innerWidth*(1-EDGE);
      const between=Math.abs(this.c-Math.round(this.c))>.01;
      const drag=!target?.closest("[data-deck-nodrag]")&&(zoomed||between||!!target?.closest(".deck-view")||(onFace&&edge));
      if(this.anim&&(zoomed||between||target?.closest(".deck-view")))this.stopAnim();
      this.mode=drag?"pending":null;
      this.start={id:e.pointerId,x:e.clientX,y:e.clientY,c:this.c,tap:zoomed};
      this.vel={x:e.clientX,t:performance.now(),v:0};
    }
    move(e){
      const p=this.pointers.get(e.pointerId);if(!p)return;
      p.x=e.clientX;p.y=e.clientY;
      if(this.mode==="pinch"){e.preventDefault();this.pinchMove();return;}
      if(!this.start||e.pointerId!==this.start.id||!this.mode)return;
      const dx=e.clientX-this.start.x,dy=e.clientY-this.start.y;
      if(this.mode==="pending"){
        if(Math.abs(dx)>SLOP&&Math.abs(dx)>Math.abs(dy)*1.15){
          this.mode="drag";this.start.x+=Math.sign(dx)*SLOP;this.stopAnim();this.start.c=this.c;this.o.onGesture?.();this.cancelSlide();this.moving(true);
        }else if(Math.abs(dy)>SLOP*1.5)this.mode=this.start.tap?"moved":null;
      }
      if(this.mode!=="drag")return;
      e.preventDefault();
      this.c=this.band(this.start.c-(e.clientX-this.start.x)/this.spacing());this.queue();
      const now=performance.now(),dt=now-this.vel.t;
      if(dt>0){this.vel.v=.75*((e.clientX-this.vel.x)/dt)+.25*this.vel.v;this.vel.x=e.clientX;this.vel.t=now;}
    }
    up(e){
      if(!this.pointers.has(e.pointerId))return;
      this.pointers.delete(e.pointerId);
      if(this.mode==="pinch"){if(this.pointers.size<2){this.endPinch();this.mode=this.pointers.size?"done":null;}return;}
      if(this.mode==="done"){if(!this.pointers.size)this.mode=null;return;}
      if(!this.start||e.pointerId!==this.start.id)return;
      if(this.mode==="drag"){
        this.suppress=Date.now()+350;
        const v=performance.now()-this.vel.t>90?0:this.vel.v;
        let to=Math.round(this.c);
        if(v<-.3)to=Math.ceil(this.c-.001);else if(v>.3)to=Math.floor(this.c+.001);
        if(!this.zoomed)to=Math.max(Math.round(this.start.c)-1,Math.min(Math.round(this.start.c)+1,to));
        this.animateTo(to,this.zoomed?1:0);
      }else if(this.mode==="pending"&&this.start.tap){this.suppress=Date.now()+350;this.tapCard(e.clientX,e.clientY);}
      else if(!this.zoomed&&Math.abs(this.c-Math.round(this.c))>.001&&!this.anim)this.animateTo(Math.round(this.c),0);
      this.mode=null;this.start=null;
    }
    pinchFrom(m){
      const home=Math.abs(this.c)<.001&&this.t<.001;
      return {m0:m,c0:this.c,home,v0:this.t>.001?this.scale():home?this.fz:1,z0:this.fz,x0:this.fx,y0:this.fy};
    }
    startPinch(){
      const [a,b]=[...this.pointers.values()];
      this.mode="pinch";this.stopAnim();this.o.onGesture?.();this.cancelSlide();this.suppress=Date.now()+60000;this.moving(true);
      this.pinch={...this.pinchFrom({x:(a.x+b.x)/2,y:(a.y+b.y)/2}),d0:Math.max(40,Math.hypot(a.x-b.x,a.y-b.y))};
    }
    pinchMove(){
      const [a,b]=[...this.pointers.values()],P=this.pinch;if(!a||!b||!P)return;
      this.zoomTo(P.v0*Math.hypot(a.x-b.x,a.y-b.y)/P.d0,{x:(a.x+b.x)/2,y:(a.y+b.y)/2},P);
    }
    zoomTo(v,m,P){
      v=Math.max(SMIN,Math.min(P.home?ZMAX:1,v));
      if(P.home&&v>=1){
        const W=innerWidth,H=innerHeight,px=(P.m0.x-W/2-P.x0)/P.z0,py=(P.m0.y-H/2-P.y0)/P.z0,mx=W*(v-1)/2,my=H*(v-1)/2;
        this.t=0;this.c=0;this.fz=v;
        this.fx=Math.max(-mx,Math.min(mx,m.x-W/2-px*v));this.fy=Math.max(-my,Math.min(my,m.y-H/2-py*v));
      }else{
        this.fz=1;this.fx=0;this.fy=0;this.t=(1-v)/(1-SMIN);
        this.c=this.band(P.c0-(m.x-P.m0.x)/this.spacing());
      }
      this.queue();
    }
    endPinch(){
      const P=this.pinch;this.pinch=null;this.suppress=Date.now()+350;if(!P)return;this.lastTouch=Date.now();
      if(this.t<.001&&Math.abs(this.c)<.001){
        if(this.fz<1.08)this.animateTo(0,0,200,{z:1,x:0,y:0});else this.moving(false);
        return;
      }
      const t0=P.v0<1?(1-P.v0)/(1-SMIN):0,out=t0<.5?this.t>.22:this.t>.78,moved=this.c-P.c0;
      let to=Math.round(this.c);
      if(!out&&t0<.5)to=moved>.18?Math.ceil(this.c):moved<-.18?Math.floor(this.c):Math.round(P.c0);
      this.animateTo(to,out?1:0);
    }
    tapCard(x,y){
      const W=innerWidth,H=innerHeight,S=this.scale(),sp=this.spacing(),i=Math.round(this.c+(x-W/2)/sp);
      const cx=W/2+(i-this.c)*sp,cy=H/2-this.t*TOP;
      const inside=i>=0&&i<this.n&&Math.abs(x-cx)<=W*S/2&&Math.abs(y-cy)<=H*S/2;
      this.go(inside?i:Math.round(this.c));
    }
    wheel(e){
      if(this.off||!this.o.canGesture?.()||e.target.closest?.("#side,dialog"))return;
      if(e.ctrlKey){
        e.preventDefault();this.stopAnim();this.moving(true);const P=this.pinchFrom({x:e.clientX,y:e.clientY});
        this.zoomTo(P.v0*Math.exp(-e.deltaY*.01),P.m0,P);
      }
      else if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>2){e.preventDefault();this.stopAnim();this.moving(true);this.c=this.band(this.c+e.deltaX/this.spacing());this.queue();}
      else return;
      clearTimeout(this.wheelTimer);this.wheelTimer=setTimeout(()=>this.animateTo(Math.round(this.c),this.t>.5?1:0),180);
    }

    bindSlider(el){
      el.addEventListener("pointerdown",e=>{
        if(el.getAttribute("aria-disabled")==="true"||this.zoomed||this.pointers.size>1)return;
        e.preventDefault();el.setPointerCapture?.(e.pointerId);this.slide={el,id:e.pointerId,k:el.dataset.k,sent:0,frac:0};
        el.classList.add("live");this.slideTo(e);
      });
      el.addEventListener("pointermove",e=>{if(this.slide?.id===e.pointerId)this.slideTo(e);});
      const end=e=>{if(this.slide?.id!==e.pointerId)return;const s=this.slide;this.slide=null;el.classList.remove("live");if(e.type==="pointerup")this.commitSlide(s);};
      for(const ev of ["pointerup","pointercancel","lostpointercapture"])el.addEventListener(ev,end);
    }
    slideTo(e){
      const s=this.slide,r=s.el.getBoundingClientRect();s.frac=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
      this.setBar(s.el,s.frac);
      if(s.k==="vol"){
        const v=Math.round(s.frac*100);this.qa(".dk-slider[data-k=vol]").forEach(x=>{if(x!==s.el)this.setBar(x,s.frac);});
        this.q(".dk-volnum").textContent=v;this.holdVol=Date.now()+1500;
        if(Date.now()-s.sent>200){s.sent=Date.now();this.send("vol.set",v,true);}
      }else if(this.pos)this.q(".dk-pos").textContent=time(s.frac*this.pos.dur);
    }
    commitSlide(s){
      this.lastTouch=Date.now();
      if(s.k==="vol"){this.holdVol=Date.now()+1500;this.send("vol.set",Math.round(s.frac*100));}
      else if(this.pos?.dur){const at=s.frac*this.pos.dur;this.pos={...this.pos,pos:at,at:performance.now()};this.send("media.seek",at);}
    }
    cancelSlide(){if(!this.slide)return;this.slide.el.classList.remove("live");this.slide=null;if(this.st)this.render(this.st,false);}
    setBar(el,frac){const p=(Math.max(0,Math.min(1,frac))*100).toFixed(2)+"%";el.querySelector(".fill").style.width=p;el.querySelector(".knob").style.left=p;el.setAttribute("aria-valuenow",String(Math.round(frac*100)));}

    click(e){
      if(this.zoomed)return;
      const b=e.target.closest?.("[data-act],[data-go],.dk-moo");if(!b||!this.root.contains(b))return;
      this.lastTouch=Date.now();this.o.onTouch?.();
      if(b.classList.contains("dk-moo")){this.home();return;}
      if(b.dataset.go){this.go(NAMES.indexOf(b.dataset.go));return;}
      this.press(b.dataset.act,b.dataset.value);
    }
    press(id,value){
      const m=this.st?.media||{},a=this.st?.audio||{};
      if(id==="media.toggle"){if(this.st?.media){this.st.media.playing=!m.playing;this.render(this.st,false);}}
      else if(id==="media.shuffle")value=!m.shuffle;
      else if(id==="media.repeat")value={off:"all",all:"track",track:"off"}[m.repeat||"off"];
      else if(id==="vol.mute")value=!a.muted;
      else if(id==="mic.mute")value=!a.mic_muted;
      else if(id==="vol.up"||id==="vol.down")value=6;
      else if(id==="pc.sleep"){this.sleepSoon();return null;}
      return this.send(id,value);
    }
    sleepSoon(){
      if(this.sleepT){this.cancelSleep();return false;}
      const M=window.MooDesk,bar=this.sleepBar();let n=5,ready=false;
      try{ready=!!JSON.parse(M?.wakeStatus?.()||"{}").ready;}catch(_){}
      const draw=()=>{bar.querySelector("b").textContent="Workstation sleeps in "+n;
        bar.querySelector("small").textContent="Tap to cancel"+(M?.wakePc&&!ready?" · the phone can’t wake it yet":"");};
      draw();bar.hidden=false;
      this.sleepT=setInterval(()=>{n-=1;if(n>0){draw();return;}this.cancelSleep();this.sleepNow();},1000);
      return true;
    }
    cancelSleep(){clearInterval(this.sleepT);this.sleepT=0;if(this.bar)this.bar.hidden=true;}
    async sleepNow(){
      const M=window.MooDesk;
      try{M?.setItem?.("moo.pc.sleep",JSON.stringify({at:Date.now()}));}catch(_){}
      const r=await this.send("pc.sleep",null);
      if(!r)try{M?.removeItem?.("moo.pc.sleep");}catch(_){}
    }
    sleepBar(){
      if(this.bar)return this.bar;
      const b=document.createElement("button");b.className="dk-sleepbar";b.hidden=true;b.type="button";
      b.innerHTML=svg("moon",20)+"<span><b></b><small></small></span>";
      b.addEventListener("click",e=>{e.stopPropagation();this.cancelSleep();});
      document.body.appendChild(b);return this.bar=b;
    }
    keepToday(a){
      const M=window.MooDesk;if(!M?.setItem||!a?.day||Date.now()-(this.keptAt||0)<60000)return;
      this.keptAt=Date.now();
      const snap={day:a.day,at:Date.now(),active:a.active||0,first:a.first||null,last:a.last||null,
        hours:(a.hours||[]).map(h=>h.active||0),apps:(a.apps||[]).slice(0,5).map(x=>[x.app,x.seconds])};
      try{M.setItem("moo.deck.today",JSON.stringify(snap));}catch(_){}
    }
    async send(id,value,quiet=false){
      this.lastTouch=Date.now();
      try{
        const r=await fetch("/api/deck/act",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,value})});
        let data=null;try{data=await r.json();}catch(_){}
        if(!r.ok)throw new Error(typeof data?.detail==="string"?data.detail:"The PC didn’t do that.");
        if(!quiet||!this.slide)this.render(data,true);
        return data;
      }catch(err){
        if(!quiet){this.o.onSound?.("error");this.o.onError?.(String(err.message||"").startsWith("Failed")?"The PC isn’t answering.":err.message);}
        return null;
      }
    }
    async poll(force){
      if(this.off)return;
      clearTimeout(this.pollTimer);
      const seen=this.away&&!document.hidden;
      if((seen||force)&&!this.polling){
        this.polling=true;
        const parts=seen?["media","audio"]:["apps"];
        if(seen&&(this.view==="pc"||this.t>.02||Math.abs(this.c-3)<1))parts.push("pc");
        const dayOn=seen&&(this.view==="day"||this.t>.02||Math.abs(this.c-4)<1);
        if(dayOn&&(force||Date.now()-(this.dayAt||0)>15000)){parts.push("activity");this.dayAt=Date.now();}
        else if(!seen&&window.MooDesk?.setItem&&Date.now()-(this.dayAt||0)>300000){parts.push("activity");this.dayAt=Date.now();}
        try{
          const r=await fetch("/api/deck?parts="+parts.join(","),{cache:"no-store"});
          if(r.status===404){this.disable();return;}
          if(!r.ok)throw new Error("deck");
          const data=await r.json();
          if(parts.includes("media"))this.render(data,parts.includes("pc"));
          else{this.setApps(data.apps);if(data.activity)this.renderDay(data.activity);}
          this.offline(false);
        }catch(_){if(seen)this.offline(true);}
        finally{this.polling=false;}
      }
      clearTimeout(this.pollTimer);this.pollTimer=setTimeout(()=>this.poll(!this.away),this.away?1000:60000);
    }
    disable(){
      this.off=true;this.stopAnim();clearTimeout(this.pollTimer);this.root.remove();this.cancelSleep();this.bar?.remove();this.face.style.transform="";this.fz=1;this.fx=this.fy=0;
      document.body.classList.remove("deck-moving");
      this.face.classList.remove("dk-carded");document.body.classList.remove("deck-away","deck-zoomed");
    }
    offline(on){this.qa(".deck-view").forEach(v=>v.classList.toggle("is-offline",on));if(on)this.q(".dk-src").textContent="The PC isn’t answering";}
    setApps(list){
      this.apps=Array.isArray(list)?list:[];
      const key=JSON.stringify(this.apps.map(a=>[a.id,a.name]));if(key===this.appsKey)return;this.appsKey=key;
      const box=this.q(".dk-apps");box.textContent="";
      this.apps.forEach((a,i)=>{
        const b=document.createElement("button");b.className="dk-app";b.dataset.act="app.open";b.dataset.value=a.id;b.setAttribute("aria-label","Open "+a.name);
        const ico=document.createElement("span");ico.className="dk-app-ico";ico.style.background=TILE_COLORS[i%TILE_COLORS.length];ico.textContent=(a.name||"?").trim().charAt(0).toUpperCase();
        const name=document.createElement("span");name.className="dk-app-name";name.textContent=a.name;
        b.append(ico,name);box.appendChild(b);
      });
    }
    render(st,withPc){
      if(!st||typeof st!=="object")return;
      if(st.activity)this.renderDay(st.activity);
      if(!("media" in st)&&!st.audio)return;
      this.st=st;this.setApps(st.apps);
      if("media" in st)this.renderMedia(st.media);
      if(st.audio)this.renderAudio(st.audio);
      if(withPc&&st.pc)this.renderPc(st.pc);
    }
    renderMedia(m){
      const music=this.q(".dk-music"),setIcon=(b,name,size)=>{b.innerHTML=svg(name,size);};
      music.classList.toggle("is-empty",!m);music.classList.toggle("playing",!!m?.playing);
      this.q(".dk-src").textContent=m?(m.playing?"Playing on ":"Paused · ")+(m.device||m.app||"this PC"):"Nothing playing";
      this.q(".dk-title").textContent=m?.title||"Nothing playing";
      this.q(".dk-artist").textContent=m?(m.artist||m.album||""):"Say “Momo, play …” or tap play";
      this.qa("[data-act='media.toggle']").forEach(b=>{setIcon(b,m?.playing?"pause":"play",b.classList.contains("dk-play")?32:28);b.setAttribute("aria-label",m?.playing?"Pause":"Play");});
      this.qa("[data-act='media.prev']").forEach(b=>b.disabled=!!m&&!m.can?.prev);
      this.qa("[data-act='media.next']").forEach(b=>b.disabled=!!m&&!m.can?.next);
      const sh=this.q("[data-act='media.shuffle']");sh.classList.toggle("on",!!m?.shuffle);sh.disabled=!m?.can?.shuffle;
      const rp=this.q("[data-act='media.repeat']");rp.classList.toggle("on",!!m&&m.repeat!=="off");rp.disabled=!m?.can?.repeat;setIcon(rp,m?.repeat==="track"?"repeatOne":"repeat",24);
      this.q(".dk-slider[data-k=seek]").setAttribute("aria-disabled",String(!m?.can?.seek));
      this.pos=m?{pos:m.pos||0,dur:m.dur||0,playing:!!m.playing,at:performance.now()}:null;
      this.q(".dk-dur").textContent=time(m?.dur);this.tick();
      this.q(".dk-mini-text b").textContent=m?.title||"Nothing playing";
      this.q(".dk-mini-text small").textContent=m?[m.artist,m.device||m.app].filter(Boolean).join(" · "):"Tap to open the player";
      const key=m?.art||null;
      if(key!==this.artKey){
        this.artKey=key;const imgs=this.qa(".dk-art img,.dk-mini-art img");imgs.forEach(i=>i.classList.remove("on"));
        if(key){this.qa(".dk-mini-art img").forEach(i=>{i.src="/api/deck/art/"+key;});this.q(".dk-art img").src="/api/deck/art/"+key;}
        else{imgs.forEach(i=>i.removeAttribute("src"));this.setTint(null);}
      }
    }
    renderAudio(a){
      const muted=a.muted===true,vol=a.vol;
      if(Date.now()>this.holdVol&&!this.slide){
        this.qa(".dk-slider[data-k=vol]").forEach(x=>{this.setBar(x,(vol||0)/100);x.setAttribute("aria-disabled",String(vol==null));});
        this.q(".dk-volnum").textContent=vol==null?"–":String(vol);
      }
      this.q(".dk-volbtn").innerHTML=svg(muted||vol===0?"volOff":"vol",20);
      const sound=this.q(".dk-sound");sound.classList.toggle("ok",!muted&&vol!=null);sound.classList.toggle("off",muted);sound.disabled=vol==null;
      sound.querySelector(".dk-ticon").innerHTML=svg(muted?"volOff":"vol",26);
      sound.querySelector(".dk-tstate").textContent=vol==null?"No speakers":muted?"Muted":vol+"%";
      const mic=this.q(".dk-mic"),noMic=a.mic_muted==null;
      mic.classList.toggle("ok",!noMic&&!a.mic_muted);mic.classList.toggle("off",a.mic_muted===true);mic.disabled=noMic;
      mic.querySelector(".dk-ticon").innerHTML=svg(a.mic_muted?"micOff":"mic",26);
      mic.querySelector(".dk-tstate").textContent=noMic?"No mic":a.mic_muted?"Muted":"On";
    }
    renderDay(a){
      this.keepToday(a?.today);
      const box=this.q(".dk-day"),d=a.today,has=!!d&&d.active>=60,n=a.now;
      box.classList.toggle("is-empty",!has);box.classList.toggle("is-paused",!!a.paused);
      this.q(".dk-daytotal").textContent=has?dur(d.active)+" active":"";
      this.q(".dk-now").textContent=a.paused?"Paused":!a.counting?(a.error?"Not counting":""):
        !n?"":n.state==="active"?"Now · "+n.app+(n.project?" · "+n.project:""):n.state==="idle"?"Now · away":n.state==="locked"?"Now · locked":"";
      const pause=this.q(".dk-pause");pause.textContent=a.paused?"Resume":"Pause";pause.disabled=!a.enabled||(!a.counting&&!a.paused);
      this.q(".dk-dayempty small").textContent=a.paused?"Counting is paused.":!a.counting?(a.error||""):"Use the PC and it shows up here.";
      if(!d)return;
      const color={};d.apps.forEach((x,i)=>{color[x.app]=DAY_COLORS[Math.min(i,DAY_COLORS.length-1)];});
      const nowH=new Date().getHours(),last=Math.max(d.last??nowH,nowH),first=Math.min(d.first??nowH,last);
      const h0=Math.max(0,Math.min(first,last-7)),h1=Math.min(23,Math.max(last,h0+7));
      const hours=this.q(".dk-hours"),ticks=this.q(".dk-hticks");hours.textContent="";ticks.textContent="";
      for(let h=h0;h<=h1;h++){
        const row=d.hours[h]||{apps:[],idle:0},col=el("div","dk-hcol"+(h===nowH?" now":""));
        for(const x of row.apps){const seg=el("i");seg.style.height=Math.min(100,x.seconds/36).toFixed(1)+"%";seg.style.background=color[x.app]||"#535353";col.appendChild(seg);}
        const other=Math.max(0,row.active-row.apps.reduce((s,x)=>s+x.seconds,0));
        if(other>30){const seg=el("i");seg.style.height=Math.min(100,other/36).toFixed(1)+"%";seg.style.background="#535353";col.appendChild(seg);}
        col.title=hourName(h)+": "+dur(row.active);hours.appendChild(col);
        ticks.appendChild(el("span","",(h1-h0>10&&(h-h0)%2)?"":hourName(h)));
      }
      const rest=[d.idle>=60?"Away "+dur(d.idle):"",d.locked>=60?"Locked "+dur(d.locked):"",d.first!=null?"Since "+hourName(d.first):""].filter(Boolean);
      this.q(".dk-dayrest").textContent=rest.join(" · ");
      const list=this.q(".dk-applist"),top=d.apps.slice(0,6),max=Math.max(1,...top.map(x=>x.seconds));list.textContent="";
      for(const x of top){
        const li=el("li"),dot=el("i");dot.style.background=color[x.app];
        const name=el("span","n",x.app);if(x.projects?.length)name.appendChild(el("small","",x.projects.map(p=>p.name).join(" · ")));
        const bar=el("b");bar.style.width=(100*x.seconds/max).toFixed(1)+"%";bar.style.background=color[x.app];
        li.append(dot,name,el("span","t",dur(x.seconds)),bar);list.appendChild(li);
      }
    }
    renderPc(pc){
      const cpu=pc.cpu,ram=pc.ram,gpu=pc.gpu||{};
      const vals={cpu:cpu==null?null:Math.round(cpu),ram:ram?pctOf(ram.used,ram.total):null,gpu:gpu.util==null?null:Math.round(gpu.util),
        vram:pctOf(gpu.vram_used,gpu.vram_total)};
      const sub={cpu:"Processor",ram:ram?`${gb(ram.used)} of ${gb(ram.total)} GB`:"",
        gpu:[gpu.name,gpu.temp!=null?Math.round(gpu.temp)+"°C":""].filter(Boolean).join(" · ")||"No readings",
        vram:gpu.vram_total?`${gb(gpu.vram_used)} of ${gb(gpu.vram_total)} GB`:""};
      for(const k of Object.keys(vals)){
        const tile=this.q(`.dk-tile[data-k=${k}]`),v=vals[k];
        tile.querySelector(".v").innerHTML=v==null?"–":v+"<small>%</small>";tile.querySelector(".s").textContent=sub[k];
        if(v!=null){const s=this.spark[k];s.push(v);if(s.length>60)s.shift();}
        const s=this.spark[k];
        tile.querySelector(".spark path").setAttribute("d",s.length>1?"M"+(59-(s.length-1))+",100 "+s.map((x,i)=>"L"+(59-(s.length-1)+i)+","+(100-x).toFixed(1)).join(" ")+" L59,100 Z":"");
      }
    }
    tick(){
      const p=this.pos;if(!p||!this.away)return;
      const now=p.playing?Math.min(p.dur||Infinity,p.pos+(performance.now()-p.at)/1000):p.pos;
      if(!this.slide||this.slide.k!=="seek"){
        this.q(".dk-pos").textContent=time(now);
        if(p.dur)this.setBar(this.q(".dk-slider[data-k=seek]"),now/p.dur);
      }
      this.q(".dk-mini-bar i").style.width=p.dur?(100*now/p.dur).toFixed(2)+"%":"0";
    }
    tint(img){
      try{
        const cv=document.createElement("canvas");cv.width=cv.height=10;const x=cv.getContext("2d");x.drawImage(img,0,0,10,10);
        const d=x.getImageData(0,0,10,10).data;let r=0,g=0,b=0,best=-1,pick=null;
        for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2];const mx=Math.max(d[i],d[i+1],d[i+2]),mn=Math.min(d[i],d[i+1],d[i+2]),sat=mx-mn;
          if(sat>best&&mx>40){best=sat;pick=[d[i],d[i+1],d[i+2]];}}
        const n=d.length/4,avg=[r/n,g/n,b/n],c=best>60?pick.map((v,i)=>v*.6+avg[i]*.4):avg;
        const f=Math.min(1,110/Math.max(1,Math.max(...c)));
        this.setTint(`rgb(${c.map(v=>Math.round(v*f)).join(",")})`);
      }catch(_){this.setTint(null);}
    }
    setTint(c){this.q(".dk-music").style.setProperty("--tint",c||"#3d3d3d");this.q(".dk-mini").style.setProperty("--tint-mini",c||"#2a2a2a");}

    ask(text){return this.off?null:ask(text,{apps:this.apps,away:this.away,view:this.view,sleeping:!!this.sleepT});}
    async fetchState(){
      try{const r=await fetch("/api/deck?parts=media,audio",{cache:"no-store"});if(!r.ok)return null;const d=await r.json();this.render(d,false);return d;}catch(_){return null;}
    }
    async run(cmd){
      if(this.off||!cmd)return "";
      this.lastTouch=Date.now();
      if(cmd.nav)this.nav(cmd.nav);
      const line=m=>m?.title?"“"+m.title+"”"+(m.artist?" · "+m.artist:""):"";
      if(cmd.tell){const st=await this.fetchState();const m=st?.media;return m?(m.playing?"Playing ":"Paused · ")+line(m):"Nothing is playing";}
      if(!cmd.id)return cmd.hint||"";
      if(cmd.id==="pc.sleep"){if(!this.sleepT)this.sleepSoon();return "";}
      if(cmd.id==="pc.sleep.cancel"){this.cancelSleep();return "";}
      const st=await this.send(cmd.id,cmd.value,true);
      if(!st)return "The PC didn’t do that. Try once more.";
      if(cmd.id.startsWith("vol.")&&st.audio)return st.audio.muted?"PC sound muted":st.audio.vol!=null?"Volume "+st.audio.vol+"%":cmd.hint;
      if((cmd.id==="media.next"||cmd.id==="media.prev")&&line(st.media))return line(st.media);
      return cmd.hint||"";
    }
  }

  window.MooDeskDeck={ask,Deck,words};
})();
