/* Back-of-envelope exercise pages for EarthSys 115.
   boe.html            the list of exercises
   boe.html?q=1.1      one exercise: the question, a form, and the answers so far
   boe.html?q=1.1&view=board   the same answers, large, for the classroom screen
   Exercises are defined in boe/exercises.json. Answers go to the small service in api/boe.js. */
(function () {
  "use strict";
  var main = document.getElementById("boe");
  var qs = new URLSearchParams(location.search);
  var Q = qs.get("q"), BOARD = qs.get("view") === "board";
  // Accent colors for the charts: Spectral, without its palest steps.
  var SPECTRAL = ["#9e0142", "#3288bd", "#d53e4f", "#5e4fa2", "#f46d43"];
  var DEF, EX, API, timer, last = null;

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function svg(tag, attrs, text) {
    var n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function sunet(v) {
    try { if (v !== undefined) localStorage.setItem("boe-id", v); return localStorage.getItem("boe-id") || ""; } catch (e) { return v || ""; }
  }
  function cleanId(v) {
    v = String(v || "").trim().toLowerCase().replace(/@stanford\.edu$/, "");
    return /^[a-z][a-z0-9]{2,7}$/.test(v) ? v : "";
  }
  function key(v) {
    try { if (v !== undefined) { v ? sessionStorage.setItem("boe-key", v) : sessionStorage.removeItem("boe-key"); } return sessionStorage.getItem("boe-key"); } catch (e) { return null; }
  }
  function saved(v) {
    var k = "boe-" + DEF.term + "-" + Q;
    try { if (v !== undefined) localStorage.setItem(k, JSON.stringify(v)); return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; }
  }

  // "2.5 million", "$1,200", "35%", "1.5e8" -> a number, or NaN
  function readNumber(s) {
    s = String(s).trim().toLowerCase().replace(/[$,%\s]/g, "").replace(/−/g, "-");
    if (!s) return NaN;
    var m = s.match(/^(-?[\d.]+(?:e[+-]?\d+)?)(thousand|million|billion|trillion|k|m|b|bn)?$/);
    if (!m) return NaN;
    var mult = {thousand: 1e3, k: 1e3, million: 1e6, m: 1e6, billion: 1e9, b: 1e9, bn: 1e9, trillion: 1e12}[m[2]] || 1;
    return Number(m[1]) * mult;
  }
  function fmt(v) {
    var a = Math.abs(v);
    if (a >= 1e15 || (a > 0 && a < 1e-4)) return v.toExponential(1).replace("e+", "e");
    if (a >= 1e12) return trim(v / 1e12) + " trillion";
    if (a >= 1e9) return trim(v / 1e9) + " billion";
    if (a >= 1e6) return trim(v / 1e6) + " million";
    if (a >= 100) return Math.round(v).toLocaleString("en-US");
    return trim(v);
  }
  function trim(v) { return String(Number(v.toPrecision(3))); }

  // The answer service is a Google Apps Script web app. It takes plain-text JSON
  // and always answers 200, with {error} when something is wrong.
  function api(method, body, params) {
    if (!API) return Promise.reject(new Error("The answer service is not set up yet."));
    if (params && key()) params.k = key();
    if (body && key()) body.key = key();
    var url = API + (params ? "?" + new URLSearchParams(params) : "");
    return fetch(url, {method: method, redirect: "follow", headers: body ? {"Content-Type": "text/plain;charset=utf-8"} : undefined, body: body ? JSON.stringify(body) : undefined})
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j.error) throw new Error(j.error); return j; });
  }

  function head(kicker, title, dek) {
    return el("header", {class: "g-head"}, [
      el("p", {class: "marks"}, [el("img", {src: "images/lab-mark.svg", alt: "Sustainable Solutions Lab", width: "40", height: "40"})]),
      el("p", {class: "kicker", html: kicker}),
      el("h1", {text: title}),
      dek ? el("p", {class: "dek", text: dek}) : null
    ]);
  }

  // The landing page, laid out like the guides index: a group per week, one entry per exercise.
  function list() {
    document.title = "EarthSys 115 back-of-envelope exercises";
    main.innerHTML = "";
    main.appendChild(head('<a href="index.html">EarthSys 115 guides</a> · Science for Sustainable Solutions · Winter 2027', "Back-of-envelope exercises",
      "One rough estimate at the end of every lecture in Weeks 1 to 5. Work it out with your group, then enter your answer on the page for that day."));
    var prose = el("div", {class: "prose"}), ul = null, week = null;
    DEF.exercises.forEach(function (e) {
      if (e.week !== week) {
        week = e.week;
        prose.appendChild(el("h2", {class: "g-group", text: week || "Exercises"}));
        ul = el("ul", {class: "g-list"}); prose.appendChild(ul);
      }
      ul.appendChild(el("li", {}, [
        el("p", {class: "when"}, [el("span", {text: "Goes with"}), "Lecture " + e.lecture + " (" + e.date + ")" + (e.status === "draft" ? " · draft, will change" : "")]),
        el("a", {href: "boe.html?q=" + e.id, text: e.title}),
        e.summary ? el("p", {text: e.summary}) : null
      ]));
    });
    main.appendChild(prose);
    main.appendChild(el("p", {class: "g-foot", html: 'New to these? Read <a href="guide.html?g=back-of-envelope">Make a back-of-envelope estimate</a>. Answers are not graded for correctness; they count toward participation.'}));
  }

  function page() {
    document.title = "Back-of-envelope " + EX.id + ": " + EX.title;
    if (BOARD) document.body.classList.add("board");
    main.innerHTML = "";
    main.appendChild(head('<a href="boe.html">Back-of-envelope</a> · ' + EX.date + " · Lecture " + EX.lecture.replace(/^[\d.]+\s/, function (m) { return m; }), EX.title));
    var wrap = el("div", {class: "b-wrap"});
    main.appendChild(wrap);
    if (EX.status === "draft") wrap.appendChild(el("p", {class: "draft", text: EX.note || "Draft: this exercise may change before class."}));
    var pr = el("div", {class: "b-prompt"});
    EX.prompt.forEach(function (p) { pr.appendChild(el("p", {text: p})); });
    wrap.appendChild(pr);
    if (EX.given || EX.sources) {
      var g = el("div", {class: "b-given"});
      (EX.given || []).forEach(function (t) { g.appendChild(el("p", {text: t})); });
      (EX.sources || []).forEach(function (s) { g.appendChild(el("p", {}, [el("a", {href: s.url, target: "_blank", rel: "noopener", text: s.text})])); });
      wrap.appendChild(g);
    }
    wrap.appendChild(form());
    if (EX.after) wrap.appendChild(el("p", {class: "b-given", text: EX.after}));
    wrap.appendChild(el("section", {class: "b-results", id: "results"}));
    wrap.appendChild(el("div", {id: "admin"}));
    var foot = el("p", {class: "g-foot"}, [
      "Your SUNet ID is used only for participation credit and is never shown to the class. ",
      el("a", {href: "guide.html?g=back-of-envelope", text: "How to make an estimate"}), " · "]);
    var b = el("button", {class: "linklike", type: "button", text: "Instructor"});
    b.addEventListener("click", function () {
      var v = prompt("Instructor key");
      if (v !== null) { key(v.trim()); refresh(); }
    });
    foot.appendChild(b);
    wrap.appendChild(foot);
    refresh();
    timer = setInterval(refresh, BOARD ? 4000 : 10000);
  }

  function form() {
    var f = el("form", {class: "b-form", novalidate: ""});
    var mine = saved() || {};
    EX.fields.forEach(function (fd) {
      var box = el("div", {class: "b-field"});
      if (fd.kind === "number") {
        var inp = el("input", {type: "text", id: "f-" + fd.id, inputmode: "text", autocomplete: "off"});
        if (mine.answers && mine.answers[fd.id] !== undefined) inp.value = mine.answers[fd.id];
        var read = el("p", {class: "b-read", id: "r-" + fd.id});
        inp.addEventListener("input", function () {
          var n = readNumber(inp.value);
          read.textContent = inp.value.trim() === "" ? "" : isNaN(n) ? "We cannot read that as a number." : "We read this as " + fmt(n) + (fd.unit ? " " + fd.unit : "") + ".";
        });
        box.appendChild(el("label", {for: "f-" + fd.id, text: fd.label}));
        box.appendChild(el("div", {class: "b-row"}, [inp, fd.unit ? el("span", {class: "b-unit", text: fd.unit}) : null]));
        if (fd.hint) box.appendChild(el("p", {class: "b-hint", text: fd.hint}));
        box.appendChild(read);
      } else if (fd.kind === "text") {
        var ta = el("textarea", {id: "f-" + fd.id, rows: "4", maxlength: "1000"});
        if (mine.answers && mine.answers[fd.id] !== undefined) ta.value = mine.answers[fd.id];
        box.appendChild(el("label", {for: "f-" + fd.id, text: fd.label}));
        box.appendChild(ta);
        if (fd.hint) box.appendChild(el("p", {class: "b-hint", text: fd.hint}));
      } else {
        box.appendChild(el("p", {class: "lab", text: fd.label}));
        var opts = el("div", {class: "b-opts", role: "radiogroup"});
        fd.options.forEach(function (o) {
          var r = el("input", {type: "radio", name: "f-" + fd.id, value: o});
          if (mine.answers && mine.answers[fd.id] === o) r.checked = true;
          opts.appendChild(el("label", {}, [r, el("span", {text: o})]));
        });
        box.appendChild(opts);
      }
      f.appendChild(box);
    });
    var w = el("input", {type: "text", id: "f-id", maxlength: "30", autocomplete: "username", autocapitalize: "none", spellcheck: "false"});
    w.value = sunet();
    f.appendChild(el("div", {class: "b-field"}, [el("label", {for: "f-id", text: "Your SUNet ID"}), w,
      el("p", {class: "b-hint", text: "The part of your Stanford email before the @. This is how you get participation credit."})]));
    var btn = el("button", {class: "b-btn", type: "submit", text: mine.answers ? "Change my answer" : "Submit"});
    var msg = el("p", {class: "b-msg", id: "msg"});
    f.appendChild(btn); f.appendChild(msg);
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var answers = {}, shown = {}, bad = null, written = "";
      EX.fields.forEach(function (fd) {
        if (fd.kind === "number") {
          var raw = document.getElementById("f-" + fd.id).value;
          if (raw.trim() === "") return;
          var n = readNumber(raw);
          if (isNaN(n)) bad = "We cannot read “" + raw + "” as a number.";
          answers[fd.id] = n; shown[fd.id] = raw;
        } else if (fd.kind === "text") {
          var w1 = document.getElementById("f-" + fd.id).value.trim();
          if (w1) { shown[fd.id] = w1; written += (written ? "\n" : "") + fd.id + ". " + w1; }
        } else {
          var c = f.querySelector('input[name="f-' + fd.id + '"]:checked');
          if (c) { answers[fd.id] = c.value; shown[fd.id] = c.value; }
        }
      });
      if (!bad && !Object.keys(answers).length && !written) bad = "Enter at least one answer.";
      if (bad) { msg.className = "b-msg err"; msg.textContent = bad; return; }
      var id = cleanId(document.getElementById("f-id").value);
      if (!id) { msg.className = "b-msg err"; msg.textContent = "Enter your SUNet ID (the part of your Stanford email before the @)."; return; }
      btn.disabled = true; msg.className = "b-msg"; msg.textContent = "Sending...";
      api("POST", {q: Q, id: id, answers: answers, text: written}).then(function (j) {
        sunet(id); saved({answers: shown, values: answers});
        last = null; results(j); admin(j);
        msg.className = "b-msg ok"; msg.textContent = "Your answer is in. You can change it until the exercise closes.";
        btn.textContent = "Change my answer"; btn.disabled = false;
        refresh();
      }).catch(function (e) { msg.className = "b-msg err"; msg.textContent = e.message; btn.disabled = false; });
    });
    return f;
  }

  function refresh() {
    api("GET", null, {q: Q, id: sunet()}).then(function (j) {
      var sig = JSON.stringify(j);
      if (sig === last) return;
      last = sig;
      results(j); admin(j);
      var btn = document.querySelector(".b-btn[type=submit]"), msg = document.getElementById("msg");
      if (btn && !j.open) { btn.disabled = true; if (msg && !msg.textContent) { msg.className = "b-msg"; msg.textContent = "This exercise is closed."; } }
      else if (btn && j.open && msg && msg.textContent === "This exercise is closed.") { btn.disabled = false; msg.textContent = ""; }
    }).catch(function () {
      var r = document.getElementById("results");
      if (r && !r.firstChild) r.appendChild(el("p", {class: "b-wait", text: "The answer service is not reachable right now. Your instructor will collect answers another way."}));
    });
  }

  function results(j) {
    var r = document.getElementById("results");
    r.innerHTML = "";
    r.appendChild(el("h2", {text: "What the class said"}));
    r.appendChild(el("p", {class: "b-count", text: j.n === 1 ? "1 answer so far" : j.n + " answers so far" + (j.open ? "" : " · closed")}));
    if (!j.results) {
      r.appendChild(el("p", {class: "b-wait", text: "The answers appear here once you have submitted yours."}));
      return;
    }
    var mine = (saved() || {}).values || {};
    EX.fields.forEach(function (fd, i) {
      var color = SPECTRAL[(DEF.exercises.indexOf(EX) + i) % SPECTRAL.length];
      if (fd.kind === "text") return;
      var box = el("div", {class: "b-chart"});
      box.appendChild(el("h3", {text: fd.label.replace(/^[a-c]\.\s*/, "")}));
      var d = j.results[fd.id];
      if (fd.kind === "number") {
        var vals = d.values || [];
        if (!vals.length) { box.appendChild(el("p", {class: "sub", text: "No answers yet"})); r.appendChild(box); return; }
        var med = vals.length % 2 ? vals[(vals.length - 1) / 2] : (vals[vals.length / 2 - 1] + vals[vals.length / 2]) / 2;
        box.appendChild(el("p", {class: "sub", text: "Each dot is one answer" + (fd.unit ? ", in " + fd.unit : "") + ". Median " + fmt(med) + "; range " + fmt(vals[0]) + " to " + fmt(vals[vals.length - 1]) + "."}));
        box.appendChild(dots(vals, med, mine[fd.id], color));
      } else {
        box.appendChild(el("p", {class: "sub", text: "Number of answers for each choice"}));
        box.appendChild(bars(fd.options, d.counts || {}, mine[fd.id], color));
      }
      r.appendChild(box);
    });
  }

  // A dot for every answer, stacked where answers fall close together. Log axis when answers span more than 100-fold.
  function dots(vals, med, mine, color) {
    var W = 680, padL = 14, padR = 14, rad = BOARD ? 6 : 5;
    var lo = vals[0], hi = vals[vals.length - 1];
    var log = lo > 0 && hi / lo > 100;
    var t = function (v) { return log ? Math.log10(v) : v; };
    var a = t(lo), b = t(hi);
    if (a === b) { a -= log ? 0.5 : Math.max(1, Math.abs(a) * 0.5); b += log ? 0.5 : Math.max(1, Math.abs(b) * 0.5); }
    var span = b - a; a -= span * 0.06; b += span * 0.06;
    if (!log && lo >= 0 && a < 0) a = 0;
    var x = function (v) { return padL + (t(v) - a) / (b - a) * (W - padL - padR); };
    var nb = Math.floor((W - padL - padR) / (rad * 2 + 1)), bins = {}, maxStack = 0, placed = [];
    vals.forEach(function (v) {
      var k = Math.min(nb - 1, Math.max(0, Math.floor((x(v) - padL) / (rad * 2 + 1))));
      bins[k] = (bins[k] || 0) + 1; maxStack = Math.max(maxStack, bins[k]);
      placed.push({k: k, i: bins[k] - 1, v: v});
    });
    var topPad = 26, base = topPad + maxStack * (rad * 2 + 1) + 4, H = base + 30;
    var s = svg("svg", {viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Dot plot of answers"});
    s.appendChild(svg("line", {x1: padL, x2: W - padR, y1: base, y2: base, stroke: "var(--rule)", "stroke-width": 1}));
    ticks(a, b, log).forEach(function (tv) {
      var px = padL + (t(tv) - a) / (b - a) * (W - padL - padR);
      s.appendChild(svg("line", {x1: px, x2: px, y1: base, y2: base + 5, stroke: "var(--rule)", "stroke-width": 1}));
      s.appendChild(svg("text", {x: px, y: base + 19, "text-anchor": "middle", class: "tick"}, fmt(tv)));
    });
    var usedMine = false;
    placed.forEach(function (p) {
      var me = !usedMine && mine !== undefined && p.v === mine;
      if (me) usedMine = true;
      s.appendChild(svg("circle", {cx: padL + p.k * (rad * 2 + 1) + rad + 0.5, cy: base - rad - 2 - p.i * (rad * 2 + 1), r: rad,
        fill: me ? "var(--ink)" : color, opacity: me ? 1 : 0.9}));
    });
    var mx = x(med);
    s.appendChild(svg("line", {x1: mx, x2: mx, y1: 14, y2: base, stroke: "var(--ink)", "stroke-width": 1, "stroke-dasharray": "2 3"}));
    s.appendChild(svg("text", {x: Math.min(W - 60, Math.max(60, mx)), y: 10, "text-anchor": "middle", class: "strong"}, "Median " + fmt(med)));
    if (usedMine) s.appendChild(svg("text", {x: W - padR, y: H - 1, "text-anchor": "end", class: "tick"}, "● your answer"));
    return s;
  }
  function ticks(a, b, log) {
    var out = [], i;
    if (log) { for (i = Math.ceil(a); i <= Math.floor(b); i++) out.push(Math.pow(10, i)); if (out.length > 8) out = out.filter(function (_, j) { return j % Math.ceil(out.length / 6) === 0; }); return out; }
    var step = Math.pow(10, Math.floor(Math.log10((b - a) / 5))), err = (b - a) / 5 / step;
    step *= err >= 7.5 ? 10 : err >= 3.5 ? 5 : err >= 1.5 ? 2 : 1;
    for (var v = Math.ceil(a / step) * step; v <= b + step * 1e-9; v += step) out.push(Number(v.toPrecision(12)));
    return out;
  }
  function bars(options, counts, mine, color) {
    var W = 680, rowH = 30, labW = 0, max = 1;
    options.forEach(function (o) { labW = Math.max(labW, o.length * 7.2 + 14); max = Math.max(max, counts[o] || 0); });
    labW = Math.min(labW, 300);
    var s = svg("svg", {viewBox: "0 0 " + W + " " + (options.length * rowH + 4), role: "img", "aria-label": "Bar chart of choices"});
    options.forEach(function (o, i) {
      var y = i * rowH + 4, n = counts[o] || 0, w = (W - labW - 50) * n / max;
      s.appendChild(svg("text", {x: 0, y: y + 15, class: mine === o ? "strong" : ""}, o + (mine === o ? " (you)" : "")));
      s.appendChild(svg("rect", {x: labW, y: y + 2, width: Math.max(w, 1), height: 18, fill: n ? color : "var(--rule)"}));
      s.appendChild(svg("text", {x: labW + Math.max(w, 1) + 7, y: y + 15, class: "strong"}, String(n)));
    });
    return s;
  }

  function admin(j) {
    var a = document.getElementById("admin");
    a.innerHTML = "";
    if (!j.admin) { if (key()) { key(""); } return; }
    var box = el("div", {class: "b-admin"}, [el("strong", {text: "Instructor"}),
      el("span", {text: " · " + (j.open ? "open for answers" : "closed") + " · students see the answers " + (j.reveal ? "now" : "after they submit")})]);
    var row = el("div", {class: "b-row"});
    function act(label, action, confirmText) {
      var b = el("button", {class: "b-btn quiet", type: "button", text: label});
      b.addEventListener("click", function () {
        if (confirmText && !confirm(confirmText)) return;
        api("POST", {q: Q, action: action}).then(function (r) {
          last = null; refresh();
        }).catch(function (e) { alert(e.message); });
      });
      row.appendChild(b);
    }
    act(j.open ? "Close" : "Reopen", j.open ? "close" : "open");
    act(j.reveal ? "Hide answers until students submit" : "Show answers to everyone", j.reveal ? "hide" : "reveal");
    var bl = el("a", {class: "b-btn quiet", href: "boe.html?q=" + Q + "&view=board", target: "_blank", text: "Open classroom view"});
    row.appendChild(bl);
    var out = el("button", {class: "b-btn quiet", type: "button", text: "Sign out"});
    out.addEventListener("click", function () { key(""); last = null; refresh(); });
    row.appendChild(out);
    box.appendChild(row);
    a.appendChild(box);
  }
  fetch("boe/exercises.json").then(function (r) { return r.json(); }).then(function (d) {
    DEF = d;
    var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    API = local && !d.api ? "/api/boe" : d.api;
    if (!Q) return list();
    EX = d.exercises.filter(function (e) { return e.id === Q; })[0];
    if (!EX) { main.innerHTML = ""; main.appendChild(head('<a href="boe.html">Back-of-envelope</a>', "No exercise " + Q, "Pick one from the list.")); return; }
    page();
  }).catch(function () { main.innerHTML = '<p class="g-head">Could not load the exercises. Reload the page.</p>'; });
})();
