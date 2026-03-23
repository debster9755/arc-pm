export const supportedLanguages = [
  { code: "en", label: "English" },
  { code: "fr", label: "French" },
  { code: "it", label: "Italian" },
  { code: "de", label: "German" },
  { code: "lv", label: "Latvian" },
  { code: "et", label: "Estonian" },
  { code: "ru", label: "Russian" },
  { code: "uk", label: "Ukrainian" },
  { code: "pl", label: "Polish" },
] as const;

export type LanguageCode = (typeof supportedLanguages)[number]["code"];

interface FormTranslations {
  statusUpdate: { label: string; placeholder: string };
  thingsCompleted: { label: string; placeholder: string };
  thingsNext: { label: string; placeholder: string };
  topChallenges: { label: string; placeholder: string };
  topDependencies: { label: string; placeholder: string };
}

export const translations: Record<LanguageCode, FormTranslations> = {
  en: {
    statusUpdate: { label: "Status Update", placeholder: "Describe your current status..." },
    thingsCompleted: { label: "Things Completed", placeholder: "What did you complete this period?" },
    thingsNext: { label: "Things to Target Next", placeholder: "What will you focus on next?" },
    topChallenges: { label: "Top Challenges", placeholder: "What are your biggest blockers?" },
    topDependencies: { label: "Top Dependencies", placeholder: "What are you waiting on from others?" },
  },
  fr: {
    statusUpdate: { label: "Mise \u00e0 jour du statut", placeholder: "D\u00e9crivez votre statut actuel..." },
    thingsCompleted: { label: "T\u00e2ches compl\u00e9t\u00e9es", placeholder: "Qu'avez-vous accompli cette p\u00e9riode ?" },
    thingsNext: { label: "\u00c0 cibler ensuite", placeholder: "Sur quoi allez-vous vous concentrer ?" },
    topChallenges: { label: "Principaux d\u00e9fis", placeholder: "Quels sont vos plus gros blocages ?" },
    topDependencies: { label: "Principales d\u00e9pendances", placeholder: "Qu'attendez-vous des autres ?" },
  },
  it: {
    statusUpdate: { label: "Aggiornamento stato", placeholder: "Descrivi il tuo stato attuale..." },
    thingsCompleted: { label: "Attivit\u00e0 completate", placeholder: "Cosa hai completato in questo periodo?" },
    thingsNext: { label: "Prossimi obiettivi", placeholder: "Su cosa ti concentrerai?" },
    topChallenges: { label: "Sfide principali", placeholder: "Quali sono i tuoi maggiori ostacoli?" },
    topDependencies: { label: "Dipendenze principali", placeholder: "Cosa stai aspettando dagli altri?" },
  },
  de: {
    statusUpdate: { label: "Statusaktualisierung", placeholder: "Beschreiben Sie Ihren aktuellen Status..." },
    thingsCompleted: { label: "Abgeschlossene Aufgaben", placeholder: "Was haben Sie in diesem Zeitraum abgeschlossen?" },
    thingsNext: { label: "N\u00e4chste Ziele", placeholder: "Worauf werden Sie sich als N\u00e4chstes konzentrieren?" },
    topChallenges: { label: "Gr\u00f6\u00dfte Herausforderungen", placeholder: "Was sind Ihre gr\u00f6\u00dften Hindernisse?" },
    topDependencies: { label: "Wichtigste Abh\u00e4ngigkeiten", placeholder: "Worauf warten Sie von anderen?" },
  },
  lv: {
    statusUpdate: { label: "Statusa atjaunin\u0101jums", placeholder: "Aprakstiet savu pa\u0161reiz\u0113jo statusu..." },
    thingsCompleted: { label: "Pabeigtie darbi", placeholder: "Ko esat paveicis \u0161aj\u0101 period\u0101?" },
    thingsNext: { label: "N\u0101kamie m\u0113r\u0137i", placeholder: "Uz ko fokus\u0113sieties t\u0101l\u0101k?" },
    topChallenges: { label: "Galvenie izaicin\u0101jumi", placeholder: "K\u0101di ir j\u016bsu liel\u0101kie \u0161\u0137\u0113r\u0161\u013ci?" },
    topDependencies: { label: "Galven\u0101s atkar\u012bbas", placeholder: "Ko j\u016bs gaid\u0101t no citiem?" },
  },
  et: {
    statusUpdate: { label: "Oleku v\u00e4rskendus", placeholder: "Kirjeldage oma praegust olekut..." },
    thingsCompleted: { label: "L\u00f5petatud \u00fclesanded", placeholder: "Mida olete sel perioodil l\u00f5petanud?" },
    thingsNext: { label: "J\u00e4rgmised eesm\u00e4rgid", placeholder: "Millele keskendute j\u00e4rgmisena?" },
    topChallenges: { label: "Peamised v\u00e4ljakutsed", placeholder: "Millised on teie suurimad takistused?" },
    topDependencies: { label: "Peamised s\u00f5ltuvused", placeholder: "Mida ootate teistelt?" },
  },
  ru: {
    statusUpdate: { label: "\u041e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u0430", placeholder: "\u041e\u043f\u0438\u0448\u0438\u0442\u0435 \u0432\u0430\u0448 \u0442\u0435\u043a\u0443\u0449\u0438\u0439 \u0441\u0442\u0430\u0442\u0443\u0441..." },
    thingsCompleted: { label: "\u0412\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043d\u044b\u0435 \u0437\u0430\u0434\u0430\u0447\u0438", placeholder: "\u0427\u0442\u043e \u0432\u044b \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043b\u0438 \u0437\u0430 \u044d\u0442\u043e\u0442 \u043f\u0435\u0440\u0438\u043e\u0434?" },
    thingsNext: { label: "\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0435 \u0446\u0435\u043b\u0438", placeholder: "\u041d\u0430 \u0447\u0451\u043c \u0432\u044b \u0441\u043e\u0441\u0440\u0435\u0434\u043e\u0442\u043e\u0447\u0438\u0442\u0435\u0441\u044c \u0434\u0430\u043b\u0435\u0435?" },
    topChallenges: { label: "\u0413\u043b\u0430\u0432\u043d\u044b\u0435 \u0432\u044b\u0437\u043e\u0432\u044b", placeholder: "\u041a\u0430\u043a\u0438\u0435 \u0443 \u0432\u0430\u0441 \u043e\u0441\u043d\u043e\u0432\u043d\u044b\u0435 \u043f\u0440\u0435\u043f\u044f\u0442\u0441\u0442\u0432\u0438\u044f?" },
    topDependencies: { label: "\u041e\u0441\u043d\u043e\u0432\u043d\u044b\u0435 \u0437\u0430\u0432\u0438\u0441\u0438\u043c\u043e\u0441\u0442\u0438", placeholder: "\u0427\u0435\u0433\u043e \u0432\u044b \u043e\u0436\u0438\u0434\u0430\u0435\u0442\u0435 \u043e\u0442 \u0434\u0440\u0443\u0433\u0438\u0445?" },
  },
  uk: {
    statusUpdate: { label: "\u041e\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u044f \u0441\u0442\u0430\u0442\u0443\u0441\u0443", placeholder: "\u041e\u043f\u0438\u0448\u0456\u0442\u044c \u0432\u0430\u0448 \u043f\u043e\u0442\u043e\u0447\u043d\u0438\u0439 \u0441\u0442\u0430\u0442\u0443\u0441..." },
    thingsCompleted: { label: "\u0412\u0438\u043a\u043e\u043d\u0430\u043d\u0456 \u0437\u0430\u0432\u0434\u0430\u043d\u043d\u044f", placeholder: "\u0429\u043e \u0432\u0438 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043b\u0438 \u0437\u0430 \u0446\u0435\u0439 \u043f\u0435\u0440\u0456\u043e\u0434?" },
    thingsNext: { label: "\u041d\u0430\u0441\u0442\u0443\u043f\u043d\u0456 \u0446\u0456\u043b\u0456", placeholder: "\u041d\u0430 \u0447\u043e\u043c\u0443 \u0437\u043e\u0441\u0435\u0440\u0435\u0434\u0438\u0442\u0435\u0441\u044c \u0434\u0430\u043b\u0456?" },
    topChallenges: { label: "\u0413\u043e\u043b\u043e\u0432\u043d\u0456 \u0432\u0438\u043a\u043b\u0438\u043a\u0438", placeholder: "\u042f\u043a\u0456 \u0443 \u0432\u0430\u0441 \u043d\u0430\u0439\u0431\u0456\u043b\u044c\u0448\u0456 \u043f\u0435\u0440\u0435\u0448\u043a\u043e\u0434\u0438?" },
    topDependencies: { label: "\u041e\u0441\u043d\u043e\u0432\u043d\u0456 \u0437\u0430\u043b\u0435\u0436\u043d\u043e\u0441\u0442\u0456", placeholder: "\u0427\u043e\u0433\u043e \u0432\u0438 \u043e\u0447\u0456\u043a\u0443\u0454\u0442\u0435 \u0432\u0456\u0434 \u0456\u043d\u0448\u0438\u0445?" },
  },
  pl: {
    statusUpdate: { label: "Aktualizacja statusu", placeholder: "Opisz sw\u00f3j obecny status..." },
    thingsCompleted: { label: "Uko\u0144czone zadania", placeholder: "Co uko\u0144czy\u0142e\u015b w tym okresie?" },
    thingsNext: { label: "Nast\u0119pne cele", placeholder: "Na czym si\u0119 skupisz dalej?" },
    topChallenges: { label: "G\u0142\u00f3wne wyzwania", placeholder: "Jakie s\u0105 Twoje najwi\u0119ksze przeszkody?" },
    topDependencies: { label: "G\u0142\u00f3wne zale\u017cno\u015bci", placeholder: "Na co czekasz od innych?" },
  },
};
