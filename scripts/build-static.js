// Builds the GitHub Pages version of the fisher app into ./_site
// Usage: node scripts/build-static.js
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "_site");
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8"));

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, "public"), OUT, { recursive: true });

let alerts;
try { alerts = read("alerts.json"); }
catch (e) { console.error("alerts.json is not valid JSON:", e.message); process.exit(1); }
if (!Array.isArray(alerts)) { console.error("alerts.json must be a list: [ ... ]"); process.exit(1); }
alerts.forEach((a, i) => {
  if (!a.title_en || !a.expires_at || isNaN(new Date(a.expires_at))) {
    console.error(`alerts.json item ${i + 1} needs "title_en" and a valid "expires_at"`); process.exit(1);
  }
});

const version = new Date().toISOString();
fs.mkdirSync(path.join(OUT, "data"), { recursive: true });
fs.writeFileSync(path.join(OUT, "data", "bootstrap.json"), JSON.stringify({
  version, species: read("seed/species.json"), key: read("seed/key.json"),
  contacts: read("seed/contacts.json"), alerts, serverTime: version,
}));
fs.writeFileSync(path.join(OUT, "alerts.json"), JSON.stringify(alerts));
fs.writeFileSync(path.join(OUT, "config.js"), 'window.WPA_CONFIG = { mode: "static" };\n');
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log(`Built _site (${alerts.length} alert(s))`);
