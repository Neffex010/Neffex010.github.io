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
      "Proyecto para negocio local": "Local business project", 
      "Agente Investigador TIC": "IT Research Agent", 
      "Investiga cualquier tema académico con búsqueda web en vivo: reportes en streaming y fuentes reales enlazadas.": "Researches any academic topic with live web search: streamed reports with real linked sources.",
      "Código": "Code", "Rol y tecnologías": "Role and technologies", "Proyecto individual": "Solo project", "Abrir la demo de EntrevistaLab (pestaña nueva)": "Open the EntrevistaLab demo (new tab)", "Abrir la demo de Net Tools Web (pestaña nueva)": "Open the Net Tools Web demo (new tab)", "Abrir la demo del Agente Investigador TIC (pestaña nueva)": "Open the IT Research Agent demo (new tab)", "Ver el código del Agente Investigador TIC en GitHub (pestaña nueva)": "View the IT Research Agent source code on GitHub (new tab)", 
      "Abrir la demo de Galactic Swarm (pestaña nueva)": "Open the Galactic Swarm demo (new tab)", "Ver el código de Galactic Swarm en GitHub (pestaña nueva)": "View the Galactic Swarm source code on GitHub (new tab)", "Ver el código de Net Tools Web en GitHub (pestaña nueva)": "View Net Tools Web source code on GitHub (new tab)",
      "Galactic Swarm, videojuego arcade hecho con Canvas 2D": "Galactic Swarm, arcade game built with Canvas 2D", "Shooter arcade con motor propio sin librerías externas, 10 niveles, jefe de 3 fases y audio procedural; dificultad adaptativa.": "Arcade shooter with a custom engine and no external libraries, 10 levels, a 3-phase boss, and procedural audio; adaptive difficulty.", "Net Tools Web — Herramientas para técnicos de redes": "Net Tools Web — Tools for network technicians", "Panel de Net Tools Web para inventario y diagnóstico de redes": "Net Tools Web panel for network inventory and diagnostics", "Inventario de redes, diagnóstico de enlace y planos; PWA sin conexión con 37 pruebas automatizadas.": "Network inventory, link diagnostics, and floor plans; offline PWA with 37 automated tests.", "Abrir la demo de Propina (pestaña nueva)": "Open the Propina demo (new tab)", "Ver el código de Propina en GitHub (pestaña nueva)": "View the Propina source code on GitHub (new tab)",
      "Calculadora de propinas PWA con reparto desigual, redondeo y recibo en PNG; funciona sin conexión.": "PWA tip calculator with uneven split, rounding, and PNG receipt; works offline.",
      "Portada del Agente Investigador con búsqueda web y fuentes enlazadas": "IT Research Agent cover with web search and linked sources", 
      "Egreso estimado · 2027": "Expected graduation · 2027", "Ingeniería en Tecnologías de la Información y Comunicaciones": "Information and Communications Technology Engineering", "Instituto Tecnológico de Pachuca": "Pachuca Institute of Technology", "AWS Academy — Cloud Foundations": "AWS Academy — Cloud Foundations", "17 de junio de 2026": "June 17, 2026", "Capacítate para el Empleo · Fundación Carlos Slim": "Capacítate para el Empleo · Carlos Slim Foundation", "Técnico en Programación": "Programming Technician", 
      "Ver insignia AWS": "View AWS badge", "Ver constancia": "View certificate", "Ver constancia (Finder, pestaña nueva)": "View certificate (Finder, new tab)",
      "Dic. de 2026 · Vence jun. de 2027": "Dec 2026 · Expires Jun 2027", "5 de septiembre de 2024 · Sin vencimiento": "September 5, 2024 · No expiration", "Ver credencial": "View credential", "Ver credencial (OpenAI AI Foundations, pestaña nueva)": "View credential (OpenAI AI Foundations, new tab)",
      "Fundamentos de programación, datos y desarrollo de aplicaciones.": "Foundations in programming, data, and application development.",
      "Desarrollo web y software": "Web & Software Development", "Infraestructura y redes": "Infrastructure & Networking", "IP · Subneteo · Router · Switch": "IP · Subnetting · Router · Switch", 
      "Backend, APIs y bases de datos": "Backend, APIs & Databases", "Fundamentos académicos": "Academic foundations", 
      
      "Estudios": "Education", "Certificaciones": "Certifications",
      "Correo": "Email", "Enviar un correo electrónico": "Send an email", "Contactar por WhatsApp al +52 771 776 1908 (pestaña nueva)": "Contact me on WhatsApp at +52 771 776 1908 (new tab)", "Ver perfil de LinkedIn (pestaña nueva)": "View LinkedIn profile (new tab)", "↑ Volver arriba": "↑ Back to top", "Abrir menú": "Open menu", "Cerrar menú": "Close menu", "Cambiar tema": "Toggle theme",
      "Saltar al contenido": "Skip to content", "GitHub (pestaña nueva)": "GitHub (new tab)",
      "Experiencia": "Experience",
      
      "EntrevistaLab — Simulador de entrevistas técnicas": "EntrevistaLab — Technical Interview Simulator",
      "Simula entrevistas para 15 perfiles en 9 sectores sin registro, evalúa cada respuesta y exporta un informe PDF.": "Simulates interviews for 15 profiles across 9 sectors with no sign-up, evaluates each answer, and exports a PDF report.",
      "Ver mi CV": "View my resume", "Ver mi CV (pestaña nueva)": "View my resume (new tab)",
      "Staff — Robotec y Hackatec": "Staff — Robotec and Hackatec", "2025 – 2026": "2025 - 2026", "Logística, registro y apoyo a participantes como parte del staff en Robotec 2026 y Hackatec 2025.": "Logistics, registration, and participant support as part of the staff at Robotec 2026 and Hackatec 2025.",
      "Enero – junio 2026": "January - June 2026",
      "Servicio social — Soporte técnico": "Social Service - Technical Support",
      "Instituto Tecnológico de Pachuca · Departamento de Sistemas": "Instituto Tecnológico de Pachuca · Systems Department",
      "Atención de primer y segundo nivel a usuarios administrativos y académicos; diagnóstico de red, mantenimiento de equipos e inventario TI.": "Tier 1 and 2 support for administrative and academic users; network diagnostics, equipment maintenance, and IT inventory.",
      "Remoto · 2026": "Remote · 2026",
      "Desarrollador frontend — Manualidades Lua": "Frontend Developer - Manualidades Lua",
      "Catálogo de crochet con React, Vite y Tailwind CSS; filtros por categoría y cotización por WhatsApp. Desplegado en Netlify.": "Crochet catalog built with React, Vite, and Tailwind CSS; category filters and WhatsApp quotes. Deployed on Netlify.",
      "Ver sitio": "View site", "Ver sitio (Manualidades Lua, pestaña nueva)": "View site (Manualidades Lua, new tab)",
      "¿Tienes una vacante o un proyecto en mente?": "Have a vacancy or a project in mind?", "Pachuca, Hidalgo, México · Disponible para empleo junior presencial a partir de mi egreso (2027)": "Pachuca, Hidalgo, Mexico · Available for on-site junior roles starting after graduation (2027)",
      "Interfaz de EntrevistaLab, simulador de entrevistas técnicas": "EntrevistaLab interface, technical interview simulator",
      "Ver insignia AWS (AWS Academy Cloud Foundations, pestaña nueva)": "View AWS badge (AWS Academy Cloud Foundations, new tab)",
      "Herramientas y despliegue": "Tools & Deployment", "Docker (uso personal)": "Docker (personal use)", "Español nativo": "Native Spanish", "Inglés B2": "English B2",
      "MySQL (formación)": "MySQL (coursework)", "PostgreSQL (formación)": "PostgreSQL (coursework)", "n8n (formación)": "n8n (coursework)", 
"Estudiante de Ingeniería en TIC. Construyo aplicaciones web, redes e IA aplicada.": "ICT Engineering student. I build web applications, networking, and applied AI.", "Título técnico": "Technical degree", "Soy Luis Enrique, estudiante de Ingeniería en TIC en el Instituto Tecnológico de Pachuca. Me gusta convertir ideas en aplicaciones que resuelvan problemas reales, desde la interfaz hasta el despliegue, y aprender construyendo proyectos propios.": "I'm Luis Enrique, an ICT Engineering student at Instituto Tecnológico de Pachuca. I enjoy turning ideas into applications that solve real problems, from interface to deployment, and learning by building my own projects.", "Enfoque": "Focus", "Me enfoco en desarrollo web full-stack (interfaz, API y despliegue), redes e infraestructura, e IA aplicada con APIs. Me gusta documentar y probar lo que hago.": "I focus on full-stack web development (interface, API, and deployment), networking and infrastructure, and applied AI with APIs. I like to document and test what I build.", "Fuera del código": "Beyond code", "Cine, series y anime": "Film, series, and anime", "Videojuegos": "Video games", "Minecraft y construcción voxel": "Minecraft and voxel building", "Música": "Music", "Más proyectos": "More projects", "Idiomas": "Languages", "Ver el código de EntrevistaLab en GitHub (pestaña nueva)": "View the EntrevistaLab source code on GitHub (new tab)", 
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
    // Los enlaces al CV (popover y contacto) abren la versión del idioma activo.
    document.querySelectorAll(".about-pop__link, .social__link--cv").forEach((cvLink) => {
      cvLink.setAttribute(
        "href",
        this.current === "en"
          ? "./cv/Luis-Enrique-Cabrera-Garcia-CV-EN.html"
          : "./cv/Luis-Enrique-Cabrera-Garcia-CV.html"
      );
    });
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
