// Deterministic SFX kit: 16-bit mono WAVs written to public/sfx/. No downloads.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SR = 44100;
const OUT = join(dirname(fileURLToPath(import.meta.url)), "public", "sfx");
mkdirSync(OUT, { recursive: true });

let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const buf = (sec) => new Float32Array(Math.round(sec * SR));

const lowpass = (x, hz) => {
  const a = 1 - Math.exp((-2 * Math.PI * hz) / SR);
  let y = 0;
  for (let i = 0; i < x.length; i++) { y += a * (x[i] - y); x[i] = y; }
  return x;
};
const reverb = (x, mix = 0.18) => {
  const taps = [[0.029, 0.5], [0.047, 0.4], [0.071, 0.3]];
  const out = Float32Array.from(x);
  for (const [d, g] of taps) {
    const off = Math.round(d * SR);
    for (let i = off; i < x.length; i++) out[i] += x[i - off] * g * mix;
  }
  return out;
};
const svf = (x, freqFn, q) => {
  let low = 0, band = 0;
  const out = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) {
    const f = 2 * Math.sin((Math.PI * freqFn(i / SR)) / SR);
    low += f * band;
    const high = x[i] - low - q * band;
    band += f * high;
    out[i] = band;
  }
  return out;
};

const pop = () => {
  const x = buf(0.18); let ph = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * (180 + 340 * Math.exp(-t * 30))) / SR;
    x[i] = Math.sin(ph) * Math.min(1, t / 0.002) * Math.exp(-t * 28);
  }
  return lowpass(x, 6000);
};
const click = () => {
  const x = buf(0.08); let prev = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / SR, n = rnd(), hp = n - prev; prev = n;
    x[i] = (hp * 0.6 + Math.sin(2 * Math.PI * 1800 * t) * 0.4) * Math.exp(-t * 90);
  }
  return x;
};
const whoosh = (dur, f0, f1) => {
  const n = buf(dur);
  for (let i = 0; i < n.length; i++) n[i] = rnd();
  const b = svf(n, (t) => f0 + (f1 - f0) * (t / dur), 0.9);
  for (let i = 0; i < b.length; i++) {
    const t = i / SR, env = Math.pow(Math.sin(Math.PI * Math.min(1, t / dur)), 2);
    b[i] *= env * 0.5;
  }
  return lowpass(b, 7000);
};
const chime = () => {
  const x = buf(0.6);
  for (let i = 0; i < x.length; i++) {
    const t = i / SR;
    const s = Math.sin(2 * Math.PI * 880 * t) + 0.5 * Math.sin(2 * Math.PI * 1318.5 * t) + 0.25 * Math.sin(2 * Math.PI * 1760 * t);
    x[i] = s * Math.min(1, t / 0.003) * Math.exp(-t * 7);
  }
  return lowpass(reverb(x), 6500);
};
const ping = () => {
  const x = buf(0.45);
  const note = (f, start) => {
    for (let i = Math.round(start * SR); i < x.length; i++) {
      const t = i / SR - start;
      x[i] += (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(2 * Math.PI * f * 2 * t)) * Math.min(1, t / 0.003) * Math.exp(-t * 14);
    }
  };
  note(1175, 0); note(1568, 0.11);
  return lowpass(reverb(x, 0.12), 6500);
};
const hit = () => {
  const x = buf(0.3); let ph = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * (45 + 50 * Math.exp(-t * 25))) / SR;
    x[i] = (Math.sin(ph) * Math.exp(-t * 14) + rnd() * 0.15 * Math.exp(-t * 120)) * Math.min(1, t / 0.002);
  }
  return lowpass(x, 2500);
};

const write = (name, data, peak = 0.85) => {
  let m = 0;
  for (const v of data) m = Math.max(m, Math.abs(v));
  const g = m > 0 ? peak / m : 1;
  const fade = Math.round(0.004 * SR);
  const pcm = Buffer.alloc(44 + data.length * 2);
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + data.length * 2, 4); pcm.write("WAVE", 8);
  pcm.write("fmt ", 12); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(1, 22);
  pcm.writeUInt32LE(SR, 24); pcm.writeUInt32LE(SR * 2, 28); pcm.writeUInt16LE(2, 32); pcm.writeUInt16LE(16, 34);
  pcm.write("data", 36); pcm.writeUInt32LE(data.length * 2, 40);
  let pk = 0, clip = 0;
  for (let i = 0; i < data.length; i++) {
    const tail = Math.min(1, (data.length - 1 - i) / fade);
    const v = data[i] * g * tail;
    pk = Math.max(pk, Math.abs(v));
    if (Math.abs(v) >= 0.999) clip++;
    pcm.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(v * 32767))), 44 + i * 2);
  }
  writeFileSync(join(OUT, `${name}.wav`), pcm);
  console.log(`${name.padEnd(7)} ${(data.length / SR).toFixed(2)}s  peak ${pk.toFixed(2)}  clipped ${clip}`);
};

write("pop", pop());
write("click", click());
write("whoosh", whoosh(0.6, 400, 3000));
write("swipe", whoosh(0.45, 1800, 600));
write("chime", chime());
write("ping", ping());
write("hit", hit());
