/**
 * Synthesizes the Reels' sound effects with ffmpeg alone (no samples, so nothing
 * to license) into sfx/*.wav, 48 kHz mono. Only needed again to change a sound.
 *
 *   node scripts/reels/sfx.mjs
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'sfx');
mkdirSync(DIR, { recursive: true });

/** A sine from `t0` whose pitch moves from `hz` by `sweep` Hz per second, dying away at `decay`. */
const chirp = (t0, hz, sweep, decay, gain, attack = 900) => {
  const t = `max(t-${t0.toFixed(3)},0)`;
  return `${gain.toFixed(3)}*(1-exp(-${t}*${attack}))*exp(-${t}*${decay.toFixed(0)})*sin(2*PI*${t}*(${hz.toFixed(0)}+${(sweep / 2).toFixed(0)}*${t}))`;
};
/** A struck bar: the overtones fade faster than the note. */
const note = (t0, hz, decay, gain) =>
  [[1, 1, 1], [2, 0.28, 1.7], [3, 0.1, 2.6], [4.07, 0.07, 5]].map(([k, g, d]) => chirp(t0, hz * k, 0, decay * d, gain * g)).join('+');

const synth = (seconds, ...terms) => `aevalsrc='${terms.join('+')}':s=48000:d=${seconds}`;

/** A bottle filling: noise whose pitch climbs as the air left in it shrinks... */
const whoosh = Array.from({ length: 12 }, (_, i) => {
  const hz = 280 * 1.19 ** i;
  return `anoisesrc=c=pink:r=48000:d=1.1:a=1:seed=${i + 1},bandpass=f=${hz.toFixed(0)}:w=${(hz * 0.22).toFixed(0)},asetnsamples=64,` +
    `volume='3*exp(-pow((t-${(0.14 + i * 0.058).toFixed(3)})/0.11,2))':eval=frame[w${i}]`;
});
/** ...and a scatter of soft bubbles. */
const random = (i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
const bubbles = Array.from({ length: 46 }, (_, i) => {
  const at = 0.02 + 0.86 * ((i + random(i)) / 46);
  return chirp(at, 380 + 900 * at + 420 * random(i + 100), 3200, 38 + 30 * random(i + 200), 0.025 + 0.06 * random(i + 300) ** 2, 220);
});

const CLIPS = {
  tap: `${synth(0.12, `0.9*(1-exp(-t*1500))*exp(-t*58)*sin(2*PI*(330*t+7.6*(1-exp(-t*90))))`, chirp(0, 2300, 0, 240, 0.2))}`,
  drop: `${synth(0.5, chirp(0.004, 640, 9000, 26, 0.85), chirp(0.085, 1180, 11000, 40, 0.3), `0.12*(random(0)*2-1)*exp(-t*700)`)},aecho=0.9:0.5:38|71:0.16|0.09`,
  fill: `${whoosh.join(';')};${synth(1.1, ...bubbles)}[b];${whoosh.map((_, i) => `[w${i}]`).join('')}[b]amix=inputs=${whoosh.length + 1}:normalize=0,afade=t=out:st=0.85:d=0.25`,
  chime: `${synth(2.1, note(0, 523.25, 3.2, 0.3), note(0.07, 659.25, 3.2, 0.28), note(0.14, 783.99, 3.1, 0.27), note(0.23, 1046.5, 2.6, 0.32),
    `0.11*(1-exp(-t*14))*exp(-t*2)*(sin(2*PI*261.63*t)+0.6*sin(2*PI*392*t))`)},aecho=0.9:0.6:90|160:0.2|0.12,lowpass=f=9000,afade=t=out:st=1.6:d=0.5`,
  notif: `${synth(1.1, note(0, 783.99, 9, 0.5), note(0.13, 1174.66, 5.5, 0.6))},aecho=0.9:0.5:60|110:0.15|0.08,afade=t=out:st=0.8:d=0.3`,
};

const ffmpeg = (...args) => {
  const { status, stderr } = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', '-y', ...args], { encoding: 'utf8' });
  if (status !== 0) throw new Error(stderr);
  return stderr;
};

for (const [name, graph] of Object.entries(CLIPS)) {
  // Every clip peaks at -3 dBFS, so the gains in formats.js compare like with like.
  const peak = Number(ffmpeg('-filter_complex', `${graph},astats`, '-f', 'null', '-').match(/Peak level dB: (\S+)/)[1]);
  ffmpeg('-filter_complex', `${graph},volume=${(-3 - peak).toFixed(2)}dB`, '-ac', '1', '-ar', '48000', '-c:a', 'pcm_s16le', path.join(DIR, `${name}.wav`));
  console.log(`${name}.wav  raw peak ${peak} dB`);
}
