/* ============================================================
   NAV - menú, anclas, scroll-spy, header compacto,
   año del footer e imágenes rotas
   ============================================================ */
"use strict";

Portfolio.Nav = class {
  constructor() {
    this.utils = Portfolio.utils;
    const { $, $$ } = this.utils;
    this.body = document.body;
    this.header = $(".header");
    this.navToggle = $("#nav-toggle");
    this.navMenu = $("#nav-menu");
    this.yearEl = $("#year");
    this.navLinks = $$(".nav__link");
    this.spySections = $$("main section[id]");
    this.about = $(".nav__about");
    this.aboutToggle = $("#about-toggle");
    this.aboutPanel = $("#about-panel");
    this.desktopNav = window.matchMedia("(min-width: 900px)");
    this.hoverFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    this._aboutTimer = 0;
    this._aboutByHover = false;
    this._updateHeader = this.utils.rafThrottle(() => this.updateHeader());
  }

  openAbout(byHover = false) {
    if (!this.about || !this.aboutToggle) return;
    window.clearTimeout(this._aboutTimer);
    this._aboutByHover = byHover;
    this.about.classList.add("is-open");
    this.aboutToggle.setAttribute("aria-expanded", "true");
  }

  closeAbout(returnFocus = false) {
    if (!this.about || !this.aboutToggle) return;
    window.clearTimeout(this._aboutTimer);
    const wasOpen = this.about.classList.contains("is-open");
    this._aboutByHover = false;
    this.about.classList.remove("is-open");
    this.aboutToggle.setAttribute("aria-expanded", "false");
    if (returnFocus && wasOpen) this.aboutToggle.focus();
  }

  toggleAbout() {
    if (!this.about) return;
    if (this.about.classList.contains("is-open")) this.closeAbout();
    else this.openAbout();
  }

  setupAbout() {
    if (!this.about || !this.aboutToggle) return;
    const { about, aboutToggle, aboutPanel } = this;
    const canHover = () => this.desktopNav.matches && this.hoverFine.matches;

    aboutToggle.addEventListener("click", () => {
      // Si el panel ya se abrió por hover, el primer clic no lo cierra.
      if (this._aboutByHover && canHover()) {
        this._aboutByHover = false;
        return;
      }
      this.toggleAbout();
    });

    about.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse" || !canHover()) return;
      if (!about.classList.contains("is-open")) this.openAbout(true);
    });

    about.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "mouse" || !canHover()) return;
      window.clearTimeout(this._aboutTimer);
      this._aboutTimer = window.setTimeout(() => this.closeAbout(), 180);
    });

    document.addEventListener("pointerdown", (event) => {
      if (about.classList.contains("is-open") && !about.contains(event.target)) {
        this.closeAbout();
      }
    });

    document.addEventListener("click", (event) => {
      if (about.classList.contains("is-open") && !about.contains(event.target)) {
        this.closeAbout();
      }
    });

    document.addEventListener("focusin", (event) => {
      if (about.classList.contains("is-open") && !about.contains(event.target)) {
        this.closeAbout();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && about.classList.contains("is-open")) {
        this.closeAbout(true);
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        if (about.classList.contains("is-open")) this.closeAbout();
      },
      { passive: true }
    );

    if (aboutPanel) {
      aboutPanel.addEventListener("click", (event) => {
        if (!event.target.closest("a")) return;
        this.closeAbout();
        if (this.navMenu && this.navMenu.classList.contains("is-open")) {
          this.closeMenu();
        }
      });
    }

    if (this.desktopNav.addEventListener) {
      this.desktopNav.addEventListener("change", () => {
        this.closeAbout();
        this.closeMenu();
      });
    }
  }

  closeMenu() {
    this.closeAbout();
    if (this.navMenu) this.navMenu.classList.remove("is-open");
    this.body.classList.remove("menu-open");
    if (this.navToggle) {
      this.navToggle.setAttribute("aria-expanded", "false");
      this.navToggle.setAttribute("aria-label", Portfolio.language ? Portfolio.language.t("Abrir menú") : "Abrir menú");
    }
  }

  /* Desplaza a un hash respetando la altura del header. */
  scrollToHash(hash) {
    if (!hash || hash === "#") return;
    const target = this.utils.$(hash);
    if (!target) return;
    const offset = this.header ? this.header.offsetHeight : 64;
    const top =
      target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }

  /* Anclas: scroll nativo con compensación de header. */
  setupAnchors() {
    this.utils.$$('a[href^="#"]').forEach((link) => {
      // El skip link usa la navegación nativa para mover el foco al destino.
      if (link.classList.contains("skip-link")) return;
      link.addEventListener("click", (event) => {
        if (!link.hash || link.hash === "#") {
          event.preventDefault();
          return;
        }
        event.preventDefault();
        const target = this.utils.$(link.hash);
        if (!target) return;
        this.scrollToHash(link.hash);
        this.closeMenu();
        // Mantiene la URL en sincronía: enlace directo y botón atrás.
        if (window.location.hash !== link.hash) {
          try {
            history.pushState(null, "", link.hash);
          } catch (e) {
            /* file:// o restricciones del navegador: se ignora */
          }
        }
      });
    });
  }

  /* Atrás/adelante: el navegador cambia el hash pero no scrollea solo. */
  setupHistory() {
    window.addEventListener("popstate", () => {
      if (window.location.hash) this.scrollToHash(window.location.hash);
    });
  }

  setupMenu() {
    if (!this.navToggle || !this.navMenu) return;
    this.navToggle.addEventListener("click", () => {
      const open = !this.navMenu.classList.contains("is-open");
      this.navMenu.classList.toggle("is-open", open);
      this.body.classList.toggle("menu-open", open);
      this.navToggle.setAttribute("aria-expanded", String(open));
      this.navToggle.setAttribute(
        "aria-label",
        Portfolio.language ? Portfolio.language.t(open ? "Cerrar menú" : "Abrir menú") : (open ? "Cerrar menú" : "Abrir menú")
      );
    });
    document.addEventListener("click", (event) => {
      if (
        this.navMenu.classList.contains("is-open") &&
        !this.navMenu.contains(event.target) &&
        !this.navToggle.contains(event.target)
      ) {
        this.closeMenu();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.navMenu.classList.contains("is-open")) {
        this.closeMenu();
        this.navToggle.focus();
      }
    });
  }

  setActiveLink(id) {
    this.navLinks.forEach((l) => {
      const on = l.hash === `#${id}`;
      l.classList.toggle("is-active", on);
      if (on) l.setAttribute("aria-current", "true");
      else l.removeAttribute("aria-current");
    });
  }

  setupScrollSpy() {
    if (typeof IntersectionObserver !== "undefined" && this.spySections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) this.setActiveLink(entry.target.id);
          });
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      this.spySections.forEach((s) => spy.observe(s));
    } else if (this.spySections.length) {
      // Fallback: la última sección cuyo top pasa la mitad.
      const pick = () => {
        let id = this.spySections[0].id;
        this.spySections.forEach((s) => {
          if (s.getBoundingClientRect().top <= window.innerHeight * 0.5) {
            id = s.id;
          }
        });
        this.setActiveLink(id);
      };
      window.addEventListener("scroll", this.utils.rafThrottle(pick), {
        passive: true,
      });
      pick();
    }
  }

  updateHeader() {
    this.body.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  /* Imágenes faltantes → panel limpio, sin icono roto. */
  setupBrokenImages() {
    const mark = (img) => {
      img.classList.add("is-broken");
      const holder = img.closest(".project-card__img");
      if (holder) holder.classList.add("is-broken");
    };
    this.utils.$$("img").forEach((img) => {
      // Si ya falló antes de que corriera el JS (caché/red), el evento
      // "error" no vuelve a dispararse: se detecta por dimensiones.
      if (img.complete && img.naturalWidth === 0) mark(img);
      else img.addEventListener("error", () => mark(img), { once: true });
    });
  }

  init() {
    if (this.yearEl) this.yearEl.textContent = new Date().getFullYear();
    this.setupAnchors();
    this.setupHistory();
    this.setupMenu();
    this.setupAbout();
    this.setupScrollSpy();
    this.setupBrokenImages();
    window.addEventListener("scroll", this._updateHeader, { passive: true });
    this.updateHeader();
  }
};
