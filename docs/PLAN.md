# Plan de arquitectura y tareas — Portfolio Guillermo Palacios

## Contexto
El repo solo tiene `docs/PORTFOLIO_SPEC.md`, `CLAUDE.md`, `.gitignore` y `.gitattributes` (`* text=auto eol=lf`). Remoto: `guillermo-palacios/guillermo-palacios.github.io`. Node 24.19 y npm 11.17 en local.

Jerarquía de documentos: la spec manda en contenido y diseño; este plan, en arquitectura y orden de trabajo. Ante un conflicto, se pregunta.

Decisiones acordadas que no estaban en la spec:
- **CV en inglés:** lo aporta Guillermo. Ya está en `public/cv/` y `/en/` lo enlaza.
- **Esferas 3D:** el hero sale sin ellas y queda un slot preparado.
- **Hook pre-commit:** Git nativo, sin dependencias.
- **Extras aceptados:** `@astrojs/sitemap`, favicon + imagen OG (diseño `TODO`), `eslint-plugin-jsx-a11y`.
- **Rechazado:** detectar el idioma del navegador en `/`.
- **`noindex`** hasta el pre-lanzamiento (tarea 17).
- **Rediseño (diciembre de 2026):** el diseño final (`ContenidoMedia/diseno-portfolio/`, sin versionar) sustituye a la estética anterior y manda en diseño, textos y comportamiento. Se implementa en las ramas R1–R12 (§8), que sustituyen a las tareas 11 y 12. El inglés de los textos nuevos lo redacta Claude y lo aprueba Guillermo en cada rama; las frases que cambian afirmaciones sobre él se revisan aparte, una a una.

## 1. Estructura de carpetas
Estructura al cerrar el rediseño (R12):
```
.github/workflows/deploy.yml
.githooks/pre-commit
scripts/
  optimize-images.mjs   # a mano: ContenidoMedia → src/assets (sharp, devDependency con la versión de Astro)
  make-favicons.mjs     # a mano: favicon.svg → favicon.ico y apple-touch-icon.png
  make-og.mjs           # a mano, tras el build: imágenes OG con Edge headless (cinta de dist/, sharp)
public/
  cv/guillermo-palacios-garcia-cv-es.pdf, -en.pdf
  og/og-es-v2.png, og-en-v2.png (1200 × 630)
  favicon.svg, favicon.ico, apple-touch-icon.png, THIRD-PARTY-NOTICES.txt
src/
  config.ts             # SITE_URL, SITE_INDEXABLE = false, CV_PATHS, OG_IMAGES
  assets/portrait/  assets/moodnest/
  components/
    layout/   Header, Nav, MobileMenu, LanguageSwitcher, ThemeToggle, CvLink, SkipLink, SeoHead,
              HeadCommon, PageBackground, Footer, MotionToggle
    sections/ Hero, Experience, Projects, Stack, Ai, Education, Contact, A11yStatement
    ui/       Chip, Icon, MailLink, Marquee, Monogram, RepoLink, RotatingText, SectionHead, Todo,
              Tooltip
  content/    es.json, en.json, types.ts
  i18n/       config.ts (LOCALES, PAGE_SLUGS), utils.ts
  layouts/    BaseLayout.astro
  pages/      [...lang]/index.astro, [...lang]/[a11y].astro (declaración), es/[...slug].astro
              (redirecciones de las URLs antiguas), 404.astro (bilingüe), robots.txt.ts (según
              SITE_INDEXABLE)
  scripts/    theme-toggle.ts, marquee.ts, accordion.ts, coverflow.ts, motion-toggle.ts, tooltip.ts
  styles/     global.css, fonts.css
```
- **`[...lang]/index.astro` con `getStaticPaths`** (el parámetro rest vale `undefined` en español, que va en la raíz). Descartado: páginas duplicadas por idioma, porque terminan divergiendo.
- **Carpetas `layout/sections/ui`.** Descartado: una carpeta plana, poco navegable con unos 20 componentes.

## 2. Contenido e i18n
- **JSON plano + tipo TypeScript.** `types.ts` define `SiteContent`; los dos JSON se importan con `satisfies SiteContent`, de modo que si a `en.json` le falta una clave, `astro check` falla. Descartado: content collections con `file()`, porque añade esquema zod y `getEntry` para lo que es un único documento por idioma.
- **Forma del JSON:** `meta`, `ui` (nav, aria-labels, skip link, toggles), `hero`, `experience[]`, `projects[]`, `stack[]`, `ai[]`, `education`, `languages[]`, `certifications: []`, `contact`. Los datos invariables (email, URLs) se repiten en ambos archivos. Descartado: `shared.json`, un tercer origen para pocas cadenas.
- **`TODO`:** cadenas con prefijo `TODO`, resaltadas por `ui/Todo`.
- **Rutas** (desde `feat/root-es`): i18n de Astro con `locales ['es','en']`, `defaultLocale 'es'` y `prefixDefaultLocale: false`. El español se sirve en la raíz, sin redirección (`/` y `/accesibilidad/`), y el inglés con prefijo (`/en/` y `/en/accessibility/`). Todas las rutas salen de `getPagePath`, y de ella cuelgan el selector de idioma, la marca, las anclas fuera de la portada, la canonical, `og:url`, `hreflang`, la `url` del JSON-LD, el sitemap y la 404.
  - Las URLs antiguas `/es/` y `/es/accesibilidad/` siguen existiendo como páginas de redirección (`pages/es/[...slug].astro`): meta refresh 0 a la URL nueva, canonical a ella, `noindex` y las etiquetas OG de la página de destino (las de la portada ES en `/es/`), para que un enlace antiguo compartido muestre su tarjeta. No cargan hoja de estilos ni JS: un estilo inline pinta el `--bg` oscuro desde el primer fotograma, y un enlace (`ui.movedTo`) cubre el caso de un navegador que bloquee el refresh. El sitemap no las incluye.
  - Descartado: un 301, que GitHub Pages no permite configurar. Antes, con `prefixDefaultLocale: true`, `/` era la página de redirección a `/es/`.
- **hreflang:** `SeoHead` emite `alternate` es/en/x-default (→ `/`) con URLs absolutas, además de canonical, `og:locale` y `<html lang>`.
- **noindex:** `SeoHead` emite `<meta name="robots" content="noindex">` mientras `SITE_INDEXABLE` (en `src/config.ts`) valga `false`. Con `false`, `robots.txt` y el sitemap tampoco invitan a indexar.
- **Selector de idioma:** un enlace `<a hreflang lang>` sin JS. Descartado: un `<select>` con JS, que pesa más y es peor con teclado y lector de pantalla.

## 3. Tokens, Tailwind y tema
- **Tailwind v4** con `@tailwindcss/vite`. Descartado: v3 con `@astrojs/tailwind`, que está deprecada.
- **`global.css`:**
  - En `:root`, los tokens oscuros de §7.2 (`--bg`, `--text`, `--muted`, `--accent`, `--btn-bg`, `--btn-fg`, `--glass-bg`, `--glass-border`, `--solid`, `--glow`, `--shadow`, `--todo`, `--todo-bg`, `--rb1`…`--rb7`, `--ribbon-opacity`) y `color-scheme: dark`. En `:root[data-theme="light"]`, los claros.
  - `@theme inline` mapea `--color-*` y `--font-*` a esas variables, lo que da utilidades como `bg-bg`, `text-muted` o `text-accent`. Descartado: la variante `dark:`, que duplica clases y saca los colores de los tokens.
  - Hasta R5, un bloque marcado como temporal mantiene los tokens y utilidades viejos (`--well-*`, `--glass-highlight`, `--glass-shadow`, `--portrait-glow`, `btn-text`, `surface-solid`, `.section-card*`) y la tipografía base anterior para las secciones aún sin rehacer.
- **`.glass` y la cinta (`layout/PageBackground`)** siguen §7.3: `@supports`, prefijo `-webkit-` y fallback para `prefers-reduced-transparency`/`prefers-contrast`.
  - La cinta es un SVG inline con `<use>` y coordenadas relativas: mismo dibujo que la referencia, comprobado píxel a píxel. Lleva un estilo global para no añadir `data-astro-cid` a cada elemento.
  - Descartado: las piezas `fondo-*.webp` del diseño, que la página final no usa.
- **Anchos:**
  - `--container-page` (80rem, `max-w-page`) para la cabecera, con el margen lateral `--gutter` (16 px, como en el diseño).
  - `--container-section` (`max-w-section`, 72rem = 1152 px) para el hero y las secciones.
  - Hasta R5, el hero y las tarjetas viejas siguen con `--section-gutter` (`--header-gap` más 4rem desde `lg`).
  - La cabecera es sticky (`--header-top`, `--header-h`) y `--scroll-offset` deja las anclas 1rem por debajo de ella.
- **Tema:** `:root` es oscuro, y es lo que se ve sin JS. Desde la tarea 13, el script sigue `prefers-color-scheme` salvo que haya una elección guardada, que manda (spec §9). Hasta entonces forzaba oscuro salvo elección manual.
- **Anti-parpadeo:** `<script is:inline>` al principio del `<head>` (416 B). Lee `matchMedia` y, dentro de `try/catch`, `localStorage`; pone `data-theme` antes del primer pintado. Si el almacenamiento está bloqueado, se queda el tema del sistema. Descartado: un script de módulo, que se ejecuta después de pintar y produce parpadeo.

## 4. Componentes
JS medido al cerrar el rediseño (R12), sin comprimir:

| Componente | Responsabilidad | JS |
|---|---|---|
| BaseLayout | `lang`, `page` y `meta`; HeadCommon (anti-parpadeo con el tema del sistema o el guardado y la pausa guardada, favicons y preload de fuentes, compartido con la 404), SeoHead, cinta, landmarks y `<main id="main">` | 360 B |
| SeoHead | title, description, robots, `theme-color` por tema, canonical y hreflang de cada página, OG (con `og:site_name`) y, en las portadas, JSON-LD `Person`. Los favicons están en HeadCommon | — |
| SkipLink | Saltar al contenido | — |
| PageBackground | Cinta SVG decorativa detrás de todo el contenido | — |
| Header | Barra glass sticky: monograma y nombre, Nav, idioma, tema, CV y MobileMenu | — |
| Nav | Anclas de sección, en la barra y en el panel; fuera de la portada llevan su ruta (`/#id`, `/en/#id`) | — |
| MobileMenu | Popover API (`popovertarget`): botón con etiqueta fija y `aria-expanded` nativo; Esc y cierre al pulsar fuera nativos; un script lo cierra al pulsar un ancla y cuando el foco sale a la página. Sin Popover API (Safari < 17), el panel queda oculto y el script lo abre y cierra con `data-open`, `aria-expanded` y Esc (tarea 14) | 635 B |
| LanguageSwitcher | Un enlace por idioma a la misma página en el otro idioma («ES \| EN»); el mismo grupo segmentado en la cabecera y en el footer, donde lo nombra su etiqueta visible; tooltip en los dos enlaces (idioma actual y cambio de idioma) | — |
| ThemeToggle | `<button>` sol/luna con dos etiquetas que cambian con el estado, sin `aria-pressed`; guarda la elección | 215 B |
| CvLink | Botón «Descargar CV», en la barra y en el panel | — |
| Footer | Identidad y créditos, navegación, contacto, preferencias (idioma y pausa, una debajo de otra con etiqueta visible), copyright y enlace a la declaración | — |
| MotionToggle | Botón de icono «Pausar animaciones», como el del tema: pone y guarda `data-motion="paused"` | 281 B |
| Hero | h1, rol rotativo, retrato `<Picture fetchpriority=high>`, email grande, botones y carrusel | — |
| Experience | Acordeón de hitos (`accordion.ts`) | 488 B |
| Projects | MoodNest con galería coverflow (`coverflow.ts`) y Este portfolio con su terminal | 1167 B |
| Stack | Seis tarjetas y muro de palabras, solo CSS | — |
| Ai | Fichas de fase en abanico y cita firmada | — |
| Education | Grado, idiomas con escala MCER, formación continua y certificaciones (si `length > 0`) | — |
| Contact | Tarjeta con barra de estado, pregunta rotativa, email y botones | — |
| A11yStatement | Declaración de accesibilidad (página aparte) | — |
| ui/Marquee | Carrusel deslizable (`marquee.ts`); se para con el ratón encima, con el foco, con la pausa, con movimiento reducido y sin JS | 2567 B |
| ui/RotatingText | Palabras rotativas (`aria-hidden`; el lector lee la frase completa). En EN, un script inline mide las palabras: la ventana se recorta al ancho de la palabra y el texto que la sigue se desplaza con `transform`, sin saltos de layout; por debajo de 1024 px ese texto va en su propia línea | 342 B (solo EN) |
| ui/Tooltip | Tooltip propio de los controles que son solo un icono o una abreviatura (idioma, tema, pausa, menú, LinkedIn y GitHub del hero): con el ratón encima y con el foco de teclado, se puede pasar el ratón por encima y Esc lo cierra (`tooltip.ts`, WCAG 1.4.13); `aria-hidden`, dice lo mismo que el nombre accesible | 348 B |
| ui/* (resto) | Chip, Icon, MailLink, Monogram, RepoLink, SectionHead, Todo: piezas sin texto propio; todo llega por props | — |

- **MobileMenu con Popover API.** Descartado: un script propio con `aria-expanded`, que reimplementa Esc y el foco. Descartado: `<details>`, que no se cierra con Esc ni al pulsar fuera.
- **Sin React.** Descartado `@astrojs/react` para el toggle: unos 45 KB de runtime sin necesidad.
- **Icon:** mapa TypeScript de paths SVG (copiados de Tabler Icons v3.49.0, MIT, sin instalar el paquete).
- **JS total** (todo inline; medido en R12 y de nuevo en `fix/ajustes-1`, que amplía la galería, en `fix/ajustes-2`, que añade los tooltips y quita el salto del rol en EN, en `feat/light-theme`, que hace que el anti-parpadeo lea `prefers-color-scheme`, en `chore/a11y-audit`, que añade el fallback del menú, en `feat/seo-assets`, que comparte el anti-parpadeo con la 404, y en `fix/ajustes-3`, que arranca el movimiento después de la carga y mide sin forzar el layout): 6263 B en `/`, 6679 B en `/en/`, 1892 B en la declaración y 413 B en la 404. Supera el objetivo inicial de 2 KB por los carruseles, la galería y el botón de pausa del rediseño (spec §9).

## 5. Fuentes e imágenes
- **Fuentes:** paquetes `@fontsource-variable/sora` e `inter`, pero con un `@font-face` propio que apunta solo al WOFF2 `latin` (`swap`). Preload de los dos archivos (importados con `?url`). Fallbacks `local('Arial')` con `size-adjust`, `ascent-override` y `descent-override` calculados y comentados; se verifican con el CLS. Descartado: la API `fonts` de Astro, porque la spec fija Fontsource. Descartado: Fontaine/Capsize, una dependencia más para dos números.
- **Imágenes** (`scripts/optimize-images.mjs`, se ejecuta a mano con sharp):
  - Retrato: desde R3, el del diseño (`diseno-portfolio/assets/retrato.webp`, 640 px, WebP con alfa y sin metadatos), copiado tal cual a `src/assets/portrait/portrait.webp`. Antes era `RetratoProfesional.png` recomprimido. Es un recorte de ese máster, que sigue siendo de paleta de 256 colores (2048×2048). Desde `fix/ajustes-2`, el `<Picture>` del hero usa `quality={80}`: con la calidad AVIF por defecto la cara perdía más de la mitad del detalle y se veía borrosa. Pesos AVIF: 16,4 KB a 333 px, 25,1 KB a 460 y 39,9 KB a 640. Desde `fix/ajustes-3` hay también un ancho de 410 px (21,1 KB): el hueco de 230 px a DPR 1,75 (402,5 px, el móvil de Lighthouse) cogía el de 460. En escritorio, a DPR 1, 1,25, 1,5 y 2, se sirve la misma versión que antes.
  - Capturas: desde R5, las del diseño (`moodnest-1-inicio.webp`…`moodnest-5-analisis.webp`, 755×557, WebP con alfa), copiadas tal cual a `src/assets/moodnest/`. Desde `fix/ajustes-3`, anchos 300, 420, 520 y 755: el móvil (hueco de 261 px) coge 300 a DPR 1 y 520 a DPR 1,75, donde antes cogía 420 y 755; el escritorio sigue con 420 o 755.
  - Favicons: `scripts/make-favicons.mjs` genera `favicon.ico` y `apple-touch-icon.png` desde `public/favicon.svg` (R2), a mano.
  - CV → `public/cv/` con nombre ASCII.
  - En build, `<Picture formats={['avif','webp']} widths sizes>` genera el `srcset`, el `width`/`height` y conserva la transparencia.
  - Descartado: versionar a mano los AVIF/WebP finales, porque se pierde el `srcset` automático. Descartado: versionar el PNG de 4 MB. Descartado: un máster PNG, más pesado que WebP con alfa y sin ventaja, ya que Astro reprocesa igualmente.
  - El script no corre en CI porque `ContenidoMedia/` no está versionado.

## 6. Calidad
- **TS:** `astro/tsconfigs/strictest`. Descartado `strict`, porque `strictest` añade `noUncheckedIndexedAccess`.
- **ESLint (flat config):** `typescript-eslint`, `eslint-plugin-astro` y `eslint-plugin-jsx-a11y` (`jsx-a11y-strict`), con `eslint-config-prettier` al final. ESLint 10, que es el que exige `eslint-plugin-astro` 3. `eslint-plugin-jsx-a11y` 6.10.2 aún declara ESLint ≤ 9 como peer, así que `overrides` en `package.json` lo alinea con el ESLint del proyecto. Se ha comprobado que sus reglas funcionan. Descartado: ESLint 9, que ya no tiene soporte y obliga a `eslint-plugin-astro` 1.x, con avisos de seguridad.
- **Prettier:** `endOfLine: "lf"`, `prettier-plugin-astro` y `prettier-plugin-tailwindcss`. Además, `.editorconfig` y `.vscode/extensions.json`.
- **`.prettierignore`:** `docs/`, `ContenidoMedia/`, `dist/`, `.astro/`, `CLAUDE.md` y `package-lock.json`. Se elige esto frente a formatear los .md porque la spec y CLAUDE.md son documentos de referencia editados a mano. Prettier reflowaría tablas y listas, generaría diffs de ruido en el documento que manda sobre el contenido y podría alterar comparaciones literales («textos idénticos a la spec»). El código, que es lo que importa, sigue formateado.
- **Scripts:** `dev`, `build`, `preview`, `check` (`astro check`), `lint` (`eslint . && prettier --check .`), `format` y `prepare` (`git config core.hooksPath .githooks`).
- **Hook `.githooks/pre-commit`:** `npm run lint && npm run check` en cada commit. `npm run build` tiene que pasar antes de cada merge a `main`. El CI repite las tres.

## 7. Despliegue
- **`astro.config.mjs`:** `site: 'https://guillermo-palacios.github.io'`, sin `base`, `trailingSlash: 'always'` e integración sitemap con i18n.
- **`deploy.yml`** (plantilla oficial de Astro con comprobaciones añadidas): `push` a `main` + `workflow_dispatch`; permisos `pages: write` e `id-token: write`; `concurrency: pages`.
  - Job `build`: checkout → `setup-node` 24 (caché npm) → `npm ci` → `lint` → `check` → `withastro/action`.
  - Job `deploy`: `actions/deploy-pages`.
- **Paso manual tuyo:** Settings → Pages → Source: «GitHub Actions».
- **Con dominio propio:** `public/CNAME`, cambiar `site` y configurar el DNS.

## 8. Tareas
Cada tarea va en su propia rama, con el contenido del commit confirmado contigo y merge a `main` cuando `build` pasa. Al completar una tarea se marca su casilla.

**Modo MVP (desde la tarea 9):** la verificación de cada tarea se limita a `lint`, `check`, `build` y a que no haya scroll horizontal a 390 y 1280 px, en ES y EN. Contraste, zoom, WCAG 1.4.12 y lector de pantalla solo si se piden; la auditoría completa queda para la tarea 14.

- [x] **1. `chore/scaffold`**: Astro + TS strictest + Tailwind v4 + sitemap + `astro.config` + `src/config.ts` (`SITE_INDEXABLE=false`); página placeholder con `noindex`.
  *Acepta:* `npm run dev` sirve la página; `build` y `check` pasan; `dist/` contiene `noindex`.
- [x] **2. `chore/quality`**: ESLint, Prettier, `.prettierignore`, `.editorconfig`, hook; spec §10 (hook = lint + check, build antes del merge) y §9 (nota: tema forzado a oscuro hasta la tarea 13).
  *Acepta:* `lint` pasa; un commit con un error de lint queda bloqueado; LF; spec, CLAUDE.md y plan coinciden.
- [x] **3. `chore/deploy`**: workflow de Pages.
  *Acepta:* un push a `main` publica el placeholder (con `noindex`) en `guillermo-palacios.github.io`.
- [x] **4. `feat/design-tokens`**: tokens, mesh, `.glass`, fuentes y fallbacks, tipografía base.
  *Acepta:* preload de 2 WOFF2 latin; el glass funciona y hay fallback sólido con `reduced-transparency`.
- [x] **5. `feat/i18n-content`**: `types.ts`, `es.json` literal de la spec, borrador de `en.json`, rutas, redirección y SeoHead.
  *Acepta:* `/es/` y `/en/` funcionan; `/` redirige; hreflang y `lang` correctos; quitar una clave de `en.json` hace fallar `check`.
- [x] **6. `feat/header`**: BaseLayout, SkipLink, Header, Nav, MobileMenu, LanguageSwitcher, ThemeToggle y anti-parpadeo.
  *Acepta:* todo operable con teclado; sin parpadeo; áreas táctiles ≥ 44 px; JS < 2 KB.
  *Nota:* ThemeToggle usa dos etiquetas (`ui.theme.toLight` / `ui.theme.toDark`) que cambian con el estado, sin `aria-pressed` (nunca ambas cosas).
- [x] **7. `chore/assets`**: script de imágenes, retrato WebP, capturas y CV.
  *Acepta:* `portrait.webp` < 300 KB (si no, se informa del peso real y se decide); el build genera AVIF y WebP.
  *Nota (resuelta):* botón «Descargar CV» (`ui.downloadCv`, spec §5) en `layout/CvLink`: en la barra desde `lg` y, por debajo, al final del panel del menú móvil. Rutas de los PDF en `CV_PATHS` (`src/config.ts`). Medido en ES y EN a 1024, 1280, 1366, 1440 y 1920 px, con y sin el espaciado de texto de WCAG 1.4.12: con el botón, la barra se desbordaba con 1.4.12 (ES: 54,5 px a 1024 y 30,5 px desde 1280; EN: 17,8 px a 1024). Se arregla sin mover la Nav, solo desde `lg`: enlaces de la Nav horizontal `px-2`, idioma `lg:px-2`, botón de CV `px-3` y gap de la barra `lg:gap-0.5`. Ahora quedan libres 74 px (ES) y 103 px (EN) a 1024, y 98 y 127 px desde 1280. Con 1.4.12 el logo pasa a dos líneas y no se sale nada; margen hasta desbordar: ES 9,5 px a 1024 y 33,5 px desde 1280; EN 46 y 70 px. El menú móvil no cambia. Ojo: en ES a 1024 px con el espaciado de WCAG 1.4.12 el margen es solo de 9,5 px; hay que volver a medir si cambian las etiquetas de la navegación y tras la revisión final de textos.
- [x] **8. `feat/hero`**.
  *Acepta:* un solo h1; el LCP es el retrato con `fetchpriority`; a 320 px no hay scroll horizontal.
  *Valorar (resuelto):* esferas descartadas; panel glass único.
  *Nota:* contenedor máximo de 80rem (`--container-page`, clase `max-w-page`), compartido por la cabecera, el hero y las secciones, con `--header-gap` como margen lateral; la medida de lectura (44.16em) no cambia. Espacio libre medido en la cabecera: a 1024 px no cambia, porque la barra ya ocupaba todo el ancho (ES 74 px, EN 103 px; con el espaciado de WCAG 1.4.12, margen hasta desbordar ES 9,5 px y EN 46 px, los mismos que en la tarea 7); a 1280 px, ES 330 px y EN 359 px (1.4.12: 265,5 y 302 px); desde 1366 px, ES 354 px y EN 383 px (1.4.12: 289,5 y 326 px).
  *Nota:* `ui.social.github` y `ui.social.linkedin` son el texto visible de las píldoras («GitHub», «LinkedIn») y su único nombre accesible, no un nombre descriptivo.
  *Nota:* el h1 lleva el nombre y el rol en dos `span` (`hero.name` y `hero.role`, en lugar de `hero.title`), cada uno en su línea y sin separador visible (spec §6.1); el rol va en `--accent` y algo más pequeño.
  *Nota:* el `alt` del retrato se escribe aquí (en los JSON). Las imágenes usan `<Picture>` con `fallbackFormat="webp"`: con un máster WebP, Astro genera por defecto el `<img>` de respaldo en PNG, mucho más pesado.
- [x] **9. `feat/experience`**.
  *Acepta:* texto idéntico a §6.2; chips en monoespaciada.
  *Nota (resuelta):* las etiquetas de campo del JSON (`experience.labels`) vienen de nombres de campo de la spec y no están aprobadas como texto visible; se decide una a una cuáles se muestran y con qué texto. No se muestra ninguna como texto visible: ni `context` («Contexto» / «Context») ni `highlights` («Hitos» / «Highlights»); se quedan en el JSON. `highlights` es el nombre accesible (`aria-label`) de la lista de pestañas de los hitos (aprobado). El contexto va en el mismo párrafo que la descripción, detrás de ella.
  *Nota:* claves nuevas (aprobadas): `experience.technologiesLabel` («Tecnologías utilizadas» / «Technologies used»), título (h4) del recuadro de tecnologías; `experience.items[].highlights[].tab` («CRM», «Legacy», «Backend», iguales en ES y EN), etiqueta corta de cada pestaña, mientras el panel muestra el título completo como h4; y `ui.languageShort` («EN» / «ES»), texto visible del selector de idioma, cuyo nombre accesible es «EN, English» / «ES, Español» (mantiene `lang` y `hreflang`). El periodo ya no lleva «(6 meses)», como §6.2.
  *Nota:* ancho: el hero y las tarjetas de sección usan `--container-section` (`max-w-section`, 4rem menos por lado que `--container-page`, `--section-inset`) y, desde `lg`, el margen lateral `--section-gutter`, así que la barra de la cabecera sobresale a los lados; por debajo de `lg` miden lo mismo que la cabecera. La cabecera, desde `lg`, es una rejilla de tres columnas: logo a la izquierda, Nav centrada en la barra y controles (idioma, tema, CV) a la derecha; a 1024 px no desborda.
  *Nota:* mayúscula inicial al renderizar con `capitalizeFirst(texto, lang)` (`i18n/utils`, `toLocaleUpperCase`), sin tocar el JSON; no se aplica a nombres de tecnología (jQuery).
  *Nota (patrón para las secciones 10–12):* título de sección en pestaña con `ui/SectionCard`: el h2 va en una pestaña unida a la esquina superior izquierda de la tarjeta, con esquina cóncava en la unión. Pestaña y tarjeta comparten un único elemento glass (un `backdrop-filter` por sección), recortado con `clip-path`; el tamaño de la pestaña llega por unidades de contenedor (`cqw`/`cqh`). Con dos elementos glass había un escalón de hasta 3/255 en la unión, porque cada desenfoque solo ve su caja. Coste medido: cualquier `container-type` hace que Chromium maquete antes de que lleguen las fuentes y otra vez al llegar (+60 ms de primer pintado en local, sin diferencia apreciable con red y CPU limitadas).
  *Nota (compartido para las tareas 10 y 11):* las tecnologías son píldoras `ui/TechPill`, con el estilo de las de GitHub y LinkedIn del hero (borde sutil, mismo radio, icono y nombre visible en monoespaciada, §7.4), sin colores de marca y sin ser enlaces (sin hover, sin foco, cursor normal). Cada tecnología se resuelve por su texto exacto en el mapa de `TechPill.astro`; si falta, píldora sin icono y aviso en el build. Iconos de Tabler Icons v3.49.0 (MIT) en `ui/Icon`, copiados sin modificar: marca para C#, JavaScript, HTML5, CSS3 y Bootstrap, y genéricos donde Tabler no tiene marca: `server` (ASP.NET Framework), `database` (SQL Server) y `code` (jQuery).
  *Nota:* pestañas de los hitos según el patrón APG (`scripts/tabs.ts`, unos 650 B; JS total 1393 B). Sin JS, los hitos se apilan, cada uno con su h4. Con JS, los paneles comparten una celda de rejilla y los inactivos van con `visibility: hidden`, así que la altura no cambia. El cambio depende de `data-theme`, que el script anti-parpadeo pone antes del primer pintado.
- [x] **10. `feat/projects`**.
  *Acepta:* caso de estudio escaneable; capturas lazy con `alt`; `TODO` visibles; sin botón de demo.
  *Nota:* las etiquetas de campo del JSON (`projects.labels`) vienen de nombres de campo de la spec y no están aprobadas como texto visible; se decide una a una cuáles se muestran y con qué texto.
  *Nota:* `ui/Todo` muestra los enlaces con `TODO` como texto resaltado, sin `href`.
  *Nota:* los `alt` de las cinco capturas (`src/assets/moodnest/moodnest-1..5.jpg`) se escriben aquí (en los JSON).
  *Nota (`fix/projects`):* enlace a la documentación del TFG descartado (quizá en el futuro, una Release limpia en `tfg-moodnest`). Enlace «sitio en vivo» del portfolio eliminado por redundante.
- **11 y 12.** Sustituidas por el rediseño (R1–R12, abajo). Lo que seguía vigente de sus notas pasa a R8 (certificaciones) y R10 (enlaces del footer).

**Rediseño (R1–R12).** Por rama:
1. Se lee de la referencia solo la sección que toca.
2. Se enseñan los cambios de `es.json` con el borrador de `en.json` y, aparte, una a una, las frases que cambian afirmaciones sobre Guillermo.
3. Se implementa y se verifica en modo MVP.
4. Si la rama pone texto directamente sobre la cinta (h2, rótulos `~/ruta`, entradillas), se mide su contraste bajo el texto real, en los dos temas, a 390 y 1280 px, según la regla de la spec §7.3.
   - El umbral es 4,5:1 para texto normal y 3:1 para texto grande.
   - Si falla, se corrige en este orden: desplazar la cinta, poner un velo local de `--bg` sin `backdrop-filter` y bajar la opacidad de la cinta en esa zona.
   - No se tocan los tokens de texto ni de acento.
   - Cualquier corrección que cambie el aspecto se enseña con captura de antes y después.
5. Se actualiza el §6 de la spec y se confirma el commit.

- [x] **R1. `feat/redesign-tokens`**: tokens del diseño (§7.2) y `@theme`, `.glass`, cinta SVG (`layout/PageBackground`) en lugar del mesh, esqueleto de `BaseLayout` (`#top` con `overflow: clip`) y alias temporales.
  *Medido:*
  - La cinta pinta igual que la referencia (0 píxeles distintos a 1440×6400, en los dos temas).
  - Tamaño: 33 010 B (6 118 B con gzip) en la referencia; 13 253 B (2 099 B) en el HTML. HTML de `/es/`: 51 451 B (10 381 B).
  - Contraste del texto sobre el peor punto de la cinta, sin glass:
    - Oscuro, punto más claro: `#21987C` a 1440 px y `#25A885` a 390 px. `--text` 3,15 / 2,63; `--muted` 1,82 / 1,52; `--accent` 1,87 / 1,56.
    - Claro, punto más oscuro (el peor para texto oscuro): `#53A992` / `#39A184`. `--text` 6,72 / 5,95; `--muted` 3,82 / 3,38; `--accent` 2,29 / 2,03.
  - Ver la nota de la tarea 14.
- [x] **R2. `feat/redesign-header`**: cabecera, navegación, menú móvil, selector de idioma segmentado, tema, CV, monograma y favicon.
  *Nota:* entre 1024 y 1133 px (ES) o 1100 px (EN) la barra del diseño no cabe: a 1024 px faltan 111 px y el botón de CV se cortaba. Se oculta el nombre entre 1024 y 1180 px (aprobado). Medido de 320 a 1440 px en ES y EN: nada se sale de la barra.
  *Nota:* sigue siendo un popover (Popover API) en lugar del panel en flujo del diseño. Mismo aspecto, pero cubre la página en vez de empujarla, y mantiene Esc, el cierre al pulsar fuera y la vuelta del foco nativos. El botón de menú va el último en el DOM, no reordenado con `order`, para que el orden de tabulación coincida con el visual.
  *Nota:* los enlaces ES y EN miden 42 px dentro del borde del grupo; un pseudo-elemento lleva su área táctil a 44 px sin cambiar el aspecto.
  *Nota:* `favicon.ico` y `apple-touch-icon.png` salen de `public/favicon.svg` con `scripts/make-favicons.mjs` (se ejecuta a mano).
- [x] **R3. `feat/redesign-hero`**: hero, retrato nuevo y carruseles deslizables (`marquee.ts`).
  *Nota:* textos aprobados en `docs/textos-rediseno.md` (con las correcciones de Guillermo: enlace del footer «Ver detalles» / «See details»; el terminal de Este portfolio mantiene «WCAG 2.2 AA.» como el diseño). R2 ya estaba hecha.
  *Nota:* piezas compartidas nuevas: `ui/Chip` (iconos del diseño), `ui/Marquee` + `scripts/marquee.ts`, `ui/RotatingText` y `ui/MailLink`; estilos en `global.css` (`.chip`, `.mq`, `.rot`, `.brp`, `.mailr`, `.lead`). Sin JS, con `prefers-reduced-motion` o con `data-motion="paused"`, todo queda quieto.
  *Nota:* en EN la palabra rotativa va delante («{word} Software Engineer»): la ventana se ajusta al ancho de cada palabra (`.rot-fit`, script inline que mide en `em` tras cargar las fuentes).
  *Incidencia:* la cinta escala con la altura total de la página (`xMidYMin slice`), así que el contraste medido cambia al añadir secciones. En R3, a 390 px en oscuro, la entradilla del hero cae sobre un trazo brillante (mín. 3,22:1, p5 5,23). La medición que decide va al final de R10, con la página completa; si falla, se para y se enseña antes y después.
- [x] **R4. `feat/redesign-experience`**: acordeón de hitos (`accordion.ts`); se borra `tabs.ts`.
  *Nota:* `ui/SectionHead` (rótulo `~/ruta` con `aria-hidden`, porque repite el título, y h2 `.h2x`) y `.sec` en `global.css` sirven para las demás secciones. Los números 01–03 del acordeón llevan `aria-hidden` (decorativos, con contorno).
  *Incidencia:* contraste medido sobre la cinta (página aún incompleta): fallan a 390 px en oscuro la nota «(contrato de prácticas)» (2,20), «Cordoware» (2,44) y la descripción (3,41; 2,71 a 1280); en claro, «Cordoware» a 390 (2,96). Los chips del carrusel varían según su posición (mín. 3,81 a 1280). Se decide al final de R10.
- [x] **R5. `feat/redesign-projects`**: MoodNest (coverflow) y Este portfolio; se borran `SectionCard`, `LinkPills`, `TechPill`, los `.jpg` viejos y los alias temporales.
  *Nota:* capturas del diseño (`moodnest-1-inicio.webp`…, 755×557 con alfa) copiadas tal cual por `scripts/optimize-images.mjs`. Se borran también la escala h1–h4 de `@theme`, el cuerpo de 1.125rem, la medida global de párrafos, `--container-section` y los márgenes viejos (`--header-gap`, `--section-gutter`). `ui/Todo` toma el aspecto `.todo` del diseño; `.tag` y `.mono` pasan a `global.css`; nuevo `ui/RepoLink`.
  *Nota:* coverflow (`scripts/coverflow.ts`, 1052 B): sin JS las capturas son imágenes con su `alt`, con Calendario delante y sin flechas ni puntos. Con JS cada captura pasa a `role="button"` con nombre «Ver captura: X» / «Captura actual: X» y su `alt` como descripción (`aria-describedby`), porque el `aria-label` del diseño ocultaba el `alt`. El pie «n / 5 · X» es una región `aria-live`. Probado con clic, puntos, flechas circulares y Enter.
  *Medido:* sin scroll horizontal a 390 y 1280 (las capturas laterales se salen del escenario, pero las recorta su `overflow: hidden`, como en el diseño). Texto de Este portfolio sobre la cinta: todo pasa (mín. 4,53 la entradilla a 390 en oscuro). JS total en `/es/`: 4851 B sin comprimir.
- [x] **R6. `feat/redesign-stack`**: muro de palabras y 6 tarjetas.
  *Nota:* el resaltado al pasar el ratón por una tarjeta (borde y sus palabras del muro en acento) es solo CSS (`:has`), sin JS. El muro se mueve solo con CSS (no se arrastra, a diferencia del diseño, porque es decorativo y no es un grupo enfocable); se para con el botón de pausa, sin JS y con `prefers-reduced-motion`, y entonces sus filas no se parten. Contraste del h2 sobre la cinta: pasa (mín. 5,59).
- [x] **R7. `feat/redesign-ai`**: fichas y declaración.
  *Nota:* la sección conserva el id `ai` de la navegación (el diseño usa `ia`; el rótulo visible sigue siendo `~/ia`). Las fichas se reparten por el ancho (`left` en porcentaje en vez de los 284 px fijos del diseño), así que entre 1024 y 1180 px no se salen del contenedor; a 1152 px quedan igual. El rótulo «Fase · X» lleva `aria-hidden` (lo dice el h3); «Asignado a / Revisa» es una `<dl>` y la cita, `figure` + `blockquote` + `figcaption`.
  *Incidencia:* la entradilla, sobre la cinta, falla a 1280 en oscuro (mín. 4,04, p5 5,24); pasa en los demás casos. Va a la medición final de R10.
- [x] **R8. `feat/redesign-education`**: formación, idiomas y formación continua.
  *Acepta:* las certificaciones no se renderizan con `[]` y sí con un elemento de prueba.
  *Medido:* con `[]` no aparece el bloque; con un elemento de prueba (sin versionar) aparece una caja «Certificaciones» bajo Formación continua, con el enlace. El diseño no tiene esa caja: se hizo con sus mismas piezas (`.box3`, `.bxh`, `.lr`).
  *Nota:* los rótulos de caja («Formación académica», «Idiomas», «Formación continua») son h3 y el grado, el h4 de su caja. La escala MCER se calcula a partir de los exámenes (`level`, `done`). La barra indeterminada queda quieta, llena y atenuada sin JS y con `prefers-reduced-motion`, como en el diseño. `.ilink` pasa a `global.css`. Contraste del h2 sobre la cinta: pasa.
- [x] **R9. `feat/redesign-contact`**: contacto. Si se queda «ubicación: cualquiera, sin restricciones», se actualiza la spec §4 en esta rama.
  *Nota:* spec §4 (disponibilidad), §5 (Contacto como sección y Footer aparte) y §6.7 actualizadas. Contacto va dentro de `<main>` y a 136 px de Formación en todos los anchos, como en el diseño. Como allí, el «?» queda tras el ancho de la palabra rotativa más larga; medido: cabe a 390, 1024 y 1280 en ES y EN.
  *Incidencia (arreglada aquí):* las reglas que paran animaciones están en `@layer components`, y una animación declarada en el `<style>` de un componente (sin capa) les gana. La barra indeterminada de R8 no se paraba sin JS ni con movimiento reducido: `.indet` y `.ldot` pasan a `global.css`. Las animaciones y transiciones de los demás componentes ya tenían su propia regla de movimiento reducido.
- [x] **R10. `feat/redesign-footer`**: footer con los tres enlaces de contacto, idioma (enlaces de 44 px) y botón «Pausar animaciones».
  - El botón detiene todo lo que se mueve solo: carruseles, palabras rotativas, punto pulsante y barra indeterminada.
  - Cada carrusel se pausa también al recibir el foco de teclado.
  *Nota:* el footer va en `BaseLayout`, así que también sale en las páginas de R11. El cristal usa `--glass-bg` sin rebajar: el diseño lo deja al 85 %, por debajo del alfa 0,55 de la spec §7.3. Los enlaces y la píldora de idioma pasan de 40 a 44 px; «Accesibilidad» y el email ganan área de 44 px con un pseudoelemento, sin cambiar el aspecto.
  *Nota:* el botón de pausa no está en el diseño. Va en Preferencias, bajo el idioma, y se oculta sin JS. Guarda `motion=paused` y el anti-parpadeo lo restaura (283 B). Probado con clic, Enter, Espacio, recarga y foco visible.
  *Medición final de contraste:* `verify.mjs` ocultaba todo `.page-content`, cristal incluido, así que los fallos aplazados de texto sobre cristal eran falsos (subtítulo del hero, nota del puesto, «Cordoware»). Con fondos reales (solo el texto transparente y el movimiento en pausa) el footer pasa en todos los anchos. En oscuro fallan la descripción de Experiencia (3,17 a 390), la etiqueta «Proyecto personal» (3,65 a 390), el «~/» de IA (3,63 a 390) y la entradilla de IA (2,80 a 390; 4,22 a 1280). También el «~/» de Proyectos a 768 (2,86) y el de Formación a 1024 (2,96).
  *Corrección (`fix/ribbon-contrast`, aprobada por Guillermo sin capturas; lo revisa en el navegador):* desplazar la cinta no sirve (con −120, −60, +60 y +120 px los fallos pasan a otros textos). Paso 2 de la regla: velo radial local de `--bg` al 70 % (`.veil` en `global.css`, sin `backdrop-filter`) detrás de todos los rótulos `~/ruta`, la entradilla de IA, la descripción de Experiencia y la etiqueta de Este portfolio. Medido después en oscuro, ES y EN, a 390, 768, 1024 y 1280: todo pasa (mín. 5,17, la entradilla de IA a 768). Sin scroll horizontal a 390 y 1280. Los fallos del tema claro pasan a la tarea 13.
  *Incidencia:* el enlace «Accesibilidad» da 404 hasta R11.
- [x] **R11. `feat/redesign-a11y-statement`**: declaración de accesibilidad redactada como objetivo, con limitaciones conocidas, fecha y el email para avisar de problemas. No afirma conformidad.
  *Nota:* rutas en `PAGE_SLUGS` (`i18n/config.ts`) y `getPagePath`. `BaseLayout` recibe `page`. Fuera de la portada, las anclas de la cabecera y del footer llevan `/es/#id`, y los enlaces de idioma, la `canonical` y los `hreflang` apuntan a la declaración. «Accesibilidad» lleva `aria-current="page"` en la propia declaración. El email para avisar va sin asunto, porque `profile.mailSubject` es para ofertas.
  *Nota:* limitaciones, como pidió Guillermo: auditoría completa pendiente (tarea 14) y contraste («Algunos textos, sobre todo en el tema claro…», porque en oscuro también falla el idioma de la cabecera), que sustituyen a la 1 y la 3 del borrador. Se quita la frase de que la web en inglés enlaza al CV en español, porque el CV en inglés existe. Comprobadas las demás medidas: un solo h1 sin saltos de nivel, regiones, `lang`, `alt`, ningún `outline: none` y el enlace para saltar.
  *Nota:* áreas táctiles. El email grande (hero y contacto) y «Ver detalles» ganan área de 44 px con un pseudoelemento, sin cambiar el aspecto. «IA» / «AI» de la barra pasa de 39 a 44 px de ancho; la barra cabe de 1024 a 1440 px en ES y EN. Ningún área ampliada tapa otro control.
  *Medido:* sin scroll horizontal a 320, 390 y 1280. Contraste con fondos reales, en los dos temas, a 390, 768, 1024 y 1280: el texto de la declaración pasa. Falla solo el idioma actual de la cabecera: en claro, 3,90–4,21; en oscuro, 4,44 a 1024 en `/es/accesibilidad/` (con la página más corta, la cinta cae distinta bajo la barra). JS: `/es/` 5207 B, `/en/` 5504 B y la declaración 1100 B.
  *Decisión (Guillermo):* los puntos de la galería de MoodNest se quedan en 24 × 44, como desde R5, porque ensancharlos cambia el aspecto. La declaración y la spec §8 recogen la salvedad: las flechas de 48 px son la alternativa.
- [x] **R12. `docs/redesign-wrapup`**: JS total medido (spec §9 y CLAUDE.md) y estructura (§1, §4 y §5 de este plan).
  *Medido:* JS inline de cada página, sin comprimir y con gzip script a script: `/es/` 5207 / 2812 B, `/en/` 5504 / 3032 B y la declaración 1100 / 740 B. El reparto está en §4 y en la spec §9.
  *Nota:* supera el objetivo inicial de 2 KB; queda documentado el valor medido, sin fijar un límite nuevo.
  *Incidencia:* `robots.txt` no existe, aunque §1 lo daba por hecho; pasa a la tarea 17.

**Rediseño cerrado (R1–R12, 14 de diciembre de 2026).** Siguen las tareas 13–17.
- [x] **13. `feat/light-theme`**: pulir el tema claro y activar `prefers-color-scheme`; quitar la nota de §9.
  *Acepta:* contraste ≥ 4,5:1 en los peores puntos de la cinta bajo el texto; axe limpio en claro.
  *Nota:* los tokens claros ya vienen del diseño final (R1).
  *Pendiente (medido en claro con fondos reales tras los velos de `fix/ribbon-contrast`, ES y EN, a 390, 768, 1024 y 1280):*
  - Etiqueta «Proyecto personal» / «Personal project» de Este portfolio, a 390: 4,50 redondeado, por debajo de 4,5 por milésimas.
  - Estado «Finalizado» / «Completed» de Formación: 4,20–4,43 en todos los anchos; «Certificado» / «Certified»: 4,14–4,38 a 390 y 768. El fondo es uniforme: falla el color del estado, no la cinta.
  - Enlace del idioma actual en la cabecera («ES» en `/es/`, «EN» en `/en/`): 3,92–4,15 a 1024 y 1280; «EN», 4,45 a 768. En la declaración (R11), 3,90–4,21 de 390 a 1280.
  - Enlace «Este portfolio está diseñado…» / «This portfolio was designed…» de una ficha de IA, a 1024: 4,26 (p5 4,92); puede deberse al solape de las fichas.
  - Enlace del idioma actual en las preferencias del footer (con el estilo de la cabecera desde `fix/ajustes-1` y en vertical desde `fix/ajustes-2`, medido a 390 y 1280): en la declaración, a 390, 4,32 («ES» en `/es/accesibilidad/`) y 3,93 («EN» en `/en/accessibility/`). A 1280 y en la portada pasa (4,75–4,76). En oscuro pasa (mínimo 4,63).
  - No cuentan: los números 02 y 03 del acordeón (contorno decorativo, `aria-hidden`), el texto de los hitos cerrados, las fichas de IA solapadas y el chip bajo la máscara del borde del carrusel.
  *Corrección (aprobada por Guillermo, que lo revisó en el navegador):*
  - Los cinco fallos son texto en `--accent`: sobre su propio tinte al 14 % y sobre cristal. El `--accent` claro pasa de `#046C4E` a `#006043`, el candidato más claro que los hace pasar todos (`#006245` se queda en 4,44–4,47). Los candidatos se probaron inyectando el CSS, sin recompilar.
  - `--btn-bg` sigue en `#046C4E` (6,44:1 con blanco). La etiqueta de Este portfolio pasa sin tocar su velo. El tema oscuro no cambia. Spec §7.2 actualizada.
  *Medido después (build final, ES y EN, en los anchos donde fallaba):*
  - Etiqueta: 5,31 / 5,34 a 390.
  - Estado: «Finalizado» / «Completed», mín. 4,90; «Certificado» / «Certified», mín. 4,82.
  - Idioma actual de la cabecera: mín. 4,55 en la portada y 4,53 en la declaración (a 1024). Margen justo: volver a medir si cambian el cristal o la cinta bajo la cabecera.
  - Enlace de la ficha de IA: 5,07 / 5,03 a 1024.
  - Idioma actual del footer en la declaración: 5,03 / 4,56 a 390. A 1024 también fallaba (4,12 en ES) y ahora da 4,78.
  *Nota:* el anti-parpadeo sigue `prefers-color-scheme` sin elección guardada; con elección guardada, manda la elección; sin JS, oscuro. Se aplica antes de que exista `<body>`, así que no hay parpadeo: probado con 5 recargas con el sistema en claro. Pasa de 283 a 416 B; el JS total está actualizado en spec §9, §4 de este plan y CLAUDE.md. Nota temporal de §9 quitada. Sin scroll horizontal a 390 y 1280, en los dos temas.
  *Pendiente:* axe en claro no se ha pasado aquí; va con la auditoría de la tarea 14, en los dos temas. La limitación de contraste de la declaración se reescribe en la tarea 17.
- [x] **14. `chore/a11y-audit`**, en los dos temas.
  *Acepta:* Lighthouse ≥ 95 ×4 en móvil y escritorio; axe limpio; zoom al 200 % y 320 px correctos; navegación solo con teclado.
  *Nota:* repetir en toda la web la comprobación de WCAG 1.4.12 (line-height 1,5; letter-spacing 0,12em; word-spacing 0,16em; 2em tras los párrafos), que en la tarea 7 solo se hizo en la cabecera.
  *Nota:* comprobar la compatibilidad con Safari 16 y la cuota real de ese navegador. La Popover API llega en Safari 17: sin ella, el panel del menú móvil no se oculta. Con esos datos se decide si hace falta un fallback (la tarea 6 no añadió ninguno).
  *Nota (rediseño):* revisar 2.2.2 completo: el botón de pausa detiene todo lo que se mueve solo y cada carrusel se pausa con el foco de teclado. Revisar también los carruseles y el coverflow con teclado y lector de pantalla.
  *Nota (rediseño):* medir el rendimiento en móvil con hasta 8 elementos con `backdrop-filter` a la vez (Stack). Si cae, las tarjetas de Stack llevan fondo sólido en móvil.
  *Nota (rediseño):* repasar en toda la página, en los dos temas, el contraste del texto que va directamente sobre la cinta. Cada rama ya lo mide y lo corrige con la regla de la spec §7.3, porque en R1 el peor punto de toda la cinta no llega a 4,5:1 (ver R1).
  *Nota (rediseño):* la declaración de accesibilidad (R11) solo añade la conformidad con WCAG 2.2 AA después de esta auditoría.
  *Nota (R11):* la cabecera es de cristal y sticky, así que el contraste del idioma actual depende de la cinta que pasa por debajo. En oscuro da 4,44 a 1024 px en `/es/accesibilidad/` con la página arriba. Medirlo con scroll en todas las páginas; corregirlo cambia el aspecto de la cabecera. A 1024 px, la ficha siguiente de IA tapa un 10 % del enlace «Este portfolio está diseñado…».
  *Hecho en `chore/a11y-audit` (la tarea sigue abierta: faltan Lighthouse, axe, zoom al 200 % y lector de pantalla):*
  - Idioma actual de la cabecera, en oscuro, medido con scroll cada 80 px: caía a 3,09 en las portadas (pasan bajo la barra las capturas claras de MoodNest) y a 3,99 en la declaración (la cinta). Su tinte va ahora sobre `--solid` en lugar del cristal, solo en oscuro y en la cabecera: 7,39 en todas las posiciones, en las cuatro páginas, a 390, 1024 y 1280. El footer no cambia.
  - Enlace de la ficha de IA: por debajo de unos 1208 px, la ficha que lo lleva acorta sus líneas (`padding-right` con el solape del abanico), así que la siguiente ya no lo tapa: 0 % de 1024 a 1280, en ES y EN (antes, 15 % a 1024). A 1024 la ficha pasa de 356 a 406 px de alto y no llega a la cita.
  - WCAG 1.4.12 en `/es/`, `/en/` y las declaraciones, a 320 y 1280, también con cada hito del acordeón y con el menú abierto: nada se corta ni se solapa y no hay scroll horizontal. Para conseguirlo, las palabras rotativas comparten una celda de rejilla y cada una se anima por separado: la ventana sigue el interlineado y la palabra se parte si no cabe. Además, los emails se parten tras la @ (`<wbr>`), la etiqueta de los botones `.brp` puede pasar a dos líneas y llevan `overflow-wrap: anywhere` el nombre de MoodNest, su «Calificación», el título del grado y `.h2x`. Sin el espaciado, solo cambia la vista a 320 px: el email del hero y el de contacto pasan a dos líneas, porque con su flecha ya no cabían; «Descargar CV (PDF)» de contacto también, porque su flecha quedaba cortada; y la ventana de contacto parte las palabras largas, porque el «?» se cortaba 2 px en ES y 7 en EN. A 390 y 1280 no cambia nada.
  - 2.2.2: el botón de pausa, pulsado con Enter, detiene las 17 animaciones CSS y las 4 filas de carrusel; la pausa sigue tras recargar y se quita con Espacio. Los tres carruseles se paran con el foco de teclado y siguen al salir. Teclado en `/es/` a 1280: 57 paradas, todas con foco visible. El acordeón abre con Enter y con Espacio, y el hito abierto no se cierra. En la galería, cada captura se elige con Enter o Espacio, las flechas dan la vuelta y los puntos llevan `aria-pressed`.
  - Stack por debajo de 768 px: las tarjetas llevan `--solid`, sin `backdrop-filter` (spec §7.3). El texto sobre `--solid` da como mínimo 9,62 en oscuro y 7,31 en claro.
  - Safari anterior a 17: sin Popover API, `@supports not selector(:popover-open)` oculta el panel y le da fondo sólido. El script del menú lo abre y cierra con `data-open` y `aria-expanded`, y Esc lo cierra y devuelve el foco al botón. Se ha probado en Chromium, quitando la API para simularlo, no en un Safari real. El menú pasa de 321 a 635 B.
  *Medido en `docs/metrics` (Lighthouse 13.9.1, solo accesibilidad, en producción):* 100 en `/`, `/en/` y las dos declaraciones, en móvil y en escritorio, en los dos temas (el tema se fuerza con `--blink-settings=preferredColorScheme`). Fallaba `label-content-name-mismatch` (2.5.3, que no puntúa) en los dos «View repository» de `/en/`: su `aria-label` empieza ahora por el texto visible («View repository of MoodNest», «View repository of this portfolio»). Con el build de la rama: teclado y pausa (2.2.2) bien en las cuatro páginas a 1280 (57 paradas en las portadas, 31 en las declaraciones, todas con foco visible); 1.4.12 sin incidencias a 320, 640 y 1280, con cada hito del acordeón y el menú abierto; sin scroll horizontal a 320, 640 y 1280. 640 px equivale al zoom del 200 % a 1280.
  *Medido en `docs/metrics` (contraste de la cabecera con scroll cada 80 px):* en claro, el idioma actual bajaba a 2,47–2,67 en las portadas cuando pasa el retrato por debajo (4,00–4,50 en `/accesibilidad/`) y el otro idioma a 4,04–4,10; en oscuro, el otro idioma bajaba a 2,29–2,39 con las capturas de MoodNest, y «Contacto» y «Formación» a 3,78–3,82 a 1280.
  *Cerrada en `fix/header-contrast`:* la barra de la cabecera usa `--header-bg`, el color de `--glass-bg` con el alfa mínimo con el que todos sus textos pasan 4,5:1 en cualquier posición de scroll: 0,76 en oscuro (lo fija el otro idioma) y 0,87 en claro (el idioma actual). El panel del menú móvil sigue con `--glass-bg`. En oscuro se queda el tinte del idioma actual sobre `--solid`, porque sin él haría falta 0,82. Medido con scroll cada 8 px, a 390, 1024 y 1280, en los dos temas: mínimo 4,63 en oscuro y 4,58 en claro en `/` y `/en/`, y 6,65 y 5,12 en las declaraciones. Se quitan de la declaración la limitación de la cabecera y la excepción de la frase del contraste.
- [x] **15. `feat/seo-assets`**: OG (según tu diseño) + revisión de la traducción EN. El favicon llega con el rediseño (R2).
  *Acepta:* OG válido en el depurador de LinkedIn; EN revisado por ti.
  *Hecho en `feat/seo-assets` (textos pendientes de tu aprobación; falta el depurador de LinkedIn, que necesita el sitio desplegado, y tu revisión del EN):*
  - Imagen OG por idioma, `public/og/og-es-v2.png` y `og-en-v2.png` (sufijo `-v2` desde `fix/og-cache`, para que LinkedIn descargue la imagen de nuevo en vez de su miniatura en caché), de 1200 × 630, generadas con `scripts/make-og.mjs`: fondo `--bg`, la cinta de la web en el lado derecho, el monograma, `hero.name` y `profile.role` en el acento. Contraste del texto sobre su fondo: 17,38 el nombre y 10,35 el rol. `SeoHead` emite `og:image` (URL absoluta), su tipo, `width`, `height`, `og:image:alt` (`meta.ogImageAlt`) y `twitter:card` `summary_large_image`.
  - `feat/og-photo`: la OG reproduce el diseño de `ContenidoMedia/og-referencia.pdf` (1200 × 630 pt, sin versionar): el monograma con `~/portfolio`, el nombre en dos líneas, el rol con una palabra en el acento, una línea de tecnologías y otra del grado en la fuente monoespaciada de la web, y a la derecha el retrato del hero sobre la cinta. Los textos van en `meta.ogCard`. Medida contra la referencia: los textos coinciden a 1–3 px, la cara del retrato a 1 px y la cinta se encuadra con `viewBox="-110 3150 1456 764"`, que es el encuadre que menos difiere. La cinta de la referencia es algo más luminosa en el borde derecho, y ni un filtro de brillo ni el halo del hero la acercan más. El velo es sólido hasta 600 px, así que todo el texto va sobre `--bg`: el contraste mínimo es 9,96 (las letras del monograma); 10,09 el gris, 10,35 el acento y 17,48 el blanco. `SeoHead` añade `og:site_name` (`meta.siteName`), un `theme-color` por tema con el `--bg` de cada uno, leído de `global.css` al compilar (sigue al tema del sistema, no al botón), y en las portadas un JSON-LD `Person` con `name` (nombre completo), `alternateName` (`hero.name`), `jobTitle`, `url`, `image` (la OG), `sameAs` (GitHub y LinkedIn) y `email`. El JSON-LD no cuenta como JS: unos 400 B por portada. El `<title>` y `og:title` de las portadas llevan el nombre completo; el nombre grande de la web sigue siendo «Guillermo Palacios».
  - 404 bilingüe (`src/pages/404.astro`, `dist/404.html`): la cinta, una tarjeta de cristal con el monograma, un `h1` con los dos títulos (el inglés con `lang="en"`) y un botón a `/es/` y otro a `/en/`; siempre `noindex`. Sin cabecera ni pie, porque enlazan a páginas de un idioma. Comparte con `BaseLayout` lo común del `<head>` (`HeadCommon`: anti-parpadeo, favicons y precarga de fuentes). Contraste mínimo de sus textos: 6,95 en oscuro y 6,44 en claro; WCAG 1.4.12 a 320 y 1280 sin incidencias.
  - Meta descriptions de unos 150 caracteres para las portadas y las declaraciones.
- [x] **16. `docs/metrics`**: Lighthouse real del sitio desplegado → JSON del proyecto 2.
  *Acepta:* cifras de una medición real, con el informe guardado.
  *Hecho en `docs/metrics`:* informes del sitio publicado en `docs/lighthouse/` (`/`, Lighthouse 13.6.0, 19 de diciembre de 2026): 100 en Performance, Accessibility, Best Practices y SEO, en móvil y en escritorio. Las cifras van en `projects.portfolio.metrics` de los dos JSON, y en `dist/` ya no queda ningún `TODO`.
- [ ] **17. `chore/pre-launch`**:
  - `SITE_INDEXABLE = true`: se quita `noindex`, se crea `robots.txt` (aún no existe) y el sitemap queda activo.
  - `dist/` sin ningún `TODO` (búsqueda en el build).
  - CV en inglés en `public/cv/` y enlazado en `/en/`.
  - URLs reales de MoodNest y del portfolio.
  - Revisión manual de que los PDF de `public/cv/` no exponen teléfono ni dirección.
  - Sitemap configurado con i18n y `dist/` con las URLs de `/` y `/en/` (desde `feat/root-es`; las redirecciones de `/es/` no entran).
  - Revisar y reescribir la declaración de accesibilidad con el resultado de la auditoría (tarea 14); es lo último antes del lanzamiento.
  *Acepta:* los siete puntos verificados y el sitio indexable en producción.
  *Preparado en `chore/pre-launch-prep`, con `SITE_INDEXABLE` todavía en `false`:*
  - `robots.txt` sale de `src/pages/robots.txt.ts`: siempre permite rastrear, porque una página bloqueada no deja ver su `noindex`, y solo con `true` añade `Sitemap:` con `sitemap-index.xml`. El sitemap (`astro.config.mjs`) lista las cuatro páginas con los mismos `hreflang` que su `<head>`, `x-default` incluido; la integración no puede emparejarlas sola porque la declaración cambia de slug. Quedan fuera la redirección de `/` y la 404. Probado en local con `true`, sin commitearlo: `robots.txt` con la línea `Sitemap`, `sitemap-0.xml` con las cuatro URLs y sus alternates, y sin `noindex` salvo en la 404. Con `false`, sin sitemap ni línea `Sitemap`.
  - `TODO` en `dist/`: solo quedan los de las métricas de Lighthouse, en `/es/` y `/en/` (tarea 16).
  - `/en/` y `/en/accessibility/` enlazan `cv-en.pdf`, que está en inglés. Los repositorios de MoodNest y del portfolio responden 200 sin sesión y son públicos; el del portfolio coincide con el `origin` de git.
  - Pendiente para el lanzamiento: poner `SITE_INDEXABLE` en `true`, la revisión manual de los PDF y la reescritura de la declaración. Esta ya tiene desfasada la limitación del menú en Safari anterior a 17, que se corrigió en la tarea 14.
  *Hecho en `chore/launch`:* `SITE_INDEXABLE = true`. En `dist/` no queda `noindex` en `/`, `/en/` ni en las dos declaraciones; lo llevan la 404 y las redirecciones de `/es/`. `robots.txt` tiene la línea `Sitemap`, y `sitemap-0.xml` lista las cuatro URLs con sus `hreflang`. Los únicos `TODO` del build son los de las métricas de Lighthouse en `/` y `/en/` (tarea 16). Siguen pendientes la revisión manual de los PDF y la reescritura de la declaración.
  *En `docs/metrics`:* declaración reescrita con el estado real y fecha del 19 de diciembre de 2026. Mantiene el objetivo WCAG 2.2 AA sin afirmar conformidad, porque nadie ha auditado el sitio de forma independiente. Añade la parte «Qué se ha comprobado», que pasa a la spec §6.8. Quita las limitaciones que ya no son ciertas: la auditoría pendiente y el menú en Safari anterior a 17. El contraste se reescribe con lo medido en la cabecera (tarea 14), y se añaden la falta de auditoría externa, de pruebas con lectores de pantalla y de pruebas en Safari.

## Verificación global
`npm run lint && npm run check && npm run build && npm run preview`. Después: axe y Lighthouse (móvil y escritorio, los dos temas) sobre `/es/` y `/en/`, navegación solo con teclado, 320 px, zoom al 200 % y una pasada sin `backdrop-filter`.

## Pendientes (`TODO`, no bloquean hasta la tarea 17)
URLs · frase opcional de la sección de IA (R7). Pendientes de tu aprobación (tarea 15): meta descriptions, alt de la imagen OG y textos de la 404.
