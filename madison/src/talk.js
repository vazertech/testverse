import * as A from "./affect.js";
import { clamp, smooth } from "./feel.js";

const W = (latin, deva) => new RegExp(`(?<![\\p{L}\\p{M}])(?:${latin})(?![\\p{L}\\p{M}])${deva ? "|" + deva : ""}`, "iu");
const SAY = [
  [["namaste"], W("namaste?y?|namaskar|pranaam|pranam", "नमस्ते|नमस्कार|प्रणाम"), { every: 60 }],
  [["wave"], W("bye+|bye bye|good ?night|see you|see ya|ta-?ta|phir milte|milte hain|shubh raatri", "बाय|गुड ?नाइट|शुभ रात्रि|फिर मिलते|मिलते हैं"), { every: 20, low: 1 }],
  [["wave"], /^\W*(?:hi+|hey+ (?:you|there|jaan|baby|babe)|hello+|good (?:morning|evening|afternoon))(?![\p{L}])|^\W*(?:हेलो|हैलो|हाय|गुड मॉर्निंग)/iu, { every: 150 }],
  [["kiss"], W("mu+a+h+|kiss(?:es)?|chumm?[aiy]+|pappi", "मुआह|चुम्मी|चुम्मा|किस दे|😘|💋"), { every: 40 }],
  [["clap", "yay"], W("congrat\\w*|well done|shaa?baa?sh|badhai|mubarak|proud of you|you did it|bravo|good job", "बधाई|शाबाश|मुबारक"), { every: 25 }],
  [["luck"], W("good luck|all the best|fingers crossed|best of luck", "ऑल द बेस्ट|गुड लक"), { every: 30 }],
  [["please"], W("sorry|maaf\\w*|forgive me|my bad|galti ho gayi", "सॉरी|माफ़|माफ"), { low: 1, every: 30 }],
  [["please"], W("please+|plea?se|plz+|pretty please|maan jao|maan ja na", "प्लीज़|प्लीज|मान जाओ|मान जा"), { low: 1, every: 30 }],
  [["touched"], W("(?:love|miss(?:ed)?|missing|adore) (?:you|u)|aww+|so sweet|pya+r|yaad aa\\w*|dil se|means a lot|meri jaan|mere paas", "प्यार|याद आ|दिल से|आई लव|मेरी जान"), { low: 1, every: 22 }],
  [["cheeks", "shy"], W("sharma\\w*|blush\\w*|embarrass\\w*|sharam|you'?re making me|aise mat dekh\\w*|stop teasing|chhedo mat|chhed rahe", "शर्म|ऐसे मत देख|छेड़"), { every: 22 }],
  [["touched", "cheeks"], W("so cute|handsome|you'?re (?:so |really |the )?(?:cute|sweet|best|amazing)|kitne (?:cute|pyaa?re|acche|achhe)|cutie|cute ho", "कितने प्यारे|कितने अच्छे|हैंडसम|क्यूट"), { every: 25 }],
  [["shh"], W("shh+|secret|kisi ko mat|don'?t tell|between us|raaz|chupke", "किसी को मत|राज़|सीक्रेट|चुपके"), { every: 30 }],
  [["yay", "clap"], W("ya+y+|wo+hoo+|hurray|finally|let'?s go|maza aa\\w*|khush (?:ho gayi|hoon|hu)|so happy|can'?t wait|party", "मज़ा आ|खुश हो गई|खुश हूँ|फाइनली|पार्टी"), { every: 18 }],
  [["wow"], W("wo+w+|omg|oh my god|arr?e+ wa+h|wa+h|kya baat|unbelievable|no way|amazing|incredible|itna sab|mind ?blow\\w*", "अरे वाह|वाह|क्या बात|ओएमजी"), { every: 16 }],
  [["facepalm"], W("oh god|hey bhagwan|uff+o?|not again|seriously|buddhu|pagal ho|hadd hai", "हे भगवान|उफ़|उफ|बुद्धू|पागल हो|हद है"), { every: 35 }],
  [["hear"], W("kya bola|kya kaha|say (?:that |it )?again|didn'?t (?:hear|catch)|come again|phir se bolo|sunai nahin?", "क्या बोला|क्या कहा|सुनाई नहीं|फिर से बोल"), { low: 1, every: 12 }],
  [["nono"], W("no no|nahin? nahin?|na na|never|bilkul nahin?|kabhi nahin?|not at all|aisa nahin?|mat kar\\w*|mat socho|no way", "नहीं नहीं|बिल्कुल नहीं|कभी नहीं|मत करो|मत सोचो|ऐसा नहीं"), { low: 1, every: 16 }],
  [["wait"], W("wait|ruk(?:o|iye)?|ruk ja\\w*|ek (?:min(?:ute)?|sec(?:ond)?)|hold on|one (?:sec(?:ond)?|minute)|hang on|slow down", "रुको|रुक जा|एक मिनट|एक सेकंड"), { every: 18 }],
  [["shrug"], W("no idea|(?:i )?don'?t know|not sure|who knows|pata nahin?|kya pata|idk|koi na|whatever|jo bhi", "पता नहीं|क्या पता|जो भी"), { low: 1, every: 12 }],
  [["hmm", "think"], /^\W*(?:hm+|umm*|let me (?:think|see)|sochne do|so+ch(?:ti|ne)?)(?![\p{L}])|(?<![\p{L}])(?:soch rahi|maybe|shayad|i wonder)(?![\p{L}])|^\W*हम्म|सोच रही|शायद/iu, { low: 1, every: 16 }],
  [["idea"], W("idea|i know|pata hai(?: kya)?|guess what|suno na|sun na|by the way|ek baat|you know what", "पता है|सुनो ना|सुन ना|एक बात|आइडिया"), { every: 16 }],
  [["little"], W("thod[aiy]+(?: s[aie])?|a (?:little|bit)|little bit|just a (?:bit|little)|zara(?: s[aie])?|chhot[aiu]\\w*|tiny|slightly", "थोड़|ज़रा|जरा|छोटा|छोटी"), { every: 16 }],
  [["phone"], W("call (?:me|you|karo|karna|kar|karungi|back)|phone (?:kar\\w*|pe)", "कॉल कर|फ़ोन कर|फोन कर"), { every: 30 }],
  [["eat"], W("eat(?:ing|en)?|food|khana+|kha(?:ya|o|le|liya|ye|yi)|lunch|dinner|breakfast|nashta|hungry|bhook\\w*|pizza|biryani|momos", "खाना|खाया|खाओ|खा ले|खा लो|भूख|नाश्ता|लंच|डिनर"), { every: 30, p: .8 }],
  [["hot"], W("garmi|so hot|hot (?:today|day|weather)|spicy|mirchi|pasina", "गर्मी|मिर्ची|पसीना"), { every: 40 }],
  [["yawn"], W("(?:mujhe|i'?m|so|bahut) (?:neend|sleepy|tired)|neend aa\\w*|sleepy|yawn\\w*", "नींद आ|मुझे नींद"), { low: 1, every: 60 }],
  [["touched"], W("so ja(?:o|na)|sleep well|rest kar\\w*|take rest|aaram|sweet dreams|soya karo", "सो जाओ|आराम|स्वीट ड्रीम"), { low: 1, every: 40 }],
  [["type"], W("typing|cod(?:e|ing)|laptop|email|office|slack|meeting\\w*|deadline|kaam (?:kar|hai|kaisa|khatam)\\w*", "लैपटॉप|ऑफिस|मीटिंग|काम कर|काम कैसा"), { every: 45, p: .6 }],
  [["write"], W("note (?:kar|down)\\w*|likh\\w*|write|list|remind\\w*", "लिख|नोट कर"), { every: 45, p: .6 }],
  [["thumbs", "okay"], /^\W*(?:perfect|great|done|nice|sure|deal|got it|ho gaya|set hai|mast|badhiya|superb?|awesome)(?![\p{L}])|^\W*(?:हो गया|बढ़िया|मस्त)/iu, { every: 14 }],
  [["okay", "thumbs"], /^\W*(?:ok(?:ay)?|okie|theek hai|thik hai|sahi hai|no problem|koi baat nahin?)(?![\p{L}])|^\W*(?:ठीक है|सही है|कोई बात नहीं|ओके)/iu, { every: 14, p: .6 }],
  [["come"], W("batao(?: na)?|bata(?: na)?|bolo(?: na)?|tell me|come (?:here|on|to me)|idhar aa\\w*|aa ?jao|share karo|i'?m listening", "बताओ|बोलो|इधर आ|आ जाओ|आओ ना"), { low: 1, every: 9, p: .75 }],
  [["both"], W("ya phir|either|or maybe|dono|both|this or that|on (?:the|one) (?:other )?hand", "या फिर|दोनों"), { every: 12 }],
];
const ME = W("i(?:'?m| am| was| will|'?ll| feel| think| really| want| just|'?ve)|main|maine|mujhe|mera|meri|mere|myself", "मैं|मैंने|मुझे|मेरा|मेरी|मेरे"), YOU = W("you(?:'?re| are| did| can| will| should| have)|tum|tumne|tumhara|tumhari|tumhare|tumhe|tumse|aap|aapne|aapka|aapki", "तुम|आप");
const ASKS = /[?？]\s*["'”’)]*\s*$|^\W*(?:what|how|when|who|why|where|which|kya|kaise|kaisa|kaisi|kab|kaun|kitn\w*|kyun?|kahan?)(?![\p{L}])|क्या|कैसे|कैसा|कब |कौन|कितन|क्यों|कहाँ|कहां/iu;
const YES = /^\W*(?:ha+n+(?: ?ha+n+)*|yes+|yeah|yep|yup|ji|bilkul|exactly|of course|absolutely|right|sahi|sach|true)(?![\p{L}])|^\W*(?:हाँ|हां|जी|बिल्कुल|सही|सच)/iu;
const NO = /^\W*(?:no+|nope|nah+i?n?|not really|na)(?![\p{L}])|^\W*(?:नहीं|ना )/iu;
const STRESS = W("so|very|really|too|always|never|every|best|most|bahu?t|bohot|sabse|itn[aie]|kitn[aie]|hamesha|sirf|only|sach mein|pakka|promise", "बहुत|सबसे|इतना|इतनी|इतने|हमेशा|सिर्फ़|सिर्फ|पक्का|सच में");

const MOOD = [
  ["love", W("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)|meri? jaan|mere jaan|adore", "प्यार|मेरी जान|याद आ")],
  ["excited", W("ya+y+|wo+w+|amazing|congrat\\w*|badhai|can'?t wait|wa+h|maza aa\\w*|finally|party", "वाह|बधाई|मज़ा आ")],
  ["shy", W("sharma\\w*|blush\\w*|aww+|aise mat dekh\\w*|sharam", "शर्म")],
  ["playful", W("ha(?:ha)+h?|he(?:he)+|lol|teas\\w*|pagal|buddhu|shaitan|naughty|dramebaaz|chalu|hmph", "हाहा|हेहे|पागल|बुद्धू|शैतान")],
  ["worried", W("worr\\w*|darr?\\w*|scared|not (?:okay|ok|well|feeling)|theek nahin?|hospital|tension|fikar|careful|dhyaa?n|are you ok(?:ay)?|kya hua|theek ho|sab theek|stress\\w*|bimar|sick|hurt", "चिंता|डर |डर ल|ठीक नहीं|तबीयत|टेंशन|फ़िक्र|ध्यान|क्या हुआ|ठीक हो|बीमार")],
  ["sad", W("sad|udaa?s|dukh\\w*|sorry|bura laga|akel\\w*|lonely|cry\\w*|rona", "उदास|दुख|सॉरी|बुरा लगा|अकेल")],
  ["tired", W("sleepy|neend|tired|thak\\w*|yawn", "नींद|थक")],
  ["pouty", W("naraz|gussa|kutti|ignor\\w*|bhool gaye|forgot me|jao main", "नाराज़|नाराज|गुस्सा|भूल गए")],
  ["happy", W("happy|khush\\w*|great|mast|accha laga|achha laga|badhiya|proud|glad|nice|perfect|maza", "खुश|अच्छा लगा|बढ़िया|मस्त|मज़ा")],
  ["surprised", /(?<![\p{L}])(?:no way|omg)(?![\p{L}])|^\W*(?:arr?e+|what|kya|really|seriously|sach ?(?:mein|me|i)?|sacchi|अरे|सच(?: में)?|सच्ची|क्या)\s*[!?？]/iu],
];
export const mood = text => { const hit = MOOD.find(([, re]) => re.test(text)); return hit ? [hit[0]] : []; };

const LOW = new Set(["sad", "hurt", "crying", "tired", "worried"]), CROSS = new Set(["annoyed", "angry", "pouty"]);
const GAP = e => (LOW.has(e) ? 4.5 : ["excited", "happy", "playful"].includes(e) ? 1.5 : 2.4);
const BEATS = { warm: [["tell", 3], ["tell1", 4], ["low", 3], ["both", 1.5], ["me", .6], ["clasp", 1]], low: [["clasp", 4], ["tell1", 2], ["low", 1]], cross: [["tell", 2], ["both", 2], ["ask", 1], ["tell1", 2]] };
const QUESTION = { warm: [["ask1", 4], ["ask", 3], ["come", 1.5]], low: [["ask1", 3], ["clasp", 1]], cross: [["ask", 4], ["ask1", 1]] };
const STANCE = { soft: ["easy", "hip", "clasp"], happy: ["hip", "easy", "hips"], love: ["clasp", "behind", "easy"], shy: ["behind", "clasp"], playful: ["hip", "hips"], excited: ["easy", "hip"], surprised: ["easy"],
  tired: ["easy", "clasp"], worried: ["clasp", "easy"], sad: ["clasp", "easy"], hurt: ["clasp", "cross"], crying: ["clasp"], pouty: ["cross", "hips"], annoyed: ["cross", "hips"], angry: ["cross", "hips"] };
const CUE = { laugh: "laugh", giggle: "laugh", wink: "peace" };
const PROMPT = { think: "think", soft: "soft", ack: "nod", hello: "wave", quiet: "hear", unclear: "hear", language: "hear", night: "wave", bye: "wave" };
const HEARD = [
  [W("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)", "प्यार|याद आ"), "love", "touched"], [W("beautiful|pretty|cute|gorgeous|sundar|khoobsurat|hot|sexy|lovely", "सुंदर|खूबसूरत|प्यारी|क्यूट"), "shy", "shy"],
  [W("got (?:the |a )?(?:job|promotion)|promoted|i won|we won|passed|good news|it worked|ho gaya|selected", "हो गया|जीत गया|पास हो"), "excited", "yay"], [W("ha(?:ha)+h?|lol|joke|funny", "हाहा|मज़ाक"), "playful", "laugh"],
  [W("sad|upset|tired|stressed|lonely|hurt|sick|thak\\w*|udaa?s|bimar|pareshan|bad day|rough day|headache|dard", "थक|उदास|परेशान|बीमार|दर्द|अकेल"), "worried", "touched"], [W("guess what|no way|really|pata hai", "पता है"), "surprised", null],
  [W("hello|hi+|hey+|good morning|namaste", "हेलो|हाय|नमस्ते"), "happy", "wave"],
];

const SMALL = { soft: [["smile", 3, 2], ["brows", 2, 1.1], ["glance", 1, 1.3]], happy: [["grin", 3, 1.9], ["scrunch", 2, 1], ["brows", 2, 1.1]], love: [["melt", 3, 2], ["smile", 2, 2.2], ["bite", 1, 1.3]], playful: [["scrunch", 3, 1.1], ["smirk", 3, 1.6], ["onebrow", 2, 1.4], ["wink", 1, .5], ["glance", 1, 1.2]],
  excited: [["grin", 3, 1.8], ["brows", 2, 1], ["scrunch", 1.5, 1]], shy: [["bite", 3, 1.5], ["glance", 2, 1.4], ["melt", 1, 1.8]], surprised: [["brows", 3, 1.1], ["onebrow", 2, 1.3]], pouty: [["puff", 2, 1.2], ["glance", 2, 1.5], ["eyeroll", 1, 1]], annoyed: [["eyeroll", 2, 1], ["onebrow", 2, 1.4], ["puff", 1, 1.1]],
  worried: [["press", 2, 1.3], ["melt", 1, 1.6]], sad: [["press", 2, 1.5], ["melt", 1, 1.8]], tired: [["melt", 1, 2]] };
const pickW = (list, rnd) => { let s = list.reduce((a, [, w]) => a + w, 0) * rnd(); for (const [n, w] of list) if ((s -= w) <= 0) return n; return list[0][0]; };

export class Talk {
  constructor(rnd = Math.random) {
    this.rnd = rnd; this.seg = null; this.plan = []; this.last = {}; this.recent = []; this.free = 0; this.bits = []; this.state = ""; this.since = 0; this.hello = false; this.stanceAt = -1e9;
    this.head = [0, 0, 0]; this.face = {}; this.gaze = null; this.lean = 0; this.leanTo = 0; this.nodAt = 0; this.log = [];
  }
  bit(kind, now, p = {}) { this.bits.push({ kind, t0: now, dur: { nod: 520, nods: 950, shake: 1000, tilt: 1600, lift: 700, flash: 520, beat: 560, away: 1100, dip: 900 }[kind] || 800, amp: 1, ...p }); }
  bitsNow(now) {
    const h = this.head = [0, 0, 0], f = this.face = {}, fa = (n, v) => { f[n] = (f[n] || 0) + v; }; this.gaze = null; this.push = 0;
    this.bits = this.bits.filter(b => now < b.t0 + b.dur);
    for (const b of this.bits) {
      const u = (now - b.t0) / b.dur; if (u < 0) continue;
      const e = smooth(Math.min(1, u / .25)) * smooth(Math.min(1, (1 - u) / .35)), a = b.amp, s = Math.sin(Math.PI * u);
      if (b.kind === "nod") h[0] += 6 * a * s * s - 1.2 * a * Math.sin(2 * Math.PI * u) * e;
      else if (b.kind === "nods") h[0] += 5.5 * a * Math.max(0, Math.sin(Math.PI * 2 * u)) + 3.6 * a * Math.max(0, -Math.sin(Math.PI * 2 * u)) * .9 + 0;
      else if (b.kind === "shake") h[1] += 9 * a * Math.sin(2 * Math.PI * 1.75 * u) * (1 - u) * e * 1.3;
      else if (b.kind === "tilt") { h[2] += 5.5 * a * e * (b.side || 1); h[0] += .8 * a * e; }
      else if (b.kind === "lift") h[0] -= 3 * a * e;
      else if (b.kind === "dip") h[0] += 5 * a * e;
      else if (b.kind === "beat") {
        if (b.how === "lift") h[0] -= 4.6 * a * s; else if (b.how === "turn") { h[1] += 4.4 * a * e * b.side; h[2] += 2.6 * a * e * b.side; h[0] += 1.6 * a * s; } else h[0] += 6.4 * a * s * s; this.push += a * s;
        if (b.fam === "cross") { fa("browDown", .34 * a * e); fa("noseSneer", .10 * a * e); } else if (b.fam === "low") fa("browInnerUp", .34 * a * e); else { fa("browInnerUp", .24 * a * e); fa(b.side > 0 ? "browOuterUpLeft" : "browOuterUpRight", .40 * a * e); fa(b.side > 0 ? "browOuterUpRight" : "browOuterUpLeft", .26 * a * e); fa("eyeWide", .16 * a * e); }
      } else if (b.kind === "glow") { fa("mouthSmile", .24 * a * e); fa("cheekSquint", .24 * a * e); fa("eyeSquint", .06 * a * e); }
      if (b.brow) { f.browOuterUp = (f.browOuterUp || 0) + .34 * b.brow * e; f.browInnerUp = (f.browInnerUp || 0) + .22 * b.brow * e; }
      if (b.look) this.gaze = [b.look[0] * e, b.look[1] * e];
    }
    return h;
  }
  family(e) { return LOW.has(e) ? "low" : CROSS.has(e) ? "cross" : "warm"; }

  ok(name, now, every) { return now - (this.last[name] ?? -1e9) >= every * 1000; }
  play(M, name, now, { size = 1, mirror } = {}) {
    const D = M.D.emotes[name]; if (!D) return false;
    if (M.em?.manual && mirror === undefined) return false;
    if (D.library) mirror = false;
    if (mirror === undefined) mirror = !(D.use.L && D.use.R) && this.rnd() < .35;
    M.play(name, { size, mirror }); this.last[name] = now; this.recent = [name, ...this.recent].slice(0, 4); this.free = now + M.em.dur * 1000; this.log.push([Math.round(now), name]); if (this.log.length > 60) this.log.shift();
    return true;
  }
  stance(M, e, now, force = false) {
    if (!force && now - this.stanceAt < 11000) return;
    const all = (STANCE[e] || STANCE.soft).filter(k => k !== M.st?.name); if (!all.length || !M.D.stances[all[0]]) return;
    this.stanceAt = now; M.stance(all[Math.floor(this.rnd() * all.length)], { mirror: this.rnd() < .4, time: 2.2 });
  }

  read(F, M, now, lips) {
    const seg = F.seg, tr = seg.tr; this.plan = []; if (!tr) return;
    const sum = seg.sum || 1, rd = seg.exact ? seg.read : null, lean = seg.read?.how.lean || [], secs = (seg.read?.T || 0) / 100, per = secs ? sum / secs : 1; let at = 0, busyTill = Math.max(0, (this.free - now) / 1000 - .5), n = 0;
    tr.sentences.forEach((s, i) => {
      const L = seg.est[i], T = at, text = s.text || ""; at += L; const beat = s.beats?.at(-1) || {}, e = beat.emotion || F.e, fam = this.family(e), words = text.split(/\s+/).filter(Boolean).length;
      const when = m => (rd && m ? lips.when(rd, i, text, m.index) : null) ?? T + clamp((m && m.index || 0) / Math.max(1, text.length), 0, .92) * Math.max(.2, L - .35), add = (t, f, lead = 0) => this.plan.push({ at: t, lead, f });
      const q = ASKS.test(text), yes = YES.exec(text), no = !yes && NO.exec(text), st = STRESS.exec(text);
      if (yes) add(when(yes), N => this.bit("nods", N, { amp: fam === "low" ? .6 : 1 }), .1);
      else if (no) add(when(no), N => this.bit("shake", N, { amp: .85 }), .1);
      else if (!lean.length && (T > 0 || n)) add(T, N => this.bit("lift", N, { amp: .6 + .5 * this.rnd() }), .15);
      if (q) add(T + L * .55, N => this.bit("tilt", N, { side: this.rnd() < .5 ? 1 : -1, amp: 1, brow: 1.1, dur: Math.max(1200, L * 700) }));
      if (lean.length) { /* the words she leans on say it themselves, below */ } else if (st && !(yes && st.index < 4)) add(when(st), N => this.bit("nod", N, { amp: .7, brow: fam === "low" ? .3 : .8 }), .12);
      else if (!q && words > 4) add(T + L * (.4 + .3 * this.rnd()), N => this.bit("nod", N, { amp: .5 }));
      if (words > 7 && this.rnd() < .45) add(T + .1, N => this.bit("away", N, { look: [(this.rnd() < .5 ? -1 : 1) * (6 + 4 * this.rnd()), 2 + 3 * this.rnd()], dur: 700 + 500 * this.rnd() }));
      const K = (.72 + .5 * A.EMOTIONS[e][1]) * (fam === "low" ? .75 : 1) * (1 + .12 * (seg.act?.[i] || 0)), mine = lean.filter(q => q[0] / 100 * per >= T - .05 && q[0] / 100 * per < T + L - .05); let side = this.rnd() < .5 ? 1 : -1;
      mine.forEach((q, k) => { side = -side; const z = this.rnd(), sd = side; add(q[0] / 100 * per, N => this.bit("beat", N, { amp: K * q[1], how: yes && k === 0 ? "nod" : z < .5 ? "nod" : z < .72 || q && L < 1.2 ? "lift" : "turn", side: sd, fam, dur: 470 + 190 * this.rnd() }), .2); });
      const small = (SMALL[e] || []).filter(([x]) => x !== this.small && (x !== "wink" || this.ok("wink", now + T * 1000, 40)));
      if (small.length && !(s.accents || []).length && T - (this.smallAt ?? -9) > 2.6 && this.rnd() < .8) {
        const x = pickW(small, this.rnd), d = small.find(z => z[0] === x)[2], t = mine.length ? mine.at(-1)[0] / 100 * per : T + L * .6; this.small = x; this.smallAt = t; if (x === "wink") this.last.wink = now + T * 1000;
        add(t, N => { if (x === "glance") this.bit("away", N, { look: [(this.rnd() < .5 ? -1 : 1) * (9 + 4 * this.rnd()), -2 + 5 * this.rnd()], dur: d * 1000 }); F.acc.push({ name: x, t0: N, dur: d * 1000 * (.85 + .3 * this.rnd()), peak: .85 + .2 * this.rnd() }); }, .15);
      }
      const want = []; let hit = null;
      for (const [names, re, o] of SAY) { const m = re.exec(text); if (!m || (fam === "low" && !o.low) || this.rnd() > (o.p ?? 1)) continue; const free = names.filter(k => M.D.emotes[k] && this.ok(k, now + T * 1000, o.every)); if (!free.length) continue; hit = [free[0] === this.recent[0] && free[1] || free[0], when(m), 1]; break; }
      if (!hit) for (const g of s.accents || []) if (CUE[g.name] && this.ok(CUE[g.name], now, 18) && this.rnd() < .7) { hit = [CUE[g.name], T + .2, 1]; break; }
      if (hit) want.push(hit);
      else {
        const lists = q ? QUESTION : BEATS, chance = (q ? .72 : words < 4 ? .18 : .66) * (fam === "low" ? .6 : 1), m = YOU.exec(text), me = ME.exec(text);
        if (this.rnd() < chance) {
          const size = .86 + .14 * this.rnd();
          if (!q && m && m.index < 14 && this.ok("you", now, 14) && this.rnd() < .5 && fam !== "low") want.push(["you", when(m), size]);
          else if (!q && me && me.index < 14 && this.ok("me", now, 14) && this.rnd() < .45) want.push(["me", when(me), size]);
          else { const l = lists[fam].filter(([k]) => M.D.emotes[k] && !this.recent.slice(0, 2).includes(k)); if (l.length) want.push([pickW(l, this.rnd), T + Math.min(.55, L * .3), fam === "low" ? .85 : size]); }
        }
        if (L > 5.2 && !q) want.push([pickW(lists[fam], this.rnd), T + L * .62, .9]);
      }
      for (const [name, t, size] of want) {
        const E = M.D.emotes[name]; if (!E) continue; const lead = Math.min(.9, E.keys[0].t * .85), start = Math.max(0, t - lead), D = E.keys.at(-1).t;
        if (start < busyTill && !(hit && start > busyTill - .9)) { if (!hit || busyTill - start > 1.4) continue; }
        busyTill = Math.max(start, 0) + D - .55 + GAP(e) * (hit ? .4 : 1); n++; this.recent = [name, ...this.recent].slice(0, 4);
        this.plan.push({ at: t, lead, hand: name, f: (N, M) => this.play(M, name, N, { size }) });
      }
    });
    const ph = seg.read?.how.ph || []; this.smallAt = -9;
    ph.forEach((q, k) => {
      const t = q[1] / 100 * per, gap = ((ph[k + 1]?.[0] ?? seg.read.T + 60) - q[1]) / 100, fam = this.family(F.e);
      if (this.rnd() < .7) this.plan.push({ at: t, lead: .03, f: (N, M) => M._blink() });
      if (gap > .25) this.plan.push({ at: t, lead: .05, f: N => { const w = !LOW.has(F.e) && !CROSS.has(F.e); if (w) this.bit("glow", N, { amp: .9 + .3 * this.rnd(), dur: 700 + Math.min(900, gap * 900) }); if (this.rnd() < .4) this.bit("tilt", N, { amp: .7, side: this.rnd() < .5 ? 1 : -1, dur: 1500 }); } });
      if (q[2] > 2.2 && fam !== "cross") this.plan.push({ at: t, lead: .3, f: N => this.bit("lift", N, { amp: .7, brow: .9, dur: 760 }) });
    });
    this.plan.forEach(p => { p.u = p.at / sum; p.by = p.at; }); this.plan.sort((a, b) => (a.by - a.lead) - (b.by - b.lead));
  }

  heard(text, F, M, now) {
    const t = String(text || ""), hit = HEARD.find(([re]) => re.test(t)); this.said = null;
    if (hit) { F.goal = { e: hit[1], x: .55, until: now + 7000 }; if (hit[2] && this.ok(hit[2], now, 25) && !M.busy) { this.play(M, hit[2], now + 1); this.took = now; } }
    this.bit("nod", now + 120, { amp: .8 });
  }
  turn(state, F, M, now) {
    const was = this.state; this.state = state; this.since = now; this.did = 0;
    if (state === "listening") { if (M.busy && !M.em?.manual && !["wave", "namaste"].includes(M.em.name)) M.ease(); this.bit("tilt", now, { amp: .5, side: this.rnd() < .5 ? 1 : -1, dur: 2400, brow: .4 }); this.nodAt = now + 1800 + 1200 * this.rnd(); if (["cross", "behind"].includes(M.st?.name) || this.rnd() < .3) this.stance(M, "soft", now, !CROSS.has(F.e)); }
    else if (state === "thinking") { const s = this.side = this.rnd() < .5 ? -1 : 1; this.bit("away", now + 260, { look: [9 * s, 8], dur: 1500 }); this.bit("tilt", now + 260, { side: s, amp: .7, dur: 1900, brow: .5 }); }
    else if (state === "speaking" && M.busy && ["hmm", "think", "clasp"].includes(M.em.name)) M.ease();
    else if (state === "idle" && was === "speaking") this.nodAt = now + 2500;
  }

  tick(now, dt, { F, M, audio, state, quiet, lips }) {
    const live = audio && !audio.paused && !audio.ended, st = live ? "speaking" : state === "opening" ? "listening" : state === "speaking" ? this.state === "speaking" || !this.state ? "speaking" : "thinking" : state || "idle";
    if (st !== this.state) this.turn(st, F, M, now);
    if (this.note) { this.heard(this.note, F, M, now); this.note = null; }
    const age = now - this.since;
    if (live && F.seg && !F.seg.hold && F.seg !== this.seg) {
      this.seg = F.seg; const kind = /desk-prompts\/([a-z]+)-/.exec(F.seg.src || audio.currentSrc || audio.src || "")?.[1], p = PROMPT[kind];
      if (!this.hello && kind !== "think" && kind !== "soft" && kind !== "ack") { this.hello = true; if (!/namast|नमस्/i.test(F.seg.tr?.sentences?.[0]?.text || "")) { this.play(M, "wave", now); } }
      else if (p === "wave" && this.ok("wave", now, 8)) this.play(M, "wave", now);
      else if (p === "hear" && this.ok("hear", now, 8)) this.play(M, "hear", now);
      else if (p === "think") { if (!M.busy) this.play(M, "hmm", now); }
      else if (p === "soft") this.bit("tilt", now, { amp: 1, dur: 1800, side: 1 });
      else if (p === "nod") this.bit("nods", now, { amp: .8 });
      if (!quiet) this.stance(M, F.e, now);
      this.read(F, M, now, lips); if (quiet) this.plan = this.plan.filter(p => !p.hand);
    }
    if (live && this.plan.length && this.seg === F.seg) {
      const D = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : this.seg.sum, t = audio.currentTime;
      while (this.plan.length) { const p = this.plan[0], at = p.u * D - p.lead; if (t < at) break; this.plan.shift(); if (t - at < .7 && (!p.hand || !M.busy || M.em.t > M.em.dur - .9 || ["_rest", "hmm", "clasp"].includes(M.em.name))) p.f(now, M); }
    }
    if (st === "listening") {
      if (now > this.nodAt) { this.bit(this.rnd() < .3 ? "nods" : "nod", now, { amp: .45 + .35 * this.rnd(), brow: this.rnd() < .35 ? .5 : 0 }); this.nodAt = now + 2100 + 2600 * this.rnd(); if (this.rnd() < .22) this.bit("tilt", now + 300, { side: this.rnd() < .5 ? 1 : -1, amp: .7, dur: 2600 }); }
    } else if (st === "thinking" && !quiet) {
      if (!this.did && age > 1300 && !M.busy) { this.did = 1; this.play(M, this.rnd() < .7 ? "hmm" : "think", now); }
      else if (this.did === 1 && age > 8000 && !M.busy) { this.did = 2; this.play(M, "hair", now); }
    }
    this.leanTo = st === "listening" ? 2.6 : st === "thinking" ? -.8 : 0; this.lean += (this.leanTo - this.lean) * (1 - Math.exp(-dt / .6));
    M.auto = !quiet && st === "idle" && age > 6000; if (!M.auto) { M.nextStance = Math.max(M.nextStance, M.t + 5); M.nextFidget = Math.max(M.nextFidget, M.t + 4); }
    this.bitsNow(now);
  }
}
