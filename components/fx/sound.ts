"use client";

import { media } from "@/lib/media";

/**
 * Sound engine (Web Audio API).
 * - Samples: the recorded laughs and effects in /public/audio, loaded once sound is turned on.
 * - Synth: small generated sounds, so every kind of interaction has its own voice.
 *
 * Sound stays OFF until the visitor turns it on (browsers also require a click first).
 * The choice is remembered in localStorage.
 */

export type Sample = "laugh1" | "laugh2" | "laugh3" | "impact" | "whoosh" | "alarm" | "granted" | "whisper";
export type Synth =
  | "hover" | "click" | "key" | "glitch" | "static" | "denied" | "boom" | "beat" | "open"
  | "blip" | "radio" | "crack" | "keys" | "lockon" | "pulse" | "ping" | "arcade" | "select" | "drop";
export type Sfx = Sample | Synth;

const SAMPLE_FILES: Record<Sample, string> = {
  laugh1: media("/audio/laugh-1.mp3"),
  laugh2: media("/audio/laugh-2.mp3"),
  laugh3: media("/audio/laugh-3.mp3"),
  impact: media("/audio/sfx-impact.mp3"),
  whoosh: media("/audio/sfx-whoosh.mp3"),
  alarm: media("/audio/sfx-alarm.mp3"),
  granted: media("/audio/sfx-granted.mp3"),
  whisper: media("/audio/sfx-whisper.mp3"),
};
const SAMPLE_GAIN: Partial<Record<Sample, number>> = { whoosh: 0.55, impact: 0.8, alarm: 0.55, whisper: 1.1 };

const KEY = "cdr-sound";
type Listener = (on: boolean) => void;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;
let droneNodes: { stop: () => void } | null = null;
let enabled = false;
const buffers: Partial<Record<Sample, AudioBuffer>> = {};
let loading: Promise<void> | null = null;
const listeners = new Set<Listener>();

function readPref(): boolean {
  try { return localStorage.getItem(KEY) === "on"; } catch { return false; }
}

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.6;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** Fetch and decode the sample files (once). */
function loadSamples() {
  const c = audio();
  if (!c || loading) return loading;
  loading = Promise.all(
    (Object.keys(SAMPLE_FILES) as Sample[]).map(async (k) => {
      try {
        const res = await fetch(SAMPLE_FILES[k]);
        buffers[k] = await c.decodeAudioData(await res.arrayBuffer());
      } catch { /* a missing sample just stays silent */ }
    }),
  ).then(() => undefined);
  return loading;
}

function env(g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function tone(type: OscillatorType, f0: number, f1: number, t: number, dur: number, peak: number, dest: AudioNode) {
  const c = ctx!;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t + dur);
  env(g, t, peak, Math.min(0.01, dur / 4), dur);
  o.connect(g).connect(dest);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(t: number, dur: number, peak: number, filter: BiquadFilterType, freq: number, dest: AudioNode, q = 1) {
  const c = ctx!;
  const s = c.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  const f = c.createBiquadFilter();
  f.type = filter;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = c.createGain();
  env(g, t, peak, 0.004, dur);
  s.connect(f).connect(g).connect(dest);
  s.start(t, Math.random() * 0.5);
  s.stop(t + dur + 0.05);
}

/** Simple feedback echo, used for the radar ping. */
function echo(dest: AudioNode, time = 0.22, fb = 0.35) {
  const c = ctx!;
  const d = c.createDelay(1);
  d.delayTime.value = time;
  const g = c.createGain();
  g.gain.value = fb;
  const input = c.createGain();
  input.connect(dest);
  input.connect(d);
  d.connect(g).connect(d);
  d.connect(dest);
  return input;
}

const lastPlayed: Partial<Record<Sfx, number>> = {};
const minGap: Partial<Record<Sfx, number>> = {
  hover: 0.06, blip: 0.06, radio: 0.08, key: 0.025, static: 0.3, glitch: 0.15, whoosh: 0.5,
  crack: 0.4, keys: 0.4, lockon: 0.4, pulse: 0.4, ping: 0.4, alarm: 0.8, arcade: 0.2, laugh1: 1.5, laugh2: 2, laugh3: 2,
};

function playSample(name: Sample, t: number) {
  const buf = buffers[name];
  if (!buf || !ctx || !master) { void loadSamples(); return; }
  const s = ctx.createBufferSource();
  s.buffer = buf;
  const g = ctx.createGain();
  g.gain.value = SAMPLE_GAIN[name] ?? 1;
  s.connect(g).connect(master);
  s.start(t);
}

export function play(name: Sfx) {
  if (!enabled) return;
  const c = audio();
  if (!c || !master) return;
  const t = c.currentTime + 0.005;
  const gap = minGap[name];
  if (gap && lastPlayed[name] && t - lastPlayed[name]! < gap) return;
  lastPlayed[name] = t;
  const m = master;

  if (name in SAMPLE_FILES) { playSample(name as Sample, t); return; }

  switch (name as Synth) {
    case "hover":
      tone("square", 2400, 1600, t, 0.035, 0.02, m);
      break;
    case "blip":
      tone("sine", 1300, 1700, t, 0.05, 0.05, m);
      break;
    case "radio": // menus: a crackle of radio static
      noise(t, 0.07, 0.07, "bandpass", 1800 + Math.random() * 1200, m, 4);
      tone("square", 90, 60, t, 0.05, 0.02, m);
      break;
    case "click":
      tone("sine", 160, 50, t, 0.12, 0.25, m);
      noise(t, 0.05, 0.12, "bandpass", 2600, m, 2);
      break;
    case "key":
      noise(t, 0.018, 0.06 + Math.random() * 0.03, "highpass", 3000 + Math.random() * 2500, m);
      break;
    case "keys": // ethical hacking: a burst of fast keystrokes
      for (let i = 0; i < 9; i++) noise(t + i * 0.045 + Math.random() * 0.02, 0.02, 0.08, "highpass", 2800 + Math.random() * 3000, m);
      break;
    case "crack": // VAPT: a lock being forced and snapping
      for (let i = 0; i < 3; i++) noise(t + i * 0.07, 0.04, 0.12, "bandpass", 3500 - i * 700, m, 6);
      tone("square", 900, 120, t + 0.22, 0.12, 0.08, m);
      noise(t + 0.22, 0.25, 0.18, "highpass", 1500, m);
      break;
    case "lockon": // bug bounty: targeting beeps that lock
      for (let i = 0; i < 3; i++) tone("square", 1500, 1500, t + i * 0.09, 0.04, 0.05, m);
      tone("sawtooth", 1800, 2600, t + 0.3, 0.25, 0.05, m);
      break;
    case "pulse": // network: data pulse sweeping across
      tone("sine", 220, 1600, t, 0.35, 0.1, m);
      tone("triangle", 440, 3200, t + 0.06, 0.3, 0.04, m);
      break;
    case "ping": { // SOC: sonar ping with echo
      const e = echo(m);
      tone("sine", 1250, 1180, t, 0.5, 0.18, e);
      break;
    }
    case "arcade": // academy: level-select chirp
      tone("square", 660, 660, t, 0.06, 0.06, m);
      tone("square", 990, 990, t + 0.07, 0.09, 0.06, m);
      break;
    case "select":
      [523, 659, 784, 1046].forEach((f, i) => tone("square", f, f, t + i * 0.06, 0.08, 0.05, m));
      break;
    case "drop": // deep sub drop for scene changes
      tone("sine", 140, 30, t, 0.9, 0.4, m);
      break;
    case "open":
      tone("sawtooth", 200, 900, t, 0.18, 0.05, m);
      break;
    case "glitch":
      for (let i = 0; i < 6; i++) tone("square", 80 + Math.random() * 1600, 40 + Math.random() * 400, t + i * 0.035 + Math.random() * 0.02, 0.03, 0.06, m);
      noise(t, 0.22, 0.1, "bandpass", 1200, m, 0.7);
      break;
    case "static":
      noise(t, 0.35, 0.09, "bandpass", 900 + Math.random() * 2000, m, 0.6);
      tone("sawtooth", 60, 30, t, 0.3, 0.06, m);
      break;
    case "denied":
      for (let i = 0; i < 3; i++) tone("square", 220, 200, t + i * 0.16, 0.12, 0.07, m);
      break;
    case "beat":
      tone("sine", 70, 38, t, 0.16, 0.35, m);
      tone("sine", 64, 34, t + 0.22, 0.2, 0.25, m);
      break;
    case "boom":
      tone("sine", 110, 26, t, 1.6, 0.6, m);
      tone("sawtooth", 55, 30, t, 1.2, 0.08, m);
      noise(t, 1.1, 0.25, "lowpass", 600, m);
      break;
  }
}

/** Low, unsettling ambient drone: detuned saws through a slowly breathing low-pass filter. */
function startDrone() {
  const c = audio();
  if (!c || !master || droneNodes) return;
  const out = c.createGain();
  out.gain.setValueAtTime(0.0001, c.currentTime);
  out.gain.exponentialRampToValueAtTime(0.06, c.currentTime + 3);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 160;
  lp.Q.value = 6;
  const lfo = c.createOscillator();
  const lfoGain = c.createGain();
  lfo.frequency.value = 0.07;
  lfoGain.gain.value = 90;
  lfo.connect(lfoGain).connect(lp.frequency);
  const oscs = [43.65, 44.1, 87.3].map((f, i) => {
    const o = c.createOscillator();
    o.type = i === 2 ? "triangle" : "sawtooth";
    o.frequency.value = f;
    o.connect(lp);
    o.start();
    return o;
  });
  lp.connect(out).connect(master);
  lfo.start();
  droneNodes = {
    stop: () => {
      const now = c.currentTime;
      out.gain.cancelScheduledValues(now);
      out.gain.setValueAtTime(out.gain.value, now);
      out.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      [...oscs, lfo].forEach((o) => o.stop(now + 0.7));
    },
  };
}

function stopDrone() {
  droneNodes?.stop();
  droneNodes = null;
}

export function isEnabled() { return enabled; }

export function setEnabled(on: boolean) {
  enabled = on;
  try { localStorage.setItem(KEY, on ? "on" : "off"); } catch { /* storage unavailable */ }
  if (on) { audio(); void loadSamples(); startDrone(); } else { stopDrone(); }
  listeners.forEach((l) => l(on));
}

/** Restore the saved choice. Audio itself only starts after the next user gesture. */
export function initFromPref() {
  enabled = readPref();
  listeners.forEach((l) => l(enabled));
  return enabled;
}

/** Call inside a user gesture: resumes audio, loads samples and the drone if sound is on. */
export function unlock() {
  if (!enabled) return;
  audio();
  void loadSamples();
  startDrone();
}

/** Resolves once samples are decoded (or immediately if sound is off). */
export function ready() {
  return enabled ? loadSamples() ?? Promise.resolve() : Promise.resolve();
}

export function pauseAmbient(paused: boolean) {
  if (!enabled) return;
  if (paused) stopDrone(); else startDrone();
}

export function subscribe(l: Listener) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}
