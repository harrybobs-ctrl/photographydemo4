/* =====================================================================
   navigation.js — sticky header, mobile menu, and keeping the
   customer's demo id on every internal link.
   ===================================================================== */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("primary-menu");

  /* Shadow on scroll */
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  function setOpen(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 1200) setOpen(false);
  });

  /* Keep ?c=<client> on internal links so the demo stays branded */
  var CFG = window.SITE_CONFIG || {};
  var id = window.CLIENT && window.CLIENT.clientId;
  if (id && id !== CFG.defaultClient) {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || /^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) return;
      var hashIdx = href.indexOf("#");
      var hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
      var path = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
      if (/[?&]c=/.test(path)) return;
      path += (path.indexOf("?") >= 0 ? "&" : "?") + "c=" + encodeURIComponent(id);
      a.setAttribute("href", path + hash);
    });
  }

  /* Highlight the current menu item */
  var current = document.documentElement.getAttribute("data-nav");
  if (current) {
    document.querySelectorAll('.primary-nav a[data-nav="' + current + '"]').forEach(function (a) {
      a.setAttribute("aria-current", "page");
    });
  }
})();
