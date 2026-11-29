/**
 * Translates the widget's gallery description. expo-widgets writes it into
 * Swift as a string literal (`.description("…")`), which SwiftUI looks up in
 * the extension's Localizable.strings — so this adds <lang>.lproj files and a
 * Resources phase to the widget target. Keep KEY equal to the `description`
 * of SipWidget in app.json. The display name ("Sip") is a brand: not translated.
 */
const { withDangerousMod, withXcodeProject } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

const TARGET = 'ExpoWidgetsTarget'; // expo-widgets' extension target name
const DIR = 'SipWidgetStrings'; // outside TARGET: expo-widgets wipes that folder
const KEY = "Today's water at a glance. Tap to log a cup.";
const STRINGS = {
  en: KEY,
  de: 'Dein Wasser heute auf einen Blick. Tippen, um ein Glas einzutragen.',
  es: 'Tu agua de hoy de un vistazo. Toca para registrar un vaso.',
  fr: 'Ton eau du jour en un coup d’œil. Touche pour ajouter un verre.',
  hi: 'आज का पानी एक नज़र में। एक गिलास जोड़ने के लिए टैप करें।',
  it: 'L’acqua di oggi a colpo d’occhio. Tocca per registrare un bicchiere.',
  ja: '今日の水分をひと目で。タップで1杯記録。',
  ko: '오늘 마신 물을 한눈에. 탭해서 한 잔 기록하세요.',
  nl: 'Je water van vandaag in één oogopslag. Tik om een glas te noteren.',
  pl: 'Dzisiejsza woda w skrócie. Stuknij, aby zapisać szklankę.',
  pt: 'Sua água de hoje num relance. Toque para registrar um copo.',
  tr: 'Bugünkü suyun bir bakışta. Bir bardak eklemek için dokun.',
  'zh-Hant': '今天的飲水一目了然。點一下即可記錄一杯。',
  ar: "ماء اليوم بنظرة سريعة. اضغط لتسجيل كوب.",
  bn: "আজকের জল এক নজরে। এক গ্লাস যোগ করতে ট্যাপ করুন।",
  ca: "L’aigua d’avui d’un cop d’ull. Toca per afegir un got.",
  cs: "Dnešní pitný režim na první pohled. Klepni a zapiš sklenici.",
  da: "Dagens vand på et øjeblik. Tryk for at registrere et glas.",
  el: "Το σημερινό νερό με μια ματιά. Άγγιξε για να προσθέσεις ένα ποτήρι.",
  fi: "Päivän vesi yhdellä silmäyksellä. Kirjaa lasillinen napauttamalla.",
  gu: "આજનું પાણી એક નજરે. એક ગ્લાસ ઉમેરવા ટૅપ કરો.",
  he: "המים של היום במבט אחד. הקישו כדי לרשום כוס.",
  hr: "Današnja voda na prvi pogled. Dodirni i dodaj čašu.",
  hu: "A mai vízfogyasztás egy pillantásra. Koppints egy pohár rögzítéséhez.",
  id: "Air minum hari ini sekilas. Ketuk untuk mencatat segelas.",
  kn: "ಇಂದಿನ ನೀರು ಒಂದೇ ನೋಟದಲ್ಲಿ. ಒಂದು ಲೋಟ ದಾಖಲಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ.",
  ml: "ഇന്നത്തെ വെള്ളം ഒറ്റനോട്ടത്തിൽ. ഒരു ഗ്ലാസ് ചേർക്കാൻ ടാപ്പ് ചെയ്യൂ.",
  mr: "आजचे पाणी एका नजरेत. एक ग्लास जोडण्यासाठी टॅप करा.",
  ms: "Air minuman hari ini sepintas lalu. Ketik untuk merekod secawan.",
  nb: "Dagens vann på et øyeblikk. Trykk for å registrere et glass.",
  'or': "ଆଜିର ପାଣି ଏକ ନଜରରେ। ଗୋଟିଏ ଗ୍ଲାସ ଯୋଗ କରିବାକୁ ଟ୍ୟାପ କରନ୍ତୁ।",
  pa: "ਅੱਜ ਦਾ ਪਾਣੀ ਇੱਕ ਨਜ਼ਰ ਵਿੱਚ। ਇੱਕ ਗਲਾਸ ਜੋੜਨ ਲਈ ਟੈਪ ਕਰੋ।",
  ro: "Apa de azi dintr-o privire. Atinge ca să adaugi un pahar.",
  ru: "Вода за сегодня — с одного взгляда. Коснись, чтобы отметить стакан.",
  sk: "Dnešný pitný režim na prvý pohľad. Klepni a zapíš pohár.",
  sl: "Današnja voda na prvi pogled. Tapni in zabeleži kozarec.",
  sv: "Dagens vatten i en blick. Tryck för att logga ett glas.",
  ta: "இன்றைய தண்ணீர் ஒரே பார்வையில். ஒரு கோப்பையைப் பதிவுசெய்ய தட்டுங்கள்.",
  te: "ఈరోజు నీళ్లు ఒక్క చూపులో. ఒక గ్లాసు నమోదు చేయడానికి ట్యాప్ చేయండి.",
  th: "ดูปริมาณน้ำวันนี้ได้ในแวบเดียว แตะเพื่อบันทึกหนึ่งแก้ว",
  uk: "Вода за сьогодні — з першого погляду. Торкнись, щоб записати склянку.",
  ur: "آج کا پانی ایک نظر میں۔ کپ درج کرنے کے لیے ٹیپ کرو۔",
  vi: "Lượng nước hôm nay trong nháy mắt. Chạm để ghi một ly.",
};

const quote = (s) => `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;

function withStringsFiles(config) {
  return withDangerousMod(config, [
    'ios',
    async (c) => {
      for (const [lang, text] of Object.entries(STRINGS)) {
        const dir = path.join(c.modRequest.platformProjectRoot, DIR, `${lang}.lproj`);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'Localizable.strings'), `${quote(KEY)} = ${quote(text)};\n`);
      }
      return c;
    },
  ]);
}

function withResources(config) {
  return withXcodeProject(config, (c) => {
    const proj = c.modResults;
    const objects = proj.hash.project.objects;
    const targetKey = proj.findTargetKey(TARGET);
    if (!targetKey) {
      throw new Error(`withWidgetLocalizations: no "${TARGET}" target (list this plugin BEFORE expo-widgets: later plugins edit the project first)`);
    }
    const target = objects.PBXNativeTarget[targetKey];
    if (target.buildPhases.some((p) => p.comment === 'Resources')) {
      return c; // already added (prebuild without --clean)
    }
    const add = (section, obj, comment) => {
      const id = proj.generateUuid();
      objects[section] = objects[section] ?? {};
      objects[section][id] = obj;
      objects[section][`${id}_comment`] = comment;
      return id;
    };
    const langs = Object.keys(STRINGS);
    const refs = langs.map((lang) => ({
      value: add('PBXFileReference', { isa: 'PBXFileReference', lastKnownFileType: 'text.plist.strings',
        name: lang, path: `${lang}.lproj/Localizable.strings`, sourceTree: '"<group>"' }, lang),
      comment: lang,
    }));
    const variant = add('PBXVariantGroup', { isa: 'PBXVariantGroup', children: refs,
      name: 'Localizable.strings', sourceTree: '"<group>"' }, 'Localizable.strings');
    const group = add('PBXGroup', { isa: 'PBXGroup', children: [{ value: variant, comment: 'Localizable.strings' }],
      path: DIR, sourceTree: '"<group>"' }, DIR);
    const root = objects.PBXProject[proj.hash.project.rootObject];
    objects.PBXGroup[root.mainGroup].children.push({ value: group, comment: DIR });
    const buildFile = add('PBXBuildFile', { isa: 'PBXBuildFile', fileRef: variant,
      fileRef_comment: 'Localizable.strings' }, 'Localizable.strings in Resources');
    const phase = add('PBXResourcesBuildPhase', { isa: 'PBXResourcesBuildPhase', buildActionMask: 2147483647,
      files: [{ value: buildFile, comment: 'Localizable.strings in Resources' }],
      runOnlyForDeploymentPostprocessing: 0 }, 'Resources');
    target.buildPhases.push({ value: phase, comment: 'Resources' });
    root.knownRegions = [...new Set([...(root.knownRegions ?? []), ...langs])];
    return c;
  });
}

module.exports = (config) => withResources(withStringsFiles(config));
