/* ============================================================
   IDIOMA — contenido español/inglés con preferencia persistente.
   ============================================================ */
"use strict";

Portfolio.Language = class {
  constructor({ textSplit }) {
    this.textSplit = textSplit;
    this.button = document.querySelector("#language-toggle");
    this.translations = new Map(Object.entries({
      "Principal": "Main navigation", "Proyectos": "Projects", "Sobre mí": "About me", "Formación": "Education", "Formación y certificaciones": "Education & Certifications", "Habilidades": "Skills", "Contacto": "Contact", "Hablemos": "Let's talk",
      "Ver mis proyectos": "View my projects", 
      "Proyectos destacados": "Featured projects",
      "Proyecto para negocio local": "Local business project", 
      "Agente Investigador TIC": "IT Research Agent", 
      "Responde consultas TIC con búsqueda web y reportes con fuentes enlazadas.": "Answers ICT questions using web search and reports with linked sources.",
      "Código": "Code", "Tecnologías utilizadas": "Technologies used", "Abrir la demo de EntrevistaLab": "Open the EntrevistaLab demo", "Abrir la demo de Net Tools Web": "Open the Net Tools Web demo", "Abrir la demo del Agente Investigador TIC": "Open the IT Research Agent demo", "Ver el código del Agente Investigador TIC en GitHub": "View the IT Research Agent source code on GitHub", 
      "Abrir la demo de Galactic Swarm": "Open the Galactic Swarm demo", "Ver el código de Galactic Swarm en GitHub": "View the Galactic Swarm source code on GitHub", "Ver el código de Net Tools Web en GitHub": "View Net Tools Web source code on GitHub",
      "Galactic Swarm, videojuego arcade hecho con Canvas 2D": "Galactic Swarm, arcade game built with Canvas 2D", "Shooter arcade con motor propio y dificultad adaptativa.": "Arcade shooter with a custom engine and adaptive difficulty.", "Net Tools Web — Herramientas para técnicos de redes": "Net Tools Web — Tools for network technicians", "Panel de Net Tools Web para inventario y diagnóstico de redes": "Net Tools Web panel for network inventory and diagnostics", "Inventario de redes, pruebas de enlace y planos; funciona sin conexión.": "Network inventory, link tests, and floor plans; works offline.", "Abrir la demo de Propina": "Open the Propina demo", "Ver el código de Propina en GitHub": "View the Propina source code on GitHub",
      "Calculadora de propinas PWA con reparto desigual, redondeo y recibo en PNG; funciona sin conexión.": "PWA tip calculator with uneven split, rounding, and PNG receipt; works offline.",
      "Portada del Agente Investigador que busca y contrasta fuentes sobre temas TIC": "IT Research Agent cover showing its source research interface", 
      "Egreso estimado · 2027": "Expected graduation · 2027", "Ingeniería en Tecnologías de la Información y Comunicaciones": "Information and Communications Technology Engineering", "Instituto Tecnológico de Pachuca": "Pachuca Institute of Technology", "Insignia de formación": "Training badge", "AWS Academy — Cloud Foundations": "AWS Academy — Cloud Foundations", "17 de junio de 2026": "June 17, 2026", "Capacítate para el Empleo · Fundación Carlos Slim": "Capacítate para el Empleo · Carlos Slim Foundation", "Técnico en Programación": "Programming Technician", 
      "Ver insignia AWS": "View AWS badge", "Ver constancia": "View certificate", "Ver constancia (Finder)": "View certificate (Finder)",
      "Dic. de 2026 · Vence jun. de 2027": "Dec 2026 · Expires Jun 2027", "Ver credencial": "View credential", "Ver credencial (OpenAI AI Foundations)": "View credential (OpenAI AI Foundations)",
      "Fundamentos de programación, datos y desarrollo de aplicaciones.": "Foundations in programming, data, and application development.",
      "Desarrollo web y software": "Web & Software Development", "Infraestructura y redes": "Infrastructure & Networking", "IP · Subneteo · Router · Switch": "IP · Subnetting · Router · Switch", 
      "Backend, APIs y bases de datos": "Backend, APIs & Databases", "Fundamentos académicos": "Academic foundations", 
      
      "Estudios": "Education", "Certificaciones": "Certifications",
      "Caso de estudio": "Case study", "Problema": "Problem", "Mi aporte": "My contribution", "Pocos estudiantes tienen acceso a simulaciones de entrevistas técnicas con retroalimentación.": "Few students have access to technical interview simulations with feedback.",
      "Programé la interfaz, la integración con OpenAI y la exportación del informe en PDF.": "I built the interface, the OpenAI integration, and PDF report export.",
      "El trabajo de campo exige consultar inventario y diagnóstico lejos del escritorio y, a menudo, sin señal.": "Field work requires checking inventory and diagnostics away from the desk and, often, without a signal.", "Desarrollé la PWA completa: dibujo de planos, inventario de puntos, pruebas de enlace y etiquetas QR.": "I built the full PWA: floor-plan drawing, node inventory, link tests, and QR labels.",
      "Contrastar varias fuentes a mano lleva tiempo y deja referencias difíciles de verificar.": "Cross-checking multiple sources by hand takes time and leaves references hard to verify.", "Programé el flujo de consulta, búsqueda web y redacción del informe con citas.": "I built the query, web search, and citation-backed report generation flow.", 
      "Correo": "Email", "Enviar un correo electrónico": "Send an email", "Contactar por WhatsApp al +52 771 776 1908": "Contact me on WhatsApp at +52 771 776 1908", "Ver perfil de LinkedIn": "View LinkedIn profile", "Luis Enrique Cabrera García. Todos los derechos reservados.": "Luis Enrique Cabrera García. All rights reserved.", "↑ Volver arriba": "↑ Back to top", "Abrir menú": "Open menu", "Cerrar menú": "Close menu", "Cambiar tema": "Toggle theme",
      "Saltar al contenido": "Skip to content",
      "Experiencia": "Experience",
      
      "EntrevistaLab — Simulador de entrevistas técnicas": "EntrevistaLab — Technical Interview Simulator",
      "Genera preguntas por puesto, evalúa cada respuesta y exporta un informe PDF.": "Generates role-specific questions, evaluates each answer, and exports a PDF report.",
      "Ver mi CV": "View my resume", "Ver mi CV (pestaña nueva)": "View my resume (new tab)",
      "Staff — Robotec y Hackatec": "Staff — Robotec and Hackatec", "2025 – 2026": "2025 - 2026",
      "Enero – junio 2026": "January - June 2026",
      "Servicio social — Soporte técnico": "Social Service - Technical Support",
      "Instituto Tecnológico de Pachuca · Departamento de Sistemas": "Instituto Tecnológico de Pachuca · Systems Department",
      "Atención de primer y segundo nivel a usuarios administrativos y académicos; diagnóstico de red, mantenimiento de equipos e inventario TI.": "Tier 1 and 2 support for administrative and academic users; network diagnostics, equipment maintenance, and IT inventory.",
      "Remoto · 2026": "Remote · 2026",
      "Desarrollador frontend — Manualidades Lua": "Frontend Developer - Manualidades Lua",
      "Catálogo de crochet con React, Vite y Tailwind CSS; filtros por categoría y cotización por WhatsApp. Desplegado en Netlify.": "Crochet catalog built with React, Vite, and Tailwind CSS; category filters and WhatsApp quotes. Deployed on Netlify.",
      "Ver sitio": "View site", "Ver sitio (Manualidades Lua, pestaña nueva)": "View site (Manualidades Lua, new tab)",
      "¿Tienes una vacante o un proyecto en mente? Escríbeme por correo o WhatsApp.": "Have a vacancy or a project in mind? Email me or message me on WhatsApp.",
      "Interfaz de EntrevistaLab, simulador de entrevistas técnicas": "EntrevistaLab interface, technical interview simulator",
      "Ver insignia AWS (AWS Academy Cloud Foundations)": "View AWS badge (AWS Academy Cloud Foundations)",
      "Herramientas y despliegue": "Tools & Deployment", "Docker (uso personal)": "Docker (personal use)", "Español nativo": "Native Spanish", "Inglés B2": "English B2",
      "MySQL (formación)": "MySQL (coursework)", "PostgreSQL (formación)": "PostgreSQL (coursework)", "n8n (formación)": "n8n (coursework)", "Hacer un shooter completo en el navegador sin motores ni librerías externas: bucle, colisiones y dificultad desde cero.": "Building a complete browser shooter without engines or external libraries: loop, collisions, and difficulty from scratch.", "Programé el motor del juego, la detección de colisiones y una dificultad que se adapta durante la partida.": "I programmed the game engine, collision detection, and difficulty that adapts during play.", 
"Estudiante de Ingeniería en TIC. Construyo aplicaciones web, redes e IA aplicada.": "ICT Engineering student. I build web applications, networking, and applied AI.", "Desarrollo aplicaciones web completas: interfaz, API y despliegue. Me interesan las redes, la infraestructura y la IA aplicada a problemas reales.": "I build complete web applications: interface, API, and deployment. I'm interested in networking, infrastructure, and AI applied to real problems.", "IA aplicada · Web": "Applied AI · Web", "Redes · PWA": "Networking · PWA", "Investigación · IA": "Research · AI", "Juego · Arcade": "Game · Arcade", "Título técnico": "Technical degree", "Otro proyecto": "Another project", "Idiomas": "Languages", "Ver el código de EntrevistaLab en GitHub": "View the EntrevistaLab source code on GitHub", 
    }));
    this.attributes = ["aria-label", "title", "placeholder", "alt"];
    this.originalNodes = new Map();
    this.originalHeadings = new Map();
    this.originalAttrs = new WeakMap();
    this.originalMeta = new Map();
    this.current = "es";
  }

  t(es) { return this.current === "en" ? (this.translations.get(es) || es) : es; }

  init() {
    try { this.current = localStorage.getItem("portfolio-language") === "en" ? "en" : "es"; } catch (_) {}
    if (this.button) this.button.addEventListener("click", () => this.set(this.current === "es" ? "en" : "es"));
    this.capture();
    this.apply();
  }

  capture() {
    document.querySelectorAll(".section__title").forEach((el) => this.originalHeadings.set(el, el.textContent.trim()));
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest("script,style,svg,#language-toggle,.section__title")) continue;
      const original = node.nodeValue;
      if (this.translations.has(original.trim())) this.originalNodes.set(node, original);
    }
    document.querySelectorAll("[aria-label],[title],[placeholder],[alt]").forEach((el) => {
      const saved = {};
      this.attributes.forEach((attr) => { if (el.hasAttribute(attr)) saved[attr] = el.getAttribute(attr); });
      this.originalAttrs.set(el, saved);
    });
    ["title", "description", "og:title", "og:description", "og:locale", "twitter:title", "twitter:description"].forEach((key) => {
      const selector = key === "title" ? "title" : key === "description" ? 'meta[name="description"]' : key.startsWith("twitter:") ? `meta[name="${key}"]` : `meta[property="${key}"]`;
      const el = document.querySelector(selector);
      if (el) this.originalMeta.set(key, { el, value: key === "title" ? el.textContent : el.content });
    });
  }

  set(language) {
    this.current = language;
    try { localStorage.setItem("portfolio-language", language); } catch (_) {}
    this.apply();
    document.dispatchEvent(new CustomEvent("portfolio:languagechange", { detail: { language } }));
  }

  apply() {
    document.documentElement.lang = this.current;
    this.originalNodes.forEach((original, node) => {
      const source = original.trim();
      const translated = this.t(source);
      node.nodeValue = original.replace(source, translated);
    });
    this.originalHeadings.forEach((original, heading) => {
      const translated = this.t(original);
      if (heading.dataset.split) this.textSplit.refresh(heading, translated);
      else heading.textContent = translated;
    });
    document.querySelectorAll("[aria-label],[title],[placeholder],[alt]").forEach((el) => {
      const saved = this.originalAttrs.get(el);
      if (!saved) return;
      this.attributes.forEach((attr) => { if (saved[attr]) el.setAttribute(attr, this.t(saved[attr])); });
    });
    // El CV del popover "Sobre mí" abre la versión del idioma activo.
    const cvLink = document.querySelector(".about-pop__link");
    if (cvLink) {
      cvLink.setAttribute(
        "href",
        this.current === "en"
          ? "./cv/Luis-Enrique-Cabrera-Garcia-CV-EN.html"
          : "./cv/Luis-Enrique-Cabrera-Garcia-CV.html"
      );
    }
    this.originalMeta.forEach(({ el, value }, key) => {
      if (key === "og:locale") el.content = this.current === "en" ? "en_US" : value;
      else if (key === "title") el.textContent = this.current === "en" ? "Luis Enrique Cabrera García — ICT Engineering & Software Development" : value;
      else if (key === "description") el.content = this.current === "en" ? "Portfolio of Luis Enrique Cabrera García, ICT Engineering student. Software and web projects, applied AI, networking, and infrastructure." : value;
      else if (key === "og:title" || key === "twitter:title") el.content = this.current === "en" ? "Luis Enrique Cabrera García — ICT Engineering & Software Development" : value;
      else if (key === "og:description" || key === "twitter:description") el.content = this.current === "en" ? "ICT Engineering student. I build web applications, networking, and applied AI, with a foundation in data and infrastructure." : value;
    });
    if (this.button) {
      this.button.textContent = this.current === "es" ? "EN" : "ES";
      this.button.lang = this.current === "es" ? "en" : "es";
      const label = this.current === "es" ? "Cambiar idioma a inglés (EN)" : "Switch language to Spanish (ES)";
      this.button.setAttribute("aria-label", label);
      this.button.title = label;
    }
  }
};
