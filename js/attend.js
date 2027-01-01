/* Attendance for EarthSys 115 lectures.
   attend.html?l=1.2   one lecture: enter your SUNet ID and press the button.
   The record goes to the same small service as the back-of-envelope answers (see boe/apps-script),
   as exercise "att-1.2": one row per student per lecture, with the time and the network address
   the request came from. The address is looked up in the browser (the service itself cannot see it). */
(function () {
  "use strict";
  var main = document.getElementById("att");
  var L = new URLSearchParams(location.search).get("l") || "";
  var API = null, ip = "";

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) { if (k === "text") n.textContent = attrs[k]; else if (k === "html") n.innerHTML = attrs[k]; else n.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function stored(v) {
    try { if (v !== undefined) localStorage.setItem("boe-id", v); return localStorage.getItem("boe-id") || ""; } catch (e) { return v || ""; }
  }
  function cleanId(v) {
    v = String(v || "").trim().toLowerCase().replace(/@stanford\.edu$/, "");
    return /^[a-z][a-z0-9]{2,7}$/.test(v) ? v : "";
  }
  function head(title, dek) {
    return el("header", {class: "g-head"}, [
      el("p", {class: "marks"}, [el("img", {src: "images/lab-mark.svg", alt: "Sustainable Solutions Lab", width: "40", height: "40"})]),
      el("p", {class: "kicker", text: "EarthSys 115 · Science for Sustainable Solutions · Winter 2027"}),
      el("h1", {text: title}),
      dek ? el("p", {class: "dek", text: dek}) : null
    ]);
  }
  function show() {
    main.innerHTML = "";
    if (!/^\d{1,2}\.\d$/.test(L)) {
      main.appendChild(head("Attendance", "Scan the code on the first slide of today's lecture to sign in."));
      return;
    }
    document.title = "EarthSys 115 attendance, lecture " + L;
    main.appendChild(head("Attendance, lecture " + L, "Sign in while you are in the room."));
    var w = el("input", {type: "text", id: "f-id", maxlength: "30", autocomplete: "username", autocapitalize: "none", spellcheck: "false"});
    w.value = stored();
    var btn = el("button", {class: "b-btn", type: "submit", text: "I am here"});
    var msg = el("p", {class: "b-msg", id: "msg"});
    var f = el("form", {class: "b-form", novalidate: ""}, [
      el("div", {class: "b-field"}, [el("label", {for: "f-id", text: "Your SUNet ID"}), w,
        el("p", {class: "b-hint", text: "The part of your Stanford email before the @."})]),
      btn, msg,
      el("p", {class: "b-hint", text: "This records your SUNet ID, the time, and the network address of your device. Only the teaching team sees it."})
    ]);
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var id = cleanId(w.value);
      if (!id) { msg.className = "b-msg err"; msg.textContent = "Enter your SUNet ID (the part of your Stanford email before the @)."; return; }
      if (!API) { msg.className = "b-msg err"; msg.textContent = "The attendance service is not reachable right now. Tell a TA you are here."; return; }
      btn.disabled = true; msg.className = "b-msg"; msg.textContent = "Sending...";
      fetch(API, {method: "POST", redirect: "follow", headers: {"Content-Type": "text/plain;charset=utf-8"},
        body: JSON.stringify({q: "att-" + L, id: id, answers: {a: "here"}, text: "ip " + (ip || "not available")})})
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j.error) throw new Error(j.error === "This exercise is closed." ? "Attendance for this lecture is closed. Tell a TA you are here." : j.error);
          stored(id); msg.className = "b-msg ok"; msg.textContent = "You are signed in for lecture " + L + "."; btn.textContent = "Signed in";
        })
        .catch(function (e) { msg.className = "b-msg err"; msg.textContent = e.message || "That did not go through. Try again."; btn.disabled = false; });
    });
    main.appendChild(el("div", {class: "b-wrap"}, [f]));
  }
  // the address this device reaches the internet from; if the lookup fails, attendance still works
  fetch("https://api.ipify.org?format=json").then(function (r) { return r.json(); }).then(function (j) { ip = String(j.ip || "").slice(0, 45); }).catch(function () {});
  fetch("boe/exercises.json").then(function (r) { return r.json(); }).then(function (d) { API = d.api; }).catch(function () {}).then(show);
})();
