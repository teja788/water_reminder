import type { Strings } from './en';

/**
 * Hungarian, informal (te). iOS terms: Főképernyő, Szerkesztés, Beállítások,
 * widget, értesítések, Névjegy. Interpolated amounts never take a suffix
 * (vowel harmony depends on the unit): they stand before a postposition
 * ("között", "körül"), after a colon, or as "... rögzítése". unitName* carry
 * the inessive ("milliliterben") because goalA11y appends them directly.
 */
export const hu: Strings = {
  tabs: {
    today: 'Ma',
    history: 'Előzmények',
    settings: 'Beállítások',
  },

  home: {
    remindersOff: 'Az emlékeztetők ki vannak kapcsolva',
    doneForToday: 'Mára kész – nincs több emlékeztető',
    nextReminder: (time: string) => `Következő emlékeztető ${time} körül`,
    noneTonight: 'Ma este már nincs több emlékeztető – holnap folytatjuk',
    widgetTipTitle: 'Rögzíts a Főképernyőről',
    widgetTipBody: 'Tartsd megérintve a Főképernyő hátterét, koppints a Szerkesztés vagy a + gombra, majd add hozzá a Sip widgetet.',
    widgetTipDismiss: 'Értem',
    todayList: 'Mai italok',
    quietTitle: 'Kialakult a szokás',
    quietBody: (time: string) =>
      `A legtöbb napon teljesíted a célodat. A Sip elcsendesedhet: csak egy ellenőrzés lesz (${time}), és csak akkor, ha még nem érted el a cél felét.`,
    quietYes: 'Legyen csendes',
    quietNo: 'Maradjanak az emlékeztetők',
    bottles: (done: string, total: string) => `${done} / ${total} palack`,
  },

  bottle: {
    goalReached: 'Cél teljesítve! 🎉',
    ofGoal: (goal: string) => `cél: ${goal}`,
    progressA11y: (total: string, goal: string) => `${total}, cél: ${goal}`,
    paceA11y: (percent: string) => `Egyenletes tempóban most ${percent} körül tartanál`,
  },

  log: {
    custom: 'Egyéb…',
    undoLast: 'Utolsó visszavonása',
    customTitle: 'Egyéni mennyiség',
    cancel: 'Mégse',
    submit: 'Rögzítés',
    amountInMl: 'Mennyiség milliliterben',
    amountInOz: 'Mennyiség unciában',
    logAmountA11y: (amount: string) => `${amount} rögzítése`,
    customA11y: 'Egyéni mennyiség rögzítése',
    undoA11y: 'Az utolsó bejegyzés visszavonása',
    closeCustomA11y: 'Egyéni mennyiség bezárása',
    submitA11y: 'Egyéni mennyiség rögzítése',
  },

  history: {
    title: 'Előzmények',
    streak: (days: number) => `🔥 ${days} napos sorozat`,
    noStreak: 'Kezdd el ma a sorozatodat',
    sectionWeek: 'ELMÚLT 7 NAP',
    sectionAll: 'ÖSSZES ELŐZMÉNY',
    emptyWeek: 'Ezen a héten még nincs bejegyzés',
    emptyAll: 'Még nincs bejegyzés. A napjaid itt jelennek meg.',
    legend: (goal: string) => `Zöld = napi cél (${goal}) teljesítve`,
    showEarlier: (hidden: number) => `Korábbi napok mutatása (${hidden})`,
    showEarlierA11y: (hidden: number) => `Korábbi napok mutatása, még ${hidden}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', ma' : ''}: ${amount}${met ? ', cél teljesítve' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', cél teljesítve' : ''}`,
    weekCount: (met: number) => `Az elmúlt 7 napból ${met} napon teljesült a cél`,
    restKept: 'Heti egy kihagyott nap nem szakítja meg a sorozatodat',
    section30: 'ELMÚLT 30 NAP',
    restLegend: 'Bekarikázott nap = pihenőnap, a sorozat megmarad',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, pihenőnap, a sorozat megmarad`,
    openDayHint: 'Megmutatja a nap italait',
  },

  onboarding: {
    title: 'Állítsuk be a napi célodat',
    subtitle: 'Néhány adat, és már indulhatsz is.',
    suggestedGoal: 'Javasolt napi cél',
    changeBelow: 'Ha saját célt szeretnél, lent módosíthatod.',
    enterWeight: 'Add meg a testsúlyodat, és mutatunk egy javaslatot.',
    goalLabel: (units: string) => `Napi cél (${units})`,
    goalA11y: (unitName: string) => `Napi cél ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Adj meg egy célt ${min} és ${max} ${units} között`,
    unitsLabel: 'Mértékegységek',
    start: 'Kezdés',
    permissionNote:
      'Engedélyt kérünk az értesítésekhez, hogy az emlékeztetők elérjenek.',
  },

  day: {
    empty: 'Ezen a napon nincs bejegyzés.',
    add: 'Ital hozzáadása',
    addA11y: (amount: string) => `${amount} hozzáadása ehhez a naphoz`,
    deleteA11y: (amount: string, time: string) => `${time}: ${amount} törlése`,
    done: 'Kész',
  },

  settings: {
    title: 'Beállítások',
    sectionGoal: 'NAPI CÉL',
    sectionUnits: 'MÉRTÉKEGYSÉGEK',
    sectionSchedule: 'NAPIREND',
    sectionCups: 'POHARAK',
    sectionReminders: 'EMLÉKEZTETŐK',
    sectionAbout: 'NÉVJEGY',
    suggested: 'Javaslat',
    useSuggested: 'Javaslat használata',
    useSuggestedA11y: 'Javasolt cél használata',
    goalLabel: 'Napi cél (ml / L)',
    goalA11y: 'Napi cél milliliterben',
    goalRange: (min: string, max: string) =>
      `Adj meg egy célt ${min} és ${max} ml között`,
    unitsNote: 'Csak a megjelenítést változtatja meg. Minden ml-ben tárolódik.',
    presetSizes: 'Pohárméretek (ml)',
    cupA11y: (index: number) => `${index}. pohár mérete milliliterben`,
    presetSizesOz: 'Pohárméretek (oz)',
    cupA11yOz: (index: number) => `${index}. pohár mérete unciában`,
    defaultCup: 'Alapértelmezett pohár',
    defaultCupA11y: (amount: string) => `Alapértelmezett pohár: ${amount}`,
    cupNote: 'Ezt rögzítjük, amikor egy emlékeztetőben a gyorsrögzítés gombra koppintasz.',
    bottleLabel: (units: string) => `Saját palack (${units})`,
    bottleA11y: (unitName: string) => `A palackod mérete ${unitName}`,
    bottleNote: 'A Ma lapon fél vagy egész palackot rögzíthetsz. Hagyd üresen, ha poharakat használnál.',
    reminders: 'Emlékeztetők',
    health: 'Apple Egészség',
    healthNote: 'A rögzített vizet az Egészség appba menti. A Sip soha nem olvassa az egészségügyi adataidat.',
    healthDenied: 'Engedélyezd a Sipet az Egészség appban: Megosztás → Appok → Sip.',
    quietMode: 'Csendes mód',
    quietNote: (time: string) => `Egy ellenőrzés (${time}), csak ha még nem érted el a cél felét.`,
    enableInIosSettings: 'Kapcsold be az értesítéseket az iOS Beállításokban',
    version: (version: string) => `Verzió: ${version}`,
    privacyNote: 'Az italaid és a beállításaid ezen az eszközön maradnak. Csak névtelen használati statisztikát küldünk.',
    rate: 'Sip értékelése',
    rateA11y: 'Sip értékelése az App Store-ban',
  },

  fields: {
    weightLabel: 'Testsúlyod (kg)',
    weightA11y: 'Testsúlyod kilogrammban',
    weightLabelLb: 'Testsúlyod (lb)',
    weightA11yLb: 'Testsúlyod fontban',
    activityLabel: 'Aktivitási szint',
    sedentary: 'Alacsony',
    moderate: 'Mérsékelt',
    active: 'Magas',
    wakeLabel: 'Általában ekkor kelek',
    sleepLabel: 'Általában ekkor fekszem le',
    wakeA11y: (time: string) => `Ébredés: ${time}`,
    sleepA11y: (time: string) => `Lefekvés: ${time}`,
    showMl: 'Mennyiségek megjelenítése milliliterben',
    showOz: 'Mennyiségek megjelenítése unciában',
    unitNameMl: 'milliliterben',
    unitNameOz: 'unciában',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Még ${amount}`,
    done: 'Cél teljesítve',
  },

  notice: {
    paceTitle: 'Lassíts egy kicsit',
    paceBody: (limit: string) =>
      `Ez több mint ${limit} az elmúlt órában. A vesék óránként nagyjából csak ennyit tudnak kiválasztani, és ha gyorsabban iszol, felhígul a vérben lévő nátrium. Egyenletesen kortyolgatni kíméletesebb, mint egyszerre sokat lehúzni.`,
    paceTail: 'Fáj a fejed, hányingered van, vagy kábának érzed magad? Beszélj egy orvossal.',
    dailyTitle: 'Ma már sok összejött',
    dailyBody: (total: string, low: string, high: string) =>
      `Ma már több mint ${total} rögzítve. A legtöbb ajánlás napi ${low} és ${high} közötti mennyiséget javasol, az ételekkel együtt – több is rendben van, ha erősen izzadtál. Innentől hagyd, hogy a szomjúság vezessen.`,
    learnMore: 'Miért fontos ez?',
    learnMoreA11y: 'Miért fontos ez? – weboldalt nyit meg',
  },

  notifications: {
    quickLog: (amount: string) => `${amount} rögzítése`,
    snooze: 'Most nem (1 óra)',
    messages: [
      ['Vízidő 💧', 'Egy pohár most, és tartod a tempót.'],
      ['Ittál mostanában?', 'A tested hálás lesz egy kortyért.'],
      ['Vízszünet', 'Kis kortyok, nagy különbség.'],
      ['Szomjas vagy?', 'Egy pohár víz most pont jólesne.'],
      ['Csak így tovább', 'Közelebb vagy a mai célhoz, mint gondolnád.'],
      ['Sip emlékeztető', 'Szánj rá egy percet – igyál egy kis vizet.'],
      ['Itt a víz ideje!', 'Egy pohár most könnyebb, mint később pótolni.'],
      ['Maradj friss', 'Egy kis víz is sokat számít.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Később jelentkezünk', 'Ha lesz egy perced: egy pohár víz.'],
      ['Semmi sietség', 'Igyál, amikor jólesik. Csendben maradunk.'],
      ['Még itt vagyunk', 'Egy kis víz, amikor készen állsz.'],
      ['Csak egy apró jelzés', 'Sűrű napod van? Ritkábban szólunk.'],
    ] as Array<[string, string]>,
  },
};
