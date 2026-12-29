// Organisator-Konten (E-84): mit Gratis-Code erstellen, Anmeldung mit E-Mail + Passwort, nur eigene Spiele und Vorlagen,
// Ablauf und Verlängern, Abo (E-87), Verwaltung durch den Eigentümer (Codes, Konten, Eigentümer-Konto).
import { beforeAll, describe, expect, it } from "vitest";
import { call, join, kontoAendern, reason, resetServer, SUPER_PW, superAdminToken, val } from "./helpers.ts";

let eig = ""; // Eigentümer (Organisator-Passwort)
let codeA = "";
let a = ""; // Konto Verein A
let b = ""; // Konto Verein B
const PW = "vereinsheim-2026";
const MONAT = 30 * 24 * 3600_000;

const ok = async (token: string | null, data: Record<string, unknown>, ip?: string) => {
  const r = await call(token, data, ip);
  if (r.error) throw new Error(`${String(data.action)}: ${r.error.message}`);
  return r.result!;
};
const code = async (max: number, monate: number) => (await ok(eig, { action: "codeErstellen", max, monate })).code as string;
const erstellen = (email: string, c: string, ip?: string, passwort = PW) =>
  call(null, { action: "kontoErstellen", email, passwort, code: c }, ip);
const spiel = (token: string, gameId: string) =>
  call(token, { action: "createGame", gameId, name: gameId, template: "leer", adminPassword: "admin1234" });
const spiele = async (token: string) => ((await ok(token, { action: "listGames" })).games as { id: string }[]).map((g) => g.id).sort();

beforeAll(async () => {
  await resetServer();
  eig = await superAdminToken();
}, 60_000);

describe("Gratis-Codes", () => {
  it("nur der Eigentümer erstellt Codes – Anzahl und Laufzeit werden geprüft", async () => {
    expect(reason(await call(null, { action: "codeErstellen", max: 1, monate: 3 }))).toBe("forbidden");
    expect(reason(await call(eig, { action: "codeErstellen", max: 0, monate: 3 }))).toBe("invalid");
    expect(reason(await call(eig, { action: "codeErstellen", max: 1, monate: 2 }))).toBe("invalid");
    codeA = await code(2, 3);
    expect(codeA).toMatch(/^AGN-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/);
  });

  it("Konto erstellen: gilt so lange wie der Code sagt, Code wird mitgezählt", async () => {
    // Groß/klein und Bindestriche egal
    a = (
      await ok(null, {
        action: "kontoErstellen",
        email: "Verein-A@Beispiel.at",
        passwort: PW,
        code: codeA.toLowerCase().replaceAll("-", " "),
      })
    ).token as string;
    const i = (await ok(a, { action: "kontoInfo" })) as {
      konto: { email: string; rolle: string; bisAt: number; codes: string[] };
      eigentuemer: boolean;
    };
    expect(i.eigentuemer).toBe(false);
    expect(i.konto).toMatchObject({ email: "verein-a@beispiel.at", rolle: "organisator", codes: [codeA] });
    expect(i.konto.bisAt).toBeGreaterThan(Date.now() + 2.9 * MONAT);
    expect(i.konto.bisAt).toBeLessThan(Date.now() + 3.2 * MONAT);
    const liste = (await ok(eig, { action: "codeListe" })).codes as { code: string; benutzt: number; max: number }[];
    expect(liste.find((c) => c.code === codeA)).toMatchObject({ benutzt: 1, max: 2 });
  });

  it("gleiche E-Mail nur einmal; E-Mail und Passwort werden geprüft", async () => {
    expect(reason(await erstellen("verein-a@BEISPIEL.at", codeA))).toBe("emailTaken");
    expect(reason(await erstellen("keine-mail", codeA))).toBe("invalid");
    expect(reason(await erstellen("kurz@beispiel.at", codeA, undefined, "kurz"))).toBe("invalid");
  });

  it("E-Mails durchprobieren (mit gültigem Code) zählt als Fehlversuch (E-85)", async () => {
    const ip = "198.51.100.78";
    const c = await code(100, 1);
    for (let i = 0; i < 5; i++) expect(reason(await erstellen("verein-a@beispiel.at", c, ip))).toBe("emailTaken");
    expect(reason(await erstellen("verein-a@beispiel.at", c, ip))).toBe("tooMany");
  });

  it("Code aufgebraucht, falsch oder gesperrt", async () => {
    b = (await ok(null, { action: "kontoErstellen", email: "verein-b@beispiel.at", passwort: PW, code: codeA })).token as string;
    expect(reason(await erstellen("verein-c@beispiel.at", codeA))).toBe("badCode"); // 2 von 2 benutzt
    expect(reason(await erstellen("verein-c@beispiel.at", "MRX-AAAA-AAAA"))).toBe("badCode");
    const gesperrt = await code(5, 1);
    await ok(eig, { action: "codeSperren", code: gesperrt, aktiv: false });
    expect(reason(await erstellen("verein-c@beispiel.at", gesperrt))).toBe("badCode");
    await ok(eig, { action: "codeSperren", code: gesperrt, aktiv: true });
    expect(reason(await erstellen("verein-c@beispiel.at", gesperrt))).toBeUndefined();
  });

  it("Rate-Limit: 5 falsche Codes, dann auch der richtige gesperrt", async () => {
    const ip = "198.51.100.41";
    const gut = await code(1, 1);
    for (let i = 0; i < 5; i++) expect(reason(await erstellen(`rate${i}@beispiel.at`, `MRX-ZZZZ-ZZZ${i + 2}`, ip))).toBe("badCode");
    expect(reason(await erstellen("rate@beispiel.at", gut, ip))).toBe("tooMany");
  });
});

describe("Anmeldung", () => {
  it("die eigene Anmeldung leert nicht den Zähler fürs Organisator-Passwort (E-85)", async () => {
    const ip = "198.51.100.77";
    for (let i = 0; i < 4; i++)
      expect(reason(await call(null, { action: "superLogin", password: `falsch-${i}-xxxx` }, ip))).toBe("wrongSecret");
    expect(reason(await call(null, { action: "kontoLogin", email: "verein-a@beispiel.at", passwort: PW }, ip))).toBeUndefined();
    expect(reason(await call(null, { action: "superLogin", password: "falsch-5-xxxx" }, ip))).toBe("wrongSecret");
    expect(reason(await call(null, { action: "superLogin", password: SUPER_PW }, ip))).toBe("tooMany");
  });

  it("richtig; falsches Passwort und unbekannte E-Mail sehen gleich aus", async () => {
    expect(typeof (await ok(null, { action: "kontoLogin", email: " VEREIN-A@beispiel.at ", passwort: PW })).token).toBe("string");
    expect(reason(await call(null, { action: "kontoLogin", email: "verein-a@beispiel.at", passwort: "falsch-falsch" }))).toBe(
      "wrongSecret",
    );
    expect(reason(await call(null, { action: "kontoLogin", email: "niemand@beispiel.at", passwort: PW }))).toBe("wrongSecret");
  });
});

describe("Spiele und Vorlagen eines Kontos", () => {
  it("jedes Konto sieht nur seine Spiele, der Eigentümer alle", async () => {
    expect((await spiel(a, "verein-a-1")).error).toBeUndefined();
    expect((await spiel(b, "verein-b-1")).error).toBeUndefined();
    expect((await spiel(eig, "eigentuemer-1")).error).toBeUndefined();
    expect(await spiele(a)).toEqual(["verein-a-1"]);
    expect(await spiele(b)).toEqual(["verein-b-1"]);
    expect(await spiele(eig)).toEqual(["eigentuemer-1", "verein-a-1", "verein-b-1"]);
  });

  it("fremdes Konto: kein Archivieren, Löschen, Ändern, Betreten ohne Passwort", async () => {
    const g = { gameId: "verein-a-1" };
    expect(reason(await call(b, { action: "archiveGame", ...g }))).toBe("forbidden");
    expect(reason(await call(b, { action: "deleteGame", ...g }))).toBe("forbidden");
    expect(reason(await call(b, { action: "setSecret", ...g, kind: "teamPw", value: "falke27" }))).toBe("forbidden");
    expect(reason(await call(b, { action: "join", ...g, role: "admin", name: "Fremd" }))).toBe("wrongSecret");
    // eigenes Konto und Eigentümer dürfen
    expect((await call(a, { action: "join", ...g, role: "admin", name: "Anna" })).error).toBeUndefined();
    expect((await call(eig, { action: "join", ...g, role: "admin", name: "Peter" })).error).toBeUndefined();
    expect((await call(a, { action: "setSecret", ...g, kind: "teamPw", value: "falke27" })).error).toBeUndefined();
  });

  it("Vorlagen sind pro Konto getrennt", async () => {
    const anna = await join("verein-a-1", "admin", "Anna", "admin1234");
    const peter = await join("eigentuemer-1", "admin", "Peter", "admin1234");
    const bert = await join("verein-b-1", "admin", "Bert", "admin1234");
    const id = (await ok(anna.token, { action: "templateSave", gameId: "verein-a-1", name: "Verein A" })).id as string;
    await ok(peter.token, { action: "templateSave", gameId: "eigentuemer-1", name: "Eigentümer" });
    const namen = async (d: { token: string }, gameId: string) =>
      ((await ok(d.token, { action: "templateList", gameId })).templates as { name: string }[]).map((t) => t.name);
    expect(await namen(anna, "verein-a-1")).toEqual(["Verein A"]);
    expect(await namen(peter, "eigentuemer-1")).toEqual(["Eigentümer"]);
    expect(await namen(bert, "verein-b-1")).toEqual([]);
    expect(reason(await call(bert.token, { action: "templateLoad", gameId: "verein-b-1", id }))).toBe("notFound");
    await ok(bert.token, { action: "templateDelete", gameId: "verein-b-1", id });
    expect(await namen(anna, "verein-a-1")).toEqual(["Verein A"]);
  });
});

describe("Ablauf und Verlängern", () => {
  it("abgelaufen: kein neues Spiel, bestehende Spiele gehen weiter", async () => {
    await kontoAendern("verein-a@beispiel.at", { bisAt: Date.now() - 1000 });
    expect(reason(await spiel(a, "verein-a-2"))).toBe("expired");
    expect(await spiele(a)).toEqual(["verein-a-1"]);
    expect((await call(a, { action: "join", gameId: "verein-a-1", role: "admin", name: "Anna" })).error).toBeUndefined();
  });

  it("neuen Code einlösen verlängert; denselben Code nicht zweimal", async () => {
    const neu = await code(10, 1);
    const bis = (await ok(a, { action: "codeEinloesen", code: neu })).bisAt as number;
    expect(bis).toBeGreaterThan(Date.now() + 0.9 * MONAT);
    expect((await spiel(a, "verein-a-2")).error).toBeUndefined();
    expect(reason(await call(a, { action: "codeEinloesen", code: neu }))).toBe("badCode");
    expect(reason(await call(null, { action: "codeEinloesen", code: neu }))).toBe("unauthenticated");
  });

  it("unbegrenzter Code: gilt für immer, auch nach weiterem Einlösen", async () => {
    await ok(a, { action: "codeEinloesen", code: await code(1, 0) });
    expect(((await ok(a, { action: "kontoInfo" })).konto as { bisAt: number | null }).bisAt).toBeNull();
    await ok(a, { action: "codeEinloesen", code: await code(1, 3) });
    expect(((await ok(a, { action: "kontoInfo" })).konto as { bisAt: number | null }).bisAt).toBeNull();
  });
});

describe("Abo (E-87)", () => {
  const abo = async (token: string) =>
    (await ok(token, { action: "kontoInfo" })).konto as { bisAt: number | null; abo: { plan: string; gekuendigt: boolean } | null };
  const TAG = 24 * 3600_000;
  let c = "";

  it("ohne Code mit Abo – außer der Eigentümer schaltet es aus (E-88)", async () => {
    const neu = { action: "kontoErstellen", email: "abo@beispiel.at", passwort: PW, plan: "monat" };
    expect(await ok(null, { action: "aboStand" })).toEqual({ offen: true }); // Standard, nie umgeschaltet
    expect(reason(await call(a, { action: "aboOeffnen", offen: false }))).toBe("forbidden");
    expect(reason(await call(null, { action: "aboOeffnen", offen: false }))).toBe("forbidden");
    await ok(eig, { action: "aboOeffnen", offen: false });
    expect(await ok(null, { action: "aboStand" })).toEqual({ offen: false });
    expect(reason(await call(null, neu, "198.51.100.90"))).toBe("badCode");
    await ok(eig, { action: "aboOeffnen", offen: true });
    expect(await ok(null, { action: "aboStand" })).toEqual({ offen: true });
    expect(reason(await call(null, { ...neu, plan: "ewig" }, "198.51.100.91"))).toBe("invalid");
    expect(reason(await call(null, { ...neu, plan: "toString" }, "198.51.100.91"))).toBe("invalid");
    c = (await ok(null, neu, "198.51.100.91")).token as string;
    const i = await abo(c);
    expect(i.abo).toMatchObject({ plan: "monat", gekuendigt: false });
    expect(i.bisAt! - Date.now()).toBeGreaterThan(27 * TAG);
    expect(i.bisAt! - Date.now()).toBeLessThan(32 * TAG);
    // falscher Code bleibt falsch, auch wenn es ohne ginge
    expect(reason(await erstellen("abo2@beispiel.at", "AGN-AAAA-AAAA", "198.51.100.92"))).toBe("badCode");
  });

  it("höchstens 5 neue Konten ohne Code je IP – auch gleichzeitig", async () => {
    const r = await Promise.all(
      Array.from({ length: 8 }, (_, i) =>
        call(null, { action: "kontoErstellen", email: `viele${i}@beispiel.at`, passwort: PW, plan: "jahr" }, "198.51.100.93"),
      ),
    );
    expect(r.filter((x) => !x.error)).toHaveLength(5);
    expect(r.filter((x) => reason(x) === "tooMany")).toHaveLength(3);
    await ok(eig, { action: "aboOeffnen", offen: false });
  });

  it("verlängert sich von selbst", async () => {
    // vom 31. Jänner 2020 an: am Monatsende auf den letzten Tag, nie in den übernächsten Monat (dann wäre es der 1.–3.)
    await kontoAendern("abo@beispiel.at", { bisAt: Date.UTC(2020, 0, 31, 12) });
    expect(new Date((await abo(c)).bisAt!).getUTCDate()).toBe(28);
    await kontoAendern("abo@beispiel.at", { bisAt: Date.now() - 40 * TAG });
    const i = await abo(c);
    expect(i.bisAt).toBeGreaterThan(Date.now());
    expect(i.bisAt! - Date.now()).toBeLessThan(32 * TAG);
    expect((await spiel(c, "abo-1")).error).toBeUndefined();
  });

  it("gekündigt: gilt bis zum Ende, dann abgelaufen; neu abschließen verschenkt keine Zeit", async () => {
    const bis = (await abo(c)).bisAt!;
    await ok(c, { action: "aboKuendigen" });
    expect(await abo(c)).toMatchObject({ bisAt: bis, abo: { gekuendigt: true } });
    // solange es noch gilt: neues Abo beginnt erst danach
    await ok(c, { action: "aboAbschliessen", plan: "jahr" });
    expect(await abo(c)).toMatchObject({ bisAt: bis, abo: { plan: "jahr", gekuendigt: false } });
    await ok(c, { action: "aboKuendigen" });
    await kontoAendern("abo@beispiel.at", { bisAt: Date.now() - 1000 });
    expect(reason(await spiel(c, "abo-2"))).toBe("expired");
    await ok(c, { action: "aboAbschliessen", plan: "jahr" });
    expect((await abo(c)).bisAt! - Date.now()).toBeGreaterThan(364 * TAG);
    expect((await spiel(c, "abo-2")).error).toBeUndefined();
  });

  it("Code im laufenden Abo verlängert; ein unbegrenzter Code ersetzt das Abo", async () => {
    const bis = (await abo(c)).bisAt!;
    await ok(c, { action: "codeEinloesen", code: await code(1, 1) });
    const i = await abo(c);
    expect(i.bisAt! - bis).toBeGreaterThan(27 * TAG);
    expect(i.abo).toMatchObject({ plan: "jahr", gekuendigt: false });
    await ok(c, { action: "codeEinloesen", code: await code(1, 0) });
    expect(await abo(c)).toMatchObject({ bisAt: null, abo: null });
    expect(reason(await call(c, { action: "aboAbschliessen", plan: "jahr" }))).toBe("invalid");
    expect(reason(await call(null, { action: "aboAbschliessen", plan: "jahr" }))).toBe("unauthenticated");
  });
});

describe("Verwaltung durch den Eigentümer", () => {
  it("Organisator-Passwort: kein Konto, aber Eigentümer", async () =>
    expect(await ok(eig, { action: "kontoInfo" })).toEqual({ konto: null, eigentuemer: true }));

  it("Eigentümer-Konto: nur der Eigentümer legt es an, dann gleiche Rechte wie das Organisator-Passwort", async () => {
    expect(reason(await call(a, { action: "eigentuemerAnlegen", email: "peter@beispiel.at", passwort: PW }))).toBe("forbidden");
    await ok(eig, { action: "eigentuemerAnlegen", email: "peter@beispiel.at", passwort: PW });
    const p = (await ok(null, { action: "kontoLogin", email: "peter@beispiel.at", passwort: PW })).token as string;
    expect(await ok(p, { action: "kontoInfo" })).toMatchObject({ eigentuemer: true, konto: { rolle: "eigentuemer", bisAt: null } });
    expect(await spiele(p)).toEqual(["abo-1", "abo-2", "eigentuemer-1", "verein-a-1", "verein-a-2", "verein-b-1"]);
    expect(typeof (await code(1, 12))).toBe("string");
    // sich selbst sperren/löschen/Passwort setzen nur unter „Mein Konto“ (E-85)
    const ich = ((await ok(p, { action: "kontoInfo" })).konto as { id: string }).id;
    expect(reason(await call(p, { action: "kontoSetzen", id: ich, gesperrt: true }))).toBe("invalid");
    expect(reason(await call(p, { action: "kontoLoeschen", id: ich }))).toBe("invalid");
    expect((await call(p, { action: "archiveGame", gameId: "verein-b-1" })).error).toBeUndefined();
  });

  it("Konten-Liste mit Anzahl Spiele – nur für den Eigentümer", async () => {
    expect(reason(await call(a, { action: "kontoListe" }))).toBe("forbidden");
    const k = (await ok(eig, { action: "kontoListe" })).konten as { email: string; spiele: number }[];
    expect(k.find((x) => x.email === "verein-a@beispiel.at")?.spiele).toBe(2);
    expect(k.find((x) => x.email === "peter@beispiel.at")?.spiele).toBe(0);
  });

  it("Passwort selbst ändern: altes nötig, alte Sitzungen ungültig", async () => {
    expect(reason(await call(a, { action: "kontoPasswort", alt: "falsch-falsch", neu: "neues-passwort-1" }))).toBe("wrongSecret");
    const neu = (await ok(a, { action: "kontoPasswort", alt: PW, neu: "neues-passwort-1" })).token as string;
    expect(reason(await call(a, { action: "listGames" }))).toBe("session");
    a = neu;
    expect(await spiele(a)).toEqual(["verein-a-1", "verein-a-2"]);
  });

  it("Eigentümer setzt ein neues Passwort; sperren beendet Sitzungen und Anmeldung", async () => {
    const id = await kontoAendern("verein-a@beispiel.at", {});
    // Spielleitung über das Konto (ohne Admin-Passwort) und eine mit dem Admin-Passwort
    const g = { gameId: "verein-a-1" };
    const ueberKonto = (await ok(a, { action: "join", ...g, role: "admin", name: "Anna" })).token as string;
    const mitPasswort = await join("verein-a-1", "admin", "Bea", "admin1234");
    const aendern = (t: string) => call(t, { action: "setSecret", ...g, kind: "schiriCode", value: "pfiff42" });
    expect(reason(await aendern(ueberKonto))).toBeUndefined();
    await ok(eig, { action: "kontoSetzen", id, passwort: "vom-eigentuemer-1" });
    expect(reason(await call(a, { action: "listGames" }))).toBe("session");
    // neues Passwort beendet auch die Spiel-Sitzung über das Konto (E-85); die mit Admin-Passwort bleibt
    expect(reason(await aendern(ueberKonto))).toBe("session");
    expect(reason(await aendern(mitPasswort.token))).toBeUndefined();
    a = (await ok(null, { action: "kontoLogin", email: "verein-a@beispiel.at", passwort: "vom-eigentuemer-1" })).token as string;
    await ok(eig, { action: "kontoSetzen", id, gesperrt: true });
    expect(reason(await call(a, { action: "listGames" }))).toBe("session");
    expect(reason(await call(null, { action: "kontoLogin", email: "verein-a@beispiel.at", passwort: "vom-eigentuemer-1" }))).toBe(
      "forbidden",
    );
    await ok(eig, { action: "kontoSetzen", id, gesperrt: false });
    expect(
      reason(await call(null, { action: "kontoLogin", email: "verein-a@beispiel.at", passwort: "vom-eigentuemer-1" })),
    ).toBeUndefined();
  });

  it("Konto löschen: Anmeldung weg, seine Spiele bleiben beim Eigentümer", async () => {
    const id = await kontoAendern("verein-b@beispiel.at", {});
    expect(await val("secrets/verein-b-1/konto")).toBe(id);
    await ok(eig, { action: "kontoLoeschen", id });
    expect(reason(await call(null, { action: "kontoLogin", email: "verein-b@beispiel.at", passwort: PW }))).toBe("wrongSecret");
    // auch im Spiel selbst gehört es jetzt dem Eigentümer (Vorlagen!) (E-85)
    expect(await val("secrets/verein-b-1/konto")).toBeNull();
    expect(reason(await call(b, { action: "listGames" }))).toBe("session");
    expect(await spiele(eig)).toContain("verein-b-1");
    const k = (await ok(eig, { action: "kontoListe" })).konten as { email: string }[];
    expect(k.map((x) => x.email)).not.toContain("verein-b@beispiel.at");
    // die E-Mail ist wieder frei
    expect((await erstellen("verein-b@beispiel.at", await code(1, 1))).error).toBeUndefined();
  });
});
