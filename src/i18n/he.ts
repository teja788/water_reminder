import type { Strings } from './en';

// Hebrew: gender-neutral like memory_chess he.ts — instructions in the plural
// imperative (הקישו, הזינו), buttons a noun or infinitive (ביטול, רישום).
// iOS terms as Apple's Hebrew UI shows them: מסך הבית, עריכה, וידג׳ט, הגדרות.
// Days: one and two are words of their own (יום אחד, יומיים).
const days = (n: number) => (n === 1 ? 'יום אחד' : n === 2 ? 'יומיים' : `${n} ימים`);

export const he: Strings = {
  tabs: {
    today: 'היום',
    history: 'היסטוריה',
    settings: 'הגדרות',
  },

  home: {
    remindersOff: 'התזכורות כבויות',
    doneForToday: 'סיימנו להיום — אין עוד תזכורות',
    nextReminder: (time: string) => `התזכורת הבאה בסביבות ${time}`,
    noneTonight: 'אין עוד תזכורות הלילה — נחזור מחר',
    widgetTipTitle: 'רישום ישר ממסך הבית',
    widgetTipBody: 'געו והחזיקו במסך הבית, הקישו על "עריכה" או על +, ואז הוסיפו את הווידג׳ט של Sip.',
    widgetTipDismiss: 'הבנתי',
    todayList: 'המשקאות של היום',
    quietTitle: 'בניתם את ההרגל',
    quietBody: (time: string) =>
      `אתם מגיעים ליעד ברוב הימים. אפשר להעביר את Sip למצב שקט: בדיקה אחת בשעה ${time}, רק אם עוד לא הגעתם לחצי מהיעד.`,
    quietYes: 'מעבר למצב שקט',
    quietNo: 'להשאיר תזכורות',
    bottles: (done: string, total: string) => `${done} מתוך ${total} בקבוקים`,
  },

  bottle: {
    goalReached: 'היעד הושג! 🎉',
    ofGoal: (goal: string) => `מתוך ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} מתוך ${goal}`,
    paceA11y: (percent: string) => `בקצב קבוע הייתם עכשיו בסביבות ${percent}`,
  },

  log: {
    custom: 'אחר…',
    undoLast: 'ביטול האחרון',
    customTitle: 'כמות מותאמת אישית',
    cancel: 'ביטול',
    submit: 'רישום',
    amountInMl: 'כמות במיליליטרים',
    amountInOz: 'כמות באונקיות',
    logAmountA11y: (amount: string) => `רישום ${amount}`,
    customA11y: 'רישום כמות מותאמת אישית',
    undoA11y: 'ביטול המשקה האחרון',
    closeCustomA11y: 'סגירת הכמות המותאמת אישית',
    submitA11y: 'רישום הכמות המותאמת אישית',
  },

  history: {
    title: 'היסטוריה',
    streak: (n: number) => `🔥 רצף של ${days(n)}`,
    noStreak: 'מתחילים רצף היום',
    sectionWeek: '7 הימים האחרונים',
    sectionAll: 'כל ההיסטוריה',
    emptyWeek: 'לא נרשמו משקאות השבוע',
    emptyAll: 'עוד לא נרשם כלום. הימים שלכם יופיעו כאן.',
    legend: (goal: string) => `ירוק = עמידה ביעד היומי של ${goal}`,
    showEarlier: (hidden: number) => `הצגת ימים קודמים (${hidden})`,
    showEarlierA11y: (hidden: number) => `הצגת ימים קודמים, עוד ${days(hidden)}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', היום' : ''}: ${amount}${met ? ', היעד הושג' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', היעד הושג' : ''}`,
    weekCount: (met: number) => `היעד הושג ב־${met} מתוך 7 הימים האחרונים`,
    restKept: 'יום אחד שמפספסים בשבוע לא שובר את הרצף',
    section30: '30 הימים האחרונים',
    restLegend: 'יום מוקף בטבעת = יום מנוחה, הרצף נשמר',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, יום מנוחה, הרצף נשמר`,
    openDayHint: 'מציג את המשקאות של היום הזה',
  },

  onboarding: {
    title: 'בואו נקבע את היעד היומי',
    subtitle: 'כמה פרטים, ואפשר להתחיל לשתות.',
    suggestedGoal: 'יעד יומי מוצע',
    changeBelow: 'אפשר לשנות אותו למטה, אם מעדיפים יעד משלכם.',
    enterWeight: 'הזינו משקל כדי לקבל הצעה.',
    goalLabel: (units: string) => `יעד יומי (${units})`,
    goalA11y: (unitName: string) => `יעד יומי ב${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `הזינו יעד בין ${min} ל-${max} ${units}`,
    unitsLabel: 'יחידות',
    start: 'מתחילים',
    permissionNote: 'נבקש הרשאה לשלוח התראות, כדי שהתזכורות יגיעו אליכם.',
  },

  day: {
    empty: 'לא נרשם כלום ביום הזה.',
    add: 'הוספת משקה',
    addA11y: (amount: string) => `הוספת ${amount} ליום הזה`,
    deleteA11y: (amount: string, time: string) => `מחיקת ${amount} מהשעה ${time}`,
    done: 'סיום',
  },

  settings: {
    title: 'הגדרות',
    sectionGoal: 'יעד יומי',
    sectionUnits: 'יחידות',
    sectionSchedule: 'לוח זמנים',
    sectionCups: 'כוסות',
    sectionReminders: 'תזכורות',
    sectionAbout: 'אודות',
    suggested: 'מוצע',
    useSuggested: 'להשתמש בהצעה',
    useSuggestedA11y: 'שימוש ביעד המוצע',
    goalLabel: 'יעד יומי (ml / L)',
    goalA11y: 'יעד יומי במיליליטרים',
    goalRange: (min: string, max: string) =>
      `הזינו יעד בין ${min} ל-${max} ml`,
    unitsNote: 'משנה רק את התצוגה. הכול נשמר ב-ml.',
    presetSizes: 'גדלי כוסות (ml)',
    cupA11y: (index: number) => `גודל כוס ${index} במיליליטרים`,
    presetSizesOz: 'גדלי כוסות (oz)',
    cupA11yOz: (index: number) => `גודל כוס ${index} באונקיות`,
    defaultCup: 'כוס ברירת מחדל',
    defaultCupA11y: (amount: string) => `כוס ברירת מחדל ${amount}`,
    cupNote: 'נרשמת בהקשה על כפתור הרישום המהיר בתזכורת.',
    bottleLabel: (units: string) => `הבקבוק שלי (${units})`,
    bottleA11y: (unitName: string) => `גודל הבקבוק ב${unitName}`,
    bottleNote: 'אפשר לרשום חצי בקבוק או בקבוק שלם במסך היום. השאירו ריק כדי להשתמש בכוסות.',
    reminders: 'תזכורות',
    health: 'בריאות',
    healthNote: 'שומר באפליקציה בריאות את המים שאתם מתעדים. Sip אף פעם לא קורא את נתוני הבריאות שלכם.',
    healthDenied: 'אפשרו את Sip באפליקציה בריאות: שיתוף ← אפליקציות ← Sip.',
    quietMode: 'מצב שקט',
    quietNote: (time: string) => `בדיקה אחת בשעה ${time}, רק אם עוד לא הגעתם לחצי מהיעד.`,
    enableInIosSettings: 'הפעלת התראות בהגדרות של iOS',
    version: (version: string) => `גרסה ${version}`,
    privacyNote: 'המשקאות וההגדרות שלכם נשארים במכשיר הזה. נשלחות רק ספירות שימוש אנונימיות.',
    rate: 'דירוג Sip',
    rateA11y: 'דירוג Sip ב-App Store',
  },

  fields: {
    weightLabel: 'משקל (kg)',
    weightA11y: 'משקל בקילוגרמים',
    weightLabelLb: 'משקל (lb)',
    weightA11yLb: 'משקל בליברות',
    activityLabel: 'רמת פעילות',
    sedentary: 'נמוכה',
    moderate: 'בינונית',
    active: 'גבוהה',
    wakeLabel: 'קמים בסביבות',
    sleepLabel: 'הולכים לישון בסביבות',
    wakeA11y: (time: string) => `קימה בשעה ${time}`,
    sleepA11y: (time: string) => `שינה בשעה ${time}`,
    showMl: 'הצגת כמויות במיליליטרים',
    showOz: 'הצגת כמויות באונקיות',
    unitNameMl: 'מיליליטרים',
    unitNameOz: 'אונקיות',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `עוד ${amount}`,
    done: 'היעד הושג',
  },

  notice: {
    paceTitle: 'קצת יותר לאט',
    paceBody: (limit: string) =>
      `זה יותר מ-${limit} בשעה האחרונה. הכליות מפנות רק בערך כמות כזו בשעה, ושתייה מהירה יותר מדללת את הנתרן בדם. עדיף ללגום בקצב קבוע מאשר לשתות הכול בבת אחת.`,
    paceTail: 'כאב ראש, בחילה או תחושת ערפול? דברו עם רופא.',
    dailyTitle: 'יום של הרבה מים',
    dailyBody: (total: string, low: string, high: string) =>
      `נרשמו היום יותר מ-${total}. רוב ההמלצות נעות בין ${low} ל-${high} ביום, כולל מה שמגיע מהאוכל — ואם הזעתם הרבה, אפשר יותר. מכאן והלאה, תנו לצמא להוביל.`,
    learnMore: 'למה זה חשוב',
    learnMoreA11y: 'למה זה חשוב — נפתח דף אינטרנט',
  },

  notifications: {
    quickLog: (amount: string) => `רישום ${amount}`,
    snooze: 'לא עכשיו (שעה)',
    messages: [
      ['הגיע הזמן למים 💧', 'כוס אחת עכשיו, ואתם בכיוון הנכון.'],
      ['בדיקת שתייה', 'הגוף יגיד תודה על כל לגימה.'],
      ['הפסקת מים', 'לגימות קטנות, הבדל גדול.'],
      ['צמאים?', 'כוס מים נשמעת רעיון טוב בדיוק עכשיו.'],
      ['ממשיכים לזרום', 'היעד של היום קרוב יותר ממה שנדמה.'],
      ['תזכורת מ-Sip', 'קחו רגע ושתו קצת מים.'],
      ['שעת מים', 'כוס עכשיו עדיפה על השלמה אחר כך.'],
      ['נשארים רעננים', 'קצת מים עושים הרבה.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['נבדוק שוב אחר כך', 'כשיהיה לכם רגע, כוס מים.'],
      ['אין לחץ', 'שתו מתי שנוח לכם. אנחנו נהיה בשקט.'],
      ['עדיין כאן', 'קצת מים, מתי שתרצו.'],
      ['תזכורת עדינה', 'יום עמוס? נרווח את התזכורות.'],
    ] as Array<[string, string]>,
  },
};
