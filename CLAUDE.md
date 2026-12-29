# Agent Nobody – Hinweise für Claude

Live-Geländespiel in der Linzer Innenstadt: Teams jagen Agent Nobody, Spielleitung
und Schiris steuern, das Großbild zeigt die Jagd. Live: https://mister-x.mr-x-ooe.workers.dev. Überblick: `README.md`.

## Mit dem Organisator

- Immer **auf Deutsch** antworten, einfach und ohne Fachjargon. Er ist kein Programmierer und arbeitet unter Windows
  (`C:\Projekte\Mr.-X`). Befehle für ihn als `cmd`-Zeilen angeben.
- **Nie** nach Zugangsdaten fragen oder sie anfassen: Setup-Geheimnis, Organisator-Passwort, Cloudflare-Token,
  Signier-Schlüssel, Team-Passwörter. Er trägt sie selbst ein (GitHub-Secrets, `npm run schluessel`). Passwörter nie
  in Code, Links, QR-Codes oder Browser-Speicher; ein QR-Code gibt nie Zugang ohne Passwort.
- **Design nicht ungefragt ändern.** Ein Design-Feinschliff wurde auf seinen Wunsch komplett zurückgenommen
  (PR #3): Großbuchstaben, Ausrufezeichen, animierter Hintergrund und Siegerehrung bleiben, wie sie sind.

## Aufbau

- `app/` Svelte 5 + TypeScript (Vite). Alle Texte in `app/src/texte.ts` (Deutsch); Übersetzungen der
  ganzen App in `app/src/texte/{en,es,it,tr}.ts`, typgeprüft gegen `texte.ts` – neue Texte in allen fünf Sprachen
  anlegen, auch für Spielleitung und Schiri. Chat-Meldungen, Push-Titel und Protokoll vom Server in
  `shared/src/sprachen/` (E-67, E-68). Android-App: `app/android/` (Capacitor).
- `server/` Cloudflare Worker, ein Spielraum (Durable Object) pro Spiel, D1, Web Push. Regeln in `server/src/ablauf.ts`
  und `server/src/actions/`. Chat-/Server-Meldungen in `shared/src/meldungen.ts`, Push-Titel in `shared/src/push.ts`,
  Protokoll-Texte in `shared/src/protokoll.ts`.
- `shared/` Spiel-Logik, Geometrie, Schnittstellen-Vertrag – mit Unit-Tests.
- `tests/` Server-, Rechte-, Last- und Ende-zu-Ende-Tests (lokale Cloudflare-Laufzeit + Playwright).
- `docs/` Handbücher und Technik. Jede Entscheidung mit Begründung als neuer Eintrag in `docs/ENTSCHEIDUNGEN.md`
  (fortlaufend E-xx); Anleitungen für Spielleitung/Teams mitpflegen, wenn sich Bedienung ändert.
- `claude-mods/` Claude-Code-Mods (z. B. Co-Agenten-Panel), nicht Teil der App.

## Prüfen vor jedem Push

```sh
npm run lint        # ESLint + Prettier
npm run check       # TypeScript + Svelte
npm test            # Unit-Tests
npm run test:server # Server- und Ende-zu-Ende-Tests (~10 min)
```

Lokal ausprobieren: `npm run dev:server` und `npm run dev`, dann `http://localhost:5173/#/verwaltung`,
Setup-Geheimnis `lokal`.

## Arbeitsweise und Veröffentlichen

- Standard-Branch ist `claude/vibrant-darwin-2gk2cj`. **Jeder Merge dorthin geht automatisch live** (Workflow
  „Deploy“: Web-App und Android-APK aus demselben Stand). Deshalb Änderungen auf einem eigenen Branch, Pull Request,
  CI abwarten (CI, Android-APK mit Emulator-Test). **Ist alles grün, selbst zusammenführen – ohne auf „mergen“ zu
  warten** (Wunsch des Organisators vom 15.11.2026). Danach kurz prüfen, ob „Deploy“ durchgelaufen ist, und es ihm
  sagen. Bei roter CI nie zusammenführen.
- `server/wrangler.jsonc` enthält keine Datenbank-ID; der Organisator hat seine lokal eingetragen, CI sucht sie über
  den Namen. Nie eine ID committen.
- Nicht ins Repository: Musikdateien (Mixkit-Lizenz), Hilfsskripte für Videoaufnahmen, APKs, `server/geheimnisse*.json`.
- Promo-Material in `promo/`: Präsentation und Video-Quellen mit Ton-Protokollen (`promo/quellen/`). Die alten Videos
  sind mit der Umbenennung (E-86) entfallen, neue folgen.
- Alte Planung und der ursprüngliche Auftrag: `docs/archiv/` (nur Nachverfolgung).
