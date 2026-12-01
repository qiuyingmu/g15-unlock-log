/* ============================================================
   Interactions: i18n switch, scroll reveal, progress, tabs, copy
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- language ---------------- */
  var langWrap = document.getElementById("lang");
  var pill = document.getElementById("langPill");
  var langBtns = Array.prototype.slice.call(langWrap.querySelectorAll("[data-lang-btn]"));
  var current = "zh";

  function movePill(btn) {
    if (!btn) return;
    pill.style.width = btn.offsetWidth + "px";
    pill.style.transform = "translateX(" + (btn.offsetLeft - 3) + "px)";
  }

  function applyText(lang) {
    var dict = I18N[lang] || I18N.zh;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-html")];
      if (v != null) el.innerHTML = v;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var spec = el.getAttribute("data-i18n-attr").split("|");
      var v = dict[spec[1]];
      if (v != null) el.setAttribute(spec[0], v);
    });

    root.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    root.setAttribute("data-lang", lang);
  }

  function setLang(lang, animate) {
    if (lang === current) return;
    current = lang;

    var btn = langBtns.filter(function (b) {
      return b.getAttribute("data-lang-btn") === lang;
    })[0];

    langBtns.forEach(function (b) { b.classList.toggle("on", b === btn); });
    movePill(btn);

    try { localStorage.setItem("g15-lang", lang); } catch (e) {}

    if (animate && !reduceMotion) {
      document.body.classList.add("switching");
      window.setTimeout(function () {
        applyText(lang);
        document.body.classList.remove("switching");
      }, 160);
    } else {
      applyText(lang);
    }
  }

  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      setLang(b.getAttribute("data-lang-btn"), true);
    });
  });

  function initLang() {
    var saved = null;
    try { saved = localStorage.getItem("g15-lang"); } catch (e) {}
    var start = saved === "en" ? "en" : "zh";
    current = "zh";
    setLang(start, false);
    if (start === "zh") {
      langBtns.forEach(function (b) {
        b.classList.toggle("on", b.getAttribute("data-lang-btn") === "zh");
      });
      movePill(langBtns[0]);
    }
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { movePill(document.querySelector(".lang button.on")); });
  }
  window.addEventListener("resize", function () { movePill(document.querySelector(".lang button.on")); });

  /* ---------------- theme ---------------- */
  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var root = document.documentElement;
      var isLight = root.getAttribute("data-theme") === "light";
      root.classList.add("theming");
      if (isLight) root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", "light");
      try { localStorage.setItem("g15-theme", isLight ? "dark" : "light"); } catch (e) {}
      window.setTimeout(function () { root.classList.remove("theming"); }, 460);
    });
  }

  /* ---------------- scroll progress + nav ---------------- */
  var bar = document.getElementById("progress");
  var nav = document.getElementById("nav");
  var ticking = false;

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var p = max > 0 ? doc.scrollTop / max : 0;
    bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    nav.classList.toggle("scrolled", doc.scrollTop > 16);
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });

  /* ---------------- reveal ---------------- */
  var revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------------- active nav link ---------------- */
  var links = document.querySelectorAll("[data-nav]");
  var navTargets = [];
  links.forEach(function (a) {
    a.getAttribute("data-nav").split(/\s+/).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navTargets.push(el);
    });
  });

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("data-nav").split(/\s+/).indexOf(id) !== -1);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    navTargets.forEach(function (el) { spy.observe(el); });
  }

  /* ---------------- tabs ---------------- */
  var tabs = document.getElementById("tabs");
  if (tabs) {
    var btns = tabs.querySelectorAll("[data-tab]");
    var panels = document.querySelectorAll("[data-panel]");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var key = b.getAttribute("data-tab");
        btns.forEach(function (x) { x.classList.toggle("on", x === b); });
        panels.forEach(function (p) {
          p.classList.toggle("on", p.getAttribute("data-panel") === key);
        });
      });
    });
  }

  /* ---------------- copy buttons ---------------- */
  var copyIcon = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"/></svg>';
  var checkIcon = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-6"/></svg>';

  document.querySelectorAll(".copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var block = btn.parentNode;
      var text = block.textContent.replace(/\s+$/, "");
      var done = function () {
        btn.classList.add("done");
        btn.innerHTML = checkIcon;
        window.setTimeout(function () {
          btn.classList.remove("done");
          btn.innerHTML = copyIcon;
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  });

  /* ---------------- pointer glow ---------------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
    var mx = 0, my = 0, glowTick = false;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX;
      my = e.clientY;
      if (!glowTick) {
        glowTick = true;
        window.requestAnimationFrame(function () {
          document.body.style.setProperty("--mx", mx + "px");
          document.body.style.setProperty("--my", my + "px");
          document.body.classList.add("has-pointer");
          glowTick = false;
        });
      }
    }, { passive: true });
  }

  /* ---------------- undervolt calculator ---------------- */
  var slider = document.getElementById("mv");
  if (slider) {
    var mvOut = document.getElementById("calcMv");
    var hexOut = document.getElementById("calcHex");

    var toHex = function (v) {
      var h = v.toString(16).toUpperCase();
      return "0x" + (h.length < 2 ? "0" + h : h);
    };

    var paint = function () {
      var v = parseInt(slider.value, 10);
      var min = parseInt(slider.min, 10);
      var max = parseInt(slider.max, 10);
      mvOut.textContent = v;
      hexOut.textContent = toHex(v);
      slider.style.setProperty("--p", ((v - min) / (max - min)) * 100 + "%");
    };

    slider.addEventListener("input", paint);
    paint();
  }


  /* ---------------- section panes ---------------- */
  var rail = document.querySelector(".rail-inner");
  if (rail) {
    var panes = document.querySelectorAll(".pane");
    var railBtns = rail.querySelectorAll("button[data-tab]");
    var paneMap = {
      result: "result", method: "method",
      spi: "firmware", ifr: "firmware",
      params: "params", scripts: "scripts",
      why: "uv", unlock: "uv", tune: "uv", verify: "uv",
      notes: "notes"
    };

    var scrollToRail = function () {
      var el = document.querySelector(".rail");
      if (!el) return;
      var y = el.getBoundingClientRect().top + window.pageYOffset - 86;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    };

    var activate = function (key, targetId) {
      panes.forEach(function (p) { p.classList.toggle("on", p.dataset.pane === key); });
      railBtns.forEach(function (b) { b.classList.toggle("on", b.dataset.tab === key); });
      if (targetId) {
        var el = document.getElementById(targetId);
        if (el) {
          var y = el.getBoundingClientRect().top + window.pageYOffset - 140;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
          return;
        }
      }
      if (window.pageYOffset > 0) scrollToRail();
    };

    railBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var key = b.dataset.tab;
        if (history.replaceState) history.replaceState(null, "", "#" + key);
        activate(key, null);
      });
    });

    var fromHash = function () {
      var h = (location.hash || "").replace("#", "");
      if (!h) { activate("result", null); return; }
      var key = paneMap[h] || h;
      if (!document.querySelector('.pane[data-pane="' + key + '"]')) key = "result";
      activate(key, paneMap[h] ? h : null);
    };

    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  /* ---------------- boot ---------------- */
  initLang();
  onScroll();
})();
