/** The storyboards. Times are seconds; phone positions are points (393x852). */
import icon from '../../assets/icon.png';
import { calcGoalMl, formatAmount } from '../../src/logic/hydration';
import {
  $, APP_NAME, COPY, IN, INOUT, OUT, POP, T,
  add, at, burst, camera, centre, clockTime, cup, dive, endCard, film, fit, launch, ml, onFrame, overlay, press,
  reach, scrollTo, seaGreen, setClock, show, showFinger, sound, spotlight, tab, text, track, typeWeight, ui, view, wipe,
} from './stage';

/** Past days, yesterday first. Two misses in a row end a streak. */
const MET = [2750, 2500, 2850, 2600, 2500, 2750, 3000, 2500, 2650, 2500, 2800, 2500, 2600, 2750];
const MISSED = [1500, 1250, 2500, 1750];
/** `hours` -> a 250 ml glass at ten past each. */
const glasses = (...hours) => hours.map((hour) => [hour, 10, 250]);
const NINE = glasses(8, 9, 10, 11, 13, 14, 15, 16, 18);

const TICK = '<svg viewBox="-5 -5 34 34"><path d="M5 12.8l4.6 4.6L19.4 7.4"/></svg>';
const CROSS = '<svg viewBox="-5 -5 34 34"><path d="M6 6l12 12M18 6L6 18"/></svg>';

/* Framings under a caption: the top of the phone, the part of Home that says
 * what the reminders will do, and History's streak and chart. */
const TOP = [-11, 640, 490];
const HINT = [262, 770, 490];
const HISTORY = [54, 534, 464];

/* -------------------------------------------------------------- pieces */

const COVER = { opacity: 1, translate: '0 0', scale: 0.96 };
/** The hook is there in full on frame 1: that is the cover, and the reason to stop. Then a wave runs through its words. */
function hook(to, html, { sub = '', room = 440, size = 108 } = {}) {
  const words = html.replace(/<[^>]+>|[^ <]+/g, (part) => (part[0] === '<' ? part : `<span>${part}</span>`));
  const el = fit(add(`<div class="head" style="font-size:${size}px"><div class="hook">${words}</div>${sub && `<div class="sub">${sub}</div>`}</div>`), room);
  track(el, [[0, COVER], [0.35, { opacity: 1, translate: '0 0', scale: 1 }, OUT],
    [to, { opacity: 1, translate: '0 0', scale: 1 }], [to + 0.28, { opacity: 0, translate: '0 60px', scale: 1 }, IN]]);
  sound(0, 'drop', 0.8, -5);
  const spans = [...el.querySelectorAll('.hook span')];
  const crest = (i) => 0.3 + (0.5 * i) / spans.length;
  spans.forEach((word, i) => track(word, [[crest(i), { translate: '0 0' }], [crest(i) + 0.14, { translate: '0 -0.13em' }, OUT], [crest(i) + 0.45, { translate: '0 0' }, POP]]));
  sound(crest(spans.findIndex((word) => word.closest('mark'))), 'drop', 0.4, 7);
  return el;
}

/** Something true of the app, above the phone that shows it. */
function claim(from, to, html, small = '') {
  const el = add(`<div class="claim"><i></i><div class="check">${TICK}<div><b>${html}</b>${small && `<small>${small}</small>`}</div></div></div>`);
  fit(el.querySelector('.check div'), 164);
  show(el, from, to, { rise: -36 });
  track(el.querySelector('svg'), [[from + 0.16, { scale: 0 }], [from + 0.5, { scale: 1 }, POP]]);
  sound(from + 0.2, 'drop', 0.55, 5);
}

/** The last glass: the bottle, the sea and the reminder line all turn. */
function lastGlass(t, travel, until) {
  press(t, cup(250), { travel });
  sound(t, 'tap', 0.8);
  sound(t + 0.1, 'fill', 0.9);
  sound(t + 0.4, 'chime', 0.9);
  seaGreen(t + 0.1, until);
}

/* ------------------------------------------------------------- formats */

const hydrationCheck = {
  seconds: 11,
  stills: [0, 4.7, 7.2, 8.8],
  async run() {
    const c = COPY['hydration-check'];
    setClock(8);
    await launch({ days: MISSED });

    hook(2.1, c.hook, { sub: c.sub, size: 112, room: 360 });
    const all = view(-11, 762);
    camera([[0, view(-11, 700, 650)], [2.1, view(-11, 680, 650)], [2.75, all, INOUT], [7.5, all], [8.05, view(-11, 640, 760), INOUT]]);

    // Ten glasses: the phone's clock runs through a whole day, so nobody is told to chug
    const lapse = add(`<div class="lapse"><small>${c.lapse}</small><b></b></div>`);
    onFrame(() => (lapse.lastElementChild.textContent = clockTime()));
    show(lapse, 2.7, 7.3);
    showFinger([2.6, 6.8]);
    const taps = [3.0, 3.5, 3.95, 4.35, 4.7, 5.02, 5.32, 5.6, 5.88, 6.45];
    const scale = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16];
    taps.forEach((t, i) => {
      press(t, cup(250), { travel: i ? 0.1 : 0.45, release: () => setClock(8, 5 + i * 75) });
      sound(t, 'tap', 0.5);
      sound(t + 0.1, 'drop', 0.75, scale[i]);
      sound(t + 0.1, 'fill', i === 9 ? 0.7 : 0.2, i);
    });
    sound(6.75, 'chime');
    seaGreen(6.55, 9.35);
    burst(6.75, 490, 760);

    const cta = fit(add(`<div class="head cta"><div class="hook">${c.cta}</div><div class="sub">${c.ask}</div></div>`), 470);
    show(cta, 7.65, 9.25);
    sound(7.7, 'drop', 0.5, 3);
    endCard(9.5);
  },
};

/** "Other apps" against this one; `night` is the variant about leaving you alone. */
const versus = (key, night) => ({
  seconds: 13.2,
  stills: night ? [0, 4.9, 8, 11] : [0, 4.9, 9.4, 11.2],
  async run() {
    const c = COPY[key];
    setClock(20, 10);
    await launch({ days: MET, today: NINE });

    hook(1.5, c.hook, { room: 620, size: 132 });
    const buoy = add(`<img class="buoy" src="${icon}">`, document.body);
    onFrame((now) => Object.assign(buoy.style, { translate: `0 ${14 * Math.sin(now * 2.6)}px`, rotate: `${5 * Math.sin(now * 2 + 0.6)}deg` }));
    track(buoy, [[1.45, { top: '950px' }], [1.85, { top: '1640px' }, IN]]);

    // The list slams in, then each line gets its cross
    const turn = 5.6;
    const list = add('<div style="height:1200px"></div>');
    show(add(`<div class="others">${c.others}</div>`, list), 1.75);
    c.bad.forEach((line, i) => {
      const t = 2.1 + i * 0.78;
      const row = add(`<div class="row" style="top:${240 + i * 204}px"><b>${line}</b>${CROSS}</div>`, list);
      fit(row.firstElementChild, 140);
      track(row, [[t - 0.16, { opacity: 0, scale: 1.2 }], [t, { opacity: 1, scale: 1 }, IN]]);
      track(row, [[t, { translate: '0 0' }], [t + 0.04, { translate: '9px 7px' }], [t + 0.08, { translate: '-8px -5px' }], [t + 0.13, { translate: '4px 2px' }], [t + 0.18, { translate: '0 0' }]]);
      track(row.lastElementChild, [[t + 0.2, { opacity: 0, scale: 2.2, rotate: '-50deg' }], [t + 0.34, { opacity: 1, scale: 1, rotate: '0deg' }, IN]]);
      sound(t, 'tap', 1, -9);
      sound(t + 0.34, 'tap', 0.9, -2);
    });
    wipe(turn);
    at(turn, () => list.remove());

    const enter = [[turn - 0.05, view(...TOP, 1300)], [turn, view(...TOP, 60)], [turn + 0.9, view(...TOP), OUT]];
    if (night) {
      claim(5.9, 8.55, c.good[0], `“${T.home.doneForToday}”`);
      camera([...enter, [6.6, view(...TOP)], [7.1, view(...HINT), INOUT], ...dive(8.5, HINT, [-11, 770, 490]), [9.75, view(-11, 770, 490)], [10.35, view(...HINT), INOUT]]);
      showFinger([6.5, 7.7]);
      lastGlass(7.2, 0.5, 8.6);
      spotlight(7.65, 8.45, text(T.home.doneForToday));
      at(8.8, async () => {
        setClock(22, 5);
        await launch({ days: MET, today: NINE.slice(1) });
      });
      claim(9.1, 11.45, c.good[1], `“${T.home.noneTonight}”`);
      const late = add(`<div class="lapse" style="top:250px"><b style="font-size:42px"></b></div>`);
      onFrame(() => (late.lastElementChild.textContent = `🌙 ${clockTime()}`));
      show(late, 9.3, 11.45);
      spotlight(10.35, 11.5, text(T.home.noneTonight));
      sound(10.4, 'drop', 0.4);
    } else {
      claim(5.9, 7.6, c.good[0]);
      claim(7.85, 9.75, c.good[1]);
      claim(10, 11.45, c.good[2]);
      camera([...enter, [7.6, view(...TOP)], [8.15, view(...HINT), INOUT], ...dive(9.65, HINT, [150, 617, 490])]);
      showFinger([7.8, 9]);
      lastGlass(8.4, 0.45, 9.75);
      spotlight(8.85, 9.6, text(T.home.doneForToday));
      press(9.95, tab(T.tabs.settings), { travel: 0 });
      at(10.1, () => scrollTo(T.settings.sectionSchedule, 170));
    }
    endCard(11.7, c.tagline);
  },
});

const lockscreenQuicklog = {
  seconds: 11.4,
  stills: [0, 1.6, 4.1, 8.8],
  async run() {
    const c = COPY['lockscreen-quicklog'];
    setClock(14);
    await launch({ days: [...MET, ...MISSED], today: glasses(8, 9, 10, 11, 12, 13) });
    const [title, body] = T.notifications.messages[0];
    const date = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

    const swell = (y, height, color) => `<path fill="${color}" d="M0 852V${y}Q60 ${y - height} 118 ${y}T236 ${y}T354 ${y}T473 ${y}V852Z"/>`;
    const lock = add(`<div class="lock"><svg width="473" height="900">${swell(250, 50, '#5fb4d455')}${swell(380, -46, '#1f739f88')}${swell(540, 54, '#0a3350aa')}${swell(700, -40, '#03182acc')}</svg>
      <p class="date">${date}</p><p class="time">2:00</p>
      <i class="dim"></i>
      <div class="acts"><p>${T.notifications.quickLog(ml(250))}</p><p>${T.notifications.snooze}</p></div>
      <div class="banner"><img src="${icon}"><div><b>${title}</b>${body}</div><time>${c.now}</time></div></div>`, overlay);
    const [dim, acts, banner] = ['.dim', '.acts', '.banner'].map((name) => lock.querySelector(name));

    hook(2.1, c.hook, { room: 350 });
    const whole = [-11, 700, 658];
    const close = [214, 797];
    camera([[0, view(...whole, 26)], [0.6, view(...whole), OUT], [2.1, view(...whole)], [2.75, view(...close), INOUT],
      [4.75, view(...close)], [5.3, view(...TOP), INOUT], ...dive(7.1, TOP, HISTORY)]);

    // It arrives, opens on a long press, and goes when a button is tapped
    sound(0.9, 'notif');
    const rest = { opacity: 1, translate: '0 0', scale: 1 };
    const open = { opacity: 1, translate: '0 -118px', scale: 1.02 };
    track(banner, [[0.85, { opacity: 0, translate: '0 90px', scale: 0.86 }], [1.3, rest, OUT],
      [3.0, rest], [3.35, { ...rest, scale: 0.955 }, INOUT], [3.7, open, POP], [4.5, open], [4.72, { opacity: 0, translate: '0 -118px', scale: 0.9 }, IN]]);
    track(acts, [[3.4, { opacity: 0, translate: '0 -90px', scale: 0.5 }], [3.74, rest, OUT], [4.5, rest], [4.72, { opacity: 0, translate: '0 0', scale: 0.9 }, IN]]);
    track(dim, [[3.35, { opacity: 0 }], [3.65, { opacity: 1 }], [4.6, { opacity: 1 }], [4.8, { opacity: 0 }]]);
    showFinger([2.6, 4.55]);
    reach(3.0, () => banner.lastElementChild);
    sound(3.4, 'tap', 0.7, -7);
    press(4.2, () => acts.firstElementChild);
    track(acts.firstElementChild, [[4.19, { background: 'transparent' }], [4.22, { background: 'rgba(255,255,255,.28)' }]]);
    sound(4.2, 'tap');
    sound(4.3, 'drop', 0.9);

    // Logged in the background: the glass is already there when the phone unlocks
    press(4.8, cup(250), { travel: 0 });
    track(lock, [[4.8, { translate: '0 0' }], [5.3, { translate: '0 -880px' }, INOUT]]);
    track($('status'), [[4.95, { color: '#fff' }], [5.1, { color: 'var(--text)' }]]);
    track($('clock'), [[4.95, { opacity: 0 }], [5.1, { opacity: 1 }]]);
    sound(4.9, 'fill', 0.8);
    claim(5.35, 7.05, c.logged);

    press(7.4, tab(T.tabs.history), { travel: 0 });
    claim(7.75, 9.75, c.streak);
    sound(8.1, 'chime', 0.9);
    spotlight(8.1, 9.7, text(T.history.streak(14)), 14);
    endCard(9.95);
  },
};

const KG = [55, 65, 75, 85, 95, 105];
const LEVELS = ['sedentary', 'moderate', 'active'];

const weightCalculator = {
  seconds: 13,
  stills: [0, 1.6, 5, 10.5],
  async run() {
    const c = COPY['weight-calculator'];
    setClock(9);
    await launch({ goalMl: 0 });

    hook(2, c.hook, { sub: c.find, room: 420 });
    // down to the suggestion (70 kg until something is typed), wherever the language puts it
    const peek = [-11, centre(text(ml(calcGoalMl(70, 'moderate')))()).y + 34, 715];
    camera([[0, view(...peek, 26)], [0.5, view(...peek), OUT], [2, view(...peek)], [2.35, view(...peek, 1300), IN]]);
    typeWeight(0.9, '65');
    sound(0.9, 'tap', 0.8, 2);
    sound(1.08, 'tap', 0.8, 4);
    sound(1.15, 'drop', 0.7, 2);

    // Six cards, each long enough to pause on
    const first = 2.5;
    const each = 1.45;
    const last = first + each * KG.length;
    const pause = add(`<div class="pause"><svg viewBox="0 0 24 24"><rect x="4.5" y="3" width="5" height="18" rx="1.8"/><rect x="14.5" y="3" width="5" height="18" rx="1.8"/></svg><div><b>${c.pause}</b><span>${c.ask}</span></div></div>`);
    fit(pause.lastElementChild, 160);
    show(pause, first - 0.25, last, { rise: -30 });
    const weights = add(`<div class="weights">${KG.map((kg) => `<span>${kg} kg</span>`).join('')}</div>`);
    show(weights, first - 0.2, last);
    show(add(`<div class="fine">${c.note}</div>`), first - 0.1, last);
    KG.forEach((kg, i) => {
      const t = first + i * each;
      const rows = LEVELS.map((level) => {
        const goal = calcGoalMl(kg, level);
        return `<p><span>${T.fields[level]}</span><b>${formatAmount(goal, 'ml')}</b><small>${formatAmount(goal, 'oz')}</small></p>`;
      });
      const card = add(`<div class="calc"><label>${T.fields.weightLabel}</label><strong>${kg} <i>kg</i></strong><label>${T.onboarding.suggestedGoal}</label>${rows.join('')}</div>`);
      // Each card takes over within one frame, so the numbers are clean wherever you pause
      const gone = t + each;
      const stays = i === KG.length - 1; // until the end card covers it
      track(card, [[t - 0.01, { opacity: 0, scale: 0.94 }], [t, { opacity: 1, scale: 0.94 }], [t + 0.3, { opacity: 1, scale: 1 }, OUT],
        ...(stays ? [] : [[gone - 0.01, { opacity: 1, scale: 1 }], [gone, { opacity: 0, scale: 1 }]])]);
      const idle = { background: 'transparent', borderColor: 'var(--border)', color: 'var(--textSecondary)' };
      const picked = { background: 'var(--accentSoft)', borderColor: 'var(--accent)', color: 'var(--accent)' };
      track(weights.children[i], [[t - 0.01, idle], [t, picked], ...(stays ? [] : [[gone - 0.01, picked], [gone, idle]])]);
      sound(t, 'tap', 0.7, i);
      sound(t + 0.06, 'drop', 0.65, [0, 2, 4, 7, 9, 12][i]);
    });
    sound(first - 0.45, 'fill', 0.5);
    endCard(last + 0.25, c.ask);
  },
};

const darkStreakLoop = {
  seconds: 10.2,
  stills: [0, 4, 5.8, 8],
  async run() {
    const evening = async () => {
      setClock(20, 10);
      await launch({ days: [...MET.slice(0, 6), ...MISSED], today: NINE });
    };
    await evening();

    const first = hook(2, COPY['dark-streak-loop'].hook);
    const start = [-11, 660, 740];
    const all = [-11, 762];
    const hint = [186, 770];
    camera([[0, view(...start)], [2, view(-11, 640, 740)], [2.7, view(...all), INOUT], [4.5, view(...all)], [5.1, view(...hint), INOUT],
      ...dive(6.2, hint, HISTORY), ...dive(9.1, HISTORY, start)]);
    showFinger([2.5, 4]);
    lastGlass(3.3, 0.8, 9.1);
    burst(3.75, 490, 740);
    spotlight(5.1, 6.1, text(T.home.doneForToday));
    press(6.5, tab(T.tabs.history), { travel: 0 });
    claim(6.85, 9.05, T.home.doneForToday, APP_NAME);
    spotlight(7.3, 9, text(T.history.streak(7)), 14);

    // Surface as frame 1 left it, so the Reel loops without a cut
    at(9.4, evening);
    track(ui.appendChild(first.cloneNode(true)), [[9.5, { ...COVER, opacity: 0, translate: '0 50px' }], [10, COVER, OUT]]);
  },
};

film({
  'hydration-check': hydrationCheck,
  'vs-other-apps': versus('vs-other-apps', false),
  'sleep-no-nag': versus('sleep-no-nag', true),
  'lockscreen-quicklog': lockscreenQuicklog,
  'weight-calculator': weightCalculator,
  'dark-streak-loop': darkStreakLoop,
}[window.REEL.format]);
