import type { Strings } from './en';

export const ca: Strings = {
  tabs: {
    today: 'Avui',
    history: 'Historial',
    settings: 'Configuració',
  },

  home: {
    remindersOff: 'Recordatoris desactivats',
    doneForToday: 'Per avui ja està — no hi haurà més recordatoris',
    nextReminder: (time: string) => `Proper recordatori cap a les ${time}`,
    noneTonight: 'Aquesta nit ja no hi ha més recordatoris — fins demà',
    widgetTipTitle: 'Registra des de la pantalla d’inici',
    widgetTipBody: 'Mantén premuda la pantalla d’inici, toca Edita o + i afegeix el giny de Sip.',
    widgetTipDismiss: 'Entesos',
    todayList: 'Begudes d’avui',
    quietTitle: 'Ja tens l’hàbit',
    quietBody: (time: string) =>
      `Arribes al teu objectiu gairebé cada dia. Sip pot quedar-se en silenci: una sola comprovació a les ${time}, només si encara no has arribat a la meitat de l’objectiu.`,
    quietYes: 'Mode tranquil',
    quietNo: 'Mantén els recordatoris',
    bottles: (done: string, total: string) => `${done} de ${total} ampolles`,
  },

  bottle: {
    goalReached: 'Objectiu assolit! 🎉',
    ofGoal: (goal: string) => `de ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} de ${goal}`,
    paceA11y: (percent: string) => `A un ritme constant, ara series a prop del ${percent}`,
  },

  log: {
    custom: 'Una altra…',
    undoLast: 'Desfés',
    customTitle: 'Quantitat personalitzada',
    cancel: 'Cancel·la',
    submit: 'Afegeix',
    amountInMl: 'Quantitat en mil·lilitres',
    amountInOz: 'Quantitat en unces',
    logAmountA11y: (amount: string) => `Afegeix ${amount}`,
    customA11y: 'Afegeix una quantitat personalitzada',
    undoA11y: 'Desfés l’última beguda',
    closeCustomA11y: 'Tanca la quantitat personalitzada',
    submitA11y: 'Afegeix la quantitat personalitzada',
  },

  history: {
    title: 'Historial',
    streak: (days: number) =>
      days === 1 ? '🔥 1 dia seguit' : `🔥 ${days} dies seguits`,
    noStreak: 'Comença la teva ratxa avui',
    sectionWeek: 'ÚLTIMS 7 DIES',
    sectionAll: 'TOT L’HISTORIAL',
    emptyWeek: 'Aquesta setmana no hi ha cap beguda registrada',
    emptyAll: 'Encara no hi ha res. Els teus dies apareixeran aquí.',
    legend: (goal: string) => `Verd = objectiu diari assolit (${goal})`,
    showEarlier: (hidden: number) => `Mostra dies anteriors (${hidden})`,
    showEarlierA11y: (hidden: number) => `Mostra dies anteriors, ${hidden} més`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', avui' : ''}: ${amount}${met ? ', objectiu assolit' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', objectiu assolit' : ''}`,
    weekCount: (met: number) => `${met} dels últims 7 dies amb l’objectiu assolit`,
    restKept: 'Un dia fallat a la setmana no trenca la teva ratxa',
    section30: 'ÚLTIMS 30 DIES',
    restLegend: 'Dia encerclat = dia de descans, ratxa mantinguda',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, dia de descans, ratxa mantinguda`,
    openDayHint: 'Mostra les begudes d’aquest dia',
  },

  onboarding: {
    title: 'Fixem el teu objectiu diari',
    subtitle: 'Unes quantes dades i ja pots començar a beure.',
    suggestedGoal: 'Objectiu diari suggerit',
    changeBelow: 'Canvia’l a sota si prefereixes el teu propi objectiu.',
    enterWeight: 'Introdueix el teu pes per veure un suggeriment.',
    goalLabel: (units: string) => `Objectiu diari (${units})`,
    goalA11y: (unitName: string) => `Objectiu diari en ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Introdueix un objectiu entre ${min} i ${max} ${units}`,
    unitsLabel: 'Unitats',
    start: 'Comença',
    permissionNote:
      'Et demanarem permís per enviar-te notificacions, perquè els recordatoris et puguin arribar.',
  },

  day: {
    empty: 'No hi ha res registrat aquest dia.',
    add: 'Afegeix una beguda',
    addA11y: (amount: string) => `Afegeix ${amount} a aquest dia`,
    deleteA11y: (amount: string, time: string) => `Elimina ${amount}, ${time}`,
    done: 'Fet',
  },

  settings: {
    title: 'Configuració',
    sectionGoal: 'OBJECTIU DIARI',
    sectionUnits: 'UNITATS',
    sectionSchedule: 'HORARI',
    sectionCups: 'GOTS',
    sectionReminders: 'RECORDATORIS',
    sectionAbout: 'INFORMACIÓ',
    suggested: 'Suggerit',
    useSuggested: 'Usa el suggerit',
    useSuggestedA11y: 'Usa l’objectiu suggerit',
    goalLabel: 'Objectiu diari (ml / L)',
    goalA11y: 'Objectiu diari en mil·lilitres',
    goalRange: (min: string, max: string) =>
      `Introdueix un objectiu entre ${min} i ${max} ml`,
    unitsNote: 'Només canvia com es mostren les quantitats. Tot es desa en ml.',
    presetSizes: 'Mides predefinides (ml)',
    cupA11y: (index: number) => `Mida del got ${index} en mil·lilitres`,
    presetSizesOz: 'Mides predefinides (oz)',
    cupA11yOz: (index: number) => `Mida del got ${index} en unces`,
    defaultCup: 'Got per defecte',
    defaultCupA11y: (amount: string) => `Got per defecte: ${amount}`,
    cupNote: 'Es registra quan toques el botó d’afegir ràpid d’un recordatori.',
    bottleLabel: (units: string) => `La meva ampolla (${units})`,
    bottleA11y: (unitName: string) => `Mida de la teva ampolla en ${unitName}`,
    bottleNote: 'Registra mitja ampolla o una de sencera a Avui. Deixa-ho buit per fer servir gots.',
    reminders: 'Recordatoris',
    health: 'Salut',
    healthNote: 'Desa a Salut l’aigua que registres. Sip mai no llegeix les teves dades de salut.',
    healthDenied: 'Permet Sip a l’app Salut: Compartir → Apps → Sip.',
    quietMode: 'Mode tranquil',
    quietNote: (time: string) => `Una sola comprovació a les ${time}, només si encara no has arribat a la meitat de l’objectiu.`,
    enableInIosSettings: 'Activa les notificacions a la Configuració d’iOS',
    version: (version: string) => `Versió ${version}`,
    privacyNote: 'Les teves begudes i la configuració es queden en aquest dispositiu. Només s’envien recomptes d’ús anònims.',
    rate: 'Valora Sip',
    rateA11y: 'Valora Sip a l’App Store',
  },

  fields: {
    weightLabel: 'El teu pes (kg)',
    weightA11y: 'El teu pes en quilograms',
    weightLabelLb: 'El teu pes (lb)',
    weightA11yLb: 'El teu pes en lliures',
    activityLabel: 'Nivell d’activitat',
    sedentary: 'Sedentari',
    moderate: 'Moderat',
    active: 'Actiu',
    wakeLabel: 'Em llevo cap a les',
    sleepLabel: 'Me’n vaig a dormir cap a les',
    wakeA11y: (time: string) => `Llevar-se a les ${time}`,
    sleepA11y: (time: string) => `Anar a dormir a les ${time}`,
    showMl: 'Mostra en mil·lilitres',
    showOz: 'Mostra en unces',
    unitNameMl: 'mil·lilitres',
    unitNameOz: 'unces',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Falten ${amount}`,
    done: 'Objectiu assolit',
  },

  notice: {
    paceTitle: 'Afluixa una mica',
    paceBody: (limit: string) =>
      `Això és més de ${limit} en l’última hora. Els ronyons només n’eliminen aproximadament aquesta quantitat per hora, i beure més de pressa dilueix el sodi de la sang. Val més beure a glops, amb calma, que d’una tirada.`,
    paceTail: 'Tens mal de cap, nàusees o la ment ennuvolada? Parla amb un metge.',
    dailyTitle: 'Avui has begut molt',
    dailyBody: (total: string, low: string, high: string) =>
      `Més de ${total} registrats avui. La majoria de recomanacions se situen entre ${low} i ${high} al dia, comptant-hi el menjar — més ja està bé si has suat molt. A partir d’ara, deixa’t guiar per la set.`,
    learnMore: 'Per què és important',
    learnMoreA11y: 'Per què és important — obre una pàgina web',
  },

  notifications: {
    quickLog: (amount: string) => `Afegeix ${amount}`,
    snooze: 'Ara no (1 h)',
    messages: [
      ['Hora de beure aigua 💧', 'Un got ara i continues pel bon camí.'],
      ['Com vas d’aigua?', 'El teu cos t’agrairà un glop.'],
      ['Pausa per a l’aigua', 'Glops petits, gran diferència.'],
      ['Tens set?', 'Ara mateix, un got d’aigua entraria molt bé.'],
      ['Endavant!', 'Ets més a prop de l’objectiu d’avui del que et penses.'],
      ['Un glopet', 'Para un moment i beu una mica d’aigua.'],
      ['Toca aigua!', 'Millor un got ara que haver de recuperar després.'],
      ['Fresc i hidratat', 'Una mica d’aigua fa molt de bé.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Ja tornarem més tard', 'Quan tinguis un moment, un got d’aigua.'],
      ['Sense pressa', 'Beu quan et vagi bé. No farem soroll.'],
      ['Encara som aquí', 'Una mica d’aigua, quan vulguis.'],
      ['Un toc suau', 'Dia atrafegat? Espaiarem els avisos.'],
    ] as Array<[string, string]>,
  },
};
