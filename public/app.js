/* =====================================================================
   WPA Schedule I — fisher app (PWA)
   Species, key and contacts come from the server (/api/bootstrap) and are
   cached on the phone so everything keeps working at sea without signal.
   Observations go into an outbox and are sent when signal returns.
   ===================================================================== */

/* ---------------- extra UI strings (Marathi: please have a native speaker review) --- */
Object.assign(T, {
  home_obs:{en:"Send an observation",mr:"निरीक्षण पाठवा"},
  home_obs_sub:{en:"Protected fish seen or caught — works without signal",mr:"संरक्षित मासा दिसला किंवा सापडला — रेंज नसतानाही चालते"},
  home_wx:{en:"Weather alerts",mr:"हवामान इशारे"},
  home_wx_sub:{en:"Warnings for the sea from the Fisheries office",mr:"मत्स्यव्यवसाय कार्यालयाकडून समुद्रासाठी इशारे"},
  install_txt:{en:"Add this app to your home screen so it opens without internet.",mr:"हे ॲप होम स्क्रीनवर जोडा, म्हणजे इंटरनेटशिवाय उघडेल."},
  install_btn:{en:"Install app",mr:"ॲप इन्स्टॉल करा"},

  wx_eyebrow:{en:"Sea weather",mr:"समुद्री हवामान"},
  wx_h1:{en:"Weather alerts",mr:"हवामान इशारे"},
  wx_none:{en:"No weather warning right now. Still check the sky and the sea before you sail.",mr:"सध्या कोणताही हवामान इशारा नाही. तरीही निघण्यापूर्वी आकाश व समुद्र पाहा."},
  wx_updated:{en:"Last checked",mr:"शेवटची तपासणी"},
  wx_stale:{en:"No signal — showing the alerts saved on this phone. They may be out of date.",mr:"रेंज नाही — फोनमध्ये साठवलेले इशारे दाखवत आहोत. ते जुने असू शकतात."},
  wx_never:{en:"Alerts have not been downloaded yet. Open the app once with internet.",mr:"इशारे अजून डाउनलोड झालेले नाहीत. एकदा इंटरनेटसह ॲप उघडा."},
  lv_info:{en:"Advisory",mr:"सूचना"},
  lv_warning:{en:"Warning",mr:"इशारा"},
  lv_danger:{en:"Danger — do not go to sea",mr:"धोका — समुद्रात जाऊ नका"},
  valid_until:{en:"Valid until",mr:"वैध"},
  issued:{en:"Issued",mr:"जारी"},
  push_h:{en:"Alert notifications",mr:"इशाऱ्यांची सूचना"},
  push_on:{en:"Turn on notifications",mr:"सूचना सुरू करा"},
  push_off:{en:"Turn off notifications",mr:"सूचना बंद करा"},
  push_msg_off:{en:"Get a notification on this phone as soon as a new weather warning is issued.",mr:"नवीन हवामान इशारा येताच या फोनवर सूचना मिळवा."},
  push_msg_on:{en:"Notifications are on for this phone.",mr:"या फोनवर सूचना सुरू आहेत."},
  push_denied:{en:"Notifications are blocked. Allow them for this site in your phone's browser settings.",mr:"सूचना बंद केलेल्या आहेत. फोनच्या ब्राउझर सेटिंग्जमध्ये या साइटसाठी परवानगी द्या."},
  push_ios:{en:"On iPhone: tap Share, then “Add to Home Screen”, open the app from there, and turn notifications on.",mr:"आयफोनवर: Share दाबा, “Add to Home Screen” निवडा, तिथून ॲप उघडा व सूचना सुरू करा."},
  push_unsupported:{en:"This browser cannot show notifications. Open the Weather tab before you sail.",mr:"हा ब्राउझर सूचना दाखवू शकत नाही. निघण्यापूर्वी हवामान टॅब उघडा."},
  push_fail:{en:"Could not turn on notifications. Check your internet and try again.",mr:"सूचना सुरू करता आल्या नाहीत. इंटरनेट तपासा व पुन्हा प्रयत्न करा."},
  wx_safety_h:{en:"Before you sail",mr:"निघण्यापूर्वी"},

  rep_form_h:{en:"New observation",mr:"नवीन निरीक्षण"},
  rep_form_sub2:{en:"Fill what you know. If there is no signal it is kept on this phone and sent automatically later.",mr:"माहीत असेल ते भरा. रेंज नसल्यास नोंद फोनमध्ये राहते व नंतर आपोआप पाठवली जाते."},
  f_photo:{en:"Photo (optional)",mr:"फोटो (ऐच्छिक)"},
  f_name:{en:"Your name / boat name (optional)",mr:"तुमचे नाव / नौकेचे नाव (ऐच्छिक)"},
  f_phone:{en:"Phone number (optional — so CMFRI can call you back)",mr:"फोन क्रमांक (ऐच्छिक — सीएमएफआरआयला संपर्कासाठी)"},
  f_send:{en:"Save & send",mr:"साठवा व पाठवा"},
  f_retry:{en:"Send waiting records",mr:"राहिलेल्या नोंदी पाठवा"},
  my_recs:{en:"My observations",mr:"माझी निरीक्षणे"},
  st_sent:{en:"Sent",mr:"पाठवले"},
  st_wait:{en:"Waiting for signal",mr:"रेंजची वाट"},
  sent_ok:{en:"Sent to CMFRI. Thank you.",mr:"सीएमएफआरआयला पाठवले. धन्यवाद."},
  queued:{en:"Saved on this phone. It will be sent when there is signal.",mr:"फोनमध्ये साठवले. रेंज मिळताच पाठवले जाईल."},
  full:{en:"Phone storage is full — the photo could not be kept. Record saved without photo.",mr:"फोनमधील जागा भरली — फोटो ठेवता आला नाही. फोटोशिवाय नोंद साठवली."},
  sp_unknown:{en:"Not sure / other species",mr:"खात्री नाही / इतर प्रजाती"},
  rep_call_h:{en:"Call now",mr:"आता फोन करा"},
  rep_foot2:{en:"Contact numbers are maintained by the app administrator.",mr:"संपर्क क्रमांक ॲप प्रशासकाकडून अद्ययावत ठेवले जातात."},
  nav_wx:{en:"Weather",mr:"हवामान"},
  nav_rep:{en:"Report",mr:"नोंद"},
  static_saved:{en:"Saved on this phone. Tap “Share all records” to send them to CMFRI by WhatsApp, SMS or email.",mr:"फोनमध्ये साठवले. सीएमएफआरआयला व्हॉट्सॲप, एसएमएस किंवा ईमेलने पाठवण्यासाठी “सर्व नोंदी पाठवा” दाबा."},
  static_sub:{en:"Fill what you know. Records are kept on this phone — use “Share all records” to send them.",mr:"माहीत असेल ते भरा. नोंदी फोनमध्ये राहतात — पाठवण्यासाठी “सर्व नोंदी पाठवा” वापरा."},
  first_offline:{en:"Connect to the internet once to download the species data.",mr:"प्रजातींची माहिती डाउनलोड करण्यासाठी एकदा इंटरनेटशी जोडा."}
});

const WX_SAFETY = {
  en:["Open this Weather tab before every trip, while you still have signal.",
      "Do not sail when a Danger alert is active. Return to harbour if one is issued while you are at sea.",
      "Carry life jackets for every crew member, and keep the phone charged and in a waterproof bag.",
      "Tell someone on shore your fishing area and expected return time."],
  mr:["प्रत्येक फेरीपूर्वी, रेंज असतानाच हा हवामान टॅब उघडा.",
      "धोक्याचा इशारा असताना समुद्रात जाऊ नका. समुद्रात असताना इशारा आल्यास बंदराकडे परत या.",
      "प्रत्येक खलाशासाठी लाइफ जॅकेट ठेवा; फोन चार्ज करून जलरोधक पिशवीत ठेवा.",
      "किनाऱ्यावरील कोणालातरी मासेमारीचे क्षेत्र व परत येण्याची वेळ सांगा."]
};

/* ---------------- state ---------------- */
// mode "server": talks to server.js. mode "static": GitHub Pages — data from JSON files,
// alerts from alerts.json, observations stay on the phone and are sent with Share.
const CFG = window.WPA_CONFIG || {};
const STATIC = CFG.mode === "static";
const URLS = STATIC ? {alerts: "alerts.json"} : {data: "api/bootstrap", alerts: "api/alerts"};
// static mode: each part is its own file so the admin page can update one at a time on GitHub
async function fetchStaticData(){
  const get = u => fetchT(u, {cache: "no-cache"}, 12000).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const [species, key, contacts] = await Promise.all(["data/species.json", "data/key.json", "data/contacts.json"].map(get));
  return {species, key, contacts, alerts: ALERTS};
}
let LANG = "en";
let SP = [], KEY = {}, CONTACTS = [], ALERTS = [];
let dataLoaded = false, lastCheck = null, online = navigator.onLine;
let stack = [], cur = "home", path = [], curSp = null;
let photoData = null;

const byId = id => SP.find(s => s.id === id);
const t = k => (T[k] ? (T[k][LANG] || T[k].en) : "");
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = id => document.getElementById(id);
const L2 = o => (o ? (o[LANG] || o.en || "") : "");
const fmtTime = iso => { try { return new Date(iso).toLocaleString(LANG === "mr" ? "mr-IN" : "en-IN", {dateStyle:"medium", timeStyle:"short"}); } catch(e) { return iso; } };
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e) { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e) { return false; } }
};
function fetchT(url, opt = {}, ms = 10000){
  const c = new AbortController(); const id = setTimeout(() => c.abort(), ms);
  return fetch(url, {...opt, signal: c.signal}).finally(() => clearTimeout(id));
}

/* ---------------- data from server, cached on the phone ---------------- */
function applyData(d){
  // image paths are stored as "/img/x.jpg"; make them relative so the app also works under a sub-folder
  SP = (Array.isArray(d.species) ? d.species : []).map(s => ({...s, img: (s.img || []).map(u => String(u).replace(/^\//, ""))}));
  KEY = d.key || {};
  CONTACTS = d.contacts || [];
  ALERTS = d.alerts || [];
  dataLoaded = SP.length > 0 && !!KEY.start;
}
async function loadData(){
  try {
    let d;
    if (STATIC) d = await fetchStaticData();
    else {
      const r = await fetchT(URLS.data, {cache: "no-cache"}, 12000);
      if (!r.ok) throw new Error(r.status);
      d = await r.json();
    }
    applyData(d);
    lastCheck = new Date().toISOString();
    store.set("wpa_data", {...d, _checked: lastCheck});
    setOnline(true);
    precacheMedia();
  } catch(e) { setOnline(false); }
  refresh();
}
async function loadAlerts(){
  try {
    const r = await fetchT(URLS.alerts, {cache: "no-cache"}, 10000);
    if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    ALERTS = (Array.isArray(d) ? d : d.alerts) || [];
    lastCheck = new Date().toISOString();
    const cached = store.get("wpa_data", null);
    if (cached) { cached.alerts = ALERTS; cached._checked = lastCheck; store.set("wpa_data", cached); }
    setOnline(true);
    const cachedVer = cached && cached.version;
    if (d.version && d.version !== cachedVer) return loadData();   // admin changed species/contacts
  } catch(e) { setOnline(false); }
  renderAlertBits();
  if (cur === "wx") renderWx();
}
function precacheMedia(){
  if (!("caches" in window)) return;
  const urls = [...new Set(SP.flatMap(s => s.img || []))];
  caches.open("wpa-media-v1").then(c => urls.forEach(u => c.match(u).then(m => m || c.add(u).catch(() => {}))));
}
function setOnline(v){ online = v; $("netDot").classList.toggle("on", v); $("netDot").title = v ? "Online" : "Offline"; }
function activeAlerts(){
  const n = Date.now();
  return ALERTS.filter(a => a && a.title_en && new Date(a.expires_at).getTime() > n && !a.cancelled_at)
    .map(a => ({...a, level: ["info","warning","danger"].includes(a.level) ? a.level : "warning"}));
}

/* ---------------- language ---------------- */
function toggleLang(){
  LANG = LANG === "en" ? "mr" : "en";
  store.set("wpa_lang", LANG);
  applyLang();
  updatePushLang();
}
function applyLang(){
  document.body.classList.toggle("mr", LANG === "mr");
  document.documentElement.lang = LANG === "mr" ? "mr" : "en";
  $("langBtn").textContent = LANG === "en" ? "मराठी" : "English";
  $("appTitle").firstChild.textContent = t("appTitle");
  $("appSub").textContent = t("appSub");
  document.querySelectorAll("[data-t]").forEach(el => {
    const s = t(el.dataset.t);
    if (/<\w/.test(s)) el.innerHTML = s; else el.textContent = s;
  });
  $("q").placeholder = t("search_ph");
  $("homeArt").innerHTML = ART.shark;
  $("lawSteps").innerHTML = ACTION[LANG].map(x => `<li>${esc(x)}</li>`).join("");
  $("wxSafety").innerHTML = WX_SAFETY[LANG].map(x => `<li>${esc(x)}</li>`).join("");
  refresh();
}
function refresh(){
  fillSelects();
  renderAlertBits();
  if (cur === "key") renderKey();
  if (cur === "sp") renderSp(curSp);
  if (cur === "list") renderList();
  if (cur === "rep") { renderCalls(); renderRecs(); }
  if (cur === "wx") { renderWx(); renderPush(); }
}

/* ---------------- navigation (phone back button works) ---------------- */
function pushNav(){ stack.push({s: cur, path: [...path], sp: curSp}); history.pushState({d: stack.length}, ""); }
function show(s, push){
  if (push !== false && cur !== s) pushNav();
  cur = s;
  ["home","key","sp","list","law","rep","wx"].forEach(x => $("s-" + x).classList.toggle("hide", x !== s));
  ["key","list","law","rep","wx"].forEach(x => $("n-" + x).classList.toggle("on", x === s));
  $("backBtn").style.visibility = stack.length ? "visible" : "hidden";
  window.scrollTo(0, 0);
  if (s === "list") renderList();
  if (s === "rep") { renderCalls(); renderRecs(); prefillDate(); }
  if (s === "wx") { renderWx(); renderPush(); loadAlerts(); }
}
window.addEventListener("popstate", () => {
  const p = stack.pop();
  if (!p) return;
  path = p.path; curSp = p.sp;
  show(p.s, false);
  if (p.s === "key") renderKey();
  if (p.s === "sp") renderSp(curSp);
});

/* ---------------- identification key ---------------- */
function reachable(node){
  const out = new Set();
  (function walk(n, seen){
    const nd = KEY[n]; if (!nd || seen.has(n)) return; seen.add(n);
    nd.opts.forEach(o => {
      if (o.sp) { if (byId(o.sp)) out.add(o.sp); }
      else if (o.to) walk(o.to, seen);
      else if (o.unsure) (KEY[o.unsure] || {opts: []}).opts.forEach(x => x.sp && byId(x.sp) && out.add(x.sp));
    });
  })(node, new Set());
  return [...out];
}
function startKey(){
  if (!dataLoaded) { show("home"); alert(t("first_offline")); return; }
  if (cur === "key") { path = ["start"]; renderKey(); return; }
  path = ["start"]; show("key"); renderKey();
}
function keyGo(n){ pushNav(); path.push(n); renderKey(); window.scrollTo(0, 0); }
function renderKey(){
  const name = path[path.length - 1], node = KEY[name];
  if (!node) { path = ["start"]; return renderKey(); }
  const rem = reachable(name);
  $("mCount").textContent = rem.length;
  $("mTrail").textContent = path.map(p => reachable(p).length).join(" → ") + (rem.length > 1 ? " → 1" : "");
  $("qText").textContent = L2(node.q);
  $("qHint").textContent = node.hint ? L2(node.hint) : "";
  $("qHint").style.display = node.hint ? "block" : "none";
  $("qOpts").innerHTML = node.opts.filter(o => !o.sp || byId(o.sp)).map(o => {
    if (o.unsure) return `<button class="choice unsure" onclick="unsureGroup('${esc(o.unsure)}')">
        <span class="art"><svg viewBox="0 0 82 58"><g fill="none" stroke="#4C6B71" stroke-width="2.3" stroke-linecap="round"><circle cx="41" cy="29" r="18"/><path d="M35 22c1-4 11-4 11 2 0 5-5 4-5 9"/><circle cx="41" cy="39" r="1.6" fill="#4C6B71" stroke="none"/></g></svg></span>
        <span class="lbl">${esc(t("unsure"))}</span><span class="go">›</span></button>`;
    if (o.none) return `<button class="choice term" onclick="notListed()">
        <span class="art"><svg viewBox="0 0 82 58"><g fill="none" stroke="#186B45" stroke-width="2.3" stroke-linecap="round"><path d="M22 30l10 10 22-22"/></g></svg></span>
        <span class="lbl">${esc(L2(o.l))}</span><span class="go">›</span></button>`;
    const art = o.art ? (ART[o.art] || "") : (o.sp ? spThumb(byId(o.sp)) : "");
    const fn = o.sp ? `openSp('${esc(o.sp)}')` : `keyGo('${esc(o.to)}')`;
    return `<button class="choice" onclick="${fn}">
      <span class="art">${art}</span>
      <span class="lbl">${esc(L2(o.l))}${o.s ? `<em>${esc(L2(o.s))}</em>` : ""}</span>
      <span class="go">›</span></button>`;
  }).join("");
}
function spThumb(sp){
  const src = sp && sp.img && sp.img[0];
  return src ? `<img src="${esc(src)}" alt="" loading="lazy">` : (ART[sp ? sp.art : "shark"] || ART.shark);
}
function unsureGroup(n){ const ids = reachable(n); show("list"); $("q").value = ""; renderList(ids); }
function notListed(){
  $("mTrail").textContent = path.map(p => reachable(p).length).join(" → ") + " → 0";
  $("qOpts").innerHTML = `<div class="card" style="background:#EAF7EF;border-color:#B6DCC5">
    <h2 style="margin-top:0">${LANG === "en" ? "Not on the Schedule I list" : "अनुसूची १ यादीत नाही"}</h2>
    <p>${LANG === "en"
      ? `This key covers only the ${SP.length} marine species in the CMFRI training module. If your fish is not one of them, it is not restricted by this list — but check the notified Schedule if you are unsure, and photograph anything unusual for CMFRI.`
      : `ही ओळख यादी सीएमएफआरआय प्रशिक्षण मोड्यूलमधील केवळ ${SP.length} सागरी प्रजातींपुरती आहे. तुमचा मासा त्यात नसेल तर या यादीने त्यावर बंदी नाही — शंका असल्यास अधिसूचित अनुसूची तपासा आणि वेगळा दिसणारा मासा सीएमएफआरआयसाठी फोटो काढा.`}</p>
    <div class="btnrow"><button class="btn" onclick="startKey()">${esc(t("btn_restart"))}</button></div></div>`;
}

/* ---------------- species card ---------------- */
function openSp(id){ curSp = id; show("sp"); renderSp(id); }
function renderSp(id){
  const s = byId(id); if (!s) { $("spBody").innerHTML = ""; return; }
  const L = LANG;
  const gal = (s.img || []).map(u => `<figure><img src="${esc(u)}" alt="${esc(s.sci)}" loading="lazy"></figure>`).join("");
  const q = (s.q && (s.q[L] && s.q[L].length ? s.q[L] : s.q.en)) || [];
  $("spBody").innerHTML = `
    <div class="banner">
      <div class="sched">${esc(t("banner_sched"))}</div>
      <p class="act">${esc(t("banner_act"))}</p>
      <div class="sub">${esc(t("banner_sub"))}</div>
    </div>
    <div class="card">
      <p class="sp-name">${esc(s[L] || s.en)}</p>
      <p class="sp-sci">${esc(s.sci)}</p>
      <div class="sp-meta">
        ${s.fam ? `<span class="tag">${esc(t("sp_family"))}: ${esc(s.fam)}</span>` : ""}
        ${L2(s.size) ? `<span class="tag">${esc(t("sp_size"))}: ${esc(L2(s.size))}</span>` : ""}
      </div>
      ${gal ? `<div class="gal">${gal}</div>` : `<div class="noimg" style="margin-top:12px">${L === "en" ? "No photograph yet" : "अजून फोटो नाही"}</div>`}
      <h2>${esc(t("sp_quick"))}</h2>
      <ul class="chars">${q.map(x => `<li><b>${esc(x)}</b></li>`).join("")}</ul>
      ${HAZ[s.haz] ? `<div class="hazard"><b>${esc(t("sp_hazard"))}:</b> ${esc(HAZ[s.haz][L])}</div>` : ""}
      ${s.sim ? `<div class="lookalike"><b>${esc(t("sp_similar"))}:</b> ${esc(L2(s.sim))}</div>` : ""}
      ${s.note ? `<div class="lookalike"><b>${L === "en" ? "Note" : "टीप"}:</b> ${esc(L2(s.note))}</div>` : ""}
      ${(s.chars || []).length ? `<h2>${esc(t("sp_chars"))} <span class="muted">(EN)</span></h2>
      <ul class="chars">${s.chars.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${L2(s.col) ? `<p style="margin-top:10px"><b>${esc(t("sp_colour"))}:</b> ${esc(L2(s.col))}</p>` : ""}
      ${L2(s.gear) ? `<p><b>${esc(t("sp_gear"))}:</b> ${esc(L2(s.gear))}</p>` : ""}
    </div>
    <div class="card">
      <h2 style="margin-top:0">${esc(t("sp_action"))}</h2>
      <ol class="steps">${ACTION[L].map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <h2>${esc(t("sp_photos"))}</h2>
      <ul class="chars">${PHOTOS[L].map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="btnrow">
        <button class="btn red" onclick="prefillReport('${esc(s.id)}')">${esc(t("btn_report"))}</button>
        <button class="btn ghost" onclick="startKey()">${esc(t("btn_back_key"))}</button>
      </div>
    </div>`;
}

/* ---------------- list ---------------- */
function renderList(limit){
  const qv = ($("q").value || "").trim().toLowerCase();
  let items = SP.filter(s => !limit || limit.includes(s.id));
  if (qv) items = items.filter(s => (s.en + " " + s.mr + " " + s.sci + " " + s.fam).toLowerCase().includes(qv));
  const box = $("listBody");
  if (!dataLoaded) { box.innerHTML = `<p class="muted">${esc(t("first_offline"))}</p>`; return; }
  if (!items.length) { box.innerHTML = `<p class="muted">${esc(t("no_match"))}</p>`; return; }
  let html = "";
  Object.keys(GRP).forEach(gk => {
    const sub = items.filter(s => s.grp === gk);
    if (!sub.length) return;
    html += `<div class="grpttl">${esc(GRP[gk][LANG])} · ${sub.length}</div>`;
    html += sub.map(s => {
      const src = s.img && s.img[0];
      return `<button class="row" onclick="openSp('${esc(s.id)}')">
        ${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : `<span class="ph">${ART[s.art] || ""}</span>`}
        <span class="nm">${esc(s[LANG] || s.en)}<em>${esc(s.sci)}</em></span>
        <span class="go" style="color:var(--teal);font-size:20px;font-weight:700">›</span></button>`;
    }).join("");
  });
  box.innerHTML = html;
}

/* ---------------- weather alerts ---------------- */
function alertHtml(a, asButton){
  const title = (LANG === "mr" && a.title_mr) || a.title_en;
  const body = (LANG === "mr" && a.body_mr) || a.body_en;
  const tag = asButton ? "button" : "div";
  return `<${tag} class="alert ${esc(a.level)}"${asButton ? ` onclick="show('wx')"` : ""}>
    <div class="lv">⚠ ${esc(t("lv_" + a.level))}${a.area ? " · " + esc(a.area) : ""}</div>
    <div class="at">${esc(title)}</div>
    ${body && !asButton ? `<p class="ab">${esc(body)}</p>` : ""}
    <div class="am">${esc(t("valid_until"))}: ${esc(fmtTime(a.expires_at))}${!asButton && a.created_at ? ` · ${esc(t("issued"))}: ${esc(fmtTime(a.created_at))}` : ""}</div>
  </${tag}>`;
}
function renderAlertBits(){
  const act = activeAlerts();
  $("homeAlerts").innerHTML = act.slice(0, 2).map(a => alertHtml(a, true)).join("");
  const b = $("wxBadge");
  b.classList.toggle("hide", !act.length);
  b.classList.toggle("warn", act.length > 0 && !act.some(a => a.level === "danger"));
}
function renderWx(){
  const act = activeAlerts();
  $("wxList").innerHTML = act.length ? act.map(a => alertHtml(a, false)).join("")
    : (lastCheck ? `<div class="okbox">${esc(t("wx_none"))}</div>` : `<div class="warnbox">${esc(t("wx_never"))}</div>`);
  $("wxUpdated").textContent = lastCheck
    ? (online ? "" : t("wx_stale") + " ") + t("wx_updated") + ": " + fmtTime(lastCheck) : "";
}

/* ---------------- push notifications ---------------- */
const pushSupported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone;
async function currentSub(){
  if (!pushSupported()) return null;
  const reg = await navigator.serviceWorker.getRegistration();
  return reg ? reg.pushManager.getSubscription() : null;
}
async function renderPush(msg){
  const btn = $("pushBtn"), m = $("pushMsg");
  if (STATIC) { $("pushCard").classList.add("hide"); return; }
  if (!pushSupported()) {
    btn.classList.add("hide");
    m.textContent = isIOS() && !isStandalone() ? t("push_ios") : t("push_unsupported");
    return;
  }
  btn.classList.remove("hide");
  const sub = await currentSub();
  if (Notification.permission === "denied") { m.textContent = t("push_denied"); btn.classList.add("hide"); return; }
  btn.textContent = sub ? t("push_off") : t("push_on");
  btn.classList.toggle("ghost", !!sub);
  m.textContent = msg || (sub ? t("push_msg_on") : t("push_msg_off"));
}
function b64ToBytes(s){ const p = "=".repeat((4 - s.length % 4) % 4); const r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(r, c => c.charCodeAt(0)); }
async function togglePush(){
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub) {
      await fetchT("api/push/unsubscribe", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({endpoint: sub.endpoint})}).catch(() => {});
      await sub.unsubscribe();
      return renderPush();
    }
    if (await Notification.requestPermission() !== "granted") return renderPush();
    const {key} = await (await fetchT("api/push/key")).json();
    const ns = await reg.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: b64ToBytes(key)});
    const r = await fetchT("api/push/subscribe", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({sub: ns, lang: LANG})});
    if (!r.ok) throw new Error(r.status);
    renderPush();
  } catch(e) { renderPush(t("push_fail")); }
}
async function updatePushLang(){
  const sub = await currentSub().catch(() => null);
  if (sub) fetchT("api/push/subscribe", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({sub, lang: LANG})}).catch(() => {});
}

/* ---------------- report: contacts ---------------- */
function renderCalls(){
  $("callList").innerHTML = CONTACTS.map(c => {
    const label = esc(c[LANG] || c.en);
    const note = L2(c.note);
    const sub = c.num ? `${esc(c.num)}${note ? " · " + esc(note) : ""}` : esc(note);
    return c.num
      ? `<a class="callbtn" href="tel:${esc(c.num)}">☎<span>${label}<small>${sub}</small></span></a>`
      : `<div class="callbtn" style="background:#7C9297">☎<span>${label}<small>${sub}</small></span></div>`;
  }).join("");
}

/* ---------------- report: observation form & outbox ---------------- */
function fillSelects(){
  const sel = $("f_sp"), keep = sel.value;
  sel.innerHTML = `<option value="unknown">${esc(t("sp_unknown"))}</option>` +
    SP.map(s => `<option value="${esc(s.id)}">${esc(s[LANG] || s.en)} — ${esc(s.sci)}</option>`).join("");
  if (keep) sel.value = keep;
  const f = $("f_fate"), keepF = f.value;
  f.innerHTML = ["fate_live","fate_dead","fate_esc"].map(k => `<option value="${k}">${esc(t(k))}</option>`).join("");
  if (keepF) f.value = keepF;
  const me = store.get("wpa_me", {});
  if (me.name && !$("f_name").value) $("f_name").value = me.name;
  if (me.phone && !$("f_phone").value) $("f_phone").value = me.phone;
}
function prefillDate(){
  const d = $("f_date");
  if (!d.value) { const n = new Date(); n.setMinutes(n.getMinutes() - n.getTimezoneOffset()); d.value = n.toISOString().slice(0, 16); }
}
function prefillReport(id){ show("rep"); $("f_sp").value = id; }
function getGPS(){
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    p => { $("f_loc").value = p.coords.latitude.toFixed(5) + ", " + p.coords.longitude.toFixed(5); },
    () => { $("f_loc").placeholder = LANG === "en" ? "GPS not available — type it" : "जीपीएस उपलब्ध नाही — लिहा"; },
    {timeout: 15000, enableHighAccuracy: true}
  );
}
function pickPhoto(inp){
  const f = inp.files && inp.files[0];
  photoData = null; $("f_photo_prev").classList.add("hide");
  if (!f) return;
  const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => {
    const max = 1280, k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    photoData = c.toDataURL("image/jpeg", 0.72);
    URL.revokeObjectURL(url);
    $("f_photo_prev").src = photoData; $("f_photo_prev").classList.remove("hide");
  };
  img.src = url;
}
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
function recs(){
  const all = store.get("wpa_recs", []);
  all.forEach(r => { if (!r.client_id) { r.client_id = uid(); r.sent = false; } });   // records from the old offline app
  return all;
}
function saveRecs(all){ return store.set("wpa_recs", all); }
function saveRec(){
  const g = id => ($(id) ? $(id).value.trim() : "");
  const r = {client_id: uid(), sp: g("f_sp"), date: g("f_date"), gear: g("f_gear"), size: g("f_size"), fate: g("f_fate"),
             loc: g("f_loc"), note: g("f_note"), reporter: g("f_name"), phone: g("f_phone"),
             photo: photoData, created: new Date().toISOString(), sent: false};
  store.set("wpa_me", {name: r.reporter, phone: r.phone});
  const all = recs(); all.unshift(r);
  let msg = t(STATIC ? "static_saved" : "queued");
  if (!saveRecs(all)) { r.photo = null; r.photoLost = true; saveRecs(all); msg = t("full"); }
  ["f_gear","f_size","f_loc","f_note","f_date"].forEach(i => $(i).value = "");
  $("f_photo").value = ""; photoData = null; $("f_photo_prev").classList.add("hide");
  prefillDate();
  $("syncMsg").textContent = msg;
  renderRecs();
  syncNow();
}
let syncing = false;
async function syncNow(manual){
  if (syncing || STATIC) { if (STATIC) renderRecs(); return; }
  const all = recs(), pending = all.filter(r => !r.sent);
  if (!pending.length) { renderRecs(); return; }
  syncing = true;
  let sent = 0;
  for (const r of pending) {
    try {
      const res = await fetchT("api/observations", {method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify({...r, lang: LANG})}, 30000);
      if (!res.ok && res.status !== 400) throw new Error(res.status);
      r.sent = true; r.sentAt = new Date().toISOString();
      if (r.photo) { r.photo = null; r.hadPhoto = true; }   // free phone storage once the server has it
      sent++;
      setOnline(true);
    } catch(e) { setOnline(false); break; }
  }
  saveRecs(all);
  syncing = false;
  if (sent) $("syncMsg").textContent = t("sent_ok");
  else if (manual) $("syncMsg").textContent = t("queued");
  renderRecs();
}
function delRec(i){ const all = recs(); all.splice(i, 1); saveRecs(all); renderRecs(); }
function recText(){
  return "WPA Schedule I — field records (ICAR-CMFRI Mumbai RS)\n" +
    recs().map(r => {
      const s = byId(r.sp);
      return [r.date, (s ? s.sci : r.sp), r.size && r.size + " cm", r.gear, t(r.fate), r.loc, r.note, r.reporter, r.phone].filter(Boolean).join(" | ");
    }).join("\n");
}
function shareRecs(){
  const txt = recText();
  if (window.Android && Android.share) { Android.share(txt); return; }
  if (navigator.share) { navigator.share({title: "WPA records", text: txt}).catch(() => {}); return; }
  try { navigator.clipboard.writeText(txt); $("syncMsg").textContent = LANG === "en" ? "Copied to clipboard." : "क्लिपबोर्डवर कॉपी केले."; }
  catch(e) { $("syncMsg").textContent = txt; }
}
function renderRecs(){
  const all = recs();
  const waiting = all.filter(r => !r.sent).length;
  $("repBadge").classList.toggle("hide", STATIC || !waiting);
  $("repBadge").classList.add("warn");
  const box = $("recList");
  box.innerHTML = all.length
    ? `<table><tr><th>${esc(t("f_sp"))}</th><th>${esc(t("f_date"))}</th><th></th></tr>` +
      all.map((r, i) => {
        const s = byId(r.sp);
        const name = s ? (s[LANG] || s.en) : (r.sp === "unknown" ? t("sp_unknown") : r.sp);
        return `<tr><td>${esc(name)}<br>${STATIC ? "" : `<span class="st ${r.sent ? "sent" : "wait"}">${esc(t(r.sent ? "st_sent" : "st_wait"))}</span>`}
          <span class="muted">${esc(t(r.fate))}${r.photo || r.hadPhoto ? " · 📷" : ""}</span></td>
          <td>${esc((r.date || "").replace("T", " "))}</td>
          <td><button class="iconbtn" style="background:#EEF3F4;border-color:var(--line);color:var(--danger);min-height:36px;min-width:36px" onclick="if(confirm('${esc(t("del"))}?'))delRec(${i})">✕</button></td></tr>`;
      }).join("") + `</table>`
    : `<p class="muted">${esc(t("no_recs"))}</p>`;
}

/* ---------------- install prompt ---------------- */
let installEvt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; $("installBox").classList.remove("hide"); });
$("installBtn").onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; $("installBox").classList.add("hide"); };

/* ---------------- boot ---------------- */
LANG = store.get("wpa_lang", "en") === "mr" ? "mr" : "en";
const cached = store.get("wpa_data", null);
if (cached) { applyData(cached); lastCheck = cached._checked || null; }
if (STATIC) {
  document.querySelector('[data-t="rep_form_sub2"]').dataset.t = "static_sub";
  document.querySelector('[data-t="f_send"]').dataset.t = "f_save";
  document.querySelector('[onclick="syncNow(true)"]').classList.add("hide");
  $("f_photo").closest(".field").classList.add("hide");   // photos can't be shared as text
}
applyLang();
show("home", false);
history.replaceState({d: 0}, "");
if (location.hash === "#weather") show("wx");

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker.addEventListener("message", e => { if (e.data && e.data.type === "alert") loadAlerts(); });
}
// static mode: alerts.json is edited on its own on GitHub, so always read it after the species data
loadData().then(() => STATIC ? loadAlerts() : syncNow());
window.addEventListener("online", () => { setOnline(true); loadAlerts(); syncNow(); });
window.addEventListener("offline", () => setOnline(false));
document.addEventListener("visibilitychange", () => { if (!document.hidden) { loadAlerts(); syncNow(); } });
setInterval(() => { if (!document.hidden) { loadAlerts(); syncNow(); } }, 5 * 60e3);
