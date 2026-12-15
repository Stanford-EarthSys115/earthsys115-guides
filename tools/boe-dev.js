// Local preview of the back-of-envelope pages. Serves this folder and runs the
// real Apps Script (boe/apps-script/Code.gs) against a stand-in for the Google
// Sheet, kept in memory. Instructor key here is "dev".
//   node tools/boe-dev.js          then open http://localhost:8115/boe.html
const http = require("http"), fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const rows = [["time", "exercise", "sunet", "a", "b", "c"]];   // an older sheet: the script widens the header itself
const props = {BOE_KEY: "dev"}, cache = {}, tabs = {};
const sheet = {
  getDataRange: () => ({getValues: () => rows.map(r => r.map(v => (typeof v === "string" && v[0] === "'" ? v.slice(1) : v)))}),
  getRange: (r, c, n, w) => ({setValues: v => { rows[r - 1] = v[0]; }, getValue: () => rows[r - 1][c - 1], setValue: v => { rows[r - 1][c - 1] = v; }}),
  _rows: rows,
  appendRow: r => rows.push(r), getLastRow: () => rows.length, setFrozenRows() {},
};
const ctx = vm.createContext({
  SpreadsheetApp: {getActive: () => ({
    getSheetByName: n => (n === "answers" ? sheet : tabs[n] || null), getNumSheets: () => 2 + Object.keys(tabs).length,
    insertSheet: n => (tabs[n] = {setFrozenRows() {}, getRange: () => ({setValues() {}, setNumberFormat() {}, setFormula: f => { tabs[n].formula = f; }})}),
  })},
  PropertiesService: {getScriptProperties: () => ({getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; }})},
  CacheService: {getScriptCache: () => ({get: k => (cache[k] && cache[k].t > Date.now() ? cache[k].v : null), put: (k, v, s) => { cache[k] = {v, t: Date.now() + s * 1000}; }, remove: k => { delete cache[k]; }})},
  LockService: {getScriptLock: () => ({waitLock() {}, releaseLock() {}})},
  ContentService: {createTextOutput: s => ({setMimeType: () => s}), MimeType: {JSON: 1}},
  Utilities: {getUuid: () => "devdevdev"}, Logger: {log() {}},
});
vm.runInContext(fs.readFileSync(path.join(root, "boe/apps-script/Code.gs"), "utf8"), ctx);
const types = {".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".md": "text/plain", ".png": "image/png", ".jpg": "image/jpeg"};
http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/_rows") return res.end(JSON.stringify(rows));
  if (u.pathname === "/_tabs") return res.end(JSON.stringify(tabs));
  if (u.pathname === "/api/boe") {
    res.setHeader("Content-Type", "application/json");
    if (req.method === "GET") return res.end(ctx.doGet({parameter: Object.fromEntries(u.searchParams)}));
    let s = ""; req.on("data", c => (s += c));
    return req.on("end", () => res.end(ctx.doPost({postData: {contents: s}})));
  }
  if (u.pathname === "/boe/exercises.json") {   // local preview never talks to the real sheet
    const j = JSON.parse(fs.readFileSync(path.join(root, "boe/exercises.json"), "utf8")); j.api = "";
    res.setHeader("Content-Type", "application/json; charset=utf-8"); return res.end(JSON.stringify(j));
  }
  let f = path.join(root, decodeURIComponent(u.pathname));
  if (!f.startsWith(root)) { res.statusCode = 403; return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.statusCode = 404; return res.end("not found"); }
    res.setHeader("Content-Type", (types[path.extname(f)] || "application/octet-stream") + "; charset=utf-8");
    res.end(b);
  });
}).on("request", () => {}).listen(process.env.PORT || 8115, () => console.log("http://localhost:" + (process.env.PORT || 8115) + "/boe.html"));
