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
  // Octicons (MIT, github.com/primer/octicons), so the sketches show GitHub's own icons.
  // Write {pencil}, {history}, {plus}, {copy}, {download}, {caret}, {more}, {folder},
  // {file}, {branch}, {pr} or {commit} anywhere in a step's text or UI lines.
  var ICONS = {
    "copy": "M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z|M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z",
    "download": "M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z|M7.25 7.689V2a.75.75 0 0 1 1.5 0v5.689l1.97-1.969a.749.749 0 1 1 1.06 1.06l-3.25 3.25a.749.749 0 0 1-1.06 0L4.22 6.78a.749.749 0 1 1 1.06-1.06l1.97 1.969Z",
    "folder": "M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z",
    "file": "M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z",
    "branch": "M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z",
    "commit": "M11.93 8.5a4.002 4.002 0 0 1-7.86 0H.75a.75.75 0 0 1 0-1.5h3.32a4.002 4.002 0 0 1 7.86 0h3.32a.75.75 0 0 1 0 1.5Zm-1.43-.75a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z",
    "pr": "M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z",
    "history": "m.427 1.927 1.215 1.215a8.002 8.002 0 1 1-1.6 5.685.75.75 0 1 1 1.493-.154 6.5 6.5 0 1 0 1.18-4.458l1.358 1.358A.25.25 0 0 1 3.896 6H.25A.25.25 0 0 1 0 5.75V2.104a.25.25 0 0 1 .427-.177ZM7.75 4a.75.75 0 0 1 .75.75v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5A.75.75 0 0 1 7.75 4Z",
    "more": "M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
    "pencil": "M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61Zm.176 4.823L9.75 4.81l-6.286 6.287a.253.253 0 0 0-.064.108l-.558 1.953 1.953-.558a.253.253 0 0 0 .108-.064Zm1.238-3.763a.25.25 0 0 0-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 0 0 0-.354Z",
    "plus": "M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z",
    "caret": "m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"
  };
  function icon(n) {
    return '<svg class="oct oct-' + n + '" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">' +
      ICONS[n].split("|").map(function (d) { return '<path d="' + d + '"></path>'; }).join("") + "</svg>";
  }
  // **bold**, `code`, [text](url) and ==highlight== and {icon}, after escaping.
  function inline(s) {
    var codes = [];
    s = esc(s).replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return "\u0000" + (codes.length - 1) + "\u0000"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
         .replace(/==([^=]+)==/g, '<mark class="hl">$1</mark>')
         .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) {
           var ext = /^https?:/.test(u.replace(/&amp;/g, "&"));
           return '<a href="' + u + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>";
         });
    s = s.replace(/\{([a-z]+)\}/g, function (m, n) { return ICONS[n] ? icon(n) : m; });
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
      // "logo: consensus | Consensus" shows images/consensus-mark.svg beside the name.
      case "logo": {
        var lg = x.split(" | "), key = lg[0].replace(/[^a-z0-9-]/g, "");
        return '<p class="' + cls + '"><img src="images/' + key + '-mark.svg" alt="" width="28" height="28"><span>' + inline(lg[1] || "") + "</span></p>";
      }
      case "text": return '<p class="' + cls + '">' + inline(x) + "</p>";
      case "small": return '<p class="' + cls + '">' + inline(x) + "</p>";
      case "input": {
        var p = /^= /.test(x) ? ["", x.slice(2)] : x.split(" = ");  // "= value" is a box with no label
        return '<div class="' + cls + '">' + (p[0] ? '<span class="lab">' + inline(p[0]) + "</span>" : "") + '<span class="box">' + (p[1] ? inline(p[1]) : "&nbsp;") + "</span></div>";
      }
      case "area": return '<div class="' + cls + '"><span class="box">' + x.split(" // ").map(inline).join("<br>") + "</span></div>";
      case "button": case "primary": case "danger":
        return '<div class="row-btn"><span class="' + cls + '">' + inline(x) + "</span></div>";
      case "buttons": return '<div class="row-btn">' + x.split(" | ").map(function (b) {
          var h = b.charAt(0) === "*"; b = h ? b.slice(1) : b;
          return '<span class="ui ui-button' + (h ? " hi" : "") + (/^\{[a-z]+\}$/.test(b) ? " icon-only" : "") + '">' + inline(b) + "</span>";
        }).join("") + "</div>";
      case "link": return '<p class="' + cls + '"><span>' + inline(x) + "</span></p>";
      // "*Tab" is the selected tab; "!Tab" is selected and highlighted (the thing to click).
      case "tabs": return '<div class="ui ui-tabs">' + x.split(" | ").map(function (b) {
          var on = /^[*!]/.test(b), h = b.charAt(0) === "!"; b = on ? b.slice(1) : b;
          return '<span class="tab' + (on ? " on" : "") + (h ? " hi" : "") + '">' + inline(b) + "</span>";
        }).join("") + "</div>";
      case "path": return '<p class="' + cls + '">' + x.split(" > ").map(inline).join(' <span class="sep">/</span> ') + "</p>";
      case "file": {
        // A name ending in "/" is a folder; the slash is not shown, as on GitHub.
        var f = x.split(" | "), dir = /\/$/.test(f[0]), fn = dir ? f[0].slice(0, -1) : f[0];
        return '<div class="' + cls + '"><span class="ico">' + icon(dir ? "folder" : "file") + '</span><span class="fn">' + inline(fn) + '</span><span class="fnote">' + (f[1] ? inline(f[1]) : "") + "</span></div>";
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
  // app: terminal draws a terminal window; app: desktop draws GitHub Desktop, with its
  // toolbar (repo:, branch:, and toolbar: for the third button, "*" to highlight it).
  function screen(set, ui) {
    // photo: a real picture (a sketch, a finished figure) in place of a drawn screen; alt: describes it.
    if (set.photo) return '<figure class="photo"><img src="' + esc(set.photo) + '" alt="' + esc(set.alt || "") + '" loading="lazy"></figure>' +
      (set.caption ? '<p class="screen-caption">' + inline(set.caption) + "</p>" : "");
    var term = set.app === "terminal", desk = set.app === "desktop", dots = '<span class="dots"><i></i><i></i><i></i></span>';
    var top = term ? '<div class="chrome">' + dots + '<span class="ttl">' + esc(set.title || "Terminal") + "</span></div>"
      : desk ? '<div class="chrome">' + dots + '<span class="ttl">' + esc(set.title || "GitHub Desktop") + "</span></div>"
      : '<div class="chrome">' + dots + '<span class="url">' + esc(set.url || "") + "</span></div>";
    if (desk) {
      var tb = set.toolbar || "Fetch origin // Last fetched just now", th = tb.charAt(0) === "*"; tb = (th ? tb.slice(1) : tb).split(" // ");
      top += '<div class="d-bar"><span class="d-seg"><small>Current repository</small>' + inline(set.repo || "earthsys115-w27-p07") + " " + icon("caret") +
        '</span><span class="d-seg"><small>Current branch</small>' + icon("branch") + " " + inline(set.branch || "main") + " " + icon("caret") +
        '</span><span class="d-seg' + (th ? " hi" : "") + '"><small>' + inline(tb[1] || "") + "</small>" + inline(tb[0]) + "</span></div>";
    }
    return '<div class="screen ' + (term ? "terminal" : desk ? "desktop" : "browser") + '">' + top + '<div class="page">' + ui.map(item).join("") + "</div></div>" +
      (set.caption ? '<p class="screen-caption">' + inline(set.caption) + "</p>" : "");
  }

  // ---------- build ----------
  function build(g) {
    var m = g.meta;
    document.title = (m.title || "Guide") + " · EarthSys 115";
    // logos: github, or claude/openai (a slash shows "one or the other").
    var NAMES = { github: "GitHub", claude: "Claude", openai: "OpenAI" };
    // A thin vertical rule after the lab's symbol pairs it with the other marks.
    var marks = '<p class="marks"><img src="images/lab-mark.svg" alt="Sustainable Solutions Lab" width="40" height="40">' +
      (m.logos ? '<span class="b-sep" aria-hidden="true"></span>' : "") +
      (m.logos || "").split(/\s+/).filter(Boolean).map(function (grp) {
        return grp.split("/").filter(function (k) { return NAMES[k]; }).map(function (k) {
          return '<span class="b-mark b-' + k + '" role="img" aria-label="' + NAMES[k] + '"></span>';
        }).join('<span class="b-or" aria-label="or">/</span>');
      }).join("") + "</p>";
    var html = '<header class="g-head">' + marks + '<p class="kicker"><a href="./">EarthSys 115 · ' + ({ research: "Research guide", activity: "Activity guide", technical: "Technical guide" }[m.type] || "Guide") + '</a></p>' +
      "<h1>" + inline(m.title || "") + "</h1>" + (m.dek ? '<p class="dek">' + inline(m.dek) + "</p>" : "") +
      (m.when ? '<p class="goes"><span>Goes with</span> ' + esc(m.when) + "</p>" : "") +
      (m.time ? '<p class="meta">About ' + esc(m.time) + "</p>" : "") +
      (m.status === "draft" ? '<p class="draft">' + (m.type === "technical" || !m.type ? "Draft for the teaching team to test. Screens are sketches, so button labels may differ slightly from what you see." : "Draft for the teaching team to review.") + '</p>' : "") +
      "</header>";
    // A heading may end in {Phase 4}: who or what the section is for. Shown under the heading and in the contents list.
    var used = {}, toc = [];
    g.sections.forEach(function (s) {
      if (!s.title) return;
      var f = /^(.*?)\s*\{([^}]+)\}\s*$/.exec(s.title);
      if (f) { s.title = f[1]; s.forWhat = f[2]; }
      var id = s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
      while (used[id]) id += "-2";
      used[id] = true; s.id = id; toc.push(s);
    });
    if (toc.length >= 3) {
      html += '<nav class="g-toc" aria-label="In this guide"><p class="g-toc-h">In this guide</p><ul>' + toc.map(function (s) {
        return '<li><a href="#' + s.id + '">' + inline(s.title) + "</a>" + (s.forWhat ? '<span class="g-toc-for">' + esc(s.forWhat) + "</span>" : "") + "</li>";
      }).join("") + "</ul></nav>";
    }
    var n = 0, steps = [];
    g.sections.forEach(function (s) {
      if (s.title) html += '<h2 class="g-sec" id="' + s.id + '">' + inline(s.title) + "</h2>" +
        (s.forWhat ? '<p class="goes g-for"><span>For</span> ' + esc(s.forWhat) + "</p>" : "");
      if (s.intro.join("").trim()) html += '<div class="prose">' + paras(s.intro) + "</div>";
      if (s.steps.length) {
        html += '<section class="g-scrolly"><div class="g-screen" aria-hidden="true"></div><ol class="g-steps">';
        var last = null;
        s.steps.forEach(function (st) {
          n++;
          if (st.ui.length || st.set.url || st.set.app || st.set.photo) last = { set: st.set, ui: st.ui.length ? st.ui : (last ? last.ui : []) };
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
    if (location.hash) { var target = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target) target.scrollIntoView(); }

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
