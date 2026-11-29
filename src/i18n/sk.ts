import type { Strings } from './en';

/** Slovak, informal (ty). Past-tense verbs and adjectives about the user are
 *  avoided (they carry gender). Days: 1 deň, 2–4 dni, 0 and 5+ dní. iOS terms
 *  as on iPhone: plocha, Upraviť, Nastavenia, hlásenia. */
export const sk: Strings = {
  tabs: {
    today: 'Dnes',
    history: 'História',
    settings: 'Nastavenia',
  },

  home: {
    remindersOff: 'Pripomienky sú vypnuté',
    doneForToday: 'Na dnes hotovo — žiadne ďalšie pripomienky',
    nextReminder: (time: string) => `Ďalšia pripomienka okolo ${time}`,
    noneTonight: 'Dnes večer už žiadne pripomienky — zajtra znova',
    widgetTipTitle: 'Zapisuj priamo z plochy',
    widgetTipBody: 'Podrž prst na ploche, klepni na Upraviť alebo + a pridaj widget Sip.',
    widgetTipDismiss: 'Rozumiem',
    todayList: 'Dnešné nápoje',
    quietTitle: 'Návyk máš vybudovaný',
    quietBody: (time: string) =>
      `Svoj cieľ plníš väčšinu dní. Sip môže stíchnuť: iba jedna kontrola o ${time}, a to len ak nemáš ani polovicu cieľa.`,
    quietYes: 'Stíšiť',
    quietNo: 'Nechať pripomienky',
    bottles: (done: string, total: string) => `Fľaše: ${done} z ${total}`,
  },

  bottle: {
    goalReached: 'Cieľ splnený! 🎉',
    ofGoal: (goal: string) => `z ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} z ${goal}`,
    paceA11y: (percent: string) => `Pri stálom tempe by teraz bolo okolo ${percent}`,
  },

  log: {
    custom: 'Iné…',
    undoLast: 'Vrátiť späť',
    customTitle: 'Vlastné množstvo',
    cancel: 'Zrušiť',
    submit: 'Zapísať',
    amountInMl: 'Množstvo v mililitroch',
    amountInOz: 'Množstvo v unciach',
    logAmountA11y: (amount: string) => `Zapísať ${amount}`,
    customA11y: 'Zapísať vlastné množstvo',
    undoA11y: 'Vrátiť späť posledný nápoj',
    closeCustomA11y: 'Zavrieť vlastné množstvo',
    submitA11y: 'Zapísať vlastné množstvo',
  },

  history: {
    title: 'História',
    streak: (days: number) =>
      `🔥 ${days} ${days === 1 ? 'deň' : days >= 2 && days <= 4 ? 'dni' : 'dní'} v rade`,
    noStreak: 'Začni svoju sériu ešte dnes',
    sectionWeek: 'POSLEDNÝCH 7 DNÍ',
    sectionAll: 'CELÁ HISTÓRIA',
    emptyWeek: 'Tento týždeň zatiaľ nič nezapísané',
    emptyAll: 'Zatiaľ nič nezapísané. Tvoje dni sa zobrazia tu.',
    legend: (goal: string) => `Zelená = denný cieľ ${goal} splnený`,
    showEarlier: (hidden: number) => `Zobraziť staršie dni (${hidden})`,
    showEarlierA11y: (hidden: number) => `Zobraziť staršie dni, ešte ${hidden}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', dnes' : ''}: ${amount}${met ? ', cieľ splnený' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', cieľ splnený' : ''}`,
    weekCount: (met: number) => `Cieľ splnený v ${met} z posledných 7 dní`,
    restKept: 'Jeden vynechaný deň v týždni tvoju sériu nepreruší',
    section30: 'POSLEDNÝCH 30 DNÍ',
    restLegend: 'Deň v krúžku = deň voľna, séria pokračuje',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, deň voľna, séria pokračuje`,
    openDayHint: 'Zobrazí nápoje z tohto dňa',
  },

  onboarding: {
    title: 'Nastavme si denný cieľ',
    subtitle: 'Pár údajov a môžeš začať piť.',
    suggestedGoal: 'Odporúčaný denný cieľ',
    changeBelow: 'Ak chceš vlastný cieľ, zmeň ho nižšie.',
    enterWeight: 'Zadaj svoju váhu a uvidíš návrh.',
    goalLabel: (units: string) => `Denný cieľ (${units})`,
    goalA11y: (unitName: string) => `Denný cieľ v ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Zadaj cieľ od ${min} do ${max} ${units}`,
    unitsLabel: 'Jednotky',
    start: 'Začať',
    permissionNote:
      'Požiadame o povolenie hlásení, aby sa k tebe pripomienky dostali.',
  },

  day: {
    empty: 'V tento deň nič nezapísané.',
    add: 'Pridať nápoj',
    addA11y: (amount: string) => `Pridať ${amount} k tomuto dňu`,
    deleteA11y: (amount: string, time: string) => `Vymazať ${amount} z ${time}`,
    done: 'Hotovo',
  },

  settings: {
    title: 'Nastavenia',
    sectionGoal: 'DENNÝ CIEĽ',
    sectionUnits: 'JEDNOTKY',
    sectionSchedule: 'ROZVRH DŇA',
    sectionCups: 'POHÁRE',
    sectionReminders: 'PRIPOMIENKY',
    sectionAbout: 'O APLIKÁCII',
    suggested: 'Odporúčaný',
    useSuggested: 'Použiť odporúčaný',
    useSuggestedA11y: 'Použiť odporúčaný cieľ',
    goalLabel: 'Denný cieľ (ml / L)',
    goalA11y: 'Denný cieľ v mililitroch',
    goalRange: (min: string, max: string) =>
      `Zadaj cieľ od ${min} do ${max} ml`,
    unitsNote: 'Mení, ako sa množstvá zobrazujú. Všetko sa ukladá v ml.',
    presetSizes: 'Prednastavené veľkosti (ml)',
    cupA11y: (index: number) => `Veľkosť pohára ${index} v mililitroch`,
    presetSizesOz: 'Prednastavené veľkosti (oz)',
    cupA11yOz: (index: number) => `Veľkosť pohára ${index} v unciach`,
    defaultCup: 'Predvolený pohár',
    defaultCupA11y: (amount: string) => `Predvolený pohár ${amount}`,
    cupNote: 'Zapíše sa, keď v pripomienke klepneš na tlačidlo rýchleho zápisu.',
    bottleLabel: (units: string) => `Moja fľaša (${units})`,
    bottleA11y: (unitName: string) => `Veľkosť tvojej fľaše v ${unitName}`,
    bottleNote: 'Pol alebo celú fľašu zapíšeš na karte Dnes. Ak necháš prázdne, použijú sa poháre.',
    reminders: 'Pripomienky',
    health: 'Zdravie',
    healthNote: 'Ukladá zapísanú vodu do Zdravia. Sip nikdy nečíta tvoje zdravotné údaje.',
    healthDenied: 'Povoľ Sip v aplikácii Zdravie: Zdieľanie → Aplikácie → Sip.',
    quietMode: 'Tichý režim',
    quietNote: (time: string) => `Iba jedna kontrola o ${time}, a to len ak nemáš ani polovicu cieľa.`,
    enableInIosSettings: 'Zapni hlásenia v Nastaveniach iOS',
    version: (version: string) => `Verzia ${version}`,
    privacyNote: 'Tvoje záznamy o pití a nastavenia zostávajú v tomto zariadení. Odosielajú sa len anonymné počty používania.',
    rate: 'Ohodnotiť Sip',
    rateA11y: 'Ohodnotiť Sip v App Store',
  },

  fields: {
    weightLabel: 'Tvoja váha (kg)',
    weightA11y: 'Tvoja váha v kilogramoch',
    weightLabelLb: 'Tvoja váha (lb)',
    weightA11yLb: 'Tvoja váha v librách',
    activityLabel: 'Úroveň aktivity',
    sedentary: 'Nízka',
    moderate: 'Stredná',
    active: 'Vysoká',
    wakeLabel: 'Vstávam okolo',
    sleepLabel: 'Chodím spať okolo',
    wakeA11y: (time: string) => `Vstávanie o ${time}`,
    sleepA11y: (time: string) => `Spánok o ${time}`,
    showMl: 'Zobrazovať množstvá v mililitroch',
    showOz: 'Zobrazovať množstvá v unciach',
    unitNameMl: 'mililitroch',
    unitNameOz: 'unciach',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Zostáva ${amount}`,
    done: 'Cieľ splnený',
  },

  notice: {
    paceTitle: 'Trochu spomaľ',
    paceBody: (limit: string) =>
      `To je za poslednú hodinu viac ako ${limit}. Obličky dokážu za hodinu vylúčiť zhruba len toľko a rýchlejšie pitie riedi sodík v krvi. Piť priebežne po dúškoch je šetrnejšie ako hltať.`,
    paceTail: 'Bolí ťa hlava, je ti nevoľno alebo máš v hlave hmlu? Obráť sa na lekára.',
    dailyTitle: 'Dnes toho bolo veľa',
    dailyBody: (total: string, low: string, high: string) =>
      `Dnes zapísané viac ako ${total}. Väčšina odporúčaní sa pohybuje medzi ${low} a ${high} denne, vrátane vody z jedla — po silnom potení je v poriadku aj viac. Odteraz sa riaď smädom.`,
    learnMore: 'Prečo na tom záleží',
    learnMoreA11y: 'Prečo na tom záleží — otvorí webovú stránku',
  },

  notifications: {
    quickLog: (amount: string) => `Zapísať ${amount}`,
    snooze: 'Teraz nie (1 h)',
    messages: [
      ['Čas na vodu 💧', 'Pohár teraz a držíš tempo.'],
      ['Ako si na tom s pitím?', 'Telo ti za dúšok poďakuje.'],
      ['Prestávka na vodu', 'Malé dúšky, veľký rozdiel.'],
      ['Máš smäd?', 'Pohár vody by teraz padol vhod.'],
      ['Len tak ďalej', 'K dnešnému cieľu máš bližšie, než si myslíš.'],
      ['Sip pripomína', 'Daj si chvíľku — a trochu vody.'],
      ['Je čas na pohár', 'Lepší pohár teraz ako dobiehať neskôr.'],
      ['Osviež sa', 'Aj trocha vody urobí veľa.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Ozveme sa neskôr', 'Keď budeš mať chvíľku, daj si pohár vody.'],
      ['Žiadny zhon', 'Napi sa, keď sa ti to bude hodiť. Budeme potichu.'],
      ['Stále sme tu', 'Trochu vody, kedykoľvek budeš chcieť.'],
      ['Jemné štuchnutie', 'Rušný deň? Budeme sa ozývať menej často.'],
    ] as Array<[string, string]>,
  },
};
