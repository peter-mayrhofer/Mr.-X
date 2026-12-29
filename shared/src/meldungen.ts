// Texte der automatischen System-Meldungen im Chat (vom Server geschrieben) – zentral wie texte.ts der App.
/** Woher eine Meldung kommt – auch die Übersetzungen (sprachen.ts) kennen diese Arten */
export const QUELLE: Record<string, string> = {
  handy: "",
  tracker: " – Standort vom Tracker",
  schiri: " – Standort vom Schiri",
  letzter: " – letzter bekannter Standort",
};

/** Uhrzeit für Meldungen, immer österreichische Zeit (auch auf dem Server) */
export const uhr = (t: number) =>
  new Date(t).toLocaleTimeString("de-AT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Vienna" });

export const M = {
  start: (mrx: string, min: number) => `Spiel gestartet! ${mrx} ist Agent Nobody und hat ${min} Min Vorsprung.`,
  meldung: (mrx: string, src: string, uhr: string) =>
    `Standort von Agent Nobody (${mrx}) gemeldet${QUELLE[src] ?? ""}${src === "letzter" ? ` von ${uhr}` : ""}.`,
  sofort: (mrx: string) => `Sofort-Meldung: Standort von Agent Nobody (${mrx}) auf Anweisung der Spielleitung.`,
  keinStandort: (mrx: string) => `Agent Nobody (${mrx}) konnte nicht gemeldet werden – kein Standort vorhanden.`,
  fang: (neu: string, alt: string, min: number) =>
    `${neu} hat ${alt} gefangen und ist jetzt Agent Nobody! ${min} Min Wartezeit in der Nähe.`,
  strafe: (neu: string, alt: string, min: number) =>
    `Strafübergabe: Die Fahne geht von ${alt} an ${neu}. ${min} Min Wartezeit in der Nähe.`,
  rueckgaengig: (neu: string, alt: string) => `Die Übergabe an ${neu} wurde rückgängig gemacht. ${alt} ist wieder Agent Nobody.`,
  gesperrt: (bereich: string) => `Das Spielfeld wird verkleinert! Gesperrt: ${bereich}.`,
  sperreAngekuendigt: (bereich: string, min: number) =>
    `Achtung: ${bereich} wird in ${min} Min gesperrt! Bitte rechtzeitig aus dem Bereich gehen.`,
  sperreAbgesagt: (bereich: string) => `Entwarnung: ${bereich} wird doch nicht gesperrt.`,
  freigegeben: (bereich: string) => `Bereich wieder freigegeben: ${bereich}.`,
  intervall: (min: number) => `Regeländerung: Agent Nobody wird jetzt alle ${min} Min gemeldet.`,
  wartezeit: (min: number) => `Regeländerung: Wartezeit nach einer Übergabe jetzt ${min} Min.`,
  regeltext: "Die Spielleitung hat die Regeln ergänzt – siehe „Regeln“.",
  pause: "Das Spiel ist pausiert. Bitte stehen bleiben – es geht gleich weiter.",
  weiter: "Weiter geht's! Das Spiel läuft wieder.",
  warteEnde: "Die Wartezeit ist vorbei – ihr dürft weiter!",
  warten: (min: number) => `Ihr wart in der Nähe der Übergabe: ${min} Min stehen bleiben.`,
  gefangen: (min: number) => `Ihr wurdet gefangen: ${min} Min warten, dann geht die Jagd weiter.`,
  vorsprung: (min: number) => `Die Fahne gehört euch – ${min} Min Vorsprung, lauft!`,
  wartenHand: (min: number) => `Die Spielleitung hat euch ${min} Min Wartezeit gegeben.`,
  endphase: (spaetestens: string) =>
    `Endphase! Das Spiel kann ab jetzt jederzeit enden – spätestens um ${spaetestens}. Gebt nochmal alles!`,
  sammelruf: (ort: string) => `Sammelruf: Alle bitte jetzt zum Treffpunkt ${ort}.`,
  sammelrufEnde: "Der Sammelruf ist beendet.",
  geteilt: (alt: string, neu: string) => `${alt} hat sich aufgeteilt: ${alt} und ${neu} spielen jetzt getrennt.`,
  notfall: (team: string) => `${team} hat einen Notfall gemeldet!`,
  pruefen: (alt: string, neu: string, distM?: number) =>
    distM === undefined
      ? `${alt} hat den Fang durch ${neu} gemeldet – ohne aktuelle Standorte. Bitte prüfen und notfalls rückgängig machen.`
      : `${alt} hat den Fang durch ${neu} gemeldet, die Handys waren aber ${distM} m auseinander. Bitte prüfen und notfalls rückgängig machen.`,
  notfallZurueck: (team: string) => `Entwarnung: ${team} hat den Notfall zurückgenommen (Fehlalarm).`,
  ende: (sieger: string) => `Spielende! ${sieger} ist der letzte Agent Nobody und hat gewonnen!`,
  endeOhne: "Spielende! Diesmal gibt es keinen Sieger.",
};
