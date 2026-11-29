import type { Strings } from './en';

/**
 * Gujarati, polite (તમે) with the plain "-ો" imperative (ઉમેરો, બતાવો).
 * Everyday loan words stay as Indian apps use them (રિમાઇન્ડર, વિજેટ,
 * સેટિંગ્સ). A "cup" is a ગ્લાસ, as in hi. Gujarati uses the full stop.
 */
export const gu: Strings = {
  tabs: {
    today: 'આજે',
    history: 'ઇતિહાસ',
    settings: 'સેટિંગ્સ',
  },

  home: {
    remindersOff: 'રિમાઇન્ડર બંધ છે',
    doneForToday: 'આજનું લક્ષ્ય પૂરું — હવે કોઈ રિમાઇન્ડર નહીં',
    nextReminder: (time: string) => `આગલું રિમાઇન્ડર લગભગ ${time}`,
    noneTonight: 'આજે રાત્રે હવે રિમાઇન્ડર નહીં — કાલે ફરી મળીએ',
    widgetTipTitle: 'હોમ સ્ક્રીન પરથી જ ઉમેરો',
    widgetTipBody: 'હોમ સ્ક્રીનને સ્પર્શ કરીને દબાવી રાખો, “સંપાદિત કરો” અથવા + પર ટૅપ કરો, પછી Sip વિજેટ ઉમેરો.',
    widgetTipDismiss: 'સમજાઈ ગયું',
    todayList: 'આજનું પાણી',
    quietTitle: 'આદત બની ગઈ છે',
    quietBody: (time: string) =>
      `મોટા ભાગના દિવસોમાં તમારું લક્ષ્ય પૂરું થઈ જાય છે. Sip હવે શાંત રહી શકે: ${time} વાગ્યે ફક્ત એક રિમાઇન્ડર, એ પણ ત્યારે જ જ્યારે અડધું લક્ષ્ય પણ પૂરું ન થયું હોય.`,
    quietYes: 'શાંત મોડ ચાલુ કરો',
    quietNo: 'રિમાઇન્ડર ચાલુ રાખો',
    bottles: (done: string, total: string) => `${total} માંથી ${done} બોટલ`,
  },

  bottle: {
    goalReached: 'લક્ષ્ય પૂરું! 🎉',
    ofGoal: (goal: string) => `${goal} માંથી`,
    progressA11y: (total: string, goal: string) => `${goal} માંથી ${total}`,
    paceA11y: (percent: string) => `એકસરખી ઝડપે અત્યાર સુધીમાં લગભગ ${percent} થાય`,
  },

  log: {
    custom: 'અન્ય માત્રા…',
    undoLast: 'છેલ્લું હટાવો',
    customTitle: 'તમારી માત્રા',
    cancel: 'રદ કરો',
    submit: 'ઉમેરો',
    amountInMl: 'માત્રા મિલીલીટરમાં',
    amountInOz: 'માત્રા ઔંસમાં',
    logAmountA11y: (amount: string) => `${amount} ઉમેરો`,
    customA11y: 'તમારી માત્રા ઉમેરો',
    undoA11y: 'છેલ્લે ઉમેરેલું પાણી હટાવો',
    closeCustomA11y: 'માત્રા દાખલ કરવાની પેનલ બંધ કરો',
    submitA11y: 'તમારી માત્રા ઉમેરો',
  },

  history: {
    title: 'ઇતિહાસ',
    streak: (days: number) => `🔥 સતત ${days} દિવસ`,
    noStreak: 'આજથી તમારો સિલસિલો શરૂ કરો',
    sectionWeek: 'છેલ્લા 7 દિવસ',
    sectionAll: 'પૂરો ઇતિહાસ',
    emptyWeek: 'આ અઠવાડિયે કંઈ ઉમેરાયું નથી',
    emptyAll: 'હજી કંઈ ઉમેરાયું નથી. તમારા દિવસો અહીં દેખાશે.',
    legend: (goal: string) => `લીલો = રોજનું લક્ષ્ય ${goal} પૂરું`,
    showEarlier: (hidden: number) => `અગાઉના દિવસો બતાવો (${hidden})`,
    showEarlierA11y: (hidden: number) => `અગાઉના વધુ ${hidden} દિવસ બતાવો`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', આજે' : ''}: ${amount}${met ? ', લક્ષ્ય પૂરું' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', લક્ષ્ય પૂરું' : ''}`,
    weekCount: (met: number) => `છેલ્લા 7 માંથી ${met} દિવસ લક્ષ્ય પૂરું`,
    restKept: 'અઠવાડિયે એક દિવસ ચૂકી જાઓ તો પણ તમારો સિલસિલો ચાલુ રહે છે',
    section30: 'છેલ્લા 30 દિવસ',
    restLegend: 'ગોળ ઘેરાવાળો દિવસ = આરામનો દિવસ, સિલસિલો ચાલુ',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, આરામનો દિવસ, સિલસિલો ચાલુ`,
    openDayHint: 'આ દિવસે પીધેલું પાણી બતાવે છે',
  },

  onboarding: {
    title: 'ચાલો, તમારું રોજનું લક્ષ્ય નક્કી કરીએ',
    subtitle: 'થોડી વિગતો, પછી તમે તૈયાર છો.',
    suggestedGoal: 'સૂચવેલું રોજનું લક્ષ્ય',
    changeBelow: 'ઇચ્છો તો નીચે તમારું પોતાનું લક્ષ્ય રાખો.',
    enterWeight: 'સૂચન જોવા માટે તમારું વજન દાખલ કરો.',
    goalLabel: (units: string) => `રોજનું લક્ષ્ય (${units})`,
    goalA11y: (unitName: string) => `રોજનું લક્ષ્ય ${unitName}માં`,
    goalRange: (min: string, max: string, units: string) =>
      `${min} થી ${max} ${units} વચ્ચે લક્ષ્ય દાખલ કરો`,
    unitsLabel: 'એકમ',
    start: 'શરૂ કરો',
    permissionNote: 'રિમાઇન્ડર તમારા સુધી પહોંચી શકે એ માટે અમે નોટિફિકેશનની પરવાનગી માગીશું.',
  },

  day: {
    empty: 'આ દિવસે કંઈ ઉમેરાયું નથી.',
    add: 'પાણી ઉમેરો',
    addA11y: (amount: string) => `આ દિવસમાં ${amount} ઉમેરો`,
    deleteA11y: (amount: string, time: string) => `${time} નું ${amount} હટાવો`,
    done: 'થઈ ગયું',
  },

  settings: {
    title: 'સેટિંગ્સ',
    sectionGoal: 'રોજનું લક્ષ્ય',
    sectionUnits: 'એકમ',
    sectionSchedule: 'સમયપત્રક',
    sectionCups: 'ગ્લાસ',
    sectionReminders: 'રિમાઇન્ડર',
    sectionAbout: 'ઍપ વિશે',
    suggested: 'સૂચવેલું',
    useSuggested: 'સૂચન અપનાવો',
    useSuggestedA11y: 'સૂચવેલું લક્ષ્ય અપનાવો',
    goalLabel: 'રોજનું લક્ષ્ય (ml / L)',
    goalA11y: 'રોજનું લક્ષ્ય મિલીલીટરમાં',
    goalRange: (min: string, max: string) => `${min} થી ${max} ml વચ્ચે લક્ષ્ય દાખલ કરો`,
    unitsNote: 'ફક્ત માત્રા બતાવવાની રીત બદલાય છે. બધું ml માં સાચવવામાં આવે છે.',
    presetSizes: 'ગ્લાસની સાઇઝ (ml)',
    cupA11y: (index: number) => `ગ્લાસ ${index} ની સાઇઝ મિલીલીટરમાં`,
    presetSizesOz: 'ગ્લાસની સાઇઝ (oz)',
    cupA11yOz: (index: number) => `ગ્લાસ ${index} ની સાઇઝ ઔંસમાં`,
    defaultCup: 'ડિફૉલ્ટ ગ્લાસ',
    defaultCupA11y: (amount: string) => `ડિફૉલ્ટ ગ્લાસ: ${amount}`,
    cupNote: 'રિમાઇન્ડર પર ઝડપથી ઉમેરવાનું બટન દબાવો ત્યારે આટલું ઉમેરાય છે.',
    bottleLabel: (units: string) => `મારી બોટલ (${units})`,
    bottleA11y: (unitName: string) => `તમારી બોટલની સાઇઝ ${unitName} માં`,
    bottleNote: '“આજે” ટૅબ પર અડધી કે આખી બોટલ ઉમેરો. ગ્લાસ વાપરવા માટે આ ખાલી રાખો.',
    reminders: 'રિમાઇન્ડર',
    health: 'Apple આરોગ્ય',
    healthNote: 'તમે નોંધેલું પાણી Apple આરોગ્યમાં સેવ થાય છે. Sip ક્યારેય તમારો આરોગ્ય ડેટા વાંચતું નથી.',
    healthDenied: 'આરોગ્ય ઍપમાં Sipને મંજૂરી આપો: શેરિંગ → ઍપ્સ → Sip.',
    quietMode: 'શાંત મોડ',
    quietNote: (time: string) => `${time} વાગ્યે ફક્ત એક રિમાઇન્ડર, એ પણ ત્યારે જ જ્યારે અડધું લક્ષ્ય પણ પૂરું ન થયું હોય.`,
    enableInIosSettings: 'iOS સેટિંગ્સમાં નોટિફિકેશન ચાલુ કરો',
    version: (version: string) => `વર્ઝન ${version}`,
    privacyNote: 'તમારો રેકોર્ડ અને સેટિંગ્સ આ ડિવાઇસ પર જ રહે છે. ફક્ત ઉપયોગના અનામી આંકડા મોકલવામાં આવે છે.',
    rate: 'Sip ને રેટ કરો',
    rateA11y: 'App Store પર Sip ને રેટ કરો',
  },

  fields: {
    weightLabel: 'તમારું વજન (kg)',
    weightA11y: 'તમારું વજન કિલોગ્રામમાં',
    weightLabelLb: 'તમારું વજન (lb)',
    weightA11yLb: 'તમારું વજન પાઉન્ડમાં',
    activityLabel: 'તમે કેટલા સક્રિય છો',
    sedentary: 'ઓછું',
    moderate: 'મધ્યમ',
    active: 'વધુ',
    wakeLabel: 'સામાન્ય રીતે ઊઠવાનો સમય',
    sleepLabel: 'સામાન્ય રીતે સૂવાનો સમય',
    wakeA11y: (time: string) => `ઊઠવાનો સમય ${time}`,
    sleepA11y: (time: string) => `સૂવાનો સમય ${time}`,
    showMl: 'માત્રા મિલીલીટરમાં બતાવો',
    showOz: 'માત્રા ઔંસમાં બતાવો',
    unitNameMl: 'મિલીલીટર',
    unitNameOz: 'ઔંસ',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `${amount} બાકી`,
    done: 'લક્ષ્ય પૂરું',
  },

  notice: {
    paceTitle: 'થોડું ધીમે પીઓ',
    paceBody: (limit: string) =>
      `છેલ્લા એક કલાકમાં ${limit} થી વધુ. કિડની એક કલાકમાં લગભગ આટલું જ પાણી બહાર કાઢી શકે છે, અને તેનાથી ઝડપથી પીવાથી લોહીમાં સોડિયમનું પ્રમાણ ઘટી જાય છે. એકસાથે ગટગટાવવા કરતાં ધીમે ધીમે ઘૂંટડા ભરવા વધુ સારા.`,
    paceTail: 'માથું દુખે છે, ઊબકા આવે છે કે મૂંઝવણ લાગે છે? ડૉક્ટર સાથે વાત કરો.',
    dailyTitle: 'આજે ઘણું પાણી થઈ ગયું',
    dailyBody: (total: string, low: string, high: string) =>
      `આજે ${total} થી વધુ ઉમેરાયું છે. મોટાભાગની માર્ગદર્શિકાઓ દિવસમાં ${low} થી ${high} કહે છે, ખોરાકમાંથી મળતા પાણી સહિત — બહુ પરસેવો વળ્યો હોય તો વધુ પણ ચાલે. હવે તરસ પ્રમાણે પીઓ.`,
    learnMore: 'આ કેમ મહત્ત્વનું છે',
    learnMoreA11y: 'આ કેમ મહત્ત્વનું છે — વેબ પેજ ખૂલશે',
  },

  notifications: {
    quickLog: (amount: string) => `${amount} ઉમેરો`,
    snooze: 'હમણાં નહીં (1 કલાક)',
    messages: [
      ['પાણીનો સમય 💧', 'અત્યારે એક ગ્લાસ, અને તમે સાચા રસ્તે.'],
      ['પાણી પીધું?', 'એક ઘૂંટડો લો, શરીર આભાર માનશે.'],
      ['પાણી બ્રેક', 'નાના ઘૂંટડા, મોટો ફરક.'],
      ['તરસ લાગી?', 'અત્યારે એક ગ્લાસ પાણી મજાનું લાગશે.'],
      ['બસ આમ જ ચાલુ રાખો', 'આજનું લક્ષ્ય તમે ધારો છો એના કરતાં નજીક છે.'],
      ['Sip રિમાઇન્ડર', 'એક પળ થોભો — થોડું પાણી પી લો.'],
      ['ગ્લાસ ઉઠાવો', 'અત્યારે એક ગ્લાસ પી લો, પછી ભેગું પીવું નહીં પડે.'],
      ['તાજગી જાળવો', 'થોડું પાણી, ઘણી તાજગી.'],
    ],
    softMessages: [
      ['પછી યાદ કરાવીશું', 'જ્યારે સમય મળે, એક ગ્લાસ પાણી.'],
      ['કોઈ ઉતાવળ નથી', 'ફાવે ત્યારે પીજો. અમે વારેવારે નહીં કહીએ.'],
      ['અમે અહીં જ છીએ', 'થોડું પાણી, જ્યારે તમે તૈયાર હો.'],
      ['હળવી યાદ', 'આજે વ્યસ્ત છો? અમે રિમાઇન્ડર વચ્ચે થોડું અંતર રાખીશું.'],
    ],
  },
};
