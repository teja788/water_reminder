import type { Strings } from './en';

/**
 * Kannada, polite (ನೀವು, "-ಇ/-ಇರಿ"). A reminder is a ಜ್ಞಾಪನೆ, as in iOS Kannada.
 * iOS names: ಸೆಟ್ಟಿಂಗ್‌ಗಳು, ಹೋಮ್ ಸ್ಕ್ರೀನ್, ಎಡಿಟ್ ಮಾಡಿ, ವಿಜೆಟ್.
 */
export const kn: Strings = {
  tabs: {
    today: 'ಇಂದು',
    history: 'ಇತಿಹಾಸ',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
  },

  home: {
    remindersOff: 'ಜ್ಞಾಪನೆಗಳು ಆಫ್ ಆಗಿವೆ',
    doneForToday: 'ಇಂದಿಗೆ ಮುಗಿಯಿತು — ಇನ್ನು ಜ್ಞಾಪನೆಗಳಿಲ್ಲ',
    nextReminder: (time: string) => `ಮುಂದಿನ ಜ್ಞಾಪನೆ: ಸುಮಾರು ${time}`,
    noneTonight: 'ಇಂದು ರಾತ್ರಿ ಇನ್ನು ಜ್ಞಾಪನೆಗಳಿಲ್ಲ — ನಾಳೆ ಸಿಗೋಣ',
    widgetTipTitle: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಿಂದಲೇ ದಾಖಲಿಸಿ',
    widgetTipBody:
      'ಹೋಮ್ ಸ್ಕ್ರೀನ್ ಅನ್ನು ಸ್ಪರ್ಶಿಸಿ ಹಿಡಿದುಕೊಳ್ಳಿ, “ಎಡಿಟ್ ಮಾಡಿ” ಅಥವಾ + ಟ್ಯಾಪ್ ಮಾಡಿ, ನಂತರ Sip ವಿಜೆಟ್ ಸೇರಿಸಿ.',
    widgetTipDismiss: 'ಸರಿ',
    todayList: 'ಇಂದು ಕುಡಿದದ್ದು',
    quietTitle: 'ಅಭ್ಯಾಸ ರೂಢಿಯಾಗಿದೆ',
    quietBody: (time: string) =>
      `ಹೆಚ್ಚಿನ ದಿನಗಳಲ್ಲಿ ನೀವು ನಿಮ್ಮ ಗುರಿ ತಲುಪುತ್ತೀರಿ. Sip ಮೌನವಾಗಿರಬಹುದು: ${time} ಕ್ಕೆ ಒಂದೇ ಪರಿಶೀಲನೆ, ಅದೂ ನೀವು ಗುರಿಯ ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಕುಡಿದಿದ್ದರೆ ಮಾತ್ರ.`,
    quietYes: 'ಮೌನವಾಗಿಸಿ',
    quietNo: 'ಜ್ಞಾಪನೆಗಳು ಇರಲಿ',
    bottles: (done: string, total: string) => `ಬಾಟಲಿಗಳು: ${done} / ${total}`,
  },

  bottle: {
    goalReached: 'ಗುರಿ ತಲುಪಿದಿರಿ! 🎉',
    ofGoal: (goal: string) => `${goal} ರಲ್ಲಿ`,
    progressA11y: (total: string, goal: string) => `${goal} ರಲ್ಲಿ ${total}`,
    paceA11y: (percent: string) => `ಸ್ಥಿರವಾಗಿ ಕುಡಿಯುತ್ತಿದ್ದರೆ ಈ ಹೊತ್ತಿಗೆ ಸುಮಾರು ${percent} ಆಗಿರುತ್ತಿತ್ತು`,
  },

  log: {
    custom: 'ನಿಮ್ಮ ಪ್ರಮಾಣ…',
    undoLast: 'ಕೊನೆಯದನ್ನು ತೆಗೆಯಿರಿ',
    customTitle: 'ನಿಮ್ಮ ಪ್ರಮಾಣ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    submit: 'ದಾಖಲಿಸಿ',
    amountInMl: 'ಪ್ರಮಾಣ (ಮಿಲಿಲೀಟರ್‌ಗಳಲ್ಲಿ)',
    amountInOz: 'ಪ್ರಮಾಣ (ಔನ್ಸ್‌ಗಳಲ್ಲಿ)',
    logAmountA11y: (amount: string) => `${amount} ದಾಖಲಿಸಿ`,
    customA11y: 'ನಿಮ್ಮ ಪ್ರಮಾಣವನ್ನು ದಾಖಲಿಸಿ',
    undoA11y: 'ಕೊನೆಯ ದಾಖಲೆಯನ್ನು ತೆಗೆಯಿರಿ',
    closeCustomA11y: 'ಪ್ರಮಾಣ ನಮೂದಿಸುವ ಫಲಕವನ್ನು ಮುಚ್ಚಿ',
    submitA11y: 'ಈ ಪ್ರಮಾಣವನ್ನು ದಾಖಲಿಸಿ',
  },

  history: {
    title: 'ಇತಿಹಾಸ',
    streak: (days: number) =>
      days === 1 ? '🔥 ಸತತ 1 ದಿನ' : `🔥 ಸತತ ${days} ದಿನಗಳು`,
    noStreak: 'ಇಂದೇ ನಿಮ್ಮ ಸರಣಿ ಆರಂಭಿಸಿ',
    sectionWeek: 'ಕಳೆದ 7 ದಿನಗಳು',
    sectionAll: 'ಸಂಪೂರ್ಣ ಇತಿಹಾಸ',
    emptyWeek: 'ಈ ವಾರ ಇನ್ನೂ ಏನೂ ದಾಖಲಾಗಿಲ್ಲ',
    emptyAll: 'ಇನ್ನೂ ಏನೂ ದಾಖಲಾಗಿಲ್ಲ. ನಿಮ್ಮ ದಿನಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
    legend: (goal: string) => `ಹಸಿರು = ದೈನಂದಿನ ಗುರಿ ${goal} ಪೂರ್ಣ`,
    showEarlier: (hidden: number) => `ಹಿಂದಿನ ದಿನಗಳನ್ನು ತೋರಿಸಿ (${hidden})`,
    showEarlierA11y: (hidden: number) => `ಹಿಂದಿನ ದಿನಗಳನ್ನು ತೋರಿಸಿ, ಇನ್ನೂ ${hidden}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', ಇಂದು' : ''}: ${amount}${met ? ', ಗುರಿ ಪೂರ್ಣ' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', ಗುರಿ ಪೂರ್ಣ' : ''}`,
    weekCount: (met: number) =>
      met === 1 ? 'ಕಳೆದ 7 ದಿನಗಳಲ್ಲಿ 1 ದಿನ ಗುರಿ ಪೂರ್ಣ' : `ಕಳೆದ 7 ದಿನಗಳಲ್ಲಿ ${met} ದಿನಗಳು ಗುರಿ ಪೂರ್ಣ`,
    restKept: 'ವಾರಕ್ಕೆ ಒಂದು ದಿನ ತಪ್ಪಿದರೂ ನಿಮ್ಮ ಸರಣಿ ಮುಂದುವರಿಯುತ್ತದೆ',
    section30: 'ಕಳೆದ 30 ದಿನಗಳು',
    restLegend: 'ವೃತ್ತ ಇರುವ ದಿನ = ವಿಶ್ರಾಂತಿ ದಿನ, ಸರಣಿ ಉಳಿದಿದೆ',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, ವಿಶ್ರಾಂತಿ ದಿನ, ಸರಣಿ ಉಳಿದಿದೆ`,
    openDayHint: 'ಈ ದಿನ ಕುಡಿದದ್ದನ್ನು ತೋರಿಸುತ್ತದೆ',
  },

  onboarding: {
    title: 'ನಿಮ್ಮ ದೈನಂದಿನ ಗುರಿಯನ್ನು ಹೊಂದಿಸೋಣ',
    subtitle: 'ಕೆಲವು ವಿವರಗಳು ಸಾಕು, ನಂತರ ನೀರು ಕುಡಿಯಲು ಸಿದ್ಧ.',
    suggestedGoal: 'ಸೂಚಿಸಿದ ದೈನಂದಿನ ಗುರಿ',
    changeBelow: 'ನಿಮ್ಮದೇ ಗುರಿ ಬೇಕಿದ್ದರೆ ಕೆಳಗೆ ಬದಲಿಸಿ.',
    enterWeight: 'ಸಲಹೆ ನೋಡಲು ನಿಮ್ಮ ತೂಕವನ್ನು ನಮೂದಿಸಿ.',
    goalLabel: (units: string) => `ದೈನಂದಿನ ಗುರಿ (${units})`,
    goalA11y: (unitName: string) => `ದೈನಂದಿನ ಗುರಿ (${unitName})`,
    goalRange: (min: string, max: string, units: string) =>
      `${min} ರಿಂದ ${max} ${units} ನಡುವೆ ಗುರಿಯನ್ನು ನಮೂದಿಸಿ`,
    unitsLabel: 'ಘಟಕಗಳು',
    start: 'ಆರಂಭಿಸಿ',
    permissionNote: 'ಜ್ಞಾಪನೆಗಳು ನಿಮ್ಮನ್ನು ತಲುಪಲು, ಅಧಿಸೂಚನೆಗಳ ಅನುಮತಿ ಕೇಳುತ್ತೇವೆ.',
  },

  day: {
    empty: 'ಈ ದಿನ ಏನೂ ದಾಖಲಾಗಿಲ್ಲ.',
    add: 'ಪಾನೀಯ ಸೇರಿಸಿ',
    addA11y: (amount: string) => `ಈ ದಿನಕ್ಕೆ ${amount} ಸೇರಿಸಿ`,
    deleteA11y: (amount: string, time: string) => `${time} ಕ್ಕೆ ದಾಖಲಾದ ${amount} ತೆಗೆಯಿರಿ`,
    done: 'ಮುಗಿದಿದೆ',
  },

  settings: {
    title: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    sectionGoal: 'ದೈನಂದಿನ ಗುರಿ',
    sectionUnits: 'ಘಟಕಗಳು',
    sectionSchedule: 'ವೇಳಾಪಟ್ಟಿ',
    sectionCups: 'ಲೋಟಗಳು',
    sectionReminders: 'ಜ್ಞಾಪನೆಗಳು',
    sectionAbout: 'ಆ್ಯಪ್ ಬಗ್ಗೆ',
    suggested: 'ಸಲಹೆ',
    useSuggested: 'ಸಲಹೆಯನ್ನು ಬಳಸಿ',
    useSuggestedA11y: 'ಸೂಚಿಸಿದ ಗುರಿಯನ್ನು ಬಳಸಿ',
    goalLabel: 'ದೈನಂದಿನ ಗುರಿ (ml / L)',
    goalA11y: 'ದೈನಂದಿನ ಗುರಿ (ಮಿಲಿಲೀಟರ್‌ಗಳು)',
    goalRange: (min: string, max: string) =>
      `${min} ರಿಂದ ${max} ml ನಡುವೆ ಗುರಿಯನ್ನು ನಮೂದಿಸಿ`,
    unitsNote: 'ಪ್ರಮಾಣಗಳು ಹೇಗೆ ಕಾಣುತ್ತವೆ ಎಂಬುದು ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ. ಎಲ್ಲವನ್ನೂ ml ನಲ್ಲೇ ಉಳಿಸಲಾಗುತ್ತದೆ.',
    presetSizes: 'ಲೋಟದ ಗಾತ್ರಗಳು (ml)',
    cupA11y: (index: number) => `ಲೋಟ ${index} ರ ಗಾತ್ರ (ಮಿಲಿಲೀಟರ್‌ಗಳು)`,
    presetSizesOz: 'ಲೋಟದ ಗಾತ್ರಗಳು (oz)',
    cupA11yOz: (index: number) => `ಲೋಟ ${index} ರ ಗಾತ್ರ (ಔನ್ಸ್‌ಗಳು)`,
    defaultCup: 'ಡೀಫಾಲ್ಟ್ ಲೋಟ',
    defaultCupA11y: (amount: string) => `ಡೀಫಾಲ್ಟ್ ಲೋಟ ${amount}`,
    cupNote: 'ಜ್ಞಾಪನೆಯಲ್ಲಿರುವ ತ್ವರಿತ ದಾಖಲೆ ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿದಾಗ ಈ ಪ್ರಮಾಣ ದಾಖಲಾಗುತ್ತದೆ.',
    bottleLabel: (units: string) => `ನನ್ನ ಬಾಟಲಿ (${units})`,
    bottleA11y: (unitName: string) => `ನಿಮ್ಮ ಬಾಟಲಿಯ ಗಾತ್ರ (${unitName})`,
    bottleNote: '“ಇಂದು” ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಅರ್ಧ ಅಥವಾ ಪೂರ್ಣ ಬಾಟಲಿ ದಾಖಲಿಸಿ. ಲೋಟಗಳನ್ನು ಬಳಸಲು ಖಾಲಿ ಬಿಡಿ.',
    reminders: 'ಜ್ಞಾಪನೆಗಳು',
    health: 'Apple ಆರೋಗ್ಯ',
    healthNote: 'ನೀವು ದಾಖಲಿಸುವ ನೀರು Apple ಆರೋಗ್ಯದಲ್ಲಿ ಸೇವ್ ಆಗುತ್ತದೆ. Sip ನಿಮ್ಮ ಆರೋಗ್ಯ ಡೇಟಾವನ್ನು ಎಂದಿಗೂ ಓದುವುದಿಲ್ಲ.',
    healthDenied: 'ಆರೋಗ್ಯ ಆ್ಯಪ್‌ನಲ್ಲಿ Sip ಗೆ ಅನುಮತಿ ನೀಡಿ: ಹಂಚಿಕೆ → ಆ್ಯಪ್‌ಗಳು → Sip.',
    quietMode: 'ಮೌನ ಮೋಡ್',
    quietNote: (time: string) => `${time} ಕ್ಕೆ ಒಂದೇ ಪರಿಶೀಲನೆ, ನೀವು ಗುರಿಯ ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಕುಡಿದಿದ್ದರೆ ಮಾತ್ರ.`,
    enableInIosSettings: 'iOS ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅಧಿಸೂಚನೆಗಳನ್ನು ಆನ್ ಮಾಡಿ',
    version: (version: string) => `ಆವೃತ್ತಿ ${version}`,
    privacyNote:
      'ನಿಮ್ಮ ದಾಖಲೆಗಳು ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಈ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತವೆ. ಅನಾಮಧೇಯ ಬಳಕೆಯ ಎಣಿಕೆಗಳನ್ನು ಮಾತ್ರ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
    rate: 'Sip ಗೆ ರೇಟಿಂಗ್ ನೀಡಿ',
    rateA11y: 'App Store ನಲ್ಲಿ Sip ಗೆ ರೇಟಿಂಗ್ ನೀಡಿ',
  },

  fields: {
    weightLabel: 'ನಿಮ್ಮ ತೂಕ (kg)',
    weightA11y: 'ನಿಮ್ಮ ತೂಕ (ಕಿಲೋಗ್ರಾಂಗಳು)',
    weightLabelLb: 'ನಿಮ್ಮ ತೂಕ (lb)',
    weightA11yLb: 'ನಿಮ್ಮ ತೂಕ (ಪೌಂಡ್‌ಗಳು)',
    activityLabel: 'ಚಟುವಟಿಕೆಯ ಮಟ್ಟ',
    sedentary: 'ಕಡಿಮೆ',
    moderate: 'ಮಧ್ಯಮ',
    active: 'ಹೆಚ್ಚು',
    wakeLabel: 'ನಾನು ಸಾಮಾನ್ಯವಾಗಿ ಏಳುವ ಸಮಯ',
    sleepLabel: 'ನಾನು ಸಾಮಾನ್ಯವಾಗಿ ಮಲಗುವ ಸಮಯ',
    wakeA11y: (time: string) => `ಏಳುವ ಸಮಯ ${time}`,
    sleepA11y: (time: string) => `ಮಲಗುವ ಸಮಯ ${time}`,
    showMl: 'ಪ್ರಮಾಣಗಳನ್ನು ಮಿಲಿಲೀಟರ್‌ಗಳಲ್ಲಿ ತೋರಿಸಿ',
    showOz: 'ಪ್ರಮಾಣಗಳನ್ನು ಔನ್ಸ್‌ಗಳಲ್ಲಿ ತೋರಿಸಿ',
    unitNameMl: 'ಮಿಲಿಲೀಟರ್‌ಗಳು',
    unitNameOz: 'ಔನ್ಸ್‌ಗಳು',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `ಇನ್ನೂ ${amount}`,
    done: 'ಗುರಿ ಪೂರ್ಣ',
  },

  notice: {
    paceTitle: 'ಸ್ವಲ್ಪ ನಿಧಾನಿಸಿ',
    paceBody: (limit: string) =>
      `ಕಳೆದ ಒಂದು ಗಂಟೆಯಲ್ಲಿ ${limit} ಗಿಂತ ಹೆಚ್ಚು ಕುಡಿದಿದ್ದೀರಿ. ಮೂತ್ರಪಿಂಡಗಳು ಗಂಟೆಗೆ ಸುಮಾರು ಅಷ್ಟನ್ನು ಮಾತ್ರ ಹೊರಹಾಕಬಲ್ಲವು; ಅದಕ್ಕಿಂತ ವೇಗವಾಗಿ ಕುಡಿದರೆ ರಕ್ತದಲ್ಲಿನ ಸೋಡಿಯಂ ತೆಳುವಾಗುತ್ತದೆ. ಗಟಗಟನೆ ಕುಡಿಯುವುದಕ್ಕಿಂತ ನಿಧಾನವಾಗಿ ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವೇ ಕುಡಿಯುವುದು ದೇಹಕ್ಕೆ ಹಿತ.`,
    paceTail: 'ತಲೆನೋವು, ವಾಕರಿಕೆ ಅಥವಾ ಮಂಕು ಅನಿಸುತ್ತಿದೆಯೇ? ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
    dailyTitle: 'ಇಂದು ಸಾಕಷ್ಟು ಕುಡಿದಿದ್ದೀರಿ',
    dailyBody: (total: string, low: string, high: string) =>
      `ಇಂದು ${total} ಗಿಂತ ಹೆಚ್ಚು ದಾಖಲಾಗಿದೆ. ಹೆಚ್ಚಿನ ಮಾರ್ಗಸೂಚಿಗಳು ಆಹಾರವನ್ನೂ ಸೇರಿಸಿ ದಿನಕ್ಕೆ ${low} ರಿಂದ ${high} ವರೆಗೆ ಎನ್ನುತ್ತವೆ — ಚೆನ್ನಾಗಿ ಬೆವರಿದ್ದರೆ ಇದಕ್ಕಿಂತ ಹೆಚ್ಚಾದರೂ ಪರವಾಗಿಲ್ಲ. ಇನ್ನು ಬಾಯಾರಿಕೆಗೆ ತಕ್ಕಂತೆ ಕುಡಿಯಿರಿ.`,
    learnMore: 'ಇದು ಏಕೆ ಮುಖ್ಯ',
    learnMoreA11y: 'ಇದು ಏಕೆ ಮುಖ್ಯ — ವೆಬ್ ಪುಟ ತೆರೆಯುತ್ತದೆ',
  },

  notifications: {
    quickLog: (amount: string) => `${amount} ದಾಖಲಿಸಿ`,
    snooze: 'ಈಗ ಬೇಡ (1 ಗಂ)',
    messages: [
      ['ನೀರಿನ ಸಮಯ 💧', 'ಈಗ ಒಂದು ಲೋಟ ಕುಡಿದರೆ, ಗುರಿಯತ್ತ ಸರಿಯಾಗಿ ಸಾಗುತ್ತೀರಿ.'],
      ['ನೀರು ಕುಡಿದಿರಾ?', 'ಒಂದು ಗುಟುಕು ಕುಡಿಯಿರಿ, ದೇಹ ಧನ್ಯವಾದ ಹೇಳುತ್ತದೆ.'],
      ['ಒಂದು ನೀರಿನ ಬ್ರೇಕ್', 'ಸಣ್ಣ ಗುಟುಕುಗಳು, ದೊಡ್ಡ ವ್ಯತ್ಯಾಸ.'],
      ['ಬಾಯಾರಿಕೆ ಆಗುತ್ತಿದೆಯೇ?', 'ಈಗ ಒಂದು ಲೋಟ ನೀರು ಚೆನ್ನಾಗಿರುತ್ತದೆ.'],
      ['ಹೀಗೇ ಮುಂದುವರಿಸಿ', 'ನೀವು ಅಂದುಕೊಂಡಿದ್ದಕ್ಕಿಂತ ಇಂದಿನ ಗುರಿ ಹತ್ತಿರದಲ್ಲೇ ಇದೆ.'],
      ['Sip ಜ್ಞಾಪನೆ', 'ಒಂದು ಕ್ಷಣ ನಿಲ್ಲಿ, ಸ್ವಲ್ಪ ನೀರು ಕುಡಿಯಿರಿ.'],
      ['ಒಂದು ಲೋಟದ ಹೊತ್ತು', 'ಆಮೇಲೆ ಒಮ್ಮೆಲೇ ಕುಡಿಯುವುದಕ್ಕಿಂತ, ಈಗ ಒಂದು ಲೋಟ ಮೇಲು.'],
      ['ತಾಜಾ ಆಗಿರಿ', 'ಸ್ವಲ್ಪ ನೀರು, ತುಂಬಾ ಲಾಭ.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['ಆಮೇಲೆ ಮತ್ತೆ ನೆನಪಿಸುತ್ತೇವೆ', 'ಬಿಡುವಾದಾಗ, ಒಂದು ಲೋಟ ನೀರು.'],
      ['ಆತುರವಿಲ್ಲ', 'ನಿಮಗೆ ಅನುಕೂಲವಾದಾಗ ಕುಡಿಯಿರಿ. ಹೆಚ್ಚು ತೊಂದರೆ ಕೊಡುವುದಿಲ್ಲ.'],
      ['ಇಲ್ಲೇ ಇದ್ದೇವೆ', 'ನೀವು ಸಿದ್ಧರಾದಾಗ, ಸ್ವಲ್ಪ ನೀರು.'],
      ['ಮೆಲ್ಲನೆಯ ನೆನಪು', 'ಬಿಡುವಿಲ್ಲದ ದಿನವೇ? ಇವುಗಳ ನಡುವೆ ಹೆಚ್ಚು ಅಂತರ ಇಡುತ್ತೇವೆ.'],
    ] as Array<[string, string]>,
  },
};
