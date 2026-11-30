import type { Strings } from './en';

/** Romanian, informal (tu). Comma-below ș and ț. Days: 1 zi; 0 and n % 100 in
 *  1–19 "zile" (n ≠ 1); otherwise "de zile". iOS terms as on iPhone: ecranul principal,
 *  Editați, widget, Configurări (the iOS app; the app's own tab is Setări),
 *  notificări. A reminder is a "memento" (plural "mementouri"). */
const days = (n: number) => {
  const m = n % 100;
  return n === 1 ? 'zi' : n === 0 || (m >= 1 && m <= 19) ? 'zile' : 'de zile';
};

export const ro: Strings = {
  tabs: {
    today: 'Azi',
    history: 'Istoric',
    settings: 'Setări',
  },

  home: {
    remindersOff: 'Mementourile sunt oprite',
    doneForToday: 'Gata pe azi — fără alte mementouri',
    nextReminder: (time: string) => `Următorul memento pe la ${time}`,
    noneTonight: 'Gata cu mementourile pe seara asta — revenim mâine',
    widgetTipTitle: 'Notează de pe ecranul principal',
    widgetTipBody: 'Ține apăsat pe ecranul principal, atinge Editați sau +, apoi adaugă widgetul Sip.',
    widgetTipDismiss: 'Am înțeles',
    todayList: 'Băuturile de azi',
    quietTitle: 'Ți-ai format obiceiul',
    quietBody: (time: string) =>
      `Îți atingi obiectivul în majoritatea zilelor. Sip poate trece pe modul liniștit: o singură verificare la ${time}, doar dacă ești sub jumătate din obiectiv.`,
    quietYes: 'Mod liniștit',
    quietNo: 'Păstrează mementourile',
    bottles: (done: string, total: string) => `Sticle: ${done} / ${total}`,
  },

  bottle: {
    goalReached: 'Obiectiv atins! 🎉',
    ofGoal: (goal: string) => `din ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} din ${goal}`,
    paceA11y: (percent: string) => `Într-un ritm constant, acum ai fi pe la ${percent}`,
  },

  log: {
    custom: 'Altceva…',
    undoLast: 'Anulează ultima',
    customTitle: 'Cantitate personalizată',
    cancel: 'Anulează',
    submit: 'Adaugă',
    amountInMl: 'Cantitate în mililitri',
    amountInOz: 'Cantitate în uncii',
    logAmountA11y: (amount: string) => `Adaugă ${amount}`,
    customA11y: 'Adaugă o cantitate personalizată',
    undoA11y: 'Anulează ultima băutură',
    closeCustomA11y: 'Închide cantitatea personalizată',
    submitA11y: 'Adaugă cantitatea personalizată',
  },

  history: {
    title: 'Istoric',
    streak: (n: number) => `🔥 ${n} ${days(n)} la rând`,
    noStreak: 'Începe-ți seria chiar azi',
    sectionWeek: 'ULTIMELE 7 ZILE',
    sectionAll: 'TOT ISTORICUL',
    emptyWeek: 'Nimic notat săptămâna asta',
    emptyAll: 'Nimic notat încă. Zilele tale vor apărea aici.',
    legend: (goal: string) => `Verde = obiectivul zilnic de ${goal} atins`,
    showEarlier: (hidden: number) => `Arată zilele anterioare (${hidden})`,
    showEarlierA11y: (hidden: number) => `Arată zilele anterioare, încă ${hidden}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', azi' : ''}: ${amount}${met ? ', obiectiv atins' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', obiectiv atins' : ''}`,
    weekCount: (met: number) => `${met} din ultimele 7 zile cu obiectivul atins`,
    restKept: 'O zi ratată pe săptămână nu-ți întrerupe seria',
    section30: 'ULTIMELE 30 DE ZILE',
    restLegend: 'Zi încercuită = zi de pauză, seria rămâne',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, zi de pauză, seria rămâne`,
    openDayHint: 'Arată băuturile din această zi',
  },

  onboarding: {
    title: 'Hai să-ți stabilim obiectivul zilnic',
    subtitle: 'Câteva detalii și poți începe să bei.',
    suggestedGoal: 'Obiectiv zilnic sugerat',
    changeBelow: 'Schimbă-l mai jos dacă preferi un obiectiv al tău.',
    enterWeight: 'Introdu greutatea ca să vezi o sugestie.',
    goalLabel: (units: string) => `Obiectiv zilnic (${units})`,
    goalA11y: (unitName: string) => `Obiectiv zilnic în ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Introdu un obiectiv între ${min} și ${max} ${units}`,
    unitsLabel: 'Unități',
    start: 'Începe',
    permissionNote:
      'Îți vom cere permisiunea pentru notificări, ca mementourile să ajungă la tine.',
  },

  day: {
    empty: 'Nimic notat în ziua asta.',
    add: 'Adaugă o băutură',
    addA11y: (amount: string) => `Adaugă ${amount} în această zi`,
    deleteA11y: (amount: string, time: string) => `Șterge ${amount} de la ${time}`,
    done: 'Gata',
  },

  settings: {
    title: 'Setări',
    sectionGoal: 'OBIECTIV ZILNIC',
    sectionUnits: 'UNITĂȚI',
    sectionSchedule: 'PROGRAM',
    sectionCups: 'PAHARE',
    sectionReminders: 'MEMENTOURI',
    sectionAbout: 'DESPRE',
    suggested: 'Sugerat',
    useSuggested: 'Folosește sugestia',
    useSuggestedA11y: 'Folosește obiectivul sugerat',
    goalLabel: 'Obiectiv zilnic (ml / L)',
    goalA11y: 'Obiectiv zilnic în mililitri',
    goalRange: (min: string, max: string) =>
      `Introdu un obiectiv între ${min} și ${max} ml`,
    unitsNote: 'Schimbă modul în care sunt afișate cantitățile. Totul se salvează în ml.',
    presetSizes: 'Mărimi presetate (ml)',
    cupA11y: (index: number) => `Mărimea paharului ${index} în mililitri`,
    presetSizesOz: 'Mărimi presetate (oz)',
    cupA11yOz: (index: number) => `Mărimea paharului ${index} în uncii`,
    defaultCup: 'Pahar implicit',
    defaultCupA11y: (amount: string) => `Pahar implicit ${amount}`,
    cupNote: 'Se adaugă când atingi butonul de adăugare rapidă dintr-un memento.',
    bottleLabel: (units: string) => `Sticla mea (${units})`,
    bottleA11y: (unitName: string) => `Mărimea sticlei tale în ${unitName}`,
    bottleNote: 'Adaugă jumătăți sau sticle întregi în Azi. Lasă gol ca să folosești paharele.',
    reminders: 'Mementouri',
    health: 'Apple Sănătate',
    healthNote: 'Salvează apa pe care o înregistrezi în Apple Sănătate. Sip nu îți citește niciodată datele de sănătate.',
    healthDenied: 'Permite Sip în aplicația Sănătate: Partajare → Aplicații → Sip.',
    quietMode: 'Mod liniștit',
    quietNote: (time: string) => `O singură verificare la ${time}, doar dacă ești sub jumătate din obiectiv.`,
    enableInIosSettings: 'Activează notificările din Configurări iOS',
    version: (version: string) => `Versiunea ${version}`,
    privacyNote: 'Băuturile și setările tale rămân pe acest dispozitiv. Se trimit doar statistici anonime de utilizare.',
    rate: 'Evaluează Sip',
    rateA11y: 'Evaluează Sip în App Store',
  },

  fields: {
    weightLabel: 'Greutatea ta (kg)',
    weightA11y: 'Greutatea ta în kilograme',
    weightLabelLb: 'Greutatea ta (lb)',
    weightA11yLb: 'Greutatea ta în livre',
    activityLabel: 'Nivel de activitate',
    sedentary: 'Scăzut',
    moderate: 'Moderat',
    active: 'Ridicat',
    wakeLabel: 'Mă trezesc pe la',
    sleepLabel: 'Mă culc pe la',
    wakeA11y: (time: string) => `Trezire la ${time}`,
    sleepA11y: (time: string) => `Culcare la ${time}`,
    showMl: 'Arată cantitățile în mililitri',
    showOz: 'Arată cantitățile în uncii',
    unitNameMl: 'mililitri',
    unitNameOz: 'uncii',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Mai ai ${amount}`,
    done: 'Obiectiv atins',
  },

  notice: {
    paceTitle: 'Mai încet puțin',
    paceBody: (limit: string) =>
      `Asta înseamnă peste ${limit} în ultima oră. Rinichii elimină doar cam atât pe oră, iar dacă bei mai repede, sodiul din sânge se diluează. E mai bine să bei constant, cu înghițituri mici, decât pe nerăsuflate.`,
    paceTail: 'Te doare capul, ți-e greață sau ai mintea încețoșată? Vorbește cu un medic.',
    dailyTitle: 'Azi a fost mult',
    dailyBody: (total: string, low: string, high: string) =>
      `Azi ai notat peste ${total}. Majoritatea recomandărilor se situează între ${low} și ${high} pe zi, inclusiv apa din mâncare — mai mult e în regulă dacă ai transpirat mult. De acum, lasă setea să te ghideze.`,
    learnMore: 'De ce contează',
    learnMoreA11y: 'De ce contează — deschide o pagină web',
  },

  notifications: {
    quickLog: (amount: string) => `Adaugă ${amount}`,
    snooze: 'Nu acum (1 h)',
    messages: [
      ['E vremea pentru apă 💧', 'Un pahar acum și ești pe drumul cel bun.'],
      ['Cum stai cu apa?', 'Corpul îți va mulțumi pentru o gură de apă.'],
      ['Pauză de apă', 'Înghițituri mici, diferență mare.'],
      ['Ți-e sete?', 'Un pahar cu apă ar prinde bine chiar acum.'],
      ['Ține-o tot așa', 'Ești mai aproape de obiectivul de azi decât crezi.'],
      ['Sip îți amintește', 'Ia-ți un moment — bea puțină apă.'],
      ['Ora apei', 'Mai bine un pahar acum decât să recuperezi mai târziu.'],
      ['Împrospătează-te', 'Puțină apă face mult.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Revenim mai târziu', 'Când ai un moment, un pahar cu apă.'],
      ['Fără grabă', 'Bea când îți convine. Nu te deranjăm.'],
      ['Suntem tot aici', 'Puțină apă, oricând ești gata.'],
      ['Un mic ghiont', 'Zi aglomerată? Rărim mementourile.'],
    ] as Array<[string, string]>,
  },
};
