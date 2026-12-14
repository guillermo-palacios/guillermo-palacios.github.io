# Textos del rediseño (R2–R11): aprobados

Aprobados el 14 de diciembre de 2026, con dos decisiones: el enlace de los créditos del footer es «Ver detalles» / «See details», y el terminal de Este portfolio mantiene «accesibilidad: WCAG 2.2 AA.» como el diseño (no se aplica la propuesta del punto 13).

Fuente: `ContenidoMedia/diseno-portfolio/referencia/pagina-oscuro.html` (los textos de `pagina-claro.html` son idénticos). Comparado con `src/content/es.json`, `en.json` y la spec §4 y §6 a fecha de 14 de diciembre de 2026.

- **Parte 1:** frases que cambian afirmaciones sobre ti, para revisarlas una a una.
- **Parte 2:** una tabla por sección con clave JSON, texto ES del diseño y borrador EN.
- **Parte 3:** textos que no están en el diseño y que redacto yo.

Convenciones:

- «(=)» junto a la clave indica que el texto ya está así en los JSON.
- Las claves nuevas son una propuesta: la estructura definitiva se ajusta en la rama de cada sección.
- Las listas de tecnologías son iguales en ES y EN.
- El diseño escribe con mayúscula inicial algunos textos que en el JSON van en minúscula y se capitalizan al pintar (`capitalizeFirst`). Aquí van tal como se ven.

---

## Parte 1. Afirmaciones sobre ti (una a una)

Cada punto indica qué dice ahora la web (o la spec), qué dice el diseño y qué cambia. Puedes contestar por número: «1 ok, 2 cambiar a…».

### Hero

**1. Rol con palabra rotativa**

- Ahora: «Ingeniero de Software».
- Diseño: «Ingeniero de Software **backend / full-stack / con IA**».
- Qué cambia: tres etiquetas nuevas. «Con IA» es ambiguo: puede leerse como que desarrollas sistemas de IA, no solo que trabajas con ella. El borrador EN lo resuelve con «AI-assisted».

**2. Entradilla del hero**

- Ahora: «Ingeniero Informático (Ingeniería del Software). Backend, full-stack y desarrollo asistido por IA.»
- Diseño: «Soy Ingeniero Informático especializado en el diseño y desarrollo de software, con experiencia práctica como perfil Full-Stack. Participo en las distintas fases del ciclo de vida del producto, colaborando en equipos técnicos e integrando herramientas de IA en mis procesos de desarrollo.»
- Qué cambia:
  - Afirma que estás «especializado en el diseño y desarrollo de software».
  - Afirma que «participas» y «colaboras en equipos técnicos» en presente. Las prácticas terminaron en julio de 2026, y la frase puede leerse como un empleo actual.

**3. Carrusel del hero: 28 tecnologías**

Java, Spring Boot, React, C#, ASP.NET MVC, TypeScript, MongoDB, SQL Server, Docker, Git, Tailwind CSS, Python, JavaScript, .NET Framework, Astro, Entity Framework, JUnit, HTML5, GitHub, ASP.NET Identity, C++, Mockito, CSS3, JWT, SQL, Postman, Bootstrap 5 y C.

- Qué cambia: aparecen a la vista del primer pantallazo, todas al mismo nivel, y entran **TypeScript**, **Astro** y **.NET Framework**, que hoy no están en el stack (ver el punto 14).

### Experiencia (Cordoware)

**4. Contexto del equipo**

- Ahora: «equipo de 3 desarrolladores con control de versiones compartido.»
- Diseño: «Desarrollo en equipo con otros desarrolladores utilizando un sistema de control de versiones (VCS).»
- Qué cambia: desaparece el tamaño del equipo (3).

**5. Hito 1 · «CRM corporativo»** (antes «CRM corporativo (full-stack)»)

- Ahora: «implementación end-to-end (controladores, servicios y vistas) de los módulos comerciales de Presupuestos, Pedidos, Albaranes y Facturas, con la lógica de negocio y los flujos de conversión entre documentos. Fue el módulo más complejo del periodo. Optimización de Data Annotations para garantizar la integridad de datos.»
- Diseño: «Participación en el desarrollo integral de los módulos de gestión comercial, abarcando presupuestos, pedidos, albaranes y facturación, así como sus principales procesos de negocio.»
- Qué cambia:
  - Pasa de «implementación end-to-end» a «participación».
  - Desaparecen «controladores, servicios y vistas», «flujos de conversión entre documentos» y «el módulo más complejo del periodo».
  - Data Annotations pasa al hito 2.

**6. Hito 2 · «Modernización de software legacy»** (mismo título)

- Ahora: «refactorización y actualización de sistemas heredados en producción hacia una arquitectura de componentes y estándares visuales modernos, preservando la lógica de negocio original.»
- Diseño: «Modernización y refactorización de sistemas heredados en producción hacia una arquitectura de componentes y estándares visuales actuales, preservando la lógica de negocio original. Revisión y optimización de Data Annotations para reforzar la validación y la integridad de los datos.»
- Qué cambia: se añade «Revisión y optimización de Data Annotations» (antes estaba en el CRM).

**7. Hito 3 · «Bases de datos y seguridad»** (antes «Backend y e-commerce»)

- Ahora: «modelado de base de datos relacional con Entity Framework (Code-First), paso de procesos a comunicación asíncrona (AJAX/JSON/jQuery) y navegación condicional con seguridad mediante ASP.NET Identity.»
- Diseño: «Modelado y gestión de bases de datos relacionales mediante Entity Framework (Code-First), ejecución de migraciones y evolución de esquemas. Implementación de comunicación asíncrona mediante AJAX/JSON y gestión de autenticación y accesos con ASP.NET Identity.»
- Qué cambia:
  - Se añaden «gestión de bases de datos», «ejecución de migraciones y evolución de esquemas» y «gestión de autenticación y accesos».
  - Desaparecen «e-commerce», «navegación condicional» y jQuery.

**8. Tecnologías de Cordoware**

- Ahora: C#, ASP.NET Framework, SQL Server, JavaScript, jQuery, HTML5, CSS3, Bootstrap 5.
- Diseño: C#, .NET Framework, ASP.NET MVC, ASP.NET Identity, Entity Framework, SQL Server, SQL, JavaScript, HTML5, CSS3, Bootstrap 5.
- Qué cambia:
  - Salen «ASP.NET Framework» y **jQuery**. Con esto, jQuery deja de aparecer en toda la web; la spec §6.4 decía que solo quedaba como chip aquí.
  - Entran .NET Framework, ASP.NET MVC, ASP.NET Identity, Entity Framework y SQL.

### Proyectos

**9. Resumen de MoodNest**

- Ahora: «aplicación web de seguimiento diario del estado de ánimo frente al estrés y la hiperdigitalización. Registro contextualizado de emociones y actividades, con un módulo completo de análisis de datos.»
- Diseño: «Aplicación web para fomentar el autoconocimiento emocional y gestionar el impacto del estrés y la hiperdigitalización en el bienestar. Permite registrar estados de ánimo y actividades diarias y analizarlos para identificar patrones y tendencias.»

**10. MoodNest · «Decisiones de arquitectura»** (nuevo)

- Diseño: «Arquitectura desacoplada por capas, separando presentación, lógica de negocio y persistencia mediante una API REST. Organización modular con React y Spring Boot, persistencia NoSQL con MongoDB y autenticación Stateless mediante JWT.»

**11. MoodNest · «Testing»** (nuevo)

- Diseño: «JUnit · Mockito · Postman. Validación de requisitos no funcionales: rendimiento, seguridad, usabilidad.»
- La validación de requisitos no funcionales ya estaba en «Ingeniería aplicada», que no cambia: ahora aparece dos veces.

**12. Tecnologías de MoodNest**

- Se añade **GitHub** a las 11 actuales.

**13. Este portfolio · «accesibilidad: WCAG 2.2 AA.»**

- La spec ya lo dice como decisión. Pero en el terminal del diseño, `accesibilidad: WCAG 2.2 AA.` se lee como que el sitio cumple el nivel AA.
- La declaración de R11 **no puede afirmar conformidad** hasta la auditoría de la tarea 14, así que las dos frases chocan.
- Propuesta: «accesibilidad: objetivo WCAG 2.2 AA.» / «accessibility: targeting WCAG 2.2 AA.», hasta la tarea 14.

### Stack

**14. Seis bloques sin niveles**

| Bloque | Tecnologías |
|---|---|
| Lenguajes | Java, C#, JavaScript, TypeScript, Python, C, C++, SQL |
| Frontend | React, Astro, HTML5, CSS3, Tailwind CSS, Bootstrap 5 |
| Backend | Spring Boot, .NET Framework, ASP.NET MVC, ASP.NET Identity, JWT |
| Bases de datos | SQL Server, MongoDB, Entity Framework |
| Testing | JUnit, Mockito, Postman |
| DevOps y control de versiones | Git, GitHub, Docker |

- Entran: **TypeScript**, **Astro** y **.NET Framework**.
- Salen: **APIs REST** y **diseño responsive**.
- Se separan: «autenticación (JWT, ASP.NET Identity)» pasa a JWT y ASP.NET Identity; «HTML5/CSS3» a HTML5 y CSS3; «Git/GitHub» a Git y GitHub; «ASP.NET (MVC)» pasa a «ASP.NET MVC».
- Desaparece el nivel «secundario»: C, C++, Bootstrap 5 y Postman quedan al mismo nivel que el resto.
- Entity Framework pasa de Backend a Bases de datos, y Docker a «DevOps y control de versiones».

### Cómo trabajo con IA

**15. Entradilla** (nueva)

- Diseño: «Trabajo con IA como con un equipo: le proporciono contexto, defino objetivos y asigno tareas claras, validando cada resultado mediante una metodología de ingeniería.»

**16. Fase «Planificar»**

- Ahora: «Planificación del desarrollo y separación del trabajo en tareas.»
- Diseño: «Definición del alcance y división del desarrollo en tareas pequeñas y verificables.»
- Qué cambia: se añade «definición del alcance».

**17. Fase «Diseñar»** (nueva)

- Diseño: «Generación de varias direcciones de diseño en paralelo, las comparo, itero sección a sección y decido el resultado. *Este portfolio está diseñado así.*» El enlace lleva a Este portfolio.

**18. Ficha de cada fase: «Asignado a: IA · Revisa: Guillermo»**

- Se repite en las cuatro fases. Afirma que en todas el trabajo lo hace la IA y tú lo revisas.

**19. Cita** (nueva; rellena el `TODO` opcional de la spec §6.5)

> «Mi papel no se limita a dirigir el trabajo de la IA, sino también a evaluar críticamente sus resultados.»
>
> «Compruebo que cada solución cumpla los requisitos, sea coherente con la arquitectura del proyecto, resulte segura y esté correctamente probada.»
>
> «También reviso el código, las dependencias, los casos límite y cualquier información generada, asegurándome de comprender y poder justificar cada decisión antes de darla por válida.»
>
> — Guillermo Palacios García

- Va firmada con tu nombre: es una cita literal tuya.

### Formación e idiomas

**20. Fechas y estado del grado** (nuevo)

- Diseño: «Sept. 2022 – jun. 2026» · «Finalizado».
- Ni la spec ni la web dan fechas ni dicen que el grado esté terminado.

**21. Inglés B1**

- Ahora: «inglés B1 acreditado».
- Diseño: «B1 Preliminary» · «Cambridge English» · «Certificado».
- Qué cambia: se nombran el examen y el organismo.

**22. Inglés B2** (nuevo)

- Diseño: «B2 First» · «Cambridge English» · «En preparación».
- Lo resume la escala MCER: «Inglés: B1 certificado; preparando B2».

**23. Formación continua**

- El texto no cambia y se añade el estado «En curso».

### Contacto

**24. Estado**

- Ahora: «disponible para incorporación como Desarrollador / Ingeniero de Software Junior o proyectos.»
- Diseño: «estado: disponible para nuevos retos».
- Qué cambia: desaparecen el nivel («Junior»), el puesto buscado y «o proyectos».

**25. Ubicación**

- Ahora: «presencial en Córdoba capital · híbrido en Córdoba y alrededores · remoto en toda España».
- Diseño: «ubicación: cualquiera, sin restricciones».
- Qué cambia: amplía la disponibilidad a cualquier lugar, también fuera de España y con traslado. Si se queda, R9 actualiza la spec §4.
- El footer sigue diciendo «Córdoba, España», que es donde vives y no contradice nada.

**26. Titular rotativo**

- Diseño: «¿Buscas a alguien para **desarrollo full-stack / desarrollo backend / ingeniería del software / desarrollo con IA / desarrollo de proyectos / DevOps / CI/CD**?»
- Qué cambia:
  - **DevOps** y **CI/CD** no aparecen en la spec como experiencia; solo Docker y Git/GitHub. El único CI/CD que hay es el workflow de despliegue de este portfolio.
  - «Desarrollo con IA» tiene la misma ambigüedad que el punto 1.
  - «Desarrollo de proyectos» es vago, pero no afirma nada nuevo.

**27. Entradilla de contacto** (nueva)

- Diseño: «Ingeniero Informático con experiencia full-stack, criterio de ingeniería del software y un flujo de trabajo con IA aplicado a proyectos reales. Si tu equipo está creciendo, me encantará conocer el proyecto.»

### Footer

**28. Créditos** (nuevo)

- Diseño: «Diseñado con IA y desarrollado con Astro, TypeScript y Tailwind CSS.» y el enlace «Ver detalles», que lleva a Este portfolio.

---

## Parte 2. Textos por sección

Los rótulos de ruta del diseño (`~/experiencia`…) van en el JSON sin el prefijo; el prefijo `~/` va en `ui.pathPrefix`, igual en los dos idiomas.

### R2 · Cabecera (ya hecha y en los JSON)

R2 está terminada: todos estos textos están ya en los JSON y coinciden con el diseño. Van aquí solo para tenerlos completos.

| Clave | ES (diseño) | EN |
|---|---|---|
| `ui.brand` (=) | Guillermo Palacios | Guillermo Palacios |
| `ui.homeLink` (=) | Guillermo Palacios, ir al inicio | Guillermo Palacios, go to top |
| `ui.nav.label` (=) | Principal | Main |
| `ui.nav.items[].label` (=) | Experiencia · Proyectos · Stack · IA · Formación · Contacto | Experience · Projects · Stack · AI · Education · Contact |
| `ui.languages.label` (=) | Idioma | Language |
| `ui.languages.items` (=) | ES / EN (nombres accesibles «ES, Español» / «EN, English») | Igual |
| `ui.menu.label` (=) | Abrir menú | Open menu |
| `ui.menu.panelLabel` (=) | Menú | Menu |
| `ui.theme.toLight` / `toDark` (=) | Cambiar a tema claro / Cambiar a tema oscuro | Switch to light theme / Switch to dark theme |
| `ui.downloadCv` (=) | Descargar CV | Download CV |
| `hero.cta.cv` (=), en el panel del menú | Descargar CV (PDF) | Download CV (PDF) |

### R3 · Hero

| Clave | ES (diseño) | EN (borrador) |
|---|---|---|
| `hero.name` (=) | Guillermo Palacios | Guillermo Palacios |
| `hero.roleLine` (nueva, sustituye a `hero.role`) | Ingeniero de Software {word} | {word} Software Engineer |
| `hero.roleWords` (nueva) | backend · full-stack · con IA | Backend · Full-stack · AI-assisted |
| `hero.subtitle` | Soy Ingeniero Informático especializado en el diseño y desarrollo de software, con experiencia práctica como perfil Full-Stack. Participo en las distintas fases del ciclo de vida del producto, colaborando en equipos técnicos e integrando herramientas de IA en mis procesos de desarrollo. | I'm a Computer Engineer specializing in software design and development, with hands-on experience as a full-stack developer. I take part in every stage of the product lifecycle, working in technical teams and bringing AI tools into my development process. |
| `hero.portraitAlt` | Retrato de Guillermo Palacios sonriendo, con traje oscuro, camisa blanca y corbata verde, con los brazos cruzados | Portrait of Guillermo Palacios smiling, wearing a dark suit, white shirt and green tie, with his arms crossed |
| `profile.mailSubject` (nueva; la usan hero y contacto) | Oportunidad para Guillermo | Opportunity for Guillermo |
| `hero.cta.cv` (=) | Descargar CV (PDF) | Download CV (PDF) |
| `ui.social.linkedin` / `github` (=), ahora `aria-label` y `title` de botones de icono | LinkedIn / GitHub | LinkedIn / GitHub |
| `hero.technologies` (nueva) | Las 28 del punto 3, en ese orden | Igual |
| `hero.cta.contact` | Se elimina («Contactar»): lo sustituye el email grande | Se elimina |

*Nota:* en inglés, «Software Engineer backend» no suena natural. Por eso propongo `roleLine` con un hueco `{word}`, que en EN va delante: «Backend Software Engineer». La alternativa sin tocar el orden sería «Software Engineer · backend».

### R4 · Experiencia

| Clave | ES (diseño) | EN (borrador) |
|---|---|---|
| `experience.path` (nueva) | experiencia | experience |
| `experience.title` (=) | Experiencia | Experience |
| `items[0].role` | Desarrollador Web Full-Stack | Full-Stack Web Developer |
| `items[0].roleNote` (nueva) | (contrato de prácticas) | (internship contract) |
| `items[0].company` (=) | Cordoware | Cordoware |
| `items[0].period` (=) | Febrero 2026 – julio 2026 | February 2026 – July 2026 |
| `items[0].location` (=) | Córdoba, presencial | Córdoba, on-site |
| `items[0].context` | Desarrollo en equipo con otros desarrolladores utilizando un sistema de control de versiones (VCS). | Team development alongside other developers, using a version control system (VCS). |
| `items[0].description` (=) | Desarrollo web full-stack cubriendo el ciclo de vida completo del software. | Full-stack web development covering the complete software lifecycle. |
| `highlights[0].title` | CRM corporativo | Corporate CRM |
| `highlights[0].text` | Participación en el desarrollo integral de los módulos de gestión comercial, abarcando presupuestos, pedidos, albaranes y facturación, así como sus principales procesos de negocio. | Contribution to the full development of the sales management modules, covering quotes, orders, delivery notes and invoicing, as well as their main business processes. |
| `highlights[1].title` (=) | Modernización de software legacy | Legacy software modernization |
| `highlights[1].text` | Modernización y refactorización de sistemas heredados en producción hacia una arquitectura de componentes y estándares visuales actuales, preservando la lógica de negocio original. Revisión y optimización de Data Annotations para reforzar la validación y la integridad de los datos. | Modernization and refactoring of legacy systems in production towards a component-based architecture and current visual standards, preserving the original business logic. Review and optimization of Data Annotations to strengthen data validation and integrity. |
| `highlights[2].title` | Bases de datos y seguridad | Databases and security |
| `highlights[2].text` | Modelado y gestión de bases de datos relacionales mediante Entity Framework (Code-First), ejecución de migraciones y evolución de esquemas. Implementación de comunicación asíncrona mediante AJAX/JSON y gestión de autenticación y accesos con ASP.NET Identity. | Relational database modeling and management with Entity Framework (Code-First), running migrations and evolving schemas. Implementation of asynchronous communication with AJAX/JSON, and authentication and access management with ASP.NET Identity. |
| `items[0].chips` | Las 11 del punto 8 | Igual |
| `experience.technologiesLabel` (=), ahora `aria-label` de la lista de chips | Tecnologías utilizadas | Technologies used |
| `experience.labels`, `highlights[].tab` | Se eliminan | Se eliminan |

La numeración 01–03 del acordeón la genera el componente.

### R5 · Proyectos

**MoodNest**

| Clave | ES (diseño) | EN (borrador) |
|---|---|---|
| `projects.path` (nueva) | proyectos | projects |
| `projects.title` (=) | Proyectos | Projects |
| `moodnest.tag` (nueva) | TFG | Bachelor's thesis |
| `moodnest.name` (=) | MoodNest | MoodNest |
| `moodnest.summary` | Aplicación web para fomentar el autoconocimiento emocional y gestionar el impacto del estrés y la hiperdigitalización en el bienestar. Permite registrar estados de ánimo y actividades diarias y analizarlos para identificar patrones y tendencias. | Web application that encourages emotional self-awareness and helps manage the impact of stress and hyper-digitalization on well-being. It lets users log their moods and daily activities and analyze them to spot patterns and trends. |
| `moodnest.grade` (sustituye a `context`) | 9,5 | 9.5 |
| `moodnest.gradeSr` (solo lector, del diseño) | TFG con calificación 9,5. | Bachelor's thesis graded 9.5 out of 10. |
| `moodnest.gradeLabel` (dos líneas) | Calificación / del TFG | Thesis / grade |
| `moodnest.repoCta` | Ver repositorio | View repository |
| `moodnest.pillars[0]` (=) | **Ingeniería aplicada:** Ciclo de vida completo (requisitos, arquitectura física/lógica/de datos, implementación, testing y validación de requisitos no funcionales: rendimiento, seguridad, usabilidad). Gestión ágil con GitHub: Issues, Milestones y tablero Kanban. | **Applied engineering:** Complete lifecycle (requirements, physical/logical/data architecture, implementation, testing and validation of non-functional requirements: performance, security, usability). Agile management with GitHub: Issues, Milestones and Kanban board. |
| `moodnest.pillars[1]` (nuevo) | **Decisiones de arquitectura:** Arquitectura desacoplada por capas, separando presentación, lógica de negocio y persistencia mediante una API REST. Organización modular con React y Spring Boot, persistencia NoSQL con MongoDB y autenticación Stateless mediante JWT. | **Architecture decisions:** Decoupled layered architecture, separating presentation, business logic and persistence through a REST API. Modular organization with React and Spring Boot, NoSQL persistence with MongoDB and stateless authentication with JWT. |
| `moodnest.pillars[2]` (nuevo) | **Testing:** JUnit · Mockito · Postman. Validación de requisitos no funcionales: rendimiento, seguridad, usabilidad. | **Testing:** JUnit · Mockito · Postman. Validation of non-functional requirements: performance, security, usability. |
| `moodnest.stack` | Las 11 actuales + GitHub | Igual |
| `moodnest.gallery.label` | Capturas de MoodNest | MoodNest screenshots |
| `moodnest.gallery.roleDescription` | carrusel | carousel |
| `moodnest.gallery.captions` | Inicio · Dashboard · Calendario · Evolución · Análisis | Home · Dashboard · Calendar · Mood over time · Analysis |
| `moodnest.gallery.current` | Captura actual: {caption} | Current screenshot: {caption} |
| `moodnest.gallery.show` | Ver captura: {caption} | Show screenshot: {caption} |
| `moodnest.gallery.prev` / `next` | Captura anterior / Captura siguiente | Previous screenshot / Next screenshot |
| `moodnest.gallery.pick` | Elegir captura | Choose a screenshot |
| `moodnest.gallery.counter` | {n} / 5 · {caption} | {n} / 5 · {caption} |
| `screenshotAlts[0]` | Página de inicio de MoodNest con el titular «Toma el control de tu bienestar emocional» y el botón para empezar el diario | MoodNest home page (interface in Spanish) with a headline about taking control of your emotional well-being and the button to start the diary |
| `screenshotAlts[1]` | Dashboard de MoodNest con el saludo, el botón «Registrar mi día» y los últimos cinco registros | MoodNest dashboard with the greeting, the button to log the day and the last five entries |
| `screenshotAlts[2]` | Calendario de MoodNest con el historial de junio de 2026 y el detalle del día seleccionado | MoodNest calendar with the June 2026 history and the details of the selected day |
| `screenshotAlts[3]` | Estadísticas de MoodNest: gráfico de evolución del estado de ánimo a lo largo del año | MoodNest statistics: chart of mood over the year |
| `screenshotAlts[4]` | Estadísticas de MoodNest: comparación con y sin amigos, días de la semana y distribución global | MoodNest statistics: comparison with and without friends, days of the week and overall distribution |

*Nota:* «out of 10» en `gradeSr` (EN) no está en el diseño. Lo añado porque un lector anglosajón no conoce la escala española de 0 a 10. Si prefieres no añadirlo: «Bachelor's thesis graded 9.5.».

**Este portfolio**

| Clave | ES (diseño) | EN (borrador) |
|---|---|---|
| `portfolio.tag` (nueva) | Proyecto personal | Personal project |
| `portfolio.name` (=) | Este portfolio | This portfolio |
| `portfolio.summary` (=) | Sitio estático bilingüe construido con Astro, TypeScript y Tailwind, desarrollado con flujo asistido por IA (Claude Code). | Bilingual static site built with Astro, TypeScript and Tailwind, developed with an AI-assisted workflow (Claude Code). |
| `portfolio.chips` (nueva) | Astro · TypeScript · Tailwind CSS | Igual |
| `portfolio.repoCta` | Ver repositorio | View repository |
| `portfolio.terminalTitle` (nueva) | portfolio | portfolio |
| `portfolio.decisions[0]` | rendimiento: JS mínimo, fuentes autoalojadas, imágenes AVIF/WebP. | performance: Minimal JS, self-hosted fonts, AVIF/WebP images. |
| `portfolio.decisions[1]` | accesibilidad: WCAG 2.2 AA. (ver el punto 13) | accessibility: WCAG 2.2 AA. |
| `portfolio.decisions[2]` | tema claro/oscuro: Tokens CSS. | light/dark theme: CSS tokens. |
| `portfolio.decisions[3]` | glassmorphism: Con fallbacks. | glassmorphism: With fallbacks. |
| `portfolio.metrics` | lighthouse: TODO · métricas Lighthouse (mediciones reales tras desplegar) | lighthouse: TODO · Lighthouse metrics (real measurements after deployment) |
| `projects.labels` | Se eliminan; «Ingeniería aplicada» pasa a los pilares | Se eliminan |

### R6 · Stack

| Clave | ES (diseño) | EN (borrador) |
|---|---|---|
| `stack.path` (nueva) | stack | stack |
| `stack.title` (=) | Stack tecnológico | Tech stack |
| `stack.groups[0].area` | Lenguajes | Languages |
| `stack.groups[1].area` | Frontend | Frontend |
| `stack.groups[2].area` | Backend | Backend |
| `stack.groups[3].area` | Bases de datos | Databases |
| `stack.groups[4].area` | Testing | Testing |
| `stack.groups[5].area` | DevOps y control de versiones | DevOps and version control |
| `stack.groups[].items` | Las del punto 14 | Igual |
| `stack.columns`, `rows` | Se eliminan (Área, Principal, Secundario) | Se eliminan |

El muro de palabras se genera a partir de `groups` y la numeración 01–06, en el componente.

### R7 · Cómo trabajo con IA

| Clave | ES (diseño) | EN (borrador) |
|---|---|---|
| `ai.path` (nueva) | ia | ai |
| `ai.title` (=) | Cómo trabajo con IA | How I work with AI |
| `ai.lead` | Trabajo con IA como con un equipo: le proporciono contexto, defino objetivos y asigno tareas claras, validando cada resultado mediante una metodología de ingeniería. | I work with AI as I would with a team: I give it context, set goals and assign clear tasks, validating every result through an engineering methodology. |
| `ai.phaseLabel` | Fase | Phase |
| `ai.phases[0].name` | Planificar | Plan |
| `ai.phases[0].items` | Definición del alcance y división del desarrollo en tareas pequeñas y verificables. | Defining the scope and breaking development down into small, verifiable tasks. |
| `ai.phases[1].name` | Diseñar | Design |
| `ai.phases[1].items` | Generación de varias direcciones de diseño en paralelo, las comparo, itero sección a sección y decido el resultado. | Generating several design directions in parallel; I compare them, iterate section by section and decide on the result. |
| `ai.phases[1].link` | Este portfolio está diseñado así. | This portfolio was designed this way. |
| `ai.phases[2].name` | Construir | Build |
| `ai.phases[2].items` (=) | Implementación asistida con Claude Code. · Coordinación de varios subagentes trabajando en paralelo. | Assisted implementation with Claude Code. · Coordination of several subagents working in parallel. |
| `ai.phases[3].name` | Verificar | Verify |
| `ai.phases[3].items` (=) | Generación de tests, revisión de código y refactorizaciones. | Test generation, code review and refactoring. |
| `ai.ticket.assignedTo` | Asignado a | Assigned to |
| `ai.ticket.assignee` | IA | AI |
| `ai.ticket.reviewer` | Revisa | Reviewed by |
| `ai.ticket.reviewerName` | Guillermo | Guillermo |
| `ai.quote.text` | Mi papel no se limita a dirigir el trabajo de la IA, sino también a evaluar críticamente sus resultados. | My role isn't limited to directing the AI's work; it also means critically evaluating its results. |
| `ai.quote.body[0]` | Compruebo que cada solución cumpla los requisitos, sea coherente con la arquitectura del proyecto, resulte segura y esté correctamente probada. | I check that every solution meets the requirements, fits the project's architecture, is secure and is properly tested. |
| `ai.quote.body[1]` | También reviso el código, las dependencias, los casos límite y cualquier información generada, asegurándome de comprender y poder justificar cada decisión antes de darla por válida. | I also review the code, the dependencies, the edge cases and any generated information, making sure I understand and can justify every decision before accepting it. |
| `ai.quote.signature` | — Guillermo Palacios García | — Guillermo Palacios García |
| `ai.items`, `ai.personalReview` | Se eliminan | Se eliminan |

El monograma «GP» de la ficha es decorativo (`aria-hidden`) y sale de la marca.

### R8 · Formación e idiomas

| Clave | ES (diseño) | EN (borrador) |
|---|---|---|
| `education.path` (nueva) | formacion | education |
| `education.title` (=) | Formación e idiomas | Education and languages |
| `education.degree.heading` (nueva) | Formación académica | Academic background |
| `education.degree.title` | Grado en Ingeniería Informática | Bachelor's Degree in Computer Engineering |
| `education.degree.specialization` (nueva) | Mención en Ingeniería del Software | Specialization in Software Engineering |
| `education.degree.institution` (=) | Universidad de Córdoba (UCO) | University of Córdoba (UCO) |
| `education.degree.period` (nueva) | Sept. 2022 – jun. 2026 | Sep 2022 – Jun 2026 |
| `education.degree.status` (nueva) | Finalizado | Completed |
| `education.degree.grade` (sustituye a `note`) | 9,5 | 9.5 |
| `education.degree.thesisLabel` | Trabajo Fin de Grado | Bachelor's thesis |
| `education.degree.thesisName` | MoodNest | MoodNest |
| `education.languages.label` (=) | Idiomas | Languages |
| `languages.items[0]` | Español · Nativo | Spanish · Native |
| `languages.items[1].name` | Inglés | English |
| `languages.items[1].certs[0]` | B1 Preliminary · Cambridge English · Certificado | B1 Preliminary · Cambridge English · Certified |
| `languages.items[1].certs[1]` | B2 First · Cambridge English · En preparación | B2 First · Cambridge English · In preparation |
| `languages.scale` | A1 · A2 · B1 · B2 · C1 · C2 | Igual |
| `languages.scaleLabel` | Inglés: B1 certificado; preparando B2; escala MCER de A1 a C2 | English: B1 certified; preparing for B2; CEFR scale from A1 to C2 |
| `continuousLearning.label` (=) | Formación continua | Continuous learning |
| `continuousLearning.status` (nueva) | En curso | Ongoing |
| `continuousLearning.text` (=) | Aprendizaje autodidacta orientado a IA y Machine Learning. | Self-directed learning focused on AI and Machine Learning. |
| `certificationsLabel`, `certifications` (=) | Certificaciones · `[]` (no se renderiza) | Certifications · `[]` |

### R9 · Contacto

| Clave | ES (diseño) | EN (borrador) |
|---|---|---|
| `contact.path` (nueva) | contacto | contact |
| `contact.title` | Contacto | Contact |
| `contact.statusLabel` | estado: | status: |
| `contact.status` | disponible para nuevos retos | open to new challenges |
| `contact.locationLabel` (sustituye a `modality`) | ubicación: | location: |
| `contact.location` | cualquiera, sin restricciones | anywhere, no restrictions |
| `contact.headline.before` | ¿Buscas a alguien para | Need someone for |
| `contact.headline.words` | desarrollo full-stack · desarrollo backend · ingeniería del software · desarrollo con IA · desarrollo de proyectos · DevOps · CI/CD | full-stack development · backend development · software engineering · AI-assisted development · project development · DevOps · CI/CD |
| `contact.headline.after` | ? | ? |
| `contact.lead` | Ingeniero Informático con experiencia full-stack, criterio de ingeniería del software y un flujo de trabajo con IA aplicado a proyectos reales. Si tu equipo está creciendo, me encantará conocer el proyecto. | Computer Engineer with full-stack experience, sound software engineering judgment and an AI-assisted workflow applied to real projects. If your team is growing, I'd love to hear about the project. |
| `contact.mailIntro` | Escríbeme y lo hablamos | Email me and let's talk |
| Botones | Descargar CV (PDF) · LinkedIn · GitHub (reutilizan `hero.cta.cv` y `ui.social`) | Download CV (PDF) · LinkedIn · GitHub |
| `contact.labels`, `contact.links`, `contact.modality` | Se eliminan | Se eliminan |

### R10 · Footer

| Clave | ES (diseño) | EN (borrador) |
|---|---|---|
| `footer.label` (`aria-label` del `<footer>`) | Pie de página | Footer |
| Marca, ubicación y email | Guillermo Palacios García · Córdoba, España · palaciosgarciaguillermo7@gmail.com (reutilizan `profile`) | Guillermo Palacios García · Córdoba, Spain · palaciosgarciaguillermo7@gmail.com |
| `footer.credits` | Diseñado con IA y desarrollado con Astro, TypeScript y Tailwind CSS. | Designed with AI and built with Astro, TypeScript and Tailwind CSS. |
| `footer.creditsLink` | Ver detalles | See details |
| `footer.navHeading` | Navegación | Navigation |
| `footer.navLabel` (`aria-label`) | Secciones | Sections |
| `footer.backToTop` | Volver arriba | Back to top |
| `footer.contactHeading` | Contacto | Contact |
| `footer.email` | Correo | Email |
| LinkedIn / GitHub | Reutilizan `ui.social` | Igual |
| `footer.preferencesHeading` | Preferencias | Preferences |
| Idioma | Reutiliza `ui.languages` (ES \| EN) | Igual |
| `footer.copyright` | © 2026 Guillermo Palacios García | © 2026 Guillermo Palacios García |
| `footer.a11yLink` | Accesibilidad | Accessibility |

### R11 · Declaración de accesibilidad

No está en el diseño (solo el enlace «Accesibilidad» del footer): la redacto entera yo y está en la parte 3.

---

## Parte 3. Textos que redacto yo (no están en el diseño)

### Texto solo para lector de pantalla de los rotativos

Las palabras rotativas llevan `aria-hidden` y el lector lee la frase completa.

| Clave | ES | EN |
|---|---|---|
| `hero.roleSr` | Ingeniero de Software backend, full-stack y con IA | Backend, full-stack and AI-assisted Software Engineer |
| `contact.headline.sr` | ¿Buscas a alguien para desarrollo full-stack, desarrollo backend, ingeniería del software, desarrollo con IA, desarrollo de proyectos, DevOps o CI/CD? | Need someone for full-stack development, backend development, software engineering, AI-assisted development, project development, DevOps or CI/CD? |

Si cambias las palabras de los puntos 1 o 26, estas frases cambian con ellas.

### Nombres accesibles (`aria-label`)

| Clave | ES | EN | Dónde |
|---|---|---|---|
| `hero.technologiesLabel` | Tecnologías | Technologies | Carrusel de chips del hero (enfocable, se pausa con el foco) |
| `experience.technologiesLabel` (=) | Tecnologías utilizadas | Technologies used | Carrusel de chips de Experiencia |
| `moodnest.stackLabel` | Tecnologías de MoodNest | MoodNest technologies | Carrusel de chips de MoodNest |
| `moodnest.repoLabel` | Ver repositorio de MoodNest | View MoodNest repository | Botón «Ver repositorio» (empieza por el texto visible, WCAG 2.5.3) |
| `portfolio.repoLabel` | Ver repositorio de este portfolio | View this portfolio's repository | Ídem |

### Botón de pausa (footer, R10)

Sigue el patrón del cambio de tema: dos etiquetas que cambian con el estado, sin `aria-pressed`.

| Clave | ES | EN |
|---|---|---|
| `ui.motion.pause` | Pausar animaciones | Pause animations |
| `ui.motion.resume` | Reanudar animaciones | Resume animations |

### Declaración de accesibilidad (R11)

Rutas: `/es/accesibilidad/` y `/en/accessibility/`. Redactada como objetivo y sin afirmar conformidad, según la tarea 14 del PLAN.

Al cerrar R11 hay que comprobar dos cosas:

- Que cada «medida» está implementada de verdad.
- Que cada «limitación» sigue vigente. Por ejemplo, la 3 desaparece si la tarea 13 ya está hecha.

La fecha se actualiza al día de la publicación.

*Aplicado en R11 (14 de diciembre de 2026):* las limitaciones 1 y 3 se sustituyen por la auditoría pendiente y por «Algunos textos, sobre todo en el tema claro, todavía no alcanzan el contraste mínimo de 4,5:1. Está en revisión.», como pidió Guillermo. Se quita la segunda frase de la 6, porque el CV en inglés existe. La medida de las áreas táctiles añade la salvedad de los puntos de la galería de MoodNest. El texto final está en `a11y` de los JSON.

| Clave | ES | EN |
|---|---|---|
| `a11y.meta.title` | Declaración de accesibilidad · Guillermo Palacios | Accessibility statement · Guillermo Palacios |
| `a11y.meta.description` | Objetivo de accesibilidad del portfolio de Guillermo Palacios García, limitaciones conocidas y cómo avisar de un problema. | Accessibility goal of Guillermo Palacios García's portfolio, known limitations and how to report a problem. |
| `a11y.title` (h1) | Declaración de accesibilidad | Accessibility statement |
| `a11y.backLink` | Volver al portfolio | Back to the portfolio |

**Texto ES**

> **Declaración de accesibilidad**
>
> Quiero que cualquier persona pueda usar este portfolio, también con lector de pantalla, solo con el teclado, con zoom o con la preferencia de reducir el movimiento. El objetivo es cumplir el nivel AA de las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2.
>
> **Estado**
>
> Todavía no he hecho una auditoría completa del sitio, así que esta declaración no afirma que cumpla WCAG 2.2 AA. Cuando la termine, actualizaré esta página con el resultado.
>
> **Medidas adoptadas**
>
> - HTML semántico, con un único encabezado principal, encabezados ordenados y regiones de cabecera, navegación, contenido y pie.
> - Navegación completa con teclado, enlace para saltar al contenido principal y foco siempre visible.
> - Áreas táctiles de al menos 44 × 44 píxeles.
> - Texto alternativo en el retrato y en las capturas de MoodNest; las imágenes decorativas quedan ocultas para los lectores de pantalla.
> - Idioma declarado en cada página, con versión en español y en inglés.
> - Tema claro y tema oscuro.
> - Si el sistema pide reducir el movimiento, las animaciones no arrancan. Además, el botón «Pausar animaciones» del pie detiene todo lo que se mueve solo, y cada carrusel se detiene al pasar el ratón por encima o al recibir el foco del teclado.
> - Sin JavaScript, todo el contenido se puede leer y los carruseles quedan quietos.
>
> **Limitaciones conocidas**
>
> 1. Parte del texto que va directamente sobre la cinta de fondo, sin panel detrás, podría no alcanzar en algunos puntos el contraste mínimo de 4,5:1. Se corrige por secciones y está pendiente una revisión completa.
> 2. Los carruseles y la galería de capturas de MoodNest aún no se han probado con lectores de pantalla.
> 3. El tema claro todavía está en revisión.
> 4. En Safari anterior a la versión 17, el panel del menú móvil puede no ocultarse correctamente.
> 5. Las capturas de MoodNest muestran la interfaz en español, también en la versión en inglés.
> 6. El CV en PDF no se ha revisado como documento accesible. La versión en inglés de la web enlaza, por ahora, al CV en español.
>
> **¿Has encontrado un problema?**
>
> Si algo no funciona bien con tu forma de navegar, escríbeme a palaciosgarciaguillermo7@gmail.com e indica la página y qué ha fallado.
>
> Fecha de esta declaración: 14 de diciembre de 2026.

**Texto EN**

> **Accessibility statement**
>
> I want everyone to be able to use this portfolio, including with a screen reader, with the keyboard only, with zoom or with reduced motion turned on. The goal is to meet level AA of the Web Content Accessibility Guidelines (WCAG) 2.2.
>
> **Status**
>
> I haven't carried out a full audit of the site yet, so this statement does not claim that it meets WCAG 2.2 AA. Once the audit is done, I'll update this page with the result.
>
> **What I've done**
>
> - Semantic HTML, with a single main heading, headings in order and header, navigation, main content and footer regions.
> - Full keyboard navigation, a link to skip to the main content and a focus indicator that is always visible.
> - Touch targets of at least 44 × 44 pixels.
> - Alternative text for the portrait and the MoodNest screenshots; decorative images are hidden from screen readers.
> - The language of each page is declared, with versions in Spanish and English.
> - Light and dark themes.
> - If your system asks for reduced motion, animations don't start. The "Pause animations" button in the footer also stops everything that moves on its own, and each carousel stops when you hover over it or move keyboard focus into it.
> - Without JavaScript, all content can still be read and the carousels stay still.
>
> **Known limitations**
>
> 1. Some text placed directly on the background ribbon, with no panel behind it, may fall below the minimum contrast of 4.5:1 at some points. It is being fixed section by section, and a full review is pending.
> 2. The carousels and the MoodNest screenshot gallery have not yet been tested with screen readers.
> 3. The light theme is still under review.
> 4. In Safari versions earlier than 17, the mobile menu panel may not hide properly.
> 5. The MoodNest screenshots show the interface in Spanish, also in the English version.
> 6. The PDF CV has not been reviewed as an accessible document. For now, the English version of the site links to the Spanish CV.
>
> **Found a problem?**
>
> If something doesn't work with the way you browse, email me at palaciosgarciaguillermo7@gmail.com and tell me the page and what went wrong.
>
> Date of this statement: 14 December 2026.
