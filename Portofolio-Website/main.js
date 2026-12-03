/* =========================================================
   Adit · Portfolio
   Header · mobile nav · scrollspy · reveal on scroll
   ========================================================= */
(function () {
  "use strict";

  var doc = document.documentElement;
  var body = document.body;
  var header = document.getElementById("head");
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  doc.classList.add("js");

  /* ---------- Header: stuck state ---------- */
  var scrollQueued = false;

  function onScroll() {
    var y = window.pageYOffset || doc.scrollTop;
    if (header) header.classList.toggle("is-stuck", y > 8);
    if (y < 120) setActive(null);
    scrollQueued = false;
  }

  function queueScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(onScroll);
  }

  window.addEventListener("scroll", queueScroll, { passive: true });
  window.addEventListener("resize", queueScroll);

  /* ---------- Mobile nav ---------- */
  function setMenu(open) {
    if (!header || !burger || !nav) return;

    header.classList.toggle("is-open", open);
    body.classList.toggle("is-locked", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");

    if (open) {
      var first = nav.querySelector("a");
      if (first) window.setTimeout(function () { first.focus(); }, 60);
    } else if (document.activeElement && nav.contains(document.activeElement)) {
      burger.focus();
    }
  }

  if (burger) {
    burger.addEventListener("click", function () {
      setMenu(!header.classList.contains("is-open"));
    });
  }

  if (nav) {
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (!header || !header.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      setMenu(false);
      if (burger) burger.focus();
      return;
    }

    if (e.key !== "Tab") return;

    var focusables = [burger].concat(
      Array.prototype.slice.call(nav.querySelectorAll("a"))
    );
    var first = focusables[0];
    var last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && header && header.classList.contains("is-open")) {
      setMenu(false);
    }
  });

  /* ---------- Scrollspy ---------- */
  var navLinks = nav
    ? Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']"))
    : [];

  function setActive(id) {
    navLinks.forEach(function (a) {
      var on = !!id && a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (window.pageYOffset < 120) return;
        setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    ["tentang", "karya", "cara-kerja", "alat", "kontak"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealTargets = [];

  function addReveal(selector) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (el) {
      el.setAttribute("data-reveal", "");
      revealTargets.push(el);
    });
  }

  addReveal(".hero__copy > *");
  addReveal(".hero__media");
  addReveal(".facts > div");
  addReveal(".sec__head > *");
  addReveal(".about__body > *");
  addReveal(".about__aside");
  addReveal(".work");
  addReveal(".step");
  addReveal(".tool");
  addReveal(".steps__note");
  addReveal(".tools__note");
  addReveal(".contact .eyebrow");
  addReveal(".contact__title");
  addReveal(".contact__lede");
  addReveal(".links li");
  addReveal(".contact__meta");

  function markIn(el) {
    el.classList.add("is-in");
  }

  if (reduce || !("IntersectionObserver" in window)) {
    revealTargets.forEach(markIn);
  } else {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        markIn(entry.target);
        revealer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });

    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        revealTargets.forEach(function (el) {
          var rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96) markIn(el);
          else revealer.observe(el);
        });
      });
    });

    /* Jaring pengaman: konten tidak boleh tertinggal transparan. */
    window.setTimeout(function () {
      revealTargets.forEach(markIn);
    }, 3200);
  }

  /* ---------- Lightbox foto karya ---------- */
  var zoomLinks = Array.prototype.slice.call(
    document.querySelectorAll(".work__media__link")
  );

  if (zoomLinks.length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Foto proyek");
    box.hidden = true;

    var boxImg = document.createElement("img");
    boxImg.alt = "";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "lightbox__close";
    closeBtn.setAttribute("aria-label", "Tutup foto");
    closeBtn.textContent = "\u00d7";

    box.appendChild(boxImg);
    box.appendChild(closeBtn);
    body.appendChild(box);

    var lastFocus = null;
    var hideTimer = null;

    function openBox(link) {
      var thumb = link.querySelector("img");
      lastFocus = link;
      boxImg.src = link.getAttribute("href");
      boxImg.alt = thumb ? thumb.getAttribute("alt") : "";
      box.setAttribute(
        "aria-label",
        link.getAttribute("data-caption") || "Foto proyek"
      );
      window.clearTimeout(hideTimer);
      box.hidden = false;
      body.classList.add("is-locked");
      window.requestAnimationFrame(function () {
        box.classList.add("is-open");
      });
      closeBtn.focus();
    }

    function closeBox() {
      box.classList.remove("is-open");
      body.classList.remove("is-locked");
      hideTimer = window.setTimeout(function () {
        box.hidden = true;
        boxImg.removeAttribute("src");
      }, reduce ? 0 : 250);
      if (lastFocus) lastFocus.focus();
    }

    zoomLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        openBox(link);
      });
    });

    box.addEventListener("click", function (e) {
      if (e.target === box || e.target === closeBtn) closeBox();
    });

    document.addEventListener("keydown", function (e) {
      if (box.hidden || e.key !== "Escape") return;
      closeBox();
    });
  }

  /* ---------- Start ---------- */
  onScroll();
})();
