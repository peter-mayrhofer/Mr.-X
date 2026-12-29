// Ende-zu-Ende: Übungsspiel mit Computer-Teams (E-78) und Android-QR auf dem Team-Flyer (E-77).
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { ViteDevServer } from "vite";
import { chromium, type Browser, type Page } from "playwright";
import { PROTOKOLL } from "../shared/src/index.ts";
import { T } from "../app/src/texte.ts";
import { call, join, resetServer, startApp, superAdminToken, val, type Device } from "./helpers.ts";

const G = "linz-uebung";
const PORT = 5200;
let vite: ViteDevServer;
let browser: Browser;
let p: Page;
let admin: Device;
const run = (action: string, extra: Record<string, unknown> = {}) => call(admin.token, { action, gameId: G, ...extra });
const botIds = async () =>
  Object.entries((await val(`games/${G}/teams`)) as Record<string, { uebung?: boolean }>)
    .filter(([, t]) => t.uebung)
    .map(([id]) => id);

beforeAll(async () => {
  await resetServer();
  const sa = await superAdminToken();
  await call(sa, { action: "createGame", gameId: G, name: "Übungs-Test", template: "linz", adminPassword: "admin1234" });
  admin = await join(G, "admin", "Vorab", "admin1234");
  await run("setSecret", { kind: "teamPw", value: "falke27" });
  await run("setConfig", { config: { trial: true } });
  vite = await startApp(PORT);
  browser = await chromium.launch();
}, 120_000);

afterAll(async () => {
  await browser?.close();
  await vite?.close();
});

describe("Übungsspiel", { timeout: 60_000 }, () => {
  it("Computer-Teams anlegen und loslaufen lassen", async () => {
    p = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" })).newPage();
    // Bildschirm-Sperre mitzählen: aktiv = angefordert und nicht wieder freigegeben
    await p.addInitScript(() => {
      const w = window as unknown as { wachAn: number };
      w.wachAn = 0;
      Object.defineProperty(navigator, "wakeLock", {
        value: { request: async () => (w.wachAn++, { release: async () => void w.wachAn-- }) },
      });
    });
    const wach = () => p.evaluate(() => (window as unknown as { wachAn: number }).wachAn);
    await p.goto(`http://127.0.0.1:${PORT}/#/staff/admin?g=${G}`);
    await p.getByLabel(T.staffLogin.name).fill("Peter");
    await p.getByLabel(T.staffLogin.adminPasswort).fill("admin1234");
    await p.getByRole("button", { name: T.staffLogin.los, exact: true }).click();
    await p.getByRole("link", { name: T.admin.nav.steuerung }).click();
    await p.getByRole("heading", { name: T.uebung.titel }).waitFor();
    await p.getByRole("button", { name: T.uebung.anlegen }).click();
    await expect.poll(async () => (await botIds()).length).toBe(4);
    expect(await wach()).toBe(0);
    await p.getByRole("button", { name: T.uebung.loslaufen }).click();
    // am Handy würde der Bildschirm sonst ausgehen und die Computer-Teams blieben stehen
    await expect.poll(wach).toBe(1);
    const ids = await botIds();
    await expect.poll(async () => (await Promise.all(ids.map((id) => val(`games/${G}/positions/${id}`)))).every(Boolean)).toBe(true);
    const vorher = await val(`games/${G}/positions/${ids[0]}`);
    // nach dem nächsten Takt (5 s) ein Stück weiter
    await expect.poll(async () => (await val(`games/${G}/positions/${ids[0]}`)).t, { timeout: 12_000 }).toBeGreaterThan(vorher.t);
    // weiter, während die Spielleitung in „Live“ zuschaut (der Treiber hängt nicht an der Steuerung)
    await p.getByRole("link", { name: T.admin.nav.live }).first().click();
    const inLive = (await val(`games/${G}/positions/${ids[0]}`)).t;
    await expect.poll(async () => (await val(`games/${G}/positions/${ids[0]}`)).t, { timeout: 12_000 }).toBeGreaterThan(inLive);
    await p.getByRole("link", { name: T.admin.nav.steuerung }).first().click();
    await p.getByRole("button", { name: T.uebung.anhalten }).click();
    await expect.poll(wach).toBe(0);
  });

  it("Team-Flyer: kleiner QR-Code für die Android-App", async () => {
    await p.getByRole("link", { name: T.admin.nav.teams }).click();
    await p.getByRole("tab", { name: T.admin.zugaenge }).click();
    await p.emulateMedia({ media: "print" });
    const apk = p.locator(".sheet.team .apk");
    expect(await apk.locator("svg").count()).toBe(1);
    expect(await apk.innerText()).toContain(T.druck.android.toUpperCase());
    await p.emulateMedia({ media: "screen" });
  });

  it("Fehler in der App landen im Protokoll (E-79)", async () => {
    await p.evaluate(() =>
      setTimeout(() => {
        throw new Error("Testfehler für das Protokoll");
      }),
    );
    await expect
      .poll(
        async () =>
          Object.values((await val(`games/${G}/audit`)) as Record<string, { action: string; details: string }>).find(
            (e) => e.action === PROTOKOLL.appFehler,
          )?.details,
      )
      .toMatch(/^Error: Testfehler für das Protokoll.* – #\/spiel – Browser, /);
  });

  it("Computer-Team fängt Agent Nobody von selbst – Übergabe wie im Spiel (E-83)", async () => {
    const [mrx, jaeger, a, b] = await botIds();
    // Hauptplatz; vor dem Start hinstellen (im Spiel wäre der Sprung „unplausibel“)
    const HP = { lat: 48.3059, lng: 14.2862 };
    await run("setConfig", { config: { headStartMin: 0 } });
    const hinstellen = {
      [mrx!]: HP,
      [jaeger!]: { lat: HP.lat + 0.0001, lng: HP.lng }, // 11 m – sieht Agent Nobody
      [a!]: { lat: HP.lat + 0.004, lng: HP.lng },
      [b!]: { lat: HP.lat - 0.004, lng: HP.lng },
    };
    // der Server nimmt pro Team höchstens einen Standort pro Sekunde – die letzten Schritte von eben sind evtl. jünger
    await expect
      .poll(async () => {
        await run("uebungZug", { pos: hinstellen });
        return (await val(`games/${G}/positions/${mrx}`)).lat;
      })
      .toBe(HP.lat);
    await run("startGame", { mrx });
    const q = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" })).newPage();
    // ohne Kartendienst (kein Straßennetz): gefangen wird trotzdem – der Test hängt so nicht an einem fremden Server (E-85)
    await q.route("https://tiles.openfreemap.org/**", (r) => r.abort());
    await q.goto(`http://127.0.0.1:${PORT}/#/staff/admin?g=${G}`);
    await q.getByLabel(T.staffLogin.name).fill("Peter");
    await q.getByLabel(T.staffLogin.adminPasswort).fill("admin1234");
    await q.getByRole("button", { name: T.staffLogin.los, exact: true }).click();
    await q.getByRole("link", { name: T.admin.nav.steuerung }).click();
    await q.getByRole("button", { name: T.uebung.loslaufen }).click();
    await expect.poll(() => val(`games/${G}/state/mrx`), { timeout: 45_000, interval: 1000 }).toBe(jaeger);
    const h = Object.values(
      (await val(`games/${G}/handovers`)) as Record<string, { type: string; from: string; to: string; byName: string }>,
    );
    expect(h.find((x) => x.type === "fang")).toMatchObject({ from: mrx, to: jaeger, byName: "Peter" });
    await q.getByRole("button", { name: T.uebung.anhalten }).click();
  });

  it("leeres Spielfeld: Computer-Teams warten, statt bei 0°/0° zu landen (E-85)", async () => {
    const L = "leer-uebung";
    await call(await superAdminToken(), { action: "createGame", gameId: L, name: "Leer", template: "leer", adminPassword: "admin1234" });
    const adm = await join(L, "admin", "Vorab", "admin1234");
    await call(adm.token, { action: "setConfig", gameId: L, config: { trial: true } });
    await call(adm.token, { action: "uebungTeams", gameId: L, anzahl: 2 });
    const q = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" })).newPage();
    await q.goto(`http://127.0.0.1:${PORT}/#/staff/admin?g=${L}`);
    await q.getByLabel(T.staffLogin.name).fill("Peter");
    await q.getByLabel(T.staffLogin.adminPasswort).fill("admin1234");
    await q.getByRole("button", { name: T.staffLogin.los, exact: true }).click();
    await q.getByRole("link", { name: T.admin.nav.steuerung }).click();
    await q.getByRole("button", { name: T.uebung.loslaufen }).click();
    await q.waitForTimeout(6000); // länger als ein Takt (5 s)
    expect(Object.keys((await val(`games/${L}/positions`)) ?? {})).toEqual([]);
    await q.getByRole("button", { name: T.uebung.anhalten }).click();
  });
});
