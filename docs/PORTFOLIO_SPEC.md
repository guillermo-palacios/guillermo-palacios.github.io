# PORTFOLIO_SPEC.md — Portfolio profesional de Guillermo Palacios García

> Documento de contexto para Claude Code. Describe QUÉ se va a construir, para quién y con qué criterios de calidad. No inventes datos que no aparezcan aquí: si falta información, deja un `TODO` visible y pregunta.

---

## 1. Objetivo

Sitio web personal que funcione como **prueba de solvencia en ingeniería de software (Proof of Work)**.

- **Perfil:** Ingeniero Informático (Mención en Ingeniería del Software, UCO), con experiencia en producción (prácticas en Cordoware) y TFG con nota 9,5.
- **Diferenciador:** fundamentos sólidos de ingeniería + flujo de trabajo de desarrollo asistido por IA (Claude Code).
- **Pilares:**
  1. Demostrar versatilidad con evidencia (Java, C#, JavaScript, React, SQL y NoSQL en contextos distintos), no con promesas genéricas.
  2. La propia web debe ser una muestra de rigor técnico: Lighthouse 95+, responsive, HTML semántico, accesible.
  3. Conversión directa: CV, contacto, GitHub y LinkedIn accesibles desde el primer pantallazo.

## 2. Público objetivo

| Público | Qué busca | Cómo responde el sitio |
|---|---|---|
| Tech Leads / Engineering Managers | Arquitectura, criterio técnico, testing, control de versiones | Experiencia detallada y caso de estudio de MoodNest con decisiones técnicas |
| Recruiters / RRHH | Titulación, stack buscado, disponibilidad, CV rápido | Chips de stack, sección de habilidades, botón de CV en cabecera |
| Empresas / clientes | Profesionalidad, entrega end-to-end, contacto sin fricción | Presentación limpia, proyectos completos, canales directos |

## 3. Decisiones técnicas cerradas

- **Framework:** Astro + TypeScript + Tailwind CSS. Sitio **100 % estático** (sin backend por ahora).
- **React:** solo como islas puntuales si hay interactividad real. Por defecto, componentes Astro sin JS.
- **Idiomas:** español (por defecto) e inglés, con `hreflang` (x-default → `/`) y selector visible.
- **Rutas:** el español en la raíz, sin redirección (portada en `/`, declaración en `/accesibilidad/`), y el inglés con prefijo (`/en/`, `/en/accessibility/`). Las URLs antiguas `/es/` y `/es/accesibilidad/` son páginas de redirección a su equivalente: meta refresh 0, canonical a la URL nueva, `noindex`, fondo `--bg` oscuro y las etiquetas OG de la página de destino. El sitemap solo lista las URLs nuevas.
- **Contenido separado del código:** textos en `src/content/es.json` y `src/content/en.json` (o content collections de Astro). Los componentes leen de ahí; no hay texto escrito dentro de componentes.
- **Hosting:** GitHub Pages, desplegado con GitHub Actions en cada push a `main`. Repositorio previsto: `guillermo-palacios.github.io`. Primero en el subdominio gratuito de GitHub Pages, después dominio propio.
- **Dominio objetivo:** `guillermopalacios.dev`, pendiente de conectar más adelante (y de comprobar disponibilidad). `.dev` exige HTTPS, que GitHub Pages ya ofrece.
- **Sin:** WebGL/three.js, librerías de animación, librerías de UI o de iconos completas, backend, CMS, formulario de contacto (en esta fase).

## 4. Datos personales y enlaces

- **Nombre:** Guillermo Palacios García
- **Rol mostrado:** Ingeniero de Software
- **Ubicación:** Córdoba, España
- **Email:** palaciosgarciaguillermo7@gmail.com
- **GitHub:** https://github.com/guillermo-palacios
- **LinkedIn:** https://www.linkedin.com/in/guillermo-palacios-garcia
- **Disponibilidad:** disponible para nuevos retos; ubicación: cualquiera, sin restricciones (aprobado en el rediseño, diciembre de 2026).
- **Activos ya disponibles:** foto PNG recortada (traje, fondo transparente), CV en PDF en español e inglés, 4–5 capturas de MoodNest y su documentación de diseño y desarrollo.

## 5. Estructura de la página (orden)

1. **Cabecera sticky** (salvo en ventanas de poca altura, `max-height: 30rem`, donde se queda al principio de la página y se desplaza con ella para no tapar contenido con zoom o en horizontal)**:** monograma GP y nombre, navegación por anclas, selector de idioma «ES | EN», toggle de tema y botón «Descargar CV».
   - Por debajo de 1024 px, las anclas pasan al panel del botón de menú. Por debajo de 768 px, también el botón de CV, y del logo solo queda el monograma.
   - Entre 1024 y 1180 px se oculta el nombre, porque la barra completa no cabe. No está en el diseño; se decidió en R2.
2. **Hero**
3. **Experiencia**
4. **Proyectos**
5. **Stack tecnológico**
6. **Cómo trabajo con IA**
7. **Formación e idiomas** (incluye bloque de certificaciones preparado y vacío)
8. **Contacto** (sección dentro de <main>)
9. **Footer** (contacto, navegación, preferencias, créditos y enlace a la declaración de accesibilidad; R10)

No hay sección "Sobre mí" independiente: hero y formación la cubren.

Fuera de la página única solo está la declaración de accesibilidad (§6.8), con la misma cabecera y el mismo footer: desde ella, las anclas llevan a la portada y el selector de idioma, a la declaración en el otro idioma.

## 6. Contenido (versión final en español)

### 6.1 Hero
- **Titular:** el `h1` lleva solo el nombre, «Guillermo Palacios».
- **Rol:** «Ingeniero de Software **backend / full-stack / con IA**», con la palabra rotativa en `--accent` (EN: «**Backend / Full-stack / AI-assisted** Software Engineer»). Las palabras rotativas llevan `aria-hidden` y el lector lee la frase completa: «Ingeniero de Software backend, full-stack y con IA».
- **Entradilla:** Soy Ingeniero Informático especializado en el diseño y desarrollo de software, con experiencia práctica como perfil Full-Stack. He participado en las distintas fases del ciclo de vida del producto, colaborando en equipos técnicos e integrando herramientas de IA en mis procesos de desarrollo.
- **Foto:** el retrato del diseño (WebP con transparencia → AVIF/WebP), `fetchpriority="high"`, `alt`: «Retrato de Guillermo Palacios sonriendo, con traje oscuro, camisa blanca y corbata verde, con los brazos cruzados».
- **Email:** enlace grande con asunto «Oportunidad para Guillermo».
- **Botones:** `Descargar CV (PDF)` y botones de icono a LinkedIn y GitHub (`aria-label` y `title`).
- **Carrusel de tecnologías:** Java, Spring Boot, React, C#, ASP.NET MVC, TypeScript, MongoDB, SQL Server, Docker, Git, Tailwind CSS, Python, JavaScript, .NET Framework, Astro, Entity Framework, JUnit, HTML5, GitHub, ASP.NET Identity, C++, Mockito, CSS3, JWT, SQL, Postman, Bootstrap 5, C. Nombre accesible: «Tecnologías».

### 6.2 Experiencia
- **Puesto:** Desarrollador Web Full-Stack, con la nota «(contrato de prácticas)» debajo
- **Empresa:** Cordoware
- **Periodo:** febrero 2026 – julio 2026 · Córdoba, presencial
- **Contexto:** Desarrollo en equipo con otros desarrolladores utilizando un sistema de control de versiones (VCS).
- **Descripción:** Desarrollo web full-stack cubriendo el ciclo de vida completo del software.
- **Hitos** (acordeón, el primero abierto):
  - **CRM corporativo:** Participación en el desarrollo integral de los módulos de gestión comercial, abarcando presupuestos, pedidos, albaranes y facturación, así como sus principales procesos de negocio.
  - **Modernización de software legacy:** Modernización y refactorización de sistemas heredados en producción hacia una arquitectura de componentes y estándares visuales actuales, preservando la lógica de negocio original. Revisión y optimización de *Data Annotations* para reforzar la validación y la integridad de los datos.
  - **Bases de datos y seguridad:** Modelado y gestión de bases de datos relacionales mediante Entity Framework (Code-First), ejecución de migraciones y evolución de esquemas. Implementación de comunicación asíncrona mediante AJAX/JSON y gestión de autenticación y accesos con ASP.NET Identity.
- **Chips** (carrusel de dos filas, nombre accesible «Tecnologías utilizadas»): `C#` `.NET Framework` `ASP.NET MVC` `ASP.NET Identity` `Entity Framework` `SQL Server` `SQL` `JavaScript` `HTML5` `CSS3` `Bootstrap 5`
- **Reglas de redacción:** sin cifras de impacto (no las hay; no inventarlas). Sin afirmar metodología formal (no se seguía ninguna).

### 6.3 Proyectos (2)

**Proyecto 1 — MoodNest (etiqueta «TFG», calificación 9,5)**
- **Resumen:** Aplicación web para fomentar el autoconocimiento emocional y gestionar el impacto del estrés y la hiperdigitalización en el bienestar. Permite registrar estados de ánimo y actividades diarias y analizarlos para identificar patrones y tendencias.
- **Calificación:** «9,5» en grande (`aria-hidden`) con el rótulo «Calificación del TFG»; el lector lee «TFG con calificación 9,5.».
- **Pilares:**
  - **Ingeniería aplicada:** Ciclo de vida completo (requisitos, arquitectura física/lógica/de datos, implementación, testing y validación de requisitos no funcionales: rendimiento, seguridad, usabilidad). Gestión ágil con GitHub: Issues, Milestones y tablero Kanban.
  - **Decisiones de arquitectura:** Arquitectura desacoplada por capas, separando presentación, lógica de negocio y persistencia mediante una API REST. Organización modular con React y Spring Boot, persistencia NoSQL con MongoDB y autenticación Stateless mediante JWT.
  - **Testing:** JUnit · Mockito · Postman. Validación de requisitos no funcionales: rendimiento, seguridad, usabilidad.
- **Stack** (carrusel, nombre accesible «Tecnologías de MoodNest»): React · Tailwind CSS · Java · Spring Boot · MongoDB · JWT · JUnit · Mockito · Postman · Docker · Git · GitHub.
- **Material visual:** las 5 capturas del diseño (`src/assets/moodnest/`) en un coverflow que se abre en Calendario: Inicio · Dashboard · Calendario · Estadísticas · Análisis (EN: Home · Dashboard · Calendar · Statistics · Analysis). **No hay demo desplegada**: usar capturas.
- **Enlaces:** botón «Ver repositorio» (`https://github.com/guillermo-palacios/tfg-moodnest`). No mostrar botón de demo.

**Proyecto 2 — Este portfolio (etiqueta «Proyecto personal»)**
- **Resumen:** Sitio estático bilingüe construido con Astro, TypeScript y Tailwind, desarrollado con flujo asistido por IA (Claude Code).
- **Chips:** Astro · TypeScript · Tailwind CSS.
- **Ventana de terminal «portfolio»:** rendimiento: JS mínimo, fuentes autoalojadas, imágenes AVIF/WebP. · accesibilidad: WCAG 2.2 AA. · tema claro/oscuro: Tokens CSS. · glassmorphism: Con fallbacks. · lighthouse: las cifras de una medición real del sitio publicado, con su fecha y el informe guardado en `docs/lighthouse/` (la primera, del 19 de diciembre de 2026: 100 en las cuatro categorías en móvil y en escritorio). No escribir cifras estimadas.
- **Enlaces:** botón «Ver repositorio» (`https://github.com/guillermo-palacios/guillermo-palacios.github.io`).

*YouTube Media Converter queda fuera hasta que exista repositorio.*

### 6.4 Stack tecnológico
Seis tarjetas, sin niveles ni barras de porcentaje, sobre un muro decorativo de palabras (`aria-hidden`) con las mismas tecnologías.

| Bloque | Tecnologías |
|---|---|
| 01 Lenguajes | Java, C#, JavaScript, TypeScript, Python, C, C++, SQL |
| 02 Frontend | React, Astro, HTML5, CSS3, Tailwind CSS, Bootstrap 5 |
| 03 Backend | Spring Boot, .NET Framework, ASP.NET MVC, ASP.NET Identity, JWT |
| 04 Bases de datos | SQL Server, MongoDB, Entity Framework |
| 05 Testing | JUnit, Mockito, Postman |
| 06 DevOps y control de versiones | Git, GitHub, Docker |

Eliminados a propósito: Oracle, MariaDB, AJAX/JSON como tecnologías, jQuery, APIs REST y diseño responsive.

### 6.5 Cómo trabajo con IA
Sección breve, con hechos y sin hipérbole ("dominio avanzado" no se usa).
- **Entradilla:** Trabajo con IA como con un equipo: le proporciono contexto, defino objetivos y asigno tareas claras, validando cada resultado mediante una metodología de ingeniería.
- **Cuatro fichas de fase** (en abanico; en rejilla por debajo de 1024 px), cada una con «Asignado a: IA · Revisa: Guillermo»:
  - **Planificar:** Definición del alcance y división del desarrollo en tareas pequeñas y verificables.
  - **Diseñar:** Generación de varias direcciones de diseño en paralelo, las comparo, itero sección a sección y decido el resultado. Enlace «Este portfolio está diseñado así.» a Este portfolio.
  - **Construir:** Implementación asistida con Claude Code. · Coordinación de varios subagentes trabajando en paralelo.
  - **Verificar:** Generación de tests, revisión de código y refactorizaciones.
- **Cita firmada** («— Guillermo Palacios García»): «Mi papel no se limita a dirigir el trabajo de la IA, sino también a evaluar críticamente sus resultados.» Debajo: «Compruebo que cada solución cumpla los requisitos, sea coherente con la arquitectura del proyecto, resulte segura y esté correctamente probada.» y «También reviso el código, las dependencias, los casos límite y cualquier información generada, asegurándome de comprender y poder justificar cada decisión antes de darla por válida.»

### 6.6 Formación e idiomas
- **Formación académica:** Grado en Ingeniería Informática · Mención en Ingeniería del Software · Universidad de Córdoba (UCO) · Sept. 2022 – jun. 2026 · «Finalizado». Trabajo Fin de Grado: MoodNest, 9,5.
- **Idiomas:** Español · Nativo. Inglés: B1 Preliminary (Cambridge English) · «Certificado»; B2 First (Cambridge English) · «En preparación». Debajo, la escala MCER (A1–C2) como imagen con nombre: «Inglés: B1 certificado; preparando B2; escala MCER de A1 a C2».
- **Formación continua** («En curso»): Aprendizaje autodidacta orientado a IA y Machine Learning.
- **Certificaciones:** bloque preparado en el componente y en el JSON, **vacío por ahora** (`certifications: []`). No se renderiza si el array está vacío; con elementos, aparece como una caja más bajo Formación continua.

### 6.7 Contacto
Una tarjeta glass dentro de `<main>`:
- **Barra de estado:** «estado: disponible para nuevos retos» (con un punto verde fijo, en el color de acento) · «ubicación: cualquiera, sin restricciones».
- **Titular:** «¿Buscas a alguien para **desarrollo full-stack / desarrollo backend / ingeniería del software / desarrollo con IA / desarrollo de proyectos / DevOps / CI/CD**?», con la palabra rotativa (`aria-hidden`; el lector lee la pregunta completa).
- **Entradilla:** Ingeniero Informático con experiencia full-stack, criterio de ingeniería del software y un flujo de trabajo con IA aplicado a proyectos reales. Si tu equipo está creciendo, me encantará conocer el proyecto.
- **Email:** «Escríbeme y lo hablamos» y el email grande, con asunto «Oportunidad para Guillermo».
- **Botones:** Descargar CV (PDF) · LinkedIn · GitHub.

### 6.8 Declaración de accesibilidad (página aparte)
`/accesibilidad/` y `/en/accessibility/`, enlazada desde el footer (R11). Redactada como objetivo (WCAG 2.2 AA), sin afirmar conformidad: nadie ha auditado el sitio de forma independiente.
- **Partes:** objetivo, estado, qué se ha comprobado, medidas adoptadas, limitaciones conocidas, cómo avisar de un problema (el email, sin asunto) y la fecha de la declaración.
- Los textos están en `a11y` de los JSON. Cada medida debe estar implementada y cada limitación, vigente. Cuando cambie alguna, se actualizan la página y la fecha.
---

## 7. Especificación de diseño

### 7.1 Estilo
Glassmorphism: tarjetas de cristal sobre una cinta translúcida jade que recorre toda la página. Sobrio y técnico, no lúdico. La referencia es el diseño final (`ContenidoMedia/diseno-portfolio/`, no versionado: página completa en los dos temas, monograma y favicon), que manda en diseño, textos y comportamiento.

- **Tema oscuro (por defecto):** negro con la cinta jade y brillos.
- **Tema claro:** base teñida de menta (no blanco puro) con cintas verdes con color real, para que el cristal se perciba.
- **Navegación, tarjetas, chips y botones secundarios:** glass. Texto largo siempre sobre capa semiopaca.
- **Hero:** texto y retrato directamente sobre la página. El retrato va anclado abajo a la derecha (debajo del texto por debajo de 768 px), sobre un brillo radial jade (`--glow`). Debajo, el carrusel de tecnologías en una barra glass.
- **Cortes del diseño:** 1180, 1023 y 767 px (`max-width`).
- **Cabecera:** barra glass flotante, sticky, a 20 px del borde superior. Mide 68 px de alto y hasta 80rem (1280 px, `--container-page`) de ancho, con 16 px de margen lateral (`--gutter`).
  - Por debajo de 1024 px pasa a una barra de 64 px a todo el ancho, pegada arriba y sin radio. El panel del menú es una lámina glass a todo el ancho bajo la barra: 3 columnas hasta 768 px y 1 columna, con el botón de CV, por debajo.
  - El selector de idioma es un grupo segmentado «ES | EN»: el actual lleva `aria-current` y el color de acento.
- **Monograma y favicon** (`logo-favicon.html`): círculo con las iniciales GP en Sora Bold convertidas a trazados.
  - En la cabecera mide 40 px, con el círculo en `--accent` y las letras en `--btn-fg`, así que sigue al tema.
  - Favicon: `favicon.svg`, `favicon.ico` (32 px) y `apple-touch-icon.png` (180 px, sobre `--bg` oscuro porque iOS rellena la transparencia de negro). Usa los colores fijos `#34D399` y `#04120C` en los dos temas del navegador.
- El hero y las secciones (`.sec`) miden hasta 72rem (1152 px), con el mismo margen lateral de 16 px, así que la barra de la cabecera sobresale a los lados. Separación entre secciones: 152 px (120 por debajo de 1024 px y 96 por debajo de 768).
- **Fondo de página:** la cinta SVG de §7.3, sin imágenes ni mesh CSS.
- **Movimiento:** carruseles de chips (deslizables con arrastre, inercia y rueda), palabras rotativas, barra indeterminada y transiciones del acordeón y del coverflow. El movimiento continuo empieza después del evento `load`, para que nada se mueva mientras carga la página. Todo se detiene con `prefers-reduced-motion` y sin JS; el botón de pausa del footer (R10) detiene lo que se mueve solo, y cada carrusel se pausa con el ratón encima o con el foco.
- **Tecnologías:** chips del diseño en monoespaciada, con icono de Tabler Icons (trazo 1,75) en el color del texto, sin colores de marca.

### 7.2 Paleta (tokens CSS)
Los ratios son aproximados: **verificar con WebAIM Contrast Checker, axe o Lighthouse** antes de darlos por válidos.

Valores del diseño final: `.t-dark` es `:root` y `.t-light`, con la sobrescritura que solo trae `pagina-claro.html`, es `:root[data-theme="light"]`.

| Token | Oscuro | Claro |
|---|---|---|
| `--bg` | `#060A09` | `#DDE8E3` |
| `--text` | `#EAF2EF` | `#08130F` |
| `--muted` | `#A9BDB6` | `#2E4239` |
| `--accent` (texto, enlaces, iconos) | `#34D399` | `#006043` (el diseño trae `#046C4E`; ver nota) |
| Botón primario (`--btn-bg`, `--btn-fg`) | fondo `#34D399`, texto `#04120C` | fondo `#046C4E`, texto `#FFFFFF` |
| Foco | anillo 2 px `--accent`, offset 2 px | igual |
| `--glass-bg` | `rgba(10,16,14,0.55)` | `rgba(250,253,251,0.60)` |
| `--header-bg` (cristal de la barra de la cabecera; ver §7.3) | `rgba(10,16,14,0.76)` | `rgba(250,253,251,0.87)` |
| `--glass-border` | `rgba(255,255,255,0.12)` | `rgba(4,90,64,0.22)` |
| `--solid` (fallback del glass) | `#0E1513` | `#F7FBF9` |
| `--glow` (brillo tras el retrato) | `rgba(52,211,153,0.38)` | `rgba(4,108,78,0.34)` |
| `--shadow` | `0 24px 60px rgba(0,0,0,0.45)` | `0 24px 60px rgba(4,40,28,0.20)` |
| `--todo`, `--todo-bg` (marcas `TODO`) | `#FBBF24`, `rgba(251,191,36,0.12)` | `#92400E`, `rgba(180,83,9,0.10)` |
| `--rb1` … `--rb7` (cinta) | `#34D399 #0F766E #10B981 #065F46 #2DD4BF #047857 #34D399` | `#0D9488 #34D399 #059669 #2DD4BF #047857 #10B981 #14B8A6` |
| `--ribbon-opacity` | `1` | `0.9` |

*Nota (tarea 13):* en claro, `--accent` se oscurece de `#046C4E` a `#006043`, el candidato más claro que pasa. Con el valor del diseño, el texto de acento sobre su propio tinte al 14 % y sobre cristal se quedaba entre 3,90 y 4,49:1: el estado de Formación, el idioma actual de la cabecera y del footer, el enlace de una ficha de IA y la etiqueta de Este portfolio. Con `#006043`, el mínimo medido es 4,53. El botón primario sigue con `--btn-bg` `#046C4E` (6,44:1 con blanco).

La cinta es decorativa. El texto que va directamente sobre ella, sin glass, se mide en su peor punto (§8). El tema se define con `:root` y `:root[data-theme="light"]`.

### 7.3 Cinta y glass
- **Cinta** (`layout/PageBackground`): SVG inline detrás de toda la página, sin imágenes ni mesh CSS.
  - Siete trazos con degradados verticales de `--rb1`…`--rb7`. Cada trazo se dibuja dos veces, ancho con desenfoque 22 y fino con desenfoque 4. Cada uno se define una vez y se reutiliza con `<use>`, con los datos en coordenadas relativas. Es el mismo dibujo que la referencia, comprobado píxel a píxel, a un tercio de su tamaño (13 KB, 2 KB con gzip).
  - Encima lleva un velo central de `--bg` al 30 %.
  - Cubre la página con `preserveAspectRatio="xMidYMin slice"` y `--ribbon-opacity`.
  - Es decorativa: `aria-hidden="true"` y `focusable="false"`.
  - Sin `background-attachment: fixed` ni parallax.
- **Texto directamente sobre la cinta** (h2, rótulos `~/ruta`, entradillas): en cada rama que lo añada se mide bajo el texto real, en los dos temas, a 390 y 1280 px. El umbral es 4,5:1 para texto normal y 3:1 para texto grande (≥ 24 px, o ≥ 18,66 px en negrita).
  - Si falla, se corrige en este orden: 1) desplazar la cinta para que sus brillos no caigan detrás del texto; 2) un velo local detrás del bloque de texto (degradado radial del color de `--bg`, sin `backdrop-filter`); 3) bajar la opacidad de la cinta en esa zona.
  - No se cambian los tokens de color del texto ni del acento.
  - Cualquier corrección que cambie el aspecto respecto a la referencia se enseña con una captura de antes y otra de después.
- `.glass`: fondo `--solid` por defecto; dentro de `@supports (backdrop-filter: blur(1px))` pasa a `--glass-bg` con `backdrop-filter: blur(14px) saturate(1.2)` (con prefijo `-webkit-`). No lleva sombra propia: cada elemento usa `--shadow` o no, según el diseño.
- Fallback sólido bajo `@media (prefers-reduced-transparency: reduce), (prefers-contrast: more)`.
- **Reglas:**
  - Blur máximo 16 px y sin glass anidado.
  - No más de 8 elementos con `backdrop-filter` visibles a la vez: Stack muestra 6 tarjetas más la cabecera. Por debajo de 768 px, las tarjetas de Stack llevan el fondo sólido `--solid` en lugar de `backdrop-filter` (tarea 14).
  - Alfa de `--glass-bg` no inferior a 0,55.
  - **Barra de la cabecera:** como es sticky, por debajo de su texto pasa toda la página. Su cristal usa `--header-bg`, del mismo color que `--glass-bg` pero más opaco, con el alfa mínimo con el que todos sus textos pasan 4,5:1 en cualquier posición de scroll, en los dos temas, en `/` y `/en/`, a 390, 1024 y 1280 px (`fix/header-contrast`). El panel del menú móvil sigue con `--glass-bg`. En oscuro, el idioma actual mantiene su tinte sobre `--solid` (tarea 14): sin él necesitaría un alfa de 0,82.

### 7.4 Tipografía
| Uso | Fuente | Pesos |
|---|---|---|
| Títulos | Sora (variable) | 600–700 |
| Texto | Inter (variable) | 400–600 |
| Chips de tecnología | monoespaciada del sistema (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`) | 500 |

- Autoalojadas con `@fontsource-variable/sora` y `@fontsource-variable/inter`, solo subset `latin`, WOFF2, `font-display: swap`, `preload` solo de las dos críticas, fallback con `size-adjust` para evitar CLS.
- Base 1rem (hasta 1.125rem en escritorio). Mínimo absoluto 0.875rem. `line-height` 1.6 en texto y 1.15–1.25 en títulos. Títulos fluidos con `clamp()`. Ancho de línea `max-width: 44.16em` en el texto (no en títulos), que equivale a 70ch con Inter (70 × 0,63086 em, el avance de su «0»). Se usa `em` y no `ch` porque `ch` se resuelve con la fuente cargada en cada momento: con el fallback mide 41,38 em, y al llegar Inter las líneas se recolocaban y desplazaban el contenido (CLS de 0,007 a 0,021 en escritorio; 0 con `em`). Todo lo demás en `rem`.

## 8. Accesibilidad (objetivo WCAG 2.2 AA)

- Contraste 4,5:1 en texto normal; 3:1 en texto grande (≥ 24 px, o ≥ 18,66 px en negrita) y en bordes o iconos que sean el único indicador de un control. Se mide en ambos temas y, para el texto que va directamente sobre la cinta, en sus peores puntos.
- Foco visible siempre; nunca `outline: none` sin sustituto.
- Navegación completa con teclado, `skip link` y menú móvil operable con teclado.
- Áreas táctiles de al menos 44×44 px, salvo los puntos de la galería de MoodNest (24×44), que tienen las flechas de 48 px como alternativa (decidido en R11).
- Un solo `<h1>`, jerarquía sin saltos, landmarks (`header`, `nav`, `main`, `footer`), `lang` en `<html>`, `hreflang` entre idiomas.
- `alt` descriptivo en foto y capturas; decorativas con `alt=""`.
- Usable a 200 % de zoom y a 320 px de ancho sin scroll horizontal.
- Enlaces descriptivos ("Ver repositorio de MoodNest", no "Click aquí"); el color no es la única señal.

## 9. Rendimiento

Objetivos de trabajo, no cifras garantizadas:
- Lighthouse ≥ 95 en Performance, Accessibility, Best Practices y SEO, en móvil y escritorio.
- LCP < 2,5 s, CLS < 0,1, INP < 200 ms.
- **JS** (medido al cerrar el rediseño, R12, y de nuevo en las rondas de ajustes 1, que amplía la galería, y 2, que añade los tooltips y quita el salto del rol en EN, y en la tarea 13, que hace que el anti-parpadeo lea `prefers-color-scheme`, y en la tarea 14, que añade al menú móvil un fallback para navegadores sin Popover API, y en la tarea 15, que lleva el anti-parpadeo a un componente compartido con la 404, con menos sangría, y en `fix/ajustes-3`, que arranca el movimiento después de la carga y mide los carruseles y la palabra rotativa con `ResizeObserver`, sin forzar el layout; diciembre de 2026). Va todo inline en el HTML, sin contar el JSON-LD. El selector de idioma no usa JS.

  | Página | Sin comprimir | Con gzip, script a script |
  |---|---|---|
  | `/` | 6263 B | 3397 B |
  | `/en/` | 6679 B | 3675 B |
  | Declaración de accesibilidad | 1892 B | 1203 B |
  | 404 (solo el anti-parpadeo) | 413 B | 243 B |

  Reparto: carruseles 2716 B, galería de MoodNest 1167 B, acordeón de hitos 488 B, tooltips 348 B (cierre con Esc), anti-parpadeo 413 B (marca también el evento `load` con `data-loaded`), menú móvil 635 B (321 B más el fallback para Safari anterior a 17), botón de pausa 281 B y tema 215 B. Solo en `/en/`, el ajuste del ancho de la palabra rotativa (416 B).
  - Supera el objetivo inicial de 2 KB: el exceso viene de los carruseles, la galería y el botón de pausa del rediseño.
  - Cualquier script nuevo se mide y se anota aquí.
- Imágenes AVIF/WebP con `width`/`height` y `srcset`; hero con `fetchpriority="high"`; capturas con `loading="lazy"`.
- Iconos en SVG inline. Script inline mínimo en `<head>` para aplicar el tema sin parpadeo.
- Tema: sigue `prefers-color-scheme` por defecto, toggle manual guardado en `localStorage`.

## 10. Calidad de código y control de versiones

- TypeScript en modo estricto (`strictest`), ESLint y Prettier, con scripts `dev`, `build`, `lint` y `check`.
- Componentes pequeños y modulares; sin texto de contenido dentro de los componentes.
- Commits en formato Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
- Ramas por funcionalidad y merge directo a `main`, sin PR salvo que se pidan. Un hook de pre-commit ejecuta `lint` y `check` en cada commit; `build` debe pasar antes de cada merge a `main`.
- Confirmar con el usuario qué entra en cada commit durante las primeras sesiones.

## 11. Criterios de aceptación (por sección)

1. Lighthouse y axe sin errores en tema oscuro y claro.
2. Contraste verificado en los peores puntos de la cinta.
3. Navegación completa solo con teclado.
4. Revisión en móvil real o emulación de gama baja, con y sin `backdrop-filter`.
5. Textos idénticos a este documento; cualquier dato no listado aquí se marca `TODO` y se pregunta.

## 12. Pendientes conocidos

- Certificaciones (se rellenarán más adelante).
- Métricas Lighthouse del propio portfolio (tras medir).
- Compra y configuración del dominio.
- Traducción al inglés del contenido (la redacta Claude, la revisa Guillermo).
