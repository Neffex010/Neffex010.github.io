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
      "Pachuca · Remoto e híbrido": "Pachuca · Remote and hybrid", "Desarrollo soluciones web e integro inteligencia artificial para resolver necesidades reales.": "I build web solutions and integrate artificial intelligence to solve real needs.", "Desarrollo web · IA aplicada": "Web development · Applied AI", "Ver mis proyectos": "View my projects", "Desliza": "Scroll", "Bajar a Proyectos": "Scroll to Projects",
      "Estudiante de Ingeniería en TIC. Desarrollo software y aplicaciones web, con formación en redes e infraestructura.": "ICT Engineering student. I build software and web applications, with a background in networking and infrastructure.", "Software · Web · Redes · Infraestructura": "Software · Web · Networking · Infrastructure", "Proyectos destacados": "Featured projects",
      "Proyecto académico · IA": "Academic project · AI", "Proyecto para negocio local": "Local business project", "Proyecto personal · PWA": "Personal project · PWA", "Proyecto académico · IA multimodal": "Academic project · Multimodal AI", "Proyecto académico · IA aplicada": "Academic project · Applied AI", "Proyecto personal · Redes y software": "Personal project · Networking & software",
      "EntrevistaLab — Simulador de entrevistas con IA": "EntrevistaLab — AI Interview Simulator", "Prototipo funcional para un taller de investigación: genera preguntas según el puesto, evalúa las respuestas con IA y exporta un informe PDF.": "A functional prototype for a research workshop: generates role-specific questions, evaluates answers with AI, and exports a PDF report.",
      "Simula entrevistas: genera preguntas por puesto, evalúa respuestas con IA y exporta informes PDF.": "Simulates interviews: generates role-specific questions, evaluates answers with AI, and exports PDF reports.",
      "Manualidades Lua — Catálogo de productos": "Manualidades Lua — Product Catalog", "Catálogo para un negocio local de crochet, desarrollado con apoyo de agentes de IA. Incluye cuatro categorías, filtros y cotización por WhatsApp con el producto seleccionado.": "A catalog for a local crochet business, built with support from AI agents. It includes four categories, filters, and WhatsApp quotes for selected products.",
      "Herramientas para técnicos de redes: inventario de puntos, conexiones, pruebas de enlaces, etiquetas QR, calculadoras y planos. Funciona sin conexión y conserva los datos en el navegador.": "Tools for network technicians: outlet and connection inventory, link tests, QR labels, calculators, and floor plans. Works offline and stores data in the browser.",
      "Traductor Inteligente Multimodal": "Multimodal AI Translator", "Traduce entre español e inglés por chat, audio e imágenes; también procesa documentos y conserva el contexto de la conversación.": "Translates between Spanish and English through chat, audio, and images. It also processes documents and keeps conversation context.",
      "Traduce entre español e inglés mediante texto, audio e imágenes, y procesa documentos con IA.": "Translates between Spanish and English through text, audio, and images, and processes documents with AI.",
      "Agente Investigador TIC": "IT Research Agent", "Analiza consultas de tecnología, busca fuentes en línea, contrasta hallazgos y organiza la información en reportes con referencias.": "Researches technology questions, finds online sources, cross-checks findings, and organizes information into reports with references.",
      "Investiga temas TIC en fuentes web, contrasta hallazgos y genera reportes con referencias.": "Researches ICT topics using web sources, cross-checks findings, and generates reports with references.",
      "Prompt Hub — Explorador de prompts": "Prompt Hub — Prompt Explorer", "Explorador de más de 2,700 prompts open source con filtros, variables editables, favoritos y enlaces para probarlos en ChatGPT o Claude.": "Explore more than 2,700 open-source prompts with filters, editable variables, favorites, and links to try them in ChatGPT or Claude.",
      "Explora más de 2,700 prompts con filtros, variables editables y favoritos.": "Explore more than 2,700 prompts with filters, editable variables, and favorites.",
      "Código": "Code", "Tecnologías utilizadas": "Technologies used", "Abrir la demo de EntrevistaLab": "Open the EntrevistaLab demo", "Ver el código en GitHub": "View the source code on GitHub", "Abrir la demo de Manualidades Lua": "Open the Manualidades Lua demo", "Abrir la demo de Net Tools Web": "Open the Net Tools Web demo", "Abrir la demo del Traductor Inteligente Multimodal": "Open the Multimodal AI Translator demo", "Ver el código del Traductor Inteligente Multimodal en GitHub": "View the Multimodal AI Translator source code on GitHub", "Abrir la demo del Agente Investigador TIC": "Open the IT Research Agent demo", "Ver el código del Agente Investigador TIC en GitHub": "View the IT Research Agent source code on GitHub", "Abrir la demo de Prompt Hub": "Open the Prompt Hub demo", "Ver el código de Prompt Hub en GitHub": "View the Prompt Hub source code on GitHub",
      "Abrir la demo de Galactic Swarm": "Open the Galactic Swarm demo", "Ver el código de Galactic Swarm en GitHub": "View the Galactic Swarm source code on GitHub", "Abrir la demo de Clima Global": "Open the Global Weather demo", "Ver el código de Clima Global en GitHub": "View the Global Weather source code on GitHub", "Abrir la demo del Generador QR": "Open the QR Generator demo", "Ver el código del Generador QR": "View the QR Generator source code", "Ver el código de Manualidades Lua en GitHub": "View Manualidades Lua source code on GitHub", "Ver el código de Net Tools Web en GitHub": "View Net Tools Web source code on GitHub",
      "Otros proyectos": "Other projects", "Proyecto personal · Juego Canvas": "Personal project · Canvas game", "Galactic Swarm, videojuego arcade hecho con Canvas 2D": "Galactic Swarm, arcade game built with Canvas 2D", "Shooter arcade sin librerías externas, con renderizado propio en Canvas 2D.": "Arcade shooter with no external libraries and custom Canvas 2D rendering.", "Colisiones AABB": "AABB collisions", "Net Tools Web — Herramientas para técnicos de redes": "Net Tools Web — Tools for network technicians", "Panel de Net Tools Web para inventario y diagnóstico de redes": "Net Tools Web panel for network inventory and diagnostics", "PWA para inventario de redes, pruebas de enlace y planos; funciona sin conexión.": "PWA for network inventory, link tests, and floor plans; works offline.", "Traductor Inteligente Multimodal": "Multimodal AI Translator", "Proyecto académico que traduce entre español e inglés mediante texto, audio e imágenes, y procesa documentos con IA.": "Academic project that translates between Spanish and English using text, audio, and images, and processes documents with AI.", "PWA personal para explorar más de 2,700 prompts con filtros, variables editables y favoritos.": "Personal PWA for exploring over 2,700 prompts with filters, editable variables, and favorites.", "Shooter arcade en Canvas 2D con colisiones AABB propias y dificultad adaptativa, sin librerías externas.": "A Canvas 2D arcade shooter with custom AABB collision detection and adaptive difficulty, built without external libraries.", "Pronóstico a 7 días e histórico del clima, con gráficos y exportación de datos. JavaScript · Vite · Open-Meteo API · Canvas 2D.": "7-day forecast and historical weather with charts and data export. JavaScript · Vite · Open-Meteo API · Canvas 2D.", "Crea, personaliza, escanea y descarga códigos QR; guarda el historial en el navegador.": "Create, customize, scan, and download QR codes; history is saved in the browser.", "Abrir la demo de Propina": "Open the Propina demo", "Ver el código de Propina en GitHub": "View the Propina source code on GitHub",
      "Demo de catálogo de crochet con filtros por categoría y cotización por WhatsApp.": "Crochet catalog demo with category filters and WhatsApp quote requests.", "PWA para inventario de redes, pruebas de enlace y planos; funciona sin conexión.": "PWA for network inventory, link tests, and floor plans; works offline.", "Calculadora de propinas PWA con split desigual, redondeo y recibo en PNG; funciona sin conexión.": "PWA tip calculator with uneven split, rounding, and PNG receipt; works offline.",
      "Estudio Ingeniería en TIC en el Instituto Tecnológico de Pachuca. Me interesa el desarrollo de software y aplicaciones web, y tengo formación en bases de datos, redes, infraestructura y soporte técnico. En algunos proyectos integro IA como una herramienta más.": "I study ICT Engineering at Instituto Tecnológico de Pachuca. I am interested in software development and web applications, with a background in databases, networking, infrastructure, and technical support. I integrate AI as one tool in some projects.",
      "Interfaz de EntrevistaLab, simulador de entrevistas técnicas con IA": "EntrevistaLab interface, an AI technical interview simulator", "Catálogo web de Manualidades Lua con productos de crochet por categoría": "Manualidades Lua web catalog with crochet products by category", "Dashboard de Net Tools Web, PWA para diagnóstico e inventario de redes": "Net Tools Web dashboard, a PWA for network diagnostics and inventory", "Interfaz del Traductor Inteligente Multimodal para texto, audio, documentos e imágenes": "Multimodal AI Translator interface for text, audio, documents, and images", "Portada del Agente Investigador que busca y contrasta fuentes sobre temas TIC": "IT Research Agent cover showing its source research interface", "Portada gráfica de Prompt Hub, explorador open source de prompts": "Prompt Hub cover, an open-source prompt explorer", "Retrato de Luis Enrique Cabrera García": "Portrait of Luis Enrique Cabrera García",
      "Egreso estimado · 2027": "Expected graduation · 2027", "Ingeniería en Tecnologías de la Información y Comunicaciones": "Information and Communications Technology Engineering", "Instituto Tecnológico de Pachuca": "Pachuca Institute of Technology", "Enfoque en desarrollo de software, redes e infraestructura en la nube.": "Focus on software development, networking, and cloud infrastructure.", "Insignia de formación": "Training badge", "AWS Academy — Cloud Foundations": "AWS Academy — Cloud Foundations", "Curso AWS Academy Cloud Foundations completado; insignia de formación emitida por Amazon Web Services.": "Completed AWS Academy Cloud Foundations; training badge issued by Amazon Web Services.", "17 de junio de 2026 · 26 horas": "June 17, 2026 · 26 hours", "Capacítate para el Empleo · Fundación Carlos Slim": "Capacítate para el Empleo · Carlos Slim Foundation", "Curso completado y aprobado.": "Course completed and passed.", "Verificar constancia": "Verify certificate", "Titulado": "Graduate", "Técnico en Programación": "Programming Technician", "Bases de programación, bases de datos y desarrollo de aplicaciones.": "Programming fundamentals, databases, and application development.",
      "Ver insignia AWS": "View AWS badge", "Enlace de insignia AWS pendiente de agregar": "AWS badge link to be added", "Añade aquí el enlace público de tu insignia AWS": "Add your public AWS badge link here", "Ver constancia": "View certificate", "Verificar constancia Finder": "Verify Finder certificate",
      "Dic. de 2026 · Vence jun. de 2027": "Dec 2026 · Expires Jun 2027", "Credencial de fundamentos de IA. ID: 203260183.": "AI foundations credential. ID: 203260183.", "Ver credencial": "View credential", "Ver credencial OpenAI AI Foundations": "View OpenAI AI Foundations credential",
      "Enfoque en software, redes e infraestructura en la nube.": "Focus on software, networking, and cloud infrastructure.", "Curso completado; insignia de formación emitida por AWS.": "Course completed; training badge issued by AWS.", "Fundamentos de programación, datos y desarrollo de aplicaciones.": "Foundations in programming, data, and application development.",
      "Desarrollo web y software": "Web & Software Development", "Programación modular y POO": "Modular programming & OOP", "Bases de datos e IA aplicada": "Databases & Applied AI", "Diseño de prompts": "Prompt design", "Agentes de búsqueda": "Research agents", "Infraestructura y redes": "Infrastructure & Networking", "Subneteo": "Subnetting", "IP · Subneteo · Router · Switch": "IP · Subnetting · Router · Switch", "Soporte y mantenimiento de PC": "Computer support & maintenance", "Herramientas y flujo de trabajo": "Tools & Workflow", "Despliegue: Pages · Netlify · Vercel": "Deployment: Pages · Netlify · Vercel", "Idiomas": "Languages", "Español nativo · Inglés B2": "Native Spanish · English B2",
      "Backend, APIs y bases de datos": "Backend, APIs & Databases", "IA aplicada": "Applied AI", "Proyecto académico · Canvas": "Academic project · Canvas", "Proyectos:": "Projects:", "Proyecto:": "Project:", "Experiencia:": "Experience:", "Formación:": "Coursework:", "conocimientos académicos de MySQL y PostgreSQL.": "academic knowledge of MySQL and PostgreSQL.", "servicio social en Sistemas ·": "IT Systems social service ·", "Herramientas": "Tools", "Git / GitHub · Docker · n8n · Postman · Figma · GitHub Pages · Netlify · Vercel": "Git / GitHub · Docker · n8n · Postman · Figma · GitHub Pages · Netlify · Vercel", "Fundamentos académicos": "Academic foundations", "C# / .NET · Java · programación orientada a objetos": "C# / .NET · Java · object-oriented programming", "Generador QR": "QR Generator",
      "Estudios": "Education", "Certificaciones": "Certifications",
      "Caso de estudio": "Case study", "Problema": "Problem", "Solución": "Solution", "Arquitectura": "Architecture", "Métricas": "Metrics", "Mi aporte": "My contribution", "Decisión técnica": "Technical decision", "Alcance": "Scope", "Revisión": "Review", "Implementación": "Implementation",
      "Practicar entrevistas técnicas con retroalimentación real es difícil sin un entrevistador; los estudiantes no suelen tener acceso a simulaciones guiadas.": "Practicing technical interviews with real feedback is hard without an interviewer; students rarely have access to guided simulations.",
      "Simulador con 15 perfiles en 9 sectores que genera preguntas, evalúa respuestas con IA (1–5) y entrega un informe por etapa.": "Simulator with 15 profiles across 9 industries that generates questions, scores answers with AI (1–5), and delivers a report by stage.",
      "Frontend estático con llamadas a OpenAI; demo con backend serverless desplegada en Netlify.": "Static frontend calling OpenAI; a demo with a serverless backend is deployed on Netlify.",
      "15 perfiles · 9 sectores · modos de 6 y 12 preguntas · 3 etapas · informe final con promedio.": "15 profiles · 9 industries · 6- and 12-question modes · 3 stages · final report with average score.",
      "Construí el flujo por etapas y conecté la generación de preguntas, la evaluación y el informe final.": "I built the multi-stage interview flow and connected question generation, evaluation, and the final report.",
      "Los técnicos necesitan consultar inventario y herramientas de diagnóstico durante el trabajo de campo, incluso sin conexión.": "Network technicians need inventory and diagnostic tools in the field, including when they are offline.", "Reuní el inventario de puntos y conexiones, las pruebas de enlace, los planos y las etiquetas QR en una aplicación.": "I brought outlet and connection inventory, link tests, floor plans, and QR labels together in one application.", "La planteé como PWA disponible sin conexión y utilicé Canvas 2D para trabajar con planos desde la web.": "I designed it as an offline-capable PWA and used Canvas 2D to work with floor plans in the browser.", "Inventario · pruebas de enlace · planos · etiquetas QR · uso sin conexión.": "Inventory · link tests · floor plans · QR labels · offline use.",
      "Investigar un tema TIC requiere consultar varias fuentes y organizar la información con referencias revisables.": "Researching an ICT topic requires consulting multiple sources and organizing information with verifiable references.", "Implementé el flujo que recibe una consulta, realiza búsqueda web y presenta un reporte con fuentes.": "I implemented the flow that accepts a question, searches the web, and presents a source-backed report.", "Backend en Python y Flask, integración con OpenAI y Web Search, desplegado en Vercel.": "Python and Flask backend with OpenAI and Web Search integration, deployed on Vercel.", "El reporte incluye referencias para que la persona pueda revisar las fuentes consultadas.": "The report includes references so readers can review the sources consulted.",
      "Desarrollé un juego arcade en JavaScript y Canvas 2D, sin librerías externas.": "I built an arcade game in JavaScript and Canvas 2D without external libraries.", "Programé detección de colisiones AABB propia y una dificultad que se adapta durante la partida.": "I implemented custom AABB collision detection and difficulty that adapts during play.", "Construí las mecánicas principales directamente sobre Canvas 2D para controlar el renderizado y la lógica del juego.": "I built the core mechanics directly on Canvas 2D to control rendering and game logic.", "Renderizado Canvas 2D · colisiones AABB · dificultad adaptativa · sin librerías de juego.": "Canvas 2D rendering · AABB collisions · adaptive difficulty · no game libraries.",
      "Los técnicos necesitan consultar inventario y herramientas de diagnóstico durante el trabajo de campo, incluso sin conexión.": "Network technicians need inventory and diagnostic tools in the field, including when they are offline.",
      "Investigar un tema TIC requiere consultar varias fuentes y organizar la información con referencias revisables.": "Researching an ICT topic requires consulting multiple sources and organizing information with verifiable references.",
      "Desarrollé un juego arcade en JavaScript y Canvas 2D, sin librerías externas.": "I built an arcade game in JavaScript and Canvas 2D without external libraries.",
      "Encontrar prompts útiles implica buscar entre repositorios dispersos y adaptar variables manualmente.": "Finding useful prompts means searching across scattered repositories and adapting variables by hand.",
      "Explorador que consume una API de prompts con filtros, variables editables, favoritos e instalación como PWA.": "Explorer that consumes a prompts API with filters, editable variables, favorites, and PWA installation.",
      "PWA en JavaScript con LocalStorage para favoritos y caché offline; sin backend propio.": "JavaScript PWA using LocalStorage for favorites and offline caching; no custom backend.",
      "2,700+ prompts · filtros por categoría · variables editables · favoritos · modo offline.": "2,700+ prompts · category filters · editable variables · favorites · offline mode.",
      "¿Tienes un proyecto o propuesta? Escríbeme.": "Have a project or opportunity in mind? Get in touch.", "Formulario de contacto": "Contact form", "Nombre": "Name", "Tu nombre": "Your name", "Mensaje": "Message", "Escribe tu mensaje…": "Write your message…", "Preparar correo": "Compose email", "Correo": "Email", "Enviar un correo electrónico": "Send an email", "Enviar mensaje": "Send a message", "Contactar por WhatsApp al +52 771 776 1908": "Contact me on WhatsApp at +52 771 776 1908", "Ver perfil de LinkedIn": "View LinkedIn profile", "Todos los derechos reservados.": "All rights reserved.", "Luis Enrique Cabrera García. Todos los derechos reservados.": "Luis Enrique Cabrera García. All rights reserved.", "Volver arriba": "Back to top", "↑ Volver arriba": "↑ Back to top", "Abrir menú": "Open menu", "Cerrar menú": "Close menu", "Cambiar tema": "Toggle theme",
      "Saltar al contenido": "Skip to content",
      "Experiencia": "Experience",
      "Estudiante de Ingeniería en TIC. Desarrollo aplicaciones web y herramientas para problemas reales.": "ICT Engineering student. I build web applications and tools for real-world problems.",
      "Disponible para residencia profesional / becario TI · enero – junio 2027 (500 hrs, L–V) · Pachuca o remoto.": "Available for a professional residency / IT internship · January - June 2027 (500 hrs, Mon-Fri) · Pachuca or remote.",
      "Proyecto académico": "Academic project",
      "EntrevistaLab — Simulador de entrevistas técnicas": "EntrevistaLab — Technical Interview Simulator",
      "Genera preguntas por puesto, evalúa cada respuesta y exporta un informe PDF.": "Generates role-specific questions, evaluates each answer, and exports a PDF report.",
      "Mi rol:": "My role:",
      "frontend, integración con OpenAI API y evaluación por etapas.": "frontend, OpenAI API integration, and stage-based evaluation.",
      "Simulador con 15 perfiles en 9 sectores que genera preguntas, califica respuestas (1–5) y entrega un informe por etapa.": "Simulator with 15 profiles across 9 industries that generates questions, scores answers (1-5), and delivers a report by stage.",
      "Frontend estático con backend serverless desplegado en Netlify para la demo.": "Static frontend with a serverless backend deployed on Netlify for the demo.",
      "desarrollo de la PWA y renderizado de planos con Canvas 2D.": "PWA development and Canvas 2D floor-plan rendering.",
      "Backend en Python y Flask, con búsqueda web y despliegue en Vercel.": "Python and Flask backend with web search, deployed on Vercel.",
      "backend en Python y Flask; integré la búsqueda web y la generación del reporte.": "Python and Flask backend; I integrated web search and report generation.",
      "programé el motor del juego, las colisiones AABB y la dificultad adaptativa.": "I programmed the game engine, AABB collisions, and adaptive difficulty.",
      "Construyo sitios web y aplicaciones que resuelven problemas concretos. Uso la IA como una herramienta más: me ayuda en tareas puntuales, pero el desarrollo y las decisiones son míos. También tengo formación en bases de datos, redes, infraestructura y soporte técnico.": "I build websites and applications that solve concrete problems. I use AI as one more tool: it helps with specific tasks, but the development and decisions are mine. I also have a background in databases, networking, infrastructure, and technical support.",
      "Ver mi CV": "View my resume (Spanish)", "Ver mi currículum en una pestaña nueva": "Open my resume in a new tab (Spanish)",
      "Experiencia y participación": "Experience & Participation", "Apoyo como parte del staff en Robotec 2026 y Hackatec 2025.": "Supported Robotec 2026 and Hackatec 2025 as part of the staff.", "Staff — Robotec y Hackatec": "Staff — Robotec and Hackatec", "2025 – 2026": "2025 - 2026",
      "Enero – junio 2026": "January - June 2026",
      "Servicio social — Soporte técnico": "Social Service - Technical Support",
      "Instituto Tecnológico de Pachuca · Departamento de Sistemas": "Instituto Tecnológico de Pachuca · Systems Department",
      "Soporte técnico de primer y segundo nivel a usuarios administrativos y académicos; diagnóstico de red, mantenimiento de equipos e inventario TI.": "First- and second-level technical support for administrative and academic users; network diagnostics, equipment maintenance, and IT inventory.",
      "Remoto · 2026": "Remote · 2026",
      "Desarrollador frontend — Manualidades Lua": "Frontend Developer - Manualidades Lua",
      "Catálogo de crochet con React, Vite y Tailwind CSS; filtros por categoría y cotización por WhatsApp. Desplegado en Netlify.": "Crochet catalog built with React, Vite, and Tailwind CSS; category filters and WhatsApp quotes. Deployed on Netlify.",
      "Ver sitio": "View site",
      "Atención al cliente": "Customer Service",
      "Comercio local · Pachuca, Hidalgo": "Local retail · Pachuca, Hidalgo",
      "Atención en mostrador y tareas operativas del negocio.": "Counter service and day-to-day operational support for the business.",
      "Credencial de fundamentos. ID: 203260183.": "Foundations credential. ID: 203260183.",
      "Integración y automatización": "Integration & Automation",
      "Integración de APIs": "API Integration",
      "Automatización": "Automation", "Automatización:": "Automation:", "flujos con n8n y OpenAI API; consumo e integración de APIs.": "n8n and OpenAI API workflows; API consumption and integration.",
      "¿Tienes una vacante o un proyecto en mente? Hablemos.": "Have a vacancy or a project in mind? Let's talk.",
      "Interfaz de EntrevistaLab, simulador de entrevistas técnicas": "EntrevistaLab interface, technical interview simulator",
      "Ver insignia AWS Academy Cloud Foundations": "View AWS Academy Cloud Foundations badge",
      "tu@email.com": "you@email.com",
      "Habilidades y herramientas": "Skills & Tools", "Herramientas y despliegue": "Tools & Deployment", "Fundamentos académicos e idiomas": "Academic Foundations & Languages", "Docker (uso personal)": "Docker (personal use)", "Programación orientada a objetos": "Object-oriented programming", "Español nativo": "Native Spanish", "Inglés B2": "English B2", "demos y portafolio desplegados en GitHub Pages, Netlify y Vercel.": "demos and portfolio deployed on GitHub Pages, Netlify, and Vercel.", "CBTIS 8 e Instituto Tecnológico de Pachuca.": "CBTIS 8 and Instituto Tecnológico de Pachuca."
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
      if (node.parentElement.closest("script,style,svg,#hero-role,#language-toggle,.section__title")) continue;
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
