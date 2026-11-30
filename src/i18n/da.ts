import type { Strings } from './en';

/** Danish, informal (du). iOS terms: hjemmeskærm, Rediger, Indstillinger, widget. */
export const da: Strings = {
  tabs: {
    today: 'I dag',
    history: 'Historik',
    settings: 'Indstillinger',
  },

  home: {
    remindersOff: 'Påmindelser er slået fra',
    doneForToday: 'Færdig for i dag – ingen flere påmindelser',
    nextReminder: (time: string) => `Næste påmindelse omkring ${time}`,
    noneTonight: 'Ikke flere påmindelser i aften – vi ses i morgen',
    widgetTipTitle: 'Registrer fra hjemmeskærmen',
    widgetTipBody: 'Hold fingeren på hjemmeskærmen, tryk på Rediger eller +, og tilføj Sip-widgetten.',
    widgetTipDismiss: 'Forstået',
    todayList: 'Dagens drikke',
    quietTitle: 'Vanen sidder fast',
    quietBody: (time: string) =>
      `Du når dit mål de fleste dage. Sip kan være stille: ét tjek kl. ${time}, kun hvis du er under halvdelen af dit mål.`,
    quietYes: 'Slå stille til',
    quietNo: 'Behold påmindelser',
    bottles: (done: string, total: string) => `${done} af ${total} flasker`,
  },

  bottle: {
    goalReached: 'Mål nået! 🎉',
    ofGoal: (goal: string) => `af ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} af ${goal}`,
    paceA11y: (percent: string) => `I et jævnt tempo ville du være nær ${percent} nu`,
  },

  log: {
    custom: 'Anden…',
    undoLast: 'Fortryd seneste',
    customTitle: 'Egen mængde',
    cancel: 'Annuller',
    submit: 'Registrer',
    amountInMl: 'Mængde i milliliter',
    amountInOz: 'Mængde i ounces',
    logAmountA11y: (amount: string) => `Registrer ${amount}`,
    customA11y: 'Registrer en egen mængde',
    undoA11y: 'Fortryd seneste registrering',
    closeCustomA11y: 'Luk egen mængde',
    submitA11y: 'Registrer egen mængde',
  },

  history: {
    title: 'Historik',
    streak: (days: number) =>
      days === 1 ? '🔥 1 dag i træk' : `🔥 ${days} dage i træk`,
    noStreak: 'Start din serie i dag',
    sectionWeek: 'SIDSTE 7 DAGE',
    sectionAll: 'AL HISTORIK',
    emptyWeek: 'Intet registreret i denne uge',
    emptyAll: 'Intet registreret endnu. Dine dage vises her.',
    legend: (goal: string) => `Grøn = dagligt mål på ${goal} nået`,
    showEarlier: (hidden: number) => `Vis tidligere dage (${hidden})`,
    showEarlierA11y: (hidden: number) => `Vis tidligere dage, ${hidden} mere`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', i dag' : ''}: ${amount}${met ? ', mål nået' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', mål nået' : ''}`,
    weekCount: (met: number) => `Mål nået ${met} af de sidste 7 dage`,
    restKept: 'Én misset dag om ugen bryder ikke din serie',
    section30: 'SIDSTE 30 DAGE',
    restLegend: 'Dag med ring = hviledag, serien holder',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, hviledag, serien holder`,
    openDayHint: 'Viser, hvad der er drukket denne dag',
  },

  onboarding: {
    title: 'Lad os sætte dit daglige mål',
    subtitle: 'Et par oplysninger, så er du klar.',
    suggestedGoal: 'Foreslået dagligt mål',
    changeBelow: 'Du kan ændre det nedenfor, hvis du hellere vil have dit eget mål.',
    enterWeight: 'Indtast din vægt for at se et forslag.',
    goalLabel: (units: string) => `Dagligt mål (${units})`,
    goalA11y: (unitName: string) => `Dagligt mål i ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Angiv et mål mellem ${min} og ${max} ${units}`,
    unitsLabel: 'Enheder',
    start: 'Kom i gang',
    permissionNote:
      'Vi beder om lov til at sende notifikationer, så påmindelserne kan nå frem til dig.',
  },

  day: {
    empty: 'Intet registreret denne dag.',
    add: 'Tilføj en drik',
    addA11y: (amount: string) => `Tilføj ${amount} til denne dag`,
    deleteA11y: (amount: string, time: string) => `Slet ${amount} kl. ${time}`,
    done: 'Færdig',
  },

  settings: {
    title: 'Indstillinger',
    sectionGoal: 'DAGLIGT MÅL',
    sectionUnits: 'ENHEDER',
    sectionSchedule: 'TIDSPLAN',
    sectionCups: 'GLAS',
    sectionReminders: 'PÅMINDELSER',
    sectionAbout: 'OM',
    suggested: 'Forslag',
    useSuggested: 'Brug forslag',
    useSuggestedA11y: 'Brug det foreslåede mål',
    goalLabel: 'Dagligt mål (ml / L)',
    goalA11y: 'Dagligt mål i milliliter',
    goalRange: (min: string, max: string) =>
      `Angiv et mål mellem ${min} og ${max} ml`,
    unitsNote: 'Ændrer, hvordan mængder vises. Alt gemmes i ml.',
    presetSizes: 'Glasstørrelser (ml)',
    cupA11y: (index: number) => `Størrelse på glas ${index} i milliliter`,
    presetSizesOz: 'Glasstørrelser (oz)',
    cupA11yOz: (index: number) => `Størrelse på glas ${index} i ounces`,
    defaultCup: 'Standardglas',
    defaultCupA11y: (amount: string) => `Standardglas ${amount}`,
    cupNote: 'Registreres, når du trykker på hurtigknappen i en påmindelse.',
    bottleLabel: (units: string) => `Min flaske (${units})`,
    bottleA11y: (unitName: string) => `Din flaskestørrelse i ${unitName}`,
    bottleNote: 'Registrer halve eller hele flasker under I dag. Lad feltet stå tomt for at bruge glas.',
    reminders: 'Påmindelser',
    health: 'Apple Sundhed',
    healthNote: 'Gemmer det vand, du registrerer, i Apple Sundhed. Sip læser aldrig dine sundhedsdata.',
    healthDenied: 'Giv Sip adgang i appen Sundhed: Deling → Apps → Sip.',
    quietMode: 'Stille tilstand',
    quietNote: (time: string) => `Ét tjek kl. ${time}, kun hvis du er under halvdelen af dit mål.`,
    enableInIosSettings: 'Slå notifikationer til i iOS-indstillinger',
    version: (version: string) => `Version ${version}`,
    privacyNote: 'Det, du drikker, og dine indstillinger bliver på denne enhed. Der sendes kun anonyme brugstal.',
    rate: 'Bedøm Sip',
    rateA11y: 'Bedøm Sip i App Store',
  },

  fields: {
    weightLabel: 'Din vægt (kg)',
    weightA11y: 'Din vægt i kilogram',
    weightLabelLb: 'Din vægt (lb)',
    weightA11yLb: 'Din vægt i pund',
    activityLabel: 'Aktivitetsniveau',
    sedentary: 'Lavt',
    moderate: 'Middel',
    active: 'Højt',
    wakeLabel: 'Jeg vågner omkring',
    sleepLabel: 'Jeg går i seng omkring',
    wakeA11y: (time: string) => `Vågner kl. ${time}`,
    sleepA11y: (time: string) => `Går i seng kl. ${time}`,
    showMl: 'Vis mængder i milliliter',
    showOz: 'Vis mængder i ounces',
    unitNameMl: 'milliliter',
    unitNameOz: 'ounces',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `${amount} tilbage`,
    done: 'Mål nået',
  },

  notice: {
    paceTitle: 'Tag den lidt med ro',
    paceBody: (limit: string) =>
      `Det er over ${limit} inden for den seneste time. Nyrerne kan kun udskille omtrent så meget i timen, og drikker du hurtigere, fortyndes natriummet i dit blod. Det er skånsommere at drikke jævnt end at skylle det ned.`,
    paceTail: 'Har du hovedpine, kvalme, eller føler du dig omtåget? Tal med en læge.',
    dailyTitle: 'Det er meget i dag',
    dailyBody: (total: string, low: string, high: string) =>
      `Over ${total} registreret i dag. De fleste anbefalinger ligger mellem ${low} og ${high} om dagen, mad medregnet – mere er fint, hvis du har svedt meget. Lad tørsten styre herfra.`,
    learnMore: 'Hvorfor det er vigtigt',
    learnMoreA11y: 'Hvorfor det er vigtigt – åbner en webside',
  },

  notifications: {
    quickLog: (amount: string) => `Registrer ${amount}`,
    snooze: 'Ikke nu (1 t)',
    messages: [
      ['Tid til vand 💧', 'Et glas nu, så holder du kursen.'],
      ['Væsketjek', 'Din krop siger tak for en tår.'],
      ['Vandpause', 'Små tår, stor forskel.'],
      ['Tørstig?', 'Et glas vand lyder vist godt lige nu.'],
      ['Bliv ved', 'Du er tættere på dagens mål, end du tror.'],
      ['Husk en tår', 'Tag dig et øjeblik – og lidt vand.'],
      ['Vandtid!', 'Ét glas nu er lettere end at indhente det senere.'],
      ['Hold dig frisk', 'Lidt vand rækker langt.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Vi kigger forbi senere', 'Når du har et øjeblik: et glas vand.'],
      ['Ingen hast', 'Drik, når det passer dig. Vi holder os i ro.'],
      ['Stadig her', 'Lidt vand, når du er klar.'],
      ['Et lille puf', 'Travl dag? Vi spreder påmindelserne lidt mere ud.'],
    ] as Array<[string, string]>,
  },
};
