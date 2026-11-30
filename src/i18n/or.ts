import type { Strings } from './en';

/**
 * Odia, polite (ଆପଣ) with the "-ନ୍ତୁ" imperative (ଯୋଗ କରନ୍ତୁ, ଦେଖାନ୍ତୁ).
 * Everyday loan words stay as Indian apps use them (ରିମାଇଣ୍ଡର, ୱିଜେଟ,
 * ସେଟିଂସ), and case endings join them directly (ସେଟିଂସରେ). A "cup" is a
 * ଗ୍ଲାସ, as in hi. Odia verbs carry no gender.
 */
export const or: Strings = {
  tabs: {
    today: 'ଆଜି',
    history: 'ଇତିହାସ',
    settings: 'ସେଟିଂସ',
  },

  home: {
    remindersOff: 'ରିମାଇଣ୍ଡର ବନ୍ଦ ଅଛି',
    doneForToday: 'ଆଜିର ଲକ୍ଷ୍ୟ ପୂରଣ — ଆଉ ରିମାଇଣ୍ଡର ନାହିଁ',
    nextReminder: (time: string) => `ପରବର୍ତ୍ତୀ ରିମାଇଣ୍ଡର ପ୍ରାୟ ${time} ବେଳକୁ`,
    noneTonight: 'ଆଜି ରାତିରେ ଆଉ ରିମାଇଣ୍ଡର ନାହିଁ — କାଲି ପୁଣି',
    widgetTipTitle: 'ହୋମ ସ୍କ୍ରିନରୁ ହିଁ ଯୋଗ କରନ୍ତୁ',
    widgetTipBody: 'ହୋମ ସ୍କ୍ରିନକୁ ଛୁଇଁ ଧରି ରଖନ୍ତୁ, “ସମ୍ପାଦନ କରନ୍ତୁ” କିମ୍ବା + ରେ ଟ୍ୟାପ କରନ୍ତୁ, ତାପରେ Sip ୱିଜେଟ ଯୋଗ କରନ୍ତୁ।',
    widgetTipDismiss: 'ବୁଝିଗଲି',
    todayList: 'ଆଜିର ପାଣି',
    quietTitle: 'ଅଭ୍ୟାସ ହୋଇଗଲାଣି',
    quietBody: (time: string) =>
      `ଅଧିକାଂଶ ଦିନ ଆପଣଙ୍କ ଲକ୍ଷ୍ୟ ପୂରଣ ହୋଇଯାଏ। Sip ଏବେ ଚୁପ୍ ରହିପାରିବ: ${time} ବେଳକୁ କେବଳ ଗୋଟିଏ ରିମାଇଣ୍ଡର, ତାହା ବି ଯଦି ଅଧା ଲକ୍ଷ୍ୟ ବି ପୂରଣ ହୋଇନଥାଏ।`,
    quietYes: 'ଶାନ୍ତ ମୋଡ ଚାଲୁ କରନ୍ତୁ',
    quietNo: 'ରିମାଇଣ୍ଡର ଜାରି ରଖନ୍ତୁ',
    bottles: (done: string, total: string) => `${total} ମଧ୍ୟରୁ ${done} ବୋତଲ`,
  },

  bottle: {
    goalReached: 'ଲକ୍ଷ୍ୟ ପୂରଣ! 🎉',
    ofGoal: (goal: string) => `${goal} ମଧ୍ୟରୁ`,
    progressA11y: (total: string, goal: string) => `${goal} ମଧ୍ୟରୁ ${total}`,
    paceA11y: (percent: string) => `ସମାନ ଗତିରେ ଏତେବେଳକୁ ପ୍ରାୟ ${percent} ହୋଇଥାନ୍ତା`,
  },

  log: {
    custom: 'ଅନ୍ୟ ପରିମାଣ…',
    undoLast: 'ଶେଷଟି ହଟାନ୍ତୁ',
    customTitle: 'ନିଜ ପରିମାଣ',
    cancel: 'ବାତିଲ',
    submit: 'ଯୋଗ କରନ୍ତୁ',
    amountInMl: 'ପରିମାଣ ମିଲିଲିଟରରେ',
    amountInOz: 'ପରିମାଣ ଆଉନ୍ସରେ',
    logAmountA11y: (amount: string) => `${amount} ଯୋଗ କରନ୍ତୁ`,
    customA11y: 'ନିଜ ପରିମାଣ ଯୋଗ କରନ୍ତୁ',
    undoA11y: 'ଶେଷ ଥର ଯୋଗ କରାଯାଇଥିବା ପାଣି ହଟାନ୍ତୁ',
    closeCustomA11y: 'ପରିମାଣ ଲେଖିବା ପ୍ୟାନେଲ ବନ୍ଦ କରନ୍ତୁ',
    submitA11y: 'ନିଜ ପରିମାଣ ଯୋଗ କରନ୍ତୁ',
  },

  history: {
    title: 'ଇତିହାସ',
    streak: (days: number) => `🔥 ଲଗାତାର ${days} ଦିନ`,
    noStreak: 'ଆଜିଠାରୁ ଲଗାତାର ଧାରା ଆରମ୍ଭ କରନ୍ତୁ',
    sectionWeek: 'ଗତ 7 ଦିନ',
    sectionAll: 'ସମ୍ପୂର୍ଣ୍ଣ ଇତିହାସ',
    emptyWeek: 'ଏହି ସପ୍ତାହରେ କିଛି ଯୋଗ କରାଯାଇନାହିଁ',
    emptyAll: 'ଏପର୍ଯ୍ୟନ୍ତ କିଛି ଯୋଗ କରାଯାଇନାହିଁ। ଆପଣଙ୍କ ଦିନଗୁଡ଼ିକ ଏଠାରେ ଦେଖାଯିବ।',
    legend: (goal: string) => `ସବୁଜ = ଦୈନିକ ଲକ୍ଷ୍ୟ ${goal} ପୂରଣ`,
    showEarlier: (hidden: number) => `ପୂର୍ବ ଦିନଗୁଡ଼ିକ ଦେଖାନ୍ତୁ (${hidden})`,
    showEarlierA11y: (hidden: number) => `ପୂର୍ବର ଆଉ ${hidden} ଦିନ ଦେଖାନ୍ତୁ`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', ଆଜି' : ''}: ${amount}${met ? ', ଲକ୍ଷ୍ୟ ପୂରଣ' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', ଲକ୍ଷ୍ୟ ପୂରଣ' : ''}`,
    weekCount: (met: number) => `ଗତ 7 ଦିନ ମଧ୍ୟରୁ ${met} ଦିନ ଲକ୍ଷ୍ୟ ପୂରଣ`,
    restKept: 'ସପ୍ତାହରେ ଗୋଟିଏ ଦିନ ଛାଡ଼ିଗଲେ ବି ଆପଣଙ୍କ ଲଗାତାର ଧାରା ଜାରି ରହେ',
    section30: 'ଗତ 30 ଦିନ',
    restLegend: 'ବୃତ୍ତ ଥିବା ଦିନ = ବିଶ୍ରାମ ଦିନ, ଧାରା ଜାରି',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, ବିଶ୍ରାମ ଦିନ, ଧାରା ଜାରି`,
    openDayHint: 'ଏହି ଦିନ ପିଇଥିବା ପାଣି ଦେଖାଏ',
  },

  onboarding: {
    title: 'ଆସନ୍ତୁ, ଆପଣଙ୍କ ଦୈନିକ ଲକ୍ଷ୍ୟ ସ୍ଥିର କରିବା',
    subtitle: 'ଅଳ୍ପ କିଛି ତଥ୍ୟ, ତାପରେ ଆପଣ ପ୍ରସ୍ତୁତ।',
    suggestedGoal: 'ପରାମର୍ଶିତ ଦୈନିକ ଲକ୍ଷ୍ୟ',
    changeBelow: 'ଚାହିଁଲେ ତଳେ ନିଜ ଲକ୍ଷ୍ୟ ବଦଳାନ୍ତୁ।',
    enterWeight: 'ପରାମର୍ଶ ଦେଖିବାକୁ ଆପଣଙ୍କ ଓଜନ ଲେଖନ୍ତୁ।',
    goalLabel: (units: string) => `ଦୈନିକ ଲକ୍ଷ୍ୟ (${units})`,
    goalA11y: (unitName: string) => `ଦୈନିକ ଲକ୍ଷ୍ୟ ${unitName}ରେ`,
    goalRange: (min: string, max: string, units: string) =>
      `${min} ରୁ ${max} ${units} ମଧ୍ୟରେ ଲକ୍ଷ୍ୟ ଲେଖନ୍ତୁ`,
    unitsLabel: 'ଏକକ',
    start: 'ଆରମ୍ଭ କରନ୍ତୁ',
    permissionNote: 'ରିମାଇଣ୍ଡର ଯେପରି ଆପଣଙ୍କ ପାଖରେ ପହଞ୍ଚିପାରିବ, ସେଥିପାଇଁ ଆମେ ନୋଟିଫିକେସନ ଅନୁମତି ମାଗିବୁ।',
  },

  day: {
    empty: 'ଏହି ଦିନ କିଛି ଯୋଗ କରାଯାଇନାହିଁ।',
    add: 'ପାଣି ଯୋଗ କରନ୍ତୁ',
    addA11y: (amount: string) => `ଏହି ଦିନରେ ${amount} ଯୋଗ କରନ୍ତୁ`,
    deleteA11y: (amount: string, time: string) => `${time} ର ${amount} ହଟାନ୍ତୁ`,
    done: 'ହୋଇଗଲା',
  },

  settings: {
    title: 'ସେଟିଂସ',
    sectionGoal: 'ଦୈନିକ ଲକ୍ଷ୍ୟ',
    sectionUnits: 'ଏକକ',
    sectionSchedule: 'ସମୟସୂଚୀ',
    sectionCups: 'ଗ୍ଲାସ',
    sectionReminders: 'ରିମାଇଣ୍ଡର',
    sectionAbout: 'ଆପ ବିଷୟରେ',
    suggested: 'ପରାମର୍ଶିତ',
    useSuggested: 'ପରାମର୍ଶ ବ୍ୟବହାର କରନ୍ତୁ',
    useSuggestedA11y: 'ପରାମର୍ଶିତ ଲକ୍ଷ୍ୟ ବ୍ୟବହାର କରନ୍ତୁ',
    goalLabel: 'ଦୈନିକ ଲକ୍ଷ୍ୟ (ml / L)',
    goalA11y: 'ଦୈନିକ ଲକ୍ଷ୍ୟ ମିଲିଲିଟରରେ',
    goalRange: (min: string, max: string) => `${min} ରୁ ${max} ml ମଧ୍ୟରେ ଲକ୍ଷ୍ୟ ଲେଖନ୍ତୁ`,
    unitsNote: 'କେବଳ ପରିମାଣ ଦେଖାଇବା ଢଙ୍ଗ ବଦଳେ। ସବୁକିଛି ml ରେ ସେଭ ହୁଏ।',
    presetSizes: 'ଗ୍ଲାସର ମାପ (ml)',
    cupA11y: (index: number) => `ଗ୍ଲାସ ${index} ର ମାପ ମିଲିଲିଟରରେ`,
    presetSizesOz: 'ଗ୍ଲାସର ମାପ (oz)',
    cupA11yOz: (index: number) => `ଗ୍ଲାସ ${index} ର ମାପ ଆଉନ୍ସରେ`,
    defaultCup: 'ଡିଫଲ୍ଟ ଗ୍ଲାସ',
    defaultCupA11y: (amount: string) => `ଡିଫଲ୍ଟ ଗ୍ଲାସ: ${amount}`,
    cupNote: 'ରିମାଇଣ୍ଡରରେ ଶୀଘ୍ର ଯୋଗ କରିବା ବଟନ ଦବାଇଲେ ଏହି ପରିମାଣ ଯୋଗ ହୁଏ।',
    bottleLabel: (units: string) => `ମୋ ବୋତଲ (${units})`,
    bottleA11y: (unitName: string) => `ଆପଣଙ୍କ ବୋତଲର ମାପ ${unitName} ରେ`,
    bottleNote: '“ଆଜି” ଟ୍ୟାବରେ ଅଧା କିମ୍ବା ପୂରା ବୋତଲ ଯୋଗ କରନ୍ତୁ। ଗ୍ଲାସ ବ୍ୟବହାର କରିବାକୁ ଏହାକୁ ଖାଲି ଛାଡ଼ନ୍ତୁ।',
    reminders: 'ରିମାଇଣ୍ଡର',
    health: 'Apple ସ୍ୱାସ୍ଥ୍ୟ',
    healthNote: 'ଆପଣ ଯୋଗ କରୁଥିବା ପାଣି Apple ସ୍ୱାସ୍ଥ୍ୟରେ ସେଭ ହୁଏ। Sip କେବେ ବି ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଡାଟା ପଢ଼େ ନାହିଁ।',
    healthDenied: 'ସ୍ୱାସ୍ଥ୍ୟ ଆପରେ Sipକୁ ଅନୁମତି ଦିଅନ୍ତୁ: ସେୟାରିଂ → ଆପ୍ସ → Sip।',
    quietMode: 'ଶାନ୍ତ ମୋଡ',
    quietNote: (time: string) => `${time} ବେଳକୁ କେବଳ ଗୋଟିଏ ରିମାଇଣ୍ଡର, ତାହା ବି ଯଦି ଅଧା ଲକ୍ଷ୍ୟ ବି ପୂରଣ ହୋଇନଥାଏ।`,
    enableInIosSettings: 'iOS ସେଟିଂସରେ ନୋଟିଫିକେସନ ଚାଲୁ କରନ୍ତୁ',
    version: (version: string) => `ଭର୍ସନ ${version}`,
    privacyNote: 'ଆପଣଙ୍କ ରେକର୍ଡ ଓ ସେଟିଂସ ଏହି ଡିଭାଇସରେ ହିଁ ରହେ। କେବଳ ବ୍ୟବହାରର ବେନାମୀ ପରିସଂଖ୍ୟାନ ପଠାଯାଏ।',
    rate: 'Sip କୁ ରେଟିଂ ଦିଅନ୍ତୁ',
    rateA11y: 'App Store ରେ Sip କୁ ରେଟିଂ ଦିଅନ୍ତୁ',
  },

  fields: {
    weightLabel: 'ଆପଣଙ୍କ ଓଜନ (kg)',
    weightA11y: 'ଆପଣଙ୍କ ଓଜନ କିଲୋଗ୍ରାମରେ',
    weightLabelLb: 'ଆପଣଙ୍କ ଓଜନ (lb)',
    weightA11yLb: 'ଆପଣଙ୍କ ଓଜନ ପାଉଣ୍ଡରେ',
    activityLabel: 'ଆପଣ କେତେ ସକ୍ରିୟ',
    sedentary: 'କମ',
    moderate: 'ମଧ୍ୟମ',
    active: 'ଅଧିକ',
    wakeLabel: 'ସାଧାରଣତଃ ଉଠିବା ସମୟ',
    sleepLabel: 'ସାଧାରଣତଃ ଶୋଇବା ସମୟ',
    wakeA11y: (time: string) => `ଉଠିବା ସମୟ ${time}`,
    sleepA11y: (time: string) => `ଶୋଇବା ସମୟ ${time}`,
    showMl: 'ପରିମାଣ ମିଲିଲିଟରରେ ଦେଖାନ୍ତୁ',
    showOz: 'ପରିମାଣ ଆଉନ୍ସରେ ଦେଖାନ୍ତୁ',
    unitNameMl: 'ମିଲିଲିଟର',
    unitNameOz: 'ଆଉନ୍ସ',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `ଆଉ ${amount} ବାକି`,
    done: 'ଲକ୍ଷ୍ୟ ପୂରଣ',
  },

  notice: {
    paceTitle: 'ଟିକେ ଧୀରେ ପିଅନ୍ତୁ',
    paceBody: (limit: string) =>
      `ଗତ ଏକ ଘଣ୍ଟାରେ ${limit} ରୁ ଅଧିକ। କିଡନୀ ଘଣ୍ଟାକୁ ପ୍ରାୟ ଏତିକି ପାଣି ହିଁ ବାହାର କରିପାରେ, ଏବଂ ଏହାଠାରୁ ଶୀଘ୍ର ପିଇଲେ ରକ୍ତରେ ସୋଡିୟମର ମାତ୍ରା କମିଯାଏ। ଢକଢକ କରି ପିଇବା ଅପେକ୍ଷା ଧୀରେ ଧୀରେ ଢୋକେ ଢୋକେ ପିଇବା ଭଲ।`,
    paceTail: 'ମୁଣ୍ଡ ବିନ୍ଧୁଛି, ବାନ୍ତି ଲାଗୁଛି ବା ମୁଣ୍ଡ ଭାରି ଲାଗୁଛି? ଡାକ୍ତରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ।',
    dailyTitle: 'ଆଜି ବହୁତ ପାଣି ହୋଇଗଲା',
    dailyBody: (total: string, low: string, high: string) =>
      `ଆଜି ${total} ରୁ ଅଧିକ ଯୋଗ ହୋଇଛି। ଅଧିକାଂଶ ନିର୍ଦ୍ଦେଶିକା ଦିନକୁ ${low} ରୁ ${high} କହେ, ଖାଦ୍ୟରୁ ମିଳୁଥିବା ପାଣି ସମେତ — ବହୁତ ଝାଳ ବାହାରିଥିଲେ ଅଧିକ ହେଲେ ବି ଠିକ ଅଛି। ଏଣିକି ଶୋଷ ଅନୁସାରେ ପିଅନ୍ତୁ।`,
    learnMore: 'ଏହା କାହିଁକି ଜରୁରୀ',
    learnMoreA11y: 'ଏହା କାହିଁକି ଜରୁରୀ — ଏକ ୱେବ ପେଜ ଖୋଲିବ',
  },

  notifications: {
    quickLog: (amount: string) => `${amount} ଯୋଗ କରନ୍ତୁ`,
    snooze: 'ଏବେ ନୁହେଁ (1 ଘଣ୍ଟା)',
    messages: [
      ['ପାଣି ପିଇବା ସମୟ 💧', 'ଏବେ ଗୋଟିଏ ଗ୍ଲାସ, ଆଉ ଆପଣ ଠିକ ବାଟରେ।'],
      ['ପାଣି ପିଇଲେଣି?', 'ଢୋକେ ପିଅନ୍ତୁ, ଶରୀର ଧନ୍ୟବାଦ ଦେବ।'],
      ['ପାଣି ବ୍ରେକ', 'ଛୋଟ ଢୋକ, ବଡ଼ ଫରକ।'],
      ['ଶୋଷ ଲାଗିଲାଣି?', 'ଏବେ ଗ୍ଲାସେ ପାଣି ବହୁତ ଭଲ ଲାଗିବ।'],
      ['ଏମିତି ଚାଲୁ ରଖନ୍ତୁ', 'ଆଜିର ଲକ୍ଷ୍ୟ ଆପଣ ଭାବୁଥିବାଠାରୁ ବି ପାଖରେ।'],
      ['Sip ରିମାଇଣ୍ଡର', 'ଟିକେ ରୁହନ୍ତୁ — ଅଳ୍ପ ପାଣି ପିଇନିଅନ୍ତୁ।'],
      ['ଗ୍ଲାସଟି ଉଠାନ୍ତୁ', 'ଏବେ ଗ୍ଲାସେ ପିଇଦେଲେ ପରେ ଏକାଥରେ ଭରଣା କରିବାକୁ ପଡ଼ିବ ନାହିଁ।'],
      ['ସତେଜ ରୁହନ୍ତୁ', 'ଅଳ୍ପ ପାଣି, ଭରପୂର ସତେଜତା।'],
    ],
    softMessages: [
      ['ପରେ ମନେ ପକାଇଦେବୁ', 'ଯେତେବେଳେ ସମୟ ମିଳିବ, ଗ୍ଲାସେ ପାଣି।'],
      ['କିଛି ତରବର ନାହିଁ', 'ସୁବିଧା ଅନୁସାରେ ପିଅନ୍ତୁ। ଆମେ ବାରମ୍ବାର ବିରକ୍ତ କରିବୁ ନାହିଁ।'],
      ['ଆମେ ଏଠି ଅଛୁ', 'ଅଳ୍ପ ପାଣି, ଯେତେବେଳେ ଆପଣ ପ୍ରସ୍ତୁତ।'],
      ['ହାଲୁକା ମନେପକାଇବା', 'ଆଜି ବ୍ୟସ୍ତ ଅଛନ୍ତି? ଆମେ ରିମାଇଣ୍ଡର ମଧ୍ୟରେ ଟିକେ ବେଶି ବ୍ୟବଧାନ ରଖିବୁ।'],
    ],
  },
};
