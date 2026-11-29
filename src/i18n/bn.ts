import type { Strings } from './en';

/**
 * Bangla, polite (আপনি). Water is জল (West Bengal usage, as the app targets
 * India). Everyday loan words stay as Indian apps use them (রিমাইন্ডার,
 * উইজেট, সেটিংস). A "cup" is a গ্লাস, as in hi.
 */
export const bn: Strings = {
  tabs: {
    today: 'আজ',
    history: 'ইতিহাস',
    settings: 'সেটিংস',
  },

  home: {
    remindersOff: 'রিমাইন্ডার বন্ধ আছে',
    doneForToday: 'আজকের লক্ষ্য পূরণ — আর কোনো রিমাইন্ডার নয়',
    nextReminder: (time: string) => `পরের রিমাইন্ডার ${time} নাগাদ`,
    noneTonight: 'আজ রাতে আর রিমাইন্ডার নেই — আবার কাল',
    widgetTipTitle: 'হোম স্ক্রিন থেকেই যোগ করুন',
    widgetTipBody: 'হোম স্ক্রিন টাচ করে ধরে রাখুন, “সম্পাদনা করুন” বা +-এ ট্যাপ করুন, তারপর Sip উইজেট যোগ করুন।',
    widgetTipDismiss: 'বুঝেছি',
    todayList: 'আজকের জল',
    quietTitle: 'অভ্যাসটা তৈরি হয়ে গেছে',
    quietBody: (time: string) =>
      `বেশিরভাগ দিনই আপনার লক্ষ্য পূরণ হয়। Sip এখন চুপ থাকতে পারে: ${time}-এ শুধু একটা রিমাইন্ডার, তাও যদি অর্ধেক লক্ষ্যও পূরণ না হয়ে থাকে।`,
    quietYes: 'শান্ত মোড চালু করুন',
    quietNo: 'রিমাইন্ডার থাকুক',
    bottles: (done: string, total: string) => `${total}-এর মধ্যে ${done} বোতল`,
  },

  bottle: {
    goalReached: 'লক্ষ্য পূরণ! 🎉',
    ofGoal: (goal: string) => `${goal}-এর মধ্যে`,
    progressA11y: (total: string, goal: string) => `${goal}-এর মধ্যে ${total}`,
    paceA11y: (percent: string) => `একই গতিতে চললে এতক্ষণে প্রায় ${percent} হত`,
  },

  log: {
    custom: 'অন্য পরিমাণ…',
    undoLast: 'শেষেরটা মুছুন',
    customTitle: 'নিজের পরিমাণ',
    cancel: 'বাতিল',
    submit: 'যোগ করুন',
    amountInMl: 'পরিমাণ মিলিলিটারে',
    amountInOz: 'পরিমাণ আউন্সে',
    logAmountA11y: (amount: string) => `${amount} যোগ করুন`,
    customA11y: 'নিজের পরিমাণ যোগ করুন',
    undoA11y: 'শেষ যোগ করা জল মুছুন',
    closeCustomA11y: 'পরিমাণ লেখার প্যানেল বন্ধ করুন',
    submitA11y: 'নিজের পরিমাণ যোগ করুন',
  },

  history: {
    title: 'ইতিহাস',
    streak: (days: number) => `🔥 টানা ${days} দিন`,
    noStreak: 'আজ থেকেই টানা চলা শুরু করুন',
    sectionWeek: 'গত 7 দিন',
    sectionAll: 'সম্পূর্ণ ইতিহাস',
    emptyWeek: 'এই সপ্তাহে কিছু যোগ করা হয়নি',
    emptyAll: 'এখনও কিছু যোগ করা হয়নি। আপনার দিনগুলো এখানে দেখা যাবে।',
    legend: (goal: string) => `সবুজ = দৈনিক লক্ষ্য ${goal} পূরণ`,
    showEarlier: (hidden: number) => `আগের দিনগুলো দেখান (${hidden})`,
    showEarlierA11y: (hidden: number) => `আগের আরও ${hidden} দিন দেখান`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', আজ' : ''}: ${amount}${met ? ', লক্ষ্য পূরণ' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', লক্ষ্য পূরণ' : ''}`,
    weekCount: (met: number) => `গত 7 দিনের মধ্যে ${met} দিন লক্ষ্য পূরণ`,
    restKept: 'সপ্তাহে একটা দিন বাদ গেলেও আপনার টানা চলা বজায় থাকে',
    section30: 'গত 30 দিন',
    restLegend: 'বৃত্ত দেওয়া দিন = বিশ্রামের দিন, টানা চলা বজায়',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, বিশ্রামের দিন, টানা চলা বজায়`,
    openDayHint: 'এই দিনে খাওয়া জলের তালিকা দেখায়',
  },

  onboarding: {
    title: 'চলুন, আপনার দৈনিক লক্ষ্য ঠিক করি',
    subtitle: 'কয়েকটা তথ্য দিন, তারপরই শুরু।',
    suggestedGoal: 'প্রস্তাবিত দৈনিক লক্ষ্য',
    changeBelow: 'চাইলে নিচে নিজের লক্ষ্য বদলে নিন।',
    enterWeight: 'প্রস্তাব দেখতে আপনার ওজন লিখুন।',
    goalLabel: (units: string) => `দৈনিক লক্ষ্য (${units})`,
    goalA11y: (unitName: string) => `দৈনিক লক্ষ্য, ${unitName}-এ`,
    goalRange: (min: string, max: string, units: string) =>
      `${min} থেকে ${max} ${units}-এর মধ্যে লক্ষ্য লিখুন`,
    unitsLabel: 'একক',
    start: 'শুরু করুন',
    permissionNote: 'রিমাইন্ডার যাতে আপনার কাছে পৌঁছায়, তাই আমরা নোটিফিকেশনের অনুমতি চাইব।',
  },

  day: {
    empty: 'এই দিনে কিছু যোগ করা হয়নি।',
    add: 'জল যোগ করুন',
    addA11y: (amount: string) => `এই দিনে ${amount} যোগ করুন`,
    deleteA11y: (amount: string, time: string) => `${time}-এর ${amount} মুছুন`,
    done: 'হয়ে গেছে',
  },

  settings: {
    title: 'সেটিংস',
    sectionGoal: 'দৈনিক লক্ষ্য',
    sectionUnits: 'একক',
    sectionSchedule: 'সময়সূচি',
    sectionCups: 'গ্লাস',
    sectionReminders: 'রিমাইন্ডার',
    sectionAbout: 'অ্যাপ সম্পর্কে',
    suggested: 'প্রস্তাবিত',
    useSuggested: 'প্রস্তাবিতটি নিন',
    useSuggestedA11y: 'প্রস্তাবিত লক্ষ্য নিন',
    goalLabel: 'দৈনিক লক্ষ্য (ml / L)',
    goalA11y: 'দৈনিক লক্ষ্য, মিলিলিটারে',
    goalRange: (min: string, max: string) => `${min} থেকে ${max} ml-এর মধ্যে লক্ষ্য লিখুন`,
    unitsNote: 'শুধু পরিমাণ দেখানোর ধরন বদলায়। সবকিছু ml-এ সংরক্ষিত থাকে।',
    presetSizes: 'গ্লাসের মাপ (ml)',
    cupA11y: (index: number) => `গ্লাস ${index}-এর মাপ, মিলিলিটারে`,
    presetSizesOz: 'গ্লাসের মাপ (oz)',
    cupA11yOz: (index: number) => `গ্লাস ${index}-এর মাপ, আউন্সে`,
    defaultCup: 'ডিফল্ট গ্লাস',
    defaultCupA11y: (amount: string) => `ডিফল্ট গ্লাস: ${amount}`,
    cupNote: 'রিমাইন্ডারে দ্রুত যোগ করার বোতাম চাপলে এই পরিমাণ যোগ হয়।',
    bottleLabel: (units: string) => `আমার বোতল (${units})`,
    bottleA11y: (unitName: string) => `আপনার বোতলের মাপ ${unitName}-এ`,
    bottleNote: '“আজ” ট্যাবে আধা বা পুরো বোতল যোগ করুন। গ্লাস ব্যবহার করতে এটি ফাঁকা রাখুন।',
    reminders: 'রিমাইন্ডার',
    health: 'Apple স্বাস্থ্য',
    healthNote: 'আপনি যে জল লগ করেন, তা Apple স্বাস্থ্যে সেভ হয়। Sip কখনও আপনার স্বাস্থ্য ডেটা পড়ে না।',
    healthDenied: 'স্বাস্থ্য অ্যাপে Sip-কে অনুমতি দিন: শেয়ারিং → অ্যাপ → Sip।',
    quietMode: 'শান্ত মোড',
    quietNote: (time: string) => `${time}-এ শুধু একটা রিমাইন্ডার, তাও যদি অর্ধেক লক্ষ্যও পূরণ না হয়ে থাকে।`,
    enableInIosSettings: 'iOS সেটিংসে নোটিফিকেশন চালু করুন',
    version: (version: string) => `ভার্সন ${version}`,
    privacyNote: 'আপনার রেকর্ড আর সেটিংস এই ডিভাইসেই থাকে। শুধু ব্যবহারের বেনামি পরিসংখ্যান পাঠানো হয়।',
    rate: 'Sip-কে রেটিং দিন',
    rateA11y: 'App Store-এ Sip-কে রেটিং দিন',
  },

  fields: {
    weightLabel: 'আপনার ওজন (kg)',
    weightA11y: 'আপনার ওজন, কিলোগ্রামে',
    weightLabelLb: 'আপনার ওজন (lb)',
    weightA11yLb: 'আপনার ওজন, পাউন্ডে',
    activityLabel: 'আপনি কতটা সক্রিয়',
    sedentary: 'কম',
    moderate: 'মাঝারি',
    active: 'বেশি',
    wakeLabel: 'সাধারণত ঘুম থেকে ওঠার সময়',
    sleepLabel: 'সাধারণত ঘুমোতে যাওয়ার সময়',
    wakeA11y: (time: string) => `ঘুম থেকে ওঠার সময় ${time}`,
    sleepA11y: (time: string) => `ঘুমোতে যাওয়ার সময় ${time}`,
    showMl: 'পরিমাণ মিলিলিটারে দেখান',
    showOz: 'পরিমাণ আউন্সে দেখান',
    unitNameMl: 'মিলিলিটার',
    unitNameOz: 'আউন্স',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `আর ${amount} বাকি`,
    done: 'লক্ষ্য পূরণ',
  },

  notice: {
    paceTitle: 'একটু ধীরে খান',
    paceBody: (limit: string) =>
      `গত এক ঘণ্টায় ${limit}-এর বেশি হয়ে গেছে। কিডনি এক ঘণ্টায় মোটামুটি এতটুকুই বের করে দিতে পারে, আর এর চেয়ে তাড়াতাড়ি খেলে রক্তে সোডিয়ামের ঘনত্ব কমে যায়। ঢকঢক করে খাওয়ার চেয়ে ধীরে ধীরে চুমুক দেওয়াই ভালো।`,
    paceTail: 'মাথাব্যথা, বমি-বমি ভাব বা মাথা ঘোলাটে লাগছে? ডাক্তারের সঙ্গে কথা বলুন।',
    dailyTitle: 'আজ অনেকটা খাওয়া হয়ে গেছে',
    dailyBody: (total: string, low: string, high: string) =>
      `আজ ${total}-এর বেশি যোগ হয়েছে। বেশিরভাগ নির্দেশিকায় দিনে ${low} থেকে ${high}-এর কথা বলা হয়, খাবার থেকে পাওয়া জলসহ — খুব ঘাম হয়ে থাকলে বেশি হলেও অসুবিধা নেই। এখন থেকে তেষ্টা বুঝে খান।`,
    learnMore: 'কেন এটা জরুরি',
    learnMoreA11y: 'কেন এটা জরুরি — একটি ওয়েব পেজ খুলবে',
  },

  notifications: {
    quickLog: (amount: string) => `${amount} যোগ করুন`,
    snooze: 'এখন না (1 ঘণ্টা)',
    messages: [
      ['জলের সময় 💧', 'এখন এক গ্লাস, আর আপনি ঠিক পথে।'],
      ['জল খেয়েছেন?', 'একটা চুমুক দিন, শরীর ধন্যবাদ দেবে।'],
      ['জল-বিরতি', 'ছোট চুমুক, বড় তফাত।'],
      ['তেষ্টা পেয়েছে?', 'এখন এক গ্লাস জল দারুণ লাগবে।'],
      ['এভাবেই চলুক', 'আজকের লক্ষ্য যতটা ভাবছেন, তার চেয়েও কাছে।'],
      ['Sip রিমাইন্ডার', 'একটু থামুন — খানিকটা জল খেয়ে নিন।'],
      ['গ্লাসটা তুলে নিন', 'এখন এক গ্লাস খেলে পরে আর পুষিয়ে নিতে হবে না।'],
      ['সতেজ থাকুন', 'অল্প একটু জল, অনেকখানি সতেজতা।'],
    ],
    softMessages: [
      ['পরে আবার মনে করাব', 'যখন সময় পাবেন, এক গ্লাস জল।'],
      ['কোনো তাড়া নেই', 'সুবিধামতো খাবেন। আমরা বেশি বিরক্ত করব না।'],
      ['আমরা আছি', 'একটু জল, যখন আপনি প্রস্তুত।'],
      ['আলতো করে মনে করানো', 'ব্যস্ত দিন? রিমাইন্ডারগুলো একটু দূরে দূরে পাঠাব।'],
    ],
  },
};
