/**
 * The stage: a 1080x1920 page with the real app running in a phone, plus
 * captions, touches and a timeline. Everything is a function of the frame
 * number, so a render never depends on how fast the machine is.
 *
 * formats.js writes the storyboards with the helpers exported here. render.mjs
 * calls window.reel.frame(i), then takes a picture.
 */
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';

import App from '../../App';
import icon from '../../assets/icon.png';
import { CATALOGS } from '../../src/i18n';
import { formatAmount } from '../../src/logic/hydration';
import { darkTheme, lightTheme } from '../../src/theme';
import {
  DEFAULT_CUP_ML,
  DEFAULT_CUP_SIZES_ML,
  DEFAULT_SLEEP_MINUTES,
  DEFAULT_WAKE_MINUTES,
} from '../../src/types';
import listing from '../../store-assets/listing.json';
import copy from './copy.json';
import { PHONE, storage } from './native-stubs';

const { locale, theme } = window.REEL;
const FPS = 30;
/** Instagram's own buttons and text cover everything outside this box. */
const SAFE = { left: 60, top: 250, right: 920, bottom: 1500 };
const BEZEL = 11;

export const T = CATALOGS[locale];
export const COPY = copy[locale];
/** "Sip: Calm Water Reminder & Log", as the App Store has it, so people can find it. */
export const APP_NAME = listing.locales[locale === 'en' ? 'en-US' : locale].name;
export const ml = (amount) => formatAmount(amount, 'ml');

export const OUT = 'cubic-bezier(.16,1,.3,1)';
export const IN = 'cubic-bezier(.7,0,.84,0)';
export const INOUT = 'cubic-bezier(.65,0,.35,1)';
export const POP = 'cubic-bezier(.34,1.56,.64,1)';

/* ---------------------------------------------------------------- page */

document.documentElement.dataset.theme = theme;
for (const [name, value] of Object.entries(theme === 'dark' ? darkTheme : lightTheme)) {
  document.documentElement.style.setProperty(`--${name}`, value);
}

/** A strip of sea, one wave `period` wider than it needs to be per lap. */
function sea(id, y, height, period, laps) {
  const width = 1080 + period * laps;
  let d = `M0 1920`;
  for (let x = 0; x <= width; x += 10) d += `L${x} ${y + height * Math.sin((x / period) * 2 * Math.PI)}`;
  return `<svg id="${id}" class="sea" width="${width}" height="1920"><path d="${d}V1920Z"/></svg>`;
}

const gradient = (id, from, to, top, bottom) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${top}" y2="${bottom}"><stop stop-color="var(--${from})"/><stop offset="1" stop-color="var(--${to})"/></linearGradient>`;

document.body.innerHTML = `
  <svg width="0" height="0" style="position:absolute"><defs>${gradient('sea-blue', 'waterLight', 'waterDeep', 1460, 1900)}
    ${gradient('sea-green', 'waterDoneLight', 'waterDoneDeep', 1460, 1900)}${gradient('wipe-blue', 'waterLight', 'waterDeep', 0, 2700)}</defs></svg>
  <div id="sky"></div>
  ${sea('sea-back', 1448, 16, 720, 1)}
  <div id="window"><div id="phone"><div id="screen">
    <div id="app"></div>
    <div id="overlay"></div>
    <div id="status"><span id="clock"></span><i id="island"></i>
      <svg width="78" height="14" viewBox="0 0 78 14" fill="currentColor">
        <rect x="0" y="8" width="3.4" height="5" rx="1"/><rect x="5" y="5.6" width="3.4" height="7.4" rx="1"/>
        <rect x="10" y="3" width="3.4" height="10" rx="1"/><rect x="15" y="0.5" width="3.4" height="12.5" rx="1"/>
        <path d="M33 2.2c3 0 5.7 1.2 7.7 3.1l-1.6 1.7A8.8 8.8 0 0 0 33 4.6c-2.4 0-4.5.9-6.1 2.4l-1.6-1.7A11 11 0 0 1 33 2.2Zm0 4.3c1.8 0 3.4.7 4.6 1.8L36 10a4.3 4.3 0 0 0-6 0l-1.6-1.7A6.7 6.7 0 0 1 33 6.5Zm0 4.2c.7 0 1.3.3 1.7.7L33 13.2l-1.7-1.8c.4-.4 1-.7 1.7-.7Z"/>
        <rect x="48.5" y="1" width="24" height="11.5" rx="3.6" fill="none" stroke="currentColor" opacity=".4"/>
        <rect x="50.3" y="2.8" width="20.4" height="7.9" rx="2.1"/><path d="M74 4.8v4c.9-.3 1.5-1.1 1.5-2s-.6-1.7-1.5-2Z" opacity=".45"/>
      </svg></div>
    <i id="home-bar"></i>
    <div id="touch"><i id="finger"></i></div>
  </div></div></div>
  ${sea('sea-front', 1472, 12, 540, 2)}${sea('sea-done', 1472, 12, 540, 2)}
  <div id="ui"></div>
  <div id="end"></div>
  <div id="wipe"><svg width="1080" height="2700" viewBox="0 0 1080 2700"><path d="M0 60C180 0 360 0 540 60S900 120 1080 60V2640C900 2700 720 2700 540 2640S180 2580 0 2640Z"/></svg></div>`;

export const $ = (id) => document.getElementById(id);
export const ui = $('ui');
export const overlay = $('overlay');
const phone = $('phone');
const screen = $('screen');
const finger = $('finger');

/** Add HTML, get its first element back. */
export function add(html, parent = ui) {
  parent.insertAdjacentHTML('beforeend', html.trim());
  return parent.lastElementChild;
}

/** Shrink text until it fits: longer copy or another language never spills out. */
export function fit(el, maxHeight) {
  let size = parseFloat(getComputedStyle(el).fontSize);
  while ((el.scrollHeight > maxHeight || el.scrollWidth > el.clientWidth) && size > 24) {
    el.style.fontSize = `${(size -= 2)}px`;
  }
  return el;
}

/* ------------------------------------------------------------ timeline */

let seconds = 0;
let now = 0;
const tracks = [];
const everyFrame = [];
let events = [];
const cues = [];

/**
 * Animate with absolute times: track(el, [[1.2, {opacity: 0}], [1.6, {opacity: 1}, OUT]]).
 * Holds the first and last key outside that span. The easing is for arriving.
 */
export function track(el, keys) {
  const frames = keys.map(([t, style], i) => ({
    offset: Math.min(1, t / seconds),
    easing: keys[i + 1]?.[2] ?? 'linear',
    ...style,
  }));
  frames.unshift({ ...frames[0], offset: 0, easing: 'linear' });
  frames.push({ ...frames.at(-1), offset: 1 });
  const animation = el.animate(frames, { duration: seconds * 1000, fill: 'both' });
  animation.pause();
  tracks.push(animation);
  return el;
}

/** Run something once, on the frame that shows time `t`. */
export const at = (t, run) => events.push({ t, run });

/** Run something on every frame; it gets the time. */
export const onFrame = (run) => everyFrame.push(run);

/** Queue a clip from sfx/. `semitones` shifts its pitch. */
export const sound = (t, clip, gain = 1, semitones = 0) => cues.push({ t, clip, gain, semitones });

/** Fade and slide a block in at `from`, back out the same way at `to`. */
export function show(el, from, to = Infinity, { rise = 50, ease = OUT } = {}) {
  const keys = [
    [from, { opacity: 0, translate: `0 ${rise}px` }],
    [from + 0.4, { opacity: 1, translate: '0 0' }, ease],
  ];
  if (to < seconds) keys.push([to, { opacity: 1, translate: '0 0' }], [to + 0.22, { opacity: 0, translate: `0 ${rise}px` }, IN]);
  return track(el, keys);
}

/* -------------------------------------------------------------- camera */

/**
 * A framing: phone points `a`..`b` (0 = top of the screen, 852 = bottom) fill the
 * stage from row `top` down to the sea. The phone stays in the safe zone while
 * b - a is at least (1458 - top) / 2.07. `sink` pushes it under water.
 */
export function view(a, b, top = SAFE.top + 8, sink = 0) {
  const s = (1458 - top) / (b - a);
  const x = (SAFE.left + SAFE.right) / 2 - (PHONE.width / 2 + BEZEL) * s;
  return { transform: `translate(${x}px, ${top - (a + BEZEL) * s + sink}px) scale(${s})` };
}
export const camera = (keys) => track(phone, keys);

/** Camera keys: the phone goes under at `t` and comes up framed as `to`; change screens at t + 0.3. */
export function dive(t, from, to) {
  sound(t + 0.05, 'fill', 0.5);
  return [[t, view(...from)], [t + 0.28, view(...from, 1300), IN], [t + 0.32, view(...to, 1300)], [t + 0.85, view(...to), OUT]];
}

/** The sea turns green along with the bottle. */
export const seaGreen = (from, to = Infinity) =>
  track($('sea-done'), [
    [from, { opacity: 0 }],
    [from + 0.5, { opacity: 1 }],
    ...(to < seconds ? [[to, { opacity: 1 }], [to + 0.4, { opacity: 0 }]] : []),
  ]);

/** A wave sweeps up over everything; swap scenes at `t`, behind it. */
export function wipe(t) {
  track($('wipe'), [[t - 0.5, { translate: '0 1960px' }], [t + 0.5, { translate: '0 -2740px' }, INOUT]]);
  sound(t - 0.5, 'fill', 0.8);
}

/** Drops fly out from a point on the stage. */
export function burst(t, x, y, count = 22) {
  const colors = ['waterLight', 'waterDeep', 'waterDoneLight', 'success'];
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + ((i + 0.5) / count - 0.5) * 3.6;
    const speed = 620 + ((i * 7919) % 100) * 6.2;
    const size = 14 + ((i * 104729) % 100) / 4;
    const drop = add(`<i class="drop" style="left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:var(--${colors[i % 4]})"></i>`, document.body);
    document.body.insertBefore(drop, $('window'));
    track(drop, Array.from({ length: 10 }, (_, k) => {
      const s = (k / 9) * 1.1;
      return [t + s, { translate: `${Math.cos(angle) * speed * s}px ${Math.sin(angle) * speed * s + 900 * s * s}px`, opacity: k === 0 || k === 9 ? 0 : 1 - (k / 9) ** 3 }];
    }));
  }
}

/* ------------------------------------------------------------- the app */

const RealDate = Date;
const realFrame = window.requestAnimationFrame.bind(window);
const timers = new Map();
let wall = RealDate.now();
let timerId = 0;
const later = (run, t) => (timers.set(++timerId, { run, t }), timerId);

// The app's clock moves one video frame at a time. React itself captured the
// real timers when it was imported, so it still schedules normally.
window.setTimeout = (run, ms = 0) => later(run, now + ms / 1000);
window.requestAnimationFrame = (run) => later(() => run(now * 1000), now);
window.clearTimeout = window.cancelAnimationFrame = (id) => timers.delete(id);
window.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : [wall]));
  }
  static now() {
    return wall;
  }
};

/** Today at h:m on the phone's clock. A storyboard can skip ahead with it. */
export function setClock(hours, minutes = 0) {
  wall = new RealDate(wall).setHours(hours, minutes, 0, 0);
}

/** "9:20 AM" in the reel's language. */
export const clockTime = () =>
  new RealDate(wall).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

/** React commits, onLayout fires and React commits again, all in real time. */
async function settle() {
  await new Promise(realFrame);
  await new Promise(realFrame);
  await new Promise((done) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = done;
    port2.postMessage(0);
  });
}

const host = $('app');
let root;

/**
 * Launch the app fresh. `days` are totals for yesterday and back, `today` is
 * [[hour, minute, ml], …]. Without a goal it opens on onboarding.
 */
export async function launch({ goalMl = 2500, days = [], today = [] } = {}) {
  const entries = [];
  const log = (ago, hour, minute, amountMl) => {
    const date = new RealDate(wall);
    date.setDate(date.getDate() - ago);
    const timestamp = date.setHours(hour, minute, 0, 0);
    entries.push({ id: `${timestamp}`, timestamp, amountMl });
  };
  today.forEach(([hour, minute, amountMl]) => log(0, hour, minute, amountMl));
  days.forEach((total, i) => {
    for (let left = total, hour = 8; left > 0; left -= 500, hour += 2) log(i + 1, hour, 15, Math.min(left, 500));
  });
  storage.clear();
  if (goalMl) {
    // 67 kg and moderate is what suggests 2,500 ml
    storage.set('wr:settings', JSON.stringify({ weightKg: 67, activity: 'moderate', goalMl, units: 'ml',
      wakeMinutes: DEFAULT_WAKE_MINUTES, sleepMinutes: DEFAULT_SLEEP_MINUTES, cupSizesMl: DEFAULT_CUP_SIZES_ML,
      defaultCupMl: DEFAULT_CUP_ML, remindersEnabled: true }));
    storage.set('wr:entries', JSON.stringify(entries));
  }
  root?.unmount();
  root = createRoot(host);
  root.render(createElement(App));
  while (!host.textContent) await settle();
}

export const cup = (amount) => () => host.querySelector(`[aria-label="${T.log.logAmountA11y(ml(amount))}"]`);
export const tab = (label) => () => host.querySelector(`[role="tab"][aria-label="${label}"]`);
/** The app's own words on the phone right now. Throws if the app does not say that. */
export const text = (words) => () => {
  const walk = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    if (walk.currentNode.data !== words) continue;
    const range = document.createRange();
    range.selectNodeContents(walk.currentNode);
    return range;
  }
  throw new Error(`The app is not showing "${words}"`);
};

/** Type into the app's weight field, a key every 0.18 s. */
export const typeWeight = (t, value) =>
  [...value].forEach((_, i) => at(t + i * 0.18, () => {
    const input = host.querySelector('input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value.slice(0, i + 1));
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }));

/** An element's centre and size, in phone points. */
export function centre(el) {
  const outer = screen.getBoundingClientRect();
  const inner = el.getBoundingClientRect();
  const scale = outer.width / PHONE.width;
  return { x: (inner.left + inner.width / 2 - outer.left) / scale, y: (inner.top + inner.height / 2 - outer.top) / scale,
    width: inner.width / scale, height: inner.height / scale };
}

let touch = { x: PHONE.width * 0.8, y: PHONE.height * 1.02 };
/** The finger travels to whatever `find` returns, arriving at `t`. */
export function reach(t, find, travel = 0.4) {
  at(t - travel, () => {
    const to = centre(find());
    const [a, b] = [touch, to].map(({ x, y }) => ({ translate: `${x}px ${y}px` }));
    track(finger, [[t - travel, a], [t, b, INOUT]]);
    touch = to;
  });
}

/** Press a real button of the app at `t`; it reacts on release. `travel: 0` is off camera: no finger. */
export function press(t, find, { travel = 0.4, release = () => {} } = {}) {
  const send = (type, buttons) => {
    const el = find();
    const { left, top, width, height } = el.getBoundingClientRect();
    el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, buttons, clientX: left + width / 2, clientY: top + height / 2 }));
  };
  if (travel) {
    reach(t, find, travel);
    at(t, () => {
      const { x, y } = centre(find());
      touch = { x, y };
      track(finger, [[t, { scale: 1 }], [t + 0.06, { scale: 0.72 }], [t + 0.24, { scale: 1 }, OUT]]);
      track(finger, [[t, { translate: `${x}px ${y}px` }]]);
      track(add(`<i class="ring" style="left:${x}px;top:${y}px"></i>`, $('touch')), [[t, { opacity: 0.55, scale: 0.4 }], [t + 0.5, { opacity: 0, scale: 2.4 }, OUT]]);
    });
  }
  at(t, () => send('mousedown', 1));
  at(t + 0.1, () => {
    release();
    send('mouseup', 0);
    send('click', 0);
  });
}
/** When the finger is on screen: showFinger([from, to], …). */
export const showFinger = (...spans) =>
  track(finger, spans.flatMap(([from, to]) => [[from, { opacity: 0 }], [from + 0.25, { opacity: 1 }], [to, { opacity: 1 }], [to + 0.25, { opacity: 0 }]]));

/** Ring something on the phone's screen. */
export function spotlight(from, to, find, pad = 8) {
  at(from, () => {
    const { x, y, width, height } = centre(find());
    const box = `left:${x - width / 2 - pad}px;top:${y - height / 2 - pad}px;width:${width + 2 * pad - 4}px;height:${height + 2 * pad - 4}px`;
    track(add(`<i class="spot" style="${box}"></i>`, $('touch')),
      [[from, { opacity: 0, scale: 1.25 }], [from + 0.3, { opacity: 1, scale: 1 }, OUT], [to, { opacity: 1, scale: 1 }], [to + 0.2, { opacity: 0, scale: 1 }]]);
  });
}

/** Jump the Settings screen so that `words` sit `y` points down. */
export function scrollTo(words, y) {
  const found = text(words)();
  let pane = found.startContainer.parentElement;
  while (pane.scrollHeight <= pane.clientHeight || getComputedStyle(pane).overflowY === 'visible') pane = pane.parentElement;
  pane.scrollTop += centre(found).y - y;
}

/** iOS shrinks the bottle's percent to fit (adjustsFontSizeToFit); the web cuts it to "1…". */
function fitPercent() {
  for (const el of host.querySelectorAll('[dir="auto"]')) {
    if (!/^\d+%$/.test(el.textContent)) continue;
    el.style.zoom = '';
    el.style.zoom = Math.min(1, (el.clientWidth - 1) / el.scrollWidth);
  }
}

/* ------------------------------------------------------------ end card */

/** Icon, App Store name and what is true of the app. */
export function endCard(t, tagline = '') {
  const [name, rest] = APP_NAME.split(': ');
  const el = add(`<div class="card-end"><img src="${icon}"><h2>${name}</h2><h3>${rest}</h3>
    ${tagline && `<p class="tagline">${tagline}</p>`}<p class="trust">${COPY.trust.map((line) => `<span>${line}</span>`).join('')}</p></div>`, $('end'));
  if (tagline) fit(el.querySelector('.tagline'), 200);
  track($('end'), [[t - 0.25, { opacity: 0 }], [t, { opacity: 1 }]]);
  track(el.querySelector('img'), [[t - 0.1, { scale: 0.6 }], [t + 0.4, { scale: 1 }, POP]]);
  for (const [i, part] of [...el.children].slice(1).entries()) show(part, t + 0.02 + i * 0.07, Infinity, { rise: 34 });
  sound(t - 0.05, 'drop', 0.7, -3);
}

/* ----------------------------------------------------------- rendering */

/** Text a viewer could read that sits under Instagram's buttons: must be empty. */
function outsideSafeZone() {
  const bad = [];
  const range = document.createRange();
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const text = walk.currentNode;
    const el = text.parentElement;
    if (!text.data.trim() || el.closest('style,script')) continue;
    let opacity = 1;
    for (let up = el; up; up = up.parentElement) opacity *= getComputedStyle(up).opacity;
    if (opacity < 0.5 || getComputedStyle(el).visibility === 'hidden') continue;
    range.selectNodeContents(text);
    const { left, right, top, bottom } = range.getBoundingClientRect();
    if (right <= 0 || left >= 1080 || bottom <= 0 || top >= 1920 || left === right) continue;
    // The phone is faded out above the safe zone and under water below it.
    const masked = phone.contains(el);
    if (left < SAFE.left || right > SAFE.right || (!masked && (top < SAFE.top || bottom > SAFE.bottom))) bad.push(text.data.trim());
  }
  return bad;
}

/** formats.js hands over the storyboard to film. */
export const film = (format) => (window.reel = {
  cues,
  stills: format.stills,
  frames: Math.round(format.seconds * FPS),
  async start() {
    seconds = format.seconds;
    await document.fonts.ready;
    track($('sea-back'), [[0, { translate: '-720px' }], [seconds, { translate: '0' }]]);
    for (const id of ['sea-front', 'sea-done']) track($(id), [[0, { translate: '0' }], [seconds, { translate: '-1080px' }]]);
    track($('sea-done'), [[0, { opacity: 0 }]]);
    track($('wipe'), [[0, { translate: '0 1960px' }]]);
    track(finger, [[0, { opacity: 0 }]]);
    // a faint wash of sea under everything, so the gaps between sounds are not dead air
    for (let t = 0; t < seconds - 1; t += 1.3) sound(t, 'fill', 0.1, -14);
    await format.run();
    events = events.sort((a, b) => a.t - b.t);
  },
  async frame(i) {
    if (i > 0) wall += 1000 / FPS;
    now = i / FPS;
    for (const [id, { run, t }] of [...timers]) if (t <= now && timers.delete(id)) run();
    while (events.length && events[0].t <= now + 1e-6) await events.shift().run();
    for (const run of everyFrame) run(now);
    $('clock').textContent = new RealDate(wall).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/ .*/, '');
    for (const animation of tracks) animation.currentTime = now * 1000;
    await settle();
    fitPercent();
    return outsideSafeZone();
  },
});
