/**
 * Instagram Reels for Water Reminder: the real app (App.tsx) running in a phone,
 * filmed frame by frame in headless Chromium, with synthesized sounds.
 *
 *   node scripts/reels/render.mjs --batch=starter
 *   node scripts/reels/render.mjs --format=hydration-check [--locale=en|hi] [--theme=light|dark]
 *   node scripts/reels/render.mjs --format=vs-other-apps --stills=0,4.5,9    # PNGs only, to check a layout
 */
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const OUT = path.join(ROOT, 'out/reels');
const FPS = 30;

/** name, format, locale, theme */
const STARTER = [
  ['01-en-vs-other-apps', 'vs-other-apps', 'en', 'light'],
  ['02-en-hydration-check', 'hydration-check', 'en', 'light'],
  ['03-en-lockscreen-quicklog', 'lockscreen-quicklog', 'en', 'dark'],
  ['04-en-weight-calculator', 'weight-calculator', 'en', 'light'],
  ['05-en-dark-streak-loop', 'dark-streak-loop', 'en', 'dark'],
  ['06-en-sleep-no-nag', 'sleep-no-nag', 'en', 'dark'],
  ['07-hi-hydration-check', 'hydration-check', 'hi', 'light'],
  ['08-hi-weight-calculator', 'weight-calculator', 'hi', 'light'],
];

/**
 * Packages come from this repo after `npm install` (they are its screenshot
 * devDependencies), else from ../memory_chess, so nothing is added to package.json.
 */
function findModules() {
  const need = ['playwright-core', 'esbuild', 'react', 'react-dom', 'react-native-web', 'react-native-svg'];
  const dirs = [path.join(ROOT, 'node_modules')];
  for (let up = ROOT; up !== path.dirname(up); up = path.dirname(up)) {
    dirs.push(path.join(path.dirname(up), 'memory_chess/node_modules'));
  }
  const found = dirs.find((dir) => need.every((name) => existsSync(path.join(dir, name))));
  if (!found) throw new Error(`Run npm install first (needs ${need.join(', ')})`);
  return found;
}
const MODULES = findModules();
const load = createRequire(path.join(MODULES, 'x.js'));

/** formats.js + the real app -> one script for the page. */
async function bundle() {
  const stubs = path.join(HERE, 'native-stubs.js');
  const native = ['react-native', 'expo-status-bar', 'expo-localization', 'expo-notifications',
    'expo-store-review', 'expo-application', '@react-native-async-storage/async-storage'];
  const shared = ['react', 'react-dom', 'react-native-web', 'react-native-svg'];
  const { outputFiles } = await load('esbuild').build({
    entryPoints: [path.join(HERE, 'formats.js')],
    bundle: true,
    write: false,
    format: 'iife',
    jsx: 'automatic',
    nodePaths: [MODULES],
    alias: {
      ...Object.fromEntries(native.map((name) => [name, stubs])),
      // one copy of React, whichever node_modules the importer sits next to
      ...Object.fromEntries(shared.map((name) => [name, path.join(MODULES, name)])),
    },
    resolveExtensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.jsx', '.js', '.json'],
    mainFields: ['browser', 'module', 'main'],
    loader: { '.png': 'dataurl' },
    define: {
      global: 'window',
      __DEV__: 'false',
      'process.env.NODE_ENV': '"production"',
      'process.env.EXPO_PUBLIC_COUNTS_URL': '""', // no usage counts from a render
    },
  });
  return outputFiles[0].text;
}

async function launchBrowser() {
  const { chromium } = load('playwright-core');
  const args = ['--disable-lcd-text', '--font-render-hinting=none', '--enable-gpu-rasterization', '--ignore-gpu-blocklist',
    ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])];
  for (const channel of [undefined, 'chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel, args });
    } catch (error) {
      if (channel === 'msedge') throw error;
    }
  }
}

async function openStage(browser, script, { format, locale, theme }) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, locale: locale === 'hi' ? 'hi-IN' : 'en-US' });
  page.on('pageerror', (error) => console.error(`page: ${error.stack ?? error}`));
  page.on('console', (message) => message.type() === 'error' && console.error(`page: ${message.text()}`));
  await page.setContent(`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><style>${readFileSync(path.join(HERE, 'stage.css'), 'utf8')}</style></head><body></body></html>`);
  await page.evaluate((reel) => (window.REEL = reel), { format, locale, theme });
  await page.addScriptTag({ content: script });
  await page.evaluate(() => window.reel.start());
  const cdp = await page.context().newCDPSession(page);
  const shoot = async () =>
    Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true })).data, 'base64');
  return { page, shoot };
}

/** Frame by frame; returns the text that strayed under Instagram's buttons, if any. */
async function play({ page, shoot }, frames, onShot) {
  const strays = new Map();
  for (let i = 0; i < frames; i++) {
    for (const words of await page.evaluate((n) => window.reel.frame(n), i)) {
      strays.set(words, [strays.get(words)?.[0] ?? i, i]);
    }
    await onShot(i, shoot);
  }
  return [...strays].map(([words, span]) => `"${words}" at ${span.map((i) => (i / FPS).toFixed(2)).join('-')} s`);
}

async function stills(stage, reel, times) {
  const dir = path.join(OUT, 'stills');
  mkdirSync(dir, { recursive: true });
  const wanted = times.map((t) => Math.round(t * FPS));
  const strays = await play(stage, Math.max(...wanted) + 1, async (i, shoot) => {
    if (wanted.includes(i)) writeFileSync(path.join(dir, `${reel.name}-${(i / FPS).toFixed(2)}.png`), await shoot());
  });
  for (const stray of strays) console.log(`outside the safe zone: ${stray}`);
}

function run(command, ...args) {
  const { status, stdout, stderr } = spawnSync(command, args, { encoding: 'utf8', maxBuffer: 1e8 });
  if (status !== 0) throw new Error(`${command} failed: ${stderr}`);
  return stdout + stderr;
}
const ffmpeg = (...args) => run('ffmpeg', '-hide_banner', '-nostdin', '-nostats', '-y', ...args);

const METER = 'ebur128=peak=true:framelog=quiet';
/** Integrated loudness and true peak out of METER's summary. */
const read = (log) => ({ lufs: Number(log.match(/I:\s+(\S+) LUFS/)[1]), peak: Number(log.match(/Peak:\s+(\S+) dBFS/)[1]) });

/** The sound cues as an ffmpeg graph; clip 0 is input number `first`. */
function mix(cues, seconds, boost, first) {
  const clips = cues.map(({ t, gain, semitones }, i) =>
    `[${first + i}]asetrate=${Math.round(48000 * 2 ** (semitones / 12))},aresample=48000,volume=${gain},adelay=${Math.round(t * 1000)}:all=1[c${i}];`);
  return `${clips.join('')}${cues.map((_, i) => `[c${i}]`).join('')}amix=inputs=${cues.length}:normalize=0,` +
    `volume=${boost.toFixed(2)}dB,alimiter=limit=0.8:attack=2:release=80:level=0,apad,atrim=0:${seconds},aformat=channel_layouts=stereo`;
}

/** How much to turn the mix up to land on Instagram's -14 LUFS, limiter included. */
function findBoost(cues, clips, seconds) {
  let boost = 0;
  for (let pass = 0; pass < 12; pass++) {
    const { lufs } = read(ffmpeg(...clips, '-filter_complex', `${mix(cues, seconds, boost, 0)},${METER}`, '-f', 'null', '-'));
    if (Math.abs(lufs + 14) <= 0.1) return boost;
    boost += -14 - lufs;
  }
  throw new Error(`The sound does not reach -14 LUFS (${boost.toFixed(1)} dB of boost)`);
}

async function film(stage, reel) {
  const { frames, cues, stills: keyframes } = await stage.page.evaluate(() => JSON.parse(JSON.stringify(window.reel)));
  const seconds = frames / FPS;
  const clips = cues.flatMap(({ clip }) => ['-i', path.join(HERE, 'sfx', `${clip}.wav`)]);
  const boost = findBoost(cues, clips, seconds);

  const file = path.join(OUT, `${reel.name}.mp4`);
  const encoder = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'image2pipe', '-framerate', `${FPS}`, '-c:v', 'png', '-i', 'pipe:0', ...clips,
    '-filter_complex', `${mix(cues, seconds, boost, 1)}[a]`, '-map', '0:v', '-map', '[a]',
    // sRGB pixels -> tagged bt709 video, or players would shift the theme's colours
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-g', `${FPS * 2}`,
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', `${seconds}`, '-movflags', '+faststart', file,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = once(encoder, 'close');
  const strays = await play(stage, frames, async (i, shoot) => {
    if (!encoder.stdin.write(await shoot())) await once(encoder.stdin, 'drain');
  });
  encoder.stdin.end();
  if ((await done)[0] !== 0) throw new Error(`ffmpeg could not write ${file}`);

  const dir = path.join(OUT, 'previews');
  mkdirSync(dir, { recursive: true });
  keyframes.forEach((t, i) => ffmpeg('-ss', `${t}`, '-i', file, '-frames:v', '1', '-update', '1', path.join(dir, `${reel.name}-${i + 1}.png`)));
  return [...strays.map((stray) => `outside the safe zone: ${stray}`), ...verify(file, frames)];
}

/** The finished file, measured: everything that is not as ordered. */
function verify(file, frames) {
  const { streams, format } = JSON.parse(run('ffprobe', '-v', 'error', '-count_frames', '-show_streams', '-show_format', '-of', 'json', file));
  const video = streams.find((stream) => stream.codec_type === 'video');
  const audio = streams.find((stream) => stream.codec_type === 'audio');
  const { lufs, peak } = read(ffmpeg('-i', file, '-vn', '-af', METER, '-f', 'null', '-'));
  const seconds = Number(format.duration);
  console.log(`${path.basename(file)}  ${seconds.toFixed(2)} s  ${video.width}x${video.height} ${video.r_frame_rate} fps ${video.codec_name} ${video.pix_fmt}  ` +
    `${audio?.codec_name} ${audio?.sample_rate} Hz x${audio?.channels}  ${lufs} LUFS, peak ${peak} dB  ${(format.size / 1e6).toFixed(1)} MB`);
  const is = {
    '1080x1920': video.width === 1080 && video.height === 1920,
    '30 fps': video.r_frame_rate === '30/1' && Number(video.nb_read_frames) === frames,
    'h264 yuv420p bt709': video.codec_name === 'h264' && video.pix_fmt === 'yuv420p' && video.color_space === 'bt709',
    'aac stereo 48 kHz': audio?.codec_name === 'aac' && audio.channels === 2 && audio.sample_rate === '48000',
    [`${(frames / FPS).toFixed(1)} s long`]: Math.abs(seconds - frames / FPS) < 0.05,
    '-14 LUFS': Math.abs(lufs + 14) <= 0.5,
    'peak under -1 dB': peak <= -1,
  };
  return Object.keys(is).filter((name) => !is[name]).map((name) => `not ${name}`);
}

const { values: options } = parseArgs({
  options: {
    batch: { type: 'string' },
    format: { type: 'string' },
    locale: { type: 'string', default: 'en' },
    theme: { type: 'string' },
    stills: { type: 'string' },
  },
});

const reels = (options.batch
  ? STARTER
  : [[`${options.format}-${options.locale}`, options.format, options.locale, options.theme ?? STARTER.find((row) => row[1] === options.format)[3]]]
).map(([name, format, locale, theme]) => ({ name, format, locale, theme }));

const script = await bundle();
const browser = await launchBrowser();
for (const reel of reels) {
  const stage = await openStage(browser, script, reel);
  if (options.stills) {
    await stills(stage, reel, options.stills.split(',').map(Number));
  } else {
    for (const problem of await film(stage, reel)) {
      console.error(`  FAILED ${reel.name}: ${problem}`);
      process.exitCode = 1;
    }
  }
  await stage.page.close();
}
await browser.close();
if (options.batch) copyFileSync(path.join(HERE, 'posting-guide.md'), path.join(OUT, 'posting-guide.md'));
