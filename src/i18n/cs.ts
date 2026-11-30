import type { Strings } from './en';

/** Czech, informal (ty). Past-tense verbs about the user are avoided (they
 *  carry gender). Days: 1 den, 2–4 dny, 0 and 5+ dní. iOS terms as on iPhone:
 *  plocha, Upravit, Nastavení, oznámení. */
export const cs: Strings = {
  tabs: {
    today: 'Dnes',
    history: 'Historie',
    settings: 'Nastavení',
  },

  home: {
    remindersOff: 'Připomínky jsou vypnuté',
    doneForToday: 'Pro dnešek hotovo — žádné další připomínky',
    nextReminder: (time: string) => `Další připomínka zhruba v ${time}`,
    noneTonight: 'Dnes večer už žádné připomínky — zítra zase',
    widgetTipTitle: 'Zapisuj přímo z plochy',
    widgetTipBody: 'Podrž prst na ploše, klepni na Upravit nebo + a přidej widget Sip.',
    widgetTipDismiss: 'Rozumím',
    todayList: 'Dnešní nápoje',
    quietTitle: 'Návyk máš vybudovaný',
    quietBody: (time: string) =>
      `Svůj cíl plníš většinu dní. Sip se může ztišit: jen jedna kontrola v ${time}, a to jen když nemáš ani polovinu cíle.`,
    quietYes: 'Ztišit',
    quietNo: 'Nechat připomínky',
    bottles: (done: string, total: string) => `Láhve: ${done} z ${total}`,
  },

  bottle: {
    goalReached: 'Cíl splněn! 🎉',
    ofGoal: (goal: string) => `z ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} z ${goal}`,
    paceA11y: (percent: string) => `Při stálém tempu by teď bylo kolem ${percent}`,
  },

  log: {
    custom: 'Jiné…',
    undoLast: 'Vrátit zpět',
    customTitle: 'Vlastní množství',
    cancel: 'Zrušit',
    submit: 'Zapsat',
    amountInMl: 'Množství v mililitrech',
    amountInOz: 'Množství v uncích',
    logAmountA11y: (amount: string) => `Zapsat ${amount}`,
    customA11y: 'Zapsat vlastní množství',
    undoA11y: 'Vrátit zpět poslední nápoj',
    closeCustomA11y: 'Zavřít vlastní množství',
    submitA11y: 'Zapsat vlastní množství',
  },

  history: {
    title: 'Historie',
    streak: (days: number) =>
      `🔥 ${days} ${days === 1 ? 'den' : days >= 2 && days <= 4 ? 'dny' : 'dní'} v řadě`,
    noStreak: 'Začni svou sérii ještě dnes',
    sectionWeek: 'POSLEDNÍCH 7 DNÍ',
    sectionAll: 'CELÁ HISTORIE',
    emptyWeek: 'Tento týden zatím nic nezapsáno',
    emptyAll: 'Zatím nic nezapsáno. Tvoje dny se objeví tady.',
    legend: (goal: string) => `Zelená = denní cíl ${goal} splněn`,
    showEarlier: (hidden: number) => `Zobrazit starší dny (${hidden})`,
    showEarlierA11y: (hidden: number) => `Zobrazit starší dny, ještě ${hidden}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', dnes' : ''}: ${amount}${met ? ', cíl splněn' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', cíl splněn' : ''}`,
    weekCount: (met: number) => `Cíl splněn v ${met} z posledních 7 dní`,
    restKept: 'Jeden vynechaný den v týdnu tvou sérii nepřeruší',
    section30: 'POSLEDNÍCH 30 DNÍ',
    restLegend: 'Den v kroužku = den volna, série pokračuje',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, den volna, série pokračuje`,
    openDayHint: 'Zobrazí nápoje z tohoto dne',
  },

  onboarding: {
    title: 'Nastavme si denní cíl',
    subtitle: 'Pár údajů a můžeš začít pít.',
    suggestedGoal: 'Doporučený denní cíl',
    changeBelow: 'Pokud chceš vlastní cíl, změň ho níže.',
    enterWeight: 'Zadej svou váhu a uvidíš návrh.',
    goalLabel: (units: string) => `Denní cíl (${units})`,
    goalA11y: (unitName: string) => `Denní cíl v ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Zadej cíl od ${min} do ${max} ${units}`,
    unitsLabel: 'Jednotky',
    start: 'Začít',
    permissionNote:
      'Požádáme o povolení oznámení, aby k tobě připomínky mohly dorazit.',
  },

  day: {
    empty: 'V tento den nic nezapsáno.',
    add: 'Přidat nápoj',
    addA11y: (amount: string) => `Přidat ${amount} k tomuto dni`,
    deleteA11y: (amount: string, time: string) => `Smazat ${amount} z ${time}`,
    done: 'Hotovo',
  },

  settings: {
    title: 'Nastavení',
    sectionGoal: 'DENNÍ CÍL',
    sectionUnits: 'JEDNOTKY',
    sectionSchedule: 'ROZVRH DNE',
    sectionCups: 'SKLENICE',
    sectionReminders: 'PŘIPOMÍNKY',
    sectionAbout: 'O APLIKACI',
    suggested: 'Doporučený',
    useSuggested: 'Použít doporučený',
    useSuggestedA11y: 'Použít doporučený cíl',
    goalLabel: 'Denní cíl (ml / L)',
    goalA11y: 'Denní cíl v mililitrech',
    goalRange: (min: string, max: string) =>
      `Zadej cíl od ${min} do ${max} ml`,
    unitsNote: 'Mění, jak se množství zobrazuje. Vše se ukládá v ml.',
    presetSizes: 'Přednastavené velikosti (ml)',
    cupA11y: (index: number) => `Velikost sklenice ${index} v mililitrech`,
    presetSizesOz: 'Přednastavené velikosti (oz)',
    cupA11yOz: (index: number) => `Velikost sklenice ${index} v uncích`,
    defaultCup: 'Výchozí sklenice',
    defaultCupA11y: (amount: string) => `Výchozí sklenice ${amount}`,
    cupNote: 'Zapíše se, když v připomínce klepneš na tlačítko rychlého zápisu.',
    bottleLabel: (units: string) => `Moje láhev (${units})`,
    bottleA11y: (unitName: string) => `Velikost tvé láhve v ${unitName}`,
    bottleNote: 'Půl nebo celou láhev zapíšeš na kartě Dnes. Když necháš prázdné, použijí se sklenice.',
    reminders: 'Připomínky',
    health: 'Zdraví',
    healthNote: 'Ukládá zapsanou vodu do Zdraví. Sip nikdy nečte tvoje zdravotní data.',
    healthDenied: 'Povol Sip v aplikaci Zdraví: Sdílení → Aplikace → Sip.',
    quietMode: 'Tichý režim',
    quietNote: (time: string) => `Jen jedna kontrola v ${time}, a to jen když nemáš ani polovinu cíle.`,
    enableInIosSettings: 'Zapni oznámení v Nastavení iOS',
    version: (version: string) => `Verze ${version}`,
    privacyNote: 'Tvoje záznamy o pití a nastavení zůstávají v tomto zařízení. Odesílají se jen anonymní počty použití.',
    rate: 'Ohodnotit Sip',
    rateA11y: 'Ohodnotit Sip v App Storu',
  },

  fields: {
    weightLabel: 'Tvoje váha (kg)',
    weightA11y: 'Tvoje váha v kilogramech',
    weightLabelLb: 'Tvoje váha (lb)',
    weightA11yLb: 'Tvoje váha v librách',
    activityLabel: 'Úroveň aktivity',
    sedentary: 'Nízká',
    moderate: 'Střední',
    active: 'Vysoká',
    wakeLabel: 'Vstávám kolem',
    sleepLabel: 'Chodím spát kolem',
    wakeA11y: (time: string) => `Vstávání v ${time}`,
    sleepA11y: (time: string) => `Spánek v ${time}`,
    showMl: 'Zobrazovat množství v mililitrech',
    showOz: 'Zobrazovat množství v uncích',
    unitNameMl: 'mililitrech',
    unitNameOz: 'uncích',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Zbývá ${amount}`,
    done: 'Cíl splněn',
  },

  notice: {
    paceTitle: 'Trochu zpomal',
    paceBody: (limit: string) =>
      `To je za poslední hodinu přes ${limit}. Ledviny dokážou za hodinu vyloučit zhruba jen tolik a rychlejší pití ředí sodík v krvi. Pít průběžně po doušcích je šetrnější než hltat.`,
    paceTail: 'Bolí tě hlava, je ti nevolno nebo máš v hlavě mlhu? Obrať se na lékaře.',
    dailyTitle: 'Dnes toho bylo hodně',
    dailyBody: (total: string, low: string, high: string) =>
      `Dnes zapsáno přes ${total}. Většina doporučení se pohybuje mezi ${low} a ${high} denně, včetně vody z jídla — po silném pocení je v pořádku i víc. Odteď se řiď žízní.`,
    learnMore: 'Proč na tom záleží',
    learnMoreA11y: 'Proč na tom záleží — otevře webovou stránku',
  },

  notifications: {
    quickLog: (amount: string) => `Zapsat ${amount}`,
    snooze: 'Teď ne (1 h)',
    messages: [
      ['Čas na vodu 💧', 'Sklenice teď a držíš tempo.'],
      ['Jak jsi na tom s pitím?', 'Tělo ti za doušek poděkuje.'],
      ['Pauza na vodu', 'Malé doušky, velký rozdíl.'],
      ['Máš žízeň?', 'Sklenice vody by teď bodla.'],
      ['Jen tak dál', 'K dnešnímu cíli máš blíž, než si myslíš.'],
      ['Sip připomíná', 'Dej si chvilku — a trochu vody.'],
      ['Je čas na sklenici', 'Lepší sklenice teď než dohánět později.'],
      ['Osvěž se', 'I trocha vody udělá hodně.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Ozveme se později', 'Až budeš mít chvilku, dej si sklenici vody.'],
      ['Žádný spěch', 'Napij se, až se ti to bude hodit. Budeme potichu.'],
      ['Pořád tu jsme', 'Trochu vody, kdykoli budeš chtít.'],
      ['Jemné šťouchnutí', 'Náročný den? Budeme se ozývat méně často.'],
    ] as Array<[string, string]>,
  },
};
