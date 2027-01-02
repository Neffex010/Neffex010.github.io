# Portafolio - Luis Enrique Cabrera García

Sitio personal estático de una sola página para presentar proyectos de desarrollo web,
soporte técnico, infraestructura y bases de datos.

- **Stack:** HTML5, CSS3 y JavaScript puro (sin frameworks ni build).
- **Sitio en vivo:** https://neffex010.github.io/
- **Publicado en:** GitHub Pages (deploy automático desde `main`).
- **Idiomas:** español con toggle ES/EN (preferencia persistente en `localStorage`).

## Estructura

```
portfolio/
├─ index.html          Contenido, secciones y orden de los scripts
├─ 404.html            Página 404 brutalista con la isla voxel
├─ css/
│  └─ styles.css       Todos los estilos (tokens, temas y componentes)
├─ js/                 Módulos POO en el namespace `Portfolio`
├─ assets/             Portadas optimizadas de los proyectos
├─ cv/                 CV en HTML/PDF (ES, EN y Harvard)
├─ DOCUMENTACION.txt   Guía técnica de arquitectura y mantenimiento
├─ sitemap.xml         URLs públicas del sitio y los CV
├─ robots.txt
└─ README.md
```

## Desarrollo local

No requiere instalación ni build. Abre `index.html` en el navegador, o sirve la
carpeta con cualquier servidor estático:

```bash
npx serve .
```

## Contenido y CV

- El portafolio incluye las secciones: Inicio (hero), Proyectos, Experiencia,
  Formación y certificaciones, Habilidades, y Contacto.
- «Sobre mí» vive en la navegación como popover con bio breve, enfoque,
  intereses y el botón «Ver mi CV»; en Contacto hay además un enlace «CV».
  Ambos abren la versión ES o EN según el idioma activo. Contacto muestra
  ubicación y disponibilidad.
- Los CV están en `cv/`: `Luis-Enrique-Cabrera-Garcia-CV.html` (ES),
  `Luis-Enrique-Cabrera-Garcia-CV-EN.html` (EN) y sus PDF equivalentes.
  El PDF de Harvard es la misma versión imprimible del CV en español.
- Al cambiar textos visibles, actualiza también el diccionario de `js/i18n.js`.
- Tipografías autoalojadas en `assets/fonts/` (Inter Tight + JetBrains Mono,
  SIL OFL 1.1) e icono táctil en `assets/apple-touch-icon.png`.
- Para regenerar los PDF del CV se puede usar la impresión del navegador o Edge
  en modo headless (`--headless=new --no-pdf-header-footer --print-to-pdf`).

## Publicar

El despliegue es automático: cualquier push a `main` publica el sitio con GitHub
Pages.

```bash
git add .
git commit -m "descripción del cambio"
git push
```

## Créditos

Diseño y desarrollo: Luis Enrique Cabrera García.
