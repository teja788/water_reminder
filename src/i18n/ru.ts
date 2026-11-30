import type { Strings } from './en';

// Russian: talks to the user as ты (like memory_chess ru.ts). iOS terms as
// Apple's Russian UI shows them: экран «Домой», «Изменить», виджет, Настройки.
// Past tense carries gender, so lines about the user stay in the present.
// Plurals: one (1, 21), few (2–4, 22–24), many (0, 5–20, 25…).
const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};
const days = (n: number) => `${n} ${plural(n, 'день', 'дня', 'дней')}`;

export const ru: Strings = {
  tabs: {
    today: 'Сегодня',
    history: 'История',
    settings: 'Настройки',
  },

  home: {
    remindersOff: 'Напоминания выключены',
    doneForToday: 'На сегодня всё — больше никаких напоминаний',
    nextReminder: (time: string) => `Следующее напоминание около ${time}`,
    noneTonight: 'Сегодня больше не напомним — до завтра',
    widgetTipTitle: 'Отмечай прямо с экрана «Домой»',
    widgetTipBody: 'Нажми и удерживай экран «Домой», коснись «Изменить» или +, а затем добавь виджет Sip.',
    widgetTipDismiss: 'Понятно',
    todayList: 'Выпито сегодня',
    quietTitle: 'Привычка сложилась',
    quietBody: (time: string) =>
      `Ты достигаешь цели почти каждый день. Sip может перейти в тихий режим: одна проверка в ${time} — и только если выпито меньше половины цели.`,
    quietYes: 'Включить тихий режим',
    quietNo: 'Оставить напоминания',
    bottles: (done: string, total: string) => `Бутылки: ${done} из ${total}`,
  },

  bottle: {
    goalReached: 'Цель достигнута! 🎉',
    ofGoal: (goal: string) => `из ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} из ${goal}`,
    paceA11y: (percent: string) => `При ровном темпе сейчас было бы около ${percent}`,
  },

  log: {
    custom: 'Другое…',
    undoLast: 'Отменить последнее',
    customTitle: 'Свой объём',
    cancel: 'Отмена',
    submit: 'Добавить',
    amountInMl: 'Объём в миллилитрах',
    amountInOz: 'Объём в унциях',
    logAmountA11y: (amount: string) => `Добавить ${amount}`,
    customA11y: 'Добавить свой объём',
    undoA11y: 'Отменить последний напиток',
    closeCustomA11y: 'Закрыть ввод своего объёма',
    submitA11y: 'Добавить свой объём',
  },

  history: {
    title: 'История',
    streak: (n: number) => `🔥 ${days(n)} подряд`,
    noStreak: 'Начни серию сегодня',
    sectionWeek: 'ПОСЛЕДНИЕ 7 ДНЕЙ',
    sectionAll: 'ВСЯ ИСТОРИЯ',
    emptyWeek: 'На этой неделе пока ничего',
    emptyAll: 'Пока ничего нет. Здесь появятся твои дни.',
    legend: (goal: string) => `Зелёный = дневная цель ${goal} достигнута`,
    showEarlier: (hidden: number) => `Показать предыдущие дни (${hidden})`,
    showEarlierA11y: (hidden: number) => `Показать предыдущие дни, ещё ${days(hidden)}`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', сегодня' : ''}: ${amount}${met ? ', цель достигнута' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', цель достигнута' : ''}`,
    weekCount: (met: number) => `Цель достигнута в ${met} из последних 7 дней`,
    restKept: 'Один пропуск в неделю не прерывает серию',
    section30: 'ПОСЛЕДНИЕ 30 ДНЕЙ',
    restLegend: 'Обведённый день = день отдыха, серия сохранена',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, день отдыха, серия сохранена`,
    openDayHint: 'Показывает напитки за этот день',
  },

  onboarding: {
    title: 'Давай выберем дневную цель',
    subtitle: 'Пара деталей — и можно пить.',
    suggestedGoal: 'Рекомендуемая дневная цель',
    changeBelow: 'Можешь изменить её ниже, если хочешь свою.',
    enterWeight: 'Укажи вес, чтобы увидеть рекомендацию.',
    goalLabel: (units: string) => `Дневная цель (${units})`,
    goalA11y: (unitName: string) => `Дневная цель в ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Введи цель от ${min} до ${max} ${units}`,
    unitsLabel: 'Единицы',
    start: 'Начать',
    permissionNote: 'Мы попросим разрешение на уведомления, чтобы напоминания до тебя доходили.',
  },

  day: {
    empty: 'В этот день ничего не отмечено.',
    add: 'Добавить напиток',
    addA11y: (amount: string) => `Добавить ${amount} в этот день`,
    deleteA11y: (amount: string, time: string) => `Удалить ${amount} в ${time}`,
    done: 'Готово',
  },

  settings: {
    title: 'Настройки',
    sectionGoal: 'ДНЕВНАЯ ЦЕЛЬ',
    sectionUnits: 'ЕДИНИЦЫ',
    sectionSchedule: 'РАСПИСАНИЕ',
    sectionCups: 'СТАКАНЫ',
    sectionReminders: 'НАПОМИНАНИЯ',
    sectionAbout: 'О ПРИЛОЖЕНИИ',
    suggested: 'Рекомендуемая',
    useSuggested: 'Взять рекомендуемую',
    useSuggestedA11y: 'Использовать рекомендуемую цель',
    goalLabel: 'Дневная цель (ml / L)',
    goalA11y: 'Дневная цель в миллилитрах',
    goalRange: (min: string, max: string) =>
      `Введи цель от ${min} до ${max} ml`,
    unitsNote: 'Меняет только отображение. Всё хранится в ml.',
    presetSizes: 'Размеры стаканов (ml)',
    cupA11y: (index: number) => `Объём стакана ${index} в миллилитрах`,
    presetSizesOz: 'Размеры стаканов (oz)',
    cupA11yOz: (index: number) => `Объём стакана ${index} в унциях`,
    defaultCup: 'Стакан по умолчанию',
    defaultCupA11y: (amount: string) => `Стакан по умолчанию: ${amount}`,
    cupNote: 'Добавляется, когда нажимаешь кнопку быстрой отметки в напоминании.',
    bottleLabel: (units: string) => `Моя бутылка (${units})`,
    bottleA11y: (unitName: string) => `Объём бутылки в ${unitName}`,
    bottleNote: 'Отмечай половину или целую бутылку на вкладке «Сегодня». Оставь пустым, чтобы использовать стаканы.',
    reminders: 'Напоминания',
    health: 'Здоровье',
    healthNote: 'Сохраняет выпитую воду в «Здоровье». Sip никогда не читает твои данные о здоровье.',
    healthDenied: 'Разреши Sip в приложении «Здоровье»: «Общий доступ» → «Приложения» → Sip.',
    quietMode: 'Тихий режим',
    quietNote: (time: string) => `Одна проверка в ${time} — и только если выпито меньше половины цели.`,
    enableInIosSettings: 'Включи уведомления в Настройках iOS',
    version: (version: string) => `Версия ${version}`,
    privacyNote: 'Твои напитки и настройки остаются на этом устройстве. Отправляется только анонимная статистика использования.',
    rate: 'Оценить Sip',
    rateA11y: 'Оценить Sip в App Store',
  },

  fields: {
    weightLabel: 'Твой вес (kg)',
    weightA11y: 'Твой вес в килограммах',
    weightLabelLb: 'Твой вес (lb)',
    weightA11yLb: 'Твой вес в фунтах',
    activityLabel: 'Активность',
    sedentary: 'Низкая',
    moderate: 'Средняя',
    active: 'Высокая',
    wakeLabel: 'Встаю около',
    sleepLabel: 'Ложусь спать около',
    wakeA11y: (time: string) => `Подъём в ${time}`,
    sleepA11y: (time: string) => `Отбой в ${time}`,
    showMl: 'Показывать в миллилитрах',
    showOz: 'Показывать в унциях',
    unitNameMl: 'миллилитрах',
    unitNameOz: 'унциях',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Ещё ${amount}`,
    done: 'Цель достигнута',
  },

  notice: {
    paceTitle: 'Чуть помедленнее',
    paceBody: (limit: string) =>
      `Это больше ${limit} за последний час. Почки успевают вывести лишь примерно столько за час, а если пить быстрее, натрий в крови разбавляется. Пить понемногу и равномерно лучше, чем залпом.`,
    paceTail: 'Болит голова, подташнивает или туман в голове? Обратись к врачу.',
    dailyTitle: 'Сегодня много',
    dailyBody: (total: string, low: string, high: string) =>
      `Сегодня отмечено больше ${total}. Большинство рекомендаций — от ${low} до ${high} в день, включая воду из еды; больше — нормально, если пришлось сильно попотеть. Дальше ориентируйся на жажду.`,
    learnMore: 'Почему это важно',
    learnMoreA11y: 'Почему это важно — откроется веб-страница',
  },

  notifications: {
    quickLog: (amount: string) => `Добавить ${amount}`,
    snooze: 'Не сейчас (1 ч)',
    messages: [
      ['Время воды 💧', 'Стакан сейчас — и ты в графике.'],
      ['Как там с водой?', 'Тело скажет спасибо за глоток.'],
      ['Водная пауза', 'Маленькие глотки, большая разница.'],
      ['Пить хочется?', 'Стакан воды сейчас будет очень кстати.'],
      ['Так держать', 'До сегодняшней цели ближе, чем кажется.'],
      ['Напоминание от Sip', 'Удели минутку — выпей воды.'],
      ['Водный час', 'Стакан сейчас проще, чем догонять потом.'],
      ['Освежись', 'Даже немного воды — это уже много.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Заглянем позже', 'Как будет минутка — стакан воды.'],
      ['Без спешки', 'Пей, когда удобно. Мы не будем шуметь.'],
      ['Мы рядом', 'Немного воды — когда тебе удобно.'],
      ['Мягкое напоминание', 'Много дел? Будем напоминать реже.'],
    ] as Array<[string, string]>,
  },
};
