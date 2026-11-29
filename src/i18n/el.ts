import type { Strings } from './en';

export const el: Strings = {
  tabs: {
    today: 'Σήμερα',
    history: 'Ιστορικό',
    settings: 'Ρυθμίσεις',
  },

  home: {
    remindersOff: 'Οι υπενθυμίσεις είναι κλειστές',
    doneForToday: 'Τέλος για σήμερα — όχι άλλες υπενθυμίσεις',
    nextReminder: (time: string) => `Επόμενη υπενθύμιση γύρω στις ${time}`,
    noneTonight: 'Καμία άλλη υπενθύμιση απόψε — τα λέμε αύριο',
    widgetTipTitle: 'Καταγραφή από την οθόνη Αφετηρίας',
    widgetTipBody: 'Άγγιξε παρατεταμένα την οθόνη Αφετηρίας, άγγιξε «Επεξεργασία» ή + και πρόσθεσε το widget του Sip.',
    widgetTipDismiss: 'Εντάξει',
    todayList: 'Τι ήπιες σήμερα',
    quietTitle: 'Το έκανες συνήθεια',
    quietBody: (time: string) =>
      `Πετυχαίνεις τον στόχο σου τις περισσότερες μέρες. Το Sip μπορεί να ησυχάσει: ένας έλεγχος στις ${time}, μόνο αν είσαι κάτω από τον μισό στόχο.`,
    quietYes: 'Πιο ήσυχα',
    quietNo: 'Κράτα τις υπενθυμίσεις',
    bottles: (done: string, total: string) => `Μπουκάλια: ${done} από ${total}`,
  },

  bottle: {
    goalReached: 'Πέτυχες τον στόχο! 🎉',
    ofGoal: (goal: string) => `από ${goal}`,
    progressA11y: (total: string, goal: string) => `${total} από ${goal}`,
    paceA11y: (percent: string) => `Με σταθερό ρυθμό θα ήσουν τώρα περίπου στο ${percent}`,
  },

  log: {
    custom: 'Άλλο…',
    undoLast: 'Αναίρεση',
    customTitle: 'Άλλη ποσότητα',
    cancel: 'Ακύρωση',
    submit: 'Προσθήκη',
    amountInMl: 'Ποσότητα σε χιλιοστόλιτρα',
    amountInOz: 'Ποσότητα σε ουγκιές',
    logAmountA11y: (amount: string) => `Προσθήκη ${amount}`,
    customA11y: 'Προσθήκη άλλης ποσότητας',
    undoA11y: 'Αναίρεση της τελευταίας καταγραφής',
    closeCustomA11y: 'Κλείσιμο άλλης ποσότητας',
    submitA11y: 'Προσθήκη αυτής της ποσότητας',
  },

  history: {
    title: 'Ιστορικό',
    streak: (days: number) =>
      days === 1 ? '🔥 1 μέρα στη σειρά' : `🔥 ${days} μέρες στη σειρά`,
    noStreak: 'Ξεκίνα το σερί σου σήμερα',
    sectionWeek: 'ΤΕΛΕΥΤΑΙΕΣ 7 ΜΕΡΕΣ',
    sectionAll: 'ΟΛΟ ΤΟ ΙΣΤΟΡΙΚΟ',
    emptyWeek: 'Καμία καταγραφή αυτή την εβδομάδα',
    emptyAll: 'Τίποτα ακόμα. Οι μέρες σου θα εμφανίζονται εδώ.',
    legend: (goal: string) => `Πράσινο = πέτυχες τον ημερήσιο στόχο (${goal})`,
    showEarlier: (hidden: number) => `Εμφάνιση προηγούμενων ημερών (${hidden})`,
    showEarlierA11y: (hidden: number) => `Εμφάνιση προηγούμενων ημερών, ${hidden} ακόμα`,
    barA11y: (date: string, amount: string, isToday: boolean, met: boolean) =>
      `${date}${isToday ? ', σήμερα' : ''}: ${amount}${met ? ', στόχος επιτεύχθηκε' : ''}`,
    rowA11y: (date: string, amount: string, met: boolean) =>
      `${date}: ${amount}${met ? ', στόχος επιτεύχθηκε' : ''}`,
    weekCount: (met: number) => `Στόχος επιτεύχθηκε σε ${met} από τις τελευταίες 7 μέρες`,
    restKept: 'Μία χαμένη μέρα την εβδομάδα δεν σπάει το σερί σου',
    section30: 'ΤΕΛΕΥΤΑΙΕΣ 30 ΜΕΡΕΣ',
    restLegend: 'Μέρα με κύκλο = μέρα ξεκούρασης, το σερί συνεχίζεται',
    restDayA11y: (date: string, amount: string) => `${date}: ${amount}, μέρα ξεκούρασης, το σερί συνεχίζεται`,
    openDayHint: 'Εμφανίζει τις καταγραφές αυτής της μέρας',
  },

  onboarding: {
    title: 'Ας ορίσουμε τον ημερήσιο στόχο σου',
    subtitle: 'Λίγα στοιχεία και ξεκινάμε.',
    suggestedGoal: 'Προτεινόμενος ημερήσιος στόχος',
    changeBelow: 'Άλλαξέ τον παρακάτω αν προτιμάς δικό σου στόχο.',
    enterWeight: 'Γράψε το βάρος σου για να δεις μια πρόταση.',
    goalLabel: (units: string) => `Ημερήσιος στόχος (${units})`,
    goalA11y: (unitName: string) => `Ημερήσιος στόχος σε ${unitName}`,
    goalRange: (min: string, max: string, units: string) =>
      `Γράψε έναν στόχο από ${min} έως ${max} ${units}`,
    unitsLabel: 'Μονάδες',
    start: 'Ξεκίνα',
    permissionNote:
      'Θα σου ζητήσουμε άδεια για ειδοποιήσεις, ώστε να σου φτάνουν οι υπενθυμίσεις.',
  },

  day: {
    empty: 'Καμία καταγραφή αυτή τη μέρα.',
    add: 'Προσθήκη καταγραφής',
    addA11y: (amount: string) => `Προσθήκη ${amount} σε αυτή τη μέρα`,
    deleteA11y: (amount: string, time: string) => `Διαγραφή ${amount} στις ${time}`,
    done: 'Τέλος',
  },

  settings: {
    title: 'Ρυθμίσεις',
    sectionGoal: 'ΗΜΕΡΗΣΙΟΣ ΣΤΟΧΟΣ',
    sectionUnits: 'ΜΟΝΑΔΕΣ',
    sectionSchedule: 'ΠΡΟΓΡΑΜΜΑ',
    sectionCups: 'ΠΟΤΗΡΙΑ',
    sectionReminders: 'ΥΠΕΝΘΥΜΙΣΕΙΣ',
    sectionAbout: 'ΠΛΗΡΟΦΟΡΙΕΣ',
    suggested: 'Προτεινόμενος',
    useSuggested: 'Χρήση πρότασης',
    useSuggestedA11y: 'Χρήση του προτεινόμενου στόχου',
    goalLabel: 'Ημερήσιος στόχος (ml / L)',
    goalA11y: 'Ημερήσιος στόχος σε χιλιοστόλιτρα',
    goalRange: (min: string, max: string) =>
      `Γράψε έναν στόχο από ${min} έως ${max} ml`,
    unitsNote: 'Αλλάζει μόνο τον τρόπο εμφάνισης. Όλα αποθηκεύονται σε ml.',
    presetSizes: 'Έτοιμα μεγέθη (ml)',
    cupA11y: (index: number) => `Μέγεθος ποτηριού ${index} σε χιλιοστόλιτρα`,
    presetSizesOz: 'Έτοιμα μεγέθη (oz)',
    cupA11yOz: (index: number) => `Μέγεθος ποτηριού ${index} σε ουγκιές`,
    defaultCup: 'Προεπιλεγμένο ποτήρι',
    defaultCupA11y: (amount: string) => `Προεπιλεγμένο ποτήρι: ${amount}`,
    cupNote: 'Καταγράφεται όταν αγγίζεις το κουμπί γρήγορης καταγραφής σε μια υπενθύμιση.',
    bottleLabel: (units: string) => `Το μπουκάλι μου (${units})`,
    bottleA11y: (unitName: string) => `Μέγεθος μπουκαλιού σε ${unitName}`,
    bottleNote: 'Κατάγραψε μισό ή ολόκληρο μπουκάλι στο Σήμερα. Άφησέ το κενό για να χρησιμοποιείς ποτήρια.',
    reminders: 'Υπενθυμίσεις',
    health: 'Υγεία',
    healthNote: 'Αποθηκεύει στην Υγεία το νερό που καταγράφεις. Το Sip δεν διαβάζει ποτέ τα δεδομένα υγείας σου.',
    healthDenied: 'Επίτρεψε το Sip στην εφαρμογή Υγεία: Κοινή χρήση → Εφαρμογές → Sip.',
    quietMode: 'Ήσυχη λειτουργία',
    quietNote: (time: string) => `Ένας έλεγχος στις ${time}, μόνο αν είσαι κάτω από τον μισό στόχο.`,
    enableInIosSettings: 'Ενεργοποίησε τις ειδοποιήσεις στις Ρυθμίσεις του iOS',
    version: (version: string) => `Έκδοση ${version}`,
    privacyNote: 'Οι καταγραφές σου και οι ρυθμίσεις μένουν σε αυτή τη συσκευή. Στέλνονται μόνο ανώνυμα στατιστικά χρήσης.',
    rate: 'Βαθμολόγησε το Sip',
    rateA11y: 'Βαθμολόγησε το Sip στο App Store',
  },

  fields: {
    weightLabel: 'Το βάρος σου (kg)',
    weightA11y: 'Το βάρος σου σε κιλά',
    weightLabelLb: 'Το βάρος σου (lb)',
    weightA11yLb: 'Το βάρος σου σε λίβρες',
    activityLabel: 'Επίπεδο δραστηριότητας',
    sedentary: 'Λίγη κίνηση',
    moderate: 'Μέτρια κίνηση',
    active: 'Πολλή κίνηση',
    wakeLabel: 'Ξυπνάω γύρω στις',
    sleepLabel: 'Κοιμάμαι γύρω στις',
    wakeA11y: (time: string) => `Ξύπνημα στις ${time}`,
    sleepA11y: (time: string) => `Ύπνος στις ${time}`,
    showMl: 'Εμφάνιση σε χιλιοστόλιτρα',
    showOz: 'Εμφάνιση σε ουγκιές',
    unitNameMl: 'χιλιοστόλιτρα',
    unitNameOz: 'ουγκιές',
  },

  widget: {
    add: (amount: string) => `+${amount}`,
    toGo: (amount: string) => `Μένουν ${amount}`,
    done: 'Στόχος επιτεύχθηκε',
  },

  notice: {
    paceTitle: 'Λίγο πιο αργά',
    paceBody: (limit: string) =>
      `Πάνω από ${limit} την τελευταία ώρα. Τα νεφρά αποβάλλουν μόνο περίπου τόσο την ώρα, και όταν πίνεις πιο γρήγορα αραιώνεται το νάτριο στο αίμα σου. Καλύτερα σταθερές γουλιές παρά μονορούφι.`,
    paceTail: 'Πονοκέφαλος, ναυτία ή θολούρα; Μίλα με έναν γιατρό.',
    dailyTitle: 'Πολύ νερό σήμερα',
    dailyBody: (total: string, low: string, high: string) =>
      `Πάνω από ${total} σήμερα. Οι περισσότερες συστάσεις κυμαίνονται από ${low} έως ${high} την ημέρα, μαζί με το φαγητό — περισσότερο είναι εντάξει αν έχεις ιδρώσει πολύ. Από εδώ και πέρα, άφησε τη δίψα να σε καθοδηγεί.`,
    learnMore: 'Γιατί έχει σημασία',
    learnMoreA11y: 'Γιατί έχει σημασία — ανοίγει μια ιστοσελίδα',
  },

  notifications: {
    quickLog: (amount: string) => `Προσθήκη ${amount}`,
    snooze: 'Όχι τώρα (1 ώρα)',
    messages: [
      ['Ώρα για νερό 💧', 'Ένα ποτηράκι τώρα και συνεχίζεις σωστά.'],
      ['Πώς πάμε με το νερό;', 'Μια γουλιά και το σώμα σου θα σ’ ευχαριστεί.'],
      ['Διάλειμμα για νερό', 'Μικρές γουλιές, μεγάλη διαφορά.'],
      ['Διψάς;', 'Ένα ποτήρι νερό τώρα θα έπεφτε τέλεια.'],
      ['Συνέχισε έτσι', 'Είσαι πιο κοντά στον σημερινό στόχο απ’ όσο νομίζεις.'],
      ['Μια γουλιά;', 'Κάνε ένα μικρό διάλειμμα για λίγο νερό.'],
      ['Ώρα για ένα ποτήρι', 'Καλύτερα ένα τώρα παρά να κυνηγάς τον στόχο αργότερα.'],
      ['Λίγη δροσιά', 'Λίγο νερό κάνει μεγάλη δουλειά.'],
    ] as Array<[string, string]>,
    softMessages: [
      ['Τα λέμε αργότερα', 'Όποτε βρεις μια στιγμή, ένα ποτήρι νερό.'],
      ['Χωρίς βιασύνη', 'Πιες όποτε σε βολεύει. Θα είμαστε διακριτικοί.'],
      ['Ακόμα εδώ', 'Λίγο νερό, όποτε θες.'],
      ['Ένα απαλό σκούντημα', 'Γεμάτη μέρα; Θα αραιώσουμε τις ειδοποιήσεις.'],
    ] as Array<[string, string]>,
  },
};
