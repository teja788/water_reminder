import type { Strings } from './en';

/**
 * Punjabi (Gurmukhi), polite (ਤੁਸੀਂ) with the plain "-ੋ" imperative (ਜੋੜੋ,
 * ਦਿਖਾਓ). Everyday loan words stay as Indian apps use them (ਰਿਮਾਈਂਡਰ, ਵਿਜੇਟ,
 * ਸੈਟਿੰਗਾਂ). Punjabi verbs carry gender, so lines about the user use nouns
 * ("ਸਰਗਰਮੀ ਦਾ ਪੱਧਰ", "ਬਹੁਤ ਰੁਝੇਵਾਂ ਹੈ?"). A "cup" is a ਗਲਾਸ, as in hi.
 */
export const pa: Strings = {
  tabs: {
    today: 'ਅੱਜ',
    history: 'ਇਤਿਹਾਸ',
    settings: 'ਸੈਟਿੰਗਾਂ',
  },

  home: {
    remindersOff: 'ਰਿਮਾਈਂਡਰ ਬੰਦ ਹਨ',
    doneForToday: 'ਅੱਜ ਦਾ ਟੀਚਾ ਪੂਰਾ — ਹੁਣ ਕੋਈ ਰਿਮਾਈਂਡਰ ਨਹੀਂ',
    nextReminder: (time: string) => `ਅਗਲਾ ਰਿਮਾਈਂਡਰ ਲਗਭਗ ${time}`,
    noneTonight: 'ਅੱਜ ਰਾਤ ਹੋਰ ਰਿਮਾਈਂਡਰ ਨਹੀਂ — ਕੱਲ੍ਹ ਫਿਰ ਮਿਲਾਂਗੇ',
    widgetTipTitle: 'ਹੋਮ ਸਕ੍ਰੀਨ ਤੋਂ ਹੀ ਜੋੜੋ',
    widgetTipBody: 'ਹੋਮ ਸਕ੍ਰੀਨ ਨੂੰ ਛੂਹ ਕੇ ਦਬਾਈ ਰੱਖੋ, “ਸੰਪਾਦਿਤ ਕਰੋ” ਜਾਂ + ’ਤੇ ਟੈਪ ਕਰੋ, ਫਿਰ Sip ਵਿਜੇਟ ਜੋੜੋ।',
    widgetTipDismiss: 'ਠੀਕ ਹੈ',
    todayList: 'ਅੱਜ ਦਾ ਪਾਣੀ',
    quietTitle: 'ਆਦਤ ਬਣ ਗਈ ਹੈ',
    quietBody: (time: string) =>
      `ਜ਼ਿਆਦਾਤਰ ਦਿਨਾਂ ਵਿੱਚ ਤੁਹਾਡਾ ਟੀਚਾ ਪੂਰਾ ਹੋ ਜਾਂਦਾ ਹੈ। Sip ਹੁਣ ਸ਼ਾਂਤ ਰਹਿ ਸਕਦਾ ਹੈ: ${time} ’ਤੇ ਸਿਰਫ਼ ਇੱਕ ਰਿਮਾਈਂਡਰ, ਉਹ ਵੀ ਤਾਂ ਹੀ ਜੇ ਅੱਧਾ ਟੀਚਾ ਵੀ ਪੂਰਾ ਨਾ ਹੋਇਆ ਹੋਵੇ।`,
    quietYes: 'ਸ਼ਾਂਤ ਮੋਡ ਚਾਲੂ ਕਰੋ',
    quietNo: 'ਰਿਮਾਈਂਡਰ ਜਾਰੀ ਰੱਖੋ',
    bottles: (done: string, total: string) => `${total} ਵਿੱਚੋਂ ${done} ਬੋਤਲ`,
  },

  bottle: {
    goalReached: 'ਟੀਚਾ ਪੂਰਾ! 🎉',
    ofGoal: (goal: string) => `${goal} ਵਿੱਚੋਂ`,
    progressA11y: (total: string, goal: string) => `${goal} ਵਿੱਚੋਂ ${total}`,
    paceA11y: (percent: string) => `ਇੱਕੋ ਜਿਹੀ ਰਫ਼ਤਾਰ ਨਾਲ ਹੁਣ ਤੱਕ ਲਗਭਗ ${percent} ਹੁੰਦਾ`,
  },

  log: {
    custom: 'ਹੋਰ ਮਾਤਰਾ…',
    undoLast: 'ਪਿਛਲਾ ਹਟਾਓ',
    customTitle: 'ਆਪਣੀ ਮਾਤਰਾ',
    cancel: 'ਰੱਦ ਕਰੋ',
    submit: 'ਜੋੜੋ',
    amountInMl: 'ਮਾਤਰਾ ਮਿਲੀਲੀਟਰ ਵਿੱਚ',
    amountInOz: 'ਮਾਤਰਾ ਔਂਸ ਵਿੱਚ',
    logAmountA11y: (amount: string) => `${amount} ਜੋੜੋ`,
    customA11y: 'ਆਪਣੀ ਮਾਤਰਾ ਜੋੜੋ',
    undoA11y: 'ਪਿਛਲੀ ਵਾਰ ਜੋੜਿਆ ਪਾਣੀ ਹਟਾਓ',
    closeCustomA11y: 'ਮਾਤਰਾ ਭਰਨ ਵਾਲਾ ਪੈਨਲ ਬੰਦ ਕਰੋ',
    submitA11y: 'ਆਪਣੀ ਮਾਤਰਾ ਜੋੜੋ',
  },

  history: {
    title: 'ਇਤਿਹਾਸ',
    streak: (days: number) => `🔥 ਲਗਾਤਾਰ ${days} ਦਿਨ`,
    noStreak: 'ਅੱਜ ਤੋਂ ਆਪਣਾ ਸਿਲਸਿਲਾ ਸ਼ੁਰੂ ਕਰੋ',
    sectionWeek: 'ਪਿਛਲੇ 7 ਦਿਨ',
    sectionAll: 'ਪੂਰਾ ਇਤਿਹਾਸ',
    emptyWeek: 'ਇਸ ਹਫ਼ਤੇ ਕੁਝ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ',
    emptyAll: 'ਅਜੇ ਕੁਝ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ। ਤੁਹਾਡੇ ਦਿਨ ਇੱਥੇ ਦਿਖਣਗੇ।',
    legend: (goal: string) => `ਹਰਾ = ਰੋਜ਼ਾਨਾ ਟੀਚਾ ${goal} ਪੂਰਾ`,
    showEarlier: (hidden: number) => `ਪਹਿਲਾਂ ਦੇ ਦਿਨ ਦਿਖਾਓ (${hidden})`,
    showEarlierA11y: (hidden: number) => `ਪਹਿਲਾਂ ਦੇ ${hidden} ਹੋਰ ਦਿਨ ਦਿਖਾਓ`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', ਅੱਜ' : ''}: ${amount}${met ? ', ਟੀਚਾ ਪੂਰਾ' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', ਟੀਚਾ ਪੂਰਾ' : ''}`,
    weekCount: (met: number) => `ਪਿਛਲੇ 7 ਵਿੱਚੋਂ ${met} ਦਿਨ ਟੀਚਾ ਪੂਰਾ`,
    restKept: 'ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ਦਿਨ ਖੁੰਝ ਜਾਵੇ ਤਾਂ ਵੀ ਤੁਹਾਡਾ ਸਿਲਸਿਲਾ ਜਾਰੀ ਰਹਿੰਦਾ ਹੈ',
    section30: 'ਪਿਛਲੇ 30 ਦਿਨ',
    restLegend: 'ਘੇਰੇ ਵਾਲਾ ਦਿਨ = ਆਰਾਮ ਦਾ ਦਿਨ, ਸਿਲਸਿਲਾ ਜਾਰੀ',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, ਆਰਾਮ ਦਾ ਦਿਨ, ਸਿਲਸਿਲਾ ਜਾਰੀ`,
    openDayHint: 'ਇਸ ਦਿਨ ਪੀਤਾ ਪਾਣੀ ਦਿਖਾਉਂਦਾ ਹੈ',
  },

  onboarding: {
    title: 'ਆਓ, ਤੁਹਾਡਾ ਰੋਜ਼ਾਨਾ ਟੀਚਾ ਤੈਅ ਕਰੀਏ',
    subtitle: 'ਬੱਸ ਥੋੜ੍ਹੀ ਜਾਣਕਾਰੀ, ਫਿਰ ਤੁਸੀਂ ਤਿਆਰ ਹੋ।',
    suggestedGoal: 'ਸੁਝਾਇਆ ਰੋਜ਼ਾਨਾ ਟੀਚਾ',
    changeBelow: 'ਚਾਹੋ ਤਾਂ ਹੇਠਾਂ ਆਪਣਾ ਟੀਚਾ ਬਦਲ ਲਓ।',
    enterWeight: 'ਸੁਝਾਅ ਦੇਖਣ ਲਈ ਆਪਣਾ ਭਾਰ ਭਰੋ।',
    goalLabel: (units: string) => `ਰੋਜ਼ਾਨਾ ਟੀਚਾ (${units})`,
    goalA11y: (unitName: string) => `ਰੋਜ਼ਾਨਾ ਟੀਚਾ ${unitName} ਵਿੱਚ`,
    goalRange: (min: string, max: string, units: string) =>
      `${min} ਤੋਂ ${max} ${units} ਵਿਚਕਾਰ ਟੀਚਾ ਭਰੋ`,
    unitsLabel: 'ਇਕਾਈ',
    start: 'ਸ਼ੁਰੂ ਕਰੋ',
    permissionNote: 'ਰਿਮਾਈਂਡਰ ਤੁਹਾਡੇ ਤੱਕ ਪਹੁੰਚ ਸਕਣ, ਇਸ ਲਈ ਅਸੀਂ ਨੋਟੀਫ਼ਿਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਮੰਗਾਂਗੇ।',
  },

  day: {
    empty: 'ਇਸ ਦਿਨ ਕੁਝ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ।',
    add: 'ਪਾਣੀ ਜੋੜੋ',
    addA11y: (amount: string) => `ਇਸ ਦਿਨ ਵਿੱਚ ${amount} ਜੋੜੋ`,
    deleteA11y: (amount: string, time: string) => `${time} ਵਾਲਾ ${amount} ਹਟਾਓ`,
    done: 'ਹੋ ਗਿਆ',
  },

  settings: {
    title: 'ਸੈਟਿੰਗਾਂ',
    sectionGoal: 'ਰੋਜ਼ਾਨਾ ਟੀਚਾ',
    sectionUnits: 'ਇਕਾਈ',
    sectionSchedule: 'ਸਮਾਂ-ਸਾਰਣੀ',
    sectionCups: 'ਗਲਾਸ',
    sectionReminders: 'ਰਿਮਾਈਂਡਰ',
    sectionAbout: 'ਐਪ ਬਾਰੇ',
    suggested: 'ਸੁਝਾਅ',
    useSuggested: 'ਸੁਝਾਅ ਅਪਣਾਓ',
    useSuggestedA11y: 'ਸੁਝਾਇਆ ਟੀਚਾ ਅਪਣਾਓ',
    goalLabel: 'ਰੋਜ਼ਾਨਾ ਟੀਚਾ (ml / L)',
    goalA11y: 'ਰੋਜ਼ਾਨਾ ਟੀਚਾ ਮਿਲੀਲੀਟਰ ਵਿੱਚ',
    goalRange: (min: string, max: string) => `${min} ਤੋਂ ${max} ml ਵਿਚਕਾਰ ਟੀਚਾ ਭਰੋ`,
    unitsNote: 'ਸਿਰਫ਼ ਮਾਤਰਾ ਦਿਖਾਉਣ ਦਾ ਤਰੀਕਾ ਬਦਲਦਾ ਹੈ। ਸਭ ਕੁਝ ml ਵਿੱਚ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ।',
    presetSizes: 'ਗਲਾਸ ਦੇ ਸਾਈਜ਼ (ml)',
    cupA11y: (index: number) => `ਗਲਾਸ ${index} ਦਾ ਸਾਈਜ਼ ਮਿਲੀਲੀਟਰ ਵਿੱਚ`,
    presetSizesOz: 'ਗਲਾਸ ਦੇ ਸਾਈਜ਼ (oz)',
    cupA11yOz: (index: number) => `ਗਲਾਸ ${index} ਦਾ ਸਾਈਜ਼ ਔਂਸ ਵਿੱਚ`,
    defaultCup: 'ਡਿਫ਼ਾਲਟ ਗਲਾਸ',
    defaultCupA11y: (amount: string) => `ਡਿਫ਼ਾਲਟ ਗਲਾਸ: ${amount}`,
    cupNote: 'ਰਿਮਾਈਂਡਰ ’ਤੇ ਝਟਪਟ ਜੋੜਨ ਵਾਲਾ ਬਟਨ ਦਬਾਉਣ ’ਤੇ ਇਹੀ ਮਾਤਰਾ ਜੁੜਦੀ ਹੈ।',
    bottleLabel: (units: string) => `ਮੇਰੀ ਬੋਤਲ (${units})`,
    bottleA11y: (unitName: string) => `ਤੁਹਾਡੀ ਬੋਤਲ ਦਾ ਸਾਈਜ਼ ${unitName} ਵਿੱਚ`,
    bottleNote: '“ਅੱਜ” ਟੈਬ ’ਤੇ ਅੱਧੀ ਜਾਂ ਪੂਰੀ ਬੋਤਲ ਜੋੜੋ। ਗਲਾਸ ਵਰਤਣ ਲਈ ਇਸਨੂੰ ਖਾਲੀ ਛੱਡੋ।',
    reminders: 'ਰਿਮਾਈਂਡਰ',
    health: 'Apple ਸਿਹਤ',
    healthNote: 'ਦਰਜ ਕੀਤਾ ਪਾਣੀ Apple ਸਿਹਤ ਵਿੱਚ ਸੇਵ ਹੁੰਦਾ ਹੈ। Sip ਕਦੇ ਵੀ ਤੁਹਾਡਾ ਸਿਹਤ ਡਾਟਾ ਨਹੀਂ ਪੜ੍ਹਦਾ।',
    healthDenied: 'ਸਿਹਤ ਐਪ ਵਿੱਚ Sip ਨੂੰ ਇਜਾਜ਼ਤ ਦਿਓ: ਸ਼ੇਅਰਿੰਗ → ਐਪਾਂ → Sip।',
    quietMode: 'ਸ਼ਾਂਤ ਮੋਡ',
    quietNote: (time: string) => `${time} ’ਤੇ ਸਿਰਫ਼ ਇੱਕ ਰਿਮਾਈਂਡਰ, ਉਹ ਵੀ ਤਾਂ ਹੀ ਜੇ ਅੱਧਾ ਟੀਚਾ ਵੀ ਪੂਰਾ ਨਾ ਹੋਇਆ ਹੋਵੇ।`,
    enableInIosSettings: 'iOS ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਨੋਟੀਫ਼ਿਕੇਸ਼ਨ ਚਾਲੂ ਕਰੋ',
    version: (version: string) => `ਵਰਜ਼ਨ ${version}`,
    privacyNote: 'ਤੁਹਾਡਾ ਰਿਕਾਰਡ ਅਤੇ ਸੈਟਿੰਗਾਂ ਇਸੇ ਡਿਵਾਈਸ ’ਤੇ ਰਹਿੰਦੇ ਹਨ। ਸਿਰਫ਼ ਵਰਤੋਂ ਦੇ ਗੁਮਨਾਮ ਅੰਕੜੇ ਭੇਜੇ ਜਾਂਦੇ ਹਨ।',
    rate: 'Sip ਨੂੰ ਰੇਟ ਕਰੋ',
    rateA11y: 'App Store ’ਤੇ Sip ਨੂੰ ਰੇਟ ਕਰੋ',
  },

  fields: {
    weightLabel: 'ਤੁਹਾਡਾ ਭਾਰ (kg)',
    weightA11y: 'ਤੁਹਾਡਾ ਭਾਰ ਕਿਲੋਗ੍ਰਾਮ ਵਿੱਚ',
    weightLabelLb: 'ਤੁਹਾਡਾ ਭਾਰ (lb)',
    weightA11yLb: 'ਤੁਹਾਡਾ ਭਾਰ ਪੌਂਡ ਵਿੱਚ',
    activityLabel: 'ਸਰਗਰਮੀ ਦਾ ਪੱਧਰ',
    sedentary: 'ਘੱਟ',
    moderate: 'ਦਰਮਿਆਨਾ',
    active: 'ਜ਼ਿਆਦਾ',
    wakeLabel: 'ਆਮ ਤੌਰ ’ਤੇ ਉੱਠਣ ਦਾ ਸਮਾਂ',
    sleepLabel: 'ਆਮ ਤੌਰ ’ਤੇ ਸੌਣ ਦਾ ਸਮਾਂ',
    wakeA11y: (time: string) => `ਉੱਠਣ ਦਾ ਸਮਾਂ ${time}`,
    sleepA11y: (time: string) => `ਸੌਣ ਦਾ ਸਮਾਂ ${time}`,
    showMl: 'ਮਾਤਰਾ ਮਿਲੀਲੀਟਰ ਵਿੱਚ ਦਿਖਾਓ',
    showOz: 'ਮਾਤਰਾ ਔਂਸ ਵਿੱਚ ਦਿਖਾਓ',
    unitNameMl: 'ਮਿਲੀਲੀਟਰ',
    unitNameOz: 'ਔਂਸ',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `${amount} ਬਾਕੀ`,
    done: 'ਟੀਚਾ ਪੂਰਾ',
  },

  notice: {
    paceTitle: 'ਥੋੜ੍ਹਾ ਹੌਲੀ ਪੀਓ',
    paceBody: (limit: string) =>
      `ਪਿਛਲੇ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ${limit} ਤੋਂ ਵੱਧ। ਗੁਰਦੇ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ਲਗਭਗ ਇੰਨਾ ਹੀ ਪਾਣੀ ਕੱਢ ਸਕਦੇ ਹਨ, ਅਤੇ ਇਸ ਤੋਂ ਤੇਜ਼ ਪੀਣ ਨਾਲ ਖ਼ੂਨ ਵਿੱਚ ਸੋਡੀਅਮ ਦਾ ਪੱਧਰ ਘਟ ਜਾਂਦਾ ਹੈ। ਗਟਾਗਟ ਪੀਣ ਨਾਲੋਂ ਹੌਲੀ-ਹੌਲੀ ਘੁੱਟ ਭਰਨਾ ਚੰਗਾ ਹੈ।`,
    paceTail: 'ਸਿਰ ਦਰਦ, ਜੀ ਕੱਚਾ ਹੋਣਾ ਜਾਂ ਉਲਝਣ ਮਹਿਸੂਸ ਹੋ ਰਹੀ ਹੈ? ਡਾਕਟਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
    dailyTitle: 'ਅੱਜ ਕਾਫ਼ੀ ਪਾਣੀ ਹੋ ਗਿਆ',
    dailyBody: (total: string, low: string, high: string) =>
      `ਅੱਜ ${total} ਤੋਂ ਵੱਧ ਜੋੜਿਆ ਗਿਆ। ਜ਼ਿਆਦਾਤਰ ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼ ਦਿਨ ਵਿੱਚ ${low} ਤੋਂ ${high} ਦੱਸਦੇ ਹਨ, ਖਾਣੇ ਤੋਂ ਮਿਲਣ ਵਾਲੇ ਪਾਣੀ ਸਮੇਤ — ਬਹੁਤ ਪਸੀਨਾ ਆਇਆ ਹੋਵੇ ਤਾਂ ਵੱਧ ਵੀ ਠੀਕ ਹੈ। ਹੁਣ ਪਿਆਸ ਦੇ ਹਿਸਾਬ ਨਾਲ ਪੀਓ।`,
    learnMore: 'ਇਹ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ',
    learnMoreA11y: 'ਇਹ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ — ਵੈੱਬ ਪੇਜ ਖੁੱਲ੍ਹੇਗਾ',
  },

  notifications: {
    quickLog: (amount: string) => `${amount} ਜੋੜੋ`,
    snooze: 'ਹੁਣ ਨਹੀਂ (1 ਘੰਟਾ)',
    messages: [
      ['ਪਾਣੀ ਦਾ ਵੇਲਾ 💧', 'ਹੁਣੇ ਇੱਕ ਗਲਾਸ, ਤੇ ਤੁਸੀਂ ਸਹੀ ਰਾਹ ’ਤੇ।'],
      ['ਪਾਣੀ ਪੀਤਾ?', 'ਇੱਕ ਘੁੱਟ ਭਰੋ, ਸਰੀਰ ਸ਼ੁਕਰੀਆ ਕਹੇਗਾ।'],
      ['ਪਾਣੀ ਬ੍ਰੇਕ', 'ਛੋਟੇ ਘੁੱਟ, ਵੱਡਾ ਫ਼ਰਕ।'],
      ['ਪਿਆਸ ਲੱਗੀ?', 'ਹੁਣ ਇੱਕ ਗਲਾਸ ਪਾਣੀ ਬੜਾ ਵਧੀਆ ਲੱਗੇਗਾ।'],
      ['ਬੱਸ ਇੰਝ ਹੀ ਚੱਲਦੇ ਰਹੋ', 'ਅੱਜ ਦਾ ਟੀਚਾ ਤੁਹਾਡੀ ਸੋਚ ਤੋਂ ਵੀ ਨੇੜੇ ਹੈ।'],
      ['Sip ਰਿਮਾਈਂਡਰ', 'ਇੱਕ ਪਲ ਰੁਕੋ — ਥੋੜ੍ਹਾ ਪਾਣੀ ਪੀ ਲਓ।'],
      ['ਗਲਾਸ ਚੁੱਕੋ', 'ਹੁਣੇ ਇੱਕ ਗਲਾਸ ਪੀ ਲਓ, ਬਾਅਦ ਵਿੱਚ ਕਸਰ ਪੂਰੀ ਨਹੀਂ ਕਰਨੀ ਪਵੇਗੀ।'],
      ['ਤਾਜ਼ਗੀ ਬਣਾਈ ਰੱਖੋ', 'ਥੋੜ੍ਹਾ ਜਿਹਾ ਪਾਣੀ, ਢੇਰ ਸਾਰੀ ਤਾਜ਼ਗੀ।'],
    ],
    softMessages: [
      ['ਬਾਅਦ ਵਿੱਚ ਯਾਦ ਕਰਾਵਾਂਗੇ', 'ਜਦੋਂ ਸਮਾਂ ਮਿਲੇ, ਇੱਕ ਗਲਾਸ ਪਾਣੀ।'],
      ['ਕੋਈ ਕਾਹਲੀ ਨਹੀਂ', 'ਜਦੋਂ ਦਿਲ ਕਰੇ ਪੀ ਲੈਣਾ। ਅਸੀਂ ਵਾਰ-ਵਾਰ ਤੰਗ ਨਹੀਂ ਕਰਾਂਗੇ।'],
      ['ਅਸੀਂ ਇੱਥੇ ਹੀ ਹਾਂ', 'ਥੋੜ੍ਹਾ ਪਾਣੀ, ਜਦੋਂ ਤੁਸੀਂ ਤਿਆਰ ਹੋਵੋ।'],
      ['ਹਲਕੀ ਜਿਹੀ ਯਾਦ', 'ਅੱਜ ਬਹੁਤ ਰੁਝੇਵਾਂ ਹੈ? ਅਸੀਂ ਰਿਮਾਈਂਡਰਾਂ ਵਿੱਚ ਥੋੜ੍ਹਾ ਫ਼ਾਸਲਾ ਰੱਖਾਂਗੇ।'],
    ],
  },
};
