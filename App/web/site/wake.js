(function () {
  "use strict";
  const C = window.MooWakeCore, KEY = "moo.momo.voice.v1", ENABLED = "moo.momo.enabled";
  const phone = typeof window.MooDesk?.getItem === "function" ? window.MooDesk : null;
  const read = key => {
    try { const v = phone?.getItem(key); if (v != null) return v; } catch (_) {}
    try { const v = localStorage.getItem(key); if (v != null && phone) phone.setItem(key, v); return v; } catch (_) { return null; }
  };
  const save = (key, value) => {
    let kept = false;
    try { if (phone) { phone.setItem(key, String(value)); kept = true; } } catch (_) {}
    try { localStorage.setItem(key, value); return true; } catch (_) { return kept; }
  };
  class Microphone {
    constructor() { this.generation = 0; this.stream = null; this.ctx = null; }
    static errorText(error) {
      const messages = {
        NotAllowedError: "Allow the microphone for Moo Desk, and check Android’s microphone privacy switch.",
        NotFoundError: "Android could not find a microphone. Reopen Moo Desk and try again.",
        NotReadableError: "Android could not start the microphone. Close any recorder or call, then try again.",
        SecurityError: "Microphone access is blocked. Open Moo on localhost or HTTPS.",
        MooOriginError: "Open Moo on localhost or HTTPS to use the microphone."
      };
      return messages[error?.name] || "Couldn’t start the microphone. Reopen Moo Desk and try again.";
    }
    async start(onData) {
      await this.stop(); const generation = ++this.generation;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw Object.assign(new Error("Microphone needs localhost or HTTPS."), {name: "MooOriginError"});
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      if (generation !== this.generation) { stream.getTracks().forEach(t => t.stop()); return false; }
      this.stream = stream;
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        const ctx = this.ctx, src = ctx.createMediaStreamSource(stream), resampler = new C.Resampler(ctx.sampleRate);
        this.src = src;
        const consume = samples => {
          if (generation !== this.generation) return;
          const pcm = resampler.push(samples); if (pcm.length) onData(pcm);
        };
        let node;
        if (ctx.audioWorklet && typeof AudioWorkletNode !== "undefined") {
          try {
            await ctx.audioWorklet.addModule("/static/mic-worklet.js?v=10");
            if (generation !== this.generation) return false;
            node = new AudioWorkletNode(ctx, "moo-mic"); node.port.onmessage = e => consume(e.data);
          } catch (_) {
            if (generation !== this.generation) return false;
          }
        }
        if (node) this.node = node;
        else {
          this.node = ctx.createScriptProcessor(2048, 1, 1);
          this.node.onaudioprocess = e => { e.outputBuffer.getChannelData(0).fill(0); consume(new Float32Array(e.inputBuffer.getChannelData(0))); };
        }
        src.connect(this.node); this.node.connect(ctx.destination); await ctx.resume();
        return generation === this.generation;
      } catch (e) { if (generation === this.generation) await this.stop(); throw e; }
    }
    async stop() {
      ++this.generation;
      if (this.node) { this.node.disconnect(); if (this.node.port) this.node.port.onmessage = null; this.node.onaudioprocess = null; }
      if (this.src) this.src.disconnect();
      if (this.stream) this.stream.getTracks().forEach(t => t.stop());
      const ctx = this.ctx; this.node = this.src = this.stream = this.ctx = null;
      if (ctx && ctx.state !== "closed") await ctx.close().catch(() => {});
    }
  }

  class Tracker {
    constructor(callbacks) {
      this.cb = callbacks; this.mic = new Microphone(); this.samples = []; this.enabled = read(ENABLED) === "true";
      this.running = false; this.paused = false; this.timer = null; this.session = 0;
      try { const m = JSON.parse(read(KEY)); this.model = C.validateModel(m) ? m : null; } catch (_) { this.model = null; }
      this.notify(this.model ? "off" : "untrained");
    }
    notify(state, detail = "") { this.state = state; if (this.cb.state) this.cb.state(state, detail); }
    async start() {
      if (!this.model) { this.enabled = false; this.notify("untrained"); return; }
      this.enabled = true; this.paused = false; save(ENABLED, "true");
      if (this.running || document.hidden) return;
      const session = ++this.session; this.running = true; this.lastSamples=Date.now(); this.notify("starting");
      const extractor = new C.Extractor(), keyword = new C.Keyword(this.model);
      try {
        let recent = [], held = 0;
        const started = await this.mic.start(pcm => {
          if (session !== this.session || this.state !== "armed") return;
          this.lastSamples=Date.now();
          recent.push(pcm); held += pcm.length;
          while (recent.length > 1 && held - recent[0].length >= 32000) held -= recent.shift().length;
          for (const frame of extractor.push(pcm)) {
            if (!keyword.push(frame)) continue;
            const clip = new Float32Array(held); let at = 0; for (const part of recent) { clip.set(part, at); at += part.length; }
            recent = []; held = 0;
            this.notify("woke"); this.suspend().then(() => { if (this.enabled && this.cb.wake) this.cb.wake(clip); }); break;
          }
        });
        if (session === this.session && started) this.notify("armed");
      } catch (e) {
        if (session !== this.session) return;
        this.running = false;
        if(["NotReadableError","AbortError"].includes(e?.name)){
          this.notify("paused");this.resume(1500);return;
        }
        this.enabled = false; save(ENABLED, "false");
        this.notify("error", Microphone.errorText(e));
      }
    }
    async checkInput(){
      if(!this.enabled||!this.running||this.state!=="armed"||document.hidden)return;
      const track=this.mic.stream?.getAudioTracks?.()[0];
      if(Date.now()-this.lastSamples<6000&&!track?.muted&&track?.readyState!=="ended")return;
      const recovery=this.session+1;
      await this.suspend();
      if(this.session===recovery&&this.enabled&&!document.hidden)this.resume(0);
    }
    async suspend() {
      clearTimeout(this.timer); const session=++this.session; this.running = false; this.paused = true;
      await this.mic.stop();
      if (this.enabled && session===this.session) this.notify("paused");
    }
    resume(delay = 900) { clearTimeout(this.timer); if (this.enabled && this.model && !document.hidden) this.timer = setTimeout(() => { if (this.enabled && !document.hidden && !["teaching", "capturing"].includes(this.state)) this.start(); }, delay); }
    async stop() { this.enabled = false; save(ENABLED, "false"); await this.suspend(); this.notify(this.model ? "off" : "untrained"); }
    async enroll() {
      this.enabled = false; save(ENABLED, "false"); await this.suspend(); this.samples = []; this.notify("teaching", "0");
    }
    async take() {
      if (["preparing", "capturing"].includes(this.state)) return;
      const session = ++this.session, extractor = new C.Extractor(), segmenter = new C.Segmenter();
      this.notify("preparing", String(this.samples.length)); let finished = false, heardLongTake = false;
      const finish = async (sequence, error) => {
        if (finished || session !== this.session) return; finished = true; clearTimeout(this.timer);
        await this.mic.stop();
        if (error) { this.notify("teaching", error); return; }
        this.samples.push(sequence);
        if (this.samples.length < 3) { this.notify("teaching", String(this.samples.length)); return; }
        try {
          this.model = C.train(this.samples);
          const stored = save(KEY, JSON.stringify(this.model));
          this.samples = []; this.notify("trained", stored ? "" : "Ready for this visit. Browser storage is unavailable.");
        } catch (e) { this.samples = []; this.notify("teaching", e.message); }
      };
      this.timer = setTimeout(() => finish(null, "The microphone did not open. Check its permission and try again."), 10000);
      try {
        const started = await this.mic.start(pcm => {
          if (finished || session !== this.session || this.state !== "capturing") return;
          for (const frame of extractor.push(pcm)) { const seq = segmenter.push(frame); heardLongTake ||= segmenter.tooLong; if (seq) { finish(seq); break; } }
        });
        if (!started || finished || session !== this.session) return;
        clearTimeout(this.timer);this.notify("capturing", String(this.samples.length));
        this.timer = setTimeout(() => finish(null, heardLongTake ? "That take was too long or noisy. Say only Momo, then pause." : "No clear Momo heard. Say it after the listening prompt, then pause."), 8000);
      } catch (e) { await finish(null, Microphone.errorText(e)); }
    }
    async cancelEnrollment() { ++this.session; clearTimeout(this.timer); await this.mic.stop(); this.samples = []; this.notify(this.model ? "off" : "untrained"); }
    async forget() { await this.stop(); this.model = null; try { phone?.removeItem(KEY); } catch (_) {} try { localStorage.removeItem(KEY); } catch (_) {} this.notify("untrained"); }
  }
  window.MooMicrophone = Microphone; window.MooWakeTracker = Tracker;
})();
