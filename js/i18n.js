/* ============================================================
   IDIOMA — contenido español/inglés con preferencia persistente.
   ============================================================ */
"use strict";

Portfolio.Language = class {
  constructor({ textSplit }) {
    this.textSplit = textSplit;
    this.button = document.querySelector("#language-toggle");
    this.translations = new Map(Object.entries({
      "Principal": "Main navigation", "Inicio": "Home", "Proyectos": "Projects", "Sobre mí": "About me", "Formación": "Education", "Formación y certificaciones": "Education & Certifications", "Habilidades": "Skills", "Contacto": "Contact", "Hablemos": "Let's talk",
      "Ver mis proyectos": "View my projects", 
      "Proyectos destacados": "Featured projects",
      "Proyecto para negocio local": "Local business project", "Proyecto personal · Redes y software": "Personal project · Networking & software",
      "Agente Investigador TIC": "IT Research Agent", 
      "Investiga temas TIC en fuentes web, contrasta hallazgos y genera reportes con referencias.": "Researches ICT topics using web sources, cross-checks findings, and generates reports with references.",
      "Código": "Code", "Tecnologías utilizadas": "Technologies used", "Abrir la demo de EntrevistaLab": "Open the EntrevistaLab demo", "Ver el código en GitHub": "View the source code on GitHub", "Abrir la demo de Manualidades Lua": "Open the Manualidades Lua demo", "Abrir la demo de Net Tools Web": "Open the Net Tools Web demo", "Abrir la demo del Agente Investigador TIC": "Open the IT Research Agent demo", "Ver el código del Agente Investigador TIC en GitHub": "View the IT Research Agent source code on GitHub", 
      "Abrir la demo de Galactic Swarm": "Open the Galactic Swarm demo", "Ver el código de Galactic Swarm en GitHub": "View the Galactic Swarm source code on GitHub", "Ver el código de Net Tools Web en GitHub": "View Net Tools Web source code on GitHub",
      "Otros proyectos": "Other projects", "Galactic Swarm, videojuego arcade hecho con Canvas 2D": "Galactic Swarm, arcade game built with Canvas 2D", "Shooter arcade sin librerías externas, con renderizado propio en Canvas 2D.": "Arcade shooter with no external libraries and custom Canvas 2D rendering.", "Colisiones AABB": "AABB collisions", "Net Tools Web — Herramientas para técnicos de redes": "Net Tools Web — Tools for network technicians", "Panel de Net Tools Web para inventario y diagnóstico de redes": "Net Tools Web panel for network inventory and diagnostics", "PWA para inventario de redes, pruebas de enlace y planos; funciona sin conexión.": "PWA for network inventory, link tests, and floor plans; works offline.", "Abrir la demo de Propina": "Open the Propina demo", "Ver el código de Propina en GitHub": "View the Propina source code on GitHub",
      "PWA para inventario de redes, pruebas de enlace y planos; funciona sin conexión.": "PWA for network inventory, link tests, and floor plans; works offline.", "Calculadora de propinas PWA con split desigual, redondeo y recibo en PNG; funciona sin conexión.": "PWA tip calculator with uneven split, rounding, and PNG receipt; works offline.",
      "Portada del Agente Investigador que busca y contrasta fuentes sobre temas TIC": "IT Research Agent cover showing its source research interface", 
      "Egreso estimado · 2027": "Expected graduation · 2027", "Ingeniería en Tecnologías de la Información y Comunicaciones": "Information and Communications Technology Engineering", "Instituto Tecnológico de Pachuca": "Pachuca Institute of Technology", "Insignia de formación": "Training badge", "AWS Academy — Cloud Foundations": "AWS Academy — Cloud Foundations", "17 de junio de 2026 · 26 horas": "June 17, 2026 · 26 hours", "Capacítate para el Empleo · Fundación Carlos Slim": "Capacítate para el Empleo · Carlos Slim Foundation", "Verificar constancia": "Verify certificate", "Titulado": "Graduate", "Técnico en Programación": "Programming Technician", 
      "Ver insignia AWS": "View AWS badge", "Ver constancia": "View certificate", "Verificar constancia Finder": "Verify Finder certificate",
      "Dic. de 2026 · Vence jun. de 2027": "Dec 2026 · Expires Jun 2027", "Ver credencial": "View credential", "Ver credencial OpenAI AI Foundations": "View OpenAI AI Foundations credential",
      "Fundamentos de programación, datos y desarrollo de aplicaciones.": "Foundations in programming, data, and application development.",
      "Desarrollo web y software": "Web & Software Development", "Infraestructura y redes": "Infrastructure & Networking", "Subneteo": "Subnetting", "IP · Subneteo · Router · Switch": "IP · Subnetting · Router · Switch", "Soporte y mantenimiento de PC": "Computer support & maintenance", 
      "Backend, APIs y bases de datos": "Backend, APIs & Databases", "Proyecto académico · Canvas": "Academic project · Canvas", "Herramientas": "Tools", "Fundamentos académicos": "Academic foundations", 
      "Ingeniería en TIC (ITP). Desarrollo software y aplicaciones web; me muevo entre frontend, redes e infraestructura, e integro IA cuando aporta.": "ICT Engineering (ITP). I build software and web applications; I work across frontend, networking, and infrastructure, and integrate AI where it helps.",
      "Estudios": "Education", "Certificaciones": "Certifications",
      "Caso de estudio": "Case study", "Problema": "Problem", "Mi aporte": "My contribution", "Practicar entrevistas técnicas con retroalimentación real es difícil sin un entrevistador; los estudiantes no suelen tener acceso a simulaciones guiadas.": "Practicing technical interviews with real feedback is hard without an interviewer; students rarely have access to guided simulations.",
      "Construí el flujo por etapas y conecté la generación de preguntas, la evaluación y el informe final.": "I built the multi-stage interview flow and connected question generation, evaluation, and the final report.",
      "Los técnicos necesitan consultar inventario y herramientas de diagnóstico durante el trabajo de campo, incluso sin conexión.": "Network technicians need inventory and diagnostic tools in the field, including when they are offline.", "Reuní el inventario de puntos y conexiones, las pruebas de enlace, los planos y las etiquetas QR en una aplicación.": "I brought outlet and connection inventory, link tests, floor plans, and QR labels together in one application.",
      "Investigar un tema TIC requiere consultar varias fuentes y organizar la información con referencias revisables.": "Researching an ICT topic requires consulting multiple sources and organizing information with verifiable references.", "Implementé el flujo que recibe una consulta, realiza búsqueda web y presenta un reporte con fuentes.": "I implemented the flow that accepts a question, searches the web, and presents a source-backed report.", 
      "Los técnicos necesitan consultar inventario y herramientas de diagnóstico durante el trabajo de campo, incluso sin conexión.": "Network technicians need inventory and diagnostic tools in the field, including when they are offline.",
      "Investigar un tema TIC requiere consultar varias fuentes y organizar la información con referencias revisables.": "Researching an ICT topic requires consulting multiple sources and organizing information with verifiable references.",
      "Correo": "Email", "Enviar un correo electrónico": "Send an email", "Enviar mensaje": "Send a message", "Contactar por WhatsApp al +52 771 776 1908": "Contact me on WhatsApp at +52 771 776 1908", "Ver perfil de LinkedIn": "View LinkedIn profile", "Todos los derechos reservados.": "All rights reserved.", "Luis Enrique Cabrera García. Todos los derechos reservados.": "Luis Enrique Cabrera García. All rights reserved.", "Volver arriba": "Back to top", "↑ Volver arriba": "↑ Back to top", "Abrir menú": "Open menu", "Cerrar menú": "Close menu", "Cambiar tema": "Toggle theme",
      "Saltar al contenido": "Skip to content",
      "Experiencia": "Experience",
      "Estudiante de Ingeniería en TIC. Desarrollo aplicaciones web y herramientas para problemas reales.": "ICT Engineering student. I build web applications and tools for real-world problems.",
      "Disponible para residencia profesional / becario TI · enero – junio 2027 (500 hrs, L–V) · Pachuca o remoto.": "Available for a professional residency / IT internship · January - June 2027 (500 hrs, Mon-Fri) · Pachuca or remote.",
      "Proyecto académico": "Academic project",
      "EntrevistaLab — Simulador de entrevistas técnicas": "EntrevistaLab — Technical Interview Simulator",
      "Genera preguntas por puesto, evalúa cada respuesta y exporta un informe PDF.": "Generates role-specific questions, evaluates each answer, and exports a PDF report.",
      "Ver mi CV": "View my resume", "Ver mi currículum en una pestaña nueva": "Open my resume in a new tab",
      "Apoyo como parte del staff en Robotec 2026 y Hackatec 2025.": "Supported Robotec 2026 and Hackatec 2025 as part of the staff.", "Staff — Robotec y Hackatec": "Staff — Robotec and Hackatec", "2025 – 2026": "2025 - 2026",
      "Enero – junio 2026": "January - June 2026",
      "Servicio social — Soporte técnico": "Social Service - Technical Support",
      "Instituto Tecnológico de Pachuca · Departamento de Sistemas": "Instituto Tecnológico de Pachuca · Systems Department",
      "Soporte técnico de primer y segundo nivel a usuarios administrativos y académicos; diagnóstico de red, mantenimiento de equipos e inventario TI.": "First- and second-level technical support for administrative and academic users; network diagnostics, equipment maintenance, and IT inventory.",
      "Remoto · 2026": "Remote · 2026",
      "Desarrollador frontend — Manualidades Lua": "Frontend Developer - Manualidades Lua",
      "Catálogo de crochet con React, Vite y Tailwind CSS; filtros por categoría y cotización por WhatsApp. Desplegado en Netlify.": "Crochet catalog built with React, Vite, and Tailwind CSS; category filters and WhatsApp quotes. Deployed on Netlify.",
      "Ver sitio": "View site",
      "¿Tienes una vacante o un proyecto en mente? Hablemos.": "Have a vacancy or a project in mind? Let's talk.",
      "Interfaz de EntrevistaLab, simulador de entrevistas técnicas": "EntrevistaLab interface, technical interview simulator",
      "Ver insignia AWS Academy Cloud Foundations": "View AWS Academy Cloud Foundations badge",
      "Habilidades y herramientas": "Skills & Tools", "Herramientas y despliegue": "Tools & Deployment", "Fundamentos académicos e idiomas": "Academic Foundations & Languages", "Docker (uso personal)": "Docker (personal use)", "Español nativo": "Native Spanish", "Inglés B2": "English B2",
      "MySQL (formación)": "MySQL (coursework)", "PostgreSQL (formación)": "PostgreSQL (coursework)", "n8n (formación)": "n8n (coursework)", "Crear un shooter arcade en el navegador sin librerías externas de juego.": "Building an arcade shooter in the browser without external game libraries.", "Programé el motor del juego, la detección de colisiones AABB propia y una dificultad que se adapta durante la partida.": "I programmed the game engine, custom AABB collision detection, and difficulty that adapts during play.", 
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
    document.querySelectorAll("[aria-label],[title],[placeholder]").forEach((el) => {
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
    document.querySelectorAll("[aria-label],[title],[placeholder]").forEach((el) => {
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
      else if (key === "description") el.content = this.current === "en" ? "Portfolio of Luis Enrique Cabrera García, ICT Engineering student. Software and web projects, databases, networking, and infrastructure, with applied AI in selected projects." : value;
      else if (key === "og:title" || key === "twitter:title") el.content = this.current === "en" ? "Luis Enrique Cabrera García — ICT Engineering & Software Development" : value;
      else if (key === "og:description" || key === "twitter:description") el.content = this.current === "en" ? "ICT Engineering student. I build software and web applications, with a background in data, networking, and infrastructure; I apply AI where useful." : value;
    });
    if (this.button) {
      this.button.textContent = this.current === "es" ? "EN" : "ES";
      this.button.lang = this.current === "es" ? "en" : "es";
      const label = this.current === "es" ? "Cambiar idioma a inglés" : "Switch language to Spanish";
      this.button.setAttribute("aria-label", label);
      this.button.title = label;
    }
  }
};
