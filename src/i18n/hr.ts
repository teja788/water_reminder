import type { Strings } from './en';

/** Croatian, informal (ti). Past-tense verbs and adjectives about the user
 *  are avoided (they carry gender). Days: "dan" for 1, 21, 31… (not 11),
 *  otherwise "dana". iOS terms as on iPhone: početni zaslon, Uredi, widget,
 *  Postavke, obavijesti. */
export const hr: Strings = {
  tabs: {
    today: 'Danas',
    history: 'Povijest',
    settings: 'Postavke',
  },

  home: {
    remindersOff: 'Podsjetnici su isključeni',
    doneForToday: 'Gotovo za danas — nema više podsjetnika',
    nextReminder: (time: string) => `Sljedeći podsjetnik oko ${time}`,
    noneTonight: 'Večeras nema više podsjetnika — opet sutra',
    widgetTipTitle: 'Bilježi s početnog zaslona',
    widgetTipBody: 'Zadrži prst na početnom zaslonu, dodirni Uredi ili + pa dodaj widget Sip.',
    widgetTipDismiss: 'Razumijem',
    todayList: 'Današnja pića',
    quietTitle: 'Navika je tu',
    quietBody: (time: string) =>
      `Cilj postižeš većinu dana. Sip može utihnuti: jedna provjera u ${time}, samo ako si ispod pola cilja.`,
    quietYes: 'Utišaj',
    quietNo: 'Zadrži podsjetnike',
    bottles: (done: string, total: string) => `Boce: ${done} / ${total}`,
  },

  bottle: {
    goalReached: 'Cilj postignut! 🎉',
    ofGoal: (goal: string) => `od ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} od ${goal}`,
    paceA11y: (percent: string) => `Ujednačenim tempom sada bi bilo oko ${percent}`,
  },

  log: {
    custom: 'Drugo…',
    undoLast: 'Poništi',
    customTitle: 'Vlastita količina',
    cancel: 'Odustani',
    submit: 'Dodaj',
    amountInMl: 'Količina u mililitrima',
    amountInOz: 'Količina u uncama',
    logAmountA11y: (amount: string) => `Dodaj ${amount}`,
    customA11y: 'Dodaj vlastitu količinu',
    undoA11y: 'Poništi zadnje piće',
    closeCustomA11y: 'Zatvori vlastitu količinu',
    submitA11y: 'Dodaj vlastitu količinu',
  },

  history: {
    title: 'Povijest',
    streak: (days: number) =>
      `🔥 ${days} ${days % 10 === 1 && days % 100 !== 11 ? 'dan' : 'dana'} zaredom`,
    noStreak: 'Započni svoj niz već danas',
    sectionWeek: 'ZADNJIH 7 DANA',
    sectionAll: 'CIJELA POVIJEST',
    emptyWeek: 'Ovaj tjedan još ništa nije zabilježeno',
    emptyAll: 'Još ništa nije zabilježeno. Tvoji dani pojavit će se ovdje.',
    legend: (goal: string) => `Zeleno = dnevni cilj od ${goal} postignut`,
    showEarlier: (hidden: number) => `Prikaži ranije dane (${hidden})`,
    showEarlierA11y: (hidden: number) => `Prikaži ranije dane, još ${hidden}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', danas' : ''}: ${amount}${met ? ', cilj postignut' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', cilj postignut' : ''}`,
    weekCount: (met: number) => `Cilj postignut u ${met} od zadnjih 7 dana`,
    restKept: 'Jedan propušteni dan tjedno ne prekida tvoj niz',
    section30: 'ZADNJIH 30 DANA',
    restLegend: 'Zaokružen dan = dan odmora, niz očuvan',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, dan odmora, niz očuvan`,
    openDayHint: 'Prikazuje pića ovog dana',
  },

  onboarding: {
    title: 'Postavimo tvoj dnevni cilj',
    subtitle: 'Nekoliko podataka i možeš početi piti.',
    suggestedGoal: 'Predloženi dnevni cilj',
    changeBelow: 'Ako želiš vlastiti cilj, promijeni ga ispod.',
    enterWeight: 'Unesi svoju težinu za prijedlog.',
    goalLabel: (units: string) => `Dnevni cilj (${units})`,
    goalA11y: (unitName: string) => `Dnevni cilj u ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Unesi cilj između ${min} i ${max} ${units}`,
    unitsLabel: 'Jedinice',
    start: 'Počni',
    permissionNote:
      'Tražit ćemo dopuštenje za obavijesti kako bi podsjetnici mogli stizati do tebe.',
  },

  day: {
    empty: 'Za ovaj dan ništa nije zabilježeno.',
    add: 'Dodaj piće',
    addA11y: (amount: string) => `Dodaj ${amount} ovom danu`,
    deleteA11y: (amount: string, time: string) => `Izbriši ${amount} u ${time}`,
    done: 'Gotovo',
  },

  settings: {
    title: 'Postavke',
    sectionGoal: 'DNEVNI CILJ',
    sectionUnits: 'JEDINICE',
    sectionSchedule: 'DNEVNI RITAM',
    sectionCups: 'ČAŠE',
    sectionReminders: 'PODSJETNICI',
    sectionAbout: 'O APLIKACIJI',
    suggested: 'Predloženo',
    useSuggested: 'Koristi prijedlog',
    useSuggestedA11y: 'Koristi predloženi cilj',
    goalLabel: 'Dnevni cilj (ml / L)',
    goalA11y: 'Dnevni cilj u mililitrima',
    goalRange: (min: string, max: string) =>
      `Unesi cilj između ${min} i ${max} ml`,
    unitsNote: 'Mijenja način prikaza količina. Sve se sprema u ml.',
    presetSizes: 'Zadane veličine (ml)',
    cupA11y: (index: number) => `Veličina čaše ${index} u mililitrima`,
    presetSizesOz: 'Zadane veličine (oz)',
    cupA11yOz: (index: number) => `Veličina čaše ${index} u uncama`,
    defaultCup: 'Zadana čaša',
    defaultCupA11y: (amount: string) => `Zadana čaša ${amount}`,
    cupNote: 'Bilježi se kad u podsjetniku dodirneš gumb za brzo dodavanje.',
    bottleLabel: (units: string) => `Moja boca (${units})`,
    bottleA11y: (unitName: string) => `Veličina tvoje boce u ${unitName}`,
    bottleNote: 'Pola ili cijelu bocu dodaj na kartici Danas. Ostavi prazno za čaše.',
    reminders: 'Podsjetnici',
    health: 'Apple Zdravlje',
    healthNote: 'Sprema vodu koju zabilježiš u Apple Zdravlje. Sip nikad ne čita tvoje zdravstvene podatke.',
    healthDenied: 'Dopusti Sip u aplikaciji Zdravlje: Dijeljenje → Aplikacije → Sip.',
    quietMode: 'Tihi način',
    quietNote: (time: string) => `Jedna provjera u ${time}, samo ako si ispod pola cilja.`,
    enableInIosSettings: 'Uključi obavijesti u Postavkama iOS-a',
    version: (version: string) => `Verzija ${version}`,
    privacyNote: 'Tvoja pića i postavke ostaju na ovom uređaju. Šalju se samo anonimni podaci o broju korištenja.',
    rate: 'Ocijeni Sip',
    rateA11y: 'Ocijeni Sip u App Storeu',
  },

  fields: {
    weightLabel: 'Tvoja težina (kg)',
    weightA11y: 'Tvoja težina u kilogramima',
    weightLabelLb: 'Tvoja težina (lb)',
    weightA11yLb: 'Tvoja težina u funtama',
    activityLabel: 'Razina aktivnosti',
    sedentary: 'Niska',
    moderate: 'Umjerena',
    active: 'Visoka',
    wakeLabel: 'Budim se oko',
    sleepLabel: 'Idem spavati oko',
    wakeA11y: (time: string) => `Buđenje u ${time}`,
    sleepA11y: (time: string) => `Spavanje u ${time}`,
    showMl: 'Prikaži količine u mililitrima',
    showOz: 'Prikaži količine u uncama',
    unitNameMl: 'mililitrima',
    unitNameOz: 'uncama',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Još ${amount}`,
    done: 'Cilj postignut',
  },

  notice: {
    paceTitle: 'Malo uspori',
    paceBody: (limit: string) =>
      `To je više od ${limit} u posljednjih sat vremena. Bubrezi na sat izluče otprilike samo toliko, a brže pijenje razrjeđuje natrij u krvi. Bolje je piti polako i ravnomjerno nego naiskap.`,
    paceTail: 'Boli te glava, muka ti je ili imaš maglu u glavi? Razgovaraj s liječnikom.',
    dailyTitle: 'Danas je bilo puno',
    dailyBody: (total: string, low: string, high: string) =>
      `Danas zabilježeno više od ${total}. Većina preporuka kreće se između ${low} i ${high} dnevno, uključujući vodu iz hrane — nakon jakog znojenja i više je u redu. Od sada neka te vodi žeđ.`,
    learnMore: 'Zašto je to važno',
    learnMoreA11y: 'Zašto je to važno — otvara web-stranicu',
  },

  notifications: {
    quickLog: (amount: string) => `Dodaj ${amount}`,
    snooze: 'Ne sada (1 h)',
    messages: [
      ['Vrijeme za vodu 💧', 'Čaša sada i ostaješ na pravom putu.'],
      ['Kako stojiš s vodom?', 'Tijelo će ti zahvaliti na gutljaju.'],
      ['Pauza za vodu', 'Mali gutljaji, velika razlika.'],
      ['Hvata li te žeđ?', 'Čaša vode baš bi sad dobro došla.'],
      ['Samo tako nastavi', 'Bliže si današnjem cilju nego što misliš.'],
      ['Sip te podsjeća', 'Uzmi trenutak — popij malo vode.'],
      ['Vrijeme je za čašu', 'Bolje čaša sada nego nadoknađivanje kasnije.'],
      ['Osvježi se', 'Malo vode puno znači.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Javit ćemo se kasnije', 'Kad uhvatiš trenutak, čaša vode.'],
      ['Bez žurbe', 'Pij kad ti odgovara. Nećemo smetati.'],
      ['Još smo tu', 'Malo vode, kad god ti paše.'],
      ['Nježan podsjetnik', 'Naporan dan? Javljat ćemo se rjeđe.'],
    ] as Array<[string, string]>,
  },
};
