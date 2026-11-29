import type { Strings } from './en';

/** Norwegian Bokmål, informal (du). iOS terms: Hjem-skjermen, Rediger, Innstillinger, widget, varslinger. */
export const nb: Strings = {
  tabs: {
    today: 'I dag',
    history: 'Historikk',
    settings: 'Innstillinger',
  },

  home: {
    remindersOff: 'Påminnelser er slått av',
    doneForToday: 'Ferdig for i dag – ingen flere påminnelser',
    nextReminder: (time: string) => `Neste påminnelse rundt ${time}`,
    noneTonight: 'Ingen flere påminnelser i kveld – vi ses i morgen',
    widgetTipTitle: 'Registrer fra Hjem-skjermen',
    widgetTipBody: 'Hold inne på Hjem-skjermen, trykk på Rediger eller +, og legg til Sip-widgeten.',
    widgetTipDismiss: 'Skjønner',
    todayList: 'Dagens drikke',
    quietTitle: 'Vanen sitter',
    quietBody: (time: string) =>
      `Du når målet ditt de fleste dager. Sip kan være stille: én sjekk kl. ${time}, bare hvis du er under halvveis til målet.`,
    quietYes: 'Slå på stille',
    quietNo: 'Behold påminnelser',
    bottles: (done: string, total: string) => `${done} av ${total} flasker`,
  },

  bottle: {
    goalReached: 'Mål nådd! 🎉',
    ofGoal: (goal: string) => `av ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} av ${goal}`,
    paceA11y: (percent: string) => `I jevnt tempo ville du vært nær ${percent} nå`,
  },

  log: {
    custom: 'Annen…',
    undoLast: 'Angre siste',
    customTitle: 'Egen mengde',
    cancel: 'Avbryt',
    submit: 'Registrer',
    amountInMl: 'Mengde i milliliter',
    amountInOz: 'Mengde i unser',
    logAmountA11y: (amount: string) => `Registrer ${amount}`,
    customA11y: 'Registrer en egen mengde',
    undoA11y: 'Angre siste registrering',
    closeCustomA11y: 'Lukk egen mengde',
    submitA11y: 'Registrer egen mengde',
  },

  history: {
    title: 'Historikk',
    streak: (days: number) =>
      days === 1 ? '🔥 1 dag på rad' : `🔥 ${days} dager på rad`,
    noStreak: 'Start rekka di i dag',
    sectionWeek: 'SISTE 7 DAGER',
    sectionAll: 'ALL HISTORIKK',
    emptyWeek: 'Ingenting registrert denne uka',
    emptyAll: 'Ingenting registrert ennå. Dagene dine dukker opp her.',
    legend: (goal: string) => `Grønn = dagsmålet på ${goal} nådd`,
    showEarlier: (hidden: number) => `Vis tidligere dager (${hidden})`,
    showEarlierA11y: (hidden: number) => `Vis tidligere dager, ${hidden} til`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', i dag' : ''}: ${amount}${met ? ', mål nådd' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', mål nådd' : ''}`,
    weekCount: (met: number) => `Mål nådd ${met} av de siste 7 dagene`,
    restKept: 'Du kan hoppe over én dag i uka uten å bryte rekka',
    section30: 'SISTE 30 DAGER',
    restLegend: 'Dag med ring = hviledag, rekka holder',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, hviledag, rekka holder`,
    openDayHint: 'Viser hva du drakk denne dagen',
  },

  onboarding: {
    title: 'La oss sette dagsmålet ditt',
    subtitle: 'Noen få opplysninger, så er du klar.',
    suggestedGoal: 'Foreslått dagsmål',
    changeBelow: 'Endre det nedenfor hvis du heller vil ha ditt eget mål.',
    enterWeight: 'Skriv inn vekten din for å se et forslag.',
    goalLabel: (units: string) => `Dagsmål (${units})`,
    goalA11y: (unitName: string) => `Dagsmål i ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Skriv inn et mål mellom ${min} og ${max} ${units}`,
    unitsLabel: 'Enheter',
    start: 'Kom i gang',
    permissionNote:
      'Vi ber om tillatelse til å sende varslinger, så påminnelsene når frem til deg.',
  },

  day: {
    empty: 'Ingenting registrert denne dagen.',
    add: 'Legg til en drikk',
    addA11y: (amount: string) => `Legg til ${amount} denne dagen`,
    deleteA11y: (amount: string, time: string) => `Slett ${amount} kl. ${time}`,
    done: 'Ferdig',
  },

  settings: {
    title: 'Innstillinger',
    sectionGoal: 'DAGSMÅL',
    sectionUnits: 'ENHETER',
    sectionSchedule: 'TIDSPLAN',
    sectionCups: 'GLASS',
    sectionReminders: 'PÅMINNELSER',
    sectionAbout: 'OM',
    suggested: 'Forslag',
    useSuggested: 'Bruk forslaget',
    useSuggestedA11y: 'Bruk foreslått mål',
    goalLabel: 'Dagsmål (ml / L)',
    goalA11y: 'Dagsmål i milliliter',
    goalRange: (min: string, max: string) =>
      `Skriv inn et mål mellom ${min} og ${max} ml`,
    unitsNote: 'Endrer hvordan mengder vises. Alt lagres i ml.',
    presetSizes: 'Glasstørrelser (ml)',
    cupA11y: (index: number) => `Størrelse på glass ${index} i milliliter`,
    presetSizesOz: 'Glasstørrelser (oz)',
    cupA11yOz: (index: number) => `Størrelse på glass ${index} i unser`,
    defaultCup: 'Standardglass',
    defaultCupA11y: (amount: string) => `Standardglass ${amount}`,
    cupNote: 'Registreres når du trykker på hurtigknappen i en påminnelse.',
    bottleLabel: (units: string) => `Min flaske (${units})`,
    bottleA11y: (unitName: string) => `Flaskestørrelsen din i ${unitName}`,
    bottleNote: 'Registrer halve eller hele flasker under I dag. La feltet stå tomt for å bruke glass.',
    reminders: 'Påminnelser',
    health: 'Apple Helse',
    healthNote: 'Lagrer vannet du registrerer, i Apple Helse. Sip leser aldri helsedataene dine.',
    healthDenied: 'Gi Sip tilgang i Helse-appen: Deling → Apper → Sip.',
    quietMode: 'Stille modus',
    quietNote: (time: string) => `Én sjekk kl. ${time}, bare hvis du er under halvveis til målet.`,
    enableInIosSettings: 'Slå på varslinger i iOS-innstillinger',
    version: (version: string) => `Versjon ${version}`,
    privacyNote: 'Det du drikker og innstillingene dine blir på denne enheten. Bare anonym bruksstatistikk sendes.',
    rate: 'Vurder Sip',
    rateA11y: 'Vurder Sip i App Store',
  },

  fields: {
    weightLabel: 'Vekten din (kg)',
    weightA11y: 'Vekten din i kilogram',
    weightLabelLb: 'Vekten din (lb)',
    weightA11yLb: 'Vekten din i pund',
    activityLabel: 'Aktivitetsnivå',
    sedentary: 'Lavt',
    moderate: 'Moderat',
    active: 'Høyt',
    wakeLabel: 'Jeg våkner rundt',
    sleepLabel: 'Jeg legger meg rundt',
    wakeA11y: (time: string) => `Våkner kl. ${time}`,
    sleepA11y: (time: string) => `Legger meg kl. ${time}`,
    showMl: 'Vis mengder i milliliter',
    showOz: 'Vis mengder i unser',
    unitNameMl: 'milliliter',
    unitNameOz: 'unser',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `${amount} igjen`,
    done: 'Mål nådd',
  },

  notice: {
    paceTitle: 'Ta det litt roligere',
    paceBody: (limit: string) =>
      `Det er over ${limit} den siste timen. Nyrene skiller bare ut omtrent så mye i timen, og drikker du raskere, tynnes natriumet i blodet ut. Det er skånsommere å drikke jevnt enn å helle i seg.`,
    paceTail: 'Får du hodepine, kvalme eller føler deg ør? Snakk med en lege.',
    dailyTitle: 'Det har blitt mye i dag',
    dailyBody: (total: string, low: string, high: string) =>
      `Over ${total} registrert i dag. De fleste anbefalinger ligger mellom ${low} og ${high} om dagen, mat inkludert – mer er greit hvis du har svettet mye. La tørsten styre herfra.`,
    learnMore: 'Derfor er dette viktig',
    learnMoreA11y: 'Derfor er dette viktig – åpner en nettside',
  },

  notifications: {
    quickLog: (amount: string) => `Registrer ${amount}`,
    snooze: 'Ikke nå (1 t)',
    messages: [
      ['Tid for vann 💧', 'Et glass nå, så holder du kursen.'],
      ['Væskesjekk', 'Kroppen takker for en slurk.'],
      ['Vannpause', 'Små slurker, stor forskjell.'],
      ['Tørst?', 'Et glass vann høres vel godt ut akkurat nå?'],
      ['Bare fortsett', 'Du er nærmere dagens mål enn du tror.'],
      ['Sip minner deg på', 'Ta deg et øyeblikk – og litt vann.'],
      ['Vanntid!', 'Ett glass nå er lettere enn å ta igjen senere.'],
      ['Hold deg pigg', 'Litt vann gjør mye.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Vi høres senere', 'Når du har et øyeblikk: et glass vann.'],
      ['Ingen hast', 'Drikk når det passer deg. Vi holder oss i bakgrunnen.'],
      ['Fortsatt her', 'Litt vann, når du er klar.'],
      ['Et lite dytt', 'Travel dag? Vi sprer påminnelsene litt mer.'],
    ] as Array<[string, string]>,
  },
};
