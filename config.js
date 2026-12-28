/* MIRA Café & Kitchen — single source of truth for business-replaceable values.
   Everything below is deliberately empty: MIRA is a fictional concept brand.
   Fill these fields with verified client information before launch and every
   config-gated element (channels, map, WhatsApp handoff) activates automatically. */
window.MIRA_CONFIG = {
  meta: {
    defaultLang: "ckb",
    storageKey: "mira-lang",
    siteUrl: "", // e.g. "https://mira.example" — leave empty until a real origin exists
    shareImage: "assets/images/hero-room-lg.webp"
  },

  contact: {
    phone: "", // e.g. "+964 750 000 0000"
    whatsapp: "", // international format, digits only or with leading "+", e.g. "+9647500000000"
    email: "", // e.g. "hello@example.com"
    instagram: "", // full profile URL, e.g. "https://instagram.com/your-handle"

    address: {
      line1: "",
      line2: "",
      city: "",
      region: "",
      country: "",
      mapsUrl: "", // public map link, e.g. "https://maps.google.com/..."
      mapEmbedUrl: "" // embed URL from the map provider; rendered in an iframe only when set
    },

    // Array of bilingual rows, e.g. [{ ckb: "هەموو ڕۆژێک ٨:٠٠ – ٢٢:٠٠", en: "Daily 8:00 – 22:00" }]
    hours: []
  },

  menu: {
    currency: {
      ckb: "د.ع",
      en: "IQD"
    }
  }
};
