// One-off: split sample.html into images, seed data, strings and CSS for the new app.
// Usage: node scripts/extract.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "sample.html"), "utf8");
const out = (p, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, p)), { recursive: true }); fs.writeFileSync(path.join(ROOT, p), s); };

// ---- images ----
const imgJson = html.match(/window\.__IMG__ = (\{.*?\});<\/script>/s)[1];
const IMG = JSON.parse(imgJson);
for (const [name, uri] of Object.entries(IMG)) {
  const b64 = uri.replace(/^data:[^,]+,/, "");
  out(`public/img/${name}`, Buffer.from(b64, "base64"));
}
console.log("images:", Object.keys(IMG).length);

// ---- CSS ----
out("public/style.css", html.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/^\n/, ""));

// ---- script blocks ----
const js = html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
const slice = (from, to) => {
  const a = js.indexOf(from), b = js.indexOf(to, a + from.length);
  if (a < 0 || b < 0) throw new Error("marker not found: " + from);
  return js.slice(a, b);
};

const dataSrc = slice("/* ---------------- silhouette art", "/* =====================================================================\n   ENGINE");
const grpSrc = slice("const GRP = {", "function renderList");
const contactsSrc = slice("const CONTACTS = [", "function renderCalls");

const ctx = vm.createContext({ window: {} });
const data = vm.runInContext(
  dataSrc + "\n" + grpSrc + "\n" + contactsSrc + "\n;({SP,KEY,CONTACTS})", ctx);

const species = data.SP.map((s, i) => ({ ...s, sort: i, img: (s.img || []).map(f => "/img/" + f) }));
out("seed/species.json", JSON.stringify(species, null, 1));
out("seed/key.json", JSON.stringify(data.KEY, null, 1));
out("seed/contacts.json", JSON.stringify(data.CONTACTS, null, 1));
console.log("species:", species.length);

// UI strings, art, hazards and groups go to the client verbatim.
const strings = slice("/* ---------------- silhouette art", "/* =====================================================================\n   SPECIES DATA");
out("public/strings.js", "/* Generated from sample.html by scripts/extract.js — UI text in English and Marathi. */\n" + strings + "\n" + grpSrc);
console.log("done");
