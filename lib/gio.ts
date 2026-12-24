/** Tiếng gió rít qua khe cửa và đồng hồ tích tắc, tự tạo bằng Web Audio. Trả về hàm tắt. */
export function windOn(): () => void {
  const c = new AudioContext(), out = c.createGain(); out.gain.setValueAtTime(0, c.currentTime); out.gain.linearRampToValueAtTime(1, c.currentTime + 2.5); out.connect(c.destination);
  const b = c.createBuffer(1, c.sampleRate * 6, c.sampleRate), d = b.getChannelData(0); let v = 0;
  for (let i = 0; i < d.length; i++) { v = (v + (Math.random() * 2 - 1) * 0.02) / 1.02; d[i] = v * 3.2; }
  for (let i = 0, n = c.sampleRate / 2; i < n; i++) d[i] = d[i] * (i / n) + d[d.length - n + i] * (1 - i / n); // nối vòng êm
  const wind = (type: BiquadFilterType, f: number, q: number, g: number, rate: number, swing: number) => {
    const s = c.createBufferSource(), k = c.createBiquadFilter(), a = c.createGain(), l = c.createOscillator(), m = c.createGain();
    s.buffer = b; s.loop = true; s.loopEnd = 5.5; k.type = type; k.frequency.value = f; k.Q.value = q; a.gain.value = g; l.frequency.value = rate; m.gain.value = swing; l.connect(m).connect(k.frequency); s.connect(k).connect(a).connect(out); s.start(0, Math.random() * 5); l.start();
  };
  wind("lowpass", 320, 0.6, 0.3, 0.07, 140); wind("bandpass", 620, 9, 0.34, 0.045, 210);
  let n = 0; const id = setInterval(() => { if (c.state !== "running") return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = "square"; o.frequency.value = n++ % 2 ? 1750 : 2150; g.gain.setValueAtTime(0.012, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035); o.connect(g).connect(out); o.start(t); o.stop(t + 0.04); }, 1000);
  const see = () => { if (document.hidden) c.suspend(); else c.resume(); }; document.addEventListener("visibilitychange", see);
  return () => { clearInterval(id); document.removeEventListener("visibilitychange", see); out.gain.cancelScheduledValues(c.currentTime); out.gain.setTargetAtTime(0, c.currentTime, 0.25); setTimeout(() => c.close(), 1200); };
}
