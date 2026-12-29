/* ============================================================
   THEME — tema claro/oscuro (botón + preferencia del sistema)
   ============================================================ */
"use strict";

Portfolio.Theme = class {
  constructor() {
    this.utils = Portfolio.utils;
    this.root = document.documentElement;
    this.toggle = this.utils.$("#theme-toggle");
    this.schemeMq = window.matchMedia("(prefers-color-scheme: dark)");
    this.metaTheme = this.utils.$('meta[name="theme-color"]:not([media])')
      || this.ensureMetaTheme();
  }

  ensureMetaTheme() {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.removeAttribute("media");
      return meta;
    }
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
    return meta;
  }

  readStored() {
    try {
      const t = localStorage.getItem("theme");
      return t === "dark" || t === "light" ? t : "";
    } catch (e) {
      return ""; // almacenamiento bloqueado (modo privado/iframe)
    }
  }

  writeStored(t) {
    try {
      localStorage.setItem("theme", t);
    } catch (e) {
      /* el tema no persiste, pero sí se aplica en la sesión */
    }
  }

  getSystem() {
    return this.schemeMq.matches ? "dark" : "light";
  }

  applyTheme(t, options = {}) {
    const { animate = false } = options;
    const reduce = Portfolio.config && Portfolio.config.reducedMotion;
    const apply = () => {
      this.root.dataset.theme = t;
      this.root.style.colorScheme = t;
      if (this.metaTheme) {
        this.metaTheme.setAttribute("content", t === "dark" ? "#151c24" : "#ffffff");
      }
      if (this.toggle) {
        this.toggle.setAttribute("aria-pressed", String(t === "dark"));
      }
    };

    if (
      animate &&
      !reduce &&
      typeof document.startViewTransition === "function"
    ) {
      document.startViewTransition(apply);
      return;
    }
    apply();
  }

  init() {
    this.applyTheme(this.readStored() || this.getSystem());

    if (this.toggle) {
      this.toggle.addEventListener("click", () => {
        const next = this.root.dataset.theme === "dark" ? "light" : "dark";
        this.applyTheme(next, { animate: true });
        this.writeStored(next);
      });
    }

    const onSchemeChange = (e) => {
      if (!this.readStored()) this.applyTheme(e.matches ? "dark" : "light");
    };
    if (this.schemeMq.addEventListener) {
      this.schemeMq.addEventListener("change", onSchemeChange);
    } else if (this.schemeMq.addListener) {
      this.schemeMq.addListener(onSchemeChange);
    }
  }
};