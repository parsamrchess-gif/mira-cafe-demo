/* MIRA Café & Kitchen — config-driven contact channels, location panel and demo form.
   The form validates entirely in the browser. It never sends, stores or forwards data. */
(function () {
  "use strict";

  var MIRA = (window.MIRA = window.MIRA || {});

  var FIELD_NAMES = ["name", "email", "topic", "message"];
  var TOPICS = ["general", "order", "event", "feedback", "other"];
  var TOPIC_LABELS = {
    ckb: {
      general: "پرسیاری گشتی",
      order: "دەربارەی داواکارییەک",
      event: "ڕووداو یان کۆبوونەوە",
      feedback: "پێداچوونەوە لەسەر چەمک",
      other: "هیچ شتێکی تر"
    },
    en: {
      general: "General question",
      order: "About an order",
      event: "Event or gathering",
      feedback: "Feedback on the concept",
      other: "Something else"
    }
  };

  var currentErrors = {};
  var lastDraft = null;
  var formBound = false;

  var ICONS = {
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.5-4.4a8.4 8.4 0 1 1 15.5-4.5Z"/><path d="M8.7 8.3c.3-.1.7 0 .9.4l.7 1.4c.1.3.1.6-.1.8l-.5.6c.6 1.2 1.5 2.1 2.7 2.7l.6-.5c.2-.2.5-.2.8-.1l1.4.7c.4.2.5.6.4.9-.3 1-1.2 1.5-2.2 1.4-3.2-.4-6.3-3.5-6.7-6.7-.1-.9.4-1.8 1.4-2.1Z"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16.9v2.2a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 1.1 3.3 2 2 0 0 1 3.1 1.1h2.2a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1l-1.2 1.2a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.6 2Z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3.5 6 8.5 6.5L20.5 6"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10.5c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10.5" r="2.6"/></svg>'
  };

  var MAP_PATTERN =
    '<svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true" focusable="false">' +
    '<path d="M-20 310 C 110 250, 180 320, 300 250 S 500 180, 640 120"/>' +
    '<path d="M-20 160 C 120 120, 220 190, 340 130 S 520 60, 620 40"/>' +
    '<path d="M90 -20 C 130 90, 90 230, 170 450"/>' +
    '<path d="M260 -20 C 240 120, 310 260, 280 450"/>' +
    '<path d="M470 -20 C 430 110, 500 250, 450 450"/>' +
    '<path d="M-20 380 C 160 350, 360 400, 620 300" stroke-dasharray="3 8"/>' +
    '<circle cx="300" cy="250" r="52"/>' +
    '<circle cx="300" cy="250" r="80" stroke-dasharray="2 9"/>' +
    "</svg>";

  function lang() {
    return MIRA.getLang();
  }

  function isHttpUrl(value) {
    return typeof value === "string" && /^https?:\/\//i.test(value.trim());
  }

  function instagramHandle(url) {
    try {
      var parsed = new URL(url);
      var segment = parsed.pathname.replace(/\/+$/, "").split("/").pop();
      return segment ? "@" + segment : parsed.hostname.replace(/^www\./i, "");
    } catch (error) {
      return url;
    }
  }

  /* ---------- Channels ---------- */
  function renderChannels() {
    var container = document.querySelector("[data-contact-methods]");
    if (!container) {
      return;
    }
    var channels = MIRA.getChannels();
    var l = lang();

    var cards = [
      {
        key: "whatsapp",
        href: channels.whatsapp ? MIRA.buildWhatsAppUrl(MIRA.t("menu.order.prefill")) : null,
        display: channels.whatsapp,
        external: true
      },
      {
        key: "phone",
        href: MIRA.buildTelUrl(),
        display: channels.phone,
        external: false
      },
      {
        key: "email",
        href: channels.email ? MIRA.buildMailtoUrl() : null,
        display: channels.email,
        external: false
      },
      {
        key: "instagram",
        href: isHttpUrl(channels.instagram) ? channels.instagram : null,
        display: channels.instagram ? instagramHandle(channels.instagram) : "",
        external: true
      }
    ];

    container.innerHTML = cards
      .map(function (card) {
        var connected = Boolean(card.href);
        var valueHtml;
        if (connected) {
          var linkAttrs = card.external ? ' target="_blank" rel="noopener noreferrer"' : "";
          var dirAttr = card.key === "phone" || card.key === "email" || card.key === "whatsapp" ? ' dir="ltr"' : "";
          valueHtml = '<a href="' + MIRA.escapeHtml(card.href) + '"' + linkAttrs + dirAttr + ">" + MIRA.escapeHtml(card.display) + "</a>";
        } else {
          valueHtml = MIRA.escapeHtml(MIRA.t("contact.status.unconfigured", null, l));
        }
        var noteKey = "contact.method." + card.key + (connected ? ".noteConfigured" : ".note");
        return (
          '<article class="contact-method" data-channel="' + card.key + '" data-state="' + (connected ? "configured" : "unconfigured") + '">' +
          '<span class="contact-method__icon" aria-hidden="true">' + ICONS[card.key] + "</span>" +
          '<div class="contact-method__body">' +
          '<h3 class="contact-method__title">' + MIRA.escapeHtml(MIRA.t("contact.method." + card.key, null, l)) + "</h3>" +
          '<p class="contact-method__value">' + valueHtml + "</p>" +
          '<p class="contact-method__note">' + MIRA.escapeHtml(MIRA.t(noteKey, null, l)) + "</p>" +
          "</div>" +
          '<span class="contact-method__status" data-state="' + (connected ? "configured" : "unconfigured") + '">' + MIRA.escapeHtml(MIRA.t(connected ? "contact.status.configured" : "contact.status.demo", null, l)) + "</span>" +
          "</article>"
        );
      })
      .join("");

    // Swap the aside intro and footnote so they never say "nothing is connected" once a channel is set.
    var anyConfigured = container.querySelector('.contact-method[data-state="configured"]') !== null;
    var footnote = document.querySelector(".contact-channels-note p");
    if (footnote) {
      footnote.textContent = MIRA.t(anyConfigured ? "contact.channels.noteConfigured" : "contact.channels.note", null, l);
    }
    var intro = document.querySelector("[data-channels-intro]");
    if (intro) {
      intro.textContent = MIRA.t(anyConfigured ? "contact.channels.introConfigured" : "contact.channels.intro", null, l);
    }
  }

  /* ---------- Location & map ---------- */
  function renderLocation() {
    var panel = document.querySelector("[data-location-panel]");
    if (!panel) {
      return;
    }
    var config = window.MIRA_CONFIG || {};
    var contact = config.contact || {};
    var address = contact.address || {};
    var l = lang();

    var addressParts = [address.line1, address.line2, address.city, address.region, address.country]
      .map(function (part) {
        return typeof part === "string" ? part.trim() : "";
      })
      .filter(Boolean);
    var addressText = addressParts.join(", ");

    var hours = [];
    if (Array.isArray(contact.hours)) {
      contact.hours.forEach(function (row) {
        var text = "";
        if (typeof row === "string") {
          text = row;
        } else if (row && typeof row === "object") {
          text = row[l] || row.ckb || row.en || "";
        }
        if (text) {
          hours.push(String(text));
        }
      });
    }

    var mapsUrl = isHttpUrl(address.mapsUrl) ? address.mapsUrl.trim() : "";
    var embedUrl = isHttpUrl(address.mapEmbedUrl) ? address.mapEmbedUrl.trim() : "";
    var mapLabel = l === "ckb" ? "شوێنەکە لە نەخشەدا" : "MIRA concept location";
    var statusTag = '<span class="location-fact__status">' + MIRA.escapeHtml(MIRA.t("contact.location.status", null, l)) + "</span>";

    var mapHtml;
    if (embedUrl) {
      mapHtml =
        '<div class="map-panel" data-map-state="configured">' +
        '<iframe src="' + MIRA.escapeHtml(embedUrl) + '" title="' + MIRA.escapeHtml(mapLabel) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
        "</div>";
    } else {
      mapHtml =
        '<div class="map-panel" data-map-state="unconfigured">' +
        '<div class="map-panel__pattern" aria-hidden="true">' + MAP_PATTERN + "</div>" +
        '<div class="map-panel__body">' +
        '<p class="map-panel__label">' + ICONS.pin + "<span>" + MIRA.escapeHtml(MIRA.t("contact.location.mapLabel", null, l)) + "</span></p>" +
        '<p class="map-panel__text">' + MIRA.escapeHtml(MIRA.t("contact.location.mapText", null, l)) + "</p>" +
        "</div>" +
        "</div>";
    }

    var addressValue = addressText
      ? MIRA.escapeHtml(addressText)
      : MIRA.escapeHtml(MIRA.t("contact.location.addressUnconfigured", null, l));
    var hoursValue = hours.length
      ? hours.map(MIRA.escapeHtml).join("<br>")
      : MIRA.escapeHtml(MIRA.t("contact.location.hoursUnconfigured", null, l));
    var mapValue = mapsUrl
      ? '<a href="' + MIRA.escapeHtml(mapsUrl) + '" target="_blank" rel="noopener noreferrer">' + MIRA.escapeHtml(MIRA.t("contact.location.openMap", null, l)) + "</a>"
      : MIRA.escapeHtml(MIRA.t("contact.location.mapUnconfigured", null, l));

    panel.innerHTML =
      '<div class="location__layout">' +
      mapHtml +
      '<div class="location-facts">' +
      '<div class="location-fact" data-fact="address">' +
      '<p class="location-fact__label">' + MIRA.escapeHtml(MIRA.t("contact.location.address", null, l)) + "</p>" +
      '<p class="location-fact__value">' + addressValue + "</p>" +
      (addressText ? "" : statusTag) +
      "</div>" +
      '<div class="location-fact" data-fact="hours">' +
      '<p class="location-fact__label">' + MIRA.escapeHtml(MIRA.t("contact.location.hours", null, l)) + "</p>" +
      '<p class="location-fact__value">' + hoursValue + "</p>" +
      (hours.length ? "" : statusTag) +
      "</div>" +
      '<div class="location-fact" data-fact="map">' +
      '<p class="location-fact__label">' + MIRA.escapeHtml(MIRA.t("contact.location.map", null, l)) + "</p>" +
      '<p class="location-fact__value">' + mapValue + "</p>" +
      (mapsUrl ? "" : statusTag) +
      "</div>" +
      "</div>" +
      "</div>";
  }

  /* ---------- Demo form ---------- */
  function field(name) {
    return document.querySelector('[data-contact-form] [name="' + name + '"]');
  }

  function errorElement(name) {
    return document.querySelector('[data-error-for="' + name + '"]');
  }

  function fieldErrorCode(name) {
    var input = field(name);
    if (!input) {
      return null;
    }
    var value = String(input.value || "").trim();
    if (name === "name") {
      if (!value) {
        return "contact.error.nameRequired";
      }
      if (value.length < 2) {
        return "contact.error.nameShort";
      }
      return null;
    }
    if (name === "email") {
      if (!value) {
        return "contact.error.emailRequired";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        return "contact.error.emailInvalid";
      }
      return null;
    }
    if (name === "topic") {
      if (!value || TOPICS.indexOf(value) === -1) {
        return "contact.error.topicRequired";
      }
      return null;
    }
    if (name === "message") {
      if (!value) {
        return "contact.error.messageRequired";
      }
      if (value.length < 10) {
        return "contact.error.messageShort";
      }
      if (value.length > 1000) {
        return "contact.error.messageLong";
      }
      return null;
    }
    return null;
  }

  function setFieldError(name, key) {
    var input = field(name);
    var holder = errorElement(name);
    if (!input) {
      return;
    }
    if (key) {
      input.setAttribute("aria-invalid", "true");
      if (holder) {
        holder.textContent = MIRA.t(key);
        holder.hidden = false;
      }
      currentErrors[name] = key;
    } else {
      input.removeAttribute("aria-invalid");
      if (holder) {
        holder.textContent = "";
        holder.hidden = true;
      }
      delete currentErrors[name];
    }
  }

  function renderErrorSummary() {
    var summary = document.getElementById("form-error-summary");
    if (!summary) {
      return;
    }
    var keys = Object.keys(currentErrors);
    if (!keys.length) {
      summary.hidden = true;
      summary.textContent = "";
      return;
    }
    var messages = [];
    keys.forEach(function (name) {
      var text = MIRA.t(currentErrors[name]);
      if (messages.indexOf(text) === -1) {
        messages.push(text);
      }
    });
    summary.textContent = MIRA.t("contact.form.errorSummary") + " " + messages.join(" ");
    summary.hidden = false;
  }

  function updateCounter() {
    var message = field("message");
    var counter = document.getElementById("message-counter");
    if (!message || !counter) {
      return;
    }
    var count = String(message.value || "").length;
    counter.textContent = MIRA.t("contact.form.counter", { count: count });
    counter.setAttribute("data-over", count > 1000 ? "true" : "false");
  }

  function buildDraft() {
    var topic = field("topic") ? field("topic").value : "";
    var l = lang();
    return {
      name: String(field("name").value || "").trim(),
      email: String(field("email").value || "").trim(),
      topic: topic,
      topicLabel: (TOPIC_LABELS[l] && TOPIC_LABELS[l][topic]) || topic,
      message: String(field("message").value || "").trim()
    };
  }

  function externalMessage(draft) {
    return (
      MIRA.t("contact.result.name") + ": " + draft.name + "\n" +
      MIRA.t("contact.result.email") + ": " + draft.email + "\n" +
      MIRA.t("contact.result.topic") + ": " + draft.topicLabel + "\n\n" +
      draft.message
    );
  }

  function fillResult(draft) {
    var result = document.getElementById("form-result");
    if (!result) {
      return;
    }
    var nameEl = result.querySelector("[data-result-name]");
    var emailEl = result.querySelector("[data-result-email]");
    var topicEl = result.querySelector("[data-result-topic]");
    var messageEl = result.querySelector("[data-result-message]");
    var waLink = result.querySelector("[data-result-whatsapp]");
    var emailLink = result.querySelector("[data-result-email-action]");
    var noChannel = result.querySelector("[data-result-nochannel]");

    if (nameEl) {
      nameEl.textContent = draft.name;
    }
    if (emailEl) {
      emailEl.textContent = draft.email;
    }
    if (topicEl) {
      topicEl.textContent = draft.topicLabel;
    }
    if (messageEl) {
      messageEl.textContent = draft.message;
    }

    var body = externalMessage(draft);
    var waUrl = MIRA.buildWhatsAppUrl(body);
    var mailUrl = MIRA.buildMailtoUrl("MIRA concept enquiry — " + draft.topicLabel, body);

    if (waLink) {
      if (waUrl) {
        waLink.href = waUrl;
        waLink.hidden = false;
      } else {
        waLink.removeAttribute("href");
        waLink.hidden = true;
      }
    }
    if (emailLink) {
      if (mailUrl) {
        emailLink.href = mailUrl;
        emailLink.hidden = false;
      } else {
        emailLink.removeAttribute("href");
        emailLink.hidden = true;
      }
    }
    if (noChannel) {
      noChannel.hidden = Boolean(waUrl || mailUrl);
    }
  }

  function showResult() {
    var form = document.querySelector("[data-contact-form]");
    var result = document.getElementById("form-result");
    var summary = document.getElementById("form-error-summary");
    var live = document.querySelector("[data-form-live]");
    if (!form || !result) {
      return;
    }
    lastDraft = buildDraft();
    fillResult(lastDraft);
    form.hidden = true;
    result.hidden = false;
    if (summary) {
      summary.hidden = true;
    }
    if (live) {
      live.textContent = MIRA.t("contact.result.live");
    }
    result.focus({ preventScroll: false });
  }

  function hideResult() {
    var form = document.querySelector("[data-contact-form]");
    var result = document.getElementById("form-result");
    var live = document.querySelector("[data-form-live]");
    if (result) {
      result.hidden = true;
    }
    if (form) {
      form.hidden = false;
    }
    if (live) {
      live.textContent = "";
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    var form = event.currentTarget;
    currentErrors = {};
    FIELD_NAMES.forEach(function (name) {
      setFieldError(name, fieldErrorCode(name));
    });
    renderErrorSummary();

    if (Object.keys(currentErrors).length > 0) {
      var first = FIELD_NAMES.filter(function (name) {
        return Boolean(currentErrors[name]);
      })[0];
      var summary = document.getElementById("form-error-summary");
      if (summary) {
        summary.focus({ preventScroll: false });
      }
      if (first && field(first)) {
        // Keep keyboard users close to the action: focus the first invalid control.
        field(first).focus({ preventScroll: false });
      }
      return;
    }

    showResult();
    // Guard against accidental implicit resubmission while the form is hidden.
    if (form && !form.hidden) {
      form.hidden = true;
    }
  }

  function handleFieldChange(event) {
    var name = event.target && event.target.getAttribute ? event.target.getAttribute("name") : "";
    if (name === "message") {
      updateCounter();
    }
    if (name && Object.prototype.hasOwnProperty.call(currentErrors, name)) {
      var code = fieldErrorCode(name);
      setFieldError(name, code);
      renderErrorSummary();
    }
  }

  function resetFormState() {
    currentErrors = {};
    FIELD_NAMES.forEach(function (name) {
      setFieldError(name, null);
    });
    renderErrorSummary();
    hideResult();
    updateCounter();
    lastDraft = null;
  }

  function bindForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) {
      return;
    }
    if (formBound) {
      return;
    }
    formBound = true;

    form.addEventListener("submit", handleSubmit);
    form.addEventListener("input", handleFieldChange);
    form.addEventListener("change", handleFieldChange);
    form.addEventListener("reset", function () {
      window.setTimeout(function () {
        resetFormState();
        var first = field("name");
        if (first) {
          first.focus();
        }
      }, 0);
    });

    var editButton = document.querySelector("[data-result-edit]");
    if (editButton) {
      editButton.addEventListener("click", function () {
        hideResult();
        var nameInput = field("name");
        if (nameInput) {
          nameInput.focus();
        }
      });
    }

    updateCounter();
  }

  function handleLanguageChange() {
    if (!document.querySelector("[data-contact-methods]") && !document.querySelector("[data-contact-form]")) {
      return;
    }
    renderChannels();
    renderLocation();

    if (document.querySelector("[data-contact-form]")) {
      updateCounter();
      var keys = Object.keys(currentErrors);
      if (keys.length) {
        keys.forEach(function (name) {
          setFieldError(name, currentErrors[name]);
        });
        renderErrorSummary();
      }
      var result = document.getElementById("form-result");
      if (result && !result.hidden && lastDraft) {
        var activeLang = lang();
        lastDraft.topicLabel = (TOPIC_LABELS[activeLang] && TOPIC_LABELS[activeLang][lastDraft.topic]) || lastDraft.topic;
        fillResult(lastDraft);
        var live = document.querySelector("[data-form-live]");
        if (live) {
          live.textContent = MIRA.t("contact.result.live");
        }
      }
    }
  }

  function initContact() {
    if (!document.querySelector("[data-contact-methods]") && !document.querySelector("[data-contact-form]") && !document.querySelector("[data-location-panel]")) {
      return;
    }
    renderChannels();
    renderLocation();
    bindForm();
    updateCounter();
  }

  document.addEventListener("DOMContentLoaded", initContact);
  document.addEventListener("mira:languagechange", handleLanguageChange);

  MIRA.contact = {
    renderChannels: renderChannels,
    renderLocation: renderLocation,
    topicLabel: function (topic) {
      var l = lang();
      return (TOPIC_LABELS[l] && TOPIC_LABELS[l][topic]) || topic;
    }
  };
})();
