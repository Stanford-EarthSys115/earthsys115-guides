/* EarthSys 115 back-of-envelope answers: Google Apps Script web app.
 *
 * Lives in the instructor's Stanford Google account, bound to a Google Sheet.
 * The exercise pages (on the guides site) send each answer here; this script
 * writes it to the "answers" tab and sends back the class's answers for the
 * live plot. SUNet IDs are stored in the sheet and never sent back to a page.
 *
 * Set up once: run setup() from the editor, then Deploy > New deployment >
 * Web app, "Execute as: Me", "Who has access: Anyone". See README.md.
 */
// One script serves every exercise. The questions live in boe/exercises.json on the guides site, not here:
// an exercise may have up to six number or multiple-choice parts (a to f) and any number of written
// parts, which are stored together in the "text" column. Adding or changing exercises needs no change here.
var FIELDS = ["a", "b", "c", "d", "e", "f"];
var HEAD = ["time", "exercise", "sunet"].concat(FIELDS, ["text"]);
var ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,19}$/;   // an exercise id, such as 1.1, 10.2 or midterm-review

function setup() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName("answers") || ss.insertSheet("answers");
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]); sh.setFrozenRows(1);
  var p = ss.getSheetByName("participation") || ss.insertSheet("participation");
  p.getRange("A1").setFormula('=IFERROR(QUERY(answers!A:F,"select C, count(A) where C is not null group by C pivot B",1),"No answers yet")');
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty("BOE_KEY")) props.setProperty("BOE_KEY", Utilities.getUuid().slice(0, 8));
  Logger.log("Instructor key: " + props.getProperty("BOE_KEY"));
}

function doGet(e) {
  try {
    var q = String(e.parameter.q || "");
    if (!ID.test(q)) return out({error: "No such exercise."});
    return out(view(q, cleanId(e.parameter.id), isAdmin(e.parameter.k)));
  } catch (err) { return out({error: "Something went wrong. Try again."}); }
}

function doPost(e) {
  try {
    var b = JSON.parse(e.postData.contents || "{}");
    var q = String(b.q || "");
    if (!ID.test(q)) return out({error: "No such exercise."});
    var props = PropertiesService.getScriptProperties();
    if (b.action) {
      if (!isAdmin(b.key)) return out({error: "That key is not right."});
      if (b.action === "open") props.setProperty("closed:" + q, "");
      else if (b.action === "close") props.setProperty("closed:" + q, "1");
      else if (b.action === "reveal") props.setProperty("reveal:" + q, "1");
      else if (b.action === "hide") props.setProperty("reveal:" + q, "");
      else return out({error: "Unknown action."});
      CacheService.getScriptCache().remove("t:" + q);
      return out(view(q, "", true));
    }
    if (props.getProperty("closed:" + q)) return out({error: "This exercise is closed."});
    var id = cleanId(b.id);
    if (!id) return out({error: "Enter your SUNet ID (the part of your Stanford email before the @)."});
    var row = [new Date(), q, id];
    var any = false;
    FIELDS.forEach(function (f) {
      var v = b.answers ? b.answers[f] : "";
      if (typeof v === "number" && isFinite(v) && Math.abs(v) < 1e30) { row.push(v); any = true; }
      else if (typeof v === "string" && v) { row.push("'" + v.replace(/[\u0000-\u001f]/g, "").slice(0, 60)); any = true; }
      else row.push("");
    });
    // a written answer (for open questions): kept in the sheet, never sent back to a page
    var text = typeof b.text === "string" ? b.text.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, 3000) : "";
    row.push(text ? "'" + text : "");
    if (text) any = true;
    if (!any) return out({error: "Enter at least one answer."});
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var sh = SpreadsheetApp.getActive().getSheetByName("answers");
      if (sh.getRange(1, HEAD.length).getValue() !== "text") sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]);
      var data = sh.getDataRange().getValues(), at = -1;
      for (var i = 1; i < data.length; i++) if (String(data[i][1]) === q && String(data[i][2]) === id) { at = i + 1; break; }
      if (at > 0) sh.getRange(at, 1, 1, row.length).setValues([row]);
      else sh.appendRow(row);
      exerciseTab(q);
    } finally { lock.releaseLock(); }
    CacheService.getScriptCache().remove("t:" + q);
    var v = view(q, id, false);
    v.ok = true;
    return out(v);
  } catch (err) { return out({error: "Something went wrong saving that. Try again."}); }
}

// A tab for each exercise, made when its first answer arrives. It is a live view of that exercise's
// rows in "answers" (the one place answers are stored), so edit or delete rows there, not here.
function exerciseTab(q) {
  var ss = SpreadsheetApp.getActive();
  if (ss.getSheetByName(q)) return;
  var t = ss.insertSheet(q, ss.getNumSheets());
  t.getRange(1, 1, 1, HEAD.length).setValues([HEAD]); t.setFrozenRows(1);
  t.getRange("A2").setFormula('=IFERROR(FILTER(answers!A2:' + String.fromCharCode(64 + HEAD.length) + ', TO_TEXT(answers!B2:B)="' + q + '"), "No answers")');
  t.getRange("A2:A").setNumberFormat("mmm d, h:mm am/pm");
}

function view(q, id, admin) {
  var props = PropertiesService.getScriptProperties();
  var t = tally(q);
  var mine = !!id && t.ids.indexOf(id) >= 0;
  var reveal = !!props.getProperty("reveal:" + q);
  var o = {q: q, open: !props.getProperty("closed:" + q), reveal: reveal, n: t.ids.length, submitted: mine, admin: admin};
  if (admin || reveal || mine) o.results = t.results;
  return o;
}

// Answers to one exercise, kept for a few seconds so that many pages asking at once read the sheet once.
function tally(q) {
  var cache = CacheService.getScriptCache(), hit = cache.get("t:" + q);
  if (hit) return JSON.parse(hit);
  var data = SpreadsheetApp.getActive().getSheetByName("answers").getDataRange().getValues();
  var t = {ids: [], results: {}};
  FIELDS.forEach(function (f) { t.results[f] = {values: [], counts: {}}; });
  for (var i = 1; i < data.length; i++) {
    // Sheets may read "1.1" as a number, so compare as text
    if (String(data[i][1]) !== q) continue;
    t.ids.push(String(data[i][2]));
    FIELDS.forEach(function (f, j) {
      var v = data[i][3 + j];
      if (typeof v === "number") t.results[f].values.push(v);
      else if (v !== "") t.results[f].counts[v] = (t.results[f].counts[v] || 0) + 1;
    });
  }
  FIELDS.forEach(function (f) { t.results[f].values.sort(function (a, b) { return a - b; }); });
  cache.put("t:" + q, JSON.stringify(t), 5);
  return t;
}

function cleanId(s) {
  s = String(s || "").trim().toLowerCase().replace(/@stanford\.edu$/, "");
  return /^[a-z][a-z0-9]{2,7}$/.test(s) ? s : "";
}
function isAdmin(k) { var key = PropertiesService.getScriptProperties().getProperty("BOE_KEY"); return !!key && k === key; }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
