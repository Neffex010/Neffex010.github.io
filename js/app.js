/* ============================================================
   APP — bootstrap: instancia y conecta todos los módulos POO.
   ------------------------------------------------------------
   Orden de carga en index.html (scripts clásicos, sin módulos
   ES para funcionar también vía file://):

   core → theme → smooth → nav → split → reveal →
   motion → cursor → tilt → voxel → progress → timeline → intro →
   i18n → palette → app

   Cada clase define un único init(); esta clase solo las
   instancia en el orden correcto según sus dependencias.
   ============================================================ */
"use strict";

Portfolio.App = class {
  init() {
    const { reducedMotion, desktop, fine } = Portfolio.config;

    // Tema (clasificado primero: resuelve dataset.theme + aria-pressed).
    const theme = new Portfolio.Theme();
    theme.init();

    // Scroll nativo (menos fricción y menos animación ligada al scroll).
    const smooth = null;
    Portfolio.smooth = smooth;

    const nav = new Portfolio.Nav({ smooth });
    nav.init();
    Portfolio.nav = nav;

    // TextSplit es compartido por Reveal (títulos de sección) e
    // Intro (título del hero).
    const textSplit = new Portfolio.TextSplit();
    Portfolio.textSplit = textSplit;
    const language = new Portfolio.Language({ textSplit });
    language.init();
    Portfolio.language = language;

    const reveal = new Portfolio.Reveal({ textSplit });
    reveal.init();

    const motion = new Portfolio.Motion({ smooth });
    motion.init();

    const cursor = new Portfolio.Cursor();
    cursor.init();

    const tilt = new Portfolio.Tilt();
    tilt.init();

    const voxel = new Portfolio.Voxel();
    voxel.init();

    const progress = new Portfolio.ScrollProgress();
    progress.init();

    const timeline = new Portfolio.Timeline();
    timeline.init();

    const intro = new Portfolio.Intro({ textSplit });
    intro.init();

    const palette = new Portfolio.Palette();
    palette.init();
    Portfolio.palette = palette;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const app = new Portfolio.App();
  app.init();
});
