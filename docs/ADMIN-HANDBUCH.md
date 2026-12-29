# Handbuch für die Spielleitung

Für alle, die ein Agent-Nobody-Spiel vorbereiten und leiten – **ohne Programmierkenntnisse**. Die Einrichtung des Servers
(einmalig, durch den Organisator) steht in [`BETRIEB.md`](BETRIEB.md). Die Anleitung für die Teams steht in
[`TEAM-ANLEITUNG.md`](TEAM-ANLEITUNG.md), den Flyer druckst du direkt aus der App (Schritt 1.4).

Die Adresse der App ist im Folgenden `https://mister-x.mr-x-ooe.workers.dev` – bei einer eigenen Domain entsprechend
ersetzen. Alle Bilder: [`docs/screens/`](screens/) (hell, dunkel und Sonnen-Modus).

**Wer macht was?**

| Rolle | Gerät | Aufgabe |
|---|---|---|
| **Organisator** | Laptop | legt Spiele an, vergibt das Admin-Passwort, kann jedes Spiel öffnen (`#/verwaltung`) |
| **Spielleitung** | Laptop (oder Handy) | bereitet das Spiel vor, startet, steuert, beobachtet, beendet |
| **Schiri** | Handy | begleitet Agent Nobody, trägt Übergaben ein, sieht alle Teams auf der Karte |
| **Team** | 1–2 Handys pro Team | spielt: jagt Agent Nobody oder ist Agent Nobody |
| **Großbild** | Laptop am Beamer | zeigt Karte, Countdown, Rangliste, Ereignisse in der Zentrale |
| **Zuschauer** | Handy (z. B. Eltern) | sieht Agent Nobody, Meldungen und Rangliste – **keine** Standorte der Jäger |

---

## 1. Vor dem Spieltag

### 1.1 Spiel anlegen (Organisator)

1. `https://mister-x.mr-x-ooe.workers.dev/#/verwaltung` öffnen und anmelden: mit **E-Mail und Passwort** deines
   Organisator-Kontos oder als Eigentümer über **„Als Eigentümer anmelden“**.
2. **Neues Spiel** → Name (z. B. „Agent Nobody Linz 2027“), Spiel-Code (wird vorgeschlagen, z. B. `linz-2027`),
   Vorlage **Linz Innenstadt**, **Steyr**, **Wels** oder ein leeres Feld, **Admin-Passwort** für die Spielleitung
   (mindestens 8 Zeichen) → **Anlegen**.
3. Das Admin-Passwort an die Spielleitung weitergeben (nicht per Gruppenchat mit Kindern!).

![Spiele verwalten](screens/hell/21-laptop.jpg)

**Organisator-Konto (E-84):** Wer Spiele anlegen will, braucht ein Konto. In der Verwaltung **„Gratis-Abo
starten“** → Monats- oder Jahres-Abo wählen, E-Mail und Passwort (mindestens 10 Zeichen) eingeben → **Konto erstellen**.
Hat der Betreiber das Abo für alle ausgeschaltet, steht dort **„Neues Konto mit Gratis-Code“**; den Code bekommst du von ihm.
Mit einem Konto siehst du nur **deine eigenen** Spiele und Vorlagen. Unter **Mein Konto** steht, bis wann es gilt; dort
löst du einen neuen Code ein (verlängert das Konto) und änderst dein Passwort. Ist das Konto abgelaufen, kannst du keine
neuen Spiele anlegen – bestehende Spiele laufen weiter. Passwort vergessen: Der Betreiber setzt dir ein neues (die App
verschickt keine Mails).

**Abo (E-87):** Unter **Abo** wählst du **Monats-Abo** oder **Jahres-Abo** → **Für 0 € abschließen**. In der Testphase
kostet es nichts, Zahlungsdaten werden nicht abgefragt. Das Abo verlängert sich von selbst; mit **Abo kündigen** gilt das
Konto noch bis zum angezeigten Tag. Gilt es noch durch einen Code, beginnt das Abo erst danach.

**Als Eigentümer** (Organisator-Passwort oder Eigentümer-Konto) siehst du alle Spiele und zusätzlich:
- **Abo ohne Code erlauben** (Schalter bei den Gratis-Codes, anfangs **an**): An – jeder kann auf der Anmeldeseite mit
  **„Gratis-Abo starten“** selbst ein Konto erstellen und Spiele anlegen. Aus – neue Konten brauchen einen Code;
  bestehende Konten und Abos laufen weiter. Tipp: vor eurem Spieltag ausschalten, denn fremde Spiele verbrauchen
  dasselbe Gratis-Kontingent bei Cloudflare.
- **Gratis-Codes:** wie oft einlösbar (z. B. 1 für eine Person, 20 für einen Verein) und Laufzeit (1, 3, 6, 12 Monate
  oder unbegrenzt) wählen → **Code erstellen** → **Kopieren** und weitergeben. Die Liste zeigt „x von y benutzt“; ein
  Code lässt sich sperren und wieder entsperren.
- **Organisator-Konten:** E-Mail, Gültigkeit, Anzahl Spiele. **Neues Passwort setzen** (sag es der Person selbst),
  **Sperren** (meldet sofort überall ab – auch als Spielleitung in den Spielen, die über das Konto geöffnet wurden)
  oder **Löschen** – die Spiele eines gelöschten Kontos bleiben bei dir. Dein eigenes Konto änderst du nur unter
  **Mein Konto**.
- **Eigentümer-Konto anlegen** (einmal, angemeldet mit dem Organisator-Passwort): danach meldest du dich auch mit E-Mail
  und Passwort an.

### 1.2 Als Spielleitung anmelden

1. Startseite der App → **Spielleitung** → Spiel-Code, dein Name, Admin-Passwort → **Anmelden**.
   (Der Organisator kommt aus der Verwaltung mit **Öffnen** direkt hinein.)
2. Links (am Handy unten) ist das Menü: **Live, Steuerung, Teams & Zugänge, Spielfeld, Protokoll, Chat, Großbild,
   Archiv**. Das Gerät bleibt 7 Tage angemeldet.

> **Tipp für den Laptop: die Agent-Nobody-App.** Statt im Browser geht alles auch in der eigenen App (Windows, später
> Mac und Linux). Unter dem Anmelde-Formular und in der Verwaltung steht dafür ein Download-Knopf, sobald die App am
> Server liegt. Beim ersten Start warnt Windows: **Weitere Informationen → Trotzdem ausführen**. In der App schaltet
> **F11** auf Vollbild; Links zu anderen Seiten öffnen sich im normalen Browser. Ohne Internet zeigt sie „Keine
> Verbindung“ und verbindet sich von selbst wieder. Nur in der App:
> - **Großbild auf Beamer öffnen** (Teams & Zugänge → Zugänge → Karte „Großbild-Link“): öffnet das Großbild in einem
>   eigenen Fenster im Vollbild auf dem zweiten Bildschirm. Gibt es keinen, im Vollbild auf diesem (F11 schaltet um).
> - **Benachrichtigungen**, wenn die App nicht im Vordergrund ist: neue Nachricht eines Teams, neue Warnungen (auch
>   gemeldete Übergaben zur Prüfung) und Notfälle; die Taskleiste blinkt.
> - Gibt es eine neue Version, zeigt die App oben **„Neue Version der Agent-Nobody-App“** – Installer laden und drüber
>   installieren.

### 1.3 Spielfeld prüfen

**Spielfeld** öffnen. Die Vorlage „Linz Innenstadt“ enthält das Spielfeld und die Sperrbereiche zum Verkleinern
(Norden, Süden …), die Vorlagen „Steyr“ und „Wels“ ebenso (Sperrbereiche „bereich-1“ usw. – am besten umbenennen).
Jede Vorlage lässt sich hier auch nachladen; sie ersetzt Spielfeld und Sperrbereiche und gilt erst mit **Speichern**.
Du kannst

- Punkte der roten Grenze **ziehen** (verschieben) oder den kleinen Punkt zwischen zwei Punkten ziehen (einfügen),
- **Sperrbereiche** anlegen, umbenennen, einfärben und ihre **Reihenfolge** festlegen,
- die **Toleranz an Grenzstraßen** einstellen (die Grenzstraßen gehören noch zum Spielfeld),
- **Bonus-Posten** setzen (Punkt ziehen, Namen geben) und nach dem Speichern **QR-Blätter drucken** – ein A4-Blatt pro
  Posten zum Aufhängen. Jäger-Teams scannen den Code vor Ort (Karte → QR-Knopf) und sehen Richtung und ungefähre
  Entfernung zu Agent Nobody, einmal pro Team. Der Code gilt nur, wer wirklich dort steht (bis etwa 60 m); im **Protokoll**
  steht, welches Team welchen Posten eingelöst hat,
- ein Spielfeld als **GeoJSON** exportieren und in einem anderen Spiel wieder importieren.

Unten steht, ob alles in Ordnung ist (z. B. „Die Linie kreuzt sich selbst“). **Speichern** – der Server prüft noch
einmal. Nach dem Start lässt sich das Spielfeld nicht mehr ändern; verkleinert wird dann unter **Steuerung**.

![Spielfeld-Editor](screens/hell/16-laptop.jpg)

![Bonus-Posten: Druckblatt zum Aufhängen](screens/neu/posten-blatt.jpg)

### 1.4 Zugänge festlegen und Blätter drucken

**Teams & Zugänge → Zugänge**:

1. **Team-Passwort** festlegen (für alle Teams gleich, z. B. `falke27`) → **Speichern**.
2. **Schiri-Code** festlegen (nur für Schiris) → **Speichern**.
3. Passwörter werden nur verschlüsselt gespeichert und können **nicht** wieder angezeigt werden – notieren oder bei
   Bedarf neu festlegen. Bereits angemeldete Geräte bleiben angemeldet.
4. **Druckblätter:** drei A4-Blätter – für **Teams**, **Schiris** und die **Spielleitung** – mit QR-Code (führt
   zur richtigen Anmeldung, Spiel-Code schon ausgefüllt), Spiel-Code, Passwort bzw. Code, Notfall-Telefon und einer
   kurzen Anleitung. Ein Passwort, das du gerade festgelegt hast, wird automatisch mitgedruckt; sonst fragt die App
   beim Drucken danach und prüft, ob es stimmt. Gespeichert wird es dafür nirgends – nur auf dem Papier.
   Das Blatt für die Spielleitung ist **vertraulich** (nicht aushängen, nach dem Spiel vernichten).
5. **Großbild-Link** nur auf dem Laptop für den Beamer öffnen (der Link enthält einen Schlüssel).
   **Android-App:** QR-Code zum direkten Herunterladen der App – am Treffpunkt herzeigen, Android-Teams scannen ihn mit
   der Handy-Kamera. Fürs iPhone gibt es keine App, dort reicht der QR-Code für Teams.
6. **Urkunden drucken:** ein A4-Blatt pro Team – Teamname, Glückwunsch zur Teilnahme, Spielname, Datum und eine
   Linie für die Unterschrift der Spielleitung. Geht schon vor dem Spiel; nach dem Spiel lieber aus der Auswertung
   drucken (Schritt 6), dann steht auch der Sieger drauf.

![Teams & Zugänge](screens/hell/15-laptop.jpg)

![QR-Code für die Android-App](screens/neu/android-qr.jpg)

### 1.5 Regeln einstellen

**Steuerung → Regeln live ändern**: Meldeintervall (Standard **10 Min**), Vorsprung am Start (**10 Min**), Wartezeit
nach Übergabe (**5 Min**), Umkreis für die Wartezeit (**200 m**), Zufallsende (zwischen **3 und 4 Stunden**; einstellbar ab frühestens **10 Min** und
spätestens **20 Min**, unter einer Stunde in 10-Minuten-Schritten).
Alles lässt sich auch während des Spiels ändern; alle bekommen dann automatisch eine Meldung.

**Steuerung → Regeln für die Teams**: eigene Regeln und Hinweise für dieses Spiel, z. B. Treffpunkt nach dem Spiel,
Notfallnummer, „keine E-Scooter“. Die Teams sehen sie ganz oben im Tab **Regeln**. Einfache Formatierung:

- Leerzeile = neuer Absatz
- Zeile mit `- ` am Anfang = Aufzählungspunkt
- `**Wort**` = **fett**

Darunter zeigt eine Vorschau, wie es auf den Handys aussieht. Erst **Speichern** übernimmt den Text; ändert ihr ihn
während des Spiels, bekommen alle eine Meldung. Feld leeren und speichern = keine eigenen Regeln.

### 1.6 Tracker (optional)

Ein GPS-Tracker oder ein altes Handy mit der kostenlosen App **Traccar Client** kann in der Fahne stecken (dann kommt
der Standort von Agent Nobody immer von dort) oder ein Team-Handy ersetzen: **Teams & Zugänge → Tracker → Tracker
hinzufügen**, zuordnen (Fahne oder Team) und die angezeigte **Geräte-Kennung** und **Server-Adresse** in Traccar
eintragen. Details: [`API.md`](API.md) Abschnitt 5a.

### 1.7 Probelauf

Spätestens eine Woche vorher mit 3–5 Handys in der Innenstadt testen: [`FELDTEST.md`](FELDTEST.md).

**Üben ohne Leute:** In der **Steuerung** den **Probelauf** einschalten. Dann erscheint die Karte **Übungsspiel mit
Computer-Teams**: Anzahl wählen, **Computer-Teams anlegen**, **Loslaufen lassen**. Die Computer-Teams gehen von selbst
durch die Straßen und Wege – die Jäger zur letzten Meldung von Agent Nobody und suchen von dort aus immer weiter (je länger
keine neue Meldung kommt, desto größer der Suchkreis), Agent Nobody flieht vor nahen Jägern. Sieht ein Jäger Agent Nobody (unter
150 m), rennt er hinterher; kommt er auf 20 m heran, ist Agent Nobody gefangen: Die Seite der Spielleitung macht die
Übergabe wie im echten Spiel (Wartezeit, Meldung, im Protokoll unter deinem Namen). Ist ein echtes Team Agent Nobody, kann
es von Computer-Teams ebenfalls gefangen werden. Sie bleiben im Spielfeld und gehen um Sperrgebiete herum. Übergaben, Sperren,
Sofort-Meldung und Bonus-Posten übst du wie im echten Spiel. Sie laufen nur, solange die Seite der Spielleitung offen
ist. **Neue Runde vorbereiten** entfernt sie wieder.

**Am Handy:** Geht genauso – **Steuerung** unten in der Leiste, zum Zuschauen **Live**. Solange die Computer-Teams
laufen, bleibt der Bildschirm an. Die App offen lassen: Wechselst du in eine andere App oder sperrst das Handy, bleiben
die Computer-Teams stehen, bis du zurückkommst.

![Übungsspiel in der Steuerung](screens/neu/uebung-steuerung.jpg)

![Computer-Teams laufen über die Karte](screens/neu/uebung-karte.jpg)

---

## 2. Am Spieltag – vor dem Start

1. **Treffpunkt:** Flyer austeilen. Jedes Team scannt den QR-Code, gibt seinen **Teamnamen** und das
   **Team-Passwort** ein. Ein zweites Handy desselben Teams tippt bei „Team gibt es schon“ auf
   **Als Ersatzgerät beitreten**.
2. Die Teams gehen das kurze **Onboarding** durch: Standort erlauben, Benachrichtigungen erlauben, Akku-Hinweise.
3. **Schiris** melden sich über **Ich bin Schiri** mit dem Schiri-Code an. Wer Agent Nobody begleitet, schaltet unter
   **Mehr → Ich begleite Agent Nobody** ein (dann gilt sein Standort, falls das Agent-Nobody-Handy keinen schickt).
4. **Großbild:** Laptop am Beamer, Großbild-Link öffnen (oder als Spielleitung im Menü **Großbild**).
5. Unter **Live** siehst du, welche Teams angemeldet sind und ob ihr Standort ankommt
   („… hat noch keinen Standort geschickt“ = Handy prüfen lassen).
6. **Steuerung → Spieltag-Checkliste:** Was die App selbst sieht, hakt sie ab (Spielfeld, Team-Passwort, Teams,
   Standorte, Akku, Schiri, Begleitung von Agent Nobody, Fahnen-Tracker). Großbild, Regeln erklärt usw. hakst du selbst
   ab. Starten geht auch, wenn nicht alles grün ist.

![Spieltag-Checkliste in der Steuerung](screens/neu/checkliste.jpg)

![Warteraum eines Teams](screens/hell/05-handy.jpg)

## 3. Spiel starten

**Steuerung → Start-Agent-Nobody**: ein Team wählen **oder auslosen** → **Spiel starten** → bestätigen.

- Alle Handys zeigen einen Countdown 3-2-1, dann beginnt das Spiel.
- Agent Nobody läuft los; die Jäger sehen die **Wartezeit** (Vorsprung).
- Nach dem Vorsprung meldet der Server den Standort von Agent Nobody – danach alle eingestellten Minuten von selbst.
- Das **Spielende** liegt zufällig zwischen den eingestellten Zeiten und ist geheim. Unter **Steuerung → Zufallsende**
  kannst du es aufdecken (wird im Protokoll vermerkt, Teams sehen es nicht).

**Wichtig:** Meldungen, Wartezeiten und das Spielende macht der **Server** – auch wenn dein Laptop zu ist oder das
Netz weg ist.

![Steuerung](screens/hell/14-laptop.jpg)

## 4. Während des Spiels

### 4.1 Live-Übersicht

**Live** zeigt die Karte mit allen Teams, Agent Nobody mit Spur, Schiris, die nächste Meldung und **Warnungen**, z. B.:

| Warnung | was tun |
|---|---|
| „Agent Nobody ohne Standort seit … Min“ | Agent Nobody anrufen; ein Schiri mit „Ich begleite Agent Nobody“ springt automatisch ein |
| „Agent Nobody … m vor der Spielfeldgrenze“ / „außerhalb des Spielfelds!“ | Agent Nobody sieht die Warnung selbst; ggf. anrufen |
| „… ohne Standort seit … Min“ | Handy des Teams prüfen lassen (Akku, Standort erlaubt, App offen) |

Rechts daneben: **Durchsage** an alle (erscheint groß auf allen Handys und dem Großbild) und **Agent Nobody sofort melden**
(z. B. als Strafe).

![Live-Übersicht](screens/hell/13-laptop.jpg)

### 4.2 Übergabe (Fang)

Die Übergabe tragen in der Regel die **Schiris** am Handy ein: **Übergabe** → das fangende Team (das nächste steht
oben) → Vorschau, wer warten muss → **Fahne an … übergeben** → bestätigen.

- Das fangende Team wird Agent Nobody, die alte Agent-Nobody-Gruppe und alle Teams im Umkreis warten (Standard 5 Min).
- Ein Fehler? **Rückgängig** (2 Minuten lang) stellt alles wieder her – alle bekommen eine Erklärung.
- Doppelt tippen ist ungefährlich: der Server trägt jede Übergabe nur einmal ein.
- **Ohne Schiri:** Unter **Steuerung → Übergabe durch Teams** gibst du einzelne Teams frei. Ist so ein Team Agent Nobody
  und wird gefangen, tippt es selbst **„Wir wurden gefangen“**, wählt das fangende Team und bestätigt. Strafübergaben
  und **Rückgängig** bleiben bei Schiris und Spielleitung.
- **Übergabe prüfen:** Waren die Handys der beiden Teams bei so einer selbst gemeldeten Übergabe mehr als ca. 150 m
  auseinander (plus GPS-Ungenauigkeit) oder fehlte ein aktueller Standort, gilt die Übergabe trotzdem – aber du und die
  Schiris bekommen „Übergabe prüfen“ (Benachrichtigung und rote Warnung in der Live-Übersicht, 30 Minuten lang). Kurz
  bei den Teams nachfragen und notfalls **Rückgängig** machen.

![Schiri-Ansicht](screens/hell/12-handy.jpg)

### 4.3 Spielfeld verkleinern

**Steuerung → Spielfeld verkleinern** → beim Bereich **Sperren** → bestätigen. Alle Handys zeigen „… wird gesperrt!“,
der Bereich ist auf allen Karten schraffiert. **Freigeben** macht es rückgängig.

### 4.4 Teams

**Teams & Zugänge → Teams**: pro Team **Wartezeit geben/aufheben**, **Umbenennen**, **Entfernen** (das Handy wird
abgemeldet). Unter **Schiris** siehst du, wer Agent Nobody begleitet.

### 4.5 Chat und Postfach

**Chat**: Gruppenchat für alle. Im **Postfach** schreiben dir Teams direkt (z. B. „Akku leer“); deine Antwort sieht nur
dieses Team. Unpassende Nachrichten kannst du löschen.

### 4.6 Pause und Notstopp

- **Pause** (z. B. Regen): Meldungen, Wartezeiten und das Spielende stehen still; **Fortsetzen** macht weiter.
- **Notstopp** beendet das Spiel sofort; der aktuelle Agent Nobody gewinnt.

### 4.7 Protokoll

**Protokoll** zeigt, wer wann was ausgelöst hat (Start, Übergaben, Rückgängig, Regeln, Zugänge) – mit Filter.
Läuft auf einem Handy in der App etwas schief, steht dort auch **„Fehler in der App“** mit Gerät, App-Stand und der
Fehlermeldung – hilfreich beim Feldtest, schick sie bei Bedarf an den, der die App betreut.

![Protokoll](screens/hell/17-laptop.jpg)

## 5. Spielende

Zum geheimen Zeitpunkt (oder per Notstopp) endet das Spiel **automatisch**:

- Alle Handys und das Großbild zeigen die **Auswertung**: Sieger (wer zuletzt Agent Nobody ist), wie lange jedes Team
  Agent Nobody war, Übergaben, Strecke, Zeitstrahl.
- **Live-Standorte werden sofort gelöscht**, die Handys senden keinen Standort mehr.
- In der Steuerung führt **Auswertung ansehen** zur Auswertung.

![Auswertung](screens/hell/19-handy.jpg)

## 6. Nach dem Spiel

1. **Urkunden drucken** (Knopf unten in der Auswertung): ein A4-Blatt pro Team mit Teamname, Glückwunsch zur
   Teilnahme, Spielname und Datum. Das Sieger-Team bekommt den Stempel **Sieger**, wer Agent Nobody war, die Zeit dazu
   (z. B. „1:12 h als Agent Nobody · 2× die Fahne getragen“). Jedes Team bekommt den Stempel „Mission erfüllt“. Im
   Druckdialog **Hintergrundgrafiken** einschalten (falls angeboten), damit Kopf und Stadtplan mitgedruckt werden.
2. **Archiv** (Menü): jeder Lauf mit Sieger. **Wiederholung** mit Zeitschieberegler (wer war wann Agent Nobody, wo wurde
   gemeldet und gefangen, wo waren alle Teams), **Wärmekarte** (Knopf oben rechts: wo am meisten gelaufen wurde),
   Chat-Verlauf, **Video** (MP4, Hoch- oder Querformat, 40 Sekunden), **Tabelle der Teams (Excel)** (Strecke, wie oft und
   wie lange Agent Nobody, Fänge … pro Team – auch gleich in der Auswertung),
   **Als Datei sichern** (JSON) und **Drucken**. Die Wege der Teams gibt es 30 Tage lang, danach nur noch Agent Nobody.
3. Für ein neues Spiel mit denselben Einstellungen: **Teams & Zugänge → Zugänge → Neue Runde vorbereiten**. Alle Teams
   und Schiris werden abgemeldet, das Team-Passwort wird gelöscht, Chat und Standorte werden geleert. Das Archiv
   bleibt. Danach ein neues Team-Passwort festlegen (Schritt 1.4).
4. Fertig mit der Saison? Der Organisator kann das Spiel in der Verwaltung **archivieren** (niemand kann mehr
   beitreten) oder **löschen** (alles weg, auch das Archiv).

![Archiv & Wiederholung](screens/hell/20-handy.jpg)

![Wärmekarte in der Wiederholung](screens/neu/waermekarte.jpg)

**Löschfristen** (automatisch): Live-Standorte sofort bei Spielende, Wege der Teams und Chat nach 30 Tagen, Archiv
nach einem Jahr.

## 7. Hilfe bei Problemen

| Problem | Lösung |
|---|---|
| Team kann nicht beitreten: „Noch kein Team-Passwort festgelegt“ | Schritt 1.4 |
| „Das Passwort stimmt nicht“ | Groß-/Kleinschreibung prüfen; notfalls neues Team-Passwort festlegen |
| „Zu viele Versuche“ | 10 Minuten warten (Schutz gegen Passwort-Raten) |
| Team-Handy kaputt / Akku leer | anderes Handy mit gleichem Teamnamen → **Als Ersatzgerät beitreten** |
| Standort eines Teams kommt nicht an | App offen lassen (iPhone/Browser) bzw. Android-App mit Akku-Optimierung aus; Standort erlaubt? |
| Agent Nobody hat kein Netz | Ein Schiri schaltet „Ich begleite Agent Nobody“ ein – dann gilt sein Standort |
| Übergabe falsch eingetragen | **Rückgängig** innerhalb von 2 Minuten (Schiri oder Spielleitung) |
| Laptop der Spielleitung fällt aus | Egal: der Server spielt weiter. Auf einem anderen Gerät wieder als Spielleitung anmelden |
| App zeigt „Neue Version – bitte neu laden“ | einmal neu laden; man bleibt angemeldet |
| Benachrichtigungen kommen nicht (iPhone) | nur als Web-App vom Home-Bildschirm (ab iOS 16.4) und wenn erlaubt |

Technische Probleme mit dem Server: [`BETRIEB.md`](BETRIEB.md) Abschnitt 15.
