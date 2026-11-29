import type { Strings } from './en';

/**
 * Finnish, informal (sinä). iOS terms: Koti-valikko, Muokkaa, Asetukset,
 * widget, ilmoitukset. Interpolated amounts never take a case ending: they
 * stand after "tavoite", "yli", "Jäljellä" or as the object of an imperative.
 * unitName* are in the essive ("millilitroina") because goalA11y appends them
 * directly: "Päivätavoite millilitroina".
 */
export const fi: Strings = {
  tabs: {
    today: 'Tänään',
    history: 'Historia',
    settings: 'Asetukset',
  },

  home: {
    remindersOff: 'Muistutukset ovat pois päältä',
    doneForToday: 'Valmista tältä päivältä – ei enää muistutuksia',
    nextReminder: (time: string) => `Seuraava muistutus noin klo ${time}`,
    noneTonight: 'Ei enää muistutuksia tänä iltana – jatketaan huomenna',
    widgetTipTitle: 'Kirjaa suoraan Koti-valikosta',
    widgetTipBody: 'Pidä sormea Koti-valikon taustan päällä, napauta Muokkaa tai + ja lisää Sip-widget.',
    widgetTipDismiss: 'Selvä',
    todayList: 'Tämän päivän juomat',
    quietTitle: 'Tapa on syntynyt',
    quietBody: (time: string) =>
      `Saavutat tavoitteesi useimpina päivinä. Sip voi hiljentyä: yksi tarkistus klo ${time}, vain jos olet alle puolessa tavoitteesta.`,
    quietYes: 'Hiljennä',
    quietNo: 'Pidä muistutukset',
    bottles: (done: string, total: string) => `Pullot: ${done} / ${total}`,
  },

  bottle: {
    goalReached: 'Tavoite saavutettu! 🎉',
    ofGoal: (goal: string) => `tavoite ${goal}`,
    progressA11y: (total: string, goal: string) => `${total}, tavoite ${goal}`,
    paceA11y: (percent: string) => `Tasaisella tahdilla tavoitteesta olisi nyt juotu noin ${percent}`,
  },

  log: {
    custom: 'Muu…',
    undoLast: 'Peru viimeisin',
    customTitle: 'Oma määrä',
    cancel: 'Kumoa',
    submit: 'Kirjaa',
    amountInMl: 'Määrä millilitroina',
    amountInOz: 'Määrä unsseina',
    logAmountA11y: (amount: string) => `Kirjaa ${amount}`,
    customA11y: 'Kirjaa oma määrä',
    undoA11y: 'Peru viimeisin kirjaus',
    closeCustomA11y: 'Sulje oma määrä',
    submitA11y: 'Kirjaa oma määrä',
  },

  history: {
    title: 'Historia',
    streak: (days: number) => `🔥 ${days} päivän putki`,
    noStreak: 'Aloita putkesi tänään',
    sectionWeek: 'VIIMEISET 7 PÄIVÄÄ',
    sectionAll: 'KOKO HISTORIA',
    emptyWeek: 'Tällä viikolla ei vielä kirjauksia',
    emptyAll: 'Ei vielä kirjauksia. Päiväsi näkyvät tässä.',
    legend: (goal: string) => `Vihreä = päivätavoite ${goal} saavutettu`,
    showEarlier: (hidden: number) => `Näytä aiemmat päivät (${hidden})`,
    showEarlierA11y: (hidden: number) => `Näytä aiemmat päivät, ${hidden} lisää`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', tänään' : ''}: ${amount}${met ? ', tavoite saavutettu' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', tavoite saavutettu' : ''}`,
    weekCount: (met: number) => `Viimeisistä 7 päivästä ${met} tavoitteessa`,
    restKept: 'Yksi väliin jäänyt päivä viikossa ei katkaise putkeasi',
    section30: 'VIIMEISET 30 PÄIVÄÄ',
    restLegend: 'Rengastettu päivä = lepopäivä, putki jatkuu',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, lepopäivä, putki jatkuu`,
    openDayHint: 'Näyttää tämän päivän juomat',
  },

  onboarding: {
    title: 'Asetetaan päivätavoitteesi',
    subtitle: 'Muutama tieto, niin pääset alkuun.',
    suggestedGoal: 'Ehdotettu päivätavoite',
    changeBelow: 'Voit muuttaa sitä alla, jos haluat oman tavoitteen.',
    enterWeight: 'Syötä painosi, niin näet ehdotuksen.',
    goalLabel: (units: string) => `Päivätavoite (${units})`,
    goalA11y: (unitName: string) => `Päivätavoite ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Syötä tavoite väliltä ${min}–${max} ${units}`,
    unitsLabel: 'Yksiköt',
    start: 'Aloita',
    permissionNote:
      'Pyydämme lupaa ilmoituksiin, jotta muistutukset tavoittavat sinut.',
  },

  day: {
    empty: 'Tälle päivälle ei kirjauksia.',
    add: 'Lisää juoma',
    addA11y: (amount: string) => `Kirjaa ${amount} tälle päivälle`,
    deleteA11y: (amount: string, time: string) => `Poista ${amount} klo ${time}`,
    done: 'Valmis',
  },

  settings: {
    title: 'Asetukset',
    sectionGoal: 'PÄIVÄTAVOITE',
    sectionUnits: 'YKSIKÖT',
    sectionSchedule: 'AIKATAULU',
    sectionCups: 'LASIT',
    sectionReminders: 'MUISTUTUKSET',
    sectionAbout: 'TIETOJA',
    suggested: 'Ehdotus',
    useSuggested: 'Käytä ehdotusta',
    useSuggestedA11y: 'Käytä ehdotettua tavoitetta',
    goalLabel: 'Päivätavoite (ml / L)',
    goalA11y: 'Päivätavoite millilitroina',
    goalRange: (min: string, max: string) =>
      `Syötä tavoite väliltä ${min}–${max} ml`,
    unitsNote: 'Muuttaa vain määrien näyttötapaa. Kaikki tallennetaan millilitroina (ml).',
    presetSizes: 'Lasien koot (ml)',
    cupA11y: (index: number) => `Lasin ${index} koko millilitroina`,
    presetSizesOz: 'Lasien koot (oz)',
    cupA11yOz: (index: number) => `Lasin ${index} koko unsseina`,
    defaultCup: 'Oletuslasi',
    defaultCupA11y: (amount: string) => `Oletuslasi ${amount}`,
    cupNote: 'Kirjataan, kun napautat muistutuksen pikakirjauspainiketta.',
    bottleLabel: (units: string) => `Oma pullo (${units})`,
    bottleA11y: (unitName: string) => `Pullosi koko ${unitName}`,
    bottleNote: 'Kirjaa puolikas tai koko pullo Tänään-välilehdellä. Jätä tyhjäksi, niin käytössä ovat lasit.',
    reminders: 'Muistutukset',
    health: 'Apple Terveys',
    healthNote: 'Tallentaa kirjaamasi veden Terveys-appiin. Sip ei koskaan lue terveystietojasi.',
    healthDenied: 'Salli Sip Terveys-apissa: Jakaminen → Apit → Sip.',
    quietMode: 'Hiljainen tila',
    quietNote: (time: string) => `Yksi tarkistus klo ${time}, vain jos olet alle puolessa tavoitteesta.`,
    enableInIosSettings: 'Salli ilmoitukset iOS:n asetuksissa',
    version: (version: string) => `Versio ${version}`,
    privacyNote: 'Juomasi ja asetuksesi pysyvät tällä laitteella. Vain anonyymejä käyttötilastoja lähetetään.',
    rate: 'Arvioi Sip',
    rateA11y: 'Arvioi Sip App Storessa',
  },

  fields: {
    weightLabel: 'Painosi (kg)',
    weightA11y: 'Painosi kilogrammoina',
    weightLabelLb: 'Painosi (lb)',
    weightA11yLb: 'Painosi paunoina',
    activityLabel: 'Aktiivisuustaso',
    sedentary: 'Vähäinen',
    moderate: 'Kohtalainen',
    active: 'Korkea',
    wakeLabel: 'Herään noin klo',
    sleepLabel: 'Menen nukkumaan noin klo',
    wakeA11y: (time: string) => `Herätys klo ${time}`,
    sleepA11y: (time: string) => `Nukkumaanmeno klo ${time}`,
    showMl: 'Näytä määrät millilitroina',
    showOz: 'Näytä määrät unsseina',
    unitNameMl: 'millilitroina',
    unitNameOz: 'unsseina',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Jäljellä ${amount}`,
    done: 'Tavoite saavutettu',
  },

  notice: {
    paceTitle: 'Hiljennä vähän tahtia',
    paceBody: (limit: string) =>
      `Se on yli ${limit} viimeisen tunnin aikana. Munuaiset poistavat tunnissa vain suunnilleen sen verran, ja nopeampi juominen laimentaa veren natriumia. Tasainen siemailu on keholle lempeämpää kuin juoman kumoaminen kerralla.`,
    paceTail: 'Onko päänsärkyä, pahoinvointia tai sumuinen olo? Käänny lääkärin puoleen.',
    dailyTitle: 'Tänään on kertynyt paljon',
    dailyBody: (total: string, low: string, high: string) =>
      `Tänään kirjattu yli ${total}. Useimmat suositukset ovat ${low}–${high} päivässä ruoka mukaan lukien – enemmänkin sopii, jos olet hikoillut kovasti. Anna tästä eteenpäin janon ohjata.`,
    learnMore: 'Miksi tällä on väliä',
    learnMoreA11y: 'Miksi tällä on väliä – avaa verkkosivun',
  },

  notifications: {
    quickLog: (amount: string) => `Kirjaa ${amount}`,
    snooze: 'Ei nyt (1 t)',
    messages: [
      ['Vesihetki 💧', 'Lasi nyt, niin pysyt tahdissa.'],
      ['Nestetarkistus', 'Kehosi kiittää kulauksesta.'],
      ['Vesitauko', 'Pienet kulaukset, iso ero.'],
      ['Joko janottaa?', 'Lasillinen vettä maistuisi juuri nyt.'],
      ['Hyvin menee', 'Olet lähempänä päivän tavoitetta kuin luulet.'],
      ['Sip muistuttaa', 'Pidä pieni hetki – ja juo vähän vettä.'],
      ['Nyt vettä!', 'Lasi nyt on helpompi kuin kiriminen myöhemmin.'],
      ['Pysy virkeänä', 'Vähällä vedellä pääsee pitkälle.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Palataan myöhemmin', 'Kun ehdit, lasillinen vettä.'],
      ['Ei kiirettä', 'Juo kun sopii. Pidämme hiljaisempaa.'],
      ['Yhä täällä', 'Vähän vettä, kun olet valmis.'],
      ['Pieni tönäisy', 'Kiireinen päivä? Harvennetaan muistutuksia.'],
    ] as Array<[string, string]>,
  },
};
