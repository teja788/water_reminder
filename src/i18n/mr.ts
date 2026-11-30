import type { Strings } from './en';

/**
 * Marathi, polite (तुम्ही) with the plain "-ा" imperative (जोडा, दाखवा).
 * The noun stays रिमाइंडर (आठवणी also means "memories"); the verb is
 * "आठवण करून देणे". Goal is ध्येय, a "cup" is a ग्लास, as in hi. Marathi uses
 * the full stop. Lines avoid gendered verbs about the user.
 */
export const mr: Strings = {
  tabs: {
    today: 'आज',
    history: 'इतिहास',
    settings: 'सेटिंग्ज',
  },

  home: {
    remindersOff: 'रिमाइंडर बंद आहेत',
    doneForToday: 'आजचे ध्येय पूर्ण — आता आणखी रिमाइंडर नाहीत',
    nextReminder: (time: string) => `पुढचा रिमाइंडर साधारण ${time} ला`,
    noneTonight: 'आज रात्री आणखी रिमाइंडर नाहीत — उद्या पुन्हा',
    widgetTipTitle: 'होम स्क्रीनवरूनच जोडा',
    widgetTipBody: 'होम स्क्रीनला स्पर्श करून धरून ठेवा, “संपादित करा” किंवा + वर टॅप करा, मग Sip विजेट जोडा.',
    widgetTipDismiss: 'समजले',
    todayList: 'आजचे पाणी',
    quietTitle: 'सवय लागली आहे',
    quietBody: (time: string) =>
      `बहुतेक दिवस तुमचे ध्येय पूर्ण होते. Sip आता शांत राहू शकते: ${time} ला फक्त एक रिमाइंडर, तोही अर्धे ध्येयही पूर्ण झाले नसेल तरच.`,
    quietYes: 'शांत मोड चालू करा',
    quietNo: 'रिमाइंडर चालू ठेवा',
    bottles: (done: string, total: string) => `बाटल्या: ${done} / ${total}`,
  },

  bottle: {
    goalReached: 'ध्येय पूर्ण! 🎉',
    ofGoal: (goal: string) => `${goal} पैकी`,
    progressA11y: (total: string, goal: string) => `${goal} पैकी ${total}`,
    paceA11y: (percent: string) => `एकसारख्या वेगाने आतापर्यंत साधारण ${percent} होईल`,
  },

  log: {
    custom: 'दुसरे प्रमाण…',
    undoLast: 'शेवटचे काढा',
    customTitle: 'तुमचे प्रमाण',
    cancel: 'रद्द करा',
    submit: 'जोडा',
    amountInMl: 'प्रमाण मिलीलीटरमध्ये',
    amountInOz: 'प्रमाण औंसमध्ये',
    logAmountA11y: (amount: string) => `${amount} जोडा`,
    customA11y: 'तुमचे प्रमाण जोडा',
    undoA11y: 'शेवटचे जोडलेले पाणी काढा',
    closeCustomA11y: 'प्रमाण भरण्याचे पॅनल बंद करा',
    submitA11y: 'तुमचे प्रमाण जोडा',
  },

  history: {
    title: 'इतिहास',
    streak: (days: number) => `🔥 सलग ${days} दिवस`,
    noStreak: 'आजपासून सलग नोंदीला सुरुवात करा',
    sectionWeek: 'मागील 7 दिवस',
    sectionAll: 'संपूर्ण इतिहास',
    emptyWeek: 'या आठवड्यात काहीही जोडले नाही',
    emptyAll: 'अजून काहीही जोडलेले नाही. तुमचे दिवस इथे दिसतील.',
    legend: (goal: string) => `हिरवा = रोजचे ध्येय ${goal} पूर्ण`,
    showEarlier: (hidden: number) => `आधीचे दिवस दाखवा (${hidden})`,
    showEarlierA11y: (hidden: number) => `आधीचे आणखी ${hidden} दिवस दाखवा`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', आज' : ''}: ${amount}${met ? ', ध्येय पूर्ण' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', ध्येय पूर्ण' : ''}`,
    weekCount: (met: number) => `मागील 7 पैकी ${met} दिवस ध्येय पूर्ण`,
    restKept: 'आठवड्यात एक दिवस चुकला तरी तुमची सलग नोंद कायम राहते',
    section30: 'मागील 30 दिवस',
    restLegend: 'वर्तुळ असलेला दिवस = विश्रांतीचा दिवस, सलग नोंद कायम',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, विश्रांतीचा दिवस, सलग नोंद कायम`,
    openDayHint: 'या दिवशी प्यायलेले पाणी दाखवते',
  },

  onboarding: {
    title: 'चला, तुमचे रोजचे ध्येय ठरवूया',
    subtitle: 'थोडी माहिती द्या, मग तुम्ही तयार आहात.',
    suggestedGoal: 'सुचवलेले रोजचे ध्येय',
    changeBelow: 'हवे असल्यास खाली तुमचे स्वतःचे ध्येय ठेवा.',
    enterWeight: 'सूचना पाहण्यासाठी तुमचे वजन टाका.',
    goalLabel: (units: string) => `रोजचे ध्येय (${units})`,
    goalA11y: (unitName: string) => `रोजचे ध्येय ${unitName}मध्ये`,
    goalRange: (min: string, max: string, units: string) =>
      `${min} ते ${max} ${units} दरम्यान ध्येय टाका`,
    unitsLabel: 'एकक',
    start: 'सुरू करा',
    permissionNote: 'रिमाइंडर तुमच्यापर्यंत पोहोचावेत म्हणून आम्ही नोटिफिकेशनची परवानगी मागू.',
  },

  day: {
    empty: 'या दिवशी काहीही जोडले नाही.',
    add: 'पाणी जोडा',
    addA11y: (amount: string) => `या दिवसात ${amount} जोडा`,
    deleteA11y: (amount: string, time: string) => `${time} चे ${amount} काढा`,
    done: 'झाले',
  },

  settings: {
    title: 'सेटिंग्ज',
    sectionGoal: 'रोजचे ध्येय',
    sectionUnits: 'एकक',
    sectionSchedule: 'वेळापत्रक',
    sectionCups: 'ग्लास',
    sectionReminders: 'रिमाइंडर',
    sectionAbout: 'ॲपबद्दल',
    suggested: 'सुचवलेले',
    useSuggested: 'सुचवलेले वापरा',
    useSuggestedA11y: 'सुचवलेले ध्येय वापरा',
    goalLabel: 'रोजचे ध्येय (ml / L)',
    goalA11y: 'रोजचे ध्येय मिलीलीटरमध्ये',
    goalRange: (min: string, max: string) => `${min} ते ${max} ml दरम्यान ध्येय टाका`,
    unitsNote: 'फक्त प्रमाण दाखवण्याची पद्धत बदलते. सर्व काही ml मध्ये जतन केले जाते.',
    presetSizes: 'ग्लासचे आकार (ml)',
    cupA11y: (index: number) => `ग्लास ${index} चा आकार मिलीलीटरमध्ये`,
    presetSizesOz: 'ग्लासचे आकार (oz)',
    cupA11yOz: (index: number) => `ग्लास ${index} चा आकार औंसमध्ये`,
    defaultCup: 'डीफॉल्ट ग्लास',
    defaultCupA11y: (amount: string) => `डीफॉल्ट ग्लास: ${amount}`,
    cupNote: 'रिमाइंडरवरील झटपट जोडण्याचे बटण दाबल्यावर हेच प्रमाण जोडले जाते.',
    bottleLabel: (units: string) => `माझी बाटली (${units})`,
    bottleA11y: (unitName: string) => `तुमच्या बाटलीचा आकार ${unitName} मध्ये`,
    bottleNote: '“आज” टॅबवर अर्धी किंवा पूर्ण बाटली जोडा. ग्लास वापरायचे असल्यास हे रिकामे ठेवा.',
    reminders: 'रिमाइंडर',
    health: 'Apple आरोग्य',
    healthNote: 'तुम्ही नोंदवलेले पाणी Apple आरोग्यमध्ये सेव्ह होते. Sip तुमचा आरोग्य डेटा कधीही वाचत नाही.',
    healthDenied: 'आरोग्य ॲपमध्ये Sip ला परवानगी द्या: शेअरिंग → ॲप्स → Sip.',
    quietMode: 'शांत मोड',
    quietNote: (time: string) => `${time} ला फक्त एक रिमाइंडर, तोही अर्धे ध्येयही पूर्ण झाले नसेल तरच.`,
    enableInIosSettings: 'iOS सेटिंग्जमध्ये नोटिफिकेशन चालू करा',
    version: (version: string) => `आवृत्ती ${version}`,
    privacyNote: 'तुमच्या नोंदी आणि सेटिंग्ज याच डिव्हाइसवर राहतात. फक्त वापराची निनावी आकडेवारी पाठवली जाते.',
    rate: 'Sip ला रेटिंग द्या',
    rateA11y: 'App Store वर Sip ला रेटिंग द्या',
  },

  fields: {
    weightLabel: 'तुमचे वजन (kg)',
    weightA11y: 'तुमचे वजन किलोग्रॅममध्ये',
    weightLabelLb: 'तुमचे वजन (lb)',
    weightA11yLb: 'तुमचे वजन पाउंडमध्ये',
    activityLabel: 'तुम्ही किती सक्रिय आहात',
    sedentary: 'कमी',
    moderate: 'मध्यम',
    active: 'जास्त',
    wakeLabel: 'साधारण उठण्याची वेळ',
    sleepLabel: 'साधारण झोपण्याची वेळ',
    wakeA11y: (time: string) => `उठण्याची वेळ ${time}`,
    sleepA11y: (time: string) => `झोपण्याची वेळ ${time}`,
    showMl: 'प्रमाण मिलीलीटरमध्ये दाखवा',
    showOz: 'प्रमाण औंसमध्ये दाखवा',
    unitNameMl: 'मिलीलीटर',
    unitNameOz: 'औंस',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `${amount} बाकी`,
    done: 'ध्येय पूर्ण',
  },

  notice: {
    paceTitle: 'जरा हळू प्या',
    paceBody: (limit: string) =>
      `मागच्या एका तासात ${limit} पेक्षा जास्त. किडनी एका तासात साधारण एवढेच पाणी बाहेर टाकू शकते, आणि यापेक्षा जलद प्यायल्यास रक्तातील सोडियमचे प्रमाण कमी होते. घटाघटा पिण्यापेक्षा हळूहळू घोट घेणे बरे.`,
    paceTail: 'डोके दुखतेय, मळमळतेय किंवा गोंधळल्यासारखे वाटतेय? डॉक्टरांशी बोला.',
    dailyTitle: 'आज भरपूर पाणी झाले',
    dailyBody: (total: string, low: string, high: string) =>
      `आज ${total} पेक्षा जास्त जोडले गेले. बहुतेक मार्गदर्शक सूचनांनुसार दिवसाला ${low} ते ${high}, अन्नातून मिळणाऱ्या पाण्यासह — खूप घाम आला असेल तर जास्तही चालते. आता तहानेनुसार प्या.`,
    learnMore: 'हे का महत्त्वाचे आहे',
    learnMoreA11y: 'हे का महत्त्वाचे आहे — वेब पेज उघडेल',
  },

  notifications: {
    quickLog: (amount: string) => `${amount} जोडा`,
    snooze: 'आत्ता नको (1 तास)',
    messages: [
      ['पाणी प्यायची वेळ 💧', 'आत्ता एक ग्लास, आणि तुम्ही योग्य मार्गावर.'],
      ['पाणी प्यायलात का?', 'एक घोट घ्या, शरीर धन्यवाद देईल.'],
      ['पाणी ब्रेक', 'छोटे घोट, मोठा फरक.'],
      ['तहान लागली?', 'आत्ता एक ग्लास पाणी मस्त वाटेल.'],
      ['असेच चालू ठेवा', 'आजचे ध्येय तुम्हाला वाटते त्यापेक्षा जवळ आहे.'],
      ['Sip रिमाइंडर', 'क्षणभर थांबा — थोडे पाणी प्या.'],
      ['एक ग्लास, आत्ताच', 'आत्ता एक ग्लास घेतला तर नंतर भरपाई करावी लागणार नाही.'],
      ['ताजेतवाने राहा', 'थोडेसे पाणी, भरपूर ताजेपणा.'],
    ],
    softMessages: [
      ['नंतर आठवण करून देऊ', 'वेळ मिळेल तेव्हा एक ग्लास पाणी.'],
      ['घाई नाही', 'जमेल तेव्हा प्या. आम्ही सारखा त्रास देणार नाही.'],
      ['आम्ही इथेच आहोत', 'थोडे पाणी, तुम्ही तयार असाल तेव्हा.'],
      ['हलकीशी आठवण', 'आज गडबडीचा दिवस? आम्ही रिमाइंडरमध्ये जरा अंतर ठेवू.'],
    ],
  },
};
