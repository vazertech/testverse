class MooMicProcessor extends AudioWorkletProcessor {
  constructor() { super(); this.buffer = new Float32Array(1024); this.used = 0; }
  process(inputs, outputs) {
    for (const channel of outputs[0] || []) channel.fill(0);
    const samples = inputs[0] && inputs[0][0];
    if (samples) for (const value of samples) {
      this.buffer[this.used++] = value;
      if (this.used === this.buffer.length) {
        this.port.postMessage(this.buffer, [this.buffer.buffer]);
        this.buffer = new Float32Array(1024); this.used = 0;
      }
    }
    return true;
  }
}
registerProcessor("moo-mic", MooMicProcessor);
