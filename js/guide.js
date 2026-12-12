/* EarthSys 115 guides.
 * Reads guides/<name>.md (name from ?g=<name>) and builds a scrolling guide:
 * a sketched screen stays in view while numbered steps scroll past, and the
 * screen changes to match whichever step is in the middle of the window.
 * The file format is explained in README.md. You should not need to edit this file.
 */
(function () {
  "use strict";

  var main = document.getElementById("guide");
  var name = new URLSearchParams(location.search).get("g");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // **bold**, `code`, [text](url) and ==highlight==, after escaping.
  function inline(s) {
    var codes = [];
    s = esc(s).replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return "\u0000" + (codes.length - 1) + "\u0000"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
         .replace(/==([^=]+)==/g, '<mark class="hl">$1</mark>')
         .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) {
           var ext = /^https?:/.test(u.replace(/&amp;/g, "&"));
           return '<a href="' + u + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>";
         });
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return "<code>" + codes[+i] + "</code>"; });
  }
  // Paragraphs and "- " lists from an array of lines.
  function paras(lines) {
    var out = "", buf = [], list = [];
    function endPara() { if (buf.length) out += "<p>" + inline(buf.join(" ")) + "</p>"; buf = []; }
    function endList() { if (list.length) out += "<ul>" + list.map(function (l) { return "<li>" + inline(l) + "</li>"; }).join("") + "</ul>"; list = []; }
    lines.forEach(function (l) {
      var t = l.trim();
      if (!t) { endPara(); endList(); return; }
      if (/^- /.test(t)) { endPara(); list.push(t.slice(2)); return; }
      endList(); buf.push(t);
    });
    endPara(); endList();
    return out;
  }

  function fail(msg) {
    main.innerHTML = '<div class="error"><strong>This guide could not be shown</strong><p>' + esc(msg) + "</p></div>";
  }

  // ---------- parse ----------
  var SETTING = /^([a-z_]+):\s*(.*)$/;
  var UI = /^-\s*(\*)?([a-z$>]+):\s?(.*)$/;

  function parse(text) {
    var lines = text.replace(/\r/g, "").split("\n"), meta = {}, i = 0;
    if (lines[0] === "---") {
      for (i = 1; i < lines.length && lines[i] !== "---"; i++) {
        var m = SETTING.exec(lines[i]); if (m) meta[m[1]] = m[2];
      }
      i++;
    }
    var sections = [{ title: null, intro: [], steps: [], outro: [] }], step = null, inHead = false;
    for (; i < lines.length; i++) {
      var l = lines[i], t = l.trim(), sec = sections[sections.length - 1];
      if (/^<!--/.test(t)) { while (i < lines.length && !/-->/.test(lines[i])) i++; continue; }
      if (/^## /.test(t)) { sections.push({ title: t.slice(3), intro: [], steps: [], outro: [] }); step = null; continue; }
      if (t === "::step") { step = { set: {}, ui: [], text: [] }; sec.steps.push(step); inHead = true; continue; }
      if (t === "::end") { step = null; continue; }
      if (step && inHead) {
        if (!t) { inHead = false; continue; }
        var u = UI.exec(t);
        if (u) { step.ui.push({ hi: !!u[1], kind: u[2], text: u[3] }); continue; }
        var s = SETTING.exec(t);
        if (s) { step.set[s[1]] = s[2]; continue; }
        inHead = false;
      }
      if (step) step.text.push(l);
      else if (sec.steps.length) sec.outro.push(l);
      else sec.intro.push(l);
    }
    return { meta: meta, sections: sections };
  }

  // ---------- sketched screens ----------
  function item(it) {
    var cls = "ui ui-" + it.kind.replace(/[^a-z]/g, "x") + (it.hi ? " hi" : ""), x = it.text;
    switch (it.kind) {
      case "h": return '<p class="' + cls + '">' + inline(x) + "</p>";
      case "text": return '<p class="' + cls + '">' + inline(x) + "</p>";
      case "small": return '<p class="' + cls + '">' + inline(x) + "</p>";
      case "input": {
        var p = x.split(" = ");
        return '<div class="' + cls + '"><span class="lab">' + inline(p[0]) + '</span><span class="box">' + (p[1] ? inline(p[1]) : "&nbsp;") + "</span></div>";
      }
      case "area": return '<div class="' + cls + '"><span class="box">' + x.split(" // ").map(inline).join("<br>") + "</span></div>";
      case "button": case "primary": case "danger":
        return '<div class="row-btn"><span class="' + cls + '">' + inline(x) + "</span></div>";
      case "buttons": return '<div class="row-btn">' + x.split(" | ").map(function (b) {
          var h = b.charAt(0) === "*"; b = h ? b.slice(1) : b;
          return '<span class="ui ui-button' + (h ? " hi" : "") + '">' + inline(b) + "</span>";
        }).join("") + "</div>";
      case "link": return '<p class="' + cls + '"><span>' + inline(x) + "</span></p>";
      case "tabs": return '<div class="ui ui-tabs">' + x.split(" | ").map(function (b) {
          var h = b.charAt(0) === "*"; b = h ? b.slice(1) : b;
          return '<span class="tab' + (h ? " on hi" : "") + '">' + inline(b) + "</span>";
        }).join("") + "</div>";
      case "path": return '<p class="' + cls + '">' + x.split(" > ").map(inline).join(' <span class="sep">/</span> ') + "</p>";
      case "file": {
        var f = x.split(" | "), dir = /\/$/.test(f[0]);
        return '<div class="' + cls + '"><span class="ico">' + (dir ? "&#128193;" : "&#128196;") + '</span><span class="fn">' + inline(f[0]) + '</span><span class="fnote">' + (f[1] ? inline(f[1]) : "") + "</span></div>";
      }
      case "radio": return '<div class="' + cls + '"><span class="dot"></span>' + inline(x) + "</div>";
      case "check": return '<div class="' + cls + '"><span class="tick">&#10003;</span>' + inline(x) + "</div>";
      case "code": return '<pre class="' + cls + '">' + esc(x) + "</pre>";
      case "banner": return '<div class="' + cls + '">' + inline(x) + "</div>";
      case "menu": return '<div class="' + cls + '">' + inline(x) + "</div>";
      case "$": return '<div class="' + cls + '"><span class="pr">$</span> ' + esc(x) + "</div>";
      case ">": return '<div class="' + cls + '">' + esc(x) + "</div>";
      default: return '<p class="ui">' + inline(x) + "</p>";
    }
  }
  function screen(set, ui) {
    var term = set.app === "terminal";
    var top = term
      ? '<div class="chrome"><span class="dots"><i></i><i></i><i></i></span><span class="ttl">' + esc(set.title || "Terminal") + "</span></div>"
      : '<div class="chrome"><span class="dots"><i></i><i></i><i></i></span><span class="url">' + esc(set.url || "") + "</span></div>";
    return '<div class="screen ' + (term ? "terminal" : "browser") + '">' + top + '<div class="page">' + ui.map(item).join("") + "</div></div>" +
      (set.caption ? '<p class="screen-caption">' + inline(set.caption) + "</p>" : "");
  }

  // ---------- build ----------
  function build(g) {
    var m = g.meta;
    document.title = (m.title || "Guide") + " · EarthSys 115";
    var marks = '<p class="marks"><img src="images/lab-mark.svg" alt="Sustainable Solutions Lab" width="40" height="40">' +
      (/github/.test(m.logos || "") ? '<span class="gh-mark" role="img" aria-label="GitHub"></span>' : "") + "</p>";
    var html = '<header class="g-head">' + marks + '<p class="kicker"><a href="./">EarthSys 115 guides</a></p>' +
      "<h1>" + inline(m.title || "") + "</h1>" + (m.dek ? '<p class="dek">' + inline(m.dek) + "</p>" : "") +
      '<p class="meta">' + [m.time ? "About " + esc(m.time) : "", m.when ? esc(m.when) : ""].filter(Boolean).join(" · ") + "</p>" +
      (m.status === "draft" ? '<p class="draft">Draft for the teaching team to test. Screens are sketches, so button labels may differ slightly from what you see.</p>' : "") +
      "</header>";
    var n = 0, steps = [];
    g.sections.forEach(function (s) {
      if (s.title) html += '<h2 class="g-sec">' + inline(s.title) + "</h2>";
      if (s.intro.join("").trim()) html += '<div class="prose">' + paras(s.intro) + "</div>";
      if (s.steps.length) {
        html += '<section class="g-scrolly"><div class="g-screen" aria-hidden="true"></div><ol class="g-steps">';
        var last = null;
        s.steps.forEach(function (st) {
          n++;
          if (st.ui.length || st.set.url || st.set.app) last = { set: st.set, ui: st.ui.length ? st.ui : (last ? last.ui : []) };
          steps.push(last || { set: {}, ui: [] });
          html += '<li class="g-step" data-i="' + (steps.length - 1) + '"><span class="num">' + n + "</span>" +
            (st.set.do ? '<p class="do">' + inline(st.set.do) + "</p>" : "") + paras(st.text) +
            '<div class="inline-screen">' + screen((last || { set: {} }).set, (last || { ui: [] }).ui) + "</div></li>";
        });
        html += "</ol></section>";
      }
      if (s.outro.join("").trim()) html += '<div class="prose">' + paras(s.outro) + "</div>";
    });
    html += '<footer class="g-foot"><p>Something wrong or confusing? Tell your TA, or post in your section’s channel, and we will fix it.</p><p><a href="./">All guides</a></p></footer>';
    main.innerHTML = html;

    // Keep each section's screen in step with the step in the middle of the window.
    Array.prototype.forEach.call(document.querySelectorAll(".g-scrolly"), function (sec) {
      var box = sec.querySelector(".g-screen"), items = sec.querySelectorAll(".g-step"), current = -1;
      function show(el) {
        var i = +el.getAttribute("data-i");
        if (i === current) return;
        current = i;
        Array.prototype.forEach.call(items, function (x) { x.classList.toggle("is-active", x === el); });
        box.innerHTML = screen(steps[i].set, steps[i].ui);
      }
      show(items[0]);
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) show(e.target); });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Array.prototype.forEach.call(items, function (x) { io.observe(x); });
    });
  }

  if (!name || !/^[a-z0-9-]+$/.test(name)) { fail("No guide was named. Go back to the list of guides."); return; }
  fetch("guides/" + name + ".md", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("There is no guide called “" + name + "”."); return r.text(); })
    .then(function (t) { build(parse(t)); })
    .catch(function (e) { fail(e.message); });
})();
