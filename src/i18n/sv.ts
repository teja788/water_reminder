import type { Strings } from './en';

/** Swedish, informal (du). iOS terms: hemskärmen, Redigera, Inställningar, widget, notiser. */
export const sv: Strings = {
  tabs: {
    today: 'Idag',
    history: 'Historik',
    settings: 'Inställningar',
  },

  home: {
    remindersOff: 'Påminnelser är avstängda',
    doneForToday: 'Klart för idag – inga fler påminnelser',
    nextReminder: (time: string) => `Nästa påminnelse runt ${time}`,
    noneTonight: 'Inga fler påminnelser ikväll – vi hörs imorgon',
    widgetTipTitle: 'Logga från hemskärmen',
    widgetTipBody: 'Håll ned fingret på hemskärmen, tryck på Redigera eller + och lägg till Sip-widgeten.',
    widgetTipDismiss: 'Uppfattat',
    todayList: 'Dagens drycker',
    quietTitle: 'Vanan sitter',
    quietBody: (time: string) =>
      `Du når ditt mål de flesta dagar. Sip kan vara tyst: en koll kl. ${time}, bara om du har druckit mindre än halva målet.`,
    quietYes: 'Slå på tyst',
    quietNo: 'Behåll påminnelser',
    bottles: (done: string, total: string) => `${done} av ${total} flaskor`,
  },

  bottle: {
    goalReached: 'Målet nått! 🎉',
    ofGoal: (goal: string) => `av ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} av ${goal}`,
    paceA11y: (percent: string) => `I jämn takt skulle du vara nära ${percent} nu`,
  },

  log: {
    custom: 'Annan…',
    undoLast: 'Ångra senaste',
    customTitle: 'Egen mängd',
    cancel: 'Avbryt',
    submit: 'Logga',
    amountInMl: 'Mängd i milliliter',
    amountInOz: 'Mängd i ounce',
    logAmountA11y: (amount: string) => `Logga ${amount}`,
    customA11y: 'Logga en egen mängd',
    undoA11y: 'Ångra senaste loggningen',
    closeCustomA11y: 'Stäng egen mängd',
    submitA11y: 'Logga egen mängd',
  },

  history: {
    title: 'Historik',
    streak: (days: number) =>
      days === 1 ? '🔥 1 dag i rad' : `🔥 ${days} dagar i rad`,
    noStreak: 'Börja din svit idag',
    sectionWeek: 'SENASTE 7 DAGARNA',
    sectionAll: 'ALL HISTORIK',
    emptyWeek: 'Inget loggat den här veckan',
    emptyAll: 'Inget loggat än. Dina dagar visas här.',
    legend: (goal: string) => `Grönt = dagsmålet ${goal} nått`,
    showEarlier: (hidden: number) => `Visa tidigare dagar (${hidden})`,
    showEarlierA11y: (hidden: number) => `Visa tidigare dagar, ${hidden} till`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', idag' : ''}: ${amount}${met ? ', målet nått' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', målet nått' : ''}`,
    weekCount: (met: number) => `Målet nått ${met} av de senaste 7 dagarna`,
    restKept: 'En missad dag i veckan bryter inte din svit',
    section30: 'SENASTE 30 DAGARNA',
    restLegend: 'Ringad dag = vilodag, sviten håller',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, vilodag, sviten håller`,
    openDayHint: 'Visar dryckerna för den här dagen',
  },

  onboarding: {
    title: 'Nu sätter vi ditt dagsmål',
    subtitle: 'Några uppgifter, sedan är du redo.',
    suggestedGoal: 'Föreslaget dagsmål',
    changeBelow: 'Ändra det nedan om du hellre vill ha ett eget mål.',
    enterWeight: 'Ange din vikt för att se ett förslag.',
    goalLabel: (units: string) => `Dagsmål (${units})`,
    goalA11y: (unitName: string) => `Dagsmål i ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Ange ett mål mellan ${min} och ${max} ${units}`,
    unitsLabel: 'Enheter',
    start: 'Kom igång',
    permissionNote:
      'Vi ber om lov att skicka notiser så att påminnelserna når fram till dig.',
  },

  day: {
    empty: 'Inget loggat den här dagen.',
    add: 'Lägg till en dryck',
    addA11y: (amount: string) => `Lägg till ${amount} den här dagen`,
    deleteA11y: (amount: string, time: string) => `Radera ${amount} kl. ${time}`,
    done: 'Klar',
  },

  settings: {
    title: 'Inställningar',
    sectionGoal: 'DAGSMÅL',
    sectionUnits: 'ENHETER',
    sectionSchedule: 'SCHEMA',
    sectionCups: 'GLAS',
    sectionReminders: 'PÅMINNELSER',
    sectionAbout: 'OM',
    suggested: 'Förslag',
    useSuggested: 'Använd förslaget',
    useSuggestedA11y: 'Använd föreslaget mål',
    goalLabel: 'Dagsmål (ml / L)',
    goalA11y: 'Dagsmål i milliliter',
    goalRange: (min: string, max: string) =>
      `Ange ett mål mellan ${min} och ${max} ml`,
    unitsNote: 'Ändrar hur mängder visas. Allt sparas i ml.',
    presetSizes: 'Glasstorlekar (ml)',
    cupA11y: (index: number) => `Storlek på glas ${index} i milliliter`,
    presetSizesOz: 'Glasstorlekar (oz)',
    cupA11yOz: (index: number) => `Storlek på glas ${index} i ounce`,
    defaultCup: 'Standardglas',
    defaultCupA11y: (amount: string) => `Standardglas ${amount}`,
    cupNote: 'Loggas när du trycker på snabbknappen i en påminnelse.',
    bottleLabel: (units: string) => `Min flaska (${units})`,
    bottleA11y: (unitName: string) => `Din flaskstorlek i ${unitName}`,
    bottleNote: 'Logga halva eller hela flaskor under Idag. Lämna tomt för att använda glas.',
    reminders: 'Påminnelser',
    health: 'Apple Hälsa',
    healthNote: 'Sparar vattnet du loggar i Apple Hälsa. Sip läser aldrig dina hälsodata.',
    healthDenied: 'Tillåt Sip i appen Hälsa: Delning → Appar → Sip.',
    quietMode: 'Tyst läge',
    quietNote: (time: string) => `En koll kl. ${time}, bara om du har druckit mindre än halva målet.`,
    enableInIosSettings: 'Slå på notiser i iOS-inställningar',
    version: (version: string) => `Version ${version}`,
    privacyNote: 'Det du dricker och dina inställningar stannar på den här enheten. Bara anonym användningsstatistik skickas.',
    rate: 'Betygsätt Sip',
    rateA11y: 'Betygsätt Sip i App Store',
  },

  fields: {
    weightLabel: 'Din vikt (kg)',
    weightA11y: 'Din vikt i kilogram',
    weightLabelLb: 'Din vikt (lb)',
    weightA11yLb: 'Din vikt i pund',
    activityLabel: 'Aktivitetsnivå',
    sedentary: 'Låg',
    moderate: 'Måttlig',
    active: 'Hög',
    wakeLabel: 'Jag vaknar runt',
    sleepLabel: 'Jag lägger mig runt',
    wakeA11y: (time: string) => `Vaknar kl. ${time}`,
    sleepA11y: (time: string) => `Lägger mig kl. ${time}`,
    showMl: 'Visa mängder i milliliter',
    showOz: 'Visa mängder i ounce',
    unitNameMl: 'milliliter',
    unitNameOz: 'ounce',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `${amount} kvar`,
    done: 'Målet nått',
  },

  notice: {
    paceTitle: 'Ta det lite lugnare',
    paceBody: (limit: string) =>
      `Det är över ${limit} den senaste timmen. Njurarna gör sig bara av med ungefär så mycket i timmen, och dricker du snabbare späds natriumet i blodet ut. Att dricka jämnt och lugnt är skonsammare än att svepa.`,
    paceTail: 'Har du huvudvärk, mår illa eller känner dig omtöcknad? Prata med en läkare.',
    dailyTitle: 'Det har blivit mycket idag',
    dailyBody: (total: string, low: string, high: string) =>
      `Över ${total} loggat idag. De flesta rekommendationer landar mellan ${low} och ${high} per dag, mat inräknad – mer går bra om du har svettats mycket. Låt törsten styra härifrån.`,
    learnMore: 'Därför spelar det roll',
    learnMoreA11y: 'Därför spelar det roll – öppnar en webbsida',
  },

  notifications: {
    quickLog: (amount: string) => `Logga ${amount}`,
    snooze: 'Inte nu (1 tim)',
    messages: [
      ['Dags för vatten 💧', 'Ett glas nu så håller du takten.'],
      ['Vätskekoll', 'Kroppen tackar för en klunk.'],
      ['Vattenpaus', 'Små klunkar, stor skillnad.'],
      ['Törstig än?', 'Ett glas vatten låter väl gott just nu?'],
      ['Fortsätt så', 'Du är närmare dagens mål än du tror.'],
      ['Sip påminner', 'Ta en liten paus – och lite vatten.'],
      ['Vattendags!', 'Ett glas nu slår att ta igen det senare.'],
      ['Håll dig pigg', 'Lite vatten gör mycket.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Vi hörs senare', 'När du har en stund över: ett glas vatten.'],
      ['Ingen brådska', 'Drick när det passar dig. Vi håller låg profil.'],
      ['Fortfarande här', 'Lite vatten, när du är redo.'],
      ['En liten knuff', 'Mycket idag? Vi glesar ut påminnelserna.'],
    ] as Array<[string, string]>,
  },
};
