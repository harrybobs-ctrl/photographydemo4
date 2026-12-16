/* =====================================================================
   main.js — picks the client for this demo link and fills the page
   with that client's business details, SEO tags and schema.
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || { clients: {}, defaults: {} };
  var root = document.documentElement.getAttribute("data-root") || "./";

  /* ---------- 1. Work out which client this visitor is viewing ---------- */
  function resolveClientId() {
    var params = new URLSearchParams(window.location.search);
    var id = (params.get("c") || params.get("client") || "").trim().toLowerCase();
    if (id && CFG.clients[id]) {
      try { sessionStorage.setItem("demoClient", id); } catch (e) {}
      return id;
    }
    try {
      var saved = sessionStorage.getItem("demoClient");
      if (saved && CFG.clients[saved]) return saved;
    } catch (e) {}
    return CFG.defaultClient;
  }

  var clientId = resolveClientId();
  var c = Object.assign({}, CFG.defaults, CFG.clients[clientId] || {});

  /* Derived values available to templates */
  var digits = function (s) { return String(s || "").replace(/[^\d]/g, ""); };
  c.clientId = clientId;
  c.year = new Date().getFullYear();
  c.areasServedText = (c.areasServed || []).join(", ");
  c.fullAddress = [c.address, c.city + " " + (c.pincode || ""), c.state].join(", ").replace(/\s+,/g, ",");
  c.phoneHref = "tel:+" + digits(c.phone);
  c.whatsappHref = "https://wa.me/" + digits(c.whatsapp) + "?text=" + encodeURIComponent(c.whatsappMessage || "");
  c.emailHref = "mailto:" + c.email;
  c.initials = c.businessName.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  c.mapEmbed = "https://www.google.com/maps?q=" + encodeURIComponent(c.businessName + ", " + c.fullAddress) + "&output=embed";
  window.CLIENT = c;

  function fill(tpl) {
    return String(tpl).replace(/\{(\w+)\}/g, function (m, k) {
      return c[k] !== undefined ? c[k] : m;
    });
  }

  /* ---------- 2. Fill text, links and attributes ---------- */
  function applyBindings(scope) {
    scope = scope || document;
    scope.querySelectorAll("[data-bind]").forEach(function (el) {
      var v = c[el.getAttribute("data-bind")];
      if (v !== undefined) el.textContent = v;
    });
    scope.querySelectorAll("[data-tpl]").forEach(function (el) {
      el.textContent = fill(el.getAttribute("data-tpl"));
    });
    scope.querySelectorAll("[data-tpl-content]").forEach(function (el) {
      el.setAttribute("content", fill(el.getAttribute("data-tpl-content")));
    });
    scope.querySelectorAll("[data-tpl-alt]").forEach(function (el) {
      el.setAttribute("alt", fill(el.getAttribute("data-tpl-alt")));
    });
    var hrefMap = {
      phone: c.phoneHref, whatsapp: c.whatsappHref, email: c.emailHref,
      maps: c.googleMapsUrl, facebook: c.facebook, instagram: c.instagram,
      youtube: c.youtube, pinterest: c.pinterest
    };
    scope.querySelectorAll("[data-href]").forEach(function (el) {
      var v = hrefMap[el.getAttribute("data-href")];
      if (v) el.setAttribute("href", v);
    });
    scope.querySelectorAll("[data-map]").forEach(function (el) {
      el.setAttribute("src", c.mapEmbed);
    });
    scope.querySelectorAll("[data-logo]").forEach(function (el) {
      if (c.logo) {
        el.innerHTML = "";
        var img = document.createElement("img");
        img.src = c.logo; img.alt = c.businessName + " logo"; img.height = 44;
        el.appendChild(img);
      } else {
        el.textContent = c.initials;
      }
    });
  }

  /* ---------- 3. Page title, description, social tags ---------- */
  function applySeo() {
    var t = document.querySelector("title[data-tpl]");
    if (t) document.title = fill(t.getAttribute("data-tpl"));
    var path = document.documentElement.getAttribute("data-path") || "";
    var pageUrl = CFG.siteUrl.replace(/\/?$/, "/") + path;
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", pageUrl);
    setMeta("property", "og:url", pageUrl);
    setMeta("property", "og:site_name", c.businessName);
    setMeta("property", "og:image", c.shareImage);
    setMeta("name", "twitter:image", c.shareImage);
  }
  function setMeta(attr, key, val) {
    var m = document.querySelector("meta[" + attr + '="' + key + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); }
    m.setAttribute("content", val);
  }

  /* ---------- 4. Structured data ---------- */
  function addSchema() {
    var base = CFG.siteUrl.replace(/\/?$/, "/");
    var sameAs = [c.facebook, c.instagram, c.youtube, c.pinterest].filter(Boolean);
    var business = {
      "@context": "https://schema.org",
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": base + "#business",
      name: c.businessName,
      slogan: c.tagline,
      description: fill("{businessName} offers wedding photography, candid photography and cinematic wedding films in {city}, {state}."),
      url: base,
      image: c.shareImage,
      telephone: c.phone,
      email: c.email,
      founder: { "@type": "Person", name: c.photographerName },
      foundingDate: String(c.establishedYear),
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: c.address,
        addressLocality: c.city,
        addressRegion: c.state,
        postalCode: c.pincode,
        addressCountry: "IN"
      },
      hasMap: c.googleMapsUrl,
      areaServed: (c.areasServed || []).map(function (a) { return { "@type": "City", name: a }; }),
      sameAs: sameAs
    };
    inject(business);

    var crumbs = document.querySelectorAll(".breadcrumbs a, .breadcrumbs [aria-current]");
    if (crumbs.length) {
      var items = [];
      crumbs.forEach(function (el, i) {
        var href = el.getAttribute("href");
        var abs = href ? new URL(href, window.location.href).href.split("?")[0] : window.location.href.split("?")[0];
        items.push({ "@type": "ListItem", position: i + 1, name: el.textContent.trim(), item: abs });
      });
      inject({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items });
    }
  }
  function inject(obj) {
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  }

  /* ---------- 5. Contact form: sends the enquiry through WhatsApp or email ---------- */
  function wireForms() {
    document.querySelectorAll("form[data-enquiry]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        var d = new FormData(form);
        var lines = [
          "New enquiry for " + c.businessName,
          "Name: " + (d.get("name") || ""),
          "Phone: " + (d.get("phone") || ""),
          "Event: " + (d.get("event") || ""),
          "Date: " + (d.get("date") || ""),
          "Message: " + (d.get("message") || "")
        ].join("\n");
        var via = (e.submitter && e.submitter.value) || "whatsapp";
        var url = via === "email"
          ? "mailto:" + c.email + "?subject=" + encodeURIComponent("Enquiry from website") + "&body=" + encodeURIComponent(lines)
          : "https://wa.me/" + digits(c.whatsapp) + "?text=" + encodeURIComponent(lines);
        window.open(url, "_blank", "noopener");
      });
    });
  }

  /* ---------- 6. Live stream access codes ---------- */
  function wireLiveAccess() {
    var form = document.querySelector("form[data-live-access]");
    if (!form) return;
    var out = form.querySelector(".live-access-result");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var code = (new FormData(form).get("code") || "").trim().toUpperCase();
      var hit = (c.liveAccess || []).filter(function (x) { return String(x.code).toUpperCase() === code; })[0];
      if (hit) { window.open(hit.url, "_blank", "noopener"); out.textContent = "Opening your live stream…"; }
      else { out.textContent = "We could not find that code. Please check with " + c.businessName + " on " + c.phone + "."; }
    });
    var list = document.querySelector("[data-live-list]");
    if (list && (c.liveStreams || []).length) {
      list.innerHTML = "";
      c.liveStreams.forEach(function (s) {
        var a = document.createElement("a");
        a.className = "stream-card"; a.href = s.url; a.target = "_blank"; a.rel = "noopener";
        a.innerHTML = '<span class="stream-card__play" aria-hidden="true"></span><span class="stream-card__title"></span><span class="stream-card__date"></span>';
        a.querySelector(".stream-card__title").textContent = s.title;
        a.querySelector(".stream-card__date").textContent = s.date || "";
        list.appendChild(a);
      });
    }
  }

  applyBindings();
  applySeo();
  addSchema();
  wireForms();
  wireLiveAccess();
  document.documentElement.classList.add("client-ready");
})();
