/* ============================================================
   VOXEL HERO - paralaje de puntero + micro-rebote (Minecraft)
   ------------------------------------------------------------
   - Puntero: la isla se desplaza unos px siguiendo el cursor
     (transform/opacity, sin layout) y la sombra dura va en
     sentido contrario. Desactivado en touch, sin hover y con
     reduced-motion.
   - Rebote: un "hop" corto al hover/focus de los CTAs del hero.
   - Part�culas: peque�os bloques voxel al click (desktop, sobrio).
   - Fondo: paralaje por scroll de isletas/bloques (translate,
     sin tocar su animaci�n de transform) y nubes fijas que
     reaccionan al progreso y la velocidad del scroll.
   ============================================================ */
"use strict";

Portfolio.Voxel = class {
  constructor() {
    this.utils = Portfolio.utils;
    this.config = Portfolio.config;
  }

  /* Paralaje de puntero: la isla sigue al cursor y la sombra lo contrario. */
  setupPointer(hero, voxel) {
    const RANGE_X = 10; // px max. de desplazamiento horizontal
    const RANGE_Y = 7;
    const SHADOW = 3; // px que se desplaza la sombra dura
    const { clamp } = this.utils;
    let tx = 0;
    let ty = 0;
    let queued = false;

    const apply = () => {
      queued = false;
      voxel.style.setProperty("--vx", tx.toFixed(1) + "px");
      voxel.style.setProperty("--vy", ty.toFixed(1) + "px");
      voxel.style.setProperty("--sx", (-tx / RANGE_X * SHADOW).toFixed(1) + "px");
      voxel.style.setProperty("--sy", (-ty / RANGE_Y * SHADOW).toFixed(1) + "px");
    };

    const requestApply = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(apply);
    };

    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      tx = clamp(nx, -1, 1) * RANGE_X;
      ty = clamp(ny, -1, 1) * RANGE_Y;
      requestApply();
    });

    const reset = () => {
      tx = 0;
      ty = 0;
      requestApply();
    };

    hero.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
  }

  /* Micro-rebote al hover/focus de los CTAs del hero. */
  setupHop(hero, voxel) {
    const ctas = this.utils.$$(".hero__actions .btn", hero);
    if (!ctas.length) return;
    let timer = 0;

    const hop = () => {
      voxel.classList.remove("is-hopping");
      void voxel.offsetWidth; // reinicia la animacion si se re-dispara
      voxel.classList.add("is-hopping");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => voxel.classList.remove("is-hopping"), 420);
    };

    ctas.forEach((btn) => {
      btn.addEventListener("pointerenter", hop);
      btn.addEventListener("focus", hop);
    });
  }

  /* Pequeños bloques voxel al hacer click (decorativo, sin ruido). */
  setupBurst(hero) {
    if (this.config.reducedMotion || !this.config.fine.matches) return;

    hero.addEventListener("click", (event) => {
      if (event.target.closest("a, button, input, textarea, select, label")) return;
      const host = hero.querySelector(".hero__voxel") || hero;
      const rect = host.getBoundingClientRect();
      const originX = rect.left + rect.width * 0.55;
      const originY = rect.top + rect.height * 0.62;
      const colors = ["var(--c-accent)", "var(--c-text)", "var(--c-surface)"];

      for (let i = 0; i < 5; i += 1) {
        const p = document.createElement("span");
        p.className = "voxel-particle";
        const size = 4 + (i % 3) * 2;
        const dx = (i - 2) * 12 + (i % 2 ? 6 : -4);
        const dy = -26 - i * 7;
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.left = originX + "px";
        p.style.top = originY + "px";
        p.style.background = colors[i % colors.length];
        p.style.setProperty("--dx", dx.toFixed(0) + "px");
        p.style.setProperty("--dy", dy.toFixed(0) + "px");
        document.body.appendChild(p);
        p.addEventListener("animationend", () => p.remove(), { once: true });
      }
    });
  }

  /* Fondo voxel: paralaje por scroll + deriva ligada a la velocidad. */
  setupBackgroundScroll() {
    if (this.config.reducedMotion) return;
    const { $$, clamp } = this.utils;
    const decor = $$(".voxel-decor").map((el, i) => {
      const depth = parseFloat(el.dataset.depth) || 0.06;
      return {
        el,
        depth,
        max: clamp(depth * 650, 30, 72),
        dir: i % 2 ? 1 : -1,
        cur: 0,
      };
    });
    const clouds = $$(".voxel-sky__cloud").map((el, i) => ({
      el,
      dir: i === 0 ? 1 : -1,
      x: 0,
      y: 0,
    }));
    if (!decor.length && !clouds.length) return;

    if (Portfolio.willChangeObserver) {
      decor.concat(clouds).forEach((it) =>
        Portfolio.willChangeObserver.observe(it.el)
      );
    }

    const html = document.documentElement;
    let lastY = window.scrollY;
    let vel = 0;
    let first = true;

    Portfolio.ticker.add((dt) => {
      if (this.config.reducedMotion) return;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const maxScroll = Math.max(1, html.scrollHeight - vh);
      const p = clamp(y / maxScroll, 0, 1);
      const step = Math.max(dt, 0.001);
      const rawVel = clamp((y - lastY) / step, -2400, 2400);
      vel += (rawVel - vel) * (1 - Math.exp(-6 * dt));
      lastY = y;
      const sway = clamp(vel * 0.008, -8, 8);
      const k = 1 - Math.exp(-7 * dt);

      // Lectura primero: posición base sin el translate ya aplicado.
      const decorTargets = decor.map((it) => {
        const r = it.el.getBoundingClientRect();
        if (!r.width || !r.height) return null;
        const baseCenter = r.top - it.cur + r.height / 2;
        return clamp((vh / 2 - baseCenter) * it.depth, -it.max, it.max);
      });

      decor.forEach((it, i) => {
        const target = decorTargets[i];
        if (target === null) return;
        if (first) it.cur = target;
        else it.cur += (target - it.cur) * k;
        const dx = sway * it.dir;
        it.el.style.translate =
          dx.toFixed(2) + "px " + it.cur.toFixed(2) + "px";
      });

      const span = window.innerWidth < 900 ? 0.55 : 1;
      clouds.forEach((it) => {
        const tx = p * 84 * it.dir * span + sway * it.dir * 0.6;
        const ty = p * -34 * it.dir * span;
        if (first) {
          it.x = tx;
          it.y = ty;
        } else {
          const kc = 1 - Math.exp(-5 * dt);
          it.x += (tx - it.x) * kc;
          it.y += (ty - it.y) * kc;
        }
        it.el.style.translate = it.x.toFixed(2) + "px " + it.y.toFixed(2) + "px";
      });
      first = false;
    });
  }

  init() {
    const hero = this.utils.$(".hero");
    const voxel = this.utils.$(".hero__voxel");
    this.setupBackgroundScroll();

    if (!hero || !voxel) return;

    // Paralaje de puntero solo en desktop real con mouse (no touch).
    const canPointer =
      this.config.desktop.matches &&
      this.config.fine.matches &&
      !this.config.reducedMotion;

    if (canPointer) this.setupPointer(hero, voxel);
    this.setupHop(hero, voxel);
    this.setupBurst(hero);
  }
};
