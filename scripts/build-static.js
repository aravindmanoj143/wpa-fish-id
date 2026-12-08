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

fs.mkdirSync(path.join(OUT, "data"), { recursive: true });
// one file per part, so the GitHub admin page can update each on its own
const pretty = v => JSON.stringify(v, null, 1) + "\n";
fs.writeFileSync(path.join(OUT, "data", "species.json"), pretty(read("seed/species.json")));
fs.writeFileSync(path.join(OUT, "data", "key.json"), pretty(read("seed/key.json")));
fs.writeFileSync(path.join(OUT, "data", "contacts.json"), pretty(read("seed/contacts.json")));
// admin page for GitHub Pages (no server): edits are saved through the user's own GitHub login
fs.cpSync(path.join(ROOT, "admin-pages"), path.join(OUT, "admin"), { recursive: true });
fs.writeFileSync(path.join(OUT, "alerts.json"), JSON.stringify(alerts, null, 1) + "\n");
fs.writeFileSync(path.join(OUT, "config.js"), 'window.WPA_CONFIG = { mode: "static" };\n');
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log(`Built _site (${alerts.length} alert(s))`);
