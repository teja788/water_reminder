import type { Strings } from './en';

// Arabic: simple Modern Standard Arabic, addressing the user in the masculine
// singular (like memory_chess ar.ts). iOS terms as Apple's Arabic UI shows
// them: الشاشة الرئيسية، تعديل، أداة، الإعدادات.
// Days: one and two are words of their own (يوم واحد، يومان), 3–10 take the
// plural (أيام), 11–99 the accusative singular (يومًا), 0 and 100+ the singular.
const days = (n: number) => {
  if (n === 1) return 'يوم واحد';
  if (n === 2) return 'يومان';
  const m = n % 100;
  if (m >= 3 && m <= 10) return `${n} أيام`;
  if (m >= 11) return `${n} يومًا`;
  return `${n} يوم`;
};

export const ar: Strings = {
  tabs: {
    today: 'اليوم',
    history: 'السجل',
    settings: 'الإعدادات',
  },

  home: {
    remindersOff: 'التذكيرات متوقفة',
    doneForToday: 'انتهيت لهذا اليوم — لا مزيد من التذكيرات',
    nextReminder: (time: string) => `التذكير التالي نحو الساعة ${time}`,
    noneTonight: 'لا مزيد من التذكيرات الليلة — نعود غدًا',
    widgetTipTitle: 'سجّل من الشاشة الرئيسية',
    widgetTipBody: 'المس الشاشة الرئيسية مطولًا، واضغط على «تعديل» أو +، ثم أضف أداة Sip.',
    widgetTipDismiss: 'حسنًا',
    todayList: 'مشروبات اليوم',
    quietTitle: 'لقد اكتسبت العادة',
    quietBody: (time: string) =>
      `تصل إلى هدفك في معظم الأيام. يمكن أن يصبح Sip هادئًا: تذكير واحد فقط الساعة ${time}، وذلك إذا لم تبلغ نصف هدفك بعد.`,
    quietYes: 'الوضع الهادئ',
    quietNo: 'أبقِ التذكيرات',
    bottles: (done: string, total: string) => `الزجاجات: ${done} من ${total}`,
  },

  bottle: {
    goalReached: 'وصلت إلى هدفك! 🎉',
    ofGoal: (goal: string) => `من ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} من ${goal}`,
    paceA11y: (percent: string) => `بوتيرة ثابتة، كنت ستكون الآن قرابة ${percent}`,
  },

  log: {
    custom: 'كمية أخرى…',
    undoLast: 'تراجع',
    customTitle: 'كمية مخصصة',
    cancel: 'إلغاء',
    submit: 'تسجيل',
    amountInMl: 'الكمية بالمليلتر',
    amountInOz: 'الكمية بالأونصة',
    logAmountA11y: (amount: string) => `تسجيل ${amount}`,
    customA11y: 'تسجيل كمية مخصصة',
    undoA11y: 'التراجع عن آخر مشروب',
    closeCustomA11y: 'إغلاق الكمية المخصصة',
    submitA11y: 'تسجيل الكمية المخصصة',
  },

  history: {
    title: 'السجل',
    streak: (n: number) => `🔥 ${days(n)} على التوالي`,
    noStreak: 'ابدأ سلسلتك اليوم',
    sectionWeek: 'آخر 7 أيام',
    sectionAll: 'السجل كاملًا',
    emptyWeek: 'لم تسجّل أي مشروب هذا الأسبوع',
    emptyAll: 'لا شيء مسجّل بعد. ستظهر أيامك هنا.',
    legend: (goal: string) => `الأخضر = بلوغ الهدف اليومي ${goal}`,
    showEarlier: (hidden: number) => `عرض الأيام السابقة (${hidden})`,
    showEarlierA11y: (hidden: number) => `عرض الأيام السابقة، وعددها ${hidden}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? '، اليوم' : ''}: ${amount}${met ? '، تحقق الهدف' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? '، تحقق الهدف' : ''}`,
    weekCount: (met: number) => `تحقق الهدف في ${met} من آخر 7 أيام`,
    restKept: 'يوم فائت واحد في الأسبوع لا يقطع سلسلتك',
    section30: 'آخر 30 يومًا',
    restLegend: 'اليوم المحاط بدائرة = يوم راحة، والسلسلة مستمرة',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}، يوم راحة، والسلسلة مستمرة`,
    openDayHint: 'يعرض مشروبات هذا اليوم',
  },

  onboarding: {
    title: 'لنحدد هدفك اليومي',
    subtitle: 'بعض التفاصيل وتصبح جاهزًا للشرب.',
    suggestedGoal: 'الهدف اليومي المقترح',
    changeBelow: 'غيّره بالأسفل إن كنت تفضّل هدفًا خاصًا بك.',
    enterWeight: 'أدخل وزنك لترى اقتراحًا.',
    goalLabel: (units: string) => `الهدف اليومي (${units})`,
    goalA11y: (unitName: string) => `الهدف اليومي بوحدة ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `أدخل هدفًا بين ${min} و${max} ${units}`,
    unitsLabel: 'الوحدات',
    start: 'ابدأ',
    permissionNote: 'سنطلب إذنك بإرسال الإشعارات لكي تصلك التذكيرات.',
  },

  day: {
    empty: 'لم تسجّل شيئًا في هذا اليوم.',
    add: 'إضافة مشروب',
    addA11y: (amount: string) => `إضافة ${amount} إلى هذا اليوم`,
    deleteA11y: (amount: string, time: string) => `حذف ${amount} المسجّل الساعة ${time}`,
    done: 'تم',
  },

  settings: {
    title: 'الإعدادات',
    sectionGoal: 'الهدف اليومي',
    sectionUnits: 'الوحدات',
    sectionSchedule: 'المواعيد',
    sectionCups: 'الأكواب',
    sectionReminders: 'التذكيرات',
    sectionAbout: 'حول',
    suggested: 'المقترح',
    useSuggested: 'استخدم المقترح',
    useSuggestedA11y: 'استخدم الهدف المقترح',
    goalLabel: 'الهدف اليومي (ml / L)',
    goalA11y: 'الهدف اليومي بالمليلتر',
    goalRange: (min: string, max: string) =>
      `أدخل هدفًا بين ${min} و${max} ml`,
    unitsNote: 'يغيّر طريقة عرض الكميات فقط. كل شيء يُحفظ بوحدة ml.',
    presetSizes: 'أحجام الأكواب (ml)',
    cupA11y: (index: number) => `حجم الكوب ${index} بالمليلتر`,
    presetSizesOz: 'أحجام الأكواب (oz)',
    cupA11yOz: (index: number) => `حجم الكوب ${index} بالأونصة`,
    defaultCup: 'الكوب الافتراضي',
    defaultCupA11y: (amount: string) => `الكوب الافتراضي ${amount}`,
    cupNote: 'يُسجَّل عند الضغط على زر التسجيل السريع في التذكير.',
    bottleLabel: (units: string) => `زجاجتي (${units})`,
    bottleA11y: (unitName: string) => `حجم زجاجتك بوحدة ${unitName}`,
    bottleNote: 'سجّل نصف زجاجة أو زجاجة كاملة من «اليوم». اتركه فارغًا لاستخدام الأكواب.',
    reminders: 'التذكيرات',
    health: 'صحتي',
    healthNote: 'يحفظ الماء الذي تسجّله في تطبيق صحتي. لا يقرأ Sip بياناتك الصحية أبدًا.',
    healthDenied: 'اسمح لـ Sip في تطبيق صحتي: المشاركة ← التطبيقات ← Sip.',
    quietMode: 'الوضع الهادئ',
    quietNote: (time: string) => `تذكير واحد فقط الساعة ${time}، وذلك إذا لم تبلغ نصف هدفك بعد.`,
    enableInIosSettings: 'فعّل الإشعارات من إعدادات iOS',
    version: (version: string) => `الإصدار ${version}`,
    privacyNote: 'مشروباتك وإعداداتك تبقى على هذا الجهاز. لا يُرسَل سوى إحصاءات استخدام مجهولة الهوية.',
    rate: 'قيّم Sip',
    rateA11y: 'قيّم Sip في App Store',
  },

  fields: {
    weightLabel: 'وزنك (kg)',
    weightA11y: 'وزنك بالكيلوغرام',
    weightLabelLb: 'وزنك (lb)',
    weightA11yLb: 'وزنك بالرطل',
    activityLabel: 'مستوى النشاط',
    sedentary: 'قليل',
    moderate: 'متوسط',
    active: 'عالٍ',
    wakeLabel: 'أستيقظ نحو الساعة',
    sleepLabel: 'أنام نحو الساعة',
    wakeA11y: (time: string) => `الاستيقاظ الساعة ${time}`,
    sleepA11y: (time: string) => `النوم الساعة ${time}`,
    showMl: 'عرض الكميات بالمليلتر',
    showOz: 'عرض الكميات بالأونصة',
    unitNameMl: 'المليلتر',
    unitNameOz: 'الأونصة',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `بقي ${amount}`,
    done: 'تم بلوغ الهدف',
  },

  notice: {
    paceTitle: 'تمهّل قليلًا',
    paceBody: (limit: string) =>
      `هذا أكثر من ${limit} خلال الساعة الماضية. لا تستطيع الكليتان التخلص إلا من نحو هذه الكمية في الساعة، والشرب أسرع من ذلك يخفّف الصوديوم في دمك. الشرب برشفات منتظمة أرفق بجسمك من الجرعات الكبيرة.`,
    paceTail: 'هل تشعر بصداع أو غثيان أو تشوّش؟ تحدّث إلى طبيب.',
    dailyTitle: 'يوم حافل بالماء',
    dailyBody: (total: string, low: string, high: string) =>
      `سجّلت اليوم أكثر من ${total}. معظم التوصيات تتراوح بين ${low} و${high} يوميًا، بما في ذلك ما يأتي من الطعام — ولا بأس بأكثر من ذلك إن كنت قد تعرّقت كثيرًا. من الآن، دع العطش يرشدك.`,
    learnMore: 'لماذا يهم هذا',
    learnMoreA11y: 'لماذا يهم هذا — يفتح صفحة ويب',
  },

  notifications: {
    quickLog: (amount: string) => `تسجيل ${amount}`,
    snooze: 'ليس الآن (ساعة)',
    messages: [
      ['وقت الماء 💧', 'كوب سريع الآن يبقيك على المسار.'],
      ['هل شربت ماءً؟', 'جسمك سيشكرك على رشفة.'],
      ['استراحة ماء', 'رشفات صغيرة، فرق كبير.'],
      ['عطشت؟', 'كوب ماء فكرة رائعة الآن.'],
      ['استمر', 'أنت أقرب إلى هدف اليوم مما تظن.'],
      ['تذكير من Sip', 'خذ لحظة واشرب قليلًا من الماء.'],
      ['حان وقت الماء', 'كوب الآن أسهل من التعويض لاحقًا.'],
      ['ابقَ منتعشًا', 'قليل من الماء يصنع فرقًا كبيرًا.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['نطمئن عليك لاحقًا', 'متى سنحت لك لحظة، كوب ماء.'],
      ['لا عجلة', 'اشرب متى ناسبك. لن نزعجك.'],
      ['ما زلنا هنا', 'قليل من الماء، متى كنت مستعدًا.'],
      ['تذكير لطيف', 'يوم مزدحم؟ سنباعد بين التذكيرات.'],
    ] as Array<[string, string]>,
  },
};
