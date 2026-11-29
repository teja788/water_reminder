import type { Strings } from './en';

/** Slovenian, informal (ti). Past-tense verbs and adjectives about the user
 *  are avoided (they carry gender). Days by n % 100: 1 dan, 2 dneva (dual),
 *  3–4 dnevi, else dni. iOS terms as on iPhone: začetni zaslon, Uredi,
 *  pripomoček (widget), Nastavitve, obvestila. */
const days = (n: number) => {
  const m = n % 100;
  return m === 1 ? 'dan' : m === 2 ? 'dneva' : m === 3 || m === 4 ? 'dnevi' : 'dni';
};

export const sl: Strings = {
  tabs: {
    today: 'Danes',
    history: 'Zgodovina',
    settings: 'Nastavitve',
  },

  home: {
    remindersOff: 'Opomniki so izklopljeni',
    doneForToday: 'Za danes končano — nič več opomnikov',
    nextReminder: (time: string) => `Naslednji opomnik okoli ${time}`,
    noneTonight: 'Nocoj nič več opomnikov — spet jutri',
    widgetTipTitle: 'Beleži kar z začetnega zaslona',
    widgetTipBody: 'Pridrži prst na začetnem zaslonu, tapni Uredi ali + in dodaj pripomoček Sip.',
    widgetTipDismiss: 'Razumem',
    todayList: 'Današnje pijače',
    quietTitle: 'Navada se je prijela',
    quietBody: (time: string) =>
      `Cilj dosežeš večino dni. Sip se lahko utiša: le eno preverjanje ob ${time}, in to samo, če nimaš niti polovice cilja.`,
    quietYes: 'Utišaj',
    quietNo: 'Obdrži opomnike',
    bottles: (done: string, total: string) => `Steklenice: ${done} od ${total}`,
  },

  bottle: {
    goalReached: 'Cilj dosežen! 🎉',
    ofGoal: (goal: string) => `od ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} od ${goal}`,
    paceA11y: (percent: string) => `Ob enakomernem tempu bi bilo zdaj okoli ${percent}`,
  },

  log: {
    custom: 'Drugo…',
    undoLast: 'Razveljavi',
    customTitle: 'Količina po meri',
    cancel: 'Prekliči',
    submit: 'Zabeleži',
    amountInMl: 'Količina v mililitrih',
    amountInOz: 'Količina v uncah',
    logAmountA11y: (amount: string) => `Zabeleži ${amount}`,
    customA11y: 'Zabeleži količino po meri',
    undoA11y: 'Razveljavi zadnjo pijačo',
    closeCustomA11y: 'Zapri količino po meri',
    submitA11y: 'Zabeleži količino po meri',
  },

  history: {
    title: 'Zgodovina',
    streak: (n: number) => `🔥 ${n} ${days(n)} zapored`,
    noStreak: 'Začni svoj niz že danes',
    sectionWeek: 'ZADNJIH 7 DNI',
    sectionAll: 'VSA ZGODOVINA',
    emptyWeek: 'Ta teden še ni nič zabeleženo',
    emptyAll: 'Še nič zabeleženo. Tvoji dnevi se bodo prikazali tukaj.',
    legend: (goal: string) => `Zelena = dnevni cilj ${goal} dosežen`,
    showEarlier: (hidden: number) => `Pokaži prejšnje dni (${hidden})`,
    showEarlierA11y: (hidden: number) => `Pokaži prejšnje dni, še ${hidden}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', danes' : ''}: ${amount}${met ? ', cilj dosežen' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', cilj dosežen' : ''}`,
    weekCount: (met: number) => `Cilj dosežen v ${met} od zadnjih 7 dni`,
    restKept: 'En izpuščen dan na teden ne prekine tvojega niza',
    section30: 'ZADNJIH 30 DNI',
    restLegend: 'Obkrožen dan = dan počitka, niz ostane',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, dan počitka, niz ostane`,
    openDayHint: 'Prikaže pijače tega dne',
  },

  onboarding: {
    title: 'Določimo tvoj dnevni cilj',
    subtitle: 'Nekaj podatkov in lahko začneš piti.',
    suggestedGoal: 'Predlagani dnevni cilj',
    changeBelow: 'Če imaš raje svoj cilj, ga spremeni spodaj.',
    enterWeight: 'Vpiši svojo težo, da dobiš predlog.',
    goalLabel: (units: string) => `Dnevni cilj (${units})`,
    goalA11y: (unitName: string) => `Dnevni cilj v ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Vpiši cilj med ${min} in ${max} ${units}`,
    unitsLabel: 'Enote',
    start: 'Začni',
    permissionNote:
      'Prosili te bomo za dovoljenje za obvestila, da te bodo opomniki lahko dosegli.',
  },

  day: {
    empty: 'Ta dan ni nič zabeleženo.',
    add: 'Dodaj pijačo',
    addA11y: (amount: string) => `Dodaj ${amount} temu dnevu`,
    deleteA11y: (amount: string, time: string) => `Izbriši ${amount} ob ${time}`,
    done: 'Končano',
  },

  settings: {
    title: 'Nastavitve',
    sectionGoal: 'DNEVNI CILJ',
    sectionUnits: 'ENOTE',
    sectionSchedule: 'DNEVNI RITEM',
    sectionCups: 'KOZARCI',
    sectionReminders: 'OPOMNIKI',
    sectionAbout: 'O APLIKACIJI',
    suggested: 'Predlagano',
    useSuggested: 'Uporabi predlog',
    useSuggestedA11y: 'Uporabi predlagani cilj',
    goalLabel: 'Dnevni cilj (ml / L)',
    goalA11y: 'Dnevni cilj v mililitrih',
    goalRange: (min: string, max: string) =>
      `Vpiši cilj med ${min} in ${max} ml`,
    unitsNote: 'Spremeni prikaz količin. Vse se shranjuje v ml.',
    presetSizes: 'Prednastavljene velikosti (ml)',
    cupA11y: (index: number) => `Velikost kozarca ${index} v mililitrih`,
    presetSizesOz: 'Prednastavljene velikosti (oz)',
    cupA11yOz: (index: number) => `Velikost kozarca ${index} v uncah`,
    defaultCup: 'Privzeti kozarec',
    defaultCupA11y: (amount: string) => `Privzeti kozarec ${amount}`,
    cupNote: 'Zabeleži se, ko v opomniku tapneš gumb za hitro beleženje.',
    bottleLabel: (units: string) => `Moja steklenica (${units})`,
    bottleA11y: (unitName: string) => `Velikost tvoje steklenice v ${unitName}`,
    bottleNote: 'Pol ali celo steklenico zabeležiš na zavihku Danes. Če pustiš prazno, se uporabijo kozarci.',
    reminders: 'Opomniki',
    health: 'Zdravje',
    healthNote: 'Zapisano vodo shrani v Zdravje. Sip nikoli ne bere tvojih zdravstvenih podatkov.',
    healthDenied: 'Dovoli Sip v aplikaciji Zdravje: Deljenje → Aplikacije → Sip.',
    quietMode: 'Tihi način',
    quietNote: (time: string) => `Le eno preverjanje ob ${time}, in to samo, če nimaš niti polovice cilja.`,
    enableInIosSettings: 'Vklopi obvestila v Nastavitvah iOS',
    version: (version: string) => `Različica ${version}`,
    privacyNote: 'Tvoje pijače in nastavitve ostanejo v tej napravi. Pošiljajo se le anonimni podatki o številu uporab.',
    rate: 'Oceni Sip',
    rateA11y: 'Oceni Sip v trgovini App Store',
  },

  fields: {
    weightLabel: 'Tvoja teža (kg)',
    weightA11y: 'Tvoja teža v kilogramih',
    weightLabelLb: 'Tvoja teža (lb)',
    weightA11yLb: 'Tvoja teža v funtih',
    activityLabel: 'Raven aktivnosti',
    sedentary: 'Nizka',
    moderate: 'Srednja',
    active: 'Visoka',
    wakeLabel: 'Zbudim se okoli',
    sleepLabel: 'Spat grem okoli',
    wakeA11y: (time: string) => `Bujenje ob ${time}`,
    sleepA11y: (time: string) => `Spanje ob ${time}`,
    showMl: 'Prikaži količine v mililitrih',
    showOz: 'Prikaži količine v uncah',
    unitNameMl: 'mililitrih',
    unitNameOz: 'uncah',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Še ${amount}`,
    done: 'Cilj dosežen',
  },

  notice: {
    paceTitle: 'Malo upočasni',
    paceBody: (limit: string) =>
      `To je več kot ${limit} v zadnji uri. Ledvice v eni uri izločijo približno le toliko, hitrejše pitje pa redči natrij v krvi. Bolje je piti po malem in enakomerno kot na dušek.`,
    paceTail: 'Te boli glava, ti je slabo ali imaš meglo v glavi? Posvetuj se z zdravnikom.',
    dailyTitle: 'Danes je bilo veliko',
    dailyBody: (total: string, low: string, high: string) =>
      `Danes zabeleženo več kot ${total}. Večina priporočil je med ${low} in ${high} na dan, vključno z vodo iz hrane — po močnem potenju je v redu tudi več. Od zdaj naj te vodi žeja.`,
    learnMore: 'Zakaj je to pomembno',
    learnMoreA11y: 'Zakaj je to pomembno — odpre spletno stran',
  },

  notifications: {
    quickLog: (amount: string) => `Zabeleži ${amount}`,
    snooze: 'Ne zdaj (1 h)',
    messages: [
      ['Čas za vodo 💧', 'Kozarec zdaj in ostaneš na pravi poti.'],
      ['Kako kaj s pitjem?', 'Telo ti bo hvaležno za požirek.'],
      ['Odmor za vodo', 'Majhni požirki, velika razlika.'],
      ['Te že žeja?', 'Kozarec vode bi zdaj prav prišel.'],
      ['Kar tako naprej', 'Do današnjega cilja ti manjka manj, kot misliš.'],
      ['Sip te opominja', 'Vzemi si trenutek — za malo vode.'],
      ['Ura je za vodo', 'Bolje kozarec zdaj, kot da kasneje loviš zamujeno.'],
      ['Osveži se', 'Malo vode naredi veliko.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Oglasimo se pozneje', 'Ko najdeš trenutek, kozarec vode.'],
      ['Brez naglice', 'Pij, ko ti ustreza. Ne bomo vsiljivi.'],
      ['Še vedno smo tu', 'Malo vode, kadar koli ti paše.'],
      ['Nežen opomnik', 'Naporen dan? Oglašali se bomo redkeje.'],
    ] as Array<[string, string]>,
  },
};
