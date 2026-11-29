// Zugang zu einem Spiel: anlegen, Beitritt mit Passwort/Code, Abmelden, Passwörter festlegen, Großbild-Link.
import {
  DEFAULT_CONFIG,
  LIMITS,
  isVorlage,
  sameName,
  teamColor,
  teamShort,
  VORLAGEN,
  type ApiResults,
  type Field,
  type GameInfo,
  type Member,
  type Role,
  type SecretKind,
  type VorlageId,
} from "@mrx/shared";
import { hashKey, hashSecret, randomId, sameText, sign, verifySecret } from "../auth.ts";
import { ensureSchema } from "../d1.ts";
import { DAY, fail, gameId, str } from "../util.ts";
import type { Auth, GameRoom } from "../room.ts";
import { PROTOKOLL as P, PROTOKOLL_ROLLE as P_ROLLE } from "@mrx/shared";

type D = Record<string, unknown>;

/** Sitzung eines Geräts gilt 7 Tage; widerrufen wird über die Mitgliedschaft im Spielraum (E-33) */
const SESSION_MS = 7 * DAY;
const WINDOW_MS = 10 * 60_000;
/**
 * Rate-Limit für Beitrittsversuche (Abschnitt 9.2): 20 Fehlversuche in 10 Min pro IP und Spiel. Großzügig, weil viele
 * Handys im Mobilfunk dieselbe IP teilen (Carrier-NAT); Passwörter raten geht so trotzdem nicht.
 */
const MAX_FAILS = 20;

const EMPTY_FIELD: Field = { name: "Neues Spielfeld", toleranceM: 20, base: [], cuts: {} };

/**
 * Neues Spiel (Eigentümer oder gültiges Organisator-Konto, E-84). Der Spielraum zum Spiel-Code ist die Autorität – gibt
 * es ihn schon, ist der Code vergeben.
 */
export async function createGame(room: GameRoom, d: D, a: Auth): Promise<ApiResults["createGame"]> {
  if (!a.superAdmin && !a.konto) fail(a.badToken ? "session" : "forbidden");
  if (!a.superAdmin && !a.kontoAktiv) fail("expired", "Konto abgelaufen – bitte einen neuen Code einlösen");
  // Spiele des Eigentümers gehören niemandem Bestimmten (NULL), Spiele eines Kontos diesem Konto
  const konto = a.superAdmin ? null : a.konto!;
  const g = gameId(d.gameId);
  const name = str(d.name, LIMITS.gameName, "Name");
  const pw = typeof d.adminPassword === "string" ? d.adminPassword : "";
  if (pw.length < LIMITS.adminPw || pw.length > 64) fail("invalid", `Admin-Passwort: ${LIMITS.adminPw}–64 Zeichen`);
  if (room.d.info) fail("exists", "Diesen Spiel-Code gibt es schon");
  if (d.template !== "leer" && !isVorlage(d.template)) fail("invalid", "Unbekannte Vorlage");
  const hash = await hashSecret(pw);
  if (room.d.info) fail("exists", "Diesen Spiel-Code gibt es schon");
  const now = Date.now();
  await ensureSchema(room.env.DB);
  await room.env.DB.prepare("INSERT OR REPLACE INTO games (id, name, createdAt, konto) VALUES (?1, ?2, ?3, ?4)")
    .bind(g, name, now, konto)
    .run();
  room.set("gid", g);
  room.set("info", { name, phase: "vorbereitung", createdAt: now, spectators: DEFAULT_CONFIG.spectators } satisfies GameInfo);
  room.set("config", DEFAULT_CONFIG);
  room.set("field", d.template === "leer" ? EMPTY_FIELD : VORLAGEN[d.template as VorlageId].field);
  room.set("state", { phase: "vorbereitung", rev: 0 });
  room.set("secrets", { adminPw: hash, screenKey: randomId(18), ...(konto ? { konto } : {}) });
  room.audit({ uid: "super", name: P.organisator, role: "superadmin" }, P.spielAngelegt, name);
  return { gameId: g };
}

/** öffentlich: Name/Phase für Startseite und QR-Link */
export function gameInfo(room: GameRoom): ApiResults["gameInfo"] {
  if (!room.d.info) fail("notFound", "Spiel nicht gefunden");
  return room.d.info;
}

const ROLES: Role[] = ["team", "schiri", "admin", "screen", "viewer"];
const MAX_ZUSCHAUER = 300;

export async function join(room: GameRoom, d: D, a: Auth): Promise<ApiResults["join"]> {
  const info = room.d.info!;
  if (info.archived) fail("archived", "Spiel ist archiviert");
  const role = d.role as Role;
  if (!ROLES.includes(role)) fail("invalid", "Rolle ungültig");
  const secret = typeof d.secret === "string" ? d.secret.slice(0, 200) : "";
  const sec = room.d.secrets;
  const now = Date.now();

  const ipKey = `ip_${await hashKey(a.ip ?? "?")}`;
  // Datensparsamkeit: Prüfsummen von IP-Adressen nur so lange aufheben wie die Sperre (10 Min)
  for (const [k, v] of Object.entries(room.d.rate)) if (now - v.since >= WINDOW_MS) room.put("rate", k, null);
  const r = room.d.rate[ipKey];
  if (role !== "viewer" && r && now - r.since < WINDOW_MS && r.n >= MAX_FAILS) fail("tooMany", "Zu viele Versuche");

  // Passwort / Code prüfen
  let ok = true;
  if (role === "team") {
    if (!sec.teamPw) fail("noTeamPassword", "Noch kein Team-Passwort festgelegt");
    ok = await verifySecret(secret, sec.teamPw);
  } else if (role === "schiri") ok = await verifySecret(secret, sec.schiriCode);
  // der Organisator öffnet seine Spiele ohne Admin-Passwort (Abschnitt 5) – der Eigentümer alle
  else if (role === "admin") ok = room.istOrganisator(a) || (await verifySecret(secret, sec.adminPw));
  else if (role === "screen") ok = sameText(secret, sec.screenKey);
  else if (room.d.config.spectators === false) fail("noSpectators", "Zuschauer sind in diesem Spiel nicht vorgesehen");
  // Zuschauer brauchen kein Passwort – ohne Obergrenze könnte ein Skript Mitglieder und Protokoll endlos füllen
  else if (Object.values(room.d.members).filter((x) => x.role === "viewer").length >= MAX_ZUSCHAUER) fail("tooMany", "Zu viele Zuschauer");
  if (!ok) {
    const cur = room.d.rate[ipKey];
    room.put("rate", ipKey, !cur || now - cur.since >= WINDOW_MS ? { n: 1, since: now } : { n: cur.n + 1, since: cur.since });
    fail("wrongSecret", "Passwort oder Code falsch");
  }

  const name =
    role === "screen"
      ? "Großbild"
      : role === "viewer"
        ? "Zuschauer"
        : str(d.name, role === "team" ? LIMITS.teamName : LIMITS.personName, "Name");

  // Team finden oder anlegen (der Spielraum macht eins nach dem anderen – zwei Handys erzeugen nie zwei gleiche Teams)
  let teamId: string | undefined;
  if (role === "team") {
    const found = Object.entries(room.d.teams).find(([, t]) => sameName(t.name, name));
    // Ersatzgerät (F14): nur mit ausdrücklicher Bestätigung im selben Team anmelden
    if (found && d.secondDevice !== true) return { status: "teamExists", teamName: found[1].name };
    if (found) teamId = found[0];
    else {
      teamId = randomId(9);
      const list = Object.values(room.d.teams);
      const size = d.size;
      room.put("teams", teamId, {
        name,
        short: teamShort(
          name,
          list.map((t) => t.short),
        ),
        color: teamColor(list.map((t) => t.color)),
        // Teamgröße ist freiwillig – ungültige Angaben einfach weglassen
        ...(typeof size === "number" && Number.isInteger(size) && size >= LIMITS.teamSize[0] && size <= LIMITS.teamSize[1] ? { size } : {}),
      });
    }
  }

  const uid = randomId();
  const m: Member = { role, name, joinedAt: now, ...(teamId ? { teamId } : {}) };
  room.put("members", uid, m);
  // Spielleitung über ein Organisator-Konto: merken – wird das Konto gesperrt oder gelöscht, endet auch diese Sitzung (E-85)
  if (role === "admin" && a.konto && room.istOrganisator(a))
    room.set("secrets", { ...room.d.secrets, kontoGeraete: { ...room.d.secrets.kontoGeraete, [uid]: a.konto } });
  room.audit({ uid, name, role }, P.beigetreten, role === "team" ? P.team(name) : (P_ROLLE[role] ?? role));
  const token = await sign(room.env.TOKEN_SECRET, { g: room.d.gid, u: uid, e: now + SESSION_MS });
  return { status: "joined", role, ...(teamId ? { teamId } : {}), token, uid };
}

export function leave(room: GameRoom, _d: D, a: Auth): ApiResults["leave"] {
  const m = a.uid ? room.d.members[a.uid] : undefined;
  if (!m) return {}; // schon weg (entfernt, neue Runde) – nichts zu tun
  room.removeMember(a.uid!, null);
  room.audit({ uid: a.uid!, name: m.name, role: m.role }, P.abgemeldet);
  return {};
}

const MIN: Record<SecretKind, number> = { teamPw: LIMITS.teamPw, schiriCode: LIMITS.schiriCode, adminPw: LIMITS.adminPw };
const LABEL: Record<SecretKind, string> = { teamPw: "Team-Passwort", schiriCode: "Schiri-Code", adminPw: "Admin-Passwort" };

export async function setSecret(room: GameRoom, d: D, a: Auth): Promise<ApiResults["setSecret"]> {
  const who = room.who(a, ["admin"]);
  const kind = d.kind as SecretKind;
  if (!(kind in MIN)) fail("invalid", "Art ungültig");
  const value = d.value;
  if (value === null) {
    if (kind === "adminPw") fail("invalid", "Das Admin-Passwort kann nicht gelöscht werden");
    room.set("secrets", { ...room.d.secrets, [kind]: undefined });
    room.audit(who, P[`${kind}Geloescht`]);
    return {};
  }
  if (typeof value !== "string" || value.length < MIN[kind] || value.length > 64)
    fail("invalid", `${LABEL[kind]}: ${MIN[kind]}–64 Zeichen`);
  const hash = await hashSecret(value);
  room.set("secrets", { ...room.d.secrets, [kind]: hash });
  // Admin-Passwort geändert → alle anderen Admin-Geräte müssen sich neu anmelden (Sitzungen widerrufen)
  if (kind === "adminPw")
    for (const [uid, m] of Object.entries(room.d.members)) if (m.role === "admin" && uid !== who.uid) room.removeMember(uid, "session");
  room.audit(who, P[`${kind}Festgelegt`]);
  return {};
}

export function screenLink(room: GameRoom, _d: D, a: Auth): ApiResults["screenLink"] {
  room.who(a, ["admin"]);
  if (!room.d.secrets.screenKey) room.set("secrets", { ...room.d.secrets, screenKey: randomId(18) });
  return { key: room.d.secrets.screenKey! };
}

/**
 * Druckblätter: stimmt das eingetippte Passwort? Gespeichert sind nur Prüfsummen – so kommt das Passwort aufs Blatt,
 * ohne irgendwo im Klartext zu liegen. Nur die Spielleitung, höchstens 10 Versuche pro Minute.
 */
export async function checkSecret(room: GameRoom, d: D, a: Auth): Promise<ApiResults["checkSecret"]> {
  room.who(a, ["admin"]);
  const kind = d.kind as SecretKind;
  if (!(kind in MIN)) fail("invalid", "Art ungültig");
  const now = Date.now();
  const key = `check_${a.uid ?? "super"}`;
  const r = room.d.rate[key];
  const cur = !r || now - r.since >= 60_000 ? { n: 0, since: now } : r;
  if (cur.n >= 10) fail("tooMany", "Zu viele Versuche");
  room.put("rate", key, { n: cur.n + 1, since: cur.since });
  const value = typeof d.value === "string" ? d.value.slice(0, 64) : "";
  const hash = room.d.secrets[kind];
  return { ok: !!hash && (await verifySecret(value, hash)) };
}
