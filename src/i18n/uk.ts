import type { Strings } from './en';

// Ukrainian: talks to the user as ти (like memory_chess uk.ts). iOS terms as
// Apple's Ukrainian UI shows them: екран «Початок», «Редагувати», віджет,
// Параметри. Past tense carries gender, so lines about the user stay in the
// present. Apostrophe: ’. Plurals: one (1, 21), few (2–4, 22–24), many (0, 5–20, 25…).
const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};
const days = (n: number) => `${n} ${plural(n, 'день', 'дні', 'днів')}`;

export const uk: Strings = {
  tabs: {
    today: 'Сьогодні',
    history: 'Історія',
    settings: 'Параметри',
  },

  home: {
    remindersOff: 'Нагадування вимкнено',
    doneForToday: 'На сьогодні все — більше жодних нагадувань',
    nextReminder: (time: string) => `Наступне нагадування близько ${time}`,
    noneTonight: 'Сьогодні більше не нагадуватимемо — до завтра',
    widgetTipTitle: 'Записуй просто з екрана «Початок»',
    widgetTipBody: 'Торкнись і утримуй екран «Початок», торкнись «Редагувати» або +, а потім додай віджет Sip.',
    widgetTipDismiss: 'Зрозуміло',
    todayList: 'Випито сьогодні',
    quietTitle: 'Звичка вже сформувалася',
    quietBody: (time: string) =>
      `Ти досягаєш мети майже щодня. Sip може перейти в тихий режим: одна перевірка о ${time} — і лише якщо випито менше половини мети.`,
    quietYes: 'Увімкнути тихий режим',
    quietNo: 'Залишити нагадування',
    bottles: (done: string, total: string) => `Пляшки: ${done} з ${total}`,
  },

  bottle: {
    goalReached: 'Мету досягнуто! 🎉',
    ofGoal: (goal: string) => `з ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} з ${goal}`,
    paceA11y: (percent: string) => `За рівного темпу зараз було б близько ${percent}`,
  },

  log: {
    custom: 'Інше…',
    undoLast: 'Скасувати останнє',
    customTitle: 'Свій об’єм',
    cancel: 'Скасувати',
    submit: 'Додати',
    amountInMl: 'Об’єм у мілілітрах',
    amountInOz: 'Об’єм в унціях',
    logAmountA11y: (amount: string) => `Додати ${amount}`,
    customA11y: 'Додати свій об’єм',
    undoA11y: 'Скасувати останній напій',
    closeCustomA11y: 'Закрити введення свого об’єму',
    submitA11y: 'Додати свій об’єм',
  },

  history: {
    title: 'Історія',
    streak: (n: number) => `🔥 ${days(n)} поспіль`,
    noStreak: 'Почни серію сьогодні',
    sectionWeek: 'ОСТАННІ 7 ДНІВ',
    sectionAll: 'УСЯ ІСТОРІЯ',
    emptyWeek: 'Цього тижня поки нічого',
    emptyAll: 'Поки нічого немає. Тут з’являться твої дні.',
    legend: (goal: string) => `Зелений = денну мету ${goal} досягнуто`,
    showEarlier: (hidden: number) => `Показати попередні дні (${hidden})`,
    showEarlierA11y: (hidden: number) => `Показати попередні дні, ще ${days(hidden)}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', сьогодні' : ''}: ${amount}${met ? ', мету досягнуто' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', мету досягнуто' : ''}`,
    weekCount: (met: number) => `Мету досягнуто в ${met} з останніх 7 днів`,
    restKept: 'Один пропуск на тиждень не перериває серію',
    section30: 'ОСТАННІ 30 ДНІВ',
    restLegend: 'Обведений день = день відпочинку, серію збережено',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, день відпочинку, серію збережено`,
    openDayHint: 'Показує напої за цей день',
  },

  onboarding: {
    title: 'Визначмо твою денну мету',
    subtitle: 'Кілька деталей — і можна пити.',
    suggestedGoal: 'Рекомендована денна мета',
    changeBelow: 'Зміни її нижче, якщо хочеш свою.',
    enterWeight: 'Вкажи вагу, щоб побачити рекомендацію.',
    goalLabel: (units: string) => `Денна мета (${units})`,
    goalA11y: (unitName: string) => `Денна мета в ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Введи мету від ${min} до ${max} ${units}`,
    unitsLabel: 'Одиниці',
    start: 'Почати',
    permissionNote: 'Ми попросимо дозвіл на сповіщення, щоб нагадування до тебе доходили.',
  },

  day: {
    empty: 'Цього дня нічого не записано.',
    add: 'Додати напій',
    addA11y: (amount: string) => `Додати ${amount} до цього дня`,
    deleteA11y: (amount: string, time: string) => `Видалити ${amount} о ${time}`,
    done: 'Готово',
  },

  settings: {
    title: 'Параметри',
    sectionGoal: 'ДЕННА МЕТА',
    sectionUnits: 'ОДИНИЦІ',
    sectionSchedule: 'РОЗКЛАД',
    sectionCups: 'СКЛЯНКИ',
    sectionReminders: 'НАГАДУВАННЯ',
    sectionAbout: 'ПРО ПРОГРАМУ',
    suggested: 'Рекомендована',
    useSuggested: 'Взяти рекомендовану',
    useSuggestedA11y: 'Використати рекомендовану мету',
    goalLabel: 'Денна мета (ml / L)',
    goalA11y: 'Денна мета в мілілітрах',
    goalRange: (min: string, max: string) =>
      `Введи мету від ${min} до ${max} ml`,
    unitsNote: 'Змінює лише відображення. Усе зберігається в ml.',
    presetSizes: 'Розміри склянок (ml)',
    cupA11y: (index: number) => `Об’єм склянки ${index} у мілілітрах`,
    presetSizesOz: 'Розміри склянок (oz)',
    cupA11yOz: (index: number) => `Об’єм склянки ${index} в унціях`,
    defaultCup: 'Типова склянка',
    defaultCupA11y: (amount: string) => `Типова склянка: ${amount}`,
    cupNote: 'Додається, коли торкаєшся кнопки швидкого запису в нагадуванні.',
    bottleLabel: (units: string) => `Моя пляшка (${units})`,
    bottleA11y: (unitName: string) => `Об’єм пляшки в ${unitName}`,
    bottleNote: 'Записуй половину або цілу пляшку на вкладці «Сьогодні». Залиш порожнім, щоб використовувати склянки.',
    reminders: 'Нагадування',
    health: 'Здоровʼя',
    healthNote: 'Зберігає випиту воду в «Здоровʼя». Sip ніколи не читає твої дані про здоровʼя.',
    healthDenied: 'Дозволь Sip у програмі «Здоровʼя»: «Спільний доступ» → «Програми» → Sip.',
    quietMode: 'Тихий режим',
    quietNote: (time: string) => `Одна перевірка о ${time} — і лише якщо випито менше половини мети.`,
    enableInIosSettings: 'Увімкни сповіщення в Параметрах iOS',
    version: (version: string) => `Версія ${version}`,
    privacyNote: 'Твої напої та параметри залишаються на цьому пристрої. Надсилається лише анонімна статистика використання.',
    rate: 'Оцінити Sip',
    rateA11y: 'Оцінити Sip в App Store',
  },

  fields: {
    weightLabel: 'Твоя вага (kg)',
    weightA11y: 'Твоя вага в кілограмах',
    weightLabelLb: 'Твоя вага (lb)',
    weightA11yLb: 'Твоя вага у фунтах',
    activityLabel: 'Активність',
    sedentary: 'Низька',
    moderate: 'Середня',
    active: 'Висока',
    wakeLabel: 'Прокидаюся близько',
    sleepLabel: 'Лягаю спати близько',
    wakeA11y: (time: string) => `Підйом о ${time}`,
    sleepA11y: (time: string) => `Відбій о ${time}`,
    showMl: 'Показувати в мілілітрах',
    showOz: 'Показувати в унціях',
    unitNameMl: 'мілілітрах',
    unitNameOz: 'унціях',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Ще ${amount}`,
    done: 'Мету досягнуто',
  },

  notice: {
    paceTitle: 'Трохи повільніше',
    paceBody: (limit: string) =>
      `Це понад ${limit} за останню годину. Нирки встигають вивести лише приблизно стільки за годину, а якщо пити швидше, натрій у крові розбавляється. Пити потроху й рівномірно краще, ніж залпом.`,
    paceTail: 'Болить голова, нудить чи туман у голові? Звернися до лікаря.',
    dailyTitle: 'Сьогодні багато',
    dailyBody: (total: string, low: string, high: string) =>
      `Сьогодні записано понад ${total}. Більшість рекомендацій — від ${low} до ${high} на день, разом із водою з їжі; більше — нормально, якщо довелося сильно попітніти. Далі орієнтуйся на спрагу.`,
    learnMore: 'Чому це важливо',
    learnMoreA11y: 'Чому це важливо — відкриється вебсторінка',
  },

  notifications: {
    quickLog: (amount: string) => `Додати ${amount}`,
    snooze: 'Не зараз (1 год)',
    messages: [
      ['Час для води 💧', 'Склянка зараз — і ти за планом.'],
      ['Як там із водою?', 'Тіло подякує за ковток.'],
      ['Водна пауза', 'Маленькі ковтки, велика різниця.'],
      ['Хочеш пити?', 'Склянка води зараз буде якраз доречною.'],
      ['Так тримати', 'До сьогоднішньої мети ближче, ніж здається.'],
      ['Нагадування від Sip', 'Знайди хвилинку — випий води.'],
      ['Водна година', 'Склянка зараз легша, ніж надолужувати потім.'],
      ['Освіжися', 'Навіть трохи води — це вже багато.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Зазирнемо пізніше', 'Як матимеш хвилинку — склянка води.'],
      ['Без поспіху', 'Пий, коли зручно. Ми не галасуватимемо.'],
      ['Ми поруч', 'Трохи води — коли тобі зручно.'],
      ['Легке нагадування', 'Багато справ? Нагадуватимемо рідше.'],
    ] as Array<[string, string]>,
  },
};
