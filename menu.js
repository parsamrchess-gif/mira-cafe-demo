/* MIRA Café & Kitchen — illustrative menu data, rendering and no-reload filtering.
   Every item and price is demo content for a fictional brand. */
(function () {
  "use strict";

  var MIRA = (window.MIRA = window.MIRA || {});

  var CATEGORIES = ["coffee", "cold", "kitchen", "bakery"];

  var ITEMS = [
    {
      id: "mira-latte",
      category: "coffee",
      price: 6500,
      image: "latte-art",
      featured: true,
      badge: { ckb: "تایبەتی", en: "Signature" },
      name: { ckb: "لاتێی تایبەتی میرا", en: "Mira Signature Latte" },
      desc: {
        ckb: "دوو شۆتی ئێسپرێسۆ، شیری هەڵمکراو و بەشێکی کەمی هێڵ.",
        en: "Double espresso, steamed milk and a whisper of cardamom."
      },
      alt: {
        ckb: "قاوەی لاتێ لە کوپێکی سپیدا کە شیری لێ ڕژێنراوە",
        en: "Latte with milk art in a white cup"
      }
    },
    {
      id: "velvet-flat-white",
      category: "coffee",
      price: 5500,
      image: "barista-pour",
      name: { ckb: "فڵات وایتی مەخمەڵی", en: "Velvet Flat White" },
      desc: {
        ckb: "ریسترێتۆ و کەفی ئاوریشمی لە کوپێکی سیرامیکی گەرمدا.",
        en: "Ristretto and silky microfoam in a warm ceramic cup."
      },
      alt: {
        ckb: "بارستا شیری هەڵمکراو بۆ کوپێکی شین دەڕژێنێت",
        en: "Barista pouring steamed milk into a blue cup"
      }
    },
    {
      id: "house-espresso",
      category: "coffee",
      price: 4000,
      image: "espresso",
      name: { ckb: "ئێسپرێسۆی ماڵەوە", en: "House Espresso" },
      desc: {
        ckb: "شۆتێکی کورت و بەتامی کاکاو کە تازە هەڵدەکرێت.",
        en: "A short, cocoa-rich shot pulled to order."
      },
      alt: {
        ckb: "کوپێکی شووشەیی ئێسپرێسۆ لەسەر مێزێکی دار",
        en: "A small glass cup of espresso on a wooden table"
      }
    },
    {
      id: "brown-sugar-iced-latte",
      category: "coffee",
      price: 6500,
      image: "iced-latte",
      name: { ckb: "لاتێی ساردی شەکری قاوەیی", en: "Brown Sugar Iced Latte" },
      desc: {
        ckb: "ئێسپرێسۆی ساردکراوە، شیر و شیرینییەکی نەرم و وەک کارامێل.",
        en: "Slow-chilled espresso, milk and a soft, caramel-like sweetness."
      },
      alt: {
        ckb: "لاتێیەکی سارد لە گڵاسێکدا لەگەڵ نییەکی کاغەز",
        en: "Iced latte in a glass jar with a paper straw"
      }
    },
    {
      id: "fresh-mint-tea",
      category: "cold",
      price: 3500,
      image: "mint-tea",
      name: { ckb: "چای نەعنای تازە", en: "Fresh Mint Tea" },
      desc: {
        ckb: "چای ڕەش لەگەڵ دەستەیەکی بەخشندەی نەعنای تازە.",
        en: "Black tea steeped with a generous handful of fresh mint."
      },
      alt: {
        ckb: "کوپێکی شووشەیی چای ڕەش لەگەڵ گەڵای نەعنای تازە",
        en: "Glass cup of black tea with fresh mint leaves"
      }
    },
    {
      id: "cloud-lemonade",
      category: "cold",
      price: 5000,
      image: "lemonade",
      name: { ckb: "لیمۆناتەی هەوری", en: "Cloud Lemonade" },
      desc: {
        ckb: "لیمۆنی فشاری، ئاوی سارد و کەفێکی سووک.",
        en: "Pressed lemon, cold water and a light foam."
      },
      alt: {
        ckb: "وێنەیەکی نزیک لە لیمۆناتەی سارد لەگەڵ پارچەی لیمۆ و نەعنا",
        en: "Close-up of iced lemonade with lemon slices and fresh mint"
      }
    },
    {
      id: "citrus-apple-cooler",
      category: "cold",
      price: 5500,
      image: "citrus-cooler",
      name: { ckb: "ساردکەرەوەی مەوادی و سێب", en: "Citrus & Apple Cooler" },
      desc: {
        ckb: "تێکەڵەیەکی گەشی گازی لە مەوادی و سێب، بێ شەکری زیادە.",
        en: "A bright sparkling blend of citrus and apple, with no added sugar."
      },
      alt: {
        ckb: "خواردنەوەیەکی ساردی زەرد لە گڵاسێکی پێدا لەگەڵ پارچەی سێب",
        en: "Golden sparkling cooler in a stemmed glass with apple slices"
      }
    },
    {
      id: "berry-cloud-pancakes",
      category: "kitchen",
      price: 9000,
      image: "pancakes",
      name: { ckb: "پانکێکی هەوری توو", en: "Berry Cloud Pancakes" },
      desc: {
        ckb: "پانکێکی نەرم، ڕەچەڵەکی تووی تازە و تۆزێک شەکری سپی.",
        en: "Fluffy pancakes, berry compote and a dusting of icing sugar."
      },
      alt: {
        ckb: "پانکێکی نەرم لەسەر قاپێکی ڕەش لەگەڵ توو و شەکری سپی",
        en: "Fluffy pancakes on a dark plate with berries and icing sugar"
      }
    },
    {
      id: "labneh-fig-toast",
      category: "kitchen",
      price: 8000,
      image: "toast",
      name: { ckb: "توستی لەبنە و هەنجیر", en: "Whipped Labneh & Fig Toast" },
      desc: {
        ckb: "توستی نانی هەوکردوو لەگەڵ لەبنەی شەلەم، هەنجیر و تۆزێک هەنگوین.",
        en: "Sourdough toast with whipped labneh, figs and a touch of honey."
      },
      alt: {
        ckb: "توستی نانی هەوکردوو لەسەر تەختەیەکی دار لەگەڵ هەنجیر و توو",
        en: "Topped sourdough toast on a wooden board with figs and berries"
      }
    },
    {
      id: "garden-grain-bowl",
      category: "kitchen",
      price: 11500,
      image: "grain-bowl",
      name: { ckb: "کاسەی دانەوێڵەی باخچە", en: "Roasted Garden Grain Bowl" },
      desc: {
        ckb: "دانەوێڵەی گەرم، سەوزەواتی برژاو، ئەڤۆکادۆ و سۆسی لیمۆ و تەحینە.",
        en: "Warm grains, roasted vegetables, avocado and a lemon-tahini drizzle."
      },
      alt: {
        ckb: "کاسەیەک لە دانەوێڵە، سەوزەواتی برژاو، ئەڤۆکادۆ و تەماتە",
        en: "Bowl of grains, roasted vegetables, avocado and tomatoes"
      }
    },
    {
      id: "mira-garden-brunch",
      category: "kitchen",
      price: 14500,
      image: "brunch-board",
      featured: true,
      badge: { ckb: "بۆ هاوبەشکردن", en: "For sharing" },
      name: { ckb: "بەیانیانی باخچەی میرا", en: "MIRA Garden Brunch" },
      desc: {
        ckb: "هێلکەی نەرم، سەوزەواتی باخچە، تەماتە، ئەڤۆکادۆ و تۆوی برژاو لەگەڵ سۆسی ڕووەکی گەش.",
        en: "Soft egg, garden greens, radish, avocado and toasted seeds with a bright herb dressing."
      },
      alt: {
        ckb: "سەرەوە بۆ خوارەوە وێنەی بڵاوکراوەیەکی بەیانیانی باخچە لەگەڵ سەوزە، هێلکە و سۆس",
        en: "Overhead view of a garden brunch spread with greens, egg and dressings"
      }
    },
    {
      id: "berry-cheesecake",
      category: "bakery",
      price: 7500,
      image: "cheesecake",
      featured: true,
      badge: { ckb: "شیرینی دڵخواز", en: "Bakery favourite" },
      name: { ckb: "چیزکێکی توو", en: "Berry Cheesecake" },
      desc: {
        ckb: "چیزکێکی نەرم و کرێمی لەگەڵ ڕەچەڵەکی تووی ترش و شیرین.",
        en: "Baked vanilla cheesecake with a sweet-sharp berry compote."
      },
      alt: {
        ckb: "پارچەیەک چیزکێک لەگەڵ تووی سور و شین لەسەر قاپێکی سپی",
        en: "Slice of berry cheesecake with raspberries and blueberries on a white plate"
      }
    },
    {
      id: "dark-chocolate-cake",
      category: "bakery",
      price: 7000,
      image: "chocolate-cake",
      name: { ckb: "کێکی چۆکلێتی تاریک", en: "Dark Chocolate Fudge Cake" },
      desc: {
        ckb: "سفنجێکی چۆکلێتی قووڵ و گاناشی بریقەدار.",
        en: "Deep cocoa sponge layered with glossy chocolate ganache."
      },
      alt: {
        ckb: "پارچەیەک کێکی چۆکلێتی چین چین لەگەڵ گاناشی بریقەدار",
        en: "Slices of layered dark chocolate cake with glossy ganache"
      }
    },
    {
      id: "butter-croissant",
      category: "bakery",
      price: 4500,
      image: "croissant",
      name: { ckb: "کرۆسانی کەره", en: "Butter Croissant" },
      desc: {
        ckb: "چینە هەوکردووەکانی بریقەدار کە بە کەرەی تازە دروست کراون.",
        en: "Shatteringly crisp layers made with cultured butter."
      },
      alt: {
        ckb: "کرۆسانێکی زێڕین لەسەر تەختەیەکی دار",
        en: "Golden butter croissant on a wooden board"
      }
    },
    {
      id: "apple-walnut-cake",
      category: "bakery",
      price: 6500,
      image: "apple-cake",
      name: { ckb: "کێکی سێب و گوێزی", en: "Apple & Walnut Cake" },
      desc: {
        ckb: "کێکێکی شێدار بە سێب، دارچین و گوێزی برژاو.",
        en: "A moist apple cake with cinnamon and toasted walnuts."
      },
      alt: {
        ckb: "کێکێکی سێب و گوێز بە سەرەوەی سێبی برژاو",
        en: "Apple and walnut cake topped with caramelised apple slices"
      }
    },
    {
      id: "raspberry-cream-cupcake",
      category: "bakery",
      price: 4500,
      image: "cupcake",
      name: { ckb: "کەپکێکی کرێمی توو", en: "Raspberry Cream Cupcake" },
      desc: {
        ckb: "سفنجی ڤانیلا، کرێمی تووی نەرم و تووی تەواو لەسەرەوە.",
        en: "Vanilla sponge, soft raspberry cream and a fresh berry on top."
      },
      alt: {
        ckb: "کەپکێکی سپی بە کرێمی توو و تووی سور لەسەرەوە",
        en: "White cupcake topped with cream and a fresh raspberry"
      }
    }
  ];

  var activeFilter = "all";
  var bound = false;

  function lang() {
    return MIRA.getLang();
  }

  function formatPrice(item) {
    var currency = (window.MIRA_CONFIG.menu && window.MIRA_CONFIG.menu.currency && window.MIRA_CONFIG.menu.currency[lang()]) || "IQD";
    var amount = Number(item.price).toLocaleString("en-US");
    return '<span class="menu-card__price ltr" dir="ltr">' + amount + " <span>" + MIRA.escapeHtml(currency) + "</span></span>";
  }

  function categoryLabel(category) {
    return MIRA.t("menu.filter." + category);
  }

  function menuCardHtml(item) {
    var l = lang();
    var sizes = "(min-width: 961px) 390px, (min-width: 641px) 46vw, 100vw";
    return (
      '<li class="menu-card" data-category="' + item.category + '" data-item="' + item.id + '">' +
      '<div class="menu-card__media">' + MIRA.pictureHtml(item.image, item.alt[l], { sizes: sizes }) + "</div>" +
      '<div class="menu-card__body">' +
      '<div class="menu-card__top">' +
      '<h3 class="menu-card__name">' + MIRA.escapeHtml(item.name[l]) + "</h3>" +
      formatPrice(item) +
      "</div>" +
      '<p class="menu-card__desc">' + MIRA.escapeHtml(item.desc[l]) + "</p>" +
      '<div class="menu-card__foot">' +
      '<span class="menu-card__cat">' + MIRA.escapeHtml(categoryLabel(item.category)) + "</span>" +
      '<span class="menu-card__demo">' + MIRA.escapeHtml(MIRA.t("menu.itemTag")) + "</span>" +
      "</div>" +
      "</div>" +
      "</li>"
    );
  }

  function renderMenuGrid() {
    var grid = document.querySelector("[data-menu-grid]");
    if (!grid) {
      return;
    }
    grid.innerHTML = ITEMS.map(menuCardHtml).join("");
  }

  function renderFeatured() {
    var container = document.querySelector("[data-featured-menu]");
    if (!container) {
      return;
    }
    var l = lang();
    var featured = ITEMS.filter(function (item) {
      return item.featured;
    });
    container.innerHTML = featured
      .map(function (item) {
        var sizes = "(min-width: 901px) 380px, (min-width: 641px) 32vw, 100vw";
        return (
          '<article class="feature-card" role="listitem">' +
          '<div class="image-frame feature-card__media">' + MIRA.pictureHtml(item.image, item.alt[l], { sizes: sizes }) + "</div>" +
          '<div class="feature-card__body">' +
          '<div class="feature-card__meta">' +
          '<h3 class="feature-card__name">' + MIRA.escapeHtml(item.name[l]) + "</h3>" +
          '<p class="feature-card__price ltr" dir="ltr">' + Number(item.price).toLocaleString("en-US") + " " + MIRA.escapeHtml((window.MIRA_CONFIG.menu && window.MIRA_CONFIG.menu.currency && window.MIRA_CONFIG.menu.currency[l]) || "IQD") + "</p>" +
          "</div>" +
          '<p class="feature-card__desc">' + MIRA.escapeHtml(item.desc[l]) + "</p>" +
          (item.badge ? '<span class="tag feature-card__tag">' + MIRA.escapeHtml(item.badge[l]) + "</span>" : "") +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function setFilter(filter, options) {
    var opts = options || {};
    var grid = document.querySelector("[data-menu-grid]");
    if (!grid) {
      return;
    }
    activeFilter = typeof filter === "string" && filter ? filter : "all";

    document.querySelectorAll("[data-filter]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-filter") === activeFilter ? "true" : "false");
    });

    var cards = grid.querySelectorAll(".menu-card");
    var shown = 0;
    cards.forEach(function (card) {
      var match = activeFilter === "all" || card.getAttribute("data-category") === activeFilter;
      card.hidden = !match;
      if (match) {
        shown += 1;
      }
    });

    var countEl = document.querySelector("[data-menu-count]");
    if (countEl) {
      countEl.textContent = MIRA.t("menu.count", { shown: shown, total: cards.length });
    }

    var emptyEl = document.querySelector("[data-menu-empty]");
    if (emptyEl) {
      emptyEl.hidden = shown !== 0;
    }
    grid.hidden = shown === 0;

    if (opts.updateUrl !== false) {
      try {
        var url = new URL(window.location.href);
        if (activeFilter === "all") {
          url.searchParams.delete("category");
        } else {
          url.searchParams.set("category", activeFilter);
        }
        window.history.replaceState(null, "", url.pathname + (url.search ? url.search : "") + url.hash);
      } catch (error) {
        /* URL sync is a convenience; filtering still works without it. */
      }
    }
  }

  function readInitialFilter() {
    try {
      var category = new URLSearchParams(window.location.search).get("category");
      if (category && CATEGORIES.indexOf(category) !== -1) {
        return category;
      }
    } catch (error) {
      /* Ignore malformed URLs. */
    }
    return "all";
  }

  function refreshOrderChannel() {
    var button = document.querySelector("[data-whatsapp-order]");
    if (!button) {
      return;
    }
    var status = document.querySelector("[data-wa-status]");
    var note = document.getElementById("order-channel-note");
    var url = MIRA.buildWhatsAppUrl(MIRA.t("menu.order.prefill"));

    if (status) {
      status.setAttribute("data-state", url ? "configured" : "unconfigured");
      status.textContent = MIRA.t(url ? "menu.order.status.configured" : "menu.order.status.unconfigured");
    }

    if (note) {
      note.hidden = true;
    }
    button.setAttribute("aria-expanded", "false");
  }

  function bindMenu() {
    if (bound) {
      return;
    }
    bound = true;

    document.querySelectorAll("[data-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        setFilter(button.getAttribute("data-filter"));
      });
    });

    var resetButton = document.querySelector("[data-empty-reset]");
    if (resetButton) {
      resetButton.addEventListener("click", function () {
        setFilter("all");
        var allButton = document.querySelector('[data-filter="all"]');
        if (allButton) {
          allButton.focus();
        }
      });
    }

    var orderButton = document.querySelector("[data-whatsapp-order]");
    if (orderButton) {
      orderButton.addEventListener("click", function () {
        var url = MIRA.buildWhatsAppUrl(MIRA.t("menu.order.prefill"));
        if (url) {
          window.open(url, "_blank", "noopener,noreferrer");
          return;
        }
        var note = document.getElementById("order-channel-note");
        if (!note) {
          return;
        }
        var willOpen = note.hidden;
        note.hidden = !willOpen;
        orderButton.setAttribute("aria-expanded", willOpen ? "true" : "false");
        if (willOpen) {
          note.focus({ preventScroll: false });
        }
      });
    }
  }

  function initMenu() {
    var hasMenu = document.querySelector("[data-menu-grid]");
    var hasHome = document.querySelector("[data-featured-menu]");
    if (!hasMenu && !hasHome) {
      return;
    }

    if (hasHome) {
      renderFeatured();
    }

    if (hasMenu) {
      renderMenuGrid();
      bindMenu();
      setFilter(readInitialFilter(), { updateUrl: false });
      refreshOrderChannel();
    }
  }

  document.addEventListener("DOMContentLoaded", initMenu);

  document.addEventListener("mira:languagechange", function () {
    if (document.querySelector("[data-featured-menu]")) {
      renderFeatured();
    }
    if (document.querySelector("[data-menu-grid]")) {
      var grid = document.querySelector("[data-menu-grid]");
      var hadFocus = grid.contains(document.activeElement);
      renderMenuGrid();
      setFilter(activeFilter, { updateUrl: false });
      refreshOrderChannel();
      if (hadFocus) {
        grid.focus({ preventScroll: true });
      }
    }
  });

  MIRA.menu = {
    items: ITEMS,
    categories: CATEGORIES,
    setFilter: setFilter,
    refreshOrderChannel: refreshOrderChannel,
    getFilter: function () {
      return activeFilter;
    }
  };
})();
