/* Counts visits and serves the private /stats page. Everything else is the
   plain website. The password is the STATS_PASSWORD secret in Cloudflare. */
import { DurableObject } from "cloudflare:workers";
import statsPage from "./stats.html";

const DETAIL_DAYS = 90; // single visits are deleted after this; daily totals stay
const DAILY_CAP = 2000; // stops a flood of fake visits from filling the storage
const HERE_MS = 75_000; // visits.js checks in every 30 seconds
const MIN_PASSWORD = 10;

const DAY_MS = 86_400_000;
const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" });
const dayOf = (ms) => dayFormat.format(ms); // 2026-12-29, in Florida time

export class Visits extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS visits (
        id TEXT PRIMARY KEY, start INTEGER, seen INTEGER, here INTEGER, active INTEGER,
        place TEXT, device TEXT, source TEXT, label TEXT
      );
      CREATE INDEX IF NOT EXISTS visits_start ON visits (start);
      CREATE TABLE IF NOT EXISTS days (day TEXT PRIMARY KEY, visits INTEGER);
    `);
  }

  visit({ id, here, place, device, source, label }) {
    const now = Date.now();
    const [old] = this.sql.exec("SELECT seen, here FROM visits WHERE id = ?", id).toArray();
    if (old) {
      // Only time with the page on screen counts towards how long they stayed.
      const more = old.here ? Math.min(now - old.seen, 40_000) : 0;
      this.sql.exec("UPDATE visits SET seen = ?, here = ?, active = active + ? WHERE id = ?", now, here ? 1 : 0, more, id);
      return;
    }
    if (!here) return;
    const day = dayOf(now);
    const [today] = this.sql.exec("SELECT visits FROM days WHERE day = ?", day).toArray();
    if (today?.visits >= DAILY_CAP) return;
    this.sql.exec("INSERT INTO visits VALUES (?, ?, ?, 1, 0, ?, ?, ?, ?)", id, now, now, place, device, source, label);
    this.sql.exec("INSERT INTO days VALUES (?, 1) ON CONFLICT (day) DO UPDATE SET visits = visits + 1", day);
    this.sql.exec("DELETE FROM visits WHERE start < ?", now - DETAIL_DAYS * DAY_MS);
  }

  report() {
    const now = Date.now();
    const one = (query, ...values) => this.sql.exec(query, ...values).one().n ?? 0;
    return {
      now: one("SELECT COUNT(*) AS n FROM visits WHERE start > ? AND here = 1 AND seen > ?", now - DAY_MS, now - HERE_MS),
      today: one("SELECT SUM(visits) AS n FROM days WHERE day = ?", dayOf(now)),
      week: one("SELECT SUM(visits) AS n FROM days WHERE day >= ?", dayOf(now - 6 * DAY_MS)),
      total: one("SELECT SUM(visits) AS n FROM days"),
      recent: this.sql.exec(
        "SELECT start, seen, active, here = 0 AS closed, here = 1 AND seen > ? AS here, place, device, source, label FROM visits ORDER BY start DESC LIMIT 50",
        now - HERE_MS,
      ).toArray(),
    };
  }
}

const counter = (env) => env.VISITS.get(env.VISITS.idFromName("site"));
const reply = (status, text = null, headers = {}) =>
  new Response(text, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex", ...headers } });

// The address is only used for this short-lived limit. It is never saved with a visit.
const withinLimit = async (request, env, kind) =>
  (await env.LIMIT.limit({ key: `${kind}:${request.headers.get("CF-Connecting-IP")}` })).success;

function deviceOf(agent, touch) {
  if (/iPhone/.test(agent)) return "iPhone";
  if (/iPad/.test(agent) || (/Macintosh/.test(agent) && touch)) return "iPad"; // iPads call themselves Macs
  if (/Android/.test(agent)) return /Mobile/.test(agent) ? "Android phone" : "Android tablet";
  if (/Macintosh/.test(agent)) return "Mac";
  if (/Windows/.test(agent)) return "Windows computer";
  if (/CrOS/.test(agent)) return "Chromebook";
  return /Mobi/.test(agent) ? "Phone" : "Computer";
}

function sourceOf(agent, ref) {
  if (/Instagram/i.test(agent) || /(^|\.)instagram\.com$/.test(ref)) return "Instagram";
  if (/(^|\.)google\.[a-z.]+$/.test(ref)) return "Google";
  return /^[a-z0-9.-]{3,60}$/.test(ref) ? ref.replace(/^www\./, "") : "";
}

async function countVisit(request, env, url) {
  if (request.method !== "POST") return reply(405);
  if (request.headers.get("Origin") !== url.origin) return reply(403);
  if (!(await withinLimit(request, env, "visit"))) return reply(429);

  const agent = request.headers.get("User-Agent") || "";
  if (!agent || /bot|crawl|spider|preview|headless|lighthouse/i.test(agent)) return reply(204);

  const text = await request.text();
  let body;
  try {
    body = text.length <= 500 && JSON.parse(text);
  } catch {
    body = null;
  }
  if (!body || !/^[0-9a-f-]{36}$/.test(body.id)) return reply(400);

  const { city, regionCode, country } = request.cf || {};
  await counter(env).visit({
    id: body.id,
    here: body.here === true,
    place: [city, country === "US" ? regionCode : country].filter(Boolean).join(", "),
    device: deviceOf(agent, body.touch === true),
    source: sourceOf(agent, String(body.ref || "").toLowerCase()),
    label: String(body.from || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 24),
  });
  return reply(204);
}

async function passwordMatches(request, env) {
  const [scheme, value] = (request.headers.get("Authorization") || "").split(" ");
  if (scheme !== "Basic" || !value) return false;
  let given;
  try {
    given = new TextDecoder().decode(Uint8Array.from(atob(value), (c) => c.charCodeAt(0)));
  } catch {
    return false;
  }
  const digest = (s) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  const [a, b] = await Promise.all([digest(given.slice(given.indexOf(":") + 1)), digest(env.STATS_PASSWORD)]);
  return crypto.subtle.timingSafeEqual(a, b);
}

async function showStats(request, env, path) {
  if ((env.STATS_PASSWORD || "").length < MIN_PASSWORD) {
    return reply(503, `This page needs a password of at least ${MIN_PASSWORD} characters. See "Seeing your visitors" in README.md.`);
  }
  if (!(await withinLimit(request, env, "stats"))) return reply(429, "Too many tries. Wait a minute, then try again.");
  if (!(await passwordMatches(request, env))) {
    return reply(401, "Wrong password.", { "WWW-Authenticate": 'Basic realm="Sister Sips visitors", charset="UTF-8"' });
  }
  if (path === "/api/stats") {
    return reply(200, JSON.stringify(await counter(env).report()), { "Content-Type": "application/json" });
  }
  return reply(200, statsPage, {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": "frame-ancestors 'none'",
    "Referrer-Policy": "no-referrer",
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "");
    if (path === "/api/visit") return countVisit(request, env, url);
    if (path === "/stats" || path === "/api/stats") return showStats(request, env, path);
    return env.ASSETS.fetch(request);
  },
};
