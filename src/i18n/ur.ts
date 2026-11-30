import type { Strings } from './en';

// Urdu: simple everyday Urdu, speaking to the user as تم (like memory_chess
// ur.ts), Western digits, Urdu punctuation (۔ ، ؟) and «» quotes. Verbs carry
// gender, so first-person labels use nouns (جاگنے کا وقت). iOS has no Urdu
// interface, so iPhone terms follow what Pakistani users see: ہوم اسکرین,
// the English «Edit» button, ویجیٹ, سیٹنگز. دن is the same in singular and plural.
export const ur: Strings = {
  tabs: {
    today: 'آج',
    history: 'ریکارڈ',
    settings: 'سیٹنگز',
  },

  home: {
    remindersOff: 'یاد دہانیاں بند ہیں',
    doneForToday: 'آج کے لیے بس — اب کوئی یاد دہانی نہیں',
    nextReminder: (time: string) => `اگلی یاد دہانی تقریباً ${time} بجے`,
    noneTonight: 'آج رات اور کوئی یاد دہانی نہیں — کل پھر ملیں گے',
    widgetTipTitle: 'ہوم اسکرین سے ہی درج کرو',
    widgetTipBody: 'ہوم اسکرین کو دبا کر رکھو، «Edit» یا + پر ٹیپ کرو، پھر Sip کا ویجیٹ شامل کرو۔',
    widgetTipDismiss: 'ٹھیک ہے',
    todayList: 'آج کا پانی',
    quietTitle: 'عادت بن گئی ہے',
    quietBody: (time: string) =>
      `زیادہ تر دنوں میں تمہارا ہدف پورا ہو جاتا ہے۔ Sip اب خاموش رہ سکتا ہے: ${time} بجے صرف ایک یاد دہانی، وہ بھی تب جب آدھا ہدف بھی پورا نہ ہوا ہو۔`,
    quietYes: 'خاموش موڈ آن کرو',
    quietNo: 'یاد دہانیاں رہنے دو',
    bottles: (done: string, total: string) => `${total} میں سے ${done} بوتل`,
  },

  bottle: {
    goalReached: 'ہدف پورا! 🎉',
    ofGoal: (goal: string) => `${goal} میں سے`,
    progressA11y: (total: string, goal: string) => `${goal} میں سے ${total}`,
    paceA11y: (percent: string) => `ایک جیسی رفتار سے اب تک تقریباً ${percent} ہوتا`,
  },

  log: {
    custom: 'اپنی مقدار…',
    undoLast: 'آخری واپس لو',
    customTitle: 'اپنی مقدار',
    cancel: 'منسوخ کرو',
    submit: 'درج کرو',
    amountInMl: 'مقدار ملی لیٹر میں',
    amountInOz: 'مقدار اونس میں',
    logAmountA11y: (amount: string) => `${amount} درج کرو`,
    customA11y: 'اپنی مقدار درج کرو',
    undoA11y: 'آخری اندراج واپس لو',
    closeCustomA11y: 'اپنی مقدار بند کرو',
    submitA11y: 'اپنی مقدار درج کرو',
  },

  history: {
    title: 'ریکارڈ',
    streak: (days: number) => `🔥 مسلسل ${days} دن`,
    noStreak: 'آج سے اپنا سلسلہ شروع کرو',
    sectionWeek: 'پچھلے 7 دن',
    sectionAll: 'پورا ریکارڈ',
    emptyWeek: 'اس ہفتے کچھ درج نہیں ہوا',
    emptyAll: 'ابھی کچھ درج نہیں ہوا۔ تمہارے دن یہاں نظر آئیں گے۔',
    legend: (goal: string) => `ہرا = روزانہ ہدف ${goal} پورا`,
    showEarlier: (hidden: number) => `پچھلے دن دکھاؤ (${hidden})`,
    showEarlierA11y: (hidden: number) => `پچھلے دن دکھاؤ، مزید ${hidden} دن`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? '، آج' : ''}: ${amount}${met ? '، ہدف پورا' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? '، ہدف پورا' : ''}`,
    weekCount: (met: number) => `پچھلے 7 میں سے ${met} دن ہدف پورا`,
    restKept: 'ہفتے میں ایک دن چھوٹ جائے تو بھی تمہارا سلسلہ قائم رہتا ہے',
    section30: 'پچھلے 30 دن',
    restLegend: 'دائرے والا دن = آرام کا دن، سلسلہ قائم',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}، آرام کا دن، سلسلہ قائم`,
    openDayHint: 'اس دن پیا ہوا پانی دکھاتا ہے',
  },

  onboarding: {
    title: 'آؤ، تمہارا روزانہ ہدف طے کریں',
    subtitle: 'بس چند باتیں، پھر پانی پینا شروع۔',
    suggestedGoal: 'تجویز کردہ روزانہ ہدف',
    changeBelow: 'اپنا ہدف رکھنا چاہو تو نیچے بدل لو۔',
    enterWeight: 'تجویز دیکھنے کے لیے اپنا وزن لکھو۔',
    goalLabel: (units: string) => `روزانہ ہدف (${units})`,
    goalA11y: (unitName: string) => `روزانہ ہدف ${unitName} میں`,
    goalRange: (min: string, max: string, units: string) =>
      `${min} سے ${max} ${units} کے درمیان ہدف لکھو`,
    unitsLabel: 'یونٹ',
    start: 'شروع کرو',
    permissionNote: 'ہم اطلاعات کی اجازت مانگیں گے تاکہ یاد دہانیاں تم تک پہنچ سکیں۔',
  },

  day: {
    empty: 'اس دن کچھ درج نہیں ہوا۔',
    add: 'پانی درج کرو',
    addA11y: (amount: string) => `اس دن میں ${amount} درج کرو`,
    deleteA11y: (amount: string, time: string) => `${time} والا ${amount} مٹاؤ`,
    done: 'ہو گیا',
  },

  settings: {
    title: 'سیٹنگز',
    sectionGoal: 'روزانہ ہدف',
    sectionUnits: 'یونٹ',
    sectionSchedule: 'اوقات',
    sectionCups: 'کپ',
    sectionReminders: 'یاد دہانیاں',
    sectionAbout: 'معلومات',
    suggested: 'تجویز کردہ',
    useSuggested: 'تجویز کردہ لو',
    useSuggestedA11y: 'تجویز کردہ ہدف استعمال کرو',
    goalLabel: 'روزانہ ہدف (ml / L)',
    goalA11y: 'روزانہ ہدف ملی لیٹر میں',
    goalRange: (min: string, max: string) =>
      `${min} سے ${max} ml کے درمیان ہدف لکھو`,
    unitsNote: 'صرف مقدار دکھانے کا طریقہ بدلتا ہے۔ سب کچھ ml میں محفوظ رہتا ہے۔',
    presetSizes: 'کپ کے سائز (ml)',
    cupA11y: (index: number) => `کپ ${index} کا سائز ملی لیٹر میں`,
    presetSizesOz: 'کپ کے سائز (oz)',
    cupA11yOz: (index: number) => `کپ ${index} کا سائز اونس میں`,
    defaultCup: 'ڈیفالٹ کپ',
    defaultCupA11y: (amount: string) => `ڈیفالٹ کپ ${amount}`,
    cupNote: 'یاد دہانی پر فوری اندراج کا بٹن دبانے سے یہی مقدار درج ہوتی ہے۔',
    bottleLabel: (units: string) => `میری بوتل (${units})`,
    bottleA11y: (unitName: string) => `تمہاری بوتل کا سائز ${unitName} میں`,
    bottleNote: '«آج» ٹیب پر آدھی یا پوری بوتل درج کرو۔ کپ استعمال کرنے کے لیے اسے خالی چھوڑ دو۔',
    reminders: 'یاد دہانیاں',
    health: 'Apple Health',
    healthNote: 'درج کیا گیا پانی Apple Health میں محفوظ ہوتا ہے۔ Sip کبھی تمہارا صحت کا ڈیٹا نہیں پڑھتا۔',
    healthDenied: '«Health» ایپ میں Sip کو اجازت دو: Sharing → Apps → Sip۔',
    quietMode: 'خاموش موڈ',
    quietNote: (time: string) => `${time} بجے صرف ایک یاد دہانی، وہ بھی تب جب آدھا ہدف بھی پورا نہ ہوا ہو۔`,
    enableInIosSettings: 'iOS کی سیٹنگز میں اطلاعات آن کرو',
    version: (version: string) => `ورژن ${version}`,
    privacyNote: 'تمہارے مشروبات اور سیٹنگز اسی ڈیوائس پر رہتی ہیں۔ صرف استعمال کی گمنام گنتی بھیجی جاتی ہے۔',
    rate: 'Sip کو ریٹ کرو',
    rateA11y: 'App Store پر Sip کو ریٹ کرو',
  },

  fields: {
    weightLabel: 'تمہارا وزن (kg)',
    weightA11y: 'تمہارا وزن کلوگرام میں',
    weightLabelLb: 'تمہارا وزن (lb)',
    weightA11yLb: 'تمہارا وزن پاؤنڈ میں',
    activityLabel: 'سرگرمی',
    sedentary: 'کم',
    moderate: 'درمیانی',
    active: 'زیادہ',
    wakeLabel: 'جاگنے کا وقت تقریباً',
    sleepLabel: 'سونے کا وقت تقریباً',
    wakeA11y: (time: string) => `${time} بجے جاگنا`,
    sleepA11y: (time: string) => `${time} بجے سونا`,
    showMl: 'مقدار ملی لیٹر میں دکھاؤ',
    showOz: 'مقدار اونس میں دکھاؤ',
    unitNameMl: 'ملی لیٹر',
    unitNameOz: 'اونس',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `${amount} باقی`,
    done: 'ہدف پورا',
  },

  notice: {
    paceTitle: 'ذرا آہستہ',
    paceBody: (limit: string) =>
      `پچھلے ایک گھنٹے میں یہ ${limit} سے زیادہ ہو گیا۔ گردے ایک گھنٹے میں تقریباً اتنا ہی خارج کر پاتے ہیں، اور اس سے تیز پینے سے خون میں سوڈیم پتلا ہو جاتا ہے۔ ایک دم غٹاغٹ پینے سے بہتر ہے کہ آرام سے گھونٹ گھونٹ پیو۔`,
    paceTail: 'سر میں درد، متلی یا دماغ دھندلا سا لگ رہا ہے؟ ڈاکٹر سے بات کرو۔',
    dailyTitle: 'آج تو بہت ہو گیا',
    dailyBody: (total: string, low: string, high: string) =>
      `آج ${total} سے زیادہ درج ہو چکا ہے۔ زیادہ تر رہنمائی روزانہ ${low} سے ${high} بتاتی ہے، کھانے سمیت — اگر بہت پسینہ آیا ہو تو اس سے زیادہ بھی ٹھیک ہے۔ اب سے پیاس کے حساب سے پیو۔`,
    learnMore: 'یہ کیوں ضروری ہے',
    learnMoreA11y: 'یہ کیوں ضروری ہے — ویب پیج کھلے گا',
  },

  notifications: {
    quickLog: (amount: string) => `${amount} درج کرو`,
    snooze: 'ابھی نہیں (1 گھنٹہ)',
    messages: [
      ['پانی کا وقت 💧', 'ابھی ایک گلاس، اور تم ٹریک پر۔'],
      ['پانی پیا؟', 'ایک گھونٹ لو، جسم شکریہ کہے گا۔'],
      ['پانی بریک', 'چھوٹے گھونٹ، بڑا فرق۔'],
      ['پیاس لگی؟', 'اس وقت ایک گلاس پانی مزہ دے گا۔'],
      ['ایسے ہی چلتے رہو', 'آج کا ہدف تمہاری سوچ سے زیادہ قریب ہے۔'],
      ['Sip کی یاد دہانی', 'ایک لمحہ نکالو — تھوڑا پانی پی لو۔'],
      ['پانی کا ٹائم', 'ابھی ایک گلاس، بعد میں کمی پوری کرنے سے بہتر۔'],
      ['تازہ دم رہو', 'تھوڑا سا پانی، بڑا اثر۔'],
    ] as Array<[string, string]>,
    softMessages: [
      ['بعد میں پوچھیں گے', 'جب فرصت ملے، ایک گلاس پانی۔'],
      ['کوئی جلدی نہیں', 'جب دل چاہے پی لینا۔ ہم تنگ نہیں کریں گے۔'],
      ['ہم یہیں ہیں', 'تھوڑا پانی، جب بھی تم تیار ہو۔'],
      ['ہلکی سی یاد', 'مصروف دن ہے؟ ہم یاد دہانیاں کم کر دیں گے۔'],
    ] as Array<[string, string]>,
  },
};
