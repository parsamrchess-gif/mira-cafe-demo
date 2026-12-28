/* MIRA Café & Kitchen — gallery rendering and accessible native-dialog lightbox. */
(function () {
  "use strict";

  var MIRA = (window.MIRA = window.MIRA || {});

  var ITEMS = [
    {
      image: "cafe-window",
      layout: "gallery-card--wide",
      caption: { ckb: "مێزی پەنجەرە", en: "The window table" },
      alt: {
        ckb: "مێز و کورسییەکانی کافێ لای پەنجەرەی گەورە لەگەڵ ڕووناکی سروشتی",
        en: "Café table and chairs beside tall windows with trees outside"
      }
    },
    {
      image: "cafe-evening",
      layout: "gallery-card--narrow gallery-card--portrait",
      caption: { ckb: "ڕووناکی ئێوارە", en: "Evening glow" },
      alt: {
        ckb: "ژووری نانخواردنی کافێ بە ڕووناکی گەرمی ئێوارە",
        en: "Warmly lit café dining room in the evening"
      }
    },
    {
      image: "latte-art",
      layout: "gallery-card--third gallery-card--square",
      caption: { ckb: "ڕشتنی هێمن", en: "A slow pour" },
      alt: {
        ckb: "شیر بۆ ناو کوپێکی ئێسپرێسۆ دەڕژێت بۆ دروستکردنی هونەری لاتێ",
        en: "Milk being poured into a cup of espresso to form latte art"
      }
    },
    {
      image: "lemonade",
      layout: "gallery-card--third gallery-card--square",
      caption: { ckb: "شتێکی سارد", en: "Something cold" },
      alt: {
        ckb: "وێنەیەکی نزیک لە لیمۆناتەی سارد لەگەڵ پارچەی لیمۆ و نەعنای تازە",
        en: "Close-up of iced lemonade with lemon slices and fresh mint"
      }
    },
    {
      image: "cheesecake",
      layout: "gallery-card--third gallery-card--square",
      caption: { ckb: "شتێکی شیرین", en: "Something sweet" },
      alt: {
        ckb: "پارچەیەک چیزکێکی توو لەگەڵ تووی تازە لەسەر قاپێکی سپی",
        en: "Slice of berry cheesecake with fresh raspberries and blueberries"
      }
    },
    {
      image: "cafe-counter",
      layout: "gallery-card--half",
      caption: { ckb: "لە کاوننەر", en: "At the counter" },
      alt: {
        ckb: "کاوننەری کافێیەکی ڕووناک بە ئامێری ئێسپرێسۆ، ڕەفە و ڕووەک",
        en: "Bright café counter with espresso equipment, shelves and plants"
      }
    },
    {
      image: "brunch-board",
      layout: "gallery-card--half",
      caption: { ckb: "قاپە هاوبەشەکان", en: "Shared plates" },
      alt: {
        ckb: "سەرەوە بۆ خوارەوە وێنەی بڵاوکراوەیەکی بەیانیانی باخچە لەگەڵ سەوزە، هێلکە، تەماتە و سۆس",
        en: "Overhead view of a garden brunch spread with greens, egg, radish and dressings"
      }
    },
    {
      image: "latte-table",
      layout: "gallery-card--third gallery-card--portrait",
      caption: { ckb: "کوپێکی هێمن", en: "A quiet cup" },
      alt: {
        ckb: "کاپوچینۆیەک بە هونەری لاتێ لەسەر مێزێکی تاریکی کافێ",
        en: "Cappuccino with latte art on a dark café table"
      }
    },
    {
      image: "coffee-crowd",
      layout: "gallery-card--third gallery-card--portrait",
      caption: { ckb: "ژوورەکە، بە هێمنی سەرقاڵ", en: "The room, softly busy" },
      alt: {
        ckb: "کوپێکی قاوە لەسەر مێزێک و میوانانی کافێ لە پاشەوە بە نەرمی تەڕەلا",
        en: "Cup of coffee on a table with café guests softly blurred behind it"
      }
    },
    {
      image: "croissant",
      layout: "gallery-card--third gallery-card--portrait",
      caption: { ckb: "هێشتا گەرم", en: "Still warm" },
      alt: {
        ckb: "کرۆسانێکی کەرەی زێڕین لەسەر تەختەیەکی دار و ڕووەکی سەوز لە پاشەوە",
        en: "Golden butter croissant on a wooden board with greenery behind"
      }
    },
    {
      image: "cafe-dining",
      layout: "gallery-card--wide",
      caption: { ckb: "شوێن بۆ هەمووان", en: "Room for everyone" },
      alt: {
        ckb: "ژووری نانخواردنی کافێیەکی ڕووناک بە کورسیی دار و مێزی ڕێکخراو",
        en: "Light-filled café dining room with wooden chairs and set tables"
      }
    },
    {
      image: "barista-pour",
      layout: "gallery-card--narrow",
      caption: { ckb: "بە داوای تۆ", en: "Made to order" },
      alt: {
        ckb: "بارستا شیری هەڵمکراو بۆ کوپێکی سیرامیکی شین دەڕژێنێت",
        en: "Barista pouring steamed milk into a blue ceramic cup"
      }
    }
  ];

  var currentIndex = 0;
  var lastTrigger = null;
  var bound = false;

  var ICON_EXPAND =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>';

  function getDialog() {
    return document.getElementById("lightbox");
  }

  function cardHtml(item, index) {
    var l = MIRA.getLang();
    var label = MIRA.t("gallery.openLabel", { caption: item.caption[l] });
    var sizes = "(min-width: 761px) 44vw, 94vw";
    return (
      '<button type="button" class="gallery-card ' + item.layout + '" data-gallery-index="' + index + '" aria-haspopup="dialog" aria-label="' + MIRA.escapeHtml(label) + '">' +
      '<span class="gallery-card__media">' + MIRA.pictureHtml(item.image, item.alt[l], { sizes: sizes }) + "</span>" +
      '<span class="gallery-card__caption" aria-hidden="true"><span>' + MIRA.escapeHtml(item.caption[l]) + '</span><span class="gallery-card__expand">' + ICON_EXPAND + "</span></span>" +
      "</button>"
    );
  }

  function renderGallery() {
    var grid = document.querySelector("[data-gallery-grid]");
    if (!grid) {
      return;
    }
    grid.innerHTML = ITEMS.map(cardHtml).join("");
  }

  function updateLightbox() {
    var dialog = getDialog();
    if (!dialog) {
      return;
    }
    var item = ITEMS[currentIndex];
    var l = MIRA.getLang();
    var size = MIRA.IMAGE_SIZES[item.image];
    var image = dialog.querySelector("#lightbox-image");
    var caption = dialog.querySelector("#lightbox-caption");
    var count = dialog.querySelector("#lightbox-count");

    if (image && size) {
      image.src = "assets/images/" + item.image + "-lg.webp";
      image.srcset = "assets/images/" + item.image + "-sm.webp " + size[2] + "w, assets/images/" + item.image + "-lg.webp " + size[0] + "w";
      image.sizes = "(max-width: 640px) 94vw, 1120px";
      image.width = size[0];
      image.height = size[1];
      image.alt = item.alt[l];
    }
    if (caption) {
      caption.textContent = item.caption[l];
    }
    if (count) {
      count.textContent = MIRA.t("lightbox.counter", { current: currentIndex + 1, total: ITEMS.length });
    }
  }

  function openLightbox(index, trigger) {
    var dialog = getDialog();
    if (!dialog) {
      return;
    }
    currentIndex = ((Number(index) % ITEMS.length) + ITEMS.length) % ITEMS.length;
    lastTrigger = trigger || null;
    updateLightbox();
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      document.documentElement.classList.add("has-dialog");
      var closeButton = dialog.querySelector("[data-lightbox-close]");
      if (closeButton) {
        window.requestAnimationFrame(function () {
          closeButton.focus();
        });
      }
    }
  }

  function closeLightbox() {
    var dialog = getDialog();
    if (!dialog || !dialog.open) {
      return;
    }
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    }
  }

  function step(direction) {
    currentIndex = (currentIndex + direction + ITEMS.length) % ITEMS.length;
    updateLightbox();
  }

  function bindLightbox() {
    var dialog = getDialog();
    if (!dialog || bound) {
      return;
    }
    bound = true;

    dialog.querySelectorAll("[data-lightbox-close]").forEach(function (button) {
      button.addEventListener("click", closeLightbox);
    });

    var prev = dialog.querySelector("[data-lightbox-prev]");
    var next = dialog.querySelector("[data-lightbox-next]");
    if (prev) {
      prev.addEventListener("click", function () {
        step(-1);
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        step(1);
      });
    }

    // A click whose target is the dialog itself landed on the backdrop, outside the frame.
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        closeLightbox();
      }
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === "Tab") {
        // Cycle strictly between the dialog's own controls. Native modal dialogs already
        // block the page behind them, but some browsers let focus pause on <body>.
        var focusable = Array.prototype.slice
          .call(dialog.querySelectorAll('button:not([disabled]):not([hidden]), a[href], [tabindex]:not([tabindex="-1"])'))
          .filter(function (el) {
            return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
          });
        if (!focusable.length) {
          return;
        }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        var active = document.activeElement;
        if (event.shiftKey && (active === first || !dialog.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
      var rtl = MIRA.getLang() === "ckb";
      var forwardKey = rtl ? "ArrowLeft" : "ArrowRight";
      var backKey = rtl ? "ArrowRight" : "ArrowLeft";
      if (event.key === forwardKey) {
        event.preventDefault();
        step(1);
      } else if (event.key === backKey) {
        event.preventDefault();
        step(-1);
      } else if (event.key === "Home") {
        event.preventDefault();
        currentIndex = 0;
        updateLightbox();
      } else if (event.key === "End") {
        event.preventDefault();
        currentIndex = ITEMS.length - 1;
        updateLightbox();
      }
    });

    dialog.addEventListener("close", function () {
      MIRA.syncDialogState();
      var target = lastTrigger;
      lastTrigger = null;
      if (target && document.contains(target)) {
        target.focus({ preventScroll: true });
      }
    });
  }

  function bindGrid() {
    var grid = document.querySelector("[data-gallery-grid]");
    if (!grid) {
      return;
    }
    grid.addEventListener("click", function (event) {
      var card = event.target.closest("[data-gallery-index]");
      if (!card) {
        return;
      }
      openLightbox(Number(card.getAttribute("data-gallery-index")), card);
    });
  }

  function initGallery() {
    if (!document.querySelector("[data-gallery-grid]")) {
      return;
    }
    renderGallery();
    bindGrid();
    bindLightbox();
  }

  document.addEventListener("DOMContentLoaded", initGallery);

  document.addEventListener("mira:languagechange", function () {
    if (!document.querySelector("[data-gallery-grid]")) {
      return;
    }
    renderGallery();
    var dialog = getDialog();
    if (dialog && dialog.open) {
      updateLightbox();
    }
  });

  MIRA.gallery = {
    items: ITEMS,
    open: openLightbox,
    close: closeLightbox,
    next: function () {
      step(1);
    },
    prev: function () {
      step(-1);
    },
    getIndex: function () {
      return currentIndex;
    }
  };
})();
