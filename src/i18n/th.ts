import type { Strings } from './en';

/**
 * Thai: friendly, no pronouns where possible; sentences are separated by a
 * space, not a full stop. iOS names: การตั้งค่า, หน้าจอโฮม, แก้ไข, วิดเจ็ต.
 */
export const th: Strings = {
  tabs: {
    today: 'วันนี้',
    history: 'ประวัติ',
    settings: 'การตั้งค่า',
  },

  home: {
    remindersOff: 'ปิดการเตือนอยู่',
    doneForToday: 'วันนี้ครบแล้ว — ไม่มีการเตือนอีก',
    nextReminder: (time: string) => `เตือนครั้งถัดไปประมาณ ${time}`,
    noneTonight: 'คืนนี้ไม่มีการเตือนแล้ว — พรุ่งนี้เจอกันใหม่',
    widgetTipTitle: 'บันทึกจากหน้าจอโฮม',
    widgetTipBody: 'แตะหน้าจอโฮมค้างไว้ แตะ “แก้ไข” หรือ + แล้วเพิ่มวิดเจ็ต Sip',
    widgetTipDismiss: 'เข้าใจแล้ว',
    todayList: 'รายการดื่มวันนี้',
    quietTitle: 'สร้างนิสัยได้แล้ว',
    quietBody: (time: string) =>
      `ถึงเป้าหมายเกือบทุกวันแล้ว Sip จึงเงียบลงได้ เช็กแค่ครั้งเดียวตอน ${time} และเฉพาะเมื่อยังดื่มไม่ถึงครึ่งของเป้าหมาย`,
    quietYes: 'เปิดโหมดเงียบ',
    quietNo: 'เตือนต่อไป',
    bottles: (done: string, total: string) => `${done} จาก ${total} ขวด`,
  },

  bottle: {
    goalReached: 'ถึงเป้าหมายแล้ว! 🎉',
    ofGoal: (goal: string) => `จาก ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} จาก ${goal}`,
    paceA11y: (percent: string) => `ถ้าดื่มสม่ำเสมอ ตอนนี้น่าจะได้ราว ${percent}`,
  },

  log: {
    custom: 'กำหนดเอง…',
    undoLast: 'เลิกทำล่าสุด',
    customTitle: 'กำหนดปริมาณเอง',
    cancel: 'ยกเลิก',
    submit: 'บันทึก',
    amountInMl: 'ปริมาณเป็นมิลลิลิตร',
    amountInOz: 'ปริมาณเป็นออนซ์',
    logAmountA11y: (amount: string) => `บันทึก ${amount}`,
    customA11y: 'บันทึกปริมาณที่กำหนดเอง',
    undoA11y: 'เลิกทำการดื่มครั้งล่าสุด',
    closeCustomA11y: 'ปิดหน้ากำหนดปริมาณ',
    submitA11y: 'บันทึกปริมาณที่กำหนดเอง',
  },

  history: {
    title: 'ประวัติ',
    streak: (days: number) => `🔥 ต่อเนื่อง ${days} วัน`,
    noStreak: 'เริ่มสถิติต่อเนื่องวันนี้เลย',
    sectionWeek: '7 วันที่ผ่านมา',
    sectionAll: 'ประวัติทั้งหมด',
    emptyWeek: 'สัปดาห์นี้ยังไม่มีการบันทึก',
    emptyAll: 'ยังไม่มีการบันทึก วันของคุณจะแสดงที่นี่',
    legend: (goal: string) => `สีเขียว = ถึงเป้าหมายรายวัน ${goal}`,
    showEarlier: (hidden: number) => `แสดงวันก่อนหน้า (${hidden})`,
    showEarlierA11y: (hidden: number) => `แสดงวันก่อนหน้า อีก ${hidden} วัน`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', วันนี้' : ''}: ${amount}${met ? ', ถึงเป้าหมาย' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', ถึงเป้าหมาย' : ''}`,
    weekCount: (met: number) => `ถึงเป้าหมาย ${met} จาก 7 วันที่ผ่านมา`,
    restKept: 'พลาดได้สัปดาห์ละ 1 วัน สถิติต่อเนื่องไม่หาย',
    section30: '30 วันที่ผ่านมา',
    restLegend: 'วันที่มีวงล้อม = วันพัก สถิติต่อเนื่องยังอยู่',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, วันพัก สถิติต่อเนื่องยังอยู่`,
    openDayHint: 'แสดงรายการดื่มของวันนั้น',
  },

  onboarding: {
    title: 'มาตั้งเป้าหมายรายวันกัน',
    subtitle: 'กรอกข้อมูลนิดหน่อย แล้วก็พร้อมดื่มน้ำ',
    suggestedGoal: 'เป้าหมายรายวันที่แนะนำ',
    changeBelow: 'เปลี่ยนได้ด้านล่าง หากอยากตั้งเป้าหมายเอง',
    enterWeight: 'กรอกน้ำหนักเพื่อดูคำแนะนำ',
    goalLabel: (units: string) => `เป้าหมายรายวัน (${units})`,
    goalA11y: (unitName: string) => `เป้าหมายรายวันเป็น${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `กรอกเป้าหมายระหว่าง ${min} ถึง ${max} ${units}`,
    unitsLabel: 'หน่วย',
    start: 'เริ่มเลย',
    permissionNote: 'เราจะขออนุญาตส่งการแจ้งเตือน เพื่อให้การเตือนส่งถึงคุณได้',
  },

  day: {
    empty: 'ไม่มีการบันทึกในวันนั้น',
    add: 'เพิ่มการดื่ม',
    addA11y: (amount: string) => `เพิ่ม ${amount} ในวันนั้น`,
    deleteA11y: (amount: string, time: string) => `ลบ ${amount} เวลา ${time}`,
    done: 'เสร็จสิ้น',
  },

  settings: {
    title: 'การตั้งค่า',
    sectionGoal: 'เป้าหมายรายวัน',
    sectionUnits: 'หน่วย',
    sectionSchedule: 'ตารางเวลา',
    sectionCups: 'แก้ว',
    sectionReminders: 'การเตือน',
    sectionAbout: 'เกี่ยวกับ',
    suggested: 'แนะนำ',
    useSuggested: 'ใช้ค่าแนะนำ',
    useSuggestedA11y: 'ใช้เป้าหมายที่แนะนำ',
    goalLabel: 'เป้าหมายรายวัน (ml / L)',
    goalA11y: 'เป้าหมายรายวันเป็นมิลลิลิตร',
    goalRange: (min: string, max: string) =>
      `กรอกเป้าหมายระหว่าง ${min} ถึง ${max} ml`,
    unitsNote: 'เปลี่ยนแค่การแสดงปริมาณ ข้อมูลทั้งหมดเก็บเป็น ml',
    presetSizes: 'ขนาดแก้ว (ml)',
    cupA11y: (index: number) => `ขนาดแก้วที่ ${index} เป็นมิลลิลิตร`,
    presetSizesOz: 'ขนาดแก้ว (oz)',
    cupA11yOz: (index: number) => `ขนาดแก้วที่ ${index} เป็นออนซ์`,
    defaultCup: 'แก้วเริ่มต้น',
    defaultCupA11y: (amount: string) => `แก้วเริ่มต้น ${amount}`,
    cupNote: 'ปริมาณที่บันทึกเมื่อแตะปุ่มบันทึกด่วนในการแจ้งเตือน',
    bottleLabel: (units: string) => `ขวดของฉัน (${units})`,
    bottleA11y: (unitName: string) => `ขนาดขวดเป็น${unitName}`,
    bottleNote: 'บันทึกครึ่งขวดหรือเต็มขวดได้ที่ “วันนี้” เว้นว่างไว้เพื่อใช้แก้ว',
    reminders: 'การเตือน',
    health: 'แอปสุขภาพ',
    healthNote: 'บันทึกน้ำที่ดื่มลงในแอปสุขภาพ Sip ไม่อ่านข้อมูลสุขภาพของคุณเลย',
    healthDenied: 'อนุญาต Sip ในแอปสุขภาพ: การแชร์ → แอป → Sip',
    quietMode: 'โหมดเงียบ',
    quietNote: (time: string) => `เช็กครั้งเดียวตอน ${time} เฉพาะเมื่อยังดื่มไม่ถึงครึ่งของเป้าหมาย`,
    enableInIosSettings: 'เปิดการแจ้งเตือนในการตั้งค่า iOS',
    version: (version: string) => `เวอร์ชัน ${version}`,
    privacyNote: 'ข้อมูลการดื่มและการตั้งค่าอยู่ในอุปกรณ์นี้เท่านั้น ส่งเพียงสถิติการใช้งานแบบไม่ระบุตัวตน',
    rate: 'ให้คะแนน Sip',
    rateA11y: 'ให้คะแนน Sip ใน App Store',
  },

  fields: {
    weightLabel: 'น้ำหนักของคุณ (kg)',
    weightA11y: 'น้ำหนักของคุณเป็นกิโลกรัม',
    weightLabelLb: 'น้ำหนักของคุณ (lb)',
    weightA11yLb: 'น้ำหนักของคุณเป็นปอนด์',
    activityLabel: 'ระดับการเคลื่อนไหว',
    sedentary: 'น้อย',
    moderate: 'ปานกลาง',
    active: 'มาก',
    wakeLabel: 'ปกติตื่นประมาณ',
    sleepLabel: 'ปกติเข้านอนประมาณ',
    wakeA11y: (time: string) => `ตื่นนอน ${time}`,
    sleepA11y: (time: string) => `เข้านอน ${time}`,
    showMl: 'แสดงปริมาณเป็นมิลลิลิตร',
    showOz: 'แสดงปริมาณเป็นออนซ์',
    unitNameMl: 'มิลลิลิตร',
    unitNameOz: 'ออนซ์',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `อีก ${amount}`,
    done: 'ถึงเป้าหมายแล้ว',
  },

  notice: {
    paceTitle: 'ช้าลงอีกนิด',
    paceBody: (limit: string) =>
      `ชั่วโมงที่ผ่านมาดื่มไปเกิน ${limit} แล้ว ไตขับน้ำออกได้ประมาณเท่านั้นต่อชั่วโมง และการดื่มเร็วกว่านั้นทำให้โซเดียมในเลือดเจือจางลง ค่อยๆ จิบเรื่อยๆ ดีต่อร่างกายกว่าดื่มรวดเดียว`,
    paceTail: 'รู้สึกปวดหัว คลื่นไส้ หรือมึนงงไหม? ปรึกษาแพทย์',
    dailyTitle: 'วันนี้ดื่มเยอะแล้ว',
    dailyBody: (total: string, low: string, high: string) =>
      `วันนี้บันทึกไปเกิน ${total} แล้ว คำแนะนำส่วนใหญ่อยู่ที่ราว ${low} ถึง ${high} ต่อวัน รวมน้ำจากอาหารด้วย — ถ้าเหงื่อออกมาก ดื่มมากกว่านี้ก็ไม่เป็นไร จากนี้ไปให้ดื่มตามความกระหาย`,
    learnMore: 'ทำไมเรื่องนี้จึงสำคัญ',
    learnMoreA11y: 'ทำไมเรื่องนี้จึงสำคัญ — เปิดหน้าเว็บ',
  },

  notifications: {
    quickLog: (amount: string) => `บันทึก ${amount}`,
    snooze: 'ไว้ก่อน (1 ชม.)',
    messages: [
      ['ได้เวลาดื่มน้ำ 💧', 'ดื่มสักแก้วตอนนี้ จะได้ไม่หลุดเป้า'],
      ['เช็กน้ำหน่อย', 'จิบสักนิด ร่างกายจะขอบคุณ'],
      ['พักดื่มน้ำ', 'จิบทีละนิด ได้ผลเกินคาด'],
      ['หิวน้ำหรือยัง?', 'น้ำสักแก้วตอนนี้น่าจะดีนะ'],
      ['ไปได้สวย', 'ใกล้เป้าวันนี้กว่าที่คิดนะ'],
      ['Sip มาเตือน', 'พักสักครู่ — ดื่มน้ำหน่อย'],
      ['ถึงเวลาแก้วนี้แล้ว', 'ดื่มตอนนี้สักแก้ว ดีกว่าไปดื่มชดเชยทีหลัง'],
      ['สดชื่นไว้', 'น้ำนิดหน่อยก็ช่วยได้เยอะ'],
    ] as Array<[string, string]>,
    softMessages: [
      ['เดี๋ยวค่อยมาทักใหม่', 'ว่างเมื่อไหร่ ดื่มน้ำสักแก้วนะ'],
      ['ไม่ต้องรีบ', 'จิบเมื่อสะดวก เราจะไม่รบกวนบ่อย'],
      ['ยังอยู่ตรงนี้นะ', 'น้ำสักนิด เมื่อพร้อม'],
      ['เตือนเบาๆ', 'วันนี้ยุ่งเหรอ? เราจะเว้นระยะการเตือนให้ห่างขึ้น'],
    ] as Array<[string, string]>,
  },
};
