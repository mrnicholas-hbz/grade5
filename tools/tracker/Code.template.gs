/**
 * @OnlyCurrentDoc
 * Grade 5 Math class website tracker (Mr. Ramsey, Hamdan Bin Zayed School).
 * Lives inside one private Google Sheet. The website sends a class, a login code and quiz scores. No names.
 * Run setup() once, then Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
 * This public copy has no codes in it. The real codes are only in the private Google Sheet.
 */
const CLASSES = /*CLASSES*/{ "5A": { name: "Al Sidr", codes: [] }, "5B": { name: "Al Sadu", codes: [] } }/*END*/;
const TEACHER_CODE = /*TEACHER*/""/*END*/;
const LESSONS = ["8-1","8-2","8-3","8-4","8-5","8-6","9-1","9-2","9-3","9-4","9-5","9-6","9-7","9-8","9-9","10-1","10-2","10-3","10-4","10-5","10-6","10-7","10-8","10-9"];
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
    const sh = ss.insertSheet(tabName(c)), codes = CLASSES[c].codes, cols = HEAD.length + LESSONS.length;
    if (sh.getMaxColumns() < cols) sh.insertColumnsAfter(sh.getMaxColumns(), cols - sh.getMaxColumns());
    sh.getRange(1, 1).setValue(c + " " + CLASSES[c].name + " · Class Website Tracker").setFontSize(16).setFontWeight("bold").setFontColor("#a55f34");
    sh.getRange(2, 1).setValue("Each lesson shows best scores out of 5: Warm-Up | Test Ready | Boss Level.  Yellow = started, green = lesson done, gold = trophy won.  Hover on a lesson to see the number of tries.").setFontColor("#5a5957");
    sh.getRange(TOP - 1, 1, 1, cols).setNumberFormat("@").setValues([HEAD.concat(LESSONS)]).setBackground("#5a5957").setFontColor("#ffffff").setFontWeight("bold").setWrap(true).setHorizontalAlignment("center").setVerticalAlignment("middle");
    sh.getRange(TOP, 1, 40, 1).setNumberFormat("@").setFontWeight("bold");
    sh.getRange(TOP, 3, 40, 1).setNumberFormat("ddd d mmm, h:mm am/pm");
    sh.getRange(TOP, FIRST, 40, LESSONS.length).setNumberFormat("@");
    sh.getRange(TOP, 3, 40, cols - 2).setHorizontalAlignment("center");
    if (codes.length) {
      sh.getRange(TOP, 1, codes.length, 1).setValues(codes.map(k => [k]));
      sh.getRange(TOP, 4, codes.length, 4).setValues(codes.map(() => [0, 0, 0, 0]));
    }
    sh.getRange(TOP, 8, Math.max(codes.length, 20), 2).insertCheckboxes();
    sh.setFrozenRows(TOP - 1); sh.setFrozenColumns(2);
    sh.setColumnWidth(1, 130); sh.setColumnWidth(2, 190); sh.setColumnWidth(3, 150);
    sh.setColumnWidths(FIRST, LESSONS.length, 80);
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

function doGet() { return out({ ok: true, msg: "Grade 5 Math tracker is working." }); }

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents.slice(0, 20000));
    const c = String(q.c || "").toUpperCase(), k = clean(q.k);
    if (!Object.prototype.hasOwnProperty.call(CLASSES, c) || !k) return out({ ok: false, err: "code" });
    const cache = CacheService.getScriptCache(), fk = "f:" + animal(k), fails = +cache.get(fk) || 0;
    if (fails >= MAX_TRIES) return out({ ok: false, err: "wait" });
    if (TEACHER_CODE && k === clean(TEACHER_CODE)) return out({ ok: true, teacher: true, name: "TEACHER", team: teamStars(c) });
    const row = findRow(c, k);
    if (!row) {
      const other = Object.keys(CLASSES).find(x => x !== c && findRow(x, k));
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
