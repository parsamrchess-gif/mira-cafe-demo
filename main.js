/* MIRA Café & Kitchen — shared shell behaviour: language, navigation, config helpers. */
(function () {
  "use strict";

  var MIRA = (window.MIRA = window.MIRA || {});
  var config = window.MIRA_CONFIG || {};
  var dictionaries = window.MIRA_I18N || { ckb: {}, en: {} };
  var SUPPORTED = ["ckb", "en"];

  function normalizeLang(value) {
    return SUPPORTED.indexOf(value) !== -1 ? value : null;
  }

  function readStoredLang() {
    try {
      return normalizeLang(window.localStorage.getItem(config.meta.storageKey));
    } catch (error) {
      return null;
    }
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(config.meta.storageKey, lang);
    } catch (error) {
      /* Storage can be disabled (private mode, file://). The language still works for this page. */
    }
  }

  function currentLang() {
    return normalizeLang(document.documentElement.lang) || readStoredLang() || normalizeLang(config.meta.defaultLang) || "ckb";
  }

  function t(key, vars, lang) {
    var active = lang || currentLang();
    var table = dictionaries[active] || {};
    var fallback = dictionaries.en || {};
    var value = Object.prototype.hasOwnProperty.call(table, key) ? table[key] : fallback[key];
    if (typeof value === "undefined") {
      value = key;
    }
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        value = value.replace(new RegExp("\\{" + name + "\\}", "g"), String(vars[name]));
      });
    }
    return value;
  }

  function applyTranslations(root) {
    var scope = root || document;
    var lang = currentLang();

    var vars = { year: new Date().getFullYear() };

    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"), vars, lang);
    });

    var attributes = [
      ["data-i18n-aria-label", "aria-label"],
      ["data-i18n-placeholder", "placeholder"],
      ["data-i18n-title", "title"],
      ["data-i18n-content", "content"],
      ["data-i18n-alt", "alt"]
    ];

    attributes.forEach(function (pair) {
      scope.querySelectorAll("[" + pair[0] + "]").forEach(function (el) {
        el.setAttribute(pair[1], t(el.getAttribute(pair[0]), null, lang));
      });
    });

    scope.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function updateLanguageControls() {
    var lang = currentLang();
    var target = lang === "ckb" ? "en" : "ckb";
    document.querySelectorAll("[data-lang-toggle]").forEach(function (button) {
      var label = button.querySelector("[data-lang-label]");
      button.setAttribute("aria-label", t(target === "en" ? "lang.switchToEnglish" : "lang.switchToKurdish", null, lang));
      if (label) {
        label.textContent = target === "en" ? t("lang.english", null, lang) : t("lang.kurdish", null, lang);
      }
    });
  }

  function setLanguage(lang, options) {
    var next = normalizeLang(lang);
    if (!next) {
      return;
    }
    var opts = options || {};
    var root = document.documentElement;
    root.setAttribute("lang", next);
    root.setAttribute("dir", next === "ckb" ? "rtl" : "ltr");
    root.setAttribute("data-lang", next);

    if (opts.persist !== false) {
      writeStoredLang(next);
      // If the page was opened with ?lang=..., removing it allows the saved choice to win on reload.
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.delete("lang");
          window.history.replaceState(null, "", url.pathname + (url.search ? url.search : "") + url.hash);
        }
      } catch (error) {
        /* history.replaceState can be unavailable on some file:// setups; harmless. */
      }
    }

    applyTranslations(document);
    updateLanguageControls();

    document.dispatchEvent(new CustomEvent("mira:languagechange", { detail: { lang: next } }));
  }

  function toggleLanguage() {
    setLanguage(currentLang() === "ckb" ? "en" : "ckb");
  }

  /* ---------- Dialog scroll & focus coordination ---------- */
  function syncDialogState() {
    var openDialog = document.querySelector("dialog[open]");
    document.documentElement.classList.toggle("has-dialog", Boolean(openDialog));
    return openDialog;
  }

  MIRA.syncDialogState = syncDialogState;

  /* ---------- Mobile navigation drawer ---------- */
  function initDrawer() {
    var drawer = document.getElementById("mobile-drawer");
    if (!drawer) {
      return;
    }

    var openers = Array.prototype.slice.call(document.querySelectorAll("[data-drawer-open]"));
    var lastTrigger = null;

    function setExpanded(state) {
      openers.forEach(function (button) {
        button.setAttribute("aria-expanded", state ? "true" : "false");
      });
    }

    function openDrawer(trigger) {
      if (drawer.open) {
        return;
      }
      lastTrigger = trigger || null;
      if (typeof drawer.showModal === "function") {
        drawer.showModal();
      } else {
        drawer.setAttribute("open", "");
      }
      syncDialogState();
      setExpanded(true);
      var closeButton = drawer.querySelector("[data-drawer-close]");
      if (closeButton) {
        window.requestAnimationFrame(function () {
          closeButton.focus();
        });
      }
    }

    function closeDrawer() {
      if (!drawer.open) {
        return;
      }
      if (typeof drawer.close === "function") {
        drawer.close();
      } else {
        drawer.removeAttribute("open");
        drawer.dispatchEvent(new Event("close"));
      }
    }

    openers.forEach(function (button) {
      button.addEventListener("click", function () {
        openDrawer(button);
      });
    });

    drawer.querySelectorAll("[data-drawer-close]").forEach(function (button) {
      button.addEventListener("click", closeDrawer);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        // Let the browser follow the link, but release the scroll lock immediately.
        setExpanded(false);
        drawer.close();
      });
    });

    drawer.addEventListener("click", function (event) {
      if (event.target === drawer) {
        closeDrawer();
      }
    });

    // Keep Tab / Shift+Tab cycling strictly inside the drawer. Native modal dialogs
    // already block the page behind them, but some browsers let focus pause on <body>.
    drawer.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") {
        return;
      }
      var focusable = Array.prototype.slice
        .call(drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) {
          return (el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0) && !el.hasAttribute("hidden");
        });
      if (!focusable.length) {
        return;
      }
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      var active = document.activeElement;
      if (event.shiftKey && (active === first || !drawer.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !drawer.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    });

    drawer.addEventListener("close", function () {
      setExpanded(false);
      var anyOpen = syncDialogState();
      if (!anyOpen) {
        var target = lastTrigger || document.querySelector("[data-drawer-open]");
        lastTrigger = null;
        if (target && document.contains(target)) {
          target.focus({ preventScroll: true });
        }
      }
    });
  }

  /* ---------- Header elevation on scroll ---------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) {
      return;
    }
    var ticking = false;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  function initLanguage() {
    var queryLang = null;
    try {
      queryLang = normalizeLang(new URLSearchParams(window.location.search).get("lang"));
    } catch (error) {
      queryLang = null;
    }
    var initial = queryLang || readStoredLang() || normalizeLang(document.documentElement.lang) || normalizeLang(config.meta.defaultLang) || "ckb";
    if (queryLang) {
      writeStoredLang(queryLang);
    }
    setLanguage(initial, { persist: false });
  }

  /* ---------- Config-gated contact helpers ---------- */
  function trimmed(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function getChannels() {
    var contact = (config && config.contact) || {};
    var instagram = trimmed(contact.instagram);
    if (instagram && !/^https?:\/\//i.test(instagram)) {
      instagram = "https://instagram.com/" + instagram.replace(/^@/, "");
    }
    return {
      whatsapp: trimmed(contact.whatsapp),
      phone: trimmed(contact.phone),
      email: trimmed(contact.email),
      instagram: instagram
    };
  }

  function buildWhatsAppUrl(message) {
    var number = getChannels().whatsapp.replace(/[^\d]/g, "");
    if (!number) {
      return null;
    }
    var text = message || t("menu.order.prefill");
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
  }

  function buildTelUrl() {
    var phone = getChannels().phone;
    if (!phone) {
      return null;
    }
    var normalized = phone.replace(/[^\d+]/g, "");
    return normalized ? "tel:" + normalized : null;
  }

  function buildMailtoUrl(subject, body) {
    var email = getChannels().email;
    if (!email) {
      return null;
    }
    var params = [];
    if (subject) {
      params.push("subject=" + encodeURIComponent(subject));
    }
    if (body) {
      params.push("body=" + encodeURIComponent(body));
    }
    return "mailto:" + email + (params.length ? "?" + params.join("&") : "");
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Intrinsic dimensions of every local image variant: [lgW, lgH, smW, smH]. */
  var IMAGE_SIZES = {
    "apple-cake": [1500, 1125, 720, 540],
    "barista-pour": [1500, 1042, 720, 500],
    "brunch-board": [1500, 1000, 720, 480],
    "cafe-counter": [1500, 744, 720, 357],
    "cafe-dining": [1500, 1000, 720, 480],
    "cafe-evening": [1125, 1500, 540, 720],
    "cafe-window": [1500, 1083, 720, 520],
    "cheesecake": [1500, 873, 720, 419],
    "chocolate-cake": [1500, 1263, 720, 606],
    "citrus-cooler": [1000, 1500, 480, 720],
    "coffee-crowd": [1500, 1000, 720, 480],
    "croissant": [1500, 1500, 720, 720],
    "cupcake": [1500, 1500, 720, 720],
    "espresso": [1500, 877, 720, 421],
    "grain-bowl": [1500, 1000, 720, 480],
    "hero-room": [1500, 948, 720, 455],
    "iced-latte": [1500, 1000, 720, 480],
    "latte-art": [1500, 1002, 720, 481],
    "latte-table": [1001, 1500, 481, 720],
    "lemonade": [1000, 1500, 480, 720],
    "mint-tea": [1500, 1032, 720, 495],
    "pancakes": [1500, 1125, 720, 540],
    "toast": [1107, 1500, 531, 720]
  };

  function pictureHtml(base, alt, options) {
    var size = IMAGE_SIZES[base];
    if (!size) {
      return "";
    }
    var opts = options || {};
    var sizes = opts.sizes || "100vw";
    var className = opts.className ? ' class="' + escapeHtml(opts.className) + '"' : "";
    var loading = opts.eager ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
    return (
      "<picture>" +
      '<source type="image/webp" srcset="assets/images/' + base + "-sm.webp " + size[2] + "w, assets/images/" + base + "-lg.webp " + size[0] + 'w" sizes="' + escapeHtml(sizes) + '">' +
      '<img src="assets/images/' + base + '-lg.webp" width="' + size[0] + '" height="' + size[1] + '" alt="' + escapeHtml(alt) + '"' + loading + ' decoding="async"' + className + ">" +
      "</picture>"
    );
  }

  MIRA.IMAGE_SIZES = IMAGE_SIZES;
  MIRA.pictureHtml = pictureHtml;
  MIRA.t = t;
  MIRA.getLang = currentLang;
  MIRA.setLanguage = setLanguage;
  MIRA.toggleLanguage = toggleLanguage;
  MIRA.applyTranslations = applyTranslations;
  MIRA.getChannels = getChannels;
  MIRA.buildWhatsAppUrl = buildWhatsAppUrl;
  MIRA.buildTelUrl = buildTelUrl;
  MIRA.buildMailtoUrl = buildMailtoUrl;
  MIRA.escapeHtml = escapeHtml;

  document.addEventListener("DOMContentLoaded", function () {
    initLanguage();
    initDrawer();
    initHeader();

    document.querySelectorAll("[data-lang-toggle]").forEach(function (button) {
      button.addEventListener("click", toggleLanguage);
    });
  });
})();
