/**
 * @OnlyCurrentDoc
 * Class website tracker for Grade 5 (5A, 5B) and Grade 6 (6A). Mr. Ramsey, Hamdan Bin Zayed School.
 * Lives inside one private Google Sheet. The website sends a class, a login code and quiz scores. No names.
 * Run setup() once, then Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
 * This public copy has no codes in it. The real codes are only in the private Google Sheet.
 */
const CLASSES = /*CLASSES*/{ "5A": { name: "Al Sidr", codes: [] }, "5B": { name: "Al Sadu", codes: [] }, "6A": { name: "General", codes: [] } }/*END*/;
const TEACHER_CODE = /*TEACHER*/""/*END*/;
const LESSONS = ["8-1","8-2","8-3","8-4","8-5","8-6","9-1","9-2","9-3","9-4","9-5","9-6","9-7","9-8","9-9","10-1","10-2","10-3","10-4","10-5","10-6","10-7","10-8","10-9"];
const LESSONS6 = ["4-1","4-2","4-3","4-4","4-5","4-6","4-7","5-1","5-2","5-3","5-4","5-5","5-6","5-7","6-1","6-2","6-3","6-4","6-5","6-6"];
const is6 = c => c.charAt(0) === "6";   /* the Grade 6 site sends its own format: see grade6() */
const HEAD6 = ["Login Code", "Student Name (Only You See This)", "Last Active", "Stars", "Lessons Done", "Awards", "Badges"];
const FIRST6 = HEAD6.length + 1;
const HEAD = ["Login Code", "Student Name (Only You See This)", "Last Active", "Stars", "Lessons Done", "Videos Watched", "Badges", "Homework Hero", "Helping Hand"];
const TOP = 4;            /* first student row on a class tab */
const FIRST = HEAD.length + 1;   /* first lesson column */
const PASS = 4;
const MAX_TRIES = 12;     /* wrong tries for one animal before a 10 minute wait */

const tabName = c => c + " " + CLASSES[c].name;
const clean = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 24);
const animal = code => code.replace(/[0-9]/g, "");

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Class Website").addItem("Set Up Tabs", "setup").addToUi();
}

/* Makes the tabs. Safe to run again: it never clears a tab that is already there. */
function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone("Asia/Dubai");
  Object.keys(CLASSES).forEach(c => {
    if (ss.getSheetByName(tabName(c))) return;
    const sh = ss.insertSheet(tabName(c)), codes = CLASSES[c].codes, six = is6(c), head = six ? HEAD6 : HEAD, less = six ? LESSONS6 : LESSONS, first = head.length + 1, cols = head.length + less.length;
    if (sh.getMaxColumns() < cols) sh.insertColumnsAfter(sh.getMaxColumns(), cols - sh.getMaxColumns());
    sh.getRange(1, 1).setValue(c + " " + CLASSES[c].name + " · Class Website Tracker").setFontSize(16).setFontWeight("bold").setFontColor("#a55f34");
    sh.getRange(2, 1).setValue("Each lesson shows best scores out of 5: Warm-Up | Test Ready | Boss Level.  Yellow = started, green = lesson done, gold = trophy won.  Hover on a lesson to see the number of tries.").setFontColor("#5a5957");
    sh.getRange(TOP - 1, 1, 1, cols).setNumberFormat("@").setValues([head.concat(less)]).setBackground("#5a5957").setFontColor("#ffffff").setFontWeight("bold").setWrap(true).setHorizontalAlignment("center").setVerticalAlignment("middle");
    sh.getRange(TOP, 1, 40, 1).setNumberFormat("@").setFontWeight("bold");
    sh.getRange(TOP, 3, 40, 1).setNumberFormat("ddd d mmm, h:mm am/pm");
    sh.getRange(TOP, first, 40, less.length).setNumberFormat("@");
    sh.getRange(TOP, 3, 40, cols - 2).setHorizontalAlignment("center");
    if (codes.length) {
      sh.getRange(TOP, 1, codes.length, 1).setValues(codes.map(k => [k]));
      sh.getRange(TOP, 4, codes.length, 4).setValues(codes.map(() => [0, 0, 0, 0]));
    }
    if (!six) sh.getRange(TOP, 8, Math.max(codes.length, 20), 2).insertCheckboxes();
    sh.setFrozenRows(TOP - 1); sh.setFrozenColumns(2);
    sh.setColumnWidth(1, 130); sh.setColumnWidth(2, 190); sh.setColumnWidth(3, 150);
    sh.setColumnWidths(first, less.length, 80);
  });
  if (!ss.getSheetByName("Data")) {
    const d = ss.insertSheet("Data");
    d.getRange(1, 1, 1, 4).setValues([["Student", "Progress", "Stars", "Updated"]]);
    d.getRange(2, 1, 200, 2).setNumberFormat("@");
    d.hideSheet();
  }
  const blank = ss.getSheetByName("Sheet1");
  if (blank && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!p.code) return out({ ok: true, msg: "Class website tracker is working." });
  try { return out(grade6(String(p.cls || ""), clean(p.code), null)); } catch (err) { console.error(err); return out({ ok: false }); }
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents.slice(0, 60000));
    if (q.cls) return out(grade6(String(q.cls), clean(q.code), q));
    const c = String(q.c || "").toUpperCase(), k = clean(q.k);
    if (!Object.prototype.hasOwnProperty.call(CLASSES, c) || is6(c) || !k) return out({ ok: false, err: "code" });
    const cache = CacheService.getScriptCache(), fk = "f:" + animal(k), fails = +cache.get(fk) || 0;
    if (fails >= MAX_TRIES) return out({ ok: false, err: "wait" });
    if (TEACHER_CODE && k === clean(TEACHER_CODE)) return out({ ok: true, teacher: true, name: "TEACHER", team: teamStars(c) });
    const row = findRow(c, k);
    if (!row) {
      const other = Object.keys(CLASSES).find(x => x !== c && !is6(x) && findRow(x, k));
      if (other) return out({ ok: false, err: "class", c: other });
      cache.put(fk, String(fails + 1), 600);
      return out({ ok: false, err: "code" });
    }
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(25000)) return out({ ok: false, err: "busy" });
    try { return out(store(c, k, q.a === "save" ? q.s : null)); } finally { lock.releaseLock(); }
  } catch (err) {
    console.error(err);
    return out({ ok: false, err: "server" });
  }
}

const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const classSheet = c => SpreadsheetApp.getActive().getSheetByName(tabName(c));

/* Looks the code up on the class tab, so sorting the tab, adding a student or changing a code all work. */
function findRow(c, k) {
  const sh = classSheet(c), n = sh.getLastRow() - TOP + 1;
  if (n < 1) return 0;
  const i = sh.getRange(TOP, 1, n, 1).getValues().findIndex(r => clean(r[0]) === k);
  return i < 0 ? 0 : TOP + i;
}

function teamStars(c) {
  const d = SpreadsheetApp.getActive().getSheetByName("Data"), n = d.getLastRow() - 1;
  if (n < 1) return 0;
  return d.getRange(2, 1, n, 3).getValues().reduce((a, r) => a + (String(r[0]).indexOf(c + ":") === 0 ? +r[2] || 0 : 0), 0);
}

/* Keeps only known lessons and sensible numbers. Anything else that is sent gets dropped. */
function tidy(s) {
  s = s && typeof s === "object" ? s : {};
  const o = { best: {}, top: {}, tries: {}, reach: {}, vid: {}, days: [], seen: [], back: s.back ? 1 : 0 };
  const num = (v, hi) => Math.max(0, Math.min(hi, Math.floor(+v) || 0));
  const get = (m, key) => (s[m] && typeof s[m] === "object" ? s[m][key] : 0);
  LESSONS.forEach(l => {
    const r = num(get("reach", l), 5); if (r) o.reach[l] = r;
    if (get("vid", l)) o.vid[l] = 1;
    [1, 2, 3].forEach(i => {
      const key = l + "-" + i, b = num(get("best", key), 5), t = num(get("top", key), 5), n = num(get("tries", key), 999);
      if (b >= PASS) o.best[key] = b;
      if (n) { o.tries[key] = n; o.top[key] = Math.max(t, b); }
    });
  });
  if (Array.isArray(s.days)) o.days = s.days.filter(d => /^20\d\d-\d\d-\d\d$/.test(d)).sort().slice(-60);
  if (Array.isArray(s.seen)) o.seen = s.seen.filter(b => /^[a-z0-9]{2,12}$/.test(b)).slice(0, 30);
  return o;
}

/* Scores only ever go up, so two devices can never wipe each other's progress. */
function merge(a, b) {
  ["best", "top", "tries", "reach", "vid"].forEach(m => Object.keys(b[m]).forEach(k => { a[m][k] = Math.max(a[m][k] || 0, b[m][k]); }));
  ["days", "seen"].forEach(m => { a[m] = Array.from(new Set(a[m].concat(b[m]))).sort(); });
  a.days = a.days.slice(-60);
  a.back = a.back || b.back ? 1 : 0;
  return a;
}

function store(c, k, sent) {
  const d = SpreadsheetApp.getActive().getSheetByName("Data"), key = c + ":" + animal(k), n = d.getLastRow() - 1;
  const keys = n > 0 ? d.getRange(2, 1, n, 1).getValues().map(r => String(r[0])) : [];
  const at = keys.indexOf(key), drow = at < 0 ? keys.length + 2 : at + 2;
  let s = tidy(at < 0 ? {} : JSON.parse(d.getRange(drow, 2).getValue() || "{}"));
  const now = new Date(), sh = classSheet(c), row = findRow(c, k);
  if (sent) s = merge(s, tidy(sent));
  const stars = Object.keys(s.best).reduce((a, x) => a + s.best[x], 0);
  const given = sh.getRange(row, 8, 1, 2).getValues()[0];
  if (sent) {
    d.getRange(drow, 1, 1, 4).setValues([[key, JSON.stringify(s), stars, now]]);
    const done = LESSONS.filter(l => s.best[l + "-1"] && s.best[l + "-2"]).length;
    const badges = s.seen.filter(b => b !== "homework" && b !== "helping").length + (given[0] === true ? 1 : 0) + (given[1] === true ? 1 : 0);
    sh.getRange(row, 3, 1, 5).setValues([[now, stars, done, Object.keys(s.vid).length, badges]]);
    const text = [], color = [], note = [];
    LESSONS.forEach(l => {
      const ks = [1, 2, 3].map(i => l + "-" + i), any = ks.some(x => s.tries[x]);
      text.push(any ? ks.map(x => s.tries[x] ? s.top[x] : "–").join(" | ") : s.vid[l] ? "Video" : s.reach[l] ? "Opened" : "");
      color.push(s.best[ks[2]] ? "#f3d27a" : s.best[ks[0]] && s.best[ks[1]] ? "#cfe8cf" : any || s.vid[l] || s.reach[l] ? "#fbf0c9" : "#ffffff");
      note.push(any ? ["Warm-Up", "Test Ready", "Boss Level"].map((w, i) => w + ": " + (s.tries[ks[i]] ? "best " + s.top[ks[i]] + "/5, tries: " + s.tries[ks[i]] : "not yet")).join("\n") : "");
    });
    sh.getRange(row, FIRST, 1, LESSONS.length).setValues([text]).setBackgrounds([color]).setNotes([note]);
  } else sh.getRange(row, 3).setValue(now);
  return { ok: true, name: animal(k), s: s, given: { homework: given[0] === true, helping: given[1] === true }, team: teamStars(c) };
}

/* ------------------------------------------------ Grade 6 site
   GET ?cls=6A&code=LION-00 returns the saved progress. POST { cls, code, state, ev } saves it. */
function tidy6(s) {
  s = s && typeof s === "object" ? s : {};
  const obj = x => (x && typeof x === "object" ? x : {}), num = (v, hi) => Math.max(0, Math.min(hi, Math.floor(+v) || 0));
  const st = obj(s.stats), o = { passed: {}, best: {}, reach: {}, champ: {}, badges: {}, stats: { fails: {} }, quiz: {} };
  LESSONS6.forEach(l => {
    const r = num(obj(s.reach)[l], 5); if (r) o.reach[l] = r;
    [1, 2, 3].forEach(i => {
      const key = l + "-" + i, b = num(obj(s.best)[key], 5), z = obj(obj(s.quiz)[key]);
      if (b >= PASS) { o.best[key] = b; o.passed[key] = true; }
      if (obj(st.fails)[key]) o.stats.fails[key] = 1;
      if (num(z.n, 999)) o.quiz[key] = { n: num(z.n, 999), top: num(z.top, 5) };
    });
  });
  ["4", "5", "6"].forEach(m => { if (obj(s.champ)[m]) o.champ[m] = true; });
  Object.keys(obj(s.badges)).filter(b => /^[a-z0-9]{2,12}$/.test(b) && /^20\d\d-\d\d-\d\d$/.test(s.badges[b])).slice(0, 30).forEach(b => { o.badges[b] = s.badges[b]; });
  ["bestStreak", "helps"].forEach(k => { const v = num(st[k], 9999); if (v) o.stats[k] = v; });
  ["comeback", "early"].forEach(k => { if (st[k]) o.stats[k] = 1; });
  return o;
}

function merge6(a, b) {
  ["best", "reach"].forEach(m => Object.keys(b[m]).forEach(k => { a[m][k] = Math.max(a[m][k] || 0, b[m][k]); }));
  ["passed", "champ"].forEach(m => Object.assign(a[m], b[m]));
  Object.keys(b.badges).forEach(k => { if (!a.badges[k]) a.badges[k] = b.badges[k]; });
  ["bestStreak", "helps"].forEach(k => { const v = Math.max(a.stats[k] || 0, b.stats[k] || 0); if (v) a.stats[k] = v; });
  ["comeback", "early"].forEach(k => { if (b.stats[k]) a.stats[k] = 1; });
  Object.assign(a.stats.fails, b.stats.fails);
  return a;
}

function grade6(c, k, sent) {
  if (!Object.prototype.hasOwnProperty.call(CLASSES, c) || !is6(c) || !k) return { ok: false };
  const cache = CacheService.getScriptCache(), fk = "f6:" + animal(k), fails = +cache.get(fk) || 0;
  if (fails >= MAX_TRIES) return { ok: false };
  if (!findRow(c, k)) { cache.put(fk, String(fails + 1), 600); return { ok: false }; }
  const d = SpreadsheetApp.getActive().getSheetByName("Data"), key = c + ":" + animal(k);
  const load = () => {
    const n = d.getLastRow() - 1, keys = n > 0 ? d.getRange(2, 1, n, 1).getValues().map(r => String(r[0])) : [], at = keys.indexOf(key);
    return { row: at < 0 ? keys.length + 2 : at + 2, s: tidy6(at < 0 ? {} : JSON.parse(d.getRange(at + 2, 2).getValue() || "{}")) };
  };
  if (!sent) return { ok: true, state: load().s };
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) return { ok: false };
  try {
    const at = load(), s = merge6(at.s, Object.assign(tidy6(sent.state), { quiz: {} })), now = new Date(), sh = classSheet(c), row = findRow(c, k);
    const lv = { "Warm-Up": 1, "Test Ready": 2, "Boss Level": 3 };
    (Array.isArray(sent.ev) ? sent.ev : []).slice(0, 50).forEach(v => {
      if (!v || v.type !== "quiz" || LESSONS6.indexOf(v.lesson) < 0 || !lv[v.level]) return;
      const q = v.lesson + "-" + lv[v.level], z = s.quiz[q] || { n: 0, top: 0 };
      s.quiz[q] = { n: Math.min(999, z.n + 1), top: Math.max(z.top, Math.max(0, Math.min(5, Math.floor(+v.score) || 0))) };
    });
    const stars = Object.keys(s.best).reduce((a, x) => a + s.best[x], 0);
    d.getRange(at.row, 1, 1, 4).setValues([[key, JSON.stringify(s), stars, now]]);
    const done = LESSONS6.filter(l => s.best[l + "-1"] && s.best[l + "-2"]).length;
    sh.getRange(row, 3, 1, 5).setValues([[now, stars, done, Object.keys(s.best).length, Object.keys(s.badges).length]]);
    const text = [], color = [], note = [];
    LESSONS6.forEach(l => {
      const ks = [1, 2, 3].map(i => l + "-" + i), top = ks.map(x => Math.max(s.best[x] || 0, s.quiz[x] ? s.quiz[x].top : 0)), tried = ks.map(x => !!(s.quiz[x] || s.best[x])), any = tried.indexOf(true) >= 0;
      text.push(any ? top.map((v, i) => tried[i] ? v : "–").join(" | ") : s.reach[l] ? "Opened" : "");
      color.push(s.best[ks[2]] ? "#f3d27a" : s.best[ks[0]] && s.best[ks[1]] ? "#cfe8cf" : any || s.reach[l] ? "#fbf0c9" : "#ffffff");
      note.push(any ? ["Warm-Up", "Test Ready", "Boss Level"].map((w, i) => w + ": " + (tried[i] ? "best " + top[i] + "/5, tries: " + Math.max(1, s.quiz[ks[i]] ? s.quiz[ks[i]].n : 1) : "not yet")).join("\n") : "");
    });
    sh.getRange(row, FIRST6, 1, LESSONS6.length).setValues([text]).setBackgrounds([color]).setNotes([note]);
    return { ok: true };
  } finally { lock.releaseLock(); }
}
