/* WPA Schedule I Fish ID — API server
   Serves the fisher PWA (/), the admin panel (/admin) and a JSON API.
   Data lives in ./data (SQLite database, uploaded photos, push keys). */
const express = require("express");
const { DatabaseSync } = require("node:sqlite");
const webpush = require("web-push");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const DATA = process.env.DATA_DIR || path.join(ROOT, "data");
const UPLOADS = path.join(DATA, "uploads");   // observation photos (admin only)
const MEDIA = path.join(DATA, "media");       // species photos added by admin (public)
fs.mkdirSync(UPLOADS, { recursive: true });
fs.mkdirSync(MEDIA, { recursive: true });

/* ------------------------------------------------------------------ db */
const db = new DatabaseSync(path.join(DATA, "wpa.db"));
db.exec(`
PRAGMA journal_mode = WAL;
CREATE TABLE IF NOT EXISTS species(
  id TEXT PRIMARY KEY, sort INTEGER NOT NULL DEFAULT 0, data TEXT NOT NULL, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY, v TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS observations(
  id INTEGER PRIMARY KEY, client_id TEXT UNIQUE, sp TEXT, obs_time TEXT, gear TEXT, size_cm REAL,
  fate TEXT, lat REAL, lon REAL, loc_text TEXT, note TEXT, reporter TEXT, phone TEXT, photo TEXT,
  lang TEXT, status TEXT NOT NULL DEFAULT 'new', admin_note TEXT, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS alerts(
  id INTEGER PRIMARY KEY, level TEXT NOT NULL, title_en TEXT NOT NULL, title_mr TEXT, body_en TEXT,
  body_mr TEXT, area TEXT, starts_at TEXT NOT NULL, expires_at TEXT NOT NULL, created_at TEXT NOT NULL,
  cancelled_at TEXT, pushed INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS push_subs(endpoint TEXT PRIMARY KEY, sub TEXT NOT NULL, lang TEXT, created_at TEXT NOT NULL);
`);
const now = () => new Date().toISOString();
const getSetting = k => { const r = db.prepare("SELECT v FROM settings WHERE k=?").get(k); return r ? JSON.parse(r.v) : null; };
const setSetting = (k, v) => db.prepare("INSERT INTO settings(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").run(k, JSON.stringify(v));
const bumpVersion = () => setSetting("data_version", now());

// seed from ./seed on first run
if (!db.prepare("SELECT COUNT(*) n FROM species").get().n) {
  const seed = f => JSON.parse(fs.readFileSync(path.join(ROOT, "seed", f), "utf8"));
  const ins = db.prepare("INSERT INTO species(id,sort,data,updated_at) VALUES(?,?,?,?)");
  seed("species.json").forEach((s, i) => ins.run(s.id, i, JSON.stringify(s), now()));
  setSetting("key", seed("key.json"));
  setSetting("contacts", seed("contacts.json"));
  bumpVersion();
  console.log("Seeded database from ./seed");
}

/* ------------------------------------------------------------- secrets */
function secretFile(name, make) {
  const f = path.join(DATA, name);
  if (fs.existsSync(f)) return fs.readFileSync(f, "utf8").trim();
  const v = make(); fs.writeFileSync(f, v, { mode: 0o600 }); return v;
}
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ||
  secretFile("admin-password.txt", () => crypto.randomBytes(9).toString("base64url"));
// On hosts with a temporary disk (e.g. Render free), set VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY so push keys survive restarts.
const vapid = process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY
  ? { publicKey: process.env.VAPID_PUBLIC_KEY, privateKey: process.env.VAPID_PRIVATE_KEY }
  : JSON.parse(secretFile("vapid.json", () => JSON.stringify(webpush.generateVAPIDKeys())));
webpush.setVapidDetails(process.env.VAPID_SUBJECT || "mailto:admin@example.org", vapid.publicKey, vapid.privateKey);

/* ------------------------------------------------------------- helpers */
const app = express();
app.disable("x-powered-by");
// Behind a hosting proxy (Render, nginx…) set TRUST_PROXY=true so rate limits see each phone's IP, not the proxy's.
app.set("trust proxy", process.env.TRUST_PROXY === "true" ? true : "loopback");
app.use((req, res, next) => {
  res.set("X-Content-Type-Options", "nosniff");
  res.set("Referrer-Policy", "same-origin");
  next();
});

const str = (v, max = 500) => (v == null ? null : String(v).trim().slice(0, max) || null);
const num = v => (v === "" || v == null || !isFinite(Number(v)) ? null : Number(v));
const bad = (res, msg, code = 400) => res.status(code).json({ error: msg });

// small in-memory rate limiter: n requests per window per IP+bucket
const hits = new Map();
function limit(bucket, n, windowMs) {
  return (req, res, next) => {
    const k = bucket + ":" + req.ip, t = Date.now();
    const h = (hits.get(k) || []).filter(x => t - x < windowMs);
    if (h.length >= n) return bad(res, "Too many requests, try again later.", 429);
    h.push(t); hits.set(k, h); next();
  };
}
setInterval(() => hits.clear(), 6 * 3600e3).unref();

// "data:image/jpeg;base64,..." → saved file name, or null
function saveDataUrl(dataUrl, dir, prefix) {
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl || "");
  if (!m) return null;
  const buf = Buffer.from(m[2], "base64");
  if (buf.length > 3 * 1024 * 1024) return null;
  const name = `${prefix}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${m[1] === "jpeg" ? "jpg" : m[1]}`;
  fs.writeFileSync(path.join(dir, name), buf);
  return name;
}

function allSpecies() {
  return db.prepare("SELECT data FROM species ORDER BY sort, id").all().map(r => JSON.parse(r.data));
}
function activeAlerts() {
  const t = now();
  return db.prepare(`SELECT id,level,title_en,title_mr,body_en,body_mr,area,starts_at,expires_at,created_at
    FROM alerts WHERE cancelled_at IS NULL AND expires_at > ? ORDER BY
    CASE level WHEN 'danger' THEN 0 WHEN 'warning' THEN 1 ELSE 2 END, created_at DESC`).all(t);
}

/* ---------------------------------------------------------- public API */
app.get("/api/bootstrap", (req, res) => {
  res.set("Cache-Control", "no-cache");
  res.json({
    version: getSetting("data_version"),
    species: allSpecies(),
    key: getSetting("key"),
    contacts: getSetting("contacts"),
    alerts: activeAlerts(),
    serverTime: now(),
  });
});

app.get("/api/alerts", (req, res) => {
  res.set("Cache-Control", "no-cache");
  res.json({ alerts: activeAlerts(), version: getSetting("data_version"), serverTime: now() });
});

app.post("/api/observations", limit("obs", 120, 3600e3), express.json({ limit: "5mb" }), (req, res) => {
  const b = req.body || {};
  const clientId = str(b.client_id, 64);
  if (!clientId) return bad(res, "client_id required");
  const dup = db.prepare("SELECT id FROM observations WHERE client_id=?").get(clientId);
  if (dup) return res.json({ ok: true, id: dup.id, duplicate: true });   // safe re-send after flaky signal

  let lat = num(b.lat), lon = num(b.lon);
  if (lat == null && b.loc) { const m = String(b.loc).match(/(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)/); if (m) { lat = +m[1]; lon = +m[2]; } }
  if (lat != null && (Math.abs(lat) > 90 || lon == null || Math.abs(lon) > 180)) { lat = lon = null; }
  const photo = b.photo ? saveDataUrl(b.photo, UPLOADS, "obs") : null;
  const fate = ["fate_live", "fate_dead", "fate_esc"].includes(b.fate) ? b.fate : null;

  const r = db.prepare(`INSERT INTO observations(client_id,sp,obs_time,gear,size_cm,fate,lat,lon,loc_text,note,reporter,phone,photo,lang,created_at)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
    clientId, str(b.sp, 64), str(b.date, 40), str(b.gear, 120), num(b.size), fate, lat, lon,
    str(b.loc, 120), str(b.note, 2000), str(b.reporter, 120), str(b.phone, 30), photo,
    b.lang === "mr" ? "mr" : "en", now());
  res.json({ ok: true, id: Number(r.lastInsertRowid) });
});

app.get("/api/push/key", (req, res) => res.json({ key: vapid.publicKey }));
app.post("/api/push/subscribe", limit("push", 30, 3600e3), express.json({ limit: "8kb" }), (req, res) => {
  const s = req.body && req.body.sub;
  if (!s || typeof s.endpoint !== "string" || !/^https:\/\//.test(s.endpoint) || !s.keys) return bad(res, "invalid subscription");
  db.prepare(`INSERT INTO push_subs(endpoint,sub,lang,created_at) VALUES(?,?,?,?)
    ON CONFLICT(endpoint) DO UPDATE SET sub=excluded.sub, lang=excluded.lang`)
    .run(s.endpoint, JSON.stringify(s), req.body.lang === "mr" ? "mr" : "en", now());
  res.json({ ok: true });
});
app.post("/api/push/unsubscribe", express.json({ limit: "8kb" }), (req, res) => {
  if (req.body && req.body.endpoint) db.prepare("DELETE FROM push_subs WHERE endpoint=?").run(String(req.body.endpoint));
  res.json({ ok: true });
});

/* ------------------------------------------------------------ admin API */
const sessions = new Map();          // token -> expiry ms
const SESSION_MS = 12 * 3600e3;
const cookieToken = req => (/(?:^|;\s*)wpa_admin=([A-Za-z0-9_-]+)/.exec(req.headers.cookie || "") || [])[1];
function requireAdmin(req, res, next) {
  const t = cookieToken(req), exp = t && sessions.get(t);
  if (!exp || exp < Date.now()) { if (t) sessions.delete(t); return bad(res, "login required", 401); }
  next();
}
const sameHash = (a, b) => crypto.timingSafeEqual(
  crypto.createHash("sha256").update(String(a)).digest(), crypto.createHash("sha256").update(String(b)).digest());

const adm = express.Router();
adm.use(express.json({ limit: "6mb" }));

adm.post("/login", limit("login", 10, 15 * 60e3), (req, res) => {
  if (!req.body || !sameHash(req.body.password || "", ADMIN_PASSWORD)) return bad(res, "Wrong password", 401);
  const t = crypto.randomBytes(24).toString("base64url");
  sessions.set(t, Date.now() + SESSION_MS);
  const secure = req.secure ? "; Secure" : "";
  res.set("Set-Cookie", `wpa_admin=${t}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_MS / 1000}${secure}`);
  res.json({ ok: true });
});
adm.post("/logout", (req, res) => {
  sessions.delete(cookieToken(req));
  res.set("Set-Cookie", "wpa_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0");
  res.json({ ok: true });
});
adm.use(requireAdmin);
adm.get("/me", (req, res) => res.json({
  ok: true,
  counts: {
    species: db.prepare("SELECT COUNT(*) n FROM species").get().n,
    obs_new: db.prepare("SELECT COUNT(*) n FROM observations WHERE status='new'").get().n,
    obs_all: db.prepare("SELECT COUNT(*) n FROM observations").get().n,
    alerts_active: activeAlerts().length,
    push_subs: db.prepare("SELECT COUNT(*) n FROM push_subs").get().n,
  },
}));

// --- observations
adm.get("/observations", (req, res) => {
  const st = ["new", "verified", "rejected"].includes(req.query.status) ? req.query.status : null;
  const rows = st
    ? db.prepare("SELECT * FROM observations WHERE status=? ORDER BY id DESC LIMIT 1000").all(st)
    : db.prepare("SELECT * FROM observations ORDER BY id DESC LIMIT 1000").all();
  res.json({ observations: rows });
});
adm.patch("/observations/:id", (req, res) => {
  const b = req.body || {};
  const o = db.prepare("SELECT * FROM observations WHERE id=?").get(Number(req.params.id));
  if (!o) return bad(res, "not found", 404);
  const status = ["new", "verified", "rejected"].includes(b.status) ? b.status : o.status;
  const sp = b.sp !== undefined ? str(b.sp, 64) : o.sp;
  const note = b.admin_note !== undefined ? str(b.admin_note, 2000) : o.admin_note;
  db.prepare("UPDATE observations SET status=?, sp=?, admin_note=? WHERE id=?").run(status, sp, note, o.id);
  res.json({ ok: true });
});
adm.delete("/observations/:id", (req, res) => {
  const o = db.prepare("SELECT photo FROM observations WHERE id=?").get(Number(req.params.id));
  if (!o) return bad(res, "not found", 404);
  if (o.photo) fs.rm(path.join(UPLOADS, path.basename(o.photo)), () => {});
  db.prepare("DELETE FROM observations WHERE id=?").run(Number(req.params.id));
  res.json({ ok: true });
});
adm.get("/observations.csv", (req, res) => {
  const sci = Object.fromEntries(allSpecies().map(s => [s.id, s.sci]));
  const cols = ["id", "created_at", "obs_time", "sp", "scientific_name", "size_cm", "gear", "fate", "lat", "lon", "loc_text", "note", "reporter", "phone", "photo", "status", "admin_note"];
  const q = v => {
    if (v == null) return "";
    if (typeof v === "string" && /^[=+\-@\t\r]/.test(v)) v = "'" + v;   // stop spreadsheet formula injection
    v = String(v);
    return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
  };
  const lines = db.prepare("SELECT * FROM observations ORDER BY id").all()
    .map(o => cols.map(c => q(c === "scientific_name" ? sci[o.sp] : o[c])).join(","));
  res.set("Content-Type", "text/csv; charset=utf-8");
  res.set("Content-Disposition", `attachment; filename="wpa-observations-${now().slice(0, 10)}.csv"`);
  res.send("﻿" + cols.join(",") + "\n" + lines.join("\n"));
});
adm.get("/uploads/:file", (req, res) => {
  const f = path.join(UPLOADS, path.basename(req.params.file));
  if (!fs.existsSync(f)) return bad(res, "not found", 404);
  res.sendFile(f);
});

// --- alerts
async function pushAlert(a) {
  const subs = db.prepare("SELECT endpoint, sub, lang FROM push_subs").all();
  let sent = 0, gone = 0;
  await Promise.all(subs.map(async s => {
    const mr = s.lang === "mr";
    const payload = JSON.stringify({
      title: (mr && a.title_mr) || a.title_en,
      body: [a.area, (mr && a.body_mr) || a.body_en].filter(Boolean).join(" — "),
      level: a.level, id: a.id, url: "/#weather",
    });
    try { await webpush.sendNotification(JSON.parse(s.sub), payload, { TTL: 12 * 3600, urgency: "high" }); sent++; }
    catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) { db.prepare("DELETE FROM push_subs WHERE endpoint=?").run(s.endpoint); gone++; }
      else console.warn("push failed:", e.statusCode || e.message);
    }
  }));
  return { sent, total: subs.length, removed: gone };
}
adm.get("/alerts", (req, res) => res.json({
  alerts: db.prepare("SELECT * FROM alerts ORDER BY id DESC LIMIT 200").all(), serverTime: now(),
}));
adm.post("/alerts", async (req, res) => {
  const b = req.body || {};
  const level = ["info", "warning", "danger"].includes(b.level) ? b.level : null;
  const title = str(b.title_en, 140);
  if (!level || !title) return bad(res, "level and English title are required");
  const starts = b.starts_at ? new Date(b.starts_at) : new Date();
  const expires = new Date(b.expires_at);
  if (isNaN(starts) || isNaN(expires) || expires <= new Date()) return bad(res, "expiry must be a future date/time");
  const r = db.prepare(`INSERT INTO alerts(level,title_en,title_mr,body_en,body_mr,area,starts_at,expires_at,created_at)
    VALUES(?,?,?,?,?,?,?,?,?)`).run(level, title, str(b.title_mr, 140), str(b.body_en, 1500), str(b.body_mr, 1500),
    str(b.area, 200), starts.toISOString(), expires.toISOString(), now());
  const a = db.prepare("SELECT * FROM alerts WHERE id=?").get(Number(r.lastInsertRowid));
  let push = null;
  if (b.push !== false) { push = await pushAlert(a); db.prepare("UPDATE alerts SET pushed=? WHERE id=?").run(push.sent, a.id); }
  res.json({ ok: true, alert: a, push });
});
adm.post("/alerts/:id/cancel", (req, res) => {
  db.prepare("UPDATE alerts SET cancelled_at=? WHERE id=? AND cancelled_at IS NULL").run(now(), Number(req.params.id));
  res.json({ ok: true });
});

// --- species
const GROUPS = ["shark", "saw", "guitar", "manta", "eagle", "whip", "bony"];
const ARTS = ["shark", "hammer", "ray", "manta", "eagle", "saw", "guitar", "grouper"];
const HAZS = ["shark", "saw", "ray", "ray_ns", "wedge", "manta", "grouper"];
function cleanSpecies(s) {
  const L = (o, max = 600) => ({ en: str(o && o.en, max) || "", mr: str(o && o.mr, max) || "" });
  const lines = (a, max = 600) => (Array.isArray(a) ? a : []).map(x => str(x, max)).filter(Boolean).slice(0, 12);
  const id = String(s.id || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
  if (!id) throw new Error("id is required (letters, numbers, - or _)");
  if (!str(s.en, 120)) throw new Error("English name is required");
  if (!str(s.sci, 160)) throw new Error("Scientific name is required");
  const out = {
    id, grp: GROUPS.includes(s.grp) ? s.grp : "shark",
    art: ARTS.includes(s.art) ? s.art : "shark",
    haz: HAZS.includes(s.haz) ? s.haz : "shark",
    en: str(s.en, 120), mr: str(s.mr, 120) || "", sci: str(s.sci, 160), fam: str(s.fam, 120) || "",
    size: L(s.size, 120), gear: L(s.gear, 200),
    q: { en: lines(s.q && s.q.en), mr: lines(s.q && s.q.mr) },
    chars: lines(s.chars, 1000), col: L(s.col, 1000),
    img: (Array.isArray(s.img) ? s.img : []).filter(u => /^\/(img|media)\/[\w.-]+$/.test(u)).slice(0, 10),
    sort: num(s.sort) ?? 999,
  };
  const n = L(s.note, 1500); if (n.en || n.mr) out.note = n;
  const m = L(s.sim, 1500); if (m.en || m.mr) out.sim = m;
  return out;
}
adm.get("/species", (req, res) => res.json({ species: allSpecies() }));
adm.put("/species/:id", (req, res) => {
  let s; try { s = cleanSpecies({ ...req.body, id: req.params.id }); } catch (e) { return bad(res, e.message); }
  const exists = db.prepare("SELECT 1 FROM species WHERE id=?").get(s.id);
  if (!exists && !req.query.create) return bad(res, "not found", 404);
  if (exists && req.query.create) return bad(res, "A species with this id already exists");
  db.prepare(`INSERT INTO species(id,sort,data,updated_at) VALUES(?,?,?,?)
    ON CONFLICT(id) DO UPDATE SET sort=excluded.sort, data=excluded.data, updated_at=excluded.updated_at`)
    .run(s.id, s.sort, JSON.stringify(s), now());
  bumpVersion();
  res.json({ ok: true, species: s });
});
adm.delete("/species/:id", (req, res) => {
  db.prepare("DELETE FROM species WHERE id=?").run(req.params.id);
  bumpVersion();
  res.json({ ok: true });
});
adm.post("/media", (req, res) => {
  const name = saveDataUrl(req.body && req.body.data, MEDIA, "sp");
  if (!name) return bad(res, "Send a JPEG, PNG or WebP image under 3 MB");
  res.json({ ok: true, url: "/media/" + name });
});

// --- contacts and identification key
adm.get("/contacts", (req, res) => res.json({ contacts: getSetting("contacts") }));
adm.put("/contacts", (req, res) => {
  const list = Array.isArray(req.body && req.body.contacts) ? req.body.contacts : null;
  if (!list) return bad(res, "contacts array required");
  const clean = list.slice(0, 30).map(c => ({
    num: (str(c.num, 20) || "").replace(/[^\d+]/g, ""),
    en: str(c.en, 200) || "", mr: str(c.mr, 200) || "",
    note: { en: str(c.note && c.note.en, 120) || "", mr: str(c.note && c.note.mr, 120) || "" },
  })).filter(c => c.en || c.mr);
  setSetting("contacts", clean); bumpVersion();
  res.json({ ok: true, contacts: clean });
});
adm.get("/key", (req, res) => res.json({ key: getSetting("key") }));
adm.put("/key", (req, res) => {
  const k = req.body && req.body.key;
  if (!k || typeof k !== "object" || !k.start || !Array.isArray(k.start.opts)) return bad(res, "key must be an object with a 'start' node");
  for (const [name, node] of Object.entries(k)) {
    if (!node || !node.q || !Array.isArray(node.opts)) return bad(res, `node '${name}' needs q and opts`);
    for (const o of node.opts) if (o.to && !k[o.to]) return bad(res, `node '${name}' points to missing node '${o.to}'`);
  }
  setSetting("key", k); bumpVersion();
  res.json({ ok: true });
});

app.use("/api/admin", adm);
app.use("/api", (req, res) => bad(res, "not found", 404));

/* -------------------------------------------------------------- static */
app.use("/media", express.static(MEDIA, { maxAge: "30d", immutable: true }));
app.use("/admin", express.static(path.join(ROOT, "admin"), { index: "index.html" }));
app.use(express.static(path.join(ROOT, "public"), {
  setHeaders: (res, p) => { if (/sw\.js$|index\.html$|\.webmanifest$/.test(p)) res.set("Cache-Control", "no-cache"); },
}));

app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") return bad(res, "Upload too large", 413);
  console.error(err);
  bad(res, "server error", 500);
});

app.listen(PORT, () => {
  console.log(`Fisher app:  http://localhost:${PORT}/`);
  console.log(`Admin panel: http://localhost:${PORT}/admin/`);
  if (!process.env.ADMIN_PASSWORD) console.log(`Admin password is in ${path.join(DATA, "admin-password.txt")}`);
});
