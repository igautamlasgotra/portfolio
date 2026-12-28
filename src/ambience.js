/* Night ambience synthesised in the browser: filtered-noise wind plus sparse
   plucked notes on a Japanese in-sen scale. No audio file, nothing to license. */
const SCALE = [146.83, 155.56, 196, 220, 261.63, 293.66, 311.13, 392];

export function createAmbience() {
  let ctx, master, timer;

  function build() {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3; }
    const wind = ctx.createBufferSource();
    wind.buffer = buf; wind.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 420;
    const lfo = ctx.createOscillator(), depth = ctx.createGain();
    lfo.frequency.value = 0.07; depth.gain.value = 220;
    lfo.connect(depth).connect(lp.frequency);
    const wg = ctx.createGain(); wg.gain.value = 0.35;
    wind.connect(lp).connect(wg).connect(master);
    wind.start(); lfo.start();
  }

  function pluck() {
    const t = ctx.currentTime;
    const f = SCALE[Math.floor(Math.random() * SCALE.length)];
    [[1, 0.16], [2, 0.05], [3.01, 0.02]].forEach(([mul, vol]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = f * mul;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.6 / mul);
      o.connect(g).connect(master);
      o.start(t); o.stop(t + 3.7);
    });
    timer = setTimeout(pluck, 1100 + Math.random() * 2600);
  }

  return {
    async play() {
      if (!ctx) build();
      await ctx.resume();
      master.gain.setTargetAtTime(0.6, ctx.currentTime, 0.8);
      clearTimeout(timer); timer = setTimeout(pluck, 500);
    },
    pause() {
      clearTimeout(timer);
      ctx?.suspend();
    },
    destroy() { clearTimeout(timer); ctx?.close(); },
  };
}
