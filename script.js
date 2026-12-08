/* PEAKVIO INSIGHTS – script.js
   Teil 1: Leseerlebnis · Teil 2: Interaktive Selbstanalyse. Keine Abhängigkeiten, kein Tracking, keine Speicherung. */

/* PEAKVIO INSIGHTS – shared reading experience
   Reading progress, contents panel, active section, scroll reveals, copy link, print.
   No dependencies, no tracking, no storage. Every feature is progressive enhancement. */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Reading progress + header state ---------- */
  var header = doc.querySelector(".site-header");
  var bar = doc.querySelector(".progress__bar");
  var article = doc.querySelector("[data-article-body]") || doc.querySelector("article");
  var hero = doc.querySelector(".hero");
  var ticking = false;
  var geo = { start: 0, end: 1, heroH: 0 };

  // Layout is measured only on load/resize (not on every scroll) to avoid forced reflows.
  function measure() {
    if (article) {
      var top = article.getBoundingClientRect().top + (window.scrollY || window.pageYOffset);
      geo.start = top - window.innerHeight * 0.2;
      geo.end = top + article.offsetHeight - window.innerHeight;
    }
    geo.heroH = hero ? hero.offsetHeight : 0;
  }
  function update() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    if (bar) {
      var p = (y - geo.start) / Math.max(1, geo.end - geo.start);
      p = Math.min(1, Math.max(0, p));
      bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
    if (header && hero) header.classList.toggle("is-scrolled", y > geo.heroH * 0.6);
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { measure(); onScroll(); }, { passive: true });
  window.addEventListener("load", function () { measure(); update(); });
  if ("ResizeObserver" in window && article) new ResizeObserver(function () { measure(); onScroll(); }).observe(article);
  measure();
  update();

  /* ---------- Contents panel ---------- */
  var toggle = doc.querySelector(".toc-toggle");
  var panel = doc.getElementById("toc-panel");

  function setPanel(open, returnFocus) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    if (open) {
      var current = panel.querySelector('[aria-current="true"]') || panel.querySelector("a");
      if (current) current.focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      setPanel(toggle.getAttribute("aria-expanded") !== "true", false);
    });
    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) setPanel(false, false);
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) setPanel(false, true);
    });
    doc.addEventListener("click", function (e) {
      if (!panel.hidden && !e.target.closest(".site-header")) setPanel(false, false);
    });
  }

  /* ---------- Active section in contents panel ---------- */
  var links = panel ? Array.prototype.slice.call(panel.querySelectorAll('a[href^="#"]')) : [];
  if ("IntersectionObserver" in window && links.length) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var link = byId[entry.target.id];
        if (!link) return;
        links.forEach(function (a) { a.removeAttribute("aria-current"); });
        link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) {
      var el = doc.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---------- Scroll reveals ---------- */
  var revealTargets = doc.querySelectorAll("[data-reveal], .bars, .waffle, .timeline");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(revealTargets, function (el) { revealObserver.observe(el); });
  } else {
    Array.prototype.forEach.call(revealTargets, function (el) { el.classList.add("is-in"); });
  }
  // Content must never stay hidden: before printing, reveal everything.
  window.addEventListener("beforeprint", function () {
    Array.prototype.forEach.call(revealTargets, function (el) { el.classList.add("is-in"); });
  });

  /* ---------- Copy link ---------- */
  var feedback = doc.querySelector("[data-copy-feedback]");
  function canonicalUrl() {
    // Copy the address the reader is actually on (without hash), so local previews work too.
    return window.location.href.split("#")[0];
  }
  function announce(msg) {
    if (feedback) {
      feedback.textContent = msg;
      window.clearTimeout(announce.t);
      announce.t = window.setTimeout(function () { feedback.textContent = ""; }, 3200);
    }
  }
  function fallbackCopy(text) {
    var ta = doc.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    doc.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = doc.execCommand("copy"); } catch (err) { ok = false; }
    doc.body.removeChild(ta);
    return ok;
  }
  Array.prototype.forEach.call(doc.querySelectorAll("[data-copy-link]"), function (btn) {
    var original = btn.innerHTML;
    btn.addEventListener("click", function () {
      var url = canonicalUrl();
      function done(ok) {
        var msg = ok ? "Link in die Zwischenablage kopiert." : "Kopieren nicht möglich. Bitte Adresszeile verwenden.";
        announce(msg);
        btn.textContent = ok ? "Kopiert" : "Nicht möglich";
        window.setTimeout(function () { btn.innerHTML = original; }, 2000);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(fallbackCopy(url)); });
      } else {
        done(fallbackCopy(url));
      }
    });
  });

  /* ---------- Print ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll("[data-print]"), function (btn) {
    btn.addEventListener("click", function () { window.print(); });
  });

  root.classList.add("is-ready");
})();

/* PEAKVIO INSIGHTS – Interaktive Selbstanalyse
   Answers stay in the browser: nothing is stored, nothing is sent.
   The scoring logic is a pure function so it can be tested in Node. */
(function (global) {
  "use strict";

  var BANDS = [
    {
      min: 0, max: 39,
      title: "Entwicklungspotenzial",
      text: "Ihre Selbsteinschätzung deutet darauf hin, dass mehrere Bereiche Ihres digitalen Auftritts überprüft werden könnten."
    },
    {
      min: 40, max: 69,
      title: "Solide Grundlage",
      text: "Einzelne Bereiche könnten strategisches Entwicklungspotenzial bieten."
    },
    {
      min: 70, max: 100,
      title: "Starke Selbsteinschätzung",
      text: "Überprüfen Sie Ihre Einschätzung anhand tatsächlicher Besucherdaten, Suchmaschinenplatzierungen und Kundenfeedback."
    }
  ];

  /** Score = (sum of five answers − 5) × 5  →  0 … 100. Returns null unless all five answers are integers 1–5. */
  function score(answers) {
    if (!answers || answers.length !== 5) return null;
    var sum = 0;
    for (var i = 0; i < 5; i++) {
      var v = answers[i];
      if (typeof v !== "number" || v % 1 !== 0 || v < 1 || v > 5) return null;
      sum += v;
    }
    return (sum - 5) * 5;
  }

  function band(value) {
    for (var i = 0; i < BANDS.length; i++) {
      if (value >= BANDS[i].min && value <= BANDS[i].max) return { index: i, title: BANDS[i].title, text: BANDS[i].text };
    }
    return null;
  }

  /** Indices of the lowest answer(s); ties return every lowest dimension. */
  function lowest(answers) {
    var min = Math.min.apply(null, answers);
    var out = [];
    answers.forEach(function (v, i) { if (v === min) out.push(i); });
    return out;
  }

  var api = { score: score, band: band, lowest: lowest, BANDS: BANDS };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  global.PeakvioSelbstanalyse = api;

  /* ---------- UI ---------- */
  if (typeof document === "undefined") return;

  function init() {
    var form = document.getElementById("quiz");
    if (!form) return;
    var fieldsets = Array.prototype.slice.call(form.querySelectorAll("fieldset[data-dim]"));
    var dims = fieldsets.map(function (fs) { return fs.getAttribute("data-dim"); });
    var progress = form.querySelector("[data-quiz-progress]");
    var pending = form.querySelector("[data-quiz-pending]");
    var result = form.querySelector("[data-quiz-result]");
    var scoreEl = form.querySelector("[data-score]");
    var bandTitle = form.querySelector("[data-band-title]");
    var bandText = form.querySelector("[data-band-text]");
    var marker = form.querySelector("[data-marker]");
    var zones = Array.prototype.slice.call(form.querySelectorAll("[data-zone]"));
    var dimList = form.querySelector("[data-dims]");
    var wasComplete = false;

    function read() {
      return fieldsets.map(function (fs) {
        var checked = fs.querySelector("input:checked");
        return checked ? parseInt(checked.value, 10) : null;
      });
    }

    function render() {
      var answers = read();
      var answered = answers.filter(function (v) { return v !== null; }).length;
      progress.innerHTML = "<strong>" + answered + "</strong> von 5 beantwortet";

      var value = score(answers);
      if (value === null) {
        result.hidden = true;
        pending.hidden = false;
        pending.textContent = answered === 0
          ? "Das Ergebnis erscheint, sobald alle fünf Aussagen beantwortet sind."
          : "Noch " + (5 - answered) + (5 - answered === 1 ? " Aussage" : " Aussagen") + " offen. Das Ergebnis erscheint, sobald alle fünf beantwortet sind.";
        wasComplete = false;
        return;
      }

      var b = band(value);
      var low = lowest(answers);
      scoreEl.textContent = String(value);
      bandTitle.textContent = b.title;
      bandText.textContent = b.text;
      marker.style.left = value + "%";
      zones.forEach(function (z, i) { z.classList.toggle("is-active", i === b.index); });

      dimList.innerHTML = "";
      answers.forEach(function (v, i) {
        var li = document.createElement("li");
        var isLow = low.indexOf(i) !== -1;
        li.className = "dim" + (isLow ? " dim--low" : "");
        var name = document.createElement("span");
        name.className = "dim__name";
        name.textContent = dims[i];
        if (isLow) {
          var em = document.createElement("em");
          em.textContent = low.length > 1 ? "Gemeinsam niedrigste Einschätzung" : "Niedrigste Einschätzung";
          name.appendChild(em);
        }
        var track = document.createElement("span");
        track.className = "dim__track";
        track.setAttribute("aria-hidden", "true");
        for (var k = 1; k <= 5; k++) {
          var cell = document.createElement("i");
          if (k <= v) cell.className = "on";
          track.appendChild(cell);
        }
        var val = document.createElement("span");
        val.className = "dim__val";
        val.innerHTML = v + '<span class="sr-only"> von 5</span><span aria-hidden="true">&thinsp;/&thinsp;5</span>';
        li.appendChild(name);
        li.appendChild(track);
        li.appendChild(val);
        dimList.appendChild(li);
      });

      pending.hidden = true;
      result.hidden = false;
      if (!wasComplete) {
        wasComplete = true;
        var liveSummary = "Ergebnis: " + value + " von 100, " + b.title + ". Niedrigste Einschätzung: " +
          low.map(function (i) { return dims[i]; }).join(", ") + ".";
        progress.innerHTML = "<strong>5</strong> von 5 beantwortet. " + liveSummary;
      }
    }

    form.addEventListener("change", render);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    form.addEventListener("reset", function () {
      window.setTimeout(function () {
        render();
        var first = form.querySelector("input[type=radio]");
        if (first) first.focus();
      }, 0);
    });
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(typeof window !== "undefined" ? window : globalThis);
