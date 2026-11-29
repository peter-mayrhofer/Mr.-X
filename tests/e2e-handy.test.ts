// Handy-Prüfung (E-85): Alle Bildschirme des Klick-Prototyps (Beispieldaten) in allen fünf Sprachen bei 360 px Breite –
// die Seite darf nie breiter als der Bildschirm sein (sonst rutscht sie am Handy seitlich weg, wie in der Verwaltung).
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { ViteDevServer } from "vite";
import { chromium, type Browser } from "playwright";
import { startApp } from "./helpers.ts";

const PORT = 5202;
const SPRACHEN = ["de", "en", "es", "it", "tr"];
let vite: ViteDevServer;
let browser: Browser;

beforeAll(async () => {
  vite = await startApp(PORT);
  browser = await chromium.launch();
}, 120_000);

afterAll(async () => {
  await browser?.close();
  await vite?.close();
});

describe("Handy: nichts ragt über den Bildschirm", { timeout: 300_000 }, () => {
  it("alle Prototyp-Bildschirme, alle Sprachen, 360 px", async () => {
    const zuBreit: string[] = [];
    for (const sprache of SPRACHEN) {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, reducedMotion: "reduce" });
      await ctx.addInitScript((s) => localStorage.setItem("mrx.sprache", s), sprache);
      const p = await ctx.newPage();
      await p.goto(`http://127.0.0.1:${PORT}/#/prototyp`);
      await p.locator("a[href^='#/prototyp/']").first().waitFor();
      const nummern = await p.$$eval("a[href^='#/prototyp/']", (as) => as.map((a) => a.getAttribute("href")!.split("/").pop()!));
      expect(nummern.length).toBeGreaterThan(15);
      for (const n of nummern) {
        await p.goto(`http://127.0.0.1:${PORT}/#/prototyp/${n}`);
        // Bildschirme mit Karte sind „fixed“ und haben keine Höhe im Fluss – darum nur auf Inhalt warten
        await p.waitForFunction(() => (document.querySelector("#app")?.querySelectorAll("*").length ?? 0) > 20);
        await p.waitForTimeout(500);
        const r = await p.evaluate(() => {
          const zuviel = document.documentElement.scrollWidth - document.documentElement.clientWidth;
          const wer = [...document.querySelectorAll("body *")]
            .filter((e) => {
              const b = e.getBoundingClientRect();
              return b.width > 0 && b.right > innerWidth + 1 && getComputedStyle(e).position !== "fixed";
            })
            .slice(0, 3)
            .map((e) => `${e.tagName.toLowerCase()}.${[...e.classList].filter((c) => !c.startsWith("svelte-")).join(".")}`);
          return { zuviel, wer };
        });
        if (r.zuviel > 0) zuBreit.push(`${sprache} #${n}: ${r.zuviel} px (${r.wer.join(", ")})`);
      }
      await ctx.close();
    }
    expect(zuBreit).toEqual([]);
  });
});
