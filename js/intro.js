/* ============================================================
   INTRO - entrada del hero
   ------------------------------------------------------------
   Divide el título y marca la carga del body cuando está
   permitida la animación. El contenido aparece sin pantalla de carga.
   ============================================================ */
"use strict";

Portfolio.Intro = class {
  constructor({ textSplit }) {
    this.utils = Portfolio.utils;
    this.textSplit = textSplit;
    this.body = document.body;
    this.heroTitle = this.utils.$(".hero__title");
  }

  heroIntro() {
    if (this.heroTitle) this.textSplit.split(this.heroTitle);
  }

  init() {
    this.body.classList.add("is-loaded");
    this.heroIntro();
  }
};
