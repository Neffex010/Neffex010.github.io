/* ============================================================
   PALETTE - buscador de comandos del portafolio (Ctrl+K / Cmd+K)
   ------------------------------------------------------------
   - Navega a secciones y proyectos, cambia tema/idioma y abre
     enlaces (CV, correo, GitHub, LinkedIn).
   - Dialogo modal nativo (<dialog>): foco atrapado y fondo inerte.
   - Textos propios en ES/EN segun document.documentElement.lang,
     sin tocar i18n.js ni los textos visibles del sitio.
   - Se puede abrir con Ctrl+K, Cmd+K, "/" o el boton de lupa
     (en movil, la entrada "Buscar" del menu).
   ============================================================ */
"use strict";

Portfolio.Palette = class {
  constructor() {
    this.utils = Portfolio.utils;
    this.trigger = null;
    this.menuItem = null;
    this.dialog = null;
    this.input = null;
    this.list = null;
    this.empty = null;
    this.items = [];
    this.filtered = [];
    this.activeIndex = 0;
    this.previousFocus = null;
    this.lang = "es";
  }

  /* ---------- Textos (ES / EN) ---------- */
  strings(lang) {
    const isEn = lang === "en";
    return {
      trigger: isEn ? "Open search (Ctrl+K)" : "Abrir buscador (Ctrl+K)",
      title: isEn ? "Portfolio search" : "Buscador del portafolio",
      inputLabel: isEn ? "Search the portfolio" : "Buscar en el portafolio",
      placeholder: isEn
        ? "Search sections, projects, or actions…"
        : "Buscar secciones, proyectos o acciones…",
      menu: isEn ? "Search" : "Buscar",
      results: isEn ? "Results" : "Resultados",
      kinds: {
        section: isEn ? "Section" : "Sección",
        project: isEn ? "Project" : "Proyecto",
        action: isEn ? "Action" : "Acción",
      },
      empty: (q) =>
        isEn
          ? `No results for “${q}”. Try “projects”, “theme”, or “contact”.`
          : `Sin resultados para «${q}». Prueba con «proyectos», «tema» o «contacto».`,
      navHint: isEn ? "navigate" : "navegar",
      openHint: isEn ? "open" : "abrir",
      closeHint: isEn ? "close" : "cerrar",
      themeToDark: isEn ? "Switch to dark theme" : "Cambiar a tema oscuro",
      themeToLight: isEn ? "Switch to light theme" : "Cambiar a tema claro",
      langToEs: isEn ? "Switch language to Spanish" : "Cambiar idioma a español",
      langToEn: isEn ? "Switch language to English" : "Cambiar idioma a inglés",
      cv: isEn ? "View my resume" : "Ver mi CV",
      email: isEn ? "Send email" : "Enviar correo",
    };
  }

  normalize(text) {
    return String(text)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  /* ---------- Entradas del buscador ---------- */
  buildItems() {
    const lang = this.lang;
    const en = lang === "en";
    const L = this.L;
    const items = [];

    const sections = [
      ["#inicio", "Inicio", "Home", "inicio home portada start"],
      ["#proyectos", "Proyectos", "Projects", "proyectos projects portafolio trabajo"],
      ["#experiencia", "Experiencia", "Experience", "experiencia experience trayectoria"],
      ["#formacion", "Formación", "Education", "formacion education estudios certificaciones"],
      ["#habilidades", "Habilidades", "Skills", "habilidades skills herramientas tecnologias"],
      ["#contacto", "Contacto", "Contact", "contacto contact email correo whatsapp"],
    ];
    sections.forEach(([hash, es, enLabel, keywords]) => {
      items.push({
        type: "section",
        label: en ? enLabel : es,
        keywords,
        hash,
      });
    });

    const projects = [
      ["#project-entrevistalab", "EntrevistaLab — Simulador de entrevistas técnicas", "EntrevistaLab — Technical Interview Simulator", "entrevista entrevistas interview ia ai simulador openai netlify pdf"],
      ["#project-net-tools", "Net Tools Web — Herramientas para técnicos de redes", "Net Tools Web — Network technician tools", "redes red network pwa inventario offline canvas"],
      ["#project-agent", "Agente Investigador TIC", "IT Research Agent", "agente investigador research ia ai python flask fuentes"],
      ["#project-galactic", "Galactic Swarm", "Galactic Swarm", "juego game canvas arcade shooter videojuego"],
    ];
    projects.forEach(([hash, es, enLabel, keywords]) => {
      items.push({
        type: "project",
        label: en ? enLabel : es,
        keywords,
        hash,
      });
    });

    const isDark = document.documentElement.dataset.theme === "dark";
    items.push({
      type: "action",
      label: isDark ? L.themeToLight : L.themeToDark,
      keywords: "tema theme dark light oscuro claro modo appearance",
      run: () => this.click("#theme-toggle"),
    });
    items.push({
      type: "action",
      label: en ? L.langToEs : L.langToEn,
      keywords: "idioma language english spanish ingles espanol traducir",
      run: () => this.click("#language-toggle"),
    });
    items.push({
      type: "action",
      label: L.cv,
      keywords: "cv curriculum resume vitae",
      href: en ? "./cv/Luis-Enrique-Cabrera-Garcia-CV-EN.html" : "./cv/Luis-Enrique-Cabrera-Garcia-CV.html",
      external: true,
    });
    items.push({
      type: "action",
      label: L.email,
      keywords: "correo email mail contacto contactar",
      href: "mailto:cabrera.luisenrique008@gmail.com",
    });
    items.push({
      type: "action",
      label: "GitHub",
      keywords: "github codigo code repositorios",
      href: "https://github.com/Neffex010",
      external: true,
    });
    items.push({
      type: "action",
      label: "LinkedIn",
      keywords: "linkedin perfil profesional",
      href: "https://www.linkedin.com/in/luis-enrique-cabrera-garcia-a66113326/",
      external: true,
    });

    return items.map((item) => ({
      ...item,
      haystack: this.normalize(
        `${item.label} ${item.keywords} ${L.kinds[item.type]}`
      ),
    }));
  }

  click(selector) {
    const el = document.querySelector(selector);
    if (el) el.click();
  }

  goTo(hash) {
    if (!hash || hash === "#") return;
    const nav = Portfolio.nav;
    if (nav && typeof nav.scrollToHash === "function") {
      nav.scrollToHash(hash);
    } else {
      const target = document.querySelector(hash);
      if (target) {
        const top =
          target.getBoundingClientRect().top + window.pageYOffset - 64;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
    if (window.location.hash !== hash) {
      try {
        history.pushState(null, "", hash);
      } catch (e) {
        /* file:// o restricciones del navegador: se ignora */
      }
    }
  }

  run(item) {
    if (!item) return;
    this.close();
    if (typeof item.run === "function") {
      item.run();
      return;
    }
    if (item.href) {
      const link = document.createElement("a");
      link.href = item.href;
      if (item.external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
    if (item.hash) this.goTo(item.hash);
  }

  /* ---------- Pintado de resultados ---------- */
  render() {
    const L = this.L;
    const tokens = this.normalize(this.input.value).trim().split(/\s+/).filter(Boolean);
    this.items = this.buildItems();
    this.filtered = tokens.length
      ? this.items.filter((item) =>
          tokens.every((token) => item.haystack.includes(token))
        )
      : this.items;

    this.list.textContent = "";
    if (!this.filtered.length) {
      this.list.hidden = true;
      this.empty.hidden = false;
      this.empty.textContent = L.empty(this.input.value.trim());
      this.input.removeAttribute("aria-activedescendant");
      this.input.setAttribute("aria-expanded", "false");
      this.activeIndex = 0;
      return;
    }

    this.list.hidden = false;
    this.empty.hidden = true;
    this.input.setAttribute("aria-expanded", "true");
    this.filtered.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "palette__item";
      li.id = `palette-opt-${index}`;
      li.setAttribute("role", "option");
      li.dataset.index = String(index);

      const kind = document.createElement("span");
      kind.className = "palette__kind";
      kind.textContent = L.kinds[item.type];

      const label = document.createElement("span");
      label.className = "palette__label";
      label.textContent = item.label;

      const arrow = document.createElement("span");
      arrow.className = "palette__arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent =
        item.type === "section" ? `#${item.hash.slice(1)}` : item.external ? "↗" : "↵";

      li.append(kind, label, arrow);
      this.list.appendChild(li);
    });

    this.activeIndex = 0;
    this.paintActive();
  }

  paintActive() {
    const options = this.list.children;
    for (let i = 0; i < options.length; i++) {
      const on = i === this.activeIndex;
      options[i].classList.toggle("is-active", on);
      options[i].setAttribute("aria-selected", String(on));
    }
    const active = options[this.activeIndex];
    if (active) {
      this.input.setAttribute("aria-activedescendant", active.id);
      active.scrollIntoView({ block: "nearest" });
    }
  }

  move(delta) {
    if (!this.filtered.length) return;
    const len = this.filtered.length;
    this.activeIndex = (this.activeIndex + delta + len) % len;
    this.paintActive();
  }

  /* ---------- Abrir / cerrar ---------- */
  syncLabels() {
    this.lang = document.documentElement.lang === "en" ? "en" : "es";
    this.L = this.strings(this.lang);
    const L = this.L;
    if (this.trigger) {
      this.trigger.setAttribute("aria-label", L.trigger);
      this.trigger.setAttribute("title", L.trigger);
    }
    if (this.menuItem) {
      this.menuItem.setAttribute("aria-label", L.trigger);
      const text = this.menuItem.querySelector(".nav__palette-text");
      if (text) text.textContent = L.menu;
    }
    if (!this.dialog) return;
    this.dialog.setAttribute("aria-label", L.title);
    this.input.setAttribute("aria-label", L.inputLabel);
    this.input.placeholder = L.placeholder;
    this.list.setAttribute("aria-label", L.results);
    const hint = (key) => {
      const el = this.dialog.querySelector(`[data-palette-hint="${key}"]`);
      if (el) el.textContent = L[key];
    };
    hint("navHint");
    hint("openHint");
    hint("closeHint");
    if (this.dialog.open) this.render();
  }

  open() {
    if (this.dialog.open) return;
    this.previousFocus = document.activeElement;
    if (Portfolio.nav && Portfolio.nav.smooth) Portfolio.nav.smooth.adopt();
    this.syncLabels();
    this.input.value = "";
    this.render();

    /* Compensa el ancho de la barra de scroll al bloquear el fondo */
    const gutter = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty(
      "--palette-gutter",
      gutter > 0 ? `${gutter}px` : "0px"
    );
    document.documentElement.classList.add("is-palette-open");
    if (typeof this.dialog.showModal === "function") this.dialog.showModal();
    else this.dialog.setAttribute("open", "");
    if (this.trigger) this.trigger.setAttribute("aria-expanded", "true");
    this.input.focus();
  }

  close() {
    if (!this.dialog.open) return;
    if (typeof this.dialog.close === "function") this.dialog.close();
    else {
      this.dialog.removeAttribute("open");
      this.onClosed();
    }
  }

  onClosed() {
    if (this.dialog.open) return;
    document.documentElement.classList.remove("is-palette-open");
    document.documentElement.style.removeProperty("--palette-gutter");
    if (this.trigger) this.trigger.setAttribute("aria-expanded", "false");
    const back = this.previousFocus;
    if (back && typeof back.focus === "function" && document.contains(back)) {
      back.focus({ preventScroll: true });
    } else if (this.trigger) {
      this.trigger.focus({ preventScroll: true });
    }
  }

  /* ---------- Construccion del DOM ---------- */
  build() {
    this.trigger = document.querySelector("#palette-trigger");

    /* Entrada "Buscar" dentro del menu movil (se inyecta, no pasa por i18n) */
    const menu = document.querySelector("#nav-menu");
    if (menu) {
      const li = document.createElement("li");
      li.className = "nav__palette-item";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav__palette-link";
      const text = document.createElement("span");
      text.className = "nav__palette-text";
      const kbd = document.createElement("kbd");
      kbd.textContent = "Ctrl K";
      kbd.setAttribute("aria-hidden", "true");
      btn.append(text, kbd);
      btn.addEventListener("click", () => {
        const nav = Portfolio.nav;
        if (nav && typeof nav.closeMenu === "function") nav.closeMenu();
        this.open();
      });
      li.appendChild(btn);
      menu.appendChild(li);
      this.menuItem = btn;
    }

    const dialog = document.createElement("dialog");
    dialog.className = "palette";
    dialog.id = "palette";
    dialog.setAttribute("data-native-scroll", "");
    dialog.innerHTML = `
      <div class="palette__panel">
        <div class="palette__search">
          <svg class="palette__search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
          </svg>
          <input class="palette__input" id="palette-input" type="text" role="combobox" aria-expanded="true"
            aria-controls="palette-list" aria-autocomplete="list" autocomplete="off" autocapitalize="off"
            spellcheck="false">
          <kbd class="palette__key" aria-hidden="true">esc</kbd>
        </div>
        <ul class="palette__list" id="palette-list" role="listbox"></ul>
        <p class="palette__empty" role="status" hidden></p>
        <div class="palette__foot" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> <span data-palette-hint="navHint"></span></span>
          <span><kbd>↵</kbd> <span data-palette-hint="openHint"></span></span>
          <span><kbd>esc</kbd> <span data-palette-hint="closeHint"></span></span>
        </div>
      </div>`;
    document.body.appendChild(dialog);

    this.dialog = dialog;
    this.input = dialog.querySelector("#palette-input");
    this.list = dialog.querySelector("#palette-list");
    this.empty = dialog.querySelector(".palette__empty");
    this.L = this.strings("es");
  }

  bind() {
    if (this.trigger) {
      this.trigger.addEventListener("click", () => this.open());
    }

    this.dialog.addEventListener("close", () => this.onClosed());
    this.dialog.addEventListener("click", (event) => {
      if (event.target === this.dialog) this.close();
    });

    this.input.addEventListener("input", () => this.render());
    this.input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        this.move(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        this.move(-1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        this.run(this.filtered[this.activeIndex]);
      } else if (event.key === "Escape") {
        event.preventDefault();
        this.close();
      }
    });

    this.list.addEventListener("pointermove", (event) => {
      const option = event.target.closest("[role='option']");
      if (!option) return;
      const index = Number(option.dataset.index);
      if (Number.isInteger(index) && index !== this.activeIndex) {
        this.activeIndex = index;
        this.paintActive();
      }
    });
    this.list.addEventListener("click", (event) => {
      const option = event.target.closest("[role='option']");
      if (!option) return;
      this.run(this.filtered[Number(option.dataset.index)]);
    });

    document.addEventListener("keydown", (event) => {
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && !event.altKey && key === "k") {
        event.preventDefault();
        if (this.dialog.open) this.close();
        else this.open();
        return;
      }
      if (this.dialog.open || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const target = event.target;
      const typing =
        target &&
        target.closest &&
        target.closest("input, textarea, select, [contenteditable='true']");
      if (key === "/" && !typing) {
        event.preventDefault();
        this.open();
      }
    });

    /* El boton de idioma cambia el lang global: refrescamos etiquetas */
    const langToggle = document.querySelector("#language-toggle");
    if (langToggle) langToggle.addEventListener("click", () => this.syncLabels());
  }

  init() {
    this.build();
    this.bind();
    this.syncLabels();
  }
};
