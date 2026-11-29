import type { Strings } from './en';

/**
 * Telugu, polite (మీరు, "-ండి"). Everyday loanwords Telugu apps use (రిమైండర్,
 * నోటిఫికేషన్). iOS names: సెట్టింగ్‌లు, హోమ్ స్క్రీన్, సవరించు, విడ్జెట్.
 */
export const te: Strings = {
  tabs: {
    today: 'ఈరోజు',
    history: 'చరిత్ర',
    settings: 'సెట్టింగ్‌లు',
  },

  home: {
    remindersOff: 'రిమైండర్లు ఆఫ్‌లో ఉన్నాయి',
    doneForToday: 'ఈరోజుకు అయిపోయింది — ఇక రిమైండర్లు ఉండవు',
    nextReminder: (time: string) => `తర్వాతి రిమైండర్: సుమారు ${time}`,
    noneTonight: 'ఈ రాత్రికి ఇక రిమైండర్లు లేవు — రేపు మళ్లీ కలుద్దాం',
    widgetTipTitle: 'హోమ్ స్క్రీన్ నుంచే నమోదు చేయండి',
    widgetTipBody:
      'హోమ్ స్క్రీన్‌ను తాకి పట్టుకోండి, “సవరించు” లేదా + ట్యాప్ చేసి, ఆపై Sip విడ్జెట్‌ను జోడించండి.',
    widgetTipDismiss: 'సరే',
    todayList: 'ఈరోజు తాగినవి',
    quietTitle: 'అలవాటు కుదిరింది',
    quietBody: (time: string) =>
      `చాలా రోజుల్లో మీరు మీ లక్ష్యాన్ని చేరుకుంటున్నారు. Sip నిశ్శబ్దంగా ఉండగలదు: ${time} కి ఒక్కసారే చెక్, అదీ మీరు లక్ష్యంలో సగం కంటే తక్కువ తాగి ఉంటేనే.`,
    quietYes: 'నిశ్శబ్దంగా ఉంచండి',
    quietNo: 'రిమైండర్లు ఉంచండి',
    bottles: (done: string, total: string) => `బాటిళ్లు: ${done} / ${total}`,
  },

  bottle: {
    goalReached: 'లక్ష్యం చేరుకున్నారు! 🎉',
    ofGoal: (goal: string) => `${goal} లో`,
    progressA11y: (total: string, goal: string) => `${goal} లో ${total}`,
    paceA11y: (percent: string) => `స్థిరంగా తాగుతూ ఉంటే ఈపాటికి సుమారు ${percent} అయ్యేది`,
  },

  log: {
    custom: 'మీ పరిమాణం…',
    undoLast: 'చివరిది తీసేయండి',
    customTitle: 'మీ పరిమాణం',
    cancel: 'రద్దు చేయండి',
    submit: 'నమోదు',
    amountInMl: 'పరిమాణం (మిల్లీలీటర్లలో)',
    amountInOz: 'పరిమాణం (ఔన్సులలో)',
    logAmountA11y: (amount: string) => `${amount} నమోదు చేయండి`,
    customA11y: 'మీ పరిమాణాన్ని నమోదు చేయండి',
    undoA11y: 'చివరగా నమోదు చేసినది తీసేయండి',
    closeCustomA11y: 'పరిమాణం నమోదు ప్యానెల్ మూసేయండి',
    submitA11y: 'ఈ పరిమాణాన్ని నమోదు చేయండి',
  },

  history: {
    title: 'చరిత్ర',
    streak: (days: number) =>
      days === 1 ? '🔥 వరుసగా 1 రోజు' : `🔥 వరుసగా ${days} రోజులు`,
    noStreak: 'ఈరోజే మీ వరుసను మొదలుపెట్టండి',
    sectionWeek: 'గత 7 రోజులు',
    sectionAll: 'మొత్తం చరిత్ర',
    emptyWeek: 'ఈ వారం ఇంకా ఏమీ నమోదు కాలేదు',
    emptyAll: 'ఇంకా ఏమీ నమోదు కాలేదు. మీ రోజులు ఇక్కడ కనిపిస్తాయి.',
    legend: (goal: string) => `ఆకుపచ్చ = రోజువారీ లక్ష్యం ${goal} పూర్తి`,
    showEarlier: (hidden: number) => `మునుపటి రోజులు చూపండి (${hidden})`,
    showEarlierA11y: (hidden: number) => `మునుపటి రోజులు చూపండి, ఇంకా ${hidden}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', ఈరోజు' : ''}: ${amount}${met ? ', లక్ష్యం పూర్తి' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', లక్ష్యం పూర్తి' : ''}`,
    weekCount: (met: number) =>
      met === 1 ? 'గత 7 రోజుల్లో 1 రోజు లక్ష్యం పూర్తి' : `గత 7 రోజుల్లో ${met} రోజులు లక్ష్యం పూర్తి`,
    restKept: 'వారానికి ఒక రోజు తప్పినా మీ వరుస కొనసాగుతుంది',
    section30: 'గత 30 రోజులు',
    restLegend: 'వలయం ఉన్న రోజు = విశ్రాంతి రోజు, వరుస కొనసాగింది',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, విశ్రాంతి రోజు, వరుస కొనసాగింది`,
    openDayHint: 'ఈ రోజు తాగినవి చూపిస్తుంది',
  },

  onboarding: {
    title: 'మీ రోజువారీ లక్ష్యాన్ని సెట్ చేద్దాం',
    subtitle: 'కొన్ని వివరాలు చాలు, ఆపై నీళ్లు తాగడానికి సిద్ధం.',
    suggestedGoal: 'సూచించిన రోజువారీ లక్ష్యం',
    changeBelow: 'మీ సొంత లక్ష్యం కావాలంటే కింద మార్చండి.',
    enterWeight: 'సూచన చూడటానికి మీ బరువు నమోదు చేయండి.',
    goalLabel: (units: string) => `రోజువారీ లక్ష్యం (${units})`,
    goalA11y: (unitName: string) => `రోజువారీ లక్ష్యం (${unitName})`,
    goalRange: (min: string, max: string, units: string) =>
      `${min} నుంచి ${max} ${units} మధ్య లక్ష్యం నమోదు చేయండి`,
    unitsLabel: 'యూనిట్లు',
    start: 'మొదలుపెట్టండి',
    permissionNote: 'రిమైండర్లు మీకు చేరేలా, నోటిఫికేషన్ అనుమతి అడుగుతాం.',
  },

  day: {
    empty: 'ఈ రోజు ఏమీ నమోదు కాలేదు.',
    add: 'పానీయం జోడించండి',
    addA11y: (amount: string) => `ఈ రోజుకు ${amount} జోడించండి`,
    deleteA11y: (amount: string, time: string) => `${time} కి నమోదైన ${amount} తీసేయండి`,
    done: 'పూర్తయింది',
  },

  settings: {
    title: 'సెట్టింగ్‌లు',
    sectionGoal: 'రోజువారీ లక్ష్యం',
    sectionUnits: 'యూనిట్లు',
    sectionSchedule: 'సమయాలు',
    sectionCups: 'గ్లాసులు',
    sectionReminders: 'రిమైండర్లు',
    sectionAbout: 'యాప్ గురించి',
    suggested: 'సూచన',
    useSuggested: 'సూచనను వాడండి',
    useSuggestedA11y: 'సూచించిన లక్ష్యాన్ని వాడండి',
    goalLabel: 'రోజువారీ లక్ష్యం (ml / L)',
    goalA11y: 'రోజువారీ లక్ష్యం (మిల్లీలీటర్లు)',
    goalRange: (min: string, max: string) =>
      `${min} నుంచి ${max} ml మధ్య లక్ష్యం నమోదు చేయండి`,
    unitsNote: 'పరిమాణాలు ఎలా కనిపిస్తాయో మాత్రమే మారుతుంది. అన్నీ ml లోనే సేవ్ అవుతాయి.',
    presetSizes: 'గ్లాసు సైజులు (ml)',
    cupA11y: (index: number) => `గ్లాసు ${index} సైజు (మిల్లీలీటర్లు)`,
    presetSizesOz: 'గ్లాసు సైజులు (oz)',
    cupA11yOz: (index: number) => `గ్లాసు ${index} సైజు (ఔన్సులు)`,
    defaultCup: 'డిఫాల్ట్ గ్లాసు',
    defaultCupA11y: (amount: string) => `డిఫాల్ట్ గ్లాసు ${amount}`,
    cupNote: 'రిమైండర్‌లోని త్వరిత నమోదు బటన్ నొక్కినప్పుడు ఈ పరిమాణం నమోదవుతుంది.',
    bottleLabel: (units: string) => `నా బాటిల్ (${units})`,
    bottleA11y: (unitName: string) => `మీ బాటిల్ పరిమాణం (${unitName})`,
    bottleNote: '“ఈరోజు” ట్యాబ్‌లో సగం లేదా పూర్తి బాటిల్ నమోదు చేయండి. గ్లాసులు వాడాలంటే ఖాళీగా వదలండి.',
    reminders: 'రిమైండర్లు',
    health: 'Apple ఆరోగ్యం',
    healthNote: 'మీరు నమోదు చేసే నీళ్లు Apple ఆరోగ్యంలో సేవ్ అవుతాయి. Sip మీ ఆరోగ్య డేటాను ఎప్పుడూ చదవదు.',
    healthDenied: 'ఆరోగ్యం యాప్‌లో Sipని అనుమతించండి: షేరింగ్ → యాప్‌లు → Sip.',
    quietMode: 'నిశ్శబ్ద మోడ్',
    quietNote: (time: string) => `${time} కి ఒక్కసారే చెక్, మీరు లక్ష్యంలో సగం కంటే తక్కువ తాగి ఉంటేనే.`,
    enableInIosSettings: 'iOS సెట్టింగ్‌లలో నోటిఫికేషన్లు ఆన్ చేయండి',
    version: (version: string) => `వెర్షన్ ${version}`,
    privacyNote:
      'మీ నమోదులు, సెట్టింగ్‌లు ఈ పరికరంలోనే ఉంటాయి. అనామక వినియోగ గణాంకాలు మాత్రమే పంపబడతాయి.',
    rate: 'Sip కు రేటింగ్ ఇవ్వండి',
    rateA11y: 'App Store లో Sip కు రేటింగ్ ఇవ్వండి',
  },

  fields: {
    weightLabel: 'మీ బరువు (kg)',
    weightA11y: 'మీ బరువు (కిలోగ్రాములు)',
    weightLabelLb: 'మీ బరువు (lb)',
    weightA11yLb: 'మీ బరువు (పౌండ్లు)',
    activityLabel: 'మీరు ఎంత చురుకుగా ఉంటారు',
    sedentary: 'తక్కువ',
    moderate: 'మధ్యస్థం',
    active: 'ఎక్కువ',
    wakeLabel: 'నేను సాధారణంగా లేచే సమయం',
    sleepLabel: 'నేను సాధారణంగా పడుకునే సమయం',
    wakeA11y: (time: string) => `లేచే సమయం ${time}`,
    sleepA11y: (time: string) => `పడుకునే సమయం ${time}`,
    showMl: 'పరిమాణాలను మిల్లీలీటర్లలో చూపండి',
    showOz: 'పరిమాణాలను ఔన్సులలో చూపండి',
    unitNameMl: 'మిల్లీలీటర్లు',
    unitNameOz: 'ఔన్సులు',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `ఇంకా ${amount}`,
    done: 'లక్ష్యం పూర్తి',
  },

  notice: {
    paceTitle: 'కొంచెం నెమ్మదించండి',
    paceBody: (limit: string) =>
      `గత గంటలో ${limit} కంటే ఎక్కువ తాగారు. మూత్రపిండాలు గంటకు దాదాపు అంతే బయటకు పంపగలవు; అంతకంటే వేగంగా తాగితే రక్తంలోని సోడియం పలుచబడుతుంది. గటగటా తాగేయడం కంటే నిదానంగా కొద్దికొద్దిగా తాగడమే శరీరానికి మేలు.`,
    paceTail: 'తలనొప్పి, వికారం లేదా మందకొడిగా అనిపిస్తోందా? డాక్టర్‌తో మాట్లాడండి.',
    dailyTitle: 'ఈరోజు చాలా తాగారు',
    dailyBody: (total: string, low: string, high: string) =>
      `ఈరోజు ${total} కంటే ఎక్కువ నమోదైంది. చాలా మార్గదర్శకాలు ఆహారంతో కలిపి రోజుకు ${low} నుంచి ${high} వరకు అని చెబుతాయి — బాగా చెమట పట్టి ఉంటే అంతకంటే ఎక్కువైనా పర్వాలేదు. ఇకపై దాహాన్ని బట్టి తాగండి.`,
    learnMore: 'ఇది ఎందుకు ముఖ్యం',
    learnMoreA11y: 'ఇది ఎందుకు ముఖ్యం — వెబ్ పేజీ తెరుచుకుంటుంది',
  },

  notifications: {
    quickLog: (amount: string) => `${amount} నమోదు చేయండి`,
    snooze: 'ఇప్పుడు కాదు (1 గం)',
    messages: [
      ['నీళ్ల సమయం 💧', 'ఇప్పుడొక గ్లాసు తాగితే, లక్ష్యం వైపు సరిగ్గా సాగుతారు.'],
      ['నీళ్లు తాగారా?', 'ఒక గుక్క తాగండి, మీ శరీరం థ్యాంక్స్ చెబుతుంది.'],
      ['చిన్న నీళ్ల బ్రేక్', 'చిన్న గుక్కలు, పెద్ద తేడా.'],
      ['దాహం వేస్తోందా?', 'ఇప్పుడొక గ్లాసు నీళ్లు భలేగా ఉంటాయి.'],
      ['ఇలాగే కొనసాగించండి', 'మీరు అనుకున్నదానికంటే ఈరోజు లక్ష్యం దగ్గర్లోనే ఉంది.'],
      ['Sip రిమైండర్', 'ఒక్క క్షణం ఆగి, కొన్ని నీళ్లు తాగండి.'],
      ['ఒక గ్లాసు వేళ', 'తర్వాత ఒకేసారి తాగడం కంటే, ఇప్పుడొక గ్లాసు మేలు.'],
      ['తాజాగా ఉండండి', 'కొంచెం నీరు, ఎంతో మేలు.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['తర్వాత మళ్లీ గుర్తు చేస్తాం', 'మీకు వీలైనప్పుడు, ఒక గ్లాసు నీళ్లు.'],
      ['తొందరేమీ లేదు', 'మీకు నచ్చినప్పుడు తాగండి. మేం ఎక్కువ ఇబ్బంది పెట్టం.'],
      ['ఇక్కడే ఉన్నాం', 'మీరు సిద్ధమైనప్పుడు, కొన్ని నీళ్లు.'],
      ['చిన్న గుర్తు', 'బిజీ రోజా? వీటి మధ్య ఎక్కువ విరామం ఇస్తాం.'],
    ] as Array<[string, string]>,
  },
};
