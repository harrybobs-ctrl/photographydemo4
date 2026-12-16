/* =====================================================================
   gallery.js — image lightbox, lazy background videos, click-to-play
   films, and gentle reveal-on-scroll.
   ===================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Lazy videos: <video data-src="..."> load when near view ---------- */
  var lazyVideos = document.querySelectorAll("video[data-src]");
  function loadVideo(v) {
    if (v.dataset.loaded) return;
    v.dataset.loaded = "1";
    v.src = v.dataset.src;
    if (v.hasAttribute("data-autoplay") && !reduceMotion) {
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
  }
  if ("IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { loadVideo(en.target); vio.unobserve(en.target); }
      });
    }, { rootMargin: "200px" });
    lazyVideos.forEach(function (v) { vio.observe(v); });
  } else {
    lazyVideos.forEach(loadVideo);
  }

  /* ---------- Click-to-play film cards ---------- */
  document.querySelectorAll("[data-film]").forEach(function (card) {
    var btn = card.querySelector(".film-card__play");
    var video = card.querySelector("video");
    if (!btn || !video) return;
    btn.addEventListener("click", function () {
      if (!video.src) video.src = video.dataset.src || video.getAttribute("data-file");
      video.controls = true;
      card.classList.add("is-playing");
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    });
  });

  /* ---------- Lightbox ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-lightbox]"));
  if (links.length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Image viewer");
    box.hidden = true;
    box.innerHTML =
      '<button class="lightbox__close" type="button" aria-label="Close">&times;</button>' +
      '<button class="lightbox__nav lightbox__prev" type="button" aria-label="Previous image">&#8249;</button>' +
      '<figure class="lightbox__figure"><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lightbox__nav lightbox__next" type="button" aria-label="Next image">&#8250;</button>';
    document.body.appendChild(box);
    var img = box.querySelector("img");
    var cap = box.querySelector("figcaption");
    var idx = 0, group = links, lastFocus = null;

    function show(i) {
      idx = (i + group.length) % group.length;
      var a = group[idx];
      var thumb = a.querySelector("img");
      img.src = a.getAttribute("href");
      img.alt = thumb ? thumb.alt : "";
      cap.textContent = thumb ? thumb.alt : "";
    }
    function open(a) {
      var g = a.getAttribute("data-lightbox");
      group = links.filter(function (l) { return l.getAttribute("data-lightbox") === g; });
      lastFocus = document.activeElement;
      box.hidden = false;
      document.body.classList.add("lightbox-open");
      show(group.indexOf(a));
      box.querySelector(".lightbox__close").focus();
    }
    function close() {
      box.hidden = true;
      document.body.classList.remove("lightbox-open");
      img.removeAttribute("src");
      if (lastFocus) lastFocus.focus();
    }
    links.forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); open(a); });
    });
    box.querySelector(".lightbox__close").addEventListener("click", close);
    box.querySelector(".lightbox__prev").addEventListener("click", function () { show(idx - 1); });
    box.querySelector(".lightbox__next").addEventListener("click", function () { show(idx + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); rio.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { rio.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
