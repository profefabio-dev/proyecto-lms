# Progress — Plataforma Educativa LMS (Docente Fabio Andrés Aguirre)

> Este archivo se sincroniza 1:1 con [`Backlog.md`](./Backlog.md): mismo ID de historia, mismo orden. Cada fila se actualiza cuando cambia el estado real de la implementación — no antes. Al marcar una historia como `Hecho` aquí, su `Estado` en `Backlog.md` debe actualizarse en el mismo commit.

<<<<<<< HEAD
Última actualización: 2026-12-27 — **Primer día de pruebas en producción de lo construido el 26/12: US67 y US68 pasan, y salieron cuatro hallazgos — uno arreglado (US86) y tres anotados (US87, US88, US89).** Antes, el mismo día: **US33 construida de punta a punta (Perfil y Hoja de Vida Motivacional del Tutor en `/tutor/perfil` con carga de foto JPG/PNG/WEBP ≤ 2 MB, vista previa en vivo y tarjeta siempre contraída/desplegable *«Conoce a tu profesor ▾»* en los cursos del Estudiante — 141/141 archivos · 1150/1150 pruebas en verde, `next build` 21/21 rutas limpio).** Antes, el mismo día: **US85 construida (Ola de Optimización, Fixes de Auditoría y Efectos Visuales — portada `/` liberada en `middleware.ts`, Seguimiento alineado con bloques `NO_DISPONIBLE`, modal de Apariencia sin recortes, 6 pantallas paralelizadas con `Promise.all`, ~120 KB menos en bundle cliente de Biblioteca, 4 skeletons `loading.tsx`, `prefers-reduced-motion`, 138/138 archivos · 1136/1136 pruebas en verde y `next build` limpio) + propuestas US82–US84 registradas en `Backlog.md`.** Antes, el mismo día: **Limpieza de material repetido en «Robótica educativa con Tinkercad» y script `scripts/duplicados-en-cursos.ts` para encontrarlo en cualquier curso** (detalle abajo). Antes, el 26/12: **US79, US80 y US81 construidas (Fase A completa de Juegos Interactivos tipo Hot Potatoes / Educaplay y Seguimiento Avanzado Decreto 1290 — sin migraciones de BD, 134/134 archivos y 1117/1117 pruebas en verde, `next build` 20/20 rutas limpio).** Antes, el mismo día: **US78 construida (Ola 10 — edición de título/descripción y reordenamiento `↑`/`↓` de cursos en Rutas de Aprendizaje STEAM + cohesión visual de línea predominante en los 4 roles, superando 1100 pruebas automatizadas en verde).** Antes, el mismo día: **US77 construida (Ola 9 — boletín imprimible/PDF y filtros por curso/tipo en «Mis Notas» del Estudiante + nivelación del Panel del Tutor con acceso a Estudio en 1 clic, línea predominante, Grupos y Apariencia).** Antes, el mismo día: **US76 construida (Ola 8 — exportación de planilla de notas a Excel/CSV en UTF-8 con escala colombiana 1.0–5.0 y filtros por grado/riesgo en Seguimiento + duplicación en 1 clic de Tareas y Evaluaciones).** Antes, el mismo día: **US75 Fase 1 ampliada construida (personalización visual con 3 ambientes *Oscuro · Intermedio · Claro* y 8 líneas cromáticas predominantes en toda la plataforma —portada, login, todos los roles y personalización individual por cada curso en Tutor/Estudio/Estudiante— + paneles organizados de Super Administrador con 4 pestañas/buscador y Administrador con control directo de apariencia).** Antes, el mismo día: **US74 construida (Ola 7 — edición de título, descripción y límite de intentos en Evaluaciones + filtros, búsqueda por estudiante y orden rápido en la bandeja de Entregas de Tareas).** Antes, el mismo día: **US73 construida (Ola 6 — edición completa de tareas ya creadas, buscador instantáneo dentro del temario para Tutor y Estudiante plegando tildes y `ñ`, y Biblioteca ampliada a 36 temas modulares).** Antes, el mismo día: **US72 construida (Ola 5 — gestión completa de preguntas en Evaluaciones con edición/borrado y plantilla Verdadero/Falso, modo «Practicar con tarjetas / Flashcards» en el Glosario del Estudiante y Estudio unificado con tareas, evaluaciones y creación de temas).** Antes, el mismo día: **US69, US70 y US71 construidas + Biblioteca ampliada a 30 temas modulares (Olas 1–4 de evolución UX sin migraciones de BD):** modelo unificado *Libro → Temas → Subtemas (`1.1`, `1.2`)* en tutor, carátulas y estudiante; arrastre posicional exacto sin rebote ni duplicados; **Editor Visual de Lectura** con barra de 1 clic, videos de YouTube embebidos (`::: video`) y vista previa en vivo; **Estudio de Edición en Pantalla Dividida** (`/tutor/cursos/[courseId]/estudio`) con vista Escritorio / Celular; **Catálogo Amplio multi-selección** y **Biblioteca Selectiva** (30 temas); bosquejo rápido con `Enter`, visibilidad en 1 clic, barra de **Salud del curso**, **Duplicar/Copiar tema a otro curso**, **Plantillas de libro** al crear curso y **Modo Claro/Oscuro** para aula y proyector. Antes, el mismo día: **US66, US67 y US68 construidas (claridad visual de partes + Taller del Tutor con pestañas y Drag & Drop + Biblioteca de 24 Temas Modulares insertables con 1 clic o arrastrando).** Antes, el mismo día: **US55 construida (la guía imprimible de una lección):** cada lección accesible del reproductor tiene ahora un botón **"Guía PDF"** que abre una vista Carta en papel claro (Maqueta B: guía con margen), con cabecera en el color e ícono de su bloque (US64), casilla en blanco para escribir nombre/grupo/fecha a mano (**nunca** imprime el nombre del estudiante), código QR vectorial generado en servidor, glosario contextual del curso, versión en papel de los bloques interactivos de US56-B y hoja de estilos centralizada (`app/guia-imprimible.css`) que aplica a todos los cursos a la vez. Antes, el 25/12: **US64 cerrada (paso 3 construido):** la página del curso del estudiante (`/estudiante/cursos/[courseId]`) ahora organiza el curso en bloques temáticos con cabecera de capítulo, ícono, anillo de avance único, recorrido interior y las actividades y evaluaciones integradas como hitos dentro de cada bloque. Antes, el 23/12: **US65 construida: rediseño juvenil «Pop Educativo» y ampliación de la biblioteca de portadas de 60 a 116 diseños en 10 áreas**, con buscador y filtro por área en `CoverPicker` y conexión real a la portada pública (`/`). Antes, el mismo día: **US64, pasos 1 y 2 construidos:** cada bloque tiene su color y su icono, y ningún material queda fuera de un bloque. Falta el paso 3, la página del estudiante. Antes, el mismo día: **US64 definida: el curso partido en bloques que se entienden como temáticas.** Tres maquetas comparadas con el curso real y dirección aprobada por el docente; nada de código todavía. Antes, el mismo día: **El bloque F y G del recorrido quedó completo: trece de trece.** Se cerraron F.1, F.2, F.3 y F.8 con la cuenta de la autora, y además el **F.10 literal**, que en diciembre solo se había podido probar por el camino equivalente. Detalle en `Checklist_Validacion_Manual.md`. Antes, el 22/12: **US63: el Super Administrador ve a los tutores de un espacio y puede ayudarlos cuando no hay nadie más.** Antes, ese mismo día: **US62: un solo formato para los nombres de los estudiantes.** Antes, el mismo día: **US61: ya se puede eliminar una lección**, que no se podía y se descubrió al intentar borrar una de prueba. Antes, ese mismo día: **El bloque F y G del recorrido, corrido en producción:** nueve de trece pasos pasaron, y dos pasos resultaron estar escritos para una plataforma que ya no existe (el catálogo muestra solo lo verificado desde el 28/11, así que G.1 y G.2 van antes que F.4, y el filtro "Solo verificados" desapareció a propósito). Faltan F.1–F.3 y F.8, que necesitan la cuenta de la autora. Detalle en `Checklist_Validacion_Manual.md`. Antes, el 16/12 — **US60 y los cuatro hallazgos del recorrido B.5–E.1 resueltos.** El docente ya puede retirar a uno o varios estudiantes desde "Alumnos Matriculados" con botón visible por fila y conservación explícita de entregas, notas y rutas; Seguimiento muestra un único promedio (actividades + evaluaciones) en el KPI superior, la tabla de resumen y la planilla; el botón "Asociarme a esta ruta" ya no se desborda en tabletas (~780 px); el aviso verde de agregar curso en el editor de rutas se limpia al quitar un curso; y los cursos archivados dejan de contarse en "En Curso" ni sugerirse en "Continuar donde lo dejaste" del estudiante. Antes, el 03/12: **Arreglo urgente: el despliegue de US51 falló y crear un curso quedó roto en producción** (ver abajo). Antes, ese mismo día: **US51: el código de clase ya se puede cambiar**, que era la deuda de seguridad más vieja sin cerrar. Antes, el mismo día: **Revisión del barrido de roles** (sin retrocesos, y un hallazgo: "matricular un salón completo" estaba construido pero nunca se renderizaba) y **el arreglo de los bloques de lección**, que no cerraban porque un `<textarea>` manda `\r\n`. Antes, el 02/12: **Nivelación de diseño en todos los roles** (`Superadmin`, `Administrador`, `Tutor` y `Estudiante`) y cierre de consistencia con `DESIGN.md`. Antes: **Ningún formulario vuelve a borrar lo escrito** y **la biblioteca de portadas llegó a 60**, con los temas que faltaban para un colegio colombiano. Antes, el 01/12: **US59, las 43 redibujadas** y **el día de pruebas: cinco defectos encontrados probando en producción, y la zona horaria arreglada.** Las fechas de una actividad se corrían cinco horas cada vez que el docente abría y guardaba el editor, sin avisar; ahora toda fecha pasa por `lib/zona-horaria.ts` y la plataforma vive declaradamente en la hora de Colombia.

## Primer día de pruebas de lo construido el 26/12 (27/12/2026)

Hasta hoy, dieciséis historias (US66–US81) estaban construidas y **ninguna persona las había usado**. Se probaron en producción con el curso real «Robótica educativa con Tinkercad», empezando a propósito por las dos que **escriben datos**, no por las vistosas: un fallo ahí no se ve feo, te deja el curso desordenado o duplicado.

- **US67 (reordenar el temario arrastrando): pasa.** Se arrastró un bloque hacia arriba y hacia abajo; persistió tras recargar las dos veces, renumeró bien tema y subtemas (`1.x` ↔ `2.x`), y **el estudiante ve el mismo orden** —comprobado con «Ver como estudiante»—, incluida la tarjeta «Comenzar el curso», que siguió a la nueva primera lección.
- **US68/US71 (biblioteca de temas): pasa.** La guarda de duplicados se ve en pantalla (insignia «En tu curso» y botón deshabilitado «Ya en tu curso»). Se insertó un tema eligiendo «al comienzo», entró de primero, renumeró todo y persistió; después se borró entero para dejar el curso como estaba.

**Cuatro hallazgos.** El primero se arregló el mismo día (**US86**): borrar **un tema** no preguntaba nada, mientras que borrar **una lección** preguntaba dos veces — lo barato interrogaba y lo caro no, y un clic podía mudar todo el material de un bloque al vecino en silencio. En la misma pasada se cerró el agujero de la Biblioteca: tiene cuatro pares de temas casi iguales que la prueba de calidad no veía porque compara títulos exactos («…crítica» / «…crítico»). Los otros tres quedaron anotados: el vocabulario partido entre roles (**US87**: «Bloques del curso» / «TEMA 01» / «Subtema» en una misma pantalla, y «Semana actual» vs «Tema actual» según el rol), el color y el ícono que chocan al insertar de la Biblioteca (**US88**) y los dos temas repetidos que hay que decidir cuál se queda (**US89**).

**Y un fallo de privacidad en US33, encontrado y corregido el mismo día.** La pantalla del perfil del tutor funciona —se llenó, guardó y persistió—, pero el interruptor «Visible para estudiantes» no hacía lo que promete: el filtro estaba **solo en el componente cliente**, mientras la página del curso del estudiante consultaba el perfil sin condición y se lo pasaba entero. Con la visibilidad apagada, el titular, la biografía, la experiencia, los logros y las redes del docente **seguían viajando al navegador de cada estudiante**; simplemente no se pintaban. Se comprobó en producción pidiendo la carga útil RSC de la página del curso con el perfil en «Oculto»: ahí estaban el titular y el mensaje motivador, al lado de `visibleParaEstudiantes: false`. El arreglo mueve el filtro a la consulta (`findFirst` con `visibleParaEstudiantes: true`), que es la misma regla que impide mandar `OpcionesQuiz.esCorrecta` al estudiante: **lo que no debe verse no sale del servidor, no se esconde al pintar.** La prueba de regresión se verificó revirtiendo el arreglo para confirmar que falla.

**Una lección de método.** El primer informe de los temas repetidos se hizo leyendo los archivos con expresiones regulares, y salió mal: dos de los cinco «pares» eran títulos de *lección* leídos como si fueran temas, y faltaba un par real (el de Estadística). Al medirlo contra `BIBLIOTECA_TEMAS` —el dato de verdad, no su texto fuente— la lista quedó en cuatro. Por eso la guarda nueva es una **prueba que importa la biblioteca**, no un script que lee archivos.

**Además, limpieza de datos previa a las pruebas.** Se borraron seis copias sobrantes en «Robótica» —cuatro lecciones y dos evaluaciones— y se les puso color e ícono propios a los tres bloques del curso, que hasta entonces eran cian/ámbar por posición y el libro por defecto. Detalle en la sección de la limpieza, más abajo.
=======
Última actualización: 2026-12-27 — **US82 construida (Paquete 1 de Actividades Motivadoras sin IA ni migraciones: Constructor Visual de Juegos de 6 tipos en el Editor de Lectura, bloques `Mito o Realidad` y `Simulador STEAM` verificados con soporte en Guía PDF, juegos automáticos *Adivina la palabra* y *Rosco Pasapalabra* en el Glosario —6 modos en total— y *Ruleta de participación + Armador de equipos* para el Tutor — 143/143 archivos · 1162/1162 pruebas en verde, `next build` 21/21 rutas limpio).** Antes, el mismo día: **US90 construida (Control de apariencia por rol — portada `/`, `/login` y Estudiante con botón simple Claro/Oscuro — + 8 tonos neutrales sin atarlos a materias + selector de Color Libre `#HEX` con contraste WCAG automático para espacio y por curso — 141/141 archivos · 1153/1153 pruebas en verde, `next build` 21/21 rutas limpio).** Antes, el mismo día: **US33 construida de punta a punta (Perfil y Hoja de Vida Motivacional del Tutor en `/tutor/perfil` con carga de foto JPG/PNG/WEBP ≤ 2 MB, vista previa en vivo y tarjeta siempre contraída/desplegable *«Conoce a tu profesor ▾»* en los cursos del Estudiante — 141/141 archivos · 1150/1150 pruebas en verde, `next build` 21/21 rutas limpio).** Antes, el mismo día: **US85 construida (Ola de Optimización, Fixes de Auditoría y Efectos Visuales — portada `/` liberada en `middleware.ts`, Seguimiento alineado con bloques `NO_DISPONIBLE`, modal de Apariencia sin recortes, 6 pantallas paralelizadas con `Promise.all`, ~120 KB menos en bundle cliente de Biblioteca, 4 skeletons `loading.tsx`, `prefers-reduced-motion`, 138/138 archivos · 1136/1136 pruebas en verde y `next build` limpio) + propuestas US82–US84 registradas en `Backlog.md`.** Antes, el mismo día: **Limpieza de material repetido en «Robótica educativa con Tinkercad» y script `scripts/duplicados-en-cursos.ts` para encontrarlo en cualquier curso** (detalle abajo). Antes, el 26/12: **US79, US80 y US81 construidas (Fase A completa de Juegos Interactivos tipo Hot Potatoes / Educaplay y Seguimiento Avanzado Decreto 1290 — sin migraciones de BD, 134/134 archivos y 1117/1117 pruebas en verde, `next build` 20/20 rutas limpio).** Antes, el mismo día: **US78 construida (Ola 10 — edición de título/descripción y reordenamiento `↑`/`↓` de cursos en Rutas de Aprendizaje STEAM + cohesión visual de línea predominante en los 4 roles, superando 1100 pruebas automatizadas en verde).** Antes, el mismo día: **US77 construida (Ola 9 — boletín imprimible/PDF y filtros por curso/tipo en «Mis Notas» del Estudiante + nivelación del Panel del Tutor con acceso a Estudio en 1 clic, línea predominante, Grupos y Apariencia).** Antes, el mismo día: **US76 construida (Ola 8 — exportación de planilla de notas a Excel/CSV en UTF-8 con escala colombiana 1.0–5.0 y filtros por grado/riesgo en Seguimiento + duplicación en 1 clic de Tareas y Evaluaciones).** Antes, el mismo día: **US75 Fase 1 ampliada construida (personalización visual con 3 ambientes *Oscuro · Intermedio · Claro* y 8 líneas cromáticas predominantes en toda la plataforma —portada, login, todos los roles y personalización individual por cada curso en Tutor/Estudio/Estudiante— + paneles organizados de Super Administrador con 4 pestañas/buscador y Administrador con control directo de apariencia).** Antes, el mismo día: **US74 construida (Ola 7 — edición de título, descripción y límite de intentos en Evaluaciones + filtros, búsqueda por estudiante y orden rápido en la bandeja de Entregas de Tareas).** Antes, el mismo día: **US73 construida (Ola 6 — edición completa de tareas ya creadas, buscador instantáneo dentro del temario para Tutor y Estudiante plegando tildes y `ñ`, y Biblioteca ampliada a 36 temas modulares).** Antes, el mismo día: **US72 construida (Ola 5 — gestión completa de preguntas en Evaluaciones con edición/borrado y plantilla Verdadero/Falso, modo «Practicar con tarjetas / Flashcards» en el Glosario del Estudiante y Estudio unificado con tareas, evaluaciones y creación de temas).** Antes, el mismo día: **US69, US70 y US71 construidas + Biblioteca ampliada a 30 temas modulares (Olas 1–4 de evolución UX sin migraciones de BD):** modelo unificado *Libro → Temas → Subtemas (`1.1`, `1.2`)* en tutor, carátulas y estudiante; arrastre posicional exacto sin rebote ni duplicados; **Editor Visual de Lectura** con barra de 1 clic, videos de YouTube embebidos (`::: video`) y vista previa en vivo; **Estudio de Edición en Pantalla Dividida** (`/tutor/cursos/[courseId]/estudio`) con vista Escritorio / Celular; **Catálogo Amplio multi-selección** y **Biblioteca Selectiva** (30 temas); bosquejo rápido con `Enter`, visibilidad en 1 clic, barra de **Salud del curso**, **Duplicar/Copiar tema a otro curso**, **Plantillas de libro** al crear curso y **Modo Claro/Oscuro** para aula y proyector. Antes, el mismo día: **US66, US67 y US68 construidas (claridad visual de partes + Taller del Tutor con pestañas y Drag & Drop + Biblioteca de 24 Temas Modulares insertables con 1 clic o arrastrando).** Antes, el mismo día: **US55 construida (la guía imprimible de una lección):** cada lección accesible del reproductor tiene ahora un botón **"Guía PDF"** que abre una vista Carta en papel claro (Maqueta B: guía con margen), con cabecera en el color e ícono de su bloque (US64), casilla en blanco para escribir nombre/grupo/fecha a mano (**nunca** imprime el nombre del estudiante), código QR vectorial generado en servidor, glosario contextual del curso, versión en papel de los bloques interactivos de US56-B y hoja de estilos centralizada (`app/guia-imprimible.css`) que aplica a todos los cursos a la vez. Antes, el 25/12: **US64 cerrada (paso 3 construido):** la página del curso del estudiante (`/estudiante/cursos/[courseId]`) ahora organiza el curso en bloques temáticos con cabecera de capítulo, ícono, anillo de avance único, recorrido interior y las actividades y evaluaciones integradas como hitos dentro de cada bloque. Antes, el 23/12: **US65 construida: rediseño juvenil «Pop Educativo» y ampliación de la biblioteca de portadas de 60 a 116 diseños en 10 áreas**, con buscador y filtro por área en `CoverPicker` y conexión real a la portada pública (`/`). Antes, el mismo día: **US64, pasos 1 y 2 construidos:** cada bloque tiene su color y su icono, y ningún material queda fuera de un bloque. Falta el paso 3, la página del estudiante. Antes, el mismo día: **US64 definida: el curso partido en bloques que se entienden como temáticas.** Tres maquetas comparadas con el curso real y dirección aprobada por el docente; nada de código todavía. Antes, el mismo día: **El bloque F y G del recorrido quedó completo: trece de trece.** Se cerraron F.1, F.2, F.3 y F.8 con la cuenta de la autora, y además el **F.10 literal**, que en diciembre solo se había podido probar por el camino equivalente. Detalle en `Checklist_Validacion_Manual.md`. Antes, el 22/12: **US63: el Super Administrador ve a los tutores de un espacio y puede ayudarlos cuando no hay nadie más.** Antes, ese mismo día: **US62: un solo formato para los nombres de los estudiantes.** Antes, el mismo día: **US61: ya se puede eliminar una lección**, que no se podía y se descubrió al intentar borrar una de prueba. Antes, ese mismo día: **El bloque F y G del recorrido, corrido en producción:** nueve de trece pasos pasaron, y dos pasos resultaron estar escritos para una plataforma que ya no existe (el catálogo muestra solo lo verificado desde el 28/11, así que G.1 y G.2 van antes que F.4, y el filtro "Solo verificados" desapareció a propósito). Faltan F.1–F.3 y F.8, que necesitan la cuenta de la autora. Detalle en `Checklist_Validacion_Manual.md`. Antes, el 16/12 — **US60 y los cuatro hallazgos del recorrido B.5–E.1 resueltos.** El docente ya puede retirar a uno o varios estudiantes desde "Alumnos Matriculados" con botón visible por fila y conservación explícita de entregas, notas y rutas; Seguimiento muestra un único promedio (actividades + evaluaciones) en el KPI superior, la tabla de resumen y la planilla; el botón "Asociarme a esta ruta" ya no se desborda en tabletas (~780 px); el aviso verde de agregar curso en el editor de rutas se limpia al quitar un curso; y los cursos archivados dejan de contarse en "En Curso" ni sugerirse en "Continuar donde lo dejaste" del estudiante. Antes, el 03/12: **Arreglo urgente: el despliegue de US51 falló y crear un curso quedó roto en producción** (ver abajo). Antes, ese mismo día: **US51: el código de clase ya se puede cambiar**, que era la deuda de seguridad más vieja sin cerrar. Antes, el mismo día: **Revisión del barrido de roles** (sin retrocesos, y un hallazgo: "matricular un salón completo" estaba construido pero nunca se renderizaba) y **el arreglo de los bloques de lección**, que no cerraban porque un `<textarea>` manda `\r\n`. Antes, el 02/12: **Nivelación de diseño en todos los roles** (`Superadmin`, `Administrador`, `Tutor` y `Estudiante`) y cierre de consistencia con `DESIGN.md`. Antes: **Ningún formulario vuelve a borrar lo escrito** y **la biblioteca de portadas llegó a 60**, con los temas que faltaban para un colegio colombiano. Antes, el 01/12: **US59, las 43 redibujadas** y **el día de pruebas: cinco defectos encontrados probando en producción, y la zona horaria arreglada.** Las fechas de una actividad se corrían cinco horas cada vez que el docente abría y guardaba el editor, sin avisar; ahora toda fecha pasa por `lib/zona-horaria.ts` y la plataforma vive declaradamente en la hora de Colombia.

## US82 — Constructor Visual de Juegos, Mito/Realidad, Simulador STEAM, Juegos Extra del Glosario y Ruleta de Aula (27/12/2026)

Construida en `lms-antigravity` sin migraciones de BD (Regla 29):

- **Constructor Visual sin sintaxis `:::` (`components/constructor-juegos-dialog.tsx`, `lib/editor-lectura.ts` + 1 prueba, `components/editor-lectura-visual.tsx`):** botón **«Constructor visual»** en la barra de juegos del editor con 6 pestañas (*Relacionar, Completar tocando palabras, Ordenar, Clasificar, Mito/Realidad y Simulador STEAM*) más botón rápido `+ Mito/Realidad` y contador de simuladores en vivo.
- **2 bloques interactivos nuevos en lecciones + Guía PDF (`lib/bloques-de-leccion.ts` + 2 pruebas, `components/bloques-juegos-extras.tsx`, `components/leccion-con-bloques.tsx`, `components/contenido-imprimible.tsx`):** `::: vf` (*Mito o Realidad* con retroalimentación instantánea y hoja `[ V ] [ F ]` en papel) y `::: simulador` (lista blanca `https://` para *PhET Colorado, Scratch, Tinkercad, Wokwi y GeoGebra* con carga bajo demanda en `iframe` aislado y ficha de observaciones en la Guía PDF).
- **Glosario ampliado a 6 modos automáticos (`lib/juegos-glosario-extra.ts` + 3 pruebas, `components/glossary-extra-games.tsx`, `components/glossary-study-view.tsx`):** suma **Adivina la palabra** (teclado español A–Z + Ñ y 6 intentos) y **Rosco de palabras** (estilo Pasapalabra con botón «Pasapalabra» y plegado de tildes/`ñ`, Regla 21).
- **Dinámica de aula para el Tutor (`lib/ruleta-aula.ts` + 3 pruebas, `components/ruleta-aula-dialog.tsx`, `app/tutor/cursos/[courseId]/page.tsx`):** botón **«Ruleta y equipos»** en la pestaña *Estudiantes y Código* con ruleta aleatoria sin repetición por ronda y armador equilibrado de equipos (parejas, tríos, grupos de 4 o 5 sin dejar nadie solo) con copiado al portapapeles.
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **143/143 archivos · 1162/1162 pruebas en verde** (incluidos los 4 nuevos componentes cliente en `lib/temas-css-consistencia.test.ts`, Regla 32) y `next build` completo en verde (21/21 rutas).

## US90 — Control de Apariencia por Rol + Selector de Color Libre `#HEX` con Contraste WCAG (27/12/2026)

Construida en `lms-antigravity` a pedido del docente (**sin migraciones de BD**, Regla 29):

- **Control simple vs completo según el rol (`lib/tema-ui.ts`, `components/theme-toggle.tsx`, `components/app-shell.tsx`, `app/page.tsx`, `app/login/page.tsx`):** en la portada `/`, en `/login` y para el rol **Estudiante**, el interruptor superior pasa a `modo="simple"` (un solo clic alterna **Claro ↔ Oscuro** sin abrir el panel administrativo de paletas). **Super Administrador, Administrador y Tutor** conservan el panel completo.
- **Colores libres a gusto del dueño (`lib/tema-ui.ts` + 7 pruebas, `components/theme-toggle.tsx`, `components/course-appearance-card.tsx`, `components/course-theme-scope.tsx`):** las 8 paletas rápidas pierden toda atadura a materias (*Índigo, Cian, Esmeralda, Ámbar, Coral, Violeta, Azul, Grafito*) y se añade un **selector de color libre (`#HEX` + picker visual)** tanto para el espacio como para cada curso individual, con `calcularTokensColorLibre()` protegiendo el contraste WCAG en Oscuro, Intermedio y Claro y script anti-parpadeo actualizado.
- **Verificación y documentación:** `DESIGN.md` actualizado (Regla 13), `tsc`/`eslint` limpios, **141/141 archivos · 1153/1153 pruebas en verde** (incluida guarda estructural en `lib/temas-css-consistencia.test.ts`) y `next build` completo en verde (21/21 rutas).
>>>>>>> antigravity/us55

## US33 — Perfil y Hoja de Vida Motivacional del Tutor + Tarjeta Contraída Desplegable para el Estudiante (27/12/2026)

Construida en `lms-antigravity` sobre la migración `20261227040000_add_perfiles_tutor` creada por Claude (Regla 29):

- **Contrato y Storage seguro (`lib/perfil-tutor.ts` + 4 pruebas, `lib/supabase/storage.ts`, `lib/actions/tutor-profile.ts` + 6 pruebas):** validación estricta en servidor (solo `TUTOR`, fotos `JPG/PNG/WEBP ≤ 2 MB` en `imagenes-cursos/perfiles/{userId}/` con borrado automático de la foto anterior y rollback si falla BD; redes sociales restringidas a `https://`, sin exponer nunca correo personal ni teléfono).
- **Panel de edición `/tutor/perfil` (`app/tutor/perfil/page.tsx` + 3 pruebas, `components/tutor-profile-editor.tsx`, `components/app-shell.tsx`, `app/tutor/page.tsx`):** editor completo y opcional de foto, titular, mensaje motivador, reseña, títulos, capacitaciones, experiencia/lugares de trabajo, logros/insignias/alcances, intereses/hobbies con chips y redes educativas, con barra de completitud y vista previa en vivo. Enlazado en menú lateral («Mi perfil») y en Herramientas del Docente.
- **Vista del Estudiante siempre contraída (`components/tutor-profile-collapsible.tsx`, `app/estudiante/cursos/[courseId]/page.tsx` + 1 prueba):** consulta `perfilesTutor` en paralelo con `contentViews` sin modificar la consulta fijada de `courses` (Regla 12). Se muestra contraída como píldora (*«Conoce a tu profesor ▾»*) solo si el tutor completó datos y lo mantiene visible, desplegándose suavemente si el estudiante decide explorarlo.
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **141/141 archivos · 1150/1150 pruebas en verde** y `next build` completo en verde (21/21 rutas, Regla 32).

## US85 — Ola de Optimización, Fixes de Auditoría y Efectos Visuales (27/12/2026)

Construida en `lms-antigravity` a partir de la auditoría técnica y en navegador del 27/12/2026 (**sin migraciones de BD**, Regla 29):

- **Bugs reales corregidos:**
  - `middleware.ts` (+ `middleware.test.ts`, 2 pruebas): permite explícitamente la portada pública `/` sin sesión (antes redirigía a `/login` bloqueando toda `app/page.tsx`) manteniendo protegidas todas las rutas privadas de los 4 roles.
  - `app/tutor/cursos/[courseId]/seguimiento/page.tsx`: excluye contenidos en bloques `NO_DISPONIBLE` del cálculo de avance para coincidir 1:1 con el 100 % del estudiante.
  - `components/theme-toggle.tsx`: amplía el modal de Apariencia (`sm:max-w-2xl`, rejilla de 2 columnas) eliminando el recorte `...` en los 8 nombres de paletas en escritorio.
- **Velocidad en servidor y navegador:**
  - Consultas Prisma paralelas con `Promise.all` en Curso del Tutor (`app/tutor/cursos/[courseId]/page.tsx`), Seguimiento, Estudiantes, Catálogo (omitiendo viajes si está vacío), Glosario y Evaluaciones del estudiante.
  - Catálogo ligero de Biblioteca (`lib/biblioteca-temas/resumen.ts`): extrae metadatos en servidor y quita ~120 KB de cuerpos Markdown de los 36 temas del bundle cliente en `/tutor/cursos/[courseId]` (fijado por prueba estructural en `lib/auditoria-arquitectura.test.ts`).
- **Efectos visuales, skeletons y pruebas de auditoría:**
  - 4 *skeletons* dedicados (`app/tutor/loading.tsx`, `app/estudiante/loading.tsx`, `app/tutor/cursos/[courseId]/loading.tsx`, `app/estudiante/cursos/[courseId]/loading.tsx`) y micro-animaciones suaves con `@media (prefers-reduced-motion: reduce)` en `app/globals.css`.
  - 4 suites nuevas de pruebas (`middleware.test.ts`, `lib/auditoria-arquitectura.test.ts`, `lib/juegos-y-analitica-bordes.test.ts`, `app/roles-acceso-integral.test.ts`), elevando el proyecto a **138/138 archivos · 1136/1136 pruebas en verde**, `tsc`/`eslint` limpios y `next build` en verde (20/20 rutas).

## Limpieza de material repetido y script para encontrarlo (27/12/2026)

Insertar el mismo tema de la biblioteca varias veces dejó en «Robótica educativa con Tinkercad» **seis copias sobrantes** —cuatro lecciones y dos evaluaciones— apiladas dentro del bloque «Antes de armar nada». US68 tapó el agujero el 26/12 impidiendo la inserción repetida, pero **nadie barrió lo que ya había entrado**: una historia que previene no limpia el pasado, y eso hay que hacerlo aparte. Se borraron las seis desde la pantalla del curso con la doble confirmación de US61 (16 → 12 subtemas, 7 → 5 evaluaciones); ninguna tenía vistas ni intentos, así que no se movió el avance de ningún estudiante, y las tres piezas quedan una sola vez en el bloque «Algoritmos y pensamiento paso a paso» que armó la biblioteca.

Queda `scripts/duplicados-en-cursos.ts`, que **no borra**: recorre todos los cursos buscando lecciones, actividades y evaluaciones con el mismo título en un mismo curso (plegando mayúsculas y tildes con `plegarNombre`, US62) e informa cuál copia conservar — la que tiene rastro de estudiantes; si ninguna lo tiene, la que está sola en su bloque; y si ni eso distingue, **no recomienda nada y lo dice**. Esa última regla se agregó tras comprobar que el desempate inicial "se queda la primera" recomendaba justo lo contrario de lo correcto en el único caso real que había: un desempate arbitrario presentado como consejo es peor que no dar consejo, porque se sigue sin mirar.

## US79, US80 y US81 — Fase A de Juegos Interactivos tipo Hot Potatoes / Educaplay y Seguimiento Avanzado Decreto 1290 (26/12/2026)

Construida completa en `lms-antigravity` tras la aprobación de la propuesta de Juegos Interactivos y Seguimiento Avanzado, **sin migraciones de base de datos** (Regla 29):

- **US79 (Fase A1 — Analítica de Evaluaciones + Seguimiento Decreto 1290):**
  - `lib/analitica-quiz.ts` (+2 pruebas) y `app/tutor/cursos/[courseId]/quizzes/[quizId]/page.tsx`: lee `IntentosQuiz.respuestas` para mostrar un **Mapa de dificultad por pregunta** (*Fácil · Media · Difícil*), el distractor incorrecto más elegido y un banner automático con las preguntas `< 60%` de acierto para reforzar en clase.
  - `lib/analitica-seguimiento.ts` (+2 pruebas) y `components/seguimiento-planilla-view.tsx`: agrega la distribución visual del curso por **bandas del Decreto 1290 colombiano** (*Superior · Alto · Básico · Bajo*) y chips accionables de **alertas tempranas** (*Sin avance · En riesgo · Con rezago · Por calificar*) que filtran la planilla en un clic.
- **US80 (Fase A2 — Sala de Juegos automática del Glosario):**
  - `lib/juegos-glosario.ts` (+4 pruebas) y `components/glossary-study-view.tsx`: amplía el Glosario del Estudiante a 4 pestañas (*Lista A–Z · Flashcards · Memoria · Sopa de letras*) generando automáticamente partidas de **Memoria de parejas** (término ↔ definición) y **Sopa de letras interactiva** (selección en línea recta con normalización de tildes/`ñ`, Regla 21) para todos los cursos que tengan glosario.
- **US81 (Fase A3 — 4 Bloques Interactivos tipo Hot Potatoes / Educaplay en Lecciones + Guía PDF):**
  - `lib/bloques-de-leccion.ts` (+5 pruebas), `components/bloques-juegos-interactivos.tsx`, `components/leccion-con-bloques.tsx`: añade `::: relacionar` (JMatch), `::: completar` (JCloze con huecos `[palabra]`), `::: ordenar` (JMix) y `::: clasificar` (Educaplay/Wordwall), usando permutación determinista (`ordenDesordenadoDeterminista`) para cero desajustes de hidratación SSR y retroalimentación inmediata en el aula.
  - `lib/editor-lectura.ts` (+1 prueba) y `components/editor-lectura-visual.tsx`: suma una barra dedicada de 1 clic (**Juegos interactivos**: `+ Relacionar`, `+ Completar`, `+ Ordenar`, `+ Clasificar`) con plantillas listas para editar, contador en vivo y prueba interactiva directa dentro del Estudio.
  - `components/contenido-imprimible.tsx`: renderiza automáticamente los 4 tipos de juego en formato de **taller imprimible para lápiz y papel** en la Guía PDF (US55) sin revelar las respuestas.
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **134/134 archivos y 1117/1117 pruebas en verde** (incluido el chequeo de frontera cliente/servidor de la Regla 32 en `lib/temas-css-consistencia.test.ts`) y `next build` completo en verde (20/20 rutas).

## US78 — Edición y Reordenamiento de Rutas de Aprendizaje + Cohesión Final de los 4 Roles (26/12/2026)

Ola 10 construida en `lms-antigravity` sin migraciones de base de datos:

- **Edición y reordenamiento de Rutas (`lib/actions/edit-ruta.ts` + 4 pruebas, `components/edit-ruta-controls.tsx`, `app/tutor/rutas/[rutaId]/page.tsx`):** añade **«Editar ruta»** (título y descripción con validación en servidor y preservación de campos ante error, Reglas 9 y 22) y controles **↑ / ↓** para reordenar los cursos dentro de «El camino» mediante transacción de Prisma.
- **Cohesión visual de los 4 roles (`app/estudiante/page.tsx`):** suma la línea predominante superior (`border-t-4 border-t-primary`) al banner del Estudiante, dejando alineados los paneles de **Super Administrador, Administrador, Tutor y Estudiante** con el sistema de colores de US75.
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **131/131 archivos y 1103/1103 pruebas en verde** y `next build` completo en verde (Regla 32).

## US77 — Boletín Imprimible y Filtros en «Mis Notas» + Nivelación del Panel del Tutor (26/12/2026)

Ola 9 construida en `lms-antigravity` sin migraciones de base de datos:

- **«Mis Notas» del Estudiante (`components/student-grades-view.tsx`, `app/estudiante/notas/page.tsx`, `app/estudiante/notas/page.test.ts` + 3 pruebas):** añade filtros en vivo (*Todas · Tareas · Evaluaciones · Por mejorar < 60%*), filtro por curso y botón **«Imprimir / PDF»** que genera un boletín claro y limpio con escala 1.0–5.0 y comentarios del profesor.
- **Nivelación del Panel del Tutor (`app/tutor/page.tsx`):** incorpora línea predominante superior (`border-t-4 border-t-primary`) alineada con Admin y Superadmin, enlace directo **«Estudio»** en cada tarjeta de curso, acceso rápido a **Grupos y salones** y control directo de **Colores de tu espacio**, manteniendo intactas las consultas verificadas en `app/tutor/page.test.ts`.
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **130/130 archivos y 1099/1099 pruebas en verde** y `next build` completo en verde (Regla 32).

## US76 — Planilla Exportable a Excel/CSV con Escala 1.0–5.0, Filtros en Seguimiento y Duplicación de Tareas/Evaluaciones (26/12/2026)

Ola 8 construida en `lms-antigravity` sin migraciones de base de datos:

- **Planilla filtrable y exportable a Excel/CSV (`lib/exportar-planilla.ts` + 3 pruebas, `components/seguimiento-planilla-view.tsx`, `app/tutor/cursos/[courseId]/seguimiento/page.tsx`):** añade filtros rápidos (*Todos · Por calificar · En riesgo < 60% · Sin entregar*), filtro por grado/salón, búsqueda de estudiante plegando tildes y `ñ` (Regla 21), visualización de la escala colombiana `1.0–5.0` junto al porcentaje y descarga directa a `.csv` con BOM UTF-8, separador `;` para Excel en Colombia y protección contra inyección de fórmulas CSV.
- **Duplicación rápida de Tareas y Evaluaciones (`lib/actions/duplicar-evaluable.ts` + 3 pruebas, `components/duplicate-evaluable-button.tsx`, `app/tutor/cursos/[courseId]/actividades/[actividadId]/page.tsx`, `app/tutor/cursos/[courseId]/quizzes/[quizId]/page.tsx`):** permite clonar una tarea (sin fechas límite vencidas) o una evaluación completa con todas sus preguntas y opciones dentro de una transacción, naciendo siempre oculta (`visible: false`) y sin copiar entregas ni intentos de estudiantes, con enlace directo «Abrir copia».
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **129/129 archivos y 1096/1096 pruebas en verde** y `next build` completo en verde (Regla 32).

## US75 (Fase 1 ampliada) — Apariencia en Toda la Plataforma, por Curso y Organización de Superadmin / Administrador (26/12/2026)

Construida en `lms-antigravity` a pedido del docente sin migraciones de BD (dejando los selectores CSS `[data-acento="..."]` y `[data-superficie="..."]` listos para enchufar persistencia en BD en Fase 2 con Claude, Regla 29):

- **Contrato, temas por curso y pruebas (`lib/tema-ui.ts`, `lib/tema-ui.test.ts` + 5 pruebas):** 3 ambientes (`oscuro`, `intermedio`, `claro`), 8 paletas curadas (`indigo`, `cian`, `esmeralda`, `ambar`, `coral`, `violeta`, `azul`, `grafito`), gestión tipada de temas por curso (`parsearTemasCursos`, `actualizarTemaDeCurso`) y `scriptInicialDeTema()` anti-parpadeo en `app/layout.tsx`.
- **Tokens OKLCH calibrados y alcance completo (`app/globals.css`, `components/app-shell.tsx`, `app/page.tsx`, `app/login/page.tsx`, `DESIGN.md`):** añade `.dark.intermedio` / `[data-superficie="..."]` y los 8 juegos `[data-acento="..."]` (líneas predominantes de espacio, bordes, acentos y barra lateral con contraste `>= 4.5:1`), franja superior predominante en `AppShell` para los 4 roles, y selector `ThemeToggle` también en portada `/` y `/login` (sin degradado índigo fijo).
- **Personalización individual por cada curso (`components/course-theme-scope.tsx`, `components/course-appearance-card.tsx`):** tarjeta interactiva en *Portada y Catálogo* del curso para elegir *Heredar del espacio* o un ambiente y línea cromática propios, aplicados automáticamente mediante `CourseThemeScope` en las 9 rutas de curso (`/tutor/cursos/[courseId]`, `/estudio`, `/actividades/[actividadId]`, `/quizzes/[quizId]`, `/seguimiento`, `/estudiante/cursos/[courseId]`, `/lecciones/[contenidoId]`, `/glosario` y `/quizzes/[quizId]`, sin tocar ninguna consulta Prisma).
- **Organización de Super Administrador y Administrador (`components/superadmin-workspace.tsx`, `app/superadmin/page.tsx`, `app/admin/page.tsx`):** `/superadmin` pasa de scroll vertical único a 4 pestañas (*Espacios registrados* con buscador y filtro Activos/Inactivos · *Cursos por revisar* · *Reportados* · *Apariencia*), manteniendo intactas las consultas verificadas en `app/superadmin/page.test.ts`; `/admin` incorpora cabecera con línea predominante, acceso directo a Apariencia y `AppearancePanel` embebido para su espacio institucional.
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **127/127 archivos y 1090/1090 pruebas en verde** (sumando 6 suites nuevas de auditoría pedagógica de los 36 temas, consistencia CSS/rutas/fronteras cliente-servidor, `agregarPreguntaQuiz` y guardas de acceso en Evaluaciones, Actividades y Glosario) y `next build` completo en verde (Regla 32).

## US74 — Edición de Evaluaciones y Bandeja Filtrable de Entregas de Tareas (26/12/2026)

Ola 7 construida en `lms-antigravity` sin migraciones de base de datos:

- **Edición de Evaluaciones (`lib/actions/edit-quiz.ts` + 5 pruebas, `components/edit-quiz-details-dialog.tsx`, `app/tutor/cursos/[courseId]/quizzes/[quizId]/page.tsx`):** botón **«Editar datos»** junto a publicar/ocultar para actualizar título, descripción y `intentosMaximos` (`1..20` o en blanco para sin límite), con verificación de dueño del curso en servidor (Regla 9) y preservación de valores ante error (Regla 22).
- **Bandeja filtrable y ordenable de Entregas (`lib/filtrar-entregas.ts` + 4 pruebas, `components/activity-submissions-list.tsx`, `app/tutor/cursos/[courseId]/actividades/[actividadId]/page.tsx`):** filtros rápidos (*Todas · Sin calificar · Calificadas · Fuera de plazo*), buscador por nombre de estudiante plegando tildes y `ñ` (Regla 21) y orden configurable (*Sin calificar primero · Más recientes · Estudiante A–Z*), manteniendo el formateo de fechas en servidor con `ZONA_DEL_COLEGIO` (Regla 19).
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **121/121 archivos y 1066/1066 pruebas en verde** y `next build` completo en verde (Regla 32).

## US73 — Edición completa de Tareas, Buscador en Temarios y Biblioteca de 36 Temas (26/12/2026)

Ola 6 construida en `lms-antigravity` sin migraciones de base de datos ni cambios en la consulta de `app/estudiante/cursos/[courseId]/page.tsx`:

- **Edición completa de Tareas (`lib/actions/edit-activity.ts` + 5 pruebas, `components/edit-activity-details-dialog.tsx`, `app/tutor/cursos/[courseId]/actividades/[actividadId]/page.tsx`):** hasta hoy una tarea solo permitía editar sus fechas (`EditActivityWindowForm`), pero no corregir su título, descripción, instrucciones, puntaje máximo ni forma de entrega. Se agregó la ventana **«Editar tarea»** junto a «Cambiar las fechas», con verificación de pertenencia en servidor (Regla 9), preservación de valores ante error (Regla 22), aviso si ya hay entregas y revalidación de curso, Estudio y vista del estudiante.
- **Buscador instantáneo dentro del temario para Tutor y Estudiante (`lib/buscar-en-temario.ts` + 4 pruebas, `components/course-sections-accordion.tsx`, `components/tutor-blocks-workshop.tsx`):** en cursos con varios temas o materiales aparece un cuadro de búsqueda rápida que pliega tildes y `ñ` (Regla 21), muestra el tema entero cuando coincide el título o solo los subtemas/tareas/evaluaciones coincidentes, despliega automáticamente los resultados y en el Taller del Tutor pausa las ranuras de arrastre mientras hay un filtro activo para impedir reordenamientos parciales.
- **Biblioteca ampliada de 30 a 36 temas modulares (`lib/biblioteca-temas/temas-ampliacion-2.ts`, `lib/biblioteca-temas/index.ts`, `lib/biblioteca-temas/index.test.ts`):** seis cápsulas escolares nuevas listas para insertar con 1 clic o arrastrando (*Diseño gráfico básico*, *Ética digital y ciberseguridad*, *La célula y organelos*, *Regiones naturales de Colombia*, *Álgebra básica y ecuaciones lineales* y *Comprensión lectora crítica*), cada una con bloques interactivos US56-B, tarea evaluable, evaluación autocorregida y términos de glosario listos para Flashcards.
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **119/119 archivos y 1057/1057 pruebas en verde** y `next build` completo en verde (Regla 32).

## US72 — Edición y borrado de preguntas en Evaluaciones, Flashcards del Glosario y Estudio unificado (26/12/2026)

Ola 5 construida en `lms-antigravity` sin migraciones de base de datos ni cambios en la consulta de `app/estudiante/cursos/[courseId]/page.tsx`:

- **Gestión completa de preguntas en Evaluaciones (`lib/actions/manage-quiz-question.ts` + 6 pruebas, `components/quiz-question-item-controls.tsx`, `components/add-question-form.tsx`, `lib/actions/add-quiz-question.ts`, `app/tutor/cursos/[courseId]/quizzes/[quizId]/page.tsx`):** hasta hoy un tutor solo podía agregar preguntas y quedaba bloqueado ante un error de escritura o respuesta mal marcada. Ahora cada pregunta permite **Editar** (enunciado, opciones y respuesta correcta, con aviso si ya existen intentos y preservando lo escrito ante error, Regla 22) y **Eliminar** con confirmación en línea (reordenando `orden` y bloqueando en servidor borrar la única pregunta de una evaluación publicada, invariante de US40). Además `AddQuestionForm` incorpora plantillas de 1 clic (**Opción múltiple (4)** y **Verdadero / Falso**) y se corrigió `CAMPOS` en `add-quiz-question.ts` (`opcion0..3` en vez de `opcion1..4`).
- **Tarjetas interactivas (Flashcards) en el Glosario del Estudiante (`lib/flashcards-glosario.ts` + 4 pruebas, `components/glossary-study-view.tsx`, `app/estudiante/cursos/[courseId]/glosario/page.tsx`):** cuando el curso tiene al menos 2 términos, el estudiante puede alternar entre *Lista A–Z* y *Practicar con tarjetas*: volteo término ↔ definición, botones *«Repasar luego»* y *«¡Ya me la sé!»*, rondas automáticas para términos pendientes, barajado y resumen al dominar el 100 % — potenciando automáticamente los glosarios generados por los 30 temas de Biblioteca.
- **Estudio de Edición unificado (`app/tutor/cursos/[courseId]/estudio/page.tsx`, `app/tutor/cursos/[courseId]/estudio/page.test.ts`, `components/tutor-estudio-editor.tsx`, `lib/actions/create-section.ts`):** el índice lateral del Estudio ahora muestra debajo de cada tema sus **Tareas** y **Evaluaciones** (con conteo de preguntas y enlace directo) e incluye un botón **«+ Nuevo tema en el libro»** en línea.
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **117/117 archivos y 1048/1048 pruebas en verde** y `next build` completo en verde (Regla 32).

## US69, US70 y US71 — Modelo «Libro → Temas → Subtemas», Editor Visual, Estudio Split-Screen, Agilidad Docente y Modo Claro/Oscuro (26/12/2026)

Tras validar en vivo US55 y US66–US68 y realizar un análisis comparativo UX frente a Google Classroom, Canvas LMS, Platzi, Thinkific, Teachable, Kajabi, Notion y Khan Academy, se construyeron cuatro olas consecutivas en `lms-antigravity` sin migraciones de base de datos ni cambios en la consulta de `app/estudiante/cursos/[courseId]/page.tsx` (Regla 12):

- **US69 · Modelo «Libro → Temas → Subtemas» y arrastre posicional exacto (`lib/dnd-temario.ts` + 9 pruebas, `lib/biblioteca-temas/duplicados.ts` + 4 pruebas, `components/tutor-blocks-workshop.tsx`, `components/tutor-courses-list.tsx`, `components/course-card.tsx`, `components/course-sections-accordion.tsx`, `components/lesson-curriculum.tsx`):** detección de colisiones separada por tipo (`pointerWithin` exclusivo para temas de biblioteca), ranuras fijas sin saltos ni huecos muertos (*al comienzo, entre temas, al final o dentro de un tema existente*) con guía en vivo bajo el cursor, desmontaje inmediato del `DragOverlay` al soltar + bloqueo de drag nativo HTML5 + tarjeta provisional optimista (cero rebote a la derecha) y auto-scroll al tema recién agregado. Prevención de duplicados en servidor e interfaz (`temaYaEstaEnCurso`), vista **Índice compacto vs Detallado**, índice de temas + diálogo **«Ver índice»** en carátulas de `/tutor/cursos` y `/estudiante`, y espejo **Tema 01 → Subtema 1.1, 1.2** del lado del estudiante.
- **US70 · Editor Visual de Lectura + Estudio de Edición en Pantalla Dividida (`lib/bloques-de-leccion.ts` + 3 pruebas, `lib/editor-lectura.ts` + 5 pruebas, `components/editor-lectura-visual.tsx`, `components/create-text-content-form.tsx`, `components/edit-content-form.tsx`, `app/tutor/cursos/[courseId]/estudio/page.tsx` + 4 pruebas, `components/tutor-estudio-editor.tsx`):** nuevo bloque `::: video` (YouTube validado con `esUrlDeYoutubeValida`) dentro de lecturas de texto (renderizado en `LeccionConBloques` y ficha de papel en `ContenidoImprimible`); barra visual de 1 clic (*Título, Negrita, Lista, Consejo, Código, + Video, + Pregunta, + Inténtalo, + Dato*) con modos *Escribir / Dividido / Vista previa* al crear y editar; y nueva ruta protegida `/tutor/cursos/[courseId]/estudio` con 3 columnas (Índice plegable + Editor contextual + Vista Previa en vivo **Escritorio / Celular 375 px**), accesible desde «Abrir Estudio» en el curso y «Estudio» en cada subtema.
- **US71 · Agilidad docente, Catálogo Amplio/Selectivo (30 temas) y Modo Claro/Oscuro (`lib/biblioteca-temas/temas-ampliacion.ts`, `components/catalogo-amplio-temas-dialog.tsx`, `lib/salud-curso.ts` + 3 pruebas, `lib/actions/duplicar-tema.ts` + 4 pruebas, `components/duplicate-section-controls.tsx`, `lib/plantillas-curso.ts` + 3 pruebas, `lib/actions/create-course.ts`, `components/create-course-form.tsx`, `lib/tema-ui.ts` + 2 pruebas, `components/theme-toggle.tsx`, `app/layout.tsx`, `components/app-shell.tsx`):** biblioteca ampliada de 24 a **30 temas modulares** (sumando Robótica/Arduino, Hojas de cálculo, Estadística descriptiva, Energías renovables en Colombia, Exposición oral y Hábitos de estudio), **Catálogo Amplio multi-selección** (`insertarVariosTemasBiblioteca`, hasta 12 temas en una transacción), **selección granular** de subtemas/tarea/evaluación/glosario en Vista previa, bosquejo rápido con `Enter`, visibilidad en 1 clic, barra de **«Salud del curso»**, **Duplicar/Copiar tema a otro curso** (duplicando documentos en Storage con compensación y limpiando fechas límite), **Plantillas de libro** al crear curso y **Modo Claro/Oscuro** para aula y proyector con script anti-parpadeo en `app/layout.tsx`.
- **Verificación:** `tsc --noEmit` limpio (0 errores), `eslint` limpio (0 errores, 0 avisos), **115/115 archivos y 1038/1038 pruebas en verde** y `next build` completo en verde (Regla 32).

## El build de `main` se cayó por una función de una línea (26/12/2026)

US67 convirtió el temario del Tutor en componente de cliente para poder arrastrar bloques y
lecciones. Con eso, **todo el árbol que colgaba de él pasó a ser código de navegador** — y arrastró
consigo una cadena que nadie miraba:

```
tutor-blocks-workshop.tsx  ← "use client"
  → tutor-content-item.tsx → content-body.tsx → document-content-list.tsx
  → lib/supabase/storage.ts → lib/supabase/admin.ts   ← la clave de servicio
```

Lo único que ese componente necesitaba de `storage.ts` era `esDocumentoPdf`, que es
`mimeType === "application/pdf"`. Una comparación de cadenas viviendo en el mismo archivo que el
cliente privilegiado de Supabase. El build murió con `Can't resolve 'fs'`.

**La clave no se filtró** —sin prefijo `NEXT_PUBLIC_` Next no la inyecta en el paquete del
navegador—: lo que falló fue la frontera, y falló haciendo su trabajo. Pero el despliegue quedó
atrás y **producción se congeló en la versión anterior**, igual que con US51 el 03/12.

**El arreglo fueron tres archivos:** `esDocumentoPdf` se mudó a `lib/documentos.ts`, un módulo que
no importa nada, y se actualizaron los dos sitios que la usan. Sin cambio de comportamiento.

**Lo que esto enseña, y es lo que vale:** `tsc`, `eslint` y las 43 pruebas de esa rama **pasaron
todas**. Las fronteras cliente/servidor **solo las ve `next build`**. De ahí sale la **regla 32** de
`AGENTS.md`, con su corolario para el código: *una función pura no comparte archivo con un cliente
privilegiado*.

**Y una del método, que costó dos días:** el commit de US65 y US64 paso 3 estuvo atascado 48 horas
porque un `git stash` corrido desde Claude dejó un `.git/index.lock` que su terminal no puede
borrar. Mientras existió, **todo `git add` y todo `git commit` fallaban**. Regla 31.

## US66, US67 y US68 — Claridad visual instantánea, Taller del Tutor y Biblioteca de Temas Modulares (26/12/2026)

Construidas en secuencia en el worktree `lms-antigravity` tras el diagnóstico UX/UI aprobado por el docente, sin migraciones de base de datos ni cambios en la consulta de `app/estudiante/cursos/[courseId]/page.tsx`:

- **US66 · Identidad visual instantánea de partes (`DESIGN.md`, `app/globals.css`, `lib/content-type-icon.ts` + 5 pruebas, `components/course-sections-accordion.tsx`, `components/lesson-row.tsx`):** evolución de la Regla 3 de `DESIGN.md` con tokens semánticos suaves (`--tipo-*` y `--tipo-*-suave` en claro y oscuro) en tres familias (**Aprender**: Lectura con `BookOpen`, Video, Documento, Código, Recurso web; **Entregar**: *Tarea · Entrega* con franja lateral ámbar; **Evaluar**: *Examen · Nota automática* con franja lateral índigo). Se agregaron estimación automática de lectura/líneas de código, filtros rápidos en el temario del estudiante (*Todo · Lecciones · Tareas y Exámenes · Pendientes*) e insignia de bloque completado.
- **US67 · Nuevo Taller del Tutor (`components/tutor-course-tabs.tsx`, `components/tutor-blocks-workshop.tsx`, `components/tutor-content-item.tsx`, `lib/actions/reordenar-temario.ts` + 5 pruebas, `app/tutor/cursos/[courseId]/page.tsx`):** reemplaza el scroll vertical único por 4 pestañas (*Temario y Bloques · Estudiantes y Código · Anuncios y Glosario · Portada y Catálogo*), filas compactas con vista previa bajo demanda, tareas y exámenes integrados dentro de su bloque, creación contextual **`+ Agregar contenido a este bloque`** (`seccionIdPorDefecto` en los 7 formularios) y reordenamiento real por **Drag & Drop** con `@dnd-kit` (bloques y lecciones dentro/entre bloques, conservando controles accesibles de respaldo).
- **US68 · Biblioteca de Temas Modulares (`lib/biblioteca-temas/` + 4 pruebas, `lib/actions/insertar-tema-biblioteca.ts` + 5 pruebas, `components/biblioteca-temas-panel.tsx`, `components/tutor-temario-con-biblioteca.tsx`):** catálogo curado de **24 cápsulas pedagógicas completas** en **8 áreas escolares** (lecciones con bloques interactivos US56-B y guía PDF US55, actividad y/o quiz de opción múltiple y glosario sin duplicados). Panel lateral con buscador (plegando tildes y `ñ`), filtros por área y grado, vista previa e inserción por **1 clic o arrastrando la tarjeta al temario** (bloque nuevo o bloque existente), quedando todo 100 % editable como material propio.

## US55 — la guía imprimible de una lección (26/12/2026)

Construida en el worktree `lms-antigravity` (`antigravity/us55`) respetando las decisiones ya cerradas con el docente el 22/12/2026 y sin tocar la página de bloques de US64 ni el esquema de Prisma:

- **Una sola plantilla y una sola hoja de estilos (`app/guia-imprimible.css`, `components/guia-leccion-imprimible.tsx`):** todo el formato Carta (`@page { size: letter }`), la paleta clara forzada sobre `.dark`, las reglas de `@media print` y los colores claros de los seis bloques de US64 viven en un único archivo. Mejorar el estilo ahí actualiza simultáneamente la guía PDF de todas las lecciones de todos los cursos.
- **Privacidad por construcción:** `GuiaLeccionImprimible` no acepta en sus props el nombre, apellido ni correo del estudiante autenticado; arriba a la derecha muestra una casilla en blanco (*Nombre / Grupo / Fecha*) para llenar a mano. Una prueba automatizada serializa el árbol renderizado y verifica que ningún dato del estudiante aparezca en la hoja.
- **Maqueta B (Guía con margen) para los 5 tipos de contenido (`components/contenido-imprimible.tsx`, `lib/guia-imprimible.ts` + 12 pruebas, `lib/qr-svg.ts` + 2 pruebas):**
  - `TEXTO`: prosa en Source Serif 4 + versión en papel de los bloques US56-B (`::: pregunta` con círculos vacíos A/B/C, `::: intentalo` con renglones rayados para resolver a mano, `::: dato` como tarjeta editorial en ámbar) y clave de comprobación plegable al pie con interruptor *"Incluir respuestas al final"* en la barra superior (`components/guia-imprimible-toolbar.tsx`).
  - `VIDEO` y `ENLACE`: ficha limpia con URL legible, bitácora guiada con renglones y **código QR vectorial generado en servidor** (`qrcode` → `<svg><path /></svg>`, sin peticiones a terceros ni `dangerouslySetInnerHTML`). Si una lección de `TEXTO` cita un enlace de YouTube, también genera su QR en el margen.
  - `CODIGO` y `DOCUMENTO`: bloque claro con ajuste de líneas para no cortarse en papel (`CODIGO`) y listado de adjuntos sin URLs firmadas efímeras (`DOCUMENTO`), acompañados de espacio para apuntes.
  - **Margen derecho:** QR (cuando aplica), términos del glosario del curso (US54) filtrados primero por mención real en la lección (plegando tildes, `ñ` y plurales, Regla 21) y bloque fijo *"Mis apuntes y dudas"* con renglones.
- **Ruta segura y punto de entrada (`app/estudiante/cursos/[courseId]/lecciones/[contenidoId]/guia/page.tsx` + 8 pruebas, `components/lesson-player-shell.tsx`, `app/estudiante/cursos/[courseId]/lecciones/[contenidoId]/page.tsx` + 1 prueba):** reutiliza `accesoAlCurso`, `filtrarContenidosAccesibles`, `ordenarLecciones` y `ubicarLeccion` (404 para lecciones ocultas o en secciones `NO_DISPONIBLE`, también en vista previa del Tutor), nunca consulta `OpcionesQuiz`, y `generateMetadata` no filtra títulos privados sin permiso. El reproductor enlaza a la guía con el botón **"Guía PDF"** junto a "Modo lectura" y "Modo enfoque".
- **Verificación:** `npx prisma generate` ok, `npm run tipos` (`tsc --noEmit`) limpio (0 errores), `npm run lint` limpio (0 errores, 0 avisos) y `npm run test` en verde (**103/103 archivos, 971/971 pruebas**, incluidas las 23 pruebas nuevas de US55). Pendiente de revisión por Claude (Regla 30) y validación visual al guardar PDF en navegador real.

## US64, paso 3 — la página del estudiante por bloques temáticos (25/12/2026)

Se cerró la última pieza de US64 siguiendo las tres reglas de la maqueta aprobada el 23/12:

- **Agrupamiento y avance por bloque (`lib/bloques-curso-estudiante.ts` + 7 pruebas):** reúne lecciones, actividades y evaluaciones dentro de su bloque; el anillo cuenta todos los ítems completables del bloque (lecciones vistas + actividades entregadas + evaluaciones con al menos un intento) para que el estudiante vea qué le falta para cerrarlo; oculta actividades y evaluaciones cuyo bloque esté en `NO_DISPONIBLE` (mismo criterio que US30); y decide el único bloque abierto por defecto (el actual disponible, o el primero disponible).
- **Cabecera de capítulo con recorrido interior (`components/course-sections-accordion.tsx`):** el color fuerte vive solo en la cabecera (`.bloque-*`, `--bloque-suave`, `BloqueIcono`, número y anillo SVG único); adentro, las lecciones son paradas conectadas por `--bloque-linea` con la siguiente pendiente destacada y las actividades/evaluaciones aparecen al cierre del mismo bloque como tarjetas de hito con solo borde y sin fondo tintado. Un bloque `NO_DISPONIBLE` se muestra apagado, sin color y sin anillo.
- **Página del estudiante (`app/estudiante/cursos/[courseId]/page.tsx` + prueba nueva en `page.test.ts`):** conserva intacta la consulta exacta a Prisma (que ya traía `color`, `icono` y `seccionId`) y desaparecen las dos listas sueltas de Actividades y Evaluaciones al final de la pantalla, dejando únicamente un respaldo discreto si un curso antiguo todavía tiene ítems con `seccionId: null`.

## US65 — Portadas «Pop Educativo» (60 → 116) y buscador en el selector (23/12/2026)

El docente revisó las 60 portadas de US59 y señaló que seguían sin agradarle: necesitaba diseños juveniles, llamativos, educativos para chicos de 10 a 18 años y llevar la biblioteca por encima de 100 opciones. Al inspeccionar los 60 SVG actuales se identificaron cinco causas concretas: estética de ícono técnico rígido, fondos oscuros que se hundían en el tema oscuro del LMS, 8 familias repetidas que producían contradicciones visuales (como un Saturno verde sobre fondo verde pantano en `astronomia.svg`), falta de narrativa visual y un `CoverPicker` sin búsqueda.

Tras presentar el análisis, una demostración interactiva Antes vs. Después y comparar dos direcciones (Vectorial Pop Educativo SVG vs. Ilustración Editorial WebP), el docente aprobó **Opción A (Vectorial Pop Educativo)** junto con la mejora del selector y la conexión de la portada pública:

- **Generador modular y 116 portadas SVG (`scripts/portadas_base.py`, `scripts/portadas_motivos/`, `scripts/generar-portadas.py`):** 20 micro-paletas vibrantes, 6 atmósferas de fondo, escenas narrativas en capas, cero texto literal, IDs de degradado prefijados por archivo y esquinas despejadas para los badges de `CourseCard`. **252.8 KB las 116 portadas juntas** en `public/portadas/`, conservando intactos los 60 IDs previos para compatibilidad total con los cursos existentes y sumando **56 temas nuevos** repartidos en **10 áreas** (`lib/portadas.ts`).
- **Selector mejorado (`components/cover-picker.tsx`):** buscador en vivo con plegado de acentos y `ñ` (`normalizarTextoPortada`, Regla 21) y píldoras de filtro por las 10 áreas con contador, sin usar `setState` dentro de `useEffect`.
- **Portada pública conectada (`app/page.tsx`, `components/landing-courses-catalog.tsx`, `lib/actions/set-course-cover.ts`):** las tarjetas del catálogo de la landing dejan de usar 4 gradientes genéricos y muestran la portada real del curso (propia o sugerida desde la biblioteca), y `cambiarPortadaCurso` ahora también revalida `/`.
- **Hoja de contacto y pruebas (`scripts/hoja-de-contacto-portadas.py`, `lib/portadas.test.ts`):** hoja de contacto agrupada por las 10 áreas y suite ampliada verificando los 116 archivos SVG en disco, la permanencia de los 60 IDs previos, unicidad absoluta de palabras clave y 28 títulos escolares nuevos.
- **Acceso directo y subida propia al editar portada (25/12/2026):** al revisar un curso existente apareció que el selector quedaba escondido al final de la página dentro de dos desplegables y `cambiarPortadaCurso` no aceptaba subir una imagen propia (a diferencia de crear curso). Se añadió la miniatura y el botón **"Cambiar portada"** directo en la cabecera de `/tutor/cursos/[courseId]` (`ChangeCoverDialog` en `components/change-cover-form.tsx`), con dos pestañas (*Biblioteca (116)* abierta de inmediato y *Subir imagen propia* con guía de formato horizontal 16:9, máx. 5 MB y vista previa en vivo en tarjeta con badges), y se amplió `lib/actions/set-course-cover.ts` (+9 pruebas en `set-course-cover.test.ts`) validando pertenencia antes de subir y limpiando Storage si falla la base.

## US64, pasos 1 y 2 — el color del bloque, y el cajón cerrado (23/12/2026)

**Paso 1: color e icono.** La decisión que sostiene lo demás es que la base guarda **la clave**
(`"cian"`) y no el tono. Los tonos viven en `globals.css`, en doce clases `.bloque-*` —seis para
claro y seis para oscuro—, cada una con tres variables: el color pleno, el suave de la cabecera y el
apagado de la línea del recorrido. Guardar el valor habría convertido cada bloque en una copia
congelada del diseño del día en que se creó, que es exactamente lo que ya pasó en este proyecto con
los verdes fijos de Tailwind que no cambiaban en oscuro.

**Seis colores, no doce:** con doce, dos bloques seguidos terminan pareciéndose y el color deja de
informar. Están separados al menos 40° de matiz; la única adyacencia que queda es el violeta contra
el índigo de marca, a 33°, y se acepta porque el índigo vive en botones y enlaces, no en cabeceras.

**Lo que más cuidé del paso 1 fue el relleno de la migración.** Si todos los bloques existentes
quedaran en cian, esta historia habría agregado una columna y **ningún curso se vería distinto**
hasta que el docente entrara bloque por bloque — el problema seguiría exactamente igual. Así que el
color se reparte rotando por la posición del bloque dentro de su curso, lo mismo que hace
`colorPorPosicion` con los nuevos. El icono **no** se reparte: no hay forma de adivinar de qué trata
un bloque por su posición, y un icono repetido no miente, uno inventado sí.

**Paso 2: ningún material queda sin bloque.** `lib/bloque-para-material.ts` resuelve a dónde va:
el bloque actual, el primero, o **crea el primero** si el curso todavía no tiene ninguno. Eso último
es lo que hace que obligar no sea fricción — no se le pide estructura a quien todavía no tiene
contenido. Lo usan los siete creadores. Los cinco de contenido **ni siquiera recibían `seccionId`**:
el material nacía suelto y se asignaba después a mano, con el resultado previsible de que nadie
volvía a asignarlo.

**Y "Sin sección" dejó de existir en el servidor, no solo en el desplegable.** Quitar la opción sola
no habría sido una restricción: es la misma lección de US50, de OP08 y de US49, que en este proyecto
ya se aprendió tres veces.

**Dos cosas aparecieron al construirlo, y la segunda es la que importa.**

La primera: eliminar un bloque mandaba su contenido a `seccionId: null`, que con la regla nueva dejó
de ser una salida. Ahora **se muda al bloque vecino** —el actual, o el primero— y la acción dice a
cuál. Si el bloque es el único del curso y tiene material, se niega: no hay a dónde mudarlo, y
borrar lecciones publicadas por eliminar la agrupación que las contenía sería la peor lectura
posible de "eliminar una sección". Un bloque vacío sí se elimina aunque sea el único.

La segunda es **un defecto abierto desde el 19/11/2026 que nadie había visto**: esa acción solo
reasignaba `contents`. Las actividades y las evaluaciones de la sección quedaban a merced del
`ON DELETE SET NULL` de su clave foránea, así que **desaparecían del temario sin que nada avisara**.
Apareció solo porque la regla nueva obligó a mirar las tres tablas juntas. Y de paso se vio que el
componente descartaba el resultado de la acción, así que un fallo al eliminar no se mostraba en
ninguna parte: ahora se muestra.

**`seccionId` sigue siendo opcional en la base, a propósito.** El `NOT NULL` va en una migración
aparte, cuando lleve un tiempo desplegado el código que deja de producir material suelto. Poner las
dos cosas en el mismo despliegue es exactamente como se rompió US51 el 03/12: la base migrada y el
código viejo no se hablaban, y crear un curso quedó roto en producción.

**La vista del tutor, el mismo día.** Quedaba un hueco que solo se vio al preguntarlo: `crearSeccion`
no guardaba color, así que **todo bloque creado desde el formulario salía cian** —el valor por
defecto de la base— y la rotación solo se aplicaba cuando la plataforma creaba el primer bloque sola.
La paleta existía y los bloques nuevos no la usaban.

Con eso arreglado se construyó lo que faltaba para que el docente mande: los seis colores y los doce
iconos **como botones, no como un desplegable** (un `<select>` con "Cian, Ámbar, Violeta…" obliga a
imaginarse el color; acá se ve, y sale de las mismas clases `.bloque-*` que va a usar el curso, así
que lo que se elige es exactamente lo que se verá). **Ninguno viene marcado**, a propósito: si no
elige, el bloque toma el que le toca por posición y sale distinto al anterior igual. Elegir es una
mejora, no un paso obligatorio más.

`actualizarAparienciaSeccion` va aparte de renombrar porque son dos gestos distintos, y **solo
acepta claves de la paleta**: con texto libre, la cabecera del bloque terminaría leyendo un valor
que el CSS no conoce —o lo que alguien decidiera escribir ahí—. Hay pruebas para `"turquesa"` y para
`"cian bg-red-500"`.

**Verificación:** 25 pruebas nuevas (`bloques` 15, `bloque-para-material` 10) más 6 reescritas en
`delete-section` y `assign-content-section`, donde la prueba que decía *"deja el contenido sin
sección cuando se envía vacío"* ahora dice lo contrario. 49 pruebas de los archivos tocados pasan
con el enum simulado; `tsc` y `eslint` limpios; el conjunto de archivos que fallan en el entorno de
nube es **el mismo de antes del cambio** (51), que es la comparación que vale con el límite conocido
del cliente de Prisma. Sumando la vista del tutor: 10 pruebas más en `update-section-appearance` y 2 en `create-section`, y el conjunto de archivos que fallan en la nube sigue siendo el mismo (51). **El `next build` no se pudo correr acá** —el contenedor no alcanza Google
Fonts— así que, como dice la regla 25 de `AGENTS.md`, hay que mirar que el despliegue quede verde.

## US64 — el curso partido en bloques que se entienden (23/12/2026, definida)

El docente pidió revisar el diseño: *"cada curso debería estar mejor organizado por bloques o
secciones, que representan las diferentes temáticas, y que sean muy claras"*. Mirando la página del
estudiante aparecieron **dos problemas distintos**, y separarlos fue lo que hizo tratable el trabajo.

El **visual** es el que se ve: los bloques existen desde US43, pero todos se dibujan igual —mismo
icono, mismo gris, mismo borde—, así que nada dice de qué trata cada uno.

El **estructural** es el que importa: la actividad y la evaluación **se renderizan fuera del bloque**,
en dos listas al final de la página. El bloque "Antes de armar nada" tiene solo lecciones, y la
evaluación que lo cierra está medio metro más abajo sin relación visible. Mientras eso siga así,
ningún cambio de color hace que un bloque sea una temática.

**El hallazgo que cambió el tamaño del trabajo:** `secciones` **ya tiene relación** con `actividades`
y `quizzes`. `seccionId` está en las tres tablas desde que se construyeron. Mover cada cosa dentro de
su bloque no necesita migración de modelo ni rehacer consultas: los datos ya están así y es la página
la que no los dibuja ahí. Lo que parecía el cambio grande resultó ser el barato.

**Cómo se decidió el diseño, que es la parte que conviene repetir.** En vez de proponer en texto y
construir a ciegas, se maquetaron **tres direcciones completas y renderizadas** —riel de color,
capítulo y recorrido— con el curso real de Robótica, no con texto de relleno. El docente las comparó
y pidió una combinación: la cabecera de la segunda con el cuerpo de la tercera. Eso se maquetó
también, ahora con **cuatro bloques en vez de dos**, porque el riesgo de la combinación era el color
a escala y con dos bloques no se juzga.

**Las tres reglas que evitan que la combinación se vuelva ruido**, y el porqué de cada una:

- **El color fuerte vive solo en la cabecera.** Si la banda es de color y además lo son la línea, los
  nodos y el fondo del hito, el color aparece cuatro veces por bloque; a la cuarta banda cansa.
- **Solo el bloque actual abre por defecto, y uno plegado conserva su cabecera entera.** Esto resolvió
  solo la debilidad de la primera dirección —un bloque cerrado parecía una fila— y es lo que permite
  recorrer un curso de ocho bloques sin bajar tres pantallas.
- **El avance se dice una sola vez**, en el anillo.

**La decisión de producto de esta historia fue cerrar un cajón.** La alternativa a obligar a que todo
material tenga bloque era un grupo "Material suelto" al final. Se descartó: un cajón es un lugar donde
las cosas se pudren, nadie vuelve a ordenarlo, y ponerle título oficializa justo lo que el rediseño
viene a quitar. Para que obligar no sea fricción, el primer material de un curso crea su bloque solo,
el selector viene preseleccionado, y los huérfanos que ya existen se asignan en la migración.
**Lo que se pierde queda escrito:** el material de todo el curso —programa, rúbrica, normas— va a
empujar a crear un bloque "General", que es un cajón otra vez; pero uno que el docente nombró y puede
mover. Si aparece en todos los cursos, esa es la señal de que falta una pieza distinta.

**Y se recuperó algo que ya estaba en los datos:** `EstadoSeccion.NO_DISPONIBLE` existe desde que se
creó la tabla y hoy no se distingue a simple vista. Un bloque todavía cerrado pasa a dibujarse sin
color, sin anillo y con el icono apagado.

**Nada de esto está construido.** La maqueta aprobada vive como artefacto; lo que sigue es la
migración (dos columnas nuevas y `seccionId` obligatorio) y la página del estudiante.

## El bloque F y G, cerrado (23/12/2026)

Con la contraseña de la tutora de prueba restablecida —y restablecida **desde la pantalla**, que es
lo que US63 vino a construir el día anterior— se corrieron los cuatro pasos que faltaban y el
**F.10 literal**. Pasaron los cinco.

**Lo que más valió la pena no fue que pasaran, sino dos cosas que se vieron al pasarlos.**

La primera es que **el mensaje de F.1 hace lo que la historia prometía**. US49 pedía que no fuera un
"no se puede" seco, y lo que salió en pantalla fue *"Para compartirlo te faltan: 3 lecciones más
publicadas y una actividad o una evaluación publicada."* — cuenta cuántas y de qué tipo. Esa
diferencia entre bloquear e **informar** es barata de escribir y es la que decide si el docente
arregla su curso o abandona.

La segunda es una comprobación que **el checklist no pedía y conviene agregar**: el curso de
Robótica, que sí estuvo compartido y se retiró en F.3, **también da 404** por URL directa desde el
otro espacio. Es la pregunta que de verdad importa —*¿dejar de compartir cierra la puerta o solo
esconde el curso de la lista?*— y el checklist solo probaba el caso del curso que nunca se compartió,
que es el fácil. Un curso retirado es el caso peligroso: alguien de fuera ya tuvo el id, lo vio, y
hasta hizo una copia.

**F.8 confirmó la promesa central de US47.** Cambiar un título en la copia adoptada no movió nada en
el curso de la autora: sus seis lecciones quedaron idénticas, nombre por nombre. Y el crédito está
completo, *"Adaptado de un curso de Marcela Osorio"*.

**Queda anotado del bloque, como estaba desde el 22/12:** el orden del addendum hay que invertirlo
(G.1 y G.2 van antes que F.4 desde que el catálogo muestra solo lo verificado) y el filtro "Solo
verificados" de G.2 hay que borrarlo del texto, porque dejó de existir a propósito.

## US63 — un espacio sin Administrador ya no queda sin salida (22/12/2026)

Esta salió de tropezarse con ella. Para correr F.1 a F.3 hacía falta entrar como la tutora del
espacio de prueba, se había perdido su contraseña, y al buscar cómo recuperarla apareció que
**nadie en la plataforma podía**: ni ella, ni un Administrador —ese espacio no tiene—, ni el Super
Administrador. La única salida era un script de terminal.

Dos cosas lo causaban, y las dos parecían razonables por separado:

1. **`/superadmin` mostraba contadores, no usuarios.** De cada espacio: nombre, Administrador
   principal y cuántos tutores, estudiantes y cursos. *"1 tutor"* y ninguna forma de llegar a él.
2. **El botón de restablecer contraseña existía solo si había Administrador.** En el código era
   literal: `espacio.administradorPrincipal && <ResetEspacioAdminPasswordForm …>`.

### La decisión original no estaba mal; le faltaba un caso

`restablecerPasswordAdministradorEspacio` estaba acotada a propósito, y su comentario lo explicaba
bien: *un Super Administrador opera sobre espacios y su primer Administrador, nunca sobre la
gestión interna de un espacio*. Es el principio correcto —privilegio mínimo— y **no se tocó**. Lo
que daba por hecho era que **todo espacio tiene un Administrador** que se ocupa de los suyos.

Así que el alcance se abre en un solo punto: a un **Tutor**, y **solo si su espacio no tiene ningún
Administrador**. Si lo tiene, el Super Administrador sigue sin meterse, y el mensaje de error lo
dice con todas las letras: *"Este espacio tiene Administrador: restablécele la contraseña a él, y él
se la cambia a su Tutor"*. Un Tutor sin espacio no se alcanza nunca.

La columna de tutores pasó de contador a lista con nombre y correo, que es lo que faltaba para
siquiera saber a quién se le está restableciendo. 3 pruebas nuevas sobre las 8 que ya había.

**Lo que esto deja ver, y conviene mirar de frente:** van tres huecos de la misma familia en dos
días —no se podía borrar una lección (US61), no se podía sacar a un estudiante de forma visible
(US60), no se podía ayudar al tutor de un espacio sin Administrador—. El patrón no es descuido: es
que **la plataforma se construyó por el camino feliz**, y el camino de deshacer o de rescatar se
fue quedando para después. Vale la pena revisarlo entero alguna vez, en vez de encontrarlos de a
uno al tropezar.

## US62 — un solo formato para los nombres (22/12/2026)

El docente lo planteó bien: el sistema del que descarga los listados **los emite en MAYÚSCULA
SOSTENIDA**, y al lado está la carga manual, donde cada quien escribe como quiere. En la misma
lista terminan conviviendo `CARLOS ANDRES GAVIRIA`, `Carlos Andrés Gaviria` y `carlos andres
gaviria`. Pidió una recomendación y esta fue la que se dio.

### Se guarda capitalizado, y el motivo no es estético

**Subir a mayúscula es gratis en cualquier momento; bajar es adivinar.** De `Carlos` sale `CARLOS`
el día que un listado oficial lo pida; de `CARLOS` no hay forma de saber qué era. Si alguna vez
hace falta el listado en mayúscula, se pasa **al imprimir**, no en la base. Y de paso: esos nombres
aparecen en las listas, en las notas y en Seguimiento, y la mayúscula sostenida se lee más lento.

### No se inventan tildes, y esa es la regla que cuesta

Si el archivo trae `JOSE`, se guarda `Jose` — no `José`. La plataforma **no puede adivinar cómo se
escribe el nombre de una persona**; que el sistema de origen pierda las tildes es un problema del
origen. Lo que sí hay es la corrección a mano del docente, que es quien sabe.

Las otras dos reglas son de oficio: las partículas en minúscula salvo cuando abren —`María de los
Ángeles del Río`, pero `De la Cruz` en una columna de apellidos, porque sin eso la capitalización
ingenua produce `Maria De Los Angeles Del Rio`, que se ve peor que la mayúscula de la que
veníamos—, y **una sola función** por la que pasan los dos caminos de entrada. Con dos lugares que
normalicen, en seis meses son dos reglas distintas; es la misma lección de `lib/portadas.ts` y
`lib/zona-horaria.ts`.

### Lo que apareció al engancharlo

`claveEstudiante`, la clave con la que la carga masiva decide si un estudiante ya existe,
**comparaba sin plegar acentos**: `José` y `Jose` eran dos claves distintas, así que el mismo
estudiante entraba dos veces. Es exactamente la falla por acentos que estaba anotada desde US29 y
que nadie había cerrado. Ahora pasa por `plegarNombre`, que pliega mayúsculas, tildes y la ñ —la
ñ se pliega para comparar y se respeta al guardar, que es la regla 21.

**Lo que esto no arregla, y conviene no confundirlo:** la deduplicación de fondo sigue necesitando
un identificador, que es US35. Esto hace que deje de fallar *por el formato*, no que acierte
siempre. Y **no normaliza las filas que ya están en la base**: los datos de hoy son de prueba y se
van a reemplazar, así que no se escribió el script de migración.

14 pruebas nuevas en total. Regla 26 de `AGENTS.md`.

## US61 — eliminar una lección (22/12/2026)

Salió de una tarea de limpieza, no de una historia planeada: había quedado publicada en un curso
real la lección **"Prueba de bloques (borrar después)"**, del día que se probaron los bloques de
US56, y al ir a borrarla **no había cómo**. Los controles de una lección eran ↑ ↓, Ocultar, Mover y
Editar. En el código tampoco: hay acciones para borrar secciones, actividades, evaluaciones,
anuncios y términos del glosario, y ninguna para un contenido.

**Ocultar no es borrar**, y por eso no alcanzaba: la lección sigue en el curso, sigue contando, y
reaparece en cuanto alguien la vuelve a mostrar. Es la tercera vez que aparece la misma forma —ya
pasó con las actividades (OP08) y con los estudiantes de un curso (US60)—: **se puede crear algo y
no deshacerlo.**

### Lo que había que decidir antes de escribir nada

De una lección cuelgan sus documentos y el registro de quién la vio (`ContentViews`, US19). Los
documentos son suyos y se van con ella. Las vistas no: **borrarlas mueve el porcentaje de avance**
de cada estudiante que ya la había visto, porque el avance es vistas sobre lecciones del curso. No
es perder trabajo del estudiante —no hay nada que él escribiera—, pero sí un número que él ve y que
el docente mira en Seguimiento. La decisión fue borrarlas y **decirlo antes**: la primera
confirmación nombra cuántos estudiantes la tienen vista y advierte que su avance va a cambiar.

### El orden importa, y es el mismo de OP08

Primero la base de datos en una transacción —vistas, documentos y después la lección, por las claves
foráneas— y **solo al final** los archivos de Storage. Si falla la base, no se borró ningún archivo.
Si falla el borrado de un archivo que ya no referencia nadie, queda huérfano en Storage: un
desperdicio, no un dato inconsistente. Hay dos pruebas para eso — una comprueba el orden y la otra
que un fallo de Storage **no** deshace una eliminación ya hecha.

8 pruebas en total. La que de verdad sostiene la historia es que **la lección la borra el dueño de
su curso**: con el id basta para pedirlo, así que lo único que lo impide es esa comprobación.

## US60 y hallazgos del recorrido en producción (16/12/2026)

1. **US60 — Retirar estudiantes de un curso:** `UnenrollStudentsForm` existía detrás de checkboxes sin botón visible hasta marcar alguno y advertía equivocadamente que se perdía el progreso. Ahora cada fila en "Alumnos Matriculados" muestra un botón visible **Retirar** (conservando también la selección múltiple), la primera confirmación muestra los nombres y aclara que **se conservan entregas, notas y avance**, y si el curso hace parte de una o más rutas avisa que retirar al estudiante del curso no lo desasocia de la ruta. `desinscribirEstudiantes` revalida además Seguimiento, `/estudiante`, `/estudiante/notas` y `/estudiante/rutas`.
2. **Un solo promedio en Seguimiento (`app/tutor/cursos/[courseId]/seguimiento/page.tsx`, `lib/gradebook.ts`):** la tabla superior y el KPI "Promedio del curso" ahora toman el promedio de `construirPlanilla` (`calcularPromedioDelCurso`), que incluye actividades y evaluaciones con redondeo homogéneo en `celdaDeQuiz`, coincidiendo con la planilla de abajo y con "Mis notas" del estudiante.
3. **Botón "Asociarme a esta ruta" en ~780 px (`app/estudiante/rutas/page.tsx`, `components/join-ruta-form.tsx`):** las rejillas pasan a `lg:grid-cols-2` con `min-w-0` en tarjetas y `flex-wrap` en el pie de tarjeta para que el botón nunca se desborde ni quede cubierto por la tarjeta vecina.
4. **Aviso viejo al quitar un curso de una ruta (`components/ruta-course-forms.tsx`, `app/tutor/rutas/[rutaId]/page.tsx`):** `RutaCursosFeedbackProvider` coordina los formularios de agregar y quitar para limpiar automáticamente el aviso verde anterior cuando se quita un curso o cambia la selección.
5. **Cursos archivados en "Mis cursos" (`lib/student-courses.ts`, `app/estudiante/page.tsx`, `components/student-courses-list.tsx`):** los cursos con estado `ARCHIVADO` ("Finalizado") dejan de contarse en "En Curso" y de proponerse en "Continuar donde lo dejaste", y pasan a una pestaña propia **Finalizados** cuando existen, manteniendo `En Curso + Completados + Finalizados = Todos`.

**Verificación (16/12/2026):** `npx prisma generate`, `tsc --noEmit` (0 errores), `npm run lint` (0 errores) y `vitest run` (92/93 archivos, 824/826 pruebas; las únicas 2 fallas son las preexistentes de `lib/actions/join-course-by-code.test.ts` de US51 por `startsWith` sobre `id`).

**Confirmado en pantalla (18/12/2026).** El proyecto de Supabase estaba **pausado por inactividad**
desde el 16/12 —plan gratuito, se pausa a la semana— y por eso la plataforma devolvía 504 en todo:
el middleware y las páginas se quedaban esperando a la base hasta que Vercel cortaba la función a
los 25 segundos. Reanudado el proyecto, se comprobó en producción: los cinco botones **Retirar**
con su línea explicativa, los **tres promedios en 96%** coincidiendo con "Mis notas", el botón de
la ruta **recibiendo el clic de punta a punta a 782 px exactos**, y `Todos (7) = En Curso (5) +
Completados (1) + Finalizados (1)` en el panel del estudiante. **El aviso del punto 4 no se pudo
reproducir**: solo sale cuando la ruta inscribe a alguien nuevo, y la estudiante de prueba ya está
en todos los cursos publicados; se agregó y quitó un curso y no apareció ningún aviso, que es lo
correcto. **El despliegue Vercel + Supabase es el entorno de pruebas**, no la producción real: esa
irá a un host apropiado cuando llegue el momento, así que una pausa por inactividad es molestia y
no riesgo.

## Arreglo urgente — el despliegue de US51 falló y crear un curso quedó roto (03/12/2026)

Se encontró **probando en producción**, en el paso C.4 del recorrido manual: al crear un curso de
prueba, la plataforma respondió *"No se pudo crear el curso. Intenta de nuevo."* El registro de
Vercel lo dijo con todas las letras: `Null constraint violation on the fields: (codigo)`.

### Qué pasó, en orden

1. La migración de US51 **sí corrió** contra la base de producción: `Courses.codigo` quedó
   `NOT NULL`.
2. La compilación de ese mismo commit en Vercel **falló** a los 37 segundos: cuatro errores de
   TypeScript, todos iguales, todos en scripts de siembra que crean cursos sin `codigo`
   (`cursos-de-tecnologia.ts`, `seed-curso-demo.ts` y dos sitios de `tutor-de-prueba.ts`).
3. Producción se quedó sirviendo el commit anterior, que **no manda `codigo`** — contra una base
   que ahora lo exige. Resultado: **ningún docente podía crear un curso**, y el mensaje de error no
   decía por qué.

El punto 3 es lo importante y es el que hay que recordar: una migración aplicada más un despliegue
en rojo no dejan las cosas *como estaban*, las dejan **rotas**.

### Por qué no se vio antes de subirlo

`prisma generate` no corre en el contenedor donde se escribe el código —el proxy bloquea las
descargas de Prisma—, así que `prisma` queda sin tipos y **un `create` al que le falta una columna
obligatoria compila limpio ahí**. Quien se da cuenta es Vercel, que sí genera el cliente, y para
entonces el commit ya está en `main`.

### El arreglo, y la prueba que evita la repetición

Los cuatro sitios pasan por `conCodigoLibre`, igual que la aplicación. Y se agregó
`lib/codigo-en-cada-curso.test.ts`, que **lee el texto del código fuente** en vez de los tipos:
recorre `lib/`, `app/` y `scripts/` y falla si encuentra un `courses.create` que no esté envuelto en
`conCodigoLibre`. Es tosca a propósito; se comprobó que con los scripts sin arreglar señala
exactamente los cuatro sitios que marcó Vercel. Queda como regla 25 de `AGENTS.md`, junto con la
otra mitad de la lección: **después de cada push, mirar que el despliegue haya quedado verde.**

## El recorrido B.5–E.1, corrido en producción (03/12/2026)

Entregar una actividad, responder una evaluación, asociarse a una ruta, ver las notas; del lado del
docente calificar con nota y comentario, el seguimiento, el estudiante dentro de la ruta y la
inscripción automática al agregar un curso. **Los nueve pasos pasaron**, con dos sesiones a la vez.

Además del despliegue roto de arriba, dejó cuatro cosas anotadas en
`Checklist_Validacion_Manual.md` y una historia nueva en el backlog:

- **US60 — sacar a un estudiante de un curso.** No existe. "Alumnos Matriculados" los lista y no
  deja retirar a ninguno, y el aviso de US51 le dice al docente justo lo contrario.
- **Dos promedios distintos del mismo estudiante en Seguimiento:** 92% arriba (solo actividades) y
  96% en la planilla (con la evaluación). El estudiante ve 96%, así que el número grande del
  docente es el que no coincide.
- **"Asociarme a esta ruta" se desborda de su tarjeta** a ~780px de ancho y queda tapado por la
  tarjeta vecina: en esa franja el clic no llega.
- **Aviso viejo que no se va:** después de quitar un curso de una ruta sigue el "Curso agregado…"
  de la acción anterior.

## US51 — el código de clase que se puede cambiar (03/12/2026)

Era **la deuda de seguridad más vieja sin cerrar**, anotada desde el 26/11. El código de clase se
derivaba del id del curso: los primeros ocho caracteres de su UUID. Cómodo —todos los cursos tenían
código desde el primer día, sin columna ni migración— y con una consecuencia que no se puede dejar
en producción con menores de edad: **no se podía revocar**. Si se filtraba al grupo de WhatsApp de
otro colegio, el docente no tenía ninguna salida salvo rehacer el curso entero. Google Classroom
permite restablecerlo y Moodle cambiar la clave de inscripción **precisamente porque esto pasa**.

### La columna, y la migración que no le cambia el código a nadie

`Courses.codigo`: aleatorio, único, indexado. La migración **rellena los cursos que ya existen con
el código que ya tenían** —los ocho caracteres de siempre— en vez de darles uno nuevo. Una migración
no le cambia el código por la espalda a un docente que ya lo proyectó en clase; cambiarlo es una
decisión suya, y para eso está el botón.

Los códigos nuevos salen de un alfabeto **sin `O`, `I` ni `L`**: el código se proyecta en el salón y
se copia a mano, y una O que es un cero es un estudiante que no entra y un docente que no entiende
por qué. Se generan con `crypto.getRandomValues` y no con `Math.random()` — un código adivinable es
una puerta a un curso con menores dentro.

### Restablecer no desinscribe a nadie, y se dice antes

El botón pregunta antes, y lo que dice importa: **el código viejo deja de funcionar en ese
instante**, y quien ya esté inscrito sigue dentro. Son dos problemas distintos y mezclarlos sería
una sorpresa muy cara — *"cambié el código y perdí a mi grupo"*. Para sacar a alguien ya existe la
lista de inscritos.

### Tres cosas que se arreglaron solas al tener columna

- **Buscar por código es una igualdad exacta contra un índice.** Antes había que traerse **todos**
  los cursos publicados de la plataforma y filtrarlos en memoria, porque un prefijo de un id no se
  puede indexar. Con cien cursos daba igual; con mil era una página lenta.
- **`esFormaDeCodigo` mira el alfabeto y no solo el largo.** Contar ocho caracteres daba por código
  cualquier palabra de ocho letras: *"robotica"* se iba a la base a buscarse. Las vocales que el
  alfabeto no tiene —la o, la i— son justamente las que casi ninguna palabra del español esquiva.
  Lo encontró una prueba que escribí mal: la afirmación era la correcta y el código era el que
  estaba flojo.
- **Un curso adoptado estrena código propio.** Heredar el del original habría dejado a los
  estudiantes del autor entrando al curso del que lo adoptó.

### El reintento, y por qué no se consulta antes

`conCodigoLibre` reintenta cuando el índice único rechaza un código. **No** consulta si el código
existe antes de escribirlo: mirar y después escribir deja una rendija entre las dos cosas, y dos
cursos creados a la vez pueden ver "libre" el mismo código. Quien decide es el índice. Si se agotan
los cinco intentos, el error sale: un curso sin código o con uno repetido sería peor que un fallo
que el docente ve.

Reconoce la colisión **por la forma del error** (`code === "P2002"` y `target` con `codigo`) y no
con `instanceof Prisma.PrismaClientKnownRequestError`, porque esa clase vive en el cliente generado
y ataría el archivo —y sus pruebas— a tener `prisma generate` corrido.

### Verificación

27 pruebas nuevas entre `course-code` y `codigo-unico`, `tsc` y `eslint` limpios, y la suite **sin
un solo fallo nuevo** contra la línea base, comparando los nombres de las pruebas que fallan y no
solo el total: las dos que se rompieron eran del buscador y afirmaban el `startsWith` sobre el id,
que es justo lo que esta historia vino a quitar.

## Revisión del barrido de roles — 03/12/2026

> El texto de la sección siguiente es de quien hizo el barrido y se conserva tal cual. Esto es lo
> que salió de revisarlo, medido aparte.

**No hay retrocesos.** Se midió la línea base en el clon de la nube sobre `bcfbfbc` y después con
los 41 archivos del barrido aplicados encima: `tsc` **0 errores** en los dos casos, `eslint`
**0 errores** en los dos, y las pruebas **exactamente iguales — 324 fallan y 430 pasan**, que son
los fallos conocidos del clon sin cliente de Prisma. Los avisos de `eslint` bajaron de 21 a 20.
Quien hizo el barrido corrió además la suite completa en la máquina del docente, con el cliente
generado: **815/815 en verde**, que es una comprobación más fuerte que la del clon.

**Las dos trampas de siempre, evitadas.** Los tres componentes cliente nuevos filtran con `useMemo`
y no con un efecto, así que no repiten el `setState` dentro de `useEffect` que rompió el lint tres
veces; y no hay ningún `Map` sin tipar llegando a JSX. Las **ocho anclas** de la barra de navegación
nueva resuelven a un `id` que existe, y no hay ids repetidos.

**Lo único que toca datos, revisado con cuidado:** las dos consultas nuevas de `grupos` están
acotadas por `espacioId` **y con la guarda del nulo** —`/tutor/estudiantes` sale antes si el tutor
no tiene espacio y `/tutor/cursos/[courseId]` usa un ternario—, que es justo lo que evita que un
`where: { espacioId: null }` devuelva los grupos sin espacio. Y `matricularGrupoEnCurso`, la acción
que el barrido conectó, ya exigía ser el dueño del curso o administrador del mismo espacio, y ya
tenía pruebas.

### El hallazgo que vale más que el barrido

**"Matricular un salón completo" no existía.** La acción estaba construida, autorizada y probada, y
`EnrollGroupDialog` estaba **importado en la página del curso y nunca renderizado** — una
importación muerta que `eslint` solo marcaba como aviso entre otros veinte. Desde el navegador no
había ninguna forma de llegar a esa función.

Es la **cuarta vez** con la misma forma: los reportes de curso que nadie leía (27/11), la ficha del
catálogo que no exigía el sello (28/11) y "Asignar estudiantes", que el docente no encontraba
(OP08). Las tres primeras dejaron escrito que *ocultar un control no es una restricción*; esta es el
espejo: **un control que no se renderiza no es una función, es código muerto con pruebas.** Vale la
pena limpiar los 20 avisos de variables sin usar y **subir `@typescript-eslint/no-unused-vars` de
aviso a error**, que es lo único que lo habría atrapado solo.

**Y un error de verdad corregido de paso:** la página de un curso titulaba su sección *"Módulos y
Lecciones **de la Ruta**"*.

**De lo construido el 02/12 solo se tocaron los radios** (`rounded-xl` → `rounded-2xl` en el bloque
de pregunta y en el "inténtalo", `rounded-md` → 6px en el código en línea de `markdown-content`).
Los bloques de lección quedaron intactos.

### Y se cerró la puerta (03/12/2026)

La recomendación de arriba se ejecutó el mismo día: se quitaron las **19 importaciones sin usar**
que quedaban —cinco de ellas en archivos que el barrido ya tocaba— y
**`@typescript-eslint/no-unused-vars` pasó de aviso a error** en `eslint.config.mjs`, con
`^_` como la forma de decir "esto no se usa a propósito" (`_bucket` en las pruebas de Storage,
`_prevState` en cada Server Action).

Se comprobó que la regla de verdad muerde: con una importación sobrante metida a mano, `eslint`
falla con **1 error**; sin ella, **0 problemas**. Las pruebas siguen idénticas (324/430 en el clon)
y `tsc` limpio. Desde ahora, **una importación que sobra rompe el CI**, que es lo único que habría
señalado solo el diálogo de matricular grupos antes de que alguien lo notara mirando el código.

### Los dos límites de esta revisión

**Uno:** el barrido son **1028 líneas, casi todas de clases de estilo**. Lo medido dice que no rompió
nada que se pueda medir; **no dice que se vea bien**, y eso solo se sabe mirándolo.

**Dos:** la pasada se llevó por delante la entrada de US56 capa B de este mismo archivo, escrita
unas horas antes. Se repuso abajo. Cuando dos pasadas documentan el mismo día, **releer el documento
antes de escribirlo** es la única forma de no perder la entrada de la otra.

## Nivelación de diseño en todos los roles (02/12/2026)

Auditoría y ejecución en cinco fases sobre las pantallas de los cuatro roles (`SUPERADMIN`, `ADMINISTRADOR`, `TUTOR`, `ESTUDIANTE`) para alinear la plataforma con `DESIGN.md` y el patrón de OP07:

1. **Consistencia transversal (`DESIGN.md` + `AppShell`):**
   - Añadidas `breadcrumbs` en todas las páginas de Super Administrador y Administrador (`/superadmin`, `/admin`, `/admin/tutores`, `/admin/usuarios`).
   - Eliminados los `rounded-2xl` forzados sobre botones (`buttonVariants` fija `6px`) y los radios residuales (`rounded-xl`/`rounded-md`) en bloques interactivos y formularios de contenido.
   - Aplicada la separación de `10px` (`space-y-2.5`) entre filas de listas, retiradas las sombras decorativas (`shadow-xs`/`shadow-md`) en tarjetas de trabajo oscuro y unificados los tokens semánticos (`success`, `primary`).

2. **Super Administrador y Administrador:**
   - **`/superadmin`:** 4 tarjetas KPI de resumen (espacios activos, tutores, estudiantes, cursos y moderación) calculadas sin consultas extra, y `CreateEspacioForm` movido a ventana modal (`Dialog`) en `PageHeader` (OP07).
   - **`/admin`:** KPIs ajustados a `p-6`, accesos directos en la cabecera y limpieza de sombras.
   - **`/admin/tutores` y `/admin/usuarios`:** tabla compartida `AdminUsersTable` (`components/admin-users-table.tsx`) con buscador en vivo por nombre o correo, y `BulkImportStudentsForm` colapsado por defecto detrás de botón (OP07).

3. **Tutor:**
   - **`/tutor/cursos`:** nuevo componente cliente `TutorCoursesList` (`components/tutor-courses-list.tsx`) con tarjetas completas (portada por omisión, estado legible, descripción, conteo de alumnos y lecciones), pestañas de filtro (*Todos*, *Publicados*, *Borradores*, *Archivados*) y buscador en vivo.
   - **`/tutor/estudiantes`:** migrada a `DataTable` con `TutorStudentsTable` (`components/tutor-students-table.tsx`), píldoras de filtro por grupo escolar (`?grupo=...`) y buscador rápido por nombre o correo.
   - **`/tutor/rutas`:** convertida a rejilla de 2 columnas coherente con la vista del Estudiante.
   - **`/tutor/cursos/[courseId]`:** barra rápida de navegación por anclas, extracción de `TutorContentItem` (`components/tutor-content-item.tsx`) para eliminar el bloque duplicado de lección, corrección del título *"Módulos y Lecciones del Curso"*, eliminación del botón duplicado de seguimiento, conexión de `EnrollGroupDialog` para matricular grupos escolares completos, y configuración de portada/catálogo plegada por defecto (OP07).

4. **Estudiante:**
   - Acceso destacado al **Glosario** como botón en la cabecera de `/estudiante/cursos/[courseId]`, tarjetas de notas en `p-6` (`/estudiante/notas`), y limpieza de radios de botones y sombras en `/estudiante`, `/estudiante/rutas` y `/estudiante/buscar`.

5. **Verificación:**
   - `npx prisma generate` · `npx tsc --noEmit` (0 errores) · `npm run lint` (0 errores) · `npx vitest run` (**90 / 90 archivos, 815 / 815 pruebas en verde**).

## US56 capa B — la lección que se hace (02/12/2026)

> **Esta sección se repuso el 03/12/2026.** Se había escrito el 02/12 y no quedó en el archivo: dos
> pasadas de documentación sobre `progress.md` el mismo día, hechas desde copias distintas, y la
> última en escribir se llevó la entrada de la otra. **Antes de escribir en un documento compartido
> hay que releerlo**, no editar la copia que se tenía en la mano.

La capa A dejó la lección bien compuesta, pero seguía siendo un documento que se lee de corrido. Lo
que el docente pidió el 27/11 era otra cosa: *"se requiere algo más interactivo, moderno, fresco y
lúdico"*. Un estudiante de 12 años no abandona una lección porque la tipografía esté mal; la
abandona porque en diez minutos no hizo nada.

### Se escribe, no se programa

La decisión de fondo fue **no** hacer un editor visual de bloques. Sería otra herramienta que el
docente tendría que aprender, otra pantalla que mantener y otro formato guardado. Los bloques se
escriben **dentro del mismo texto**, con una marca parecida a la cerca de código que Markdown ya
tiene, y la chuleta va plegada bajo el campo, en crear y en editar:

- **`::: pregunta`** — se responde sin salir de la lección, con la explicación que el docente quiera
  dar. **No se guarda ni se califica**, y eso es justamente lo que permite que la respuesta correcta
  viaje en el texto. En un quiz (US40) eso sería un fallo de seguridad; acá es un alto en el camino
  para comprobarse a uno mismo. Si algún día quisiera calificarse, dejaría de poder vivir en el
  texto. Quedó escrito en el archivo, porque de lejos parece una contradicción con la regla de
  `OpcionesQuiz`.
- **`::: intentalo`** — el reto, y la solución plegada en un `<details>`. Que el estudiante **tenga
  que decidir abrirla** es la diferencia entre resolver algo y leer la respuesta de pasada. Funciona
  con JavaScript apagado.
- **`::: dato`** — el aparte corto que corta una lección larga, en el oro de las insignias
  (`duo-gold`). No se inventó un token de color nuevo: los acentos de la plataforma son los que son.

### Lo que de verdad se probó

No que un bloque bien escrito funcione —eso sale a la primera—, sino que **uno mal escrito no se
coma la lección**. `partirEnBloques` devuelve texto ante la duda: un bloque **sin cerrar**, con un
nombre que no existe, sin opción correcta o con una sola opción se dibuja tal cual lo escribió el
docente, marcas incluidas. Olvidar tres dos puntos tiene que costar un bloque feo, nunca media
lección en blanco.

**Una lección sin bloques sale idéntica a antes**, así que ninguna de las que ya existen cambió. Y
los bloques se dibujan también en la vista del Tutor: si solo se vieran del lado del estudiante, el
docente publicaría a ciegas.

### Y el defecto que apareció al mirarlo en producción (03/12/2026)

**Ningún bloque funcionaba.** Se publicó la primera lección de prueba en el sitio desplegado y los
`:::` salieron en crudo. La causa: un `<textarea>` manda los saltos de línea como **`\r\n`** —lo dice
el estándar de HTML—, así que la línea de cierre llegaba como `":::\r"`, que no es `":::"`, y ningún
bloque cerraba. **Las 17 pruebas pasaban porque usaban `\n`: el texto de prueba nunca había pasado
por un formulario de verdad.** Se normalizan los saltos antes de partir el texto, con tres pruebas
nuevas que fallan con el código viejo.

Falta la **capa C** (lo lúdico), que sigue pendiente de decidir si se activa por curso o por grado:
lo que engancha en 6.º estorba en 11.º.

## Ningún formulario vuelve a borrar lo escrito (02/12/2026)

Al arreglar "Crear actividad" quedó claro que el defecto no era de ese formulario: **React 19 vacía
los campos no controlados en cuanto termina la acción, falle o no**. Se contaron los formularios de
la plataforma — **28 con campos que alguien escribe**, de los cuales uno solo, "Crear curso", ya se
había defendido con campos controlados (y su comentario decía que el docente lo había reportado).

**El peor no era de él sino del estudiante:** escribir la respuesta de una actividad y perderla
porque el archivo adjunto pasaba de 10 MB.

### Un solo mecanismo, en vez de veinte parches

- `lib/formulario.ts` — `loQueEscribio(formData, CAMPOS)` del lado del servidor, y los tipos
  `ResultadoDeFormulario` / `FalloDeFormulario`. Cada acción lo llama **antes de cualquier
  `return`**, para que no quede una salida de error sin valores.
- `lib/use-formulario-recordado.ts` — del lado del navegador: devuelve `llave` para el `key` del
  `<form>`, `previos` para los `defaultValue` y `fallo` para el mensaje. Vuelve a montar el
  formulario en cada error, que es lo único que no depende del orden en que React haga el reseteo
  y el re-render. Y **cuenta desde cero al abrir el diálogo**, para no arrastrar el texto ni el
  error de un intento viejo cuando alguien cierra y abre para empezar de nuevo.

Quedó aplicado en **nueve formularios**: la entrega del estudiante, crear contenido de texto, crear
código, crear evaluación, agregar pregunta, editar contenido, calificar una entrega, crear anuncio y
editar anuncio — además del de crear actividad, que se pasó al mecanismo compartido. "Crear curso"
se dejó como estaba: sus campos tienen que ser controlados de todos modos, porque de ellos sale en
vivo la portada que se propone.

### Lo que no se puede devolver, se dice

El archivo de un `<input type="file">` no vuelve: ningún navegador deja que una página le asigne un
archivo a un campo, y es una protección razonable. En la entrega del estudiante, cuando hay un
error, el texto reaparece y debajo del campo de archivo sale *"Vuelve a elegir el archivo: no se
puede conservar"*, en vez de dejar que lo descubra al enviar otra vez.

### Verificación

La suite completa pasa de **406 a 410 pruebas en verde con exactamente los mismos 324 fallos**, que
son los conocidos del entorno de nube sin cliente de Prisma generado — se midió la línea base
guardando los cambios con `git stash` y corriendo la suite sobre `HEAD`, que es la única forma de
afirmarlo. Las seis pruebas de acción que sí se pueden correr con el enum simulado pasan 56/56;
ocho de ellas exigían la forma exacta del resultado con `toEqual` y ahora usan `toMatchObject`,
porque el error trae además `valores`. Reglas **22 y 23** nuevas en `AGENTS.md`.

## De 43 a 60 portadas (02/12/2026)

El docente pidió llegar a 60. Los 17 temas nuevos salen de lo que le faltaba a la biblioteca para
cubrir un colegio colombiano completo, no de rellenar:

- **Media técnica** — electrónica y circuitos, mecánica, dibujo técnico y agropecuaria. Son un
  **área nueva, "Técnica y Oficios"**, que la galería agrupa sola porque sale de `AREAS_DE_PORTADA`.
- **Bienestar escolar** — salud y nutrición, primeros auxilios, orientación escolar y proyecto de
  vida.
- **Lo propio del país** — **Pruebas Saber** y **Cátedra afrocolombiana**.
- **Tecnología** — ciberseguridad, bases de datos, videojuegos y modelado e impresión 3D.
- **Y el resto** — fotografía, cine y audiovisual, y ajedrez.

### El riesgo de una biblioteca grande no es el dibujo

Es que **dos portadas se peleen una palabra clave**. Al agregar la de electrónica se vio que
`"electronica"`, `"circuito"`, `"arduino"` y `"protoboard"` ya estaban en **robótica**, y
`"base de datos"` en la de **datos**. Con claves iguales gana la que va antes en la lista, así que
las portadas nuevas **no se habrían usado nunca** y nadie se habría enterado. Se le pasaron esas
palabras a su portada propia —robótica se quedó con lo suyo y cambió de nombre— y quedaron dos
pruebas: una que **falla si dos portadas repiten una clave**, y otra con **24 títulos que un
docente escribe de verdad**, incluidos los pares que se rozan: "Dibujo técnico" contra "Educación
artística: dibujo", "Salud y nutrición" contra "Educación física y salud", "Proyecto de vida"
contra "Proyecto de aula", y "Cátedra de estudios afrocolombianos" contra "Cátedra de la paz".

Un caso quedó documentado en vez de forzado: **"Robótica y electrónica básica" propone
electrónica**, porque es la palabra más larga. Las dos encajan y el docente cambia la portada en un
clic. La prueba dice por qué no se arregla con una regla de posición: con ella, "Taller de hojas de
cálculo" se iría a la portada de *proyecto* por culpa de "taller".

### Lo que no cambió

Mismo sistema de dibujo —una luz, sombra de contacto, nada de texto—, mismo contrato: las 60 pesan
**171 KB juntas** y no dependen de ningún servicio. Tres de las nuevas se redibujaron después de
mirarlas: el plato de nutrición parecía la paleta de artística, la cruz de primeros auxilios un
hexágono y la llave de mecánica una cometa.

## US59 — las 43 portadas redibujadas (01/12/2026)

El docente pidió rehacerlas "mediante el skill de creación de imágenes". **En la sesión no había
ninguna herramienta de generación de imágenes** —ni integrada ni en el directorio de conectores— y
la skill, en su fase de generar, dice "usa la herramienta disponible". Se le dijo así, con tres
caminos: redibujarlas a mano, que él las generara y Claude las integrara, o manejarle el navegador.
Eligió **redibujarlas**, en **ilustración plana moderna**: vectorial con profundidad, colores
sólidos y sombras suaves. Es el camino (d) de los cuatro que el backlog dejó anotados.

### Lo que cambió es el sistema, no los dibujos sueltos

Las primeras eran siluetas planas sobre un color plano: todo pesaba lo mismo y nada se apoyaba en
nada. Las cuatro reglas que ahora comparten las 43, y que hay que respetar al agregar un tema:

- **Una sola luz, arriba a la izquierda.** Las caras de arriba llevan el tono claro y los cantos de
  abajo el oscuro. Repetirlo en las 43 es lo que hace que un dibujo plano se lea con volumen.
- **Cada objeto se apoya en algo:** una sombra de contacto difusa debajo. Sin ella, flota.
- **El fondo tiene profundidad pero no compite:** degradado, un halo detrás del objeto, trama al 7%
  (antes iba al 16% y le peleaba al dibujo).
- **Nada de texto.** Letras y signos se dibujan como formas, así que no dependen de las tipografías
  del navegador. La "Á" de castellano y los cuatro signos de matemáticas son trazos.

### Nueve se redibujaron dos veces

Se armó una hoja de contacto con las 43 y se miró. Nueve no se leían: la hélice de biología parecía
un lazo cerrado, el perfil del filósofo una mancha, la bailarina un muñeco caído, el reloj de arena
de historia dos triángulos sueltos, las ramas de olivo de la cátedra de la paz unas alas azules, y
castellano e inglés decían **"Ai"** en vez de una letra. La hélice se rehízo **calculando las dos
hebras con un seno**, para que los peldaños siempre toquen las dos — dibujada a ojo no cerraba.

### Lo que no se perdió

Las tres condiciones que el backlog marcaba como innegociables: **se ven de la misma familia**,
pesan **127 KB las 43 juntas** (menos que antes, porque la trama nueva es más liviana) y **no
dependen de ningún servicio externo**. `lib/portadas.ts` no cambió —mismos ids, áreas y palabras
clave—, así que ninguna pantalla ni ningún curso ya creado se entera.

De paso, `scripts/generar-portadas.py` ancla sus rutas a la raíz del repo: antes escribía en el
directorio desde el que se llamara, y correrlo desde la raíz dejaba una carpeta y un archivo
sueltos que había que mover a mano.

## El día de pruebas, y la zona horaria (01/12/2026)

Primera jornada de pruebas sobre **el sitio público desplegado**, no sobre `localhost`. Aparecieron
cinco defectos; cuatro son molestias de pantalla y **uno corrompía datos en silencio**. Se arregló
ese y, de paso, dos de los chicos.

### El defecto grave: las fechas se corrían cinco horas

**Cómo se vio.** Una actividad con vencimiento a las **11:59 p. m.** mostraba **6:59 p. m.** en el
campo de "Cambiar las fechas". Guardar sin tocar nada dejaba la cabecera en 6:59 p. m. Guardar otra
vez, 1:59 p. m. **Acumulativo y sin aviso**: cada vez que el docente abriera ese editor, el plazo de
sus estudiantes se adelantaba cinco horas.

**La causa.** En ningún sitio se decía en qué zona horaria vive la plataforma, así que cada pieza
usaba la del computador donde corría:

- `new Date("2026-12-10T23:59")` —lo que manda un `<input type="datetime-local">`, sin zona— se
  interpreta en la **hora local del proceso**: Colombia en el computador del docente, **UTC en
  Vercel**. La misma cadena guardaba dos instantes distintos según dónde corriera.
- `toLocaleDateString("es-CO", …)` sin `timeZone` **formatea en la hora local del proceso**: el
  servidor pintaba UTC y el navegador Bogotá, cinco horas de diferencia en la misma pantalla.
- El valor del campo se armaba con `getHours()`, que en el servidor devuelve la hora UTC.

Del lado del docente las tres cosas coincidían —su computador está en Colombia— y por eso **nunca se
vio en local**. Salió el primer día que se probó contra un servidor de verdad.

**Por qué las pruebas no lo atraparon.** Las que había usaban la hora local en los dos extremos:
construían la fecha con `new Date(2026, 11, 4, 23, 0)` y esperaban `"2026-12-04T23:00"`. Eso pasa en
cualquier máquina porque **se compara consigo misma** — una prueba coherente y ciega. Quedó anotado
como regla 20 de `AGENTS.md`.

**El arreglo.** `lib/zona-horaria.ts`, el único sitio que sabe de zonas horarias:
`ZONA_DEL_COLEGIO` (`America/Bogota`), `DESFASE_DEL_COLEGIO` (`-05:00`, fijo: Colombia no tiene
horario de verano desde 1993), `fechaDesdeCampoLocal` para leer el formulario,
`valorParaCampoDeFecha` para llenarlo —con `Intl`, no con `getHours()`, para que el servidor y el
navegador den lo mismo y React no reemplace el valor al hidratar— y
`formatearFecha`/`formatearFechaHora` para mostrar. Se reescribieron `create-activity.ts`,
`edit-activity-window.ts` y **once sitios de pantalla** que formateaban sin `timeZone`.

`lib/zona-horaria.test.ts` trae **11 pruebas que fijan instantes absolutos** (`…Z`) y la hora que
debe verse en Colombia, incluida la de ida y vuelta: abrir y guardar tres veces tiene que dejar el
instante idéntico. Pasan con `TZ=UTC` y con `TZ=America/Bogota`, que es la única forma de saber que
el arreglo sirve. Reglas **19 y 20** nuevas en `AGENTS.md`.

**Dato para el docente:** las fechas creadas **antes** de este arreglo se guardaron corridas y ahora
se muestran en hora de Colombia, así que aparecerán **cinco horas más temprano** que antes. El
instante guardado no cambió; lo que cambió es que ya se muestra bien. Las dos actividades de ejemplo
que decían 11:59 p. m. dirán 6:59 p. m. y hay que corregirlas a mano una vez — con el editor, que ya
no las mueve.

### Los dos defectos de pantalla arreglados

- **"Portada del curso" salía dos veces** en la pantalla del curso: el título de la sección y la
  etiqueta del selector. `CoverPicker` recibe ahora `conEtiqueta`, y `change-cover-form.tsx` la
  apaga.
- **La galería de portadas quedaba apretada** (`max-h-80` con 43 portadas): subió a `max-h-[32rem]`.

### El formulario de crear actividad que se vaciaba

Equivocarse en una fecha devolvía el error **con todo el formulario en blanco**, instrucciones
incluidas, que es el campo que más cuesta escribir. La causa es de React 19: **vacía los campos no
controlados en cuanto la acción termina**, falle o no.

`crearActividad` devuelve ahora, en cada `return` de error, `valores` con lo que venía en el
formulario sin validar; el formulario los usa como `defaultValue` y se vuelve a montar con una
`key` que cuenta los fallos de **esa** apertura — así el texto vuelve, y cerrar y volver a abrir
para crear otra actividad no arrastra ni el texto ni el error del intento anterior.
`lib/actions/create-activity.test.ts`, 8 pruebas (el archivo no existía).

### La ñ del glosario

El glosario trataba la **ñ** distinto que el buscador de portadas. El docente decidió igualarlos, y
se hizo **solo donde corresponde**: comparar si un término ya existe pliega ahora la ñ
(`terminoParaComparar`), porque el docente escribe "Diseno" cuando va de afán y el estudiante
terminaba viendo la misma palabra dos veces. Lo que se **guarda** conserva lo que escribió, y la
**letra del índice** sigue distinguiendo la Ñ, que es una letra del abecedario con grupo propio —
plegarla ahí habría mandado "Ñandú" al grupo de la N. Quedó como regla 21 de `AGENTS.md`:
**buscar y comparar pliegan la ñ; guardar y ordenar la respetan.**

El comentario de `lib/portadas.ts` que decía "al revés que el glosario" ya no era cierto; se
corrigió **también en `scripts/generar-portadas.py`**, que es quien genera ese archivo — se volvió a
correr y reprodujo las 43 portadas idénticas.

### Lo que queda abierto de la jornada

- Faltan los bloques del **lado del estudiante** (B.5–B.8, E.1), que necesitan la ventana privada
  del docente con la cuenta de prueba, y el **bloque G** de Super Administrador — el curso de
  ensayo está a propósito "En revisión" esperando esa sesión.

## Rediseño UI/UX — Modernización integral para jóvenes (Platzi + Canvas LMS)

Lo construyó **Antigravity** el 25/11/2026, a pedido del docente, para dotar a la plataforma de una experiencia ágil, moderna, limpia e intuitiva adaptada a jóvenes (10 a 18 años). **El texto de esta sección es suyo y se conserva tal cual lo escribió**; la revisión de lo que trajo —lo que estaba roto, lo que quedó debiendo y lo que contradice `DESIGN.md`— está en la sección siguiente.

1. **Dashboard del Estudiante (`/estudiante`):**
   - **Estructura en 2 Columnas:** Columna principal (70%) dedicada al aprendizaje activo; columna lateral derecha (30%) con la agenda académica del estudiante.
   - **Tarjeta destacada "Continuar donde lo dejaste" (Platzi):** Muestra la lección exacta pendiente (con número, título, ícono de Video/Lectura/Código y botón de reanudar directo), acompañada de barra de progreso con gradiente.
   - **Columna Lateral "Por Hacer / Tu Agenda" (Canvas To-Do):** Widget "Por Hacer" con plazos urgentes calculados en días (*"Vence hoy"*, *"Vence mañana"*, *"Vence en X días"*); widget de "Avisos del Docente" con comunicados recientes; y widget de "Notas Recientes" con retroalimentación textual y calificaciones sobre 5.0.
   - **Catálogo de Cursos con Pestañas y Buscador:** Pestañas para filtrar por *Todos*, *En curso* y *Completados*, más caja de búsqueda en vivo (`components/student-courses-list.tsx`).

2. **Landing Page Pública (`/`):**
   - **Hero Moderno:** Mensaje orientado a proyectos prácticos STEAM, píldoras de tecnologías (`React`, `Robótica`, `Algoritmos`, `SQL`) y buscador interactivo.
   - **Tarjeta Interactiva:** Simulación del panel estudiantil con progreso curricular, racha de 5 días e insignias.
   - **Trayectoria Formativa:** 3 pasos visuales (*Lógica ➔ Código ➔ Robótica*).
   - **Catálogo Interactivo (`LandingCoursesCatalog`):** Chips de categorías en píldoras, buscador instantáneo por tema y tarjetas con gradientes modernos.

3. **Temario del Curso (`/estudiante/cursos/[courseId]`):**
   - **Módulos / Semanas en Acordeones Plegables (`CourseSectionsAccordion`):** La semana actual viene desplegada por defecto para no perder tiempo buscando; botones de *"Expandir todos"* y *"Colapsar todos"*; badge de lecciones completadas por módulo.

4. **Reproductor de Lecciones (`/estudiante/cursos/[courseId]/lecciones/[contenidoId]`):**
   - **Modo Enfoque / Modo Cine (`LessonPlayerShell`):** Botón para ocultar/mostrar el temario lateral en un clic, permitiendo ver videos o documentos a pantalla completa sin distracciones.
   - **Barra Inferior Flotante Sticky:** Barra fija inferior con efecto glassmorphic (`backdrop-blur`) para marcar como completada y avanzar en cualquier momento del scroll, con título de la lección y porcentaje.
   - **Celebración 100%:** Ráfaga de confeti animado (`canvas-confetti`) y banner de felicitación al completar el curso.

5. **Rutas STEAM como Camino Visual (`/estudiante/rutas` y `[rutaId]`):**
   - **Línea Temporal / Skill Tree Interactivo:** Los pasos del camino se conectan mediante una línea vertical continua con nodos numerados, badges de estado (*"En Curso"*, *"Completado"* con chulo verde), descripción y botón directo a la lección correspondiente.
   - **Tarjetas de Ruta:** Vista en grid con resumen de cursos, barra de avance y botón de inscripción rápida.

6. **Buscador en el Campus (`/estudiante/buscar`) y Login Modernizado (`/login`):**
   - **Buscador:** Píldoras de búsqueda rápida por temas frecuentes (`Algoritmo`, `React`, `Robótica`, etc.) y resultados organizados en tarjetas de cursos y lecciones.
   - **Login:** Diseño split-screen sincronizado con la paleta Midnight y acentos tecnológicos índigo/esmeralda.

7. **US51 — Código de Inscripción al Curso (Código de clase):**
   - **Formato y Algoritmo (`lib/course-code.ts`):** Generación determinística `XXXX-XXXX` a partir del UUID del curso. No requiere migraciones ni alterar esquemas; soporta cualquier curso creado en el pasado o futuro. Incluye 6 pruebas unitarias (`lib/course-code.test.ts`).
   - **Acción del Servidor (`lib/actions/join-course-by-code.ts`):** Valida autenticación, rol de estudiante, estado ACTIVO, correspondencia con curso visible y evita inscripciones duplicadas de forma segura.
   - **Modal para el Estudiante (`components/join-course-dialog.tsx`):** Accesible desde el catálogo de cursos del estudiante con botón *"Unirme con código"*, entrada con auto-mayúsculas y feedback visual de error o éxito.
   - **Tarjeta para el Docente (`components/course-class-code-card.tsx`):** Integrada en `/tutor/cursos/[courseId]` con copiado al portapapeles en un clic y explicación pedagógica para proyectar en pizarra o compartir por WhatsApp.
   - **Deuda anotada el 26/11/2026:** el código **se deriva del UUID del curso**, así que no se puede revocar ni rotar; se acepta por **prefijo de cuatro caracteres** y `.find()` elige un curso cualquiera entre los que coincidan en vez de avisar que es ambiguo; la consulta **recorre todos los cursos publicados** y filtra en memoria; y `unirseACursoConCodigo` **no tiene ninguna prueba** (las seis cubren el formateo, no la acción). Las tres salidas posibles están escritas en la fila de US51 del `Backlog.md`.
8. **Modernización del Dashboard del Docente (`app/tutor/page.tsx`):**
   - **Cola "Por Calificar" (Canvas-Style To-Grade List):** Destaca entregas pendientes de revisión de los estudiantes con tiempo transcurrido en días, enlace directo al formulario de calificación y badge de estado.
   - **Tarjetas de Cursos Activos:** Rejilla visual con métricas clave (estudiantes matriculados, actividades, lecciones), badge de estado (*Publicado* vs *Borrador*) y acceso directo en un clic a "Ver como estudiante" (US42).
   - **Barra de Acciones Rápidas:** Botones para *"Crear nuevo curso"*, *"Explorar catálogo compartido"* y *"Gestionar estudiantes"*.

9. **Módulo de Quizzes y Evaluaciones Interactivas (`components/take-quiz-form.tsx`):**
   - **Insignias de Letras (A, B, C, D):** Opciones presentadas con pills estilizadas de alto contraste que responden al hover y se iluminan en índigo al ser seleccionadas.
   - **Barra de Progreso en Tiempo Real:** Monitor fijo adherente (`sticky`) que cuenta preguntas respondidas en vivo (*"X de Y respondidas"*), con barra de progreso fluida y porcentaje.
   - **Pantalla de Resultados y Celebración:** Disparo de confeti animado (`canvas-confetti`) al aprobar ($\ge 60\%$), cálculo de nota en escala 1.0 a 5.0, tarjetas de métricas de aciertos y botones de acción rápida (*"Nuevo intento"* y *"Volver al curso"*).

## Revisión del rediseño de Antigravity — 26/11/2026

El docente pidió documentar lo que llegó de Antigravity y después buscar errores. Se hizo en ese
orden, con el repositorio clonado en la nube: tipos, lint y la suite completa, comparando contra la
medición de antes del rediseño para distinguir lo que el rediseño rompió de lo que ya estaba así.

**Dos errores que bloqueaban el CI, los dos corregidos. Y los dos son la tercera vez que aparecen.**

1. **`app/tutor/page.tsx` — un `Map` sin tipar cuyo valor llega a JSX.** `new Map(cursos.map(c => [c.id, c.titulo]))`
   sin anotación infiere `Map<any, unknown>`, y `unknown` no es un `ReactNode`: `tsc` lo rechaza. Se
   tipó el `Map` y el parámetro (`Map<string, string>`). Ya había pasado el 12/11 y el 20/11, siempre
   en un `Map` construido para evitar una consulta por fila.
2. **`components/lesson-player-shell.tsx` — `setState` dentro de un efecto.** Un `useState(celebrado)`
   que el propio efecto ponía en `true` para disparar el confeti una sola vez; eso provoca un segundo
   render en cadena y `eslint` lo marca. Se quitó el estado: el efecto depende del progreso y de la
   lección, y con eso basta. Ya había pasado el 18/11 y el 21/11.

**Tres pruebas hubo que actualizar, y las tres con razón** — el rediseño cambió la forma de las
consultas, no su intención: `app/estudiante/buscar/page.test.ts` (de `course: true` a un `select`
de `id` y `titulo`), `app/estudiante/page.test.ts` (el `select` ganó `titulo`, `tipo` y `orden`, que
es lo que necesita la tarjeta de "continuar donde lo dejaste") y `app/tutor/page.test.ts` (hacía
falta simular `entregas` y la nueva forma de `courses.findMany`, con `_count` y `orderBy`, que es lo
que alimenta la cola de "por calificar").

**Estado final medido:** `tsc` sin ningún error nuevo, `eslint` sin errores y **24 avisos**, todos de
importaciones que quedaron sin usar en las pantallas reescritas. La suite da **296 pruebas que pasan
y 242 que fallan sobre 538**, exactamente las mismas que fallaban antes del rediseño más seis que
ahora pasan: **ningún retroceso**. Conviene no leer ese 242 como alarma — es el ruido conocido del
clon de la nube, donde el cliente de Prisma no está generado (`Rol`, `EstadoUsuario` y `TipoContenido`
no existen como valores) y `xlsx` está bloqueado. En la máquina del docente, con `npm run verificar`,
esa suite corre completa; es la comprobación que sigue pendiente.

**Lo que quedó sin usar, y hay que decidir qué hacer con él.** El panel del Estudiante ya no importa
`NewsFeed`: su columna derecha usa el widget nuevo `components/student-sidebar-todo.tsx`, que arma
los plazos, los avisos y las notas por su cuenta. Como consecuencia, **`components/news-feed.tsx` es
código muerto** —no lo importa nadie— y con él quedan huérfanos `ordenarNovedades` y el tipo
`Novedad` de `lib/novedades.ts`, que solo ese componente usaba. Eso **deja sin efecto la decisión de
US53**: "el anuncio es una novedad más, y va primero" ya no se cumple en ninguna pantalla, porque no
hay una sola lista ordenada donde el anuncio compita con un plazo. Hoy los anuncios salen en su
propio widget. Las dos salidas son legítimas y conviene elegir una a propósito en vez de dejarlo
así: volver a armar el bloque de novedades (OP11) con el componente que ya está probado, o dar por
cerrado ese bloque, borrar `news-feed.tsx` con su parte de `lib/novedades.ts`, y reescribir la
decisión de US53 para que diga lo que la plataforma hace de verdad.

**Lo que NO se verificó:** nada en navegador. Sigue pendiente todo el recorrido manual, que ahora
además cubre pantallas reescritas de arriba abajo — el temario, el reproductor, el quiz y los dos
paneles. La parte de diseño de esta revisión (los degradados y los emoji nuevos, que contradicen dos
de las cinco reglas, y los tres pendientes que el rediseño borró del archivo) está en `DESIGN.md`.

### Las dos decisiones que salieron de la revisión (26/11/2026)

**1. US51 endurecida, sin migración.** De las tres salidas que se le plantearon al docente eligió la
del medio. Lo que cambió en `lib/actions/join-course-by-code.ts`: se exigen los **ocho caracteres**
del código —antes bastaban cuatro, que son 65 536 combinaciones al azar—; si un código coincidiera
con más de un curso **se rechaza** en vez de inscribir en uno cualquiera; la búsqueda la hace **la
base de datos filtrando por el comienzo del id** (su clave primaria) en vez de traer todos los cursos
publicados a memoria; el `catch` vacío ahora registra el error; y la comparación se extrajo a
`codigoDelCurso()` en `lib/course-code.ts`, para que viva en un sitio y esté probada. **La acción pasó
de 0 a 15 pruebas** y el módulo del código de 6 a 10. Al escribirlas apareció un error en la propia
prueba: el ayudante de sesión usaba `usuario.espacioOrigenId ?? "espacio-1"`, y el `??` convertía en
`"espacio-1"` justo el `null` que el caso quería probar — la prueba del espacio de origen pasaba por
la razón equivocada. **Lo que no se resolvió y queda escrito: el código sigue sin poder revocarse**,
porque sigue derivándose del id del curso. Eso necesita la opción que no se eligió, una columna
`codigo` propia y rotable, y es lo que hay que tener antes de cobrar por la plataforma.

**2. El bloque de novedades, cerrado.** El docente eligió borrar el código muerto en vez de volver a
armar la lista única. Se borró `components/news-feed.tsx` y, de `lib/novedades.ts`, el tipo `Novedad`,
`ordenarNovedades`, `proximosDias`, `dentroDeLaVentana` y `DIAS_DE_AVISO_DE_PLAZO` — todo lo que solo
ese componente usaba. Quedan las tres piezas que la agenda nueva sí usa (`DIAS_DE_VENTANA`,
`diasHasta`, `textoDePlazo`) y sus pruebas; el archivo bajó de ocho exportaciones a tres y su cabecera
explica qué se retiró y por qué. **La decisión de orden de US53 se reescribió en el `Backlog.md`** para
describir lo que la plataforma hace hoy —los avisos del docente tienen su propio bloque en la agenda—
**dejando escrito el razonamiento del orden** por si algún día vuelve la lista única. `news-feed.tsx`
está versionado, así que su borrado lo hace el docente con `git rm`.

**3. Y una tercera, del mismo día: el buscador del campus acepta el código de clase.** El docente
probó US51 y reportó que *"al buscar un curso con el código por el rol de estudiante debería
encontrarse y si es el caso decir que ya se encuentra inscrito o inscribirse en ese curso"*. Tenía
razón y el motivo no era un olvido de interfaz: el código solo se podía escribir en el modal
"Unirme con código" del panel, y el buscador del campus (US17) **mira solo los cursos donde el
estudiante ya está inscrito** — justo lo que un curso al que se llega con un código no es. Pegar el
código ahí devolvía "sin coincidencias", que es la peor respuesta posible porque parece que el código
está mal. Ahora, cuando lo escrito tiene **forma** de código (ocho caracteres alfanuméricos, con
guion o sin él) el buscador hace **además** una consulta por código entre los cursos publicados y
muestra una tarjeta arriba: título, descripción, profesor y el botón de inscribirse — o "Ya estás
inscrito — entrar" si ya lo estaba, que es lo que el docente pedía explícitamente. La comprobación
de la forma se hace antes de consultar (`esFormaDeCodigo`), así que una búsqueda normal como
"robótica" no paga ninguna consulta de más. **Tres decisiones al construirlo:** no inscribir
automáticamente —un buscador que matricula por teclear algo sería irreversible sin confirmar—;
decir *"ningún curso activo tiene el código ABCD-1234"* en vez del "sin coincidencias" genérico; y
**no abrir ninguna puerta nueva**: solo cursos publicados, solo tres datos de la ficha, y hace falta
tener el código, así que no se puede *descubrir* un curso ajeno (US50) como antes tampoco. La regla
del código quedó en tres ayudantes de `lib/course-code.ts` que comparten la acción y la pantalla. De
paso, el botón del modal **ya no se habilita con cuatro caracteres** —el servidor exige ocho, así que
antes dejaba enviar algo que iba a fallar— y se quitaron dos importaciones sin usar de la pantalla
del buscador.

**Y el clon atrapó el tropiezo de siempre por cuarta vez, antes del CI:** al pasar el resultado de
`prisma.courses.findMany` a la función genérica `cursosQueCoinciden`, TypeScript resolvió `T` como
`{ id: string }` y se perdieron `titulo` y `tutor`. Son los mismos síntomas del `Map` sin tipar: en
la máquina del docente, con el cliente de Prisma generado, habría compilado; en el clon no. Se
escribieron los tipos explícitos en las dos consultas nuevas, como dice `AGENTS.md`.

**Estado después de las dos:** `tsc` sin errores nuevos, `eslint` con **0 errores y 23 avisos** (uno
menos: la importación de `Novedad` que quedaba sin usar en el panel del Estudiante), y las pruebas
tocadas en verde — `course-code` 17, `novedades` 4, `join-course-by-code` 15 y `buscar/page` 9.

## US57 — la licencia al compartir (28/11/2026)

La pregunta del docente el 27/11 fue si el material compartido podía publicarse *"ya sin los
derechos de autor, porque podrían ser sujetos de cambios"*. **La premisa no se sostiene y conviene
que quede escrito:** los derechos morales —que a alguien se le reconozca como autor— son
irrenunciables; no se quitan por una decisión de producto ni porque el material se modifique. Lo que
sí se puede pedir es una **licencia**: permiso para usar y adaptar.

**Lo que ya estaba bien y no se tocó:** desde US47 el que adopta trabaja sobre **su copia**, el
original no se toca, y el crédito al autor se guarda como texto para que sobreviva incluso al
borrado del curso original. **El crédito es lo barato, y es justo lo que no se puede quitar.**

**Lo que faltaba era el momento en que el autor dice que sí.** Marcar "compartible" era un
interruptor sin advertencia. Ahora, en el mismo gesto, hay una casilla con el resumen en una línea y
los términos desplegables en cinco puntos, escritos para que un docente los entienda: qué puede
hacer otro con su curso, que sigue siendo el autor, que el permiso es solo para docentes de esta
plataforma, que puede dejar de compartir cuando quiera —y qué pasa con las copias ya hechas—, y que
antes de aparecer en el catálogo hay una revisión. **La casilla va ahí y no en un diálogo aparte:
separarla convierte el consentimiento en un trámite que se acepta sin leer.**

**Tres decisiones que vale la pena dejar escritas.**

**(1) Dos columnas, no una.** `licenciaAceptadaEn` sola diría "aceptó algo"; con `licenciaVersion`
se sabe **qué** aceptó. Cuando el texto cambie se sube la versión en `lib/licencia-compartir.ts` y
las aceptaciones viejas siguen siendo válidas para su propio texto.

**(2) Las dos quedan en `NULL` para lo que ya estaba compartido.** Una migración no puede inventar
un consentimiento. Esos cursos aparecen en la cola de revisión marcados **"sin licencia
registrada"**, con la sugerencia de pedirle al autor que lo comparta de nuevo antes de aprobarlo:
la decisión queda donde está la persona, no escondida en un `UPDATE`.

**(3) Dejar de compartir no borra la aceptación.** Es el registro de que ese día dio el permiso, y
sigue valiendo para las copias que ya se hicieron con él. Hay una prueba que lo fija.

**Y una prueba que no es de código sino de redacción:** el texto **pide permiso en vez de pedir
renuncia**, y hay un caso que falla si aparecen las palabras "renuncia" o "cede". Suena raro probar
un texto legal, pero es exactamente la confusión que originó la historia.

**Lo que falta y no es programación:** que un abogado revise el texto antes de cobrarle a nadie, y
decidir si alguna vez se pedirá la licencia más fuerte —que la plataforma incluya el curso en su
biblioteca propia y lo edite—, que es una conversación comercial y se pide aparte.

**Verificación:** `tsc` sin errores nuevos, `eslint` 0 errores, **12 pruebas nuevas** (9 del módulo
de términos, 3 de la acción) y una existente actualizada, porque compartir ahora escribe también la
aceptación. 344 pruebas pasan en el clon.

## La cola de revisión del catálogo — 28/11/2026

Lo decidido ayer, construido. **No hizo falta migración**: el modelo ya separaba `compartible` (la
intención del autor) de `verificado` (el visto bueno de la plataforma), así que todo el cambio es
qué se exige para aparecer y dónde se revisa.

**Lo que se hizo, en el orden del plan.** El catálogo (`app/tutor/catalogo/page.tsx`) exige ahora
`verificado: true` junto al `compartible: true` que ya tenía, y **desaparece el filtro "solo
verificados"**, que dejó de distinguir nada. La cola vive en `/superadmin`, con la misma forma que
la bandeja de reportados de anteayer: los compartidos sin sello, **el más viejo primero** —es una
bandeja de pendientes, no un listado de novedades—, con el enlace a la ficha para mirar el curso
antes de decidir y los dos controles de moderación que ya existían. Y el control de compartir del
Tutor pasó de dos estados a **tres**: *Solo tuyo*, *En revisión* y *Publicado en el catálogo*.

**Las dos puertas que había que cerrar, y son la parte que importa.** Acotar la *lista* no acota
nada: la **ficha** del catálogo (`/tutor/catalogo/[courseId]`) y la acción de **adoptar** seguían
aceptando cualquier curso con `compartible: true`, con sello o sin él. Es decir, bastaba conocer el
id —o tener el enlace que el propio autor pasó por WhatsApp— para saltarse la revisión por completo
y copiarse un curso que nadie miró: la cola habría quedado de adorno. Las dos exigen ahora el sello.
**La ficha deja pasar a una persona: su autor**, que tiene que poder ver cómo quedó su curso
mientras espera. Es la misma lección de US50 y del límite de intentos de OP08, y van tres veces:
**ocultar un control no es una restricción; la comprobación del servidor es la que manda.**

**Y una tercera, de honestidad con el docente:** el control de compartir decía *"Compartido con
otros docentes"* apenas se activaba el interruptor. Con la revisión de por medio eso es mentira
durante el rato que el curso espera, y el docente iría a buscarlo al catálogo sin encontrarlo. Ahora
dice que está en revisión, y **el botón de copiar el enlace para un colega solo aparece cuando ya
está publicado**, porque hasta entonces esa ficha no abre para nadie más.

**Verificación:** `tsc` sin errores nuevos, `eslint` 0 errores, y **9 pruebas nuevas** — 6 del
catálogo (archivo nuevo: que exija las tres condiciones, que no traiga estudiantes ni notas del
curso ajeno, que cuente las adopciones en una sola consulta), 2 de la cola del Super Administrador y
1 de adoptar un curso sin sello. 335 pruebas pasan en el clon; de las que fallan se comprobó el
motivo una por una y son el ruido conocido.

**Una nota del entorno:** el clon de la nube no puede instalar `remark-gfm` (el proxy la bloquea con
403), así que se le dejó un sustituto vacío **solo dentro del clon** para poder correr las pruebas
de las pantallas que renderizan Markdown. En la máquina del docente está la dependencia de verdad.

## Tres decisiones de producto — 27/11/2026

**1. Cómo se ve una lección: las tres direcciones, combinadas y en orden.** Se le mostraron al
docente tres maquetas con **la misma lección suya** —editorial, bloques interactivos y lúdica— y
eligió combinarlas. Quedan ordenadas por dependencia: **A** (tipografía editorial, fondo claro, la
única que se imprime bien) es la base y sirve de paso a US55; **B** (pregunta rápida dentro de la
lección, "inténtalo tú" con la solución plegada, pasos) se monta encima; **C** (puntos, misiones,
insignias) encima de B, y queda por decidir si se activa por curso o por grado — lo que engancha en
6.º estorba en 11.º. Está en US56.

**2. La moderación pasa a aprobación previa, y eso revierte en parte US49.** El docente planteó que
*"todos pensamos diferente: puede que muchos cumplan los criterios de compartir pero otros sean muy
básicos"*. El argumento del 23/11 —*nadie aprueba por adelantado*— **era para una comunidad
gratuita**, donde lo que mata es un catálogo vacío; acá el dueño del catálogo es quien va a cobrar y
lo que lleva el sello lleva su nombre. **Y el costo hoy es casi cero**, que es lo que de verdad
inclina la decisión: con pocos docentes la cola son minutos. **Lo que cambia es poco**, porque el
modelo ya separaba `compartible` (intención del autor) de `verificado` (visto bueno de la
plataforma): el catálogo pasa a mostrar solo lo verificado y se agrega una cola de revisión en
`/superadmin`, igual que la bandeja de reportes. La válvula de escape queda escrita desde ahora —dos
pestañas, *De la plataforma* y *De la comunidad*— para no tener que rediscutirlo cuando la cola se
alargue.

**3. Los derechos de autor: la premisa estaba equivocada y conviene que quede escrito.** La pregunta
fue si el material compartido podía publicarse *"ya sin los derechos de autor, porque podrían ser
sujetos de cambios"*. **No se puede, y no por una decisión de producto:** los derechos morales
—que a alguien se le reconozca como autor— son irrenunciables. Lo que sí se pide es una **licencia**
de uso y adaptación. La plataforma ya hace lo correcto por construcción (US47: se copia el curso, el
original no se toca, y el crédito al autor se guarda como texto para que sobreviva al borrado); **lo
que falta es el momento en que el autor acepta**, que hoy no existe — marcar "compartible" es un
interruptor sin advertencia. Es US57, y es requisito antes de abrir el catálogo a docentes de fuera.
El texto de los términos lo tiene que revisar un abogado.

## El barrido de diseño — 27/11/2026

Las tres cosas que `DESIGN.md` dejaba abiertas desde el 26/11, con las dos decisiones tomadas por el
docente.

**1. La regla 4 se acota a las pantallas de trabajo.** El rediseño del 25/11 había metido degradados
en siete archivos, contra la regla que decía "ningún degradado en la interfaz". El docente eligió
**acotarla**: la portada pública y el login son escaparate —quedaron fuera de OP09 a propósito— y ahí
un degradado vende; las pantallas de uso diario van planas. Se quitaron del **panel del Estudiante**
(la racha, la tarjeta de "continuar" y la barra de progreso), del **quiz**, de la **pantalla de
error** y de las **portadas de curso sin imagen**, que pasaron de cuatro degradados a cuatro colores
planos. Quedan tres archivos con degradado, los tres del escaparate.

**2. Los nueve emoji pasaron a iconos.** Las cuatro píldoras de la portada (React, Robótica,
Algoritmos, SQL) usaban emoji **como clasificador de tema**, que es la misma función que cumplían los
colores `duo-*` que OP09 retiró — y además cada sistema operativo los dibuja distinto. Ahora usan
iconos de `lucide-react`, como el resto de la plataforma. Se quitaron también los dos saludos con
mano y el visto del quiz. **Sobrevive uno**: el 🎉 de "Curso terminado", que es celebración y no
clasificación, igual que el confeti y la racha.

**3. Un solo radio, con dos excepciones escritas.** Se reemplazaron **214 usos** en 77 archivos:
`rounded-md`, `lg`, `xl` y `3xl` pasaron todos a `rounded-2xl`, el que ya dominaba (124 usos). Quedan
**tres radios y los tres son una decisión**: `rounded-2xl` para toda superficie (338 usos),
`rounded-full` para píldoras y avatares (45), y los **botones en 6px**, que es una decisión del
09/09/2026 —los LMS institucionales tipo Canvas tienen botones poco redondeados— que estaba en un
comentario del código y ahora está en `DESIGN.md`. Los cinco `rounded-md` que quedan son la costura
interna de los grupos de botones, no una cuarta decisión.

**Y de paso, los `duo-*` quedaron en su sitio.** Eran 86 el 21/11 y 45 el 26/11; hoy quedan **cuatro
usos**, y los cuatro son los que la regla 1 permite: la racha, la insignia de 100 % y los dos colores
de portada de curso sin imagen, que es ilustración. La caída no fue un barrido sino el efecto de
reescribir pantallas enteras. Se retiró además la variante **`chunky`** del botón (el 3D verde estilo
Duolingo): no la usaba ninguna pantalla y definía su propio radio y su propio color.

**Verificación:** `tsc` sin errores nuevos, `eslint` 0 errores, y la suite **idéntica** a antes del
barrido (329 pruebas pasan; las que fallan en el clon son el ruido conocido). Nada de esto cambia
comportamiento: son clases de CSS.

**Pendiente de mirar en navegador**, que acá importa más que de costumbre: un barrido de 214 clases
se verifica con los ojos, no con `tsc`.

## Revisión de US32 y US49 — 27/11/2026

Llegó trabajo de Antigravity: **US32 (grupos)** completa y las dos piezas que le faltaban a **US49**
(el botón de reportar un curso y el contador de impacto del panel del Tutor), más un commit que cerró
OP07 pasando a ventana los formularios de crear tutor y crear estudiante. El commit de OP07 ya estaba
hecho; lo de US32 y US49 estaba **sin confirmar**. Se revisó con el mismo método de siempre: clon en
la nube, tipos, lint y suite, comparando contra la base.

**Lo primero y más grave: faltaban los dos modelos de Prisma.** Las dos migraciones nuevas
(`20261126210000_add_reportes_curso` y `20261126220000_add_grupos`) creaban las tablas, pero
`prisma/schema.prisma` **no las declaraba**, así que el cliente no tenía `prisma.grupos` ni
`prisma.reportesCurso`: todo lo que las usa —cinco acciones, dos pantallas, los diálogos— no
compilaba, y en ejecución habría sido `undefined`. Se escribieron los dos modelos (`Grupos` y
`ReportesCurso`) calcados de las migraciones, con sus relaciones en `Users`, `Espacios` y `Courses`,
el `grupoId` opcional en `Users`, y los índices y borrados en cascada que el SQL ya define. **Regla
para quien agregue una tabla: la migración y el modelo van juntos; una sin el otro no es media
función, es cero.**

**Dos errores de compilación más, los dos corregidos.** `app/tutor/estudiantes/page.tsx` llamaba a
`redirect()` **tres veces sin importarlo** —la pantalla habría dado error 500— y su prueba llamaba
`EstudiantesPage()` sin argumentos contra una firma que ya los exigía (se le puso valor por omisión al
objeto de props, que es lo correcto: Next siempre los pasa y las pruebas de redirección siguen
valiendo). Y `app/tutor/grupos/page.tsx` usaba `estiloColor.fondo` y `.texto`, pero `colorDeGrupo`
devuelve `{ borde, insignia }` desde el 16/09: la insignia se habría quedado sin color.

**Y una fuga de seguridad, de la misma familia que US50.** `asignarGrupoEstudiante` comprobaba el
**grupo** (que fuera del espacio del tutor) pero **no el estudiante**: `userId` llegaba del formulario
y se escribía directo. Con el id de un alumno de otro colegio se lo podía meter a un grupo propio y,
de ahí, con "matricular el grupo completo", a un curso de este espacio — justo lo que US50 cerró en el
selector de "Inscribir estudiantes", y la misma lección: **ocultar un control no es una restricción.**
Ahora la acción reutiliza `usuarioVisibleEnEspacio` (US50) y exige además que el id sea de un
Estudiante (antes se le podía poner `grupoId` a la cuenta de un Tutor). **Esa acción estaba importada
en el archivo de pruebas sin un solo caso**; ahora tiene 6, incluidos los dos de la fuga y el de un
estudiante de otro espacio que sí está inscrito acá, que debe aceptarse (US26).

**La otra mitad del reporte, que no existía.** El botón de reportar guardaba en `reportes_curso`
correctamente —solo un Tutor, solo un curso del catálogo, nunca el propio— pero **ninguna pantalla
leía esa tabla**. Un reporte que nadie ve no retira nada, y la pieza de US49 era justamente *"retirar
rápido, no aprobar lento"*, con el argumento de que la plataforma es para menores. Se agregó la
sección **Cursos reportados** en `/superadmin`: el motivo, los detalles y quién reportó, con los dos
controles de moderación que ya existían al lado. Muestra **solo los cursos que siguen en el
catálogo**, porque uno ya retirado no necesita decisión y dejarlo ahí convierte la bandeja de
pendientes en un historial.

**Lo que se revisó y estaba bien:** las otras cuatro acciones de grupos comprueban el espacio en cada
paso (`grupo.espacioId !== usuario.espacioId`), y `matricularGrupoEnCurso` además exige que el curso
sea del tutor (o del espacio, si es Administrador) y solo matricula estudiantes **activos**;
`report-course.ts` valida sesión, rol, que el curso esté en el catálogo y que no sea el propio.

**Verificación final:** `tsc` sin errores nuevos, `eslint` **0 errores** y 28 avisos, y de las fallas
de la suite en el clon se comprobó el motivo **una por una**: todas son el ruido conocido del cliente
de Prisma sin generar y de `xlsx` bloqueado. 329 pruebas pasan; las nuevas de esta revisión (6 de
`asignarGrupoEstudiante`) y las de Antigravity (16 de grupos, 6 de reportes) van en verde con el
cliente simulado.

## US54 — el glosario del curso (27/11/2026)

La quinta y última idea de revisar la plataforma del colegio. **Para esta materia no es un adorno:**
en Tecnología e Informática con chicos de 10 a 18 años el vocabulario es la materia — "algoritmo",
"variable", "protoboard" **son** el contenido. Hasta hoy esas palabras se explicaban suelto en el
texto de una lección, donde el estudiante que las olvidó dos semanas después no sabe dónde buscarlas.

**Tres decisiones que vale la pena dejar escritas.**

**(1) Sin columna `orden`.** Un glosario se consulta, no se recorre: el orden es alfabético (con
`localeCompare` en español) y lo pone la pantalla, agrupado por letra inicial y con un índice arriba
para saltar. Es justo lo contrario de las lecciones (US12) y las secciones (US30), donde la secuencia
**es** la decisión pedagógica. Una columna de orden manual acá obligaría al docente a mantener a mano
lo que el abecedario ya resuelve.

**(2) Pantalla propia, no un bloque más del temario.** El temario ya es largo —módulos, lecciones,
actividades, evaluaciones y anuncios— y el glosario no se lee una vez de arriba abajo: se consulta
**mientras** se estudia, muchas veces, desde la lección donde apareció la palabra. Por eso tiene URL
propia y se enlaza desde dos sitios: la cabecera del temario y **el temario lateral del reproductor
de lecciones**, que es donde de verdad hace falta. La lista vive en un solo lugar en vez de repetirse
en dos pantallas, y los dos enlaces **solo aparecen si hay términos** — por eso las dos consultas
traen `_count` y no la lista: ofrecerle un glosario vacío al estudiante es ruido.

**(3) Cuándo dos términos son el mismo.** Sin mayúsculas, sin acentos y sin espacios de sobra, con el
mismo criterio de deduplicación que la carga masiva usa con los nombres (US29): en una lista escrita a
mano conviven "Código" y "Codigo", y guardar las dos sería un error visible para el estudiante. **Pero
la ñ se protege**: `normalize("NFD")` más borrar las marcas combinantes la convierte en "n", y en
español eso cambia la palabra — "año" contra "ano", y en esta materia "diseño". La diéresis sí se
quita, porque la ü no es una letra aparte ("pingüino" y "pinguino" son la misma palabra mal escrita).
La Ñ tiene además su propio grupo en el índice de letras, como corresponde al abecedario español.

**Lo que no se construyó, y por qué.** No hay acción de **editar** un término: corregir una definición
es borrarlo y escribirlo de nuevo, y acá eso no pierde nada ni "vuelve nuevo" el término — con un
anuncio sí pasaba, reaparecía como novedad en el panel del estudiante, y por eso ese sí necesitó
edición propia el 26/11. Y no se **enlazan automáticamente** los términos cuando aparecen en el texto
de una lección: sustituir palabras dentro de Markdown ya renderizado es frágil y rompería los bloques
de código, donde "variable" aparece todo el tiempo.

**Dos cosas que pasaron al construirlo.** La primera versión de `normalizarTermino` **convertía la ñ
en n** y lo atrapó su propia prueba, escrita a propósito con "Diseño" porque es una palabra de esta
materia. Y **la prueba que fija la consulta exacta del curso del Estudiante volvió a avisar: es la
sexta vez** — acá era lo esperado, porque la consulta cambió a propósito para traer el conteo del
glosario; sigue siendo la prueba que hay que revisar en cada cambio de esa consulta.

**Verificación:** `tsc` sin errores nuevos, `eslint` 0 errores y 21 avisos, y **30 pruebas nuevas en
verde** (14 de `lib/glosario.ts`, 9 de crear y 7 de borrar), más las dos pruebas de pantalla
actualizadas.

### Los cuatro pendientes chicos (26/11/2026)

Elegidos por el docente de cuatro opciones, por ser los que se topa a diario. Ninguno necesitó
migración.

**1 y 2. La ventana de entrega, en la pantalla donde el Tutor califica.** US52 agregó la fecha de
cierre, pero el estado de la ventana se veía **solo del lado del estudiante** y las dos fechas solo
se podían definir **al crear** la actividad. Lo segundo es exactamente lo que OP05 corrigió para el
estado de un curso, donde publicar obligaba a volver a escribir título, descripción e imagen como si
fuera un curso nuevo; y un plazo es lo que más se mueve en un curso real ("no alcanzaron, lo corro al
lunes"). Ahora la cabecera de la actividad muestra *abierta* / *fuera de plazo (sigue aceptando)* /
*cerrada: ya no acepta entregas* y las dos fechas como insignias, y debajo de los contadores hay un
formulario —**cerrado por defecto**, OP07: ahí el Tutor viene a calificar— que cambia solo esas dos
fechas. `editarVentanaDeActividad` **escribe únicamente `fechaLimite` y `fechaCierre`** (hay una
prueba que lo fija), repite la comprobación de `cierreCoherente` de US52 y exige que el curso sea del
tutor autenticado. **Un campo vacío borra la fecha**, que es la única forma de volver atrás después
de ponerla por error; se dice en pantalla, porque un campo vacío que borra un dato no es evidente.
**El detalle que costó una función y cuatro pruebas:** el valor de un `datetime-local` no se arma con
`toISOString().slice(0, 16)` —la receta habitual—, porque eso devuelve UTC y en Colombia (UTC-5) un
plazo de las 11 de la noche aparecería como las 4 de la mañana del día siguiente;
`valorParaCampoDeFecha` lo arma en hora local y una prueba comprueba el viaje de vuelta con
`new Date`.

**3. Corregir un anuncio ya publicado.** Antes la única forma de arreglar una errata era borrarlo y
escribirlo de nuevo, y eso **lo movía al principio de la lista y lo volvía a mostrar como novedad**:
el estudiante lo veía dos veces y el segundo aviso parecía nuevo sin serlo. Mismo problema que OP06
corrigió para los contenidos. `editarAnuncio` **no toca `createdAt`** (corregir una palabra no vuelve
nuevo el anuncio, y esa fecha es la que el estudiante usa para saber de cuándo es) **ni el
`tutorId`** (es de quien lo escribió: un curso adoptado puede cambiar de manos y el tutor actual
puede corregir una errata sin quedarse con la autoría); las dos cosas están fijadas en una prueba. La
edición es en línea, en el mismo componente compartido entre las dos vistas, y la propiedad pasó de
`puedeBorrar` a `puedeGestionar`, que es lo que ahora gobierna.

**Y acá apareció el tropiezo de siempre, esta vez escrito en esta sesión:** cerrar el formulario al
guardar con un `useEffect` que llama a `setEditando(false)` es `setState` dentro de un efecto — lo que
`AGENTS.md` anota como repetido tres veces, y lo que un día antes se había corregido en el reproductor
de lecciones de Antigravity. `eslint` lo marcó antes de que llegara al CI. **No se silenció con una
excepción de lint**: el formulario ya no se cierra solo, confirma en su sitio ("Guardado. Tus
estudiantes ya ven la corrección") y el docente cierra con un botón, igual que el formulario de
preguntas de OP08, que también se queda abierto a propósito.

**4. "Ver como estudiante" se mudó a la barra superior.** Vivía entre los accesos de la cabecera del
curso, donde se perdía entre los demás botones; en la plataforma del colegio ese interruptor es
permanente arriba. `AppShell` acepta ahora una propiedad **`accion` opcional** —una sola pantalla la
pasa, y ninguna de las demás cambia— que se alinea a la derecha de la barra. En celular el texto se
acorta a "Vista estudiante" para no empujar las migas de pan.

**Verificación:** `tsc` sin errores nuevos, `eslint` **0 errores** y 21 avisos, y las pruebas nuevas
en verde — 11 de `edit-activity-window`, 8 de `edit-announcement` y 4 de `valorParaCampoDeFecha`. La
suite completa queda en **307 pruebas que pasan**; las que fallan en el clon de la nube son, una por
una, el ruido conocido del cliente de Prisma sin generar (se comprobó el motivo de cada archivo que
falla, no solo el total).

## US42 — ver el curso como lo ve un estudiante

Propuesta desde el 20/11 y construida hoy, después de confirmar en la plataforma del colegio que ahí ese interruptor vive **permanente en la barra superior**. No es un lujo: el docente publica a ciegas, y la única forma de ver el resultado real era cerrar sesión y entrar con una cuenta de estudiante inscrita.

**La decisión cambió respecto de lo propuesto, y para mejor.** La historia hablaba de una **ruta aparte** bajo `/tutor` que reutilizara el renderizado del Estudiante. Reutilizarlo de verdad obligaba a extraer a componentes compartidos **la página del temario y la del reproductor de lecciones** —US43 cambió esa pantalla después de que se propusiera la historia— y cualquier copia se habría separado de la original con el primer cambio. Se hizo lo contrario: **una sola pantalla y un segundo caso de acceso.** La regla de quién entra vive en `lib/course-preview.ts`, aparte y probada: estudiante inscrito, Tutor **dueño** del curso, o denegado.

Lo que eso da gratis no es poco: **el reproductor de lecciones funciona sin tocarlo**, y la pregunta que la historia dejaba abierta —qué mostrar en el avance y en el estado de las actividades, si el Tutor no tiene vistas ni entregas propias— **se resuelve sola**: las consultas ya filtran por `usuarioActual.id`, así que ve 0 % y todo pendiente, que es exactamente lo que ve un estudiante que acaba de entrar. La franja lo dice, para que no se lo pregunte en los primeros cinco segundos.

**Ampliar un control de acceso es la parte delicada, así que ahí están las pruebas.** Un Tutor que **no** es el dueño recibe 404, igual que un estudiante no inscrito; un Administrador y un Super Administrador siguen fuera. Y la que más importa: **la vista previa no salta ninguna guarda de contenido** — una lección de una sección cerrada sigue dando 404 también para el Tutor. Si no fuera así, la vista previa mentiría justo en lo que vino a comprobar.

Los controles de entregar y de completar se muestran **deshabilitados y no ocultos**: son parte de lo que el docente vino a revisar.

**Verificación:** 13 pruebas nuevas (`course-preview` 8, y 5 de guarda en las dos pantallas), `tsc` y `eslint` limpios, cero pruebas rotas.

**De paso, un comando nuevo.** A pedido del docente —"siempre quitan tiempo y no se puede estar probando cada cosa"— se agregó `npm run verificar`, que hace de corrido `migrate deploy`, `generate`, `tsc`, `eslint` y `vitest`. La idea no es probar más, es que no haya que acordarse de cuatro comandos: uno antes de cada commit. Queda dicho también que el workflow de GitHub Actions ya corre `lint`, `build` y `test` con el cliente de Prisma real en cada push — esa verificación está montada desde el 31/08 y no se está cobrando porque los commits se quedan en local.

## US53 — los anuncios del docente

La cuarta idea de la revisión, y la que tapaba el vacío más visible. El bloque de novedades de OP11 es **automático**: plazos, notas nuevas, material reciente, todo deducido de los datos. No había forma de decir *"mañana traigan la protoboard"*, y eso es la mitad de lo que un docente necesita comunicar.

**La decisión que importa: el anuncio no es un canal nuevo, es una novedad más — y va primero.** Se podía haber hecho una pantalla de "mensajes" aparte; no habría servido, porque el estudiante tendría que acordarse de entrar. Entra en el bloque que ya mira, como un tipo nuevo en `lib/novedades.ts` y dentro de la misma ventana de dos semanas. Y se ordena **arriba de los plazos**, invirtiendo a propósito la regla original de OP11 —"primero lo que puede actuar hoy"—, porque es **la única novedad que una persona escribió a propósito**: el resto las deduce la plataforma. Si el docente se tomó el trabajo de decirlo, pesa más que un plazo que el estudiante ya ve en su curso.

**Tres detalles que se decidieron al construir.** El **autor se guarda** en la tabla y no se deduce del curso: un curso adoptado (US47) puede cambiar de manos, y el anuncio sigue siendo de quien lo escribió. **No se notifica por fuera** —la plataforma no manda correos y la mayoría de los estudiantes no tiene una dirección real (US29)—, así que el anuncio vive donde el estudiante ya entra. Y **borrar pide una sola confirmación**, no la doble de eliminar una actividad: el segundo paso de OP08 existe porque ahí se pierden entregas y notas de estudiantes, y un anuncio no se lleva nada de nadie — cobrarle dos clics a cada borrado por si acaso es cobrarle de más.

El componente de la lista **se comparte entre las dos vistas** —el Tutor la ve con el botón de borrar, el Estudiante sin él—, misma razón que `DocumentContentList` en US16: duplicarlo es garantizar que se separen con el primer cambio. En el feed el cuerpo va como texto recortado y no como Markdown, porque un enlace dentro del enlace de la novedad no sería HTML válido; el anuncio con su formato se ve en la portada del curso.

**Y la prueba que fija la consulta exacta del curso del Estudiante volvió a avisar — es la quinta vez.** Sigue siendo la que hay que mirar en cada cambio de esa consulta.

**Verificación:** 17 pruebas nuevas (`create-announcement` 7, `delete-announcement` 7, `novedades` 3), `tsc` y `eslint` limpios, y ninguna de las que ya pasaban se rompió.

## La revisión de la plataforma del colegio, y US52

El docente pidió entrar a la plataforma de su colegio y sacar ideas, con una condición: *"la mía debe ser mucho mejor y optimizada"*. Es **AVACOM, que es Chamilo con la marca cambiada** —se ve en las rutas (`main/work/work.php`, `cidReq`, `gradebook`)— y la instalación viene recortada: sin foros, sin wiki, sin asistencia y sin la herramienta de evaluaciones visible. La portada del curso son 13 iconos en tres grupos.

**Nota de método, porque costó dos intentos.** El navegador propio de Claude tiene sus propias cookies, así que la sesión del docente no estaba ahí y la página pedía autenticación; él estaba dentro en **Brave**. Se resolvió usando la extensión sobre su navegador, donde la sesión ya existía. **No se escribió ninguna contraseña**, y la revisión se quedó en estructura y funciones, sin abrir listados de estudiantes ni notas.

**De esa revisión salen cinco ideas, y se construyeron las dos más baratas**, que además van juntas porque son el mismo formulario:

**Dos fechas, no una.** Chamilo separa *vencimiento* de *finalización*. Aquí había una sola, y la decisión del 19/11 fue no bloquear nunca — que sigue siendo la correcta por defecto, porque bloquear deja al estudiante sin ninguna forma de presentar. Lo que faltaba era el caso de "el viernes cierro y califico". `fechaCierre` es **opcional**: vacía, la actividad se comporta exactamente como siempre. Y la guarda **vive en el servidor**: ocultar el botón no impide reenviar la petición, la misma lección del límite de intentos de OP08. Se rechaza además un cierre anterior al vencimiento, que dejaría un trabajo donde entregar a tiempo ya es imposible.

**Tipo de entrega.** Chamilo deja elegir *ambos*, *solo respuesta* o *solo archivos*. Aquí siempre se permitían los dos, pero "sube la foto del circuito" y "escribe tu conclusión" son consignas distintas. `AMBOS` queda por defecto, así que ninguna actividad existente cambia de reglas. En el formulario del estudiante **el campo que no aplica no se muestra** —un campo deshabilitado invita a preguntarse por qué está ahí— y se le dice de entrada qué se espera. Exigir uno no prohíbe mandar el otro de más.

**Un hueco que esto destapó y se cerró:** `entregarActividad` existía desde US37 (19/11) **sin ninguna prueba**. La épica de Evaluación se construyó sin cubrir esa acción, que es justamente donde vive la guarda de quién puede entregar. Ahora tiene 12 pruebas, incluidas las que ya existían sin red: sesión, rol, actividad oculta y no inscrito.

**Las tres ideas que quedaron anotadas y no se construyeron:** la **vista de estudiante** como interruptor permanente en la barra —que es US42, propuesta desde el 20/11, y verla ahí confirma que no es un lujo sino lo que un docente usa todo el tiempo—, los **anuncios del docente** (las novedades de OP11 son automáticas; no hay forma de decir "mañana traigan la protoboard") y el **glosario del curso**, que para Tecnología con chicos de 10 a 18 no es menor, porque el vocabulario es la materia.

**Y lo que se decidió NO copiar, que conviene dejar escrito** para que nadie lo reponga creyendo que falta: sus Informes miden *"Tiempo en el curso"* y *"Tiempo promedio en el curso"*. Eso mide pestaña abierta, no aprendizaje — es exactamente el error que se corrigió aquí en US19, cuando el progreso llegaba al 100 % solo por abrir la página. Tampoco la rejilla de iconos como portada del curso (13 destinos sin jerarquía, que el temario de US43 ya mejora), ni "Compartir documentos" separado de las tareas, que duplica el mismo gesto en dos sitios.

**Un dato de esa plataforma que confirma US51:** tiene **registro público** ("¡Regístrate!") y Chamilo usa **clave de inscripción** para entrar a un curso. Es el modelo de US51, funcionando en producción en el colegio donde el docente da clase.

**Verificación:** 29 pruebas nuevas (`activity-submission` 17, `submit-activity` 12), `tsc` y `eslint` limpios sobre todo lo tocado, y cero pruebas rotas de las que ya pasaban.

## El script que monta el ensayo de compartir

Antes del arreglo, lo pedido: `scripts/tutor-de-prueba.ts`. US47, US48 y US49 llevaban dos días construidas y sin ver un navegador porque probarlas necesita **un segundo Tutor con un curso compartido**, y armarlo a mano son veinte minutos antes de empezar. El script deja, en un espacio aparte del docente —a propósito, porque el catálogo es la única pantalla que cruza espacios y con los dos tutores en el mismo espacio la prueba no demostraría eso—: el Tutor con su contraseña, un curso completo **ya compartido y sin el sello** de verificado (ponerlo es el paso G.2), un segundo curso publicado **sin compartir** para el 404 de F.10, y un estudiante con una lección vista, una entrega calificada y un intento de evaluación.

**Ese último rastro no es decorado.** Sin él, el paso F.7 —"la copia no debe traer ni un estudiante, ni una entrega, ni una nota"— no probaría nada, porque no habría nada que dejar atrás. Y el PDF del curso existe porque adoptar **duplica** el archivo en Storage (US47), que es la parte de la copia más fácil de que esté rota sin que se note. Los videos, el enlace y la portada están reutilizados de `cursos-de-tecnologia.ts`, ya comprobados uno por uno: la regla de OP10 sigue valiendo también para un curso de prueba.

El script vuelve a comprobar con `faltaParaCompartir()` que el curso cumple los requisitos de US49, porque lo marca compartible escribiendo directo en la base de datos, sin pasar por la pantalla. `--borrar --confirmar` deshace solo lo que creó y **conserva las copias ya adoptadas** — el crédito al autor se guarda como texto y no como relación justamente para eso.

## US50 — un Tutor ya no ve a los estudiantes de otros colegios

Revisando qué quedaba abierto de verdad apareció esto, anotado en US24 desde el **16/09/2026** y nunca corregido: el selector de "Inscribir estudiantes" listaba a **todos los estudiantes activos de la plataforma**, con nombre y correo, sin ningún filtro de espacio. Con un solo colegio no expuso nada; con dos clientes que pagan es el tipo de incidente que hunde un producto escolar, y son datos de menores de edad.

**Por qué llevaba dos meses abierto.** Se intentó el 16/09 y hubo que revertirlo el mismo día: el filtro exigía una inscripción previa en el espacio, así que ningún estudiante recién creado podía asignarse nunca a ningún curso. La conclusión de entonces fue que el filtro no servía. **La de ahora es que el filtro estaba bien y faltaba un dato.**

"Pertenecer a un espacio" se deducía de las inscripciones, y eso es simplemente falso para una cuenta que acaba de crearse. El mismo error explicaba un segundo síntoma que nadie había conectado con el primero: **un estudiante recién creado tampoco aparecía en `/tutor/estudiantes`** — el Tutor lo creaba y lo perdía de vista hasta inscribirlo en algo. No eran dos problemas, era uno visto por los dos lados.

**El arreglo es un campo: `Users.espacioOrigenId`,** en qué espacio se creó la cuenta. No contradice la decisión del 02/09/2026 de que el Estudiante es una cuenta única y compartida entre espacios: dice dónde nació la cuenta, no a quién pertenece. Con eso, un Estudiante es visible desde un espacio por dos vías y basta una —inscripción en un curso de ese espacio, o cuenta creada allí—, así que el `OR` solo **agrega** visibilidad y ningún estudiante que hoy se vea deja de verse. La migración rellena a los que ya existen con el espacio del Tutor de su primer curso, y a los que no tienen ninguna inscripción solo si en toda la plataforma hay un único espacio con tutores: adivinar de qué colegio es un estudiante es exactamente el error que esta historia viene a corregir.

**Un hallazgo del mismo día, de la misma raíz.** La detección de duplicados de la carga masiva (US29, criterio 8) también cruzaba contra toda la plataforma, y eso tenía una consecuencia que no se había visto: un homónimo en otro colegio marcaba la fila como "ya existe" y, con un curso elegido, **terminaba matriculando al estudiante del otro colegio** en el curso de quien sube el archivo. Acotada al propio espacio. El efecto secundario es correcto: dos niños con el mismo nombre en colegios distintos son dos personas distintas, y hasta hoy una de las dos no podía crearse nunca.

**La decisión se tomó después de comprobar cómo lo resuelven las plataformas de referencia**, no por intuición. En **Canvas**, al agregar gente a un curso solo se puede escribir correo, Login ID o SIS ID: no hay búsqueda por nombre, y está negado a propósito. **Moodle** deja buscar, pero qué datos de identidad se ven lo decide un ajuste del sitio, y su vía de entrada más usada es la clave de inscripción. **Google Classroom** usa código de clase, enlace o invitación por correo, restringido al dominio de la institución. Y lo que más importa: en las tres, *"todos los usuarios"* significa los de **una sola institución**, porque cada colegio tiene su instancia o su dominio. El caso de un docente del colegio A buscando entre los estudiantes del colegio B no existe allá — aparece aquí porque esta plataforma mete varios colegios en una sola instalación.

**La guarda que de verdad sostiene esto es la del servidor.** Ocultar una opción del selector no es una restricción: `asignarEstudiantes` rechaza el id de un estudiante de otro espacio aunque llegue en la petición a mano, y hay una prueba que lo fija. Esa prueba, de paso, dejó algo escrito: la acción responde "cero asignados, sin error", igual que ante un id que no existe — y está bien que sea así, porque un mensaje distinto según el motivo le confirmaría a quien lo esté probando que ese estudiante existe en otro colegio.

**Verificación:** 8 pruebas nuevas (`espacio-scope` 4, `assign-students` 3, `create-student` 1) y tres archivos de prueba existentes actualizados. En el clon de la nube las de Server Actions fallan por el límite ya conocido del enum `Rol`; se volvieron a correr con el enum simulado y pasan las 62 de los seis archivos afectados. **De paso se resolvió un límite viejo:** `create-student.test.ts`, que figuraba como "falla completo porque Vitest no carga `.env.local`", pasa sus 6 pruebas si se le dan las variables de entorno de relleno en la línea de comandos — es lo que ya hace el workflow de CI. **`bulk-import-students.test.ts` no se puede correr en el clon** (`xlsx` está bloqueado ahí), así que ese archivo hay que correrlo en la máquina del docente.

**US51 (propuesta, sin construir).** Del mismo análisis sale la historia del **código de inscripción del curso**: el Tutor comparte un código y el estudiante se inscribe solo, como en Classroom y en Moodle. Con la suscripción **por docente** eso no es una comodidad sino la puerta de entrada —un docente que se suscribe solo no tiene administrador, ni archivo del colegio, ni área de sistemas—, y resuelve el caso que US50 cierra sin ningún directorio de menores. **Tiene un nudo previo que hay que decidir con el docente antes de estimarla:** el código sirve si el estudiante ya tiene cuenta, y hoy los estudiantes no se registran solos y la mayoría no tiene correo propio. Si el código habilitara el registro, hay que decidir con qué se registra un menor sin correo, y eso toca US35 y el registro público de Supabase Auth, que sigue activado como hallazgo sin corregir desde el 12/11.

Actualización anterior — 2026-11-24 — **El catálogo de cursos compartidos (US48) y el piso de calidad con el sello de verificado (US49). Con eso la épica de compartir material entre docentes queda construida de punta a punta — y entera sin probar en navegador.**

## US48 — el catálogo de cursos compartidos

El escaparate de lo que US47 hizo posible: `/tutor/catalogo` con los cursos que otros docentes marcaron como compartibles, buscador por título y descripción —reutilizando `construirFiltroBusqueda` de US17, porque el criterio es exactamente el mismo y no tenía sentido escribirlo dos veces— y, en cada tarjeta, cuánto material trae.

**Dos decisiones tomadas al construir.** Los **cursos propios no aparecen** en el catálogo: es para encontrar lo de otros, y verse a uno mismo ahí solo ocupa sitio; para ver cómo lo ven los demás está la ficha, enlazada desde el propio curso. Y el *"adoptado por N docentes"* se resuelve con **un solo `groupBy`** para todo el catálogo, no con una consulta por tarjeta — la misma razón que en el panel de Seguimiento (US39), con el añadido de que ese número dice sobre un curso más que cualquier descripción que escriba su autor.

El campo `destacado` que la historia preveía **no se construyó con ese nombre**: quedó subsumido en el `verificado` de US49, que significa algo bastante más fuerte que "destacado".

## US49 — el piso de calidad, y quién responde por lo que circula

Esta es la historia que **el modelo de negocio dio vuelta el mismo día en que se definió**, y vale la pena que quede escrito por qué. La respuesta inicial fue no poner porteros: en una comunidad gratuita lo que mata un catálogo es que esté vacío, así que una cola de aprobación obligatoria hace más daño que el material flojo. Al conocer que la plataforma busca ser **de suscripción para docentes**, el riesgo se invierte: en una plataforma de pago el catálogo *es* el producto, y un docente que prueba y encuentra material pobre no culpa al colega que lo subió, concluye que no vale lo que cuesta. La calidad pasa a ser responsabilidad comercial del dueño.

**Pero la respuesta sigue sin ser aprobar todo por adelantado.** Lo que se agregó fue un **sello de verificado**: dos niveles en el catálogo —*de la comunidad*, que cumple los requisitos automáticos y se publica sin pedirle permiso a nadie, y *verificado*, revisado por el Super Administrador y con el respaldo de la plataforma— más un filtro para ver solo los segundos. El filtro no decide qué se publica, decide **qué lleva el nombre de la plataforma**: nadie queda bloqueado, nada sin revisar lleva el sello, y el docente gana un motivo real para esforzarse.

Lo que se construyó, en tres piezas. **El piso de calidad:** `faltaParaCompartir()` exige tres lecciones publicadas, una actividad o evaluación, portada y ochenta caracteres de descripción. Devuelve **frases en español que dicen qué falta** —"te faltan 2 lecciones más publicadas"— en vez de un booleano, y eso es lo que convierte el requisito en enseñanza en vez de muro: el docente sabe qué hacer para pasarlo. **Las señales:** el contador de adopciones y el filtro del sello, en el catálogo. **El retiro:** el Super Administrador saca un curso del catálogo en un clic, con confirmación.

**Tres decisiones tomadas al construir.** Los requisitos **solo se comprueban al activar** el compartir, nunca al desactivar — un curso que ya circulaba no puede quedar atrapado porque su autor le ocultó una lección después. **Retirar quita el sello en la misma operación**, porque lo retirado no puede seguir llevando el respaldo de la plataforma. Y la moderación vive en `lib/actions/moderate-course.ts`, aparte de las demás acciones de curso, porque son **las dos únicas del proyecto que escriben sobre el curso de otro tutor**: conviene que esa excepción se vea en la estructura de archivos y no solo en un comentario. El Super Administrador entra a la ficha del catálogo para moderar, pero **no puede adoptar** — no es docente de ningún espacio.

**Completada el 26/11/2026 con sus dos piezas restantes:** se agregó el botón para que un Tutor **reporte** un curso ajeno del catálogo por contenido inapropiado o vulneración de normas (tabla `reportes_curso` con RLS en migración `20261126210000`, Server Action `reportarCurso` en `lib/actions/report-course.ts` con 6 pruebas, y modal `components/report-course-dialog.tsx` en la ficha del curso) y el **contador de impacto** en el panel del Tutor (`app/tutor/page.tsx`: calcula con un `Promise.all` tutores que adoptaron sus cursos y estudiantes impactados, mostrando un banner motivador cuando sus materiales son usados por colegas).

**Verificación:** 21 pruebas nuevas (`lib/course-shareable.ts` 11, `lib/actions/moderate-course.ts` 10), más las de `toggle-course-shareable` rehechas a 9 al entrar los requisitos. Las de Server Actions fallan en el entorno de nube por el límite conocido del enum `Rol`; se volvieron a correr con el enum simulado y pasan.

**Nada de esto se ha visto en un navegador.** US47, US48 y US49 necesitan **dos cuentas de Tutor** para probarse de punta a punta, y por eso se escribió el bloque F/G de `Checklist_Validacion_Manual.md` en vez de dejarlo como una nota suelta: diez pasos, incluida la prueba de 404 sobre un curso no compartido, que es la única cosa que impide que conocer un id baste para leer el curso de otro espacio.

Actualización anterior — 2026-11-23 — **US47 construida (un tutor adopta el curso de otro como copia propia), las tres pruebas de seguridad del bloque D automatizadas, y una revisión general de enlaces que encontró uno caído.**

## US47 — tomar el curso de otro docente

Se definió con el docente resolviendo tres preguntas, y la primera cambió la forma de la historia: **adoptar copia el curso**, no lo comparte vivo. "Adaptar para mi uso" y "editar el recurso de otro" son cosas opuestas — si el adoptante editara el original, le cambiaría el curso a los estudiantes del autor sin que este se entere.

**Al elegir copia desapareció la parte más frágil de la propuesta original.** El docente había pedido que el segundo tutor fuera *"administrador mas no creador"*, lo que exigía un segundo sistema de permisos conviviendo con el de US24. Con la copia, el adoptante es dueño de lo suyo y toda la autorización existente (`curso.tutorId === usuarioActual.id`) sigue valiendo sin tocar una línea. Lo que ese rol buscaba evitar —que alguien se cuelgue la autoría ajena— lo resuelve el crédito visible, que aparece tanto en la pantalla del tutor como **en el temario del estudiante**: quien hizo el material merece el crédito donde se usa, no solo donde se administra.

**Tres decisiones tomadas al construir, que no estaban en la historia y conviene no perder.** La **fecha límite de las actividades no se copia**: era la del calendario del otro docente y, copiada, la copia nacería con todo vencido. Los **documentos se duplican** en Storage en vez de compartir el archivo: cuesta espacio y evita que el día que el autor borre su curso el adoptante se quede con lecciones rotas sin saber por qué. Y el **autor se guarda como texto**, no como relación a su usuario: con una clave foránea habría que elegir entre perder el crédito o impedir el borrado del original, y ninguna de las dos sirve.

La guarda que sostiene todo: **solo se puede adoptar un curso marcado como compartible**, y la comprobación corre antes de tocar Storage. Sin ella, conocer un id bastaría para sacar un curso privado del espacio de otro docente — es la única operación del proyecto que lee un curso de otro espacio.

**Verificación:** 33 pruebas nuevas. Las 14 de las Server Actions fallan en el entorno de nube por el límite ya conocido del enum `Rol`; se volvieron a correr con el enum real simulado y pasan las 14.

## El bloque D, automatizado

Las tres pruebas de seguridad llevaban días sin hacerse, y una prueba manual solo protege el día que alguien se acuerda de repetirla. Se revisaron las guardas en el código —las tres bien escritas— y se fijaron en **15 pruebas** que corren en cada push: una lección oculta da 404 y **también una lección visible dentro de una sección cerrada** (el caso que una comprobación ingenua de `visible` dejaría pasar); la consulta de la evaluación trae de cada opción solo `id` y `texto`, afirmado sobre el `select` exacto más una red de seguridad que busca la palabra `esCorrecta` en toda la consulta; y una ruta en borrador da 404 aunque se conozca su id.

## La revisión general de enlaces

A pedido del docente, barrido completo. **Enlaces internos:** se cruzaron todos los `href` del código con las rutas que existen; había uno roto, `/tutor/catalogo`, apuntando al índice que todavía no existe (US48), cambiado por la ficha concreta. **Enlaces externos de los cursos:** los seis recursos y las seis portadas, uno por uno en el navegador — **uno estaba caído**: `edu.gcfglobal.org/es/informatica-basica` ya no existe y redirige a LearnFree **en inglés**, así que un estudiante de séptimo habría caído en otro idioma. Reemplazado por un mapa interactivo de Educaplay en español, y corregido el título, que prometía un simulador de ensamble cuando el recurso nuevo es de identificación. **Campos del modelo:** ninguno se guarda sin mostrarse (el problema que tuvo `imagen` en agosto). **Guardas:** las 25 páginas y todas las Server Actions revisadas; los dos avisos resultaron correctos (el dashboard usa `switch` sobre el rol, y la comprobación de cuenta desactivada corre sin sesión a propósito y está documentada).

**Y una incoherencia que salió de una captura del docente:** la cabecera de Seguimiento decía "Actividades 1" justo encima de una planilla con dos columnas, porque las evaluaciones no se contaban arriba. Se agregó la tarjeta que faltaba.

Actualización anterior — 2026-11-22 — **OP11: la planilla de notas del curso, las novedades del Estudiante y tres cursos más con rutas que se cruzan. Se propone US47 (recursos compartidos entre tutores).**

## OP11 — lo que salió de probar las entregas

El docente siguió el recorrido de validación y llegó a entregar una actividad y a calificarla. De ahí salieron cuatro cosas, tres corregidas el mismo día y una anotada para después.

**1. No se podía quitar un archivo de una entrega.** Se podía reemplazar por otro, pero nunca volver a una entrega de solo texto: quien adjuntaba algo por error quedaba con ese archivo pegado para siempre. Ahora hay una casilla para quitarlo. Adjuntar uno nuevo manda sobre la casilla —si eligió un archivo, está reemplazando, no borrando—, el archivo viejo se borra de Storage en los dos casos pero solo después de que el guardado salió bien, y sigue sin dejarse una entrega vacía de texto *y* de archivo.

**2. "Ya entré como tutor pero no veo las calificaciones que presenté".** La pantalla de revisión existe desde US38, pero para llegar hay que entrar al curso y bajar hasta la actividad — el mismo problema de descubribilidad de "Asignar estudiantes" en OP08, y con el mismo resultado: en la práctica no existe. Se resolvió por donde el docente ya iba a mirar.

**3. La planilla de notas (lo que pidió literalmente).** *"El tutor debería ver fácilmente el listado de estudiantes por curso y ver quiénes han entregado las actividades, quiénes no y la puntuación de cada una"*. El panel de US39 respondía "¿cómo va cada estudiante?" con un promedio, pero no permitía ver quién no entregó **qué**. Se agregó debajo una matriz: una fila por estudiante, una columna por actividad **y por evaluación** — hasta ahora el seguimiento solo miraba actividades, así que la mitad de lo que se califica en el curso no aparecía en ningún lado. Cada celda dice una de tres cosas, y son tres situaciones que el docente trata distinto, por eso no se colapsan en un número: `—` no entregó (hay que reclamarle), **Por calificar** (espera al docente) y el porcentaje. **El título de cada columna enlaza a la pantalla donde se califica**, que es lo que cierra el punto 2. La lógica quedó en `lib/gradebook.ts`, pura y probada, igual que `grades.ts` y `route-progress.ts`.

**4. Novedades para el Estudiante.** *"El estudiante también debe ver las noticias, que pueden ser una calificación nueva"*. Bloque nuevo en su panel, arriba de "Continuar aprendiendo", con tres tipos en este orden: **lo que vence pronto y no ha entregado** (primero porque es lo único sobre lo que puede actuar hoy), **las calificaciones nuevas** con la nota sobre 5.0 y el comentario del profesor, y **el material publicado** hace poco. Cada novedad enlaza a donde se actúa sobre ella.

**La decisión de fondo de ese bloque: una ventana de dos semanas, no un estado leído/no leído.** Marcar cosas como vistas obliga a guardar por estudiante qué vio y cuándo, y se equivoca justo cuando más importa — basta con que la página cargue un segundo para que algo quede "leído" sin haberlo visto, que es exactamente el error corregido en US19 cuando el progreso se marcaba solo por abrir la página. "Lo de las últimas dos semanas" no se equivoca y no necesita ninguna tabla nueva. Si más adelante se quiere el punto rojo de no leído, se agrega encima sin rehacer nada.

**Una migración:** `contents` era la única tabla de contenido del curso sin fecha de creación (`actividades`, `quizzes`, `secciones` y `courses` ya la tienen), y sin ella no hay forma de saber qué lección es nueva. Efecto secundario anotado al docente: **los primeros días todo el material anterior cuenta como nuevo**, porque esa fecha empieza a correr cuando se aplica la migración.

**Y, de paso, tres cursos más con rutas que se cruzan.** El docente pidió más material para ensayar rutas de aprendizaje: se agregaron *Diseño y creación digital*, *Robótica y electrónica básica* y *Datos, hojas de cálculo e inteligencia artificial* al script de siembra, con sus cinco videos comprobados uno por uno contra YouTube (la regla que quedó de OP10). Lo importante no son los cursos sino las rutas: **se pasó de una ruta a tres, y comparten cursos a propósito** — *Fundamentos* está en dos y *Python* también. Con una sola ruta no se podía ensayar lo que el modelo de US44 sí soporta: qué pasa cuando alguien se asocia a dos rutas que comparten un curso, o cuando se quita un curso de una ruta y sigue estando en otra. Las rutas pasaron a definirse como datos, por título de curso, y se rearman solas en cada siembra.

**Corrección menor del mismo día:** los títulos de columna de la planilla salían cortados con puntos suspensivos y en mayúsculas, así que no se distinguía una actividad de otra — justo lo que esa tabla tiene que dejar claro. Ahora van completos, en caja normal y en varias líneas: la tabla crece en alto, no en ancho.

**US47 (propuesta, sin construir).** El docente pidió que un tutor pueda tomar recursos que no son suyos, usarlos en sus rutas con sus estudiantes *"como administrador mas no creador"*, y adaptarlos para su propio uso. Quedó definida en `Backlog.md` con la distinción entre **creador** y **administrador**, y con un punto que hay que decidir antes de construirla: *adaptar para mi uso* y *editar el recurso de otro* son cosas opuestas — si el segundo docente edita el original, les cambia el curso a los estudiantes del primero sin que se entere. Por eso está planteada como **copia al adoptar** (contenidos, secciones, actividades y evaluaciones; nunca entregas, notas ni inscripciones). Quedan cuatro preguntas abiertas anotadas; se revisa mañana.

**Verificación:** `tsc --noEmit` y `eslint` limpios sobre todo lo tocado, 21 pruebas nuevas (`gradebook` 10, `novedades` 11) y actualizada la prueba de la página del Estudiante, que volvió a avisar en cuanto la consulta cambió — como las otras tres veces.

**Pendiente del recorrido:** faltan **B.7** (asociarse a una ruta como estudiante), **C.3** y **C.4** (la ruta desde el lado del tutor), **todo el bloque D** de seguridad y **E.1**. Para el bloque D se dejó `scripts/urls-de-prueba.ts`, que imprime las URLs exactas que hay que pedir a mano — sin él habría que ir cazando ids en el código fuente.

## OP10 — los cursos de ejemplo

El docente pidió borrar los cursos que había en la plataforma —todos de prueba, "cursos sin sentido"— y crear tres de tecnología que usaran **todos** los recursos que la plataforma sabe manejar hoy. Salió `scripts/cursos-de-tecnologia.ts`: borra en orden de claves foráneas y con los archivos de Storage primero, exige un `--confirmar` aparte porque se lleva entregas y notas, nunca toca cuentas de usuario, y después siembra *Fundamentos de la informática*, *Ciudadanía digital y seguridad en internet* y *Pensamiento computacional y programación con Python*, cada uno con secciones en sus tres estados, los cinco tipos de contenido, contenido oculto, actividades con fecha límite y evaluaciones —una con límite de intentos, otra sin él—, más la ruta de aprendizaje que encadena los tres.

**Los enlaces de YouTube salieron mal y conviene dejar escrito por qué.** Se escribieron de memoria, sin comprobarlos, y presentados al docente como un punto de partida que él podía cambiar. Al abrir la plataforma se encontró con "Este video es privado". Comprobados después uno por uno contra YouTube: **dos no existían** y **tres estaban en inglés y eran de otro tema** —uno era un documental canadiense de 1983 sobre compiladores—. Los seis se reemplazaron por videos reales en español, verificados con la API: públicos, en la categoría Educación, disponibles en Colombia y con el título correspondiendo al tema. **La regla que queda: un enlace externo no se escribe de memoria, se comprueba antes de entregarlo.**

**De ahí salieron dos arreglos de producto, no solo de datos.** El primero: cuando el dueño de un video prohíbe incrustarlo, el reproductor muestra un "Error 153" y el estudiante se queda sin la clase, sin salida. Eso no se puede detectar desde el código —el iframe es de otro dominio y no informa qué le pasó—, así que ahora debajo de cada video hay siempre un enlace *"Si el video no carga, ábrelo en YouTube"* (`construirUrlWatch` en `lib/youtube.ts`, +3 pruebas). El segundo: cambiar el script de siembra no cambia los cursos ya creados —el enlace malo sigue guardado en la base de datos—, así que se agregó `scripts/corregir-videos.ts`, que cambia solo los enlaces rotos por los buenos comparando por id de YouTube (no por la cadena, para que dé igual el formato del enlace) y sin borrar cursos, progreso, entregas ni notas.

**Un error del script de siembra encontrado de paso:** la ruta de aprendizaje sobrevivía al borrado, de modo que al volver a sembrar quedaba apuntando a cursos que ya no existían, es decir, vacía. Ahora los cursos se reasocian a la ruta en cada siembra.

## OP09 — el rediseño

El docente compartió una captura de Platzi y pidió orientación: "no veo aun algo fresco y moderno, quiero que ya se empiece a ver profesional".

**El diagnóstico no fue que una decisión estuviera mal, sino que convivían tres sistemas visuales**, cada uno correcto por separado: la gamificación estilo Duolingo (04/09), el menú oscuro estilo Canvas (08/09) y el rediseño de Antigravity (noviembre). Medido en el código antes de tocar nada: **86 usos** de los cuatro colores `duo-*` encima del índigo de marca y del verde de éxito — seis acentos compitiendo—, **13 archivos** con degradados y **seis radios** distintos mezclados. La referencia que trajo no se ve profesional por tener más diseño, sino por tener menos: un solo acento, sin degradados ni sombras, dos niveles de tipografía y mucho aire; el color lo ponen las portadas de los cursos, no la interfaz.

**Antes de decidir, se le mostraron las dos bases.** En vez de describirlas, se armó la misma pantalla —el temario del estudiante— en versión oscura y en versión clara, con la misma disciplina aplicada, lado a lado. Eligió **oscura**, con una observación que quedó anotada: más adelante hay que darle el toque que identifique que es para niños.

**Lo que se hizo.** (1) El tema oscuro **ya existía completo en `app/globals.css` bajo `.dark` desde agosto y nunca se había aplicado**: ningún elemento llevaba esa clase, estaba escrito y muerto. `app/layout.tsx` se la pone al `<html>` y con eso se propaga a toda la plataforma sin tocar un solo componente. Se ajustaron sus tonos al mockup elegido, con tres cambios de fondo: el fondo baja a casi negro y la tarjeta sube (la separación la hace el tono, porque en oscuro las sombras no se ven), **el menú lateral pasa a ser más oscuro que el fondo** —antes era más claro, y eso lo habría disuelto ahora que todo es oscuro— y el índigo sube de luminosidad, porque el del tema claro sobre ese fondo no alcanza el contraste mínimo para texto. (2) Fuera el degradado de las **ocho cabeceras** de página. (3) **Se quitó el color por tipo de contenido**: los cinco tipos comparten chip neutro y el tipo lo dice el ícono. (4) **El verde queda solo para el logro.**

**El punto 4 salió de ver la plataforma ya en oscuro.** El docente mandó una captura y el problema saltaba: en esa pantalla había **ocho elementos verdes** —la insignia de 100 %, dos chulos, dos etiquetas "COMPLETADA", la barra de progreso, "Semana actual" y un ícono de la fila de datos—, así que el ojo iba a lo que ya estaba hecho y el único botón accionable quedaba en segundo plano. Preguntó cuál recomendaba. Se le propuso el término medio y lo aceptó: **el chulo se queda y se queda verde, pero apagado** (sigue leyéndose como logro sin competir), **"COMPLETADA" pasa a gris** (la señal ya la dio el chulo), **índigo para lo que sigue** y **el verde vivo reservado al premio** — la insignia de 100 %, el confeti y la racha. De ocho verdes a dos en esa pantalla, sin perder la señal de logro que a los estudiantes les motiva.

**`DESIGN.md` (nuevo, en la raíz junto al resto de la documentación ágil)** deja escrita la dirección: las cinco reglas, los tokens con su papel, la escala de tipografía y espacio, y **los costos del fondo oscuro anotados sin maquillar** — se lee peor con luz fuerte encima o en proyector, que es una situación real en un aula de colegio, y los pantallazos para la entrega impresa quedan pesados; si llega a molestar, el camino es terminar el tema claro y dejar elegir, no volver atrás. También deja escrito, para la pasada siguiente, **cómo NO se hace la capa "para niños"**: no con más colores en la interfaz, que es exactamente lo que había y lo que hacía ver la plataforma amateur, sino con imágenes (las portadas llevan el color), momentos de premio y forma/voz.

**Verificación:** `tsc --noEmit` y `eslint` limpios, 51 pruebas pasando. La página pública (`app/page.tsx`) y el login quedaron fuera a propósito: son piezas de presentación y ahí un degradado sí tiene sentido.

## La prueba en navegador y OP08

**Qué se validó.** El docente recorrió en navegador, por primera vez, parte de lo construido el 19 y el 20/11. Quedan **validadas**: crear una actividad con puntaje y fecha límite (US36); publicar un enlace y un bloque de código y editar los dos (US45); el recorrido completo del aula —temario, entrar a una lección, "Completar y continuar" hasta el 100 %, y "Reanudar clase" entrando directo a la lección pendiente— (US43); y responder una evaluación viendo el resultado al instante (US41). Quedan **validadas a medias**: crear la evaluación y cargarle preguntas, sin ver todavía la pantalla de resultados (US40); crear y publicar rutas, sin asociarse como estudiante ni ver el avance del camino (US44); y ver en "Mis notas" la calificación del quiz, sin una actividad ya calificada al lado (US46). **Siguen sin probarse**: entregar una actividad (US37), calificarla (US38), el panel de seguimiento (US39) y las tres pruebas de seguridad del bloque D.

**OP08 — las seis cosas que salieron de esa prueba.** Ninguna es una impresión; las seis son vacíos reales y se corrigieron el mismo día:

**1. "No hay botones de retroceso".** Las pantallas de actividad, evaluación y seguimiento sí tenían salida, pero como un enlace de texto chiquito ("← Volver al curso") que el docente no vio. Ahora son botones de verdad, de 44 px y con ícono, en esas tres y en la evaluación del estudiante.

**2. "Al cargar preguntas falta algún botón para confirmar y regresar al estado anterior".** El formulario se queda abierto a propósito —el tutor carga varias preguntas seguidas, decisión de US40— pero nada le decía que ya había terminado. Se agregó abajo una franja que dice cuántas preguntas lleva, le recuerda publicar la evaluación si sigue oculta, y ofrece "Listo, volver al curso".

**3. "No hay opción para quitar o eliminar actividades creadas, deberían poderse eliminar y confirmar para que no sea tan directo".** Era cierto para actividades y para evaluaciones: se podían crear pero no deshacer. Se agregaron `eliminarActividad` y `eliminarQuiz` con **doble confirmación** (el mismo patrón de quitar estudiantes de un curso, sin `confirm()` del navegador) y, en el segundo paso, **lo que se va a perder**: cuántas entregas o cuántos intentos de estudiantes. Esa cifra es la diferencia entre deshacer algo creado por error y borrar trabajo de un curso en marcha. La actividad borra sus entregas en una transacción y solo después sus archivos de Storage —inverso al patrón de subida de US09, por la misma razón: un archivo huérfano es desperdicio, un dato inconsistente es un error—; la evaluación borra de la hoja a la raíz (opciones, preguntas, intentos, quiz). De paso hubo que deshacer las filas de la lista, que eran un único `<Link>` envolviéndolo todo: un formulario dentro de un enlace no es HTML válido y cualquier clic habría navegado.

**4. "El tutor no tiene manera de ingresar e inscribir estudiantes de forma manual".** Sí la tiene desde US11 — pero vive al final de la página del curso, debajo del contenido, de los formularios de publicación, de las actividades y de las evaluaciones. En un curso con material hay que bajar mucho, así que en la práctica no existía. El docente confirmó que el problema era ese ("no encontré ese botón"). Se agregaron accesos directos en la cabecera del curso: Inscribir estudiantes, Seguimiento y Publicar material.

**5. "Al configurarlo debería establecerse un límite de intentos".** Campo `intentosMaximos` en `Quizzes` (migración `20261121040000`), **opcional**: `null` es sin límite, que es como se han comportado todas las evaluaciones hasta hoy, así que las ya publicadas no cambian de reglas a mitad de curso. El tope **se verifica en el servidor**, dentro de `responderQuiz`, no solo escondiendo el formulario: ocultar el botón no impide reenviar la petición a mano. Al estudiante se le dice cuántos intentos le quedan antes de empezar, y al agotarlos ve su mejor resultado en vez de un formulario que ya no puede enviar.

**6. "Debería quedar claro con qué profesor estoy inscrito".** El nombre del tutor salía en la tarjeta de "Mis cursos" pero no dentro del curso, que es donde el estudiante pasa el tiempo. Ahora aparece en la cabecera del temario.

**Verificación.** `tsc --noEmit` y `eslint` limpios sobre `app`, `components` y `lib` (queda la advertencia preexistente de `lib/supabase/storage.test.ts`). 6 pruebas nuevas en `lib/quiz-attempts.test.ts` (80 pasando en total de las que corren sin cliente de Prisma generado). **Se actualizó otra vez la prueba que fija la consulta exacta del curso del estudiante**, porque agregar el tutor cambia el `include` — es la tercera vez que esa prueba es la que avisa, y por eso se revisa en cada cambio de esa consulta.

**Pendiente:** aplicar la migración nueva con `npx prisma migrate deploy` + `npx prisma generate`, y terminar el recorrido: entregar una actividad, calificarla, mirar el seguimiento, asociarse a una ruta como estudiante y hacer las tres pruebas de seguridad del bloque D.

Actualización anterior — 2026-11-20 — **Épica El curso como recorrido (US43-US46): el curso deja de ser una lista larga y pasa a recorrerse lección por lección; aparecen las rutas de aprendizaje.**

La sesión empezó con un pedido concreto del docente: **"necesito que me crees al menos un curso de ejemplo con todos los recursos que existen en la plataforma hasta el momento"**. Se construyó y se le entregó `scripts/seed-curso-demo.ts` (siembra un curso con dos secciones —una disponible y una no—, contenido de los tres tipos, un contenido oculto, una actividad con fecha límite, un quiz publicado de tres preguntas, estudiantes inscritos y, con `--con-datos`, vistas, una entrega calificada y un intento de quiz, para que el panel de seguimiento no salga vacío; `--borrar` lo revierte todo sin tocar datos reales). Lo miró y dijo: **"lo que vi del curso que creaste es lo mismo que yo ya había subido para otro curso, realmente es muy parecido"**.

**El diagnóstico fue que tenía razón y que el script no era la respuesta.** Con tres tipos de contenido cualquier curso de la plataforma se ve igual, y la página del curso mostraba *todo* desplegado —cada video embebido, cada texto completo, cada lista de documentos— en una sola columna vertical: eso se lee como un artículo largo, no como un aula. Se le ofrecieron tres frentes y respondió **"realiza las 3 una detrás de otra"**.

**1. El curso como recorrido (US43).** La página del curso pasó a ser un **temario** (cabecera con conteos, tarjeta de "Continuar donde quedaste" que enlaza a la lección exacta, y las lecciones como filas compactas con visto-bueno verde), y cada lección tiene ahora su propia página con el temario lateral navegable, "Lección 3 de 12", el botón **"Completar y continuar"** —que marca y avanza en un solo gesto— y el enlace a la anterior. El criterio de "qué puede ver el estudiante" (US30) se extrajo a `lib/course-lessons.ts`, porque pasó de un lugar a tres y desalinearlos permitiría abrir por URL una lección que el temario esconde; por lo mismo, **el destino de "Completar y continuar" se calcula en el servidor** y no se recibe del formulario. En el panel del Estudiante, "Reanudar clase" ahora entra directo a la lección pendiente, y el avance de cada curso se cuenta solo sobre lecciones accesibles — antes el contenido de una sección cerrada inflaba el denominador y dejaba cursos en un porcentaje que no llegaba nunca a 100. Las URLs firmadas de documentos se generan solo para la lección abierta, no para todo el curso en cada carga. Se retiraron tres componentes que quedaron sin uso (`course-content-item`, `course-content-outline`, `mark-content-viewed-button`).

**2. Rutas de aprendizaje (US44).** Es la pieza que `Descripcion_del_Proyecto.md` prometía desde el primer día —*"los alumnos podrán asociarse a unas rutas de aprendizaje tipo lms"*— y que no existía ni como tabla. Migración `20261120040000_add_rutas_aprendizaje` con `rutas`, `ruta_cursos` y `ruta_usuarios`, y RLS en las tres. **Asociarse a una ruta inscribe al estudiante en sus cursos publicados** (`CourseUsers`, con `skipDuplicates`) en vez de inventar una segunda vía de permisos: así todo el control de acceso ya escrito sigue valiendo sin tocarlo, y quien ya estaba en uno de esos cursos conserva su avance, sus entregas y sus notas. Tres decisiones que no son obvias y que se tomaron pensando en el callejón sin salida que evitan: **al agregar un curso publicado a una ruta que ya tiene estudiantes, esos estudiantes quedan inscritos en él automáticamente** (si no, quien se asoció en octubre vería en noviembre un curso de su ruta al que no puede entrar); **quitar un curso de la ruta no desinscribe a nadie** (borraría su avance y sus entregas de ese curso); y **despublicar tampoco expulsa a nadie**, solo deja de ofrecer la ruta. El avance de la ruta **pesa por lecciones y no por cursos** (`lib/route-progress.ts`): si un curso tiene 20 lecciones y el siguiente 2, terminar el primero no puede valer lo mismo que el segundo. El Tutor arma la ruta y ve el avance de cada estudiante en el camino completo; el estudiante ve sus rutas y un botón que lo lleva a la lección exacta donde se quedó, aunque esté tres cursos más adelante.

**3. Dos tipos de contenido más (US45).** `ENLACE` (un recurso externo con ficha, dominio a la vista, que se abre en otra pestaña y con `rel="noreferrer"` para no filtrarle al destino desde dónde llegó un menor) y `CODIGO` (monoespaciado, sangría intacta —el cuerpo no se recorta con `trim()`— y scroll horizontal propio, porque partir una línea de código cambia lo que dice). El lenguaje del código se guarda en la primera línea de `Contents.contenido` con el prefijo `lenguaje:` en vez de agregar una columna que solo le serviría a un tipo. Los dos se pueden editar reusando los campos existentes, y **sus ramas van antes del bloque de DOCUMENTO en `editarContenido`**: ese bloque es el caso por defecto y, sin ellas, editar un enlace habría entrado por la lógica de archivos de Storage. Antes de agregarlos se unificó el cuerpo de todos los tipos en `components/content-body.tsx`: el mismo `switch` estaba repetido cuatro veces y tocar los cuatro era pedir que uno quedara distinto.

**4. Mis notas (US46).** El Tutor tenía su panel de seguimiento desde el 19/11; el estudiante no tenía dónde responder "¿cómo voy?". Pantalla `/estudiante/notas` con el promedio general, un bloque por curso y el detalle de cada calificación, incluido el comentario del profesor. Todo se normaliza a porcentaje antes de promediar (`lib/grades.ts`, el mismo razonamiento de US39 ahora en un módulo compartido y probado), se muestra además la escala 1.0–5.0 que es la que leen el estudiante y su familia, y **sin calificaciones el promedio es `null`, no 0** — mostrar un 0 % donde no hay nada calificado sería una mala noticia inventada.

**Verificación.** Mismo método: clon del repo público en la nube, `tsc --noEmit` comparado contra la base del día y `eslint` sobre todo `app`, `components` y `lib`. Al cerrar, cero errores de tipos fuera del ruido conocido y cero errores de lint (queda una advertencia preexistente en `lib/supabase/storage.test.ts`, de otro día). **32 pruebas unitarias nuevas** (`course-lessons` 12, `route-progress` 7, `code-content` 5, `grades` 8), y se actualizaron las dos pruebas de página del Estudiante que afirman la consulta exacta a Prisma — la lección de los CI rojos #29 y #30 del 19/11, que se cayeron justamente por no haberlas actualizado. La verificación encontró y corrigió **cinco problemas reales** antes de entregar: cuatro llamadas a los helpers genéricos donde TypeScript perdía el tipo del contenido de Prisma (se pasaron los parámetros de tipo explícitos, igual que el `Map` de `seguimiento/page.tsx` el 19/11), un `Set` sin tipo en tres páginas, y tres importaciones que quedaron sin uso al unificar `ContentBody`. **No se pudo generar el cliente de Prisma en el clon** (`binaries.prisma.sh` está bloqueado por el proxy del entorno), así que el ruido de tipos de enums sigue igual que siempre y las pruebas que dependen de `Rol`/`EstadoUsuario` solo corren en la máquina del docente — ahí hay que correr `npx vitest run` completo.

**Pendiente:** **ninguna de estas cuatro historias está validada en navegador real**, acumuladas ya con las seis de la épica anterior — es lo primero por hacer. Hay que aplicar las **tres migraciones nuevas** con `npx prisma migrate deploy` + `npx prisma generate` (nunca `migrate dev`, roto desde el 12/11, ver la entrada del 19/11). Siguen pendientes de antes: pasar `create-tutor-form.tsx` y `create-student-form.tsx` al patrón de ventana, y agregar `estudiantes.txt` y `.codex/` al `.gitignore`.

Actualización anterior — 2026-11-19 — **Épica Evaluación y calificación (US36-US41) y corrección de interfaz OP07: la plataforma deja de solo entregar contenido y pasa a evaluar.**

El docente abrió la sesión con una observación directa sobre el estado de la plataforma: **"hasta el momento no se me parece a un LMS, es muy básico"**, con una entrega académica cerca. Antes de proponer nada se revisó el modelo de datos real y se confirmó que la observación tenía una causa estructural, no estética: existían espacios, cursos, secciones, contenidos, documentos y registro de vistas, pero **ninguna entidad de actividad, entrega ni calificación** — el estudiante no tenía nada que presentar y el docente nada que revisar, que es justo la mitad del ciclo que promete `Descripcion_del_Proyecto.md`. Se le presentaron tres opciones (actividades con nota, quiz automático, panel de seguimiento) y respondió **"construye las 3"**. Se construyeron las tres en orden de impacto. No dio fecha de entrega; se asumió "la próxima semana" y se le dijo explícitamente.

**1. Actividades con entrega y calificación (US36, US37, US38).** Migración `20261119040000_add_actividades_entregas` (tablas `actividades` y `entregas`, con RLS activado en la misma migración). Server Actions `crearActividad`, `entregarActividad` y `calificarEntrega`, cada una con el patrón ya establecido: validación Zod, autorización server-side por rol y por propiedad del curso. Pantalla nueva de revisión por actividad (`/tutor/cursos/[courseId]/actividades/[actividadId]`) que muestra cada entrega con su texto y su archivo descargable (URL firmada, mismo criterio de US09/US16), el formulario de nota y retroalimentación, y **la lista de quienes no han entregado**. Del lado del Estudiante, las actividades aparecen en el curso con su estado (Pendiente / Entregada / la nota) y el comentario del profesor cuando ya está calificada. Decisiones: una sola entrega por estudiante (reemplaza la anterior y limpia la nota previa, porque esa nota era del trabajo anterior); no se bloquea entregar fuera de plazo, solo se marca, porque bloquear dejaría al estudiante sin forma de presentar; se aceptan imágenes además de PDF/Word, porque una foto del cuaderno es una forma normal de entregar en bachillerato; y **las entregas con archivo reutilizan el bucket privado `documentos` de US09 bajo `entregas/`**, así que no hubo que crear ningún bucket nuevo en Supabase.

**2. Panel de seguimiento (US39).** `/tutor/cursos/[courseId]/seguimiento`: una fila por estudiante con avance en lecciones, actividades entregadas, cuántas faltan por calificar y promedio. No necesitó ninguna tabla nueva — cruza `ContentViews` (US19) con `Entregas` en dos consultas para todo el curso, armando el cruce en memoria. **El promedio se calcula en porcentaje sobre el puntaje máximo de cada actividad**, no promediando notas en bruto (si una vale 5 y otra 100, el promedio directo no significa nada), y la tabla ordena primero a quien va más atrasado.

**3. Evaluaciones automáticas (US40, US41).** Migración `20261119050000_add_quizzes` (tablas `quizzes`, `preguntas_quiz`, `opciones_quiz`, `intentos_quiz`, con RLS). El Tutor crea el quiz, le carga preguntas de opción múltiple una tras otra y lo publica — nace oculto, y no se deja publicar sin preguntas. El Estudiante responde y ve su porcentaje al instante; se guardan todos los intentos (a diferencia de `Entregas`, que reemplaza) porque en un quiz repetir es parte del aprendizaje, y el Tutor ve el mejor resultado de cada uno. **La calificación se hace en el servidor** y las consultas de la pantalla del Estudiante traen de cada opción solo id y texto, nunca `esCorrecta`: si viajara al navegador, la hoja de respuestas quedaría escrita en el HTML de la página.

**4. Corrección de interfaz (OP07), a partir de dos reportes concretos del mismo día.** El docente mostró la página del curso con los tres formularios de material abiertos a la vez en tres columnas, y después una captura de las secciones donde el nombre de cada una salía dentro de una caja de texto editable siempre abierta — lo describió como **"un bucle sin sentido"**, y por ese mismo motivo había terminado creando dos secciones "Periodo 1" duplicadas: el formulario de crear se quedaba abajo con el texto escrito, sin ninguna señal de que la sección ya existía. El patrón de fondo era el mismo en toda la pantalla: **todo abierto a la vez**. Se construyó `components/ui/dialog.tsx` sobre Base UI (ventana en escritorio, pantalla completa en celular para no repetir el desborde corregido en `5b161b4`) y pasaron a ventana crear curso, publicar video/documento/texto y crear sección; las opciones de cada sección quedaron plegadas. De paso se extrajeron `components/ui/textarea.tsx` y `components/ui/select.tsx`, porque la misma cadena de clases estaba copiada a mano en varios formularios.

**Verificación.** Se mantuvo el método ya establecido: clonar el repo público en la nube, `npm install` y comparar `tsc --noEmit` contra la base antes/después, más `eslint` sobre cada archivo nuevo. **Hubo que quitar `xlsx` de `package.json` en el clon** porque `cdn.sheetjs.com` está bloqueado en el entorno de nube — queda anotado para la próxima vez. Al cerrar, el proyecto completo no tiene **ningún** error de tipos fuera del ruido ya conocido (`Rol`/`EstadoUsuario`/`TipoContenido` sin cliente de Prisma generado, `any` implícito en los `.map()`, y `xlsx` por lo anterior) y `eslint` sale limpio. **La verificación encontró tres errores reales que se corrigieron antes de entregar nada:** un `File` que TypeScript no estrechaba donde el código lo daba por hecho (`submit-activity.ts`), un `Map` sin tipo explícito que rompía la operación aritmética del promedio (`seguimiento/page.tsx`), y un `ref` tocado durante el render en el formulario de preguntas, que React prohíbe y eslint marca como error (`add-question-form.tsx`) — este último se resolvió quitando el reset manual, ya que React limpia solo los campos no controlados al terminar una acción de formulario.

**Hallazgo aparte, importante para el futuro: `npx prisma migrate dev` está roto en este proyecto desde el 12/11/2026.** Al intentar aplicar la primera migración falló con P3006/P1014: la migración `20261112200000_rls_espacios_secciones` termina con `ALTER TABLE "public"."_prisma_migrations" ENABLE ROW LEVEL SECURITY`, y `migrate dev` valida reproduciendo **todas** las migraciones en una base de datos sombra temporal, donde esa tabla todavía no existe cuando le toca el turno a esa línea. Contra la base real funciona bien; lo que quedó roto es `migrate dev`, y nadie lo notó porque no se había vuelto a migrar desde entonces. **Se resolvió usando `npx prisma migrate deploy` + `npx prisma generate`**, que no usan base sombra — las dos migraciones de esta sesión se aplicaron así, confirmado por el docente. Arreglar la migración vieja implica tocar una ya aplicada (Prisma guarda su checksum), así que queda pendiente aparte.

**Pendiente:** **ninguna de las seis historias nuevas ni OP07 está validada en navegador real** — es lo primero por hacer, con el recorrido crear actividad → entregar como estudiante → calificar → crear quiz → responderlo → mirar el seguimiento. El patrón de ventana modal de OP07 quedó completado el 26/11/2026 también en `create-tutor-form.tsx` y `create-student-form.tsx`, con lo cual todos los formularios de creación del sistema siguen la misma regla de diseño. Los dos commits (`c6f5593` interfaz, `98d1ea3` evaluación) se hicieron sobre la rama `antigravity/siguiente-fase` y se fusionaron a `main` el 20/11/2026 (fast-forward). Quedan sin rastrear a propósito `estudiantes.txt` (datos de estudiantes menores de edad, y el repositorio es público) y `.codex/` — pendiente agregarlos al `.gitignore`.

**Nota de entorno de esta sesión:** la sesión abrió conectada a la copia vieja del repositorio en Dropbox, 60 commits atrás, y se perdieron varios intercambios averiguándolo. **La carpeta de trabajo real es `C:\Users\Usuario\Desktop\proyecto-lms`**; la de Dropbox quedó abandonada desde agosto porque Dropbox sincronizaba mientras git escribía y dejaba bloqueado `.git/index.lock`. Además, el intérprete de comandos del puente se trabó a mitad de sesión y no volvió — los archivos se siguieron entregando sin problema con `device_commit_files`, pero todos los comandos de git hubo que dárselos escritos al docente.

Actualización anterior — 2026-11-17 — **Rediseño de Admin y Superadmin (rama `claude/rediseno-admin`, a partir del trabajo de Antigravity en `antigravity/rediseno`), mientras Antigravity no tiene créditos.**

Acuerdo con el docente: Antigravity diseña y Claude verifica y, mientras Antigravity no tenga créditos, continúa el rediseño con las mismas reglas (sin `asChild`, tokens del tema, controles táctiles de 44 px, sin funciones prometidas que no existan).
- **Verificado antes de continuar** (commits de Antigravity `69d7a3b`, `b53321f`, `28e4a9e`): tipos, lint, 802 pruebas (el doble porque vitest lee también `.claude/worktrees`) y build correctos; los controles de acceso de la página de curso del Estudiante y de los paneles del Tutor se conservan (solo se borraron comentarios que explicaban por qué "Asignar estudiantes" lista estudiantes de toda la plataforma — decisión conocida, ver US24).
- **Nuevo:** `components/page-header.tsx` (título, descripción e insignia) y `components/data-table.tsx` (`DataTable`, `Th`, `Td`: contenedor con desplazamiento horizontal y ancho mínimo).
- **Rediseñado, sin tocar guardas ni consultas:** `/admin` (banner, tarjetas con icono, herramientas), `/admin/tutores`, `/admin/usuarios` (filtros de 44 px en táctil, rol como insignia) y `/superadmin` (estado con etiqueta legible, "Sin administrador" en gris).
- **Verificación:** tsc 0 errores, eslint 0 errores, vitest 401/401, `next build --webpack` correcto; 0 colores fijos y 0 `asChild` en lo nuevo. **Sin verificar en pantalla:** estas cuatro páginas (el panel del navegador no tenía sesión).
- **Verificado en pantalla con una página de demostración temporal (ya borrada)** que reúne el panel y la tabla de usuarios con datos de ejemplo (el panel del navegador no tuvo sesión de Administrador): escritorio y 375 px. Ajustes que salieron de ahí: `py-0` en las tarjetas de indicadores (sumaban 24 px de relleno propio del `Card`: 198 → 134 px de alto), ancho mínimo de 10 rem en la columna de nombre, y filtros de rol de 44 px en táctil.
- **Error real corregido, anterior a esta rama (desde el paquete 2):** en celular, las páginas dentro de `AppShell` se salían por la derecha (título cortado, solo 3 de 5 tarjetas visibles). Causa: el contenedor de contenido era `flex flex-col` y las páginas usan `<main className="mx-auto max-w-...">`; un hijo con `mx-auto` en una columna flex no se estira y toma el ancho mínimo de su contenido (el de la tabla, ~700 px). Se quitó `flex flex-col` de ese contenedor en `components/app-shell.tsx`. Con la corrección, a 375 px: la página no desborda, la tabla se desplaza (325 de 752 px visibles), botones de 44 px. El paquete 2 no lo detectó porque su demostración no usaba `mx-auto`.
- **Preparación de la fusión a `main` (2026-11-17):** `main` (`d0a6b0c`) es ancestro de `claude/rediseno-admin`, así que entra por avance rápido (8 commits, 23 archivos, sin conflictos). Se repusieron comentarios de decisión que el rediseño de Antigravity había borrado: por qué "Asignar estudiantes" lista estudiantes de toda la plataforma a propósito (US26), el alcance por espacio de `/tutor/estudiantes` (US24), el marcado manual de contenido visto (US19) y la guarda del panel del Tutor (US18). Quedan sin reponer, por ser solo descriptivos, los comentarios sobre secciones plegables (US30) y el resumen de avance (US31). **Regla para quien rediseñe:** no borrar comentarios que expliquen un permiso, un alcance por espacio o una decisión de diseño. Verificación final: tsc 0 errores, eslint 0 errores, 401 pruebas, build correcto, 0 vulnerabilidades en producción.
- **Observado en el login de Antigravity (no corregido):** en la columna izquierda, el rótulo "Campus Virtual de Aprendizaje" y la insignia "Espacio de Formación y Aprendizaje" se ven con poco contraste sobre el degradado.


Actualización anterior — 2026-11-12 — **Interfaz, paquete 3 (parcial): botón de cerrar sesión legible, rol y estado con texto legible, panel de Administrador con iconos y accesos rápidos.**

- `components/logout-button.tsx`: usa los colores del menú oscuro (antes casi blanco sobre blanco, y un cuadro vacío con el menú colapsado). Verificado en pantalla.
- `lib/etiquetas.ts` (nuevo): "Estudiante"/"Activo"/"Desactivado" en vez de "ESTUDIANTE"/"ACTIVO"/"INACTIVO" en las tablas de usuarios, tutores y estudiantes; el rol de `/admin/usuarios` pasa a insignia. Columna de correo con ancho mínimo (se partía letra por letra). Verificado en pantalla como Administrador.
- Panel de Administrador: iconos en las cinco tarjetas y accesos rápidos como botones (igual que el de Tutor, que también estrena los botones; **ese no se vio en pantalla**).

**Verificación:** vitest 401/401, eslint 0 errores, build correcto. **Sin revisar en pantalla:** paneles y detalle de curso de Tutor y de Estudiante (solo se inició sesión como Administrador), y el flujo de US34 con un Excel real. **Pendiente del paquete 3:** pulido de las vistas de Tutor y Estudiante.


Actualización anterior — 2026-11-12 — **Interfaz, paquete 2 (celular): el menú lateral ya no arranca abierto sobre el contenido, controles táctiles de 44 px y tablas con desplazamiento horizontal.**

- **Error real corregido — menú abierto en celular.** `AppShell` tenía un solo estado (`abierto`, iniciado en `true`) para escritorio y celular, así que en un teléfono el menú aparecía desplegado ENCIMA del contenido al cargar cada página — y como cada página monta su propio `AppShell`, **reaparecía abierto en cada navegación**. Ahora son dos estados: `expandido` (escritorio, arranca expandido como siempre) y `movilAbierto` (celular, arranca cerrado y se cierra solo al navegar). El botón de hamburguesa decide cuál alternar según el ancho de la ventana; su etiqueta accesible pasó a "Mostrar u ocultar el menú".
- **Zonas de toque.** Nueva variante de Tailwind `touch:` en `app/globals.css` (pantallas `pointer: coarse` o ventanas de menos de 640 px). `Button`: default 44 px, lg 48, sm 40, xs 36 (iconos igual). Los `<input>`, `<select>` y `<textarea>` sueltos (unos 20 formularios) y el componente `Input` suben a 44 px con una regla global de `min-height`, sin editar cada archivo; los checkbox a 20 px y sus filas a ~40 px; enlaces del menú 44 px. En escritorio nada cambia.
- **Tablas.** Las de Admin (usuarios, tutores), Tutor (estudiantes), Superadmin y la carga masiva (resumen y vista previa) usaban `overflow-hidden`, que cortaba columnas en pantallas angostas; ahora tienen `overflow-x-auto` y un ancho mínimo, así que se desplazan en vez de aplastarse.

**Verificación:** `vitest run` 401/401, `eslint` 0 errores, `next build --webpack` correcto. Con una página de demostración temporal (ya borrada) en 375 px: menú cerrado al cargar, se abre con su fondo oscurecido; botones 44/40/36 px, icono 44×44, campos y selector 44 px, casilla 20 px, enlaces del menú 44 px; la página no desborda y la tabla se desplaza (341 de 576 px). En escritorio: menú expandido al cargar, se colapsa a riel con un clic y los controles siguen en su tamaño compacto. **No verificado:** las pantallas reales con sesión iniciada (Tutor, Admin, Estudiante) ni el modo táctil real (el emulador usa clics de ratón; `pointer: coarse` se comprobó solo por el ancho).

**Detectado y dejado para el paquete 3:** el botón "Cerrar sesión" sobre el menú oscuro se ve casi blanco (variante `outline`) y, con el menú colapsado, queda como un cuadro blanco sin icono visible.


Actualización anterior — 2026-11-12 — **Interfaz, paquete 1 (base visual y estados): raíz sin plantilla, pantallas de no encontrada / error / carga, y colores fijos pasados al tema.**

Tras la revisión general de interfaz de hoy (pedido del docente: "se ve poco profesional"), se hizo el primer paquete de tres:
- **Página raíz `/`:** era la plantilla de ejemplo de Next.js (logo, "Templates", "Deploy"). Ahora redirige a `/dashboard`, que manda a cada rol a su panel; sin sesión, el middleware lleva a `/login`. Se borró `public/` (los cinco SVG de la plantilla, ya sin uso).
- **Pantallas de estado nuevas:** `app/not-found.tsx` (404 con salida al inicio), `app/error.tsx` (error inesperado con "Intentar de nuevo"; no muestra `error.message` al usuario), `app/global-error.tsx` (si falla el layout raíz) y `app/loading.tsx` (indicador de carga que respeta `prefers-reduced-motion`). Las tres primeras comparten `components/status-screen.tsx`, con el mismo fondo y rótulo que el login. En esta versión de Next.js el reintento se llama `retry`, no `reset` (ver `node_modules/next/dist/docs`).
- **Colores al tema:** 55 usos de colores fijos de Tailwind en 25 archivos pasaron a tokens: `text-red-600` → `text-destructive`; verdes de éxito → tres tokens nuevos (`--success`, `--success-soft`, `--success-border`, con versión oscura en `app/globals.css`); `text-gray-500` → `text-muted-foreground`; `text-blue-600` → `text-primary`. Los estados de curso de `lib/course-status.ts` (y su prueba) ahora usan los mismos tokens. Se dejó el ámbar de "Borrador" y del progreso, que es semántico (advertencia).

**Verificación:** `vitest run` 401/401; `eslint` 0 errores; `next build --webpack` correcto. En pantalla (escritorio y 375 px, sin desborde): la página 404 se ve y responde con código 404 y enlace a `/dashboard`, y `/` redirige a `/login`. **No verificado en pantalla:** `error.tsx`, `global-error.tsx`, `loading.tsx`, el modo oscuro y los mensajes de éxito/error de los formularios (están detrás del inicio de sesión).

**Siguen pendientes los paquetes 2 (celular: controles de 44 px y tablas que no se corten) y 3 (pulido de los paneles de Tutor, Admin y Estudiante).**


Actualización anterior — 2026-11-12 — **Revisión de seguridad: se corrigen tres problemas graves (tablas abiertas a internet, contraseñas de scripts en el repositorio público y Next.js con vulnerabilidad crítica). Base de datos migrada a una cuenta nueva de Supabase.**

**Corregido:**
- **RLS en `espacios`, `secciones` y `_prisma_migrations`** (migración `20261112200000_rls_espacios_secciones`, ya aplicada en el proyecto nuevo). Esas tablas se crearon después de la migración que activó RLS y se podían leer y modificar desde internet con la clave pública. Verificado: la clave pública ahora ve 0 filas en las nueve tablas. La aplicación no se ve afectada (usa Prisma y service_role).
- **Scripts sin contraseñas en el código.** `seed-admin.ts`, `seed-superadmin.ts` y `test-sync-user.ts` ya no traen correo ni contraseña escritos; exigen variables de entorno (`ADMIN_EMAIL`/`ADMIN_PASSWORD`, `SUPERADMIN_EMAIL`/`SUPERADMIN_PASSWORD`, `TEST_USER_EMAIL`/`TEST_USER_PASSWORD`) y se niegan a correr sin ellas. Se quitó de este archivo el nombre completo de dos estudiantes. **Sigue en el historial de git** (commits anteriores): el código de los scripts y esos nombres siguen visibles allí.
- **Dependencias:** Next.js 16.3.2 → 16.4.6 (vulnerabilidad crítica); `eslint-config-next` igual; `shadcn` pasa a dependencia de desarrollo; `npm audit fix` aplicado. Vulnerabilidades de producción: de 26 (2 críticas, 15 altas) a **0**, en dos pasos: (1) `xlsx` 0.18.5 → 0.20.3, que corrige la contaminación de prototipos y el ReDoS; esa versión ya no se publica en npm, así que se instala desde la distribución oficial de SheetJS (`https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz`) con su huella de integridad fijada en `package-lock.json`; (2) el defecto de `prisma` venía de `deepmerge-ts` 7 dentro del CLI (`@prisma/config`), y se resolvió con un `overrides` de `deepmerge-ts` a ^8.0.2 en `package.json` en vez de saltar a Prisma 7 — `prisma generate`, `validate` y `migrate status` siguen funcionando. Quedan 12 avisos de gravedad baja/moderada, todos de herramientas de desarrollo (`typescript-eslint`, `shadcn`, `minimatch`, `ts-morph`), sin efecto en la aplicación en funcionamiento. Si algún día se actualiza Prisma a una versión que ya traiga `deepmerge-ts` 8, el `overrides` se puede quitar.

**Pendiente — te toca a ti:** cambiar la contraseña de la cuenta de administrador de prueba que usaba `seed-admin.ts` (estuvo publicada), y decidir si el repositorio pasa a privado.

**Pendiente — hallazgos medios sin corregir:** cuenta desactivada sigue activa hasta que expire su token en páginas y acciones que no pasan por `/dashboard`; registro público de Supabase Auth activado (desactivar en el panel); un Tutor puede resetear contraseña y correo de un estudiante compartido con otro docente; "Asignar estudiantes" lista estudiantes de toda la plataforma; archivos validados solo por el tipo que declara el navegador; sin cabeceras de seguridad en `next.config.ts`; un estudiante inscrito puede abrir un curso en Borrador/Archivado; `xlsx` sin parche; `middleware.ts` en desuso (renombrar a `proxy`).

**Verificación:** `vitest run`: 401/401. `eslint`: 0 errores. `next build --webpack`: compila y pasa TypeScript.


Actualización anterior — 2026-11-12 — **US34 implementada (la carga masiva marca a los estudiantes que ya existen y permite matricularlos), y se corrigen dos pruebas unitarias desactualizadas. Pendiente de probar en navegador.**

**US34 — qué cambió:**
- `lib/actions/bulk-import-students.ts`: `previsualizarCargaEstudiantes` ahora devuelve `existentes`, las claves (nombre+apellido, sin espacios sobrantes ni distinción de mayúsculas — `lib/clave-estudiante.ts`, archivo nuevo) de las filas del archivo que coinciden con un estudiante ya registrado. Se consulta una sola vez el nombre y apellido de los estudiantes y se cruza en memoria; al cliente solo viajan las coincidencias con su propio archivo, nunca el listado de la plataforma. `confirmarCargaEstudiantes` ya no omite siempre al duplicado: si el Tutor eligió un curso propio, el estudiante existente se matricula en él con su cuenta de siempre (se consulta antes si ya estaba inscrito, para no chocar con la restricción única de `CourseUsers` y para informarlo tal cual); sin curso, o si lo sube un Administrador, la fila se omite como antes. Un existente con `estado` distinto de `ACTIVO` no se matricula y queda en omitidos con ese motivo (mismo criterio que la corrección de US20 del 17/09). El resultado trae un campo nuevo, `existentesMatriculados` (con `yaInscrito` por estudiante). Si la inscripción falla, los existentes se informan como omitidos para asignarlos a mano.
- `components/bulk-import-students-form.tsx`: cada fila existente se muestra con fondo e insignia "Ya existe"; un aviso arriba de la lista dice cuántos son y qué pasará según haya o no curso elegido; el botón de confirmar separa cuántos se crean y cuántos existentes se matriculan; el resumen final lista aparte a los existentes. La marca se recalcula con el texto actual de la fila, así que desaparece si el Tutor corrige el nombre a uno distinto.
- `lib/group-color.ts`: nuevo `COLOR_ESTUDIANTE_EXISTENTE` (fucsia), a propósito fuera de la paleta de grupos y de los colores con significado propio, y aplicado como fondo de fila — no como línea a la izquierda — para no confundirse con el color de grado.

**Límite conocido, sin cambios:** la coincidencia sigue siendo por nombre y apellido, con las fallas ya documentadas (acentos, "Apellidos, Nombres" invertido). Eso es lo que resolvería US35 (documento de identidad), todavía sin construir.

**Pruebas corregidas (no eran fallas del código de la aplicación):** la suite completa, que no se había podido correr entera desde el 17/09, daba 394 de 396. `app/tutor/estudiantes/page.test.ts` no simulaba la consulta de cursos que la página hace desde US29; `lib/actions/mark-current-section.test.ts` afirmaba que `update` no se llamaba, cuando la transacción en forma de arreglo sí lo invoca — ahora verifica las dos operaciones con sus argumentos.

**Verificación:** `vitest run` completo: 401 de 401 (5 pruebas nuevas de US34). `eslint` limpio en los archivos tocados. `tsc --noEmit` solo reporta `LayoutProps` en `app/layout.tsx`, un tipo que genera Next.js al compilar y que no existe en esta copia de trabajo — no viene de este cambio.

**Pendiente:**
- Probar US34 en navegador real: no se pudo porque `prisma migrate status` falló con `tenant/user postgres.… not found` — la base de datos de Supabase rechazó la conexión (posiblemente el proyecto está pausado por inactividad). Por lo mismo sigue sin confirmarse que la migración de `grado` esté aplicada.
- Siguen abiertos del 20-22/09: qué no convenció al docente de "agregar y quitar estudiantes" (US11) y si el formulario manual (US06) debe avisar de duplicados por nombre y apellido.


Actualización anterior — 2026-09-23 — **Conversación sobre comercialización del producto: gestión de estudiantes retirados/cambiados de colegio, y modelo de cuenta compartida vs duplicada entre docentes. Se propone US34.**

Pensando en comercializar la plataforma para instituciones educativas, el docente planteó varios escenarios hipotéticos, sin pedir cambios de código todavía:

- **Estudiante que termina el año o se cambia de colegio:** se le explicó la diferencia entre los dos casos ya resueltos — "termina el año" es desinscribir de un curso puntual (ampliación de US11 del 16-17/09), "se cambia de colegio para siempre" es desactivar la cuenta (US20, ya decidido el 17/09 y solo para Administrador) — y que hoy no existe ningún borrado real de estudiante expuesto en la aplicación, a propósito, por el modelo de cuenta compartida (US26).
- **Cuenta compartida vs duplicada por Tutor:** se confirmó que compartida (una cuenta por estudiante real) es más conveniente en código y recursos — evita duplicar contraseñas para menores (ver OP01), unifica el progreso (US19) y escala con personas reales, no con personas × tutores. Se le señaló también el matiz real para comercializar a varias instituciones: hoy lo compartido es **a nivel de toda la plataforma**, no solo dentro de un mismo colegio — el selector de "Asignar estudiantes" ya tiene documentada una fuga pendiente (nota de US24 en `Backlog.md`) que muestra nombre/correo de estudiantes de otras instituciones sin relación. Se recomendó no duplicar por Tutor, pero sí acotar esa visibilidad a nivel de institución antes de vender a más de un colegio.
- **US34 (propuesta):** que en la vista previa de la carga masiva (US29), un estudiante que ya existe en la plataforma se marque con un color/insignia distintivo en vez de omitirse en silencio, permitiendo igual matricularlo en el curso de esa carga sin duplicar su cuenta. Se agregó a `Backlog.md` ("Propuesto / por planificar"), sin construir todavía.

- **US35 (propuesta, misma conversación):** el docente preguntó si crear estudiantes por correo (en vez de documento de identidad, con opción de cambiarlo después) es mejor o no. Se le explicó que no son intercambiables: el correo es el identificador de **login** (obligatorio porque lo exige Supabase Auth, ya editable vía US22) y no se puede reemplazar sin terminar generando igual un correo interno por debajo; el documento de identidad sería mejor como clave de **deduplicación**, más confiable que el cruce actual por nombre (US29 criterio 8), que ya tiene fallas documentadas. Se agregó **US35** a `Backlog.md` para agregar `documentoIdentidad` como campo aparte, único y opcional, sin reemplazar el correo — con la nota de que es un dato sensible de un menor y debe tratarse con cuidado (no exponerlo en URLs ni pantallas de uso general).

Nada de esto se implementó — es exploración de producto para retomar más adelante. Sin cambios de código en esta entrada.


Actualización anterior — 2026-09-22 — **Se borran definitivamente los 110 estudiantes de prueba cargados por Excel/PDF sin ninguna actividad real; el listado queda solo con cuentas reales.**

El docente pidió dejar el listado de estudiantes "en blanco", borrando a los cargados mediante el archivo de Excel de prueba. Se creó `scripts/borrar-carga-excel.ts`, con un criterio más directo y confiable que el del script anterior (`borrar-listado-1.ts`, que cruzaba nombres contra un archivo específico): identifica en la base de datos, sin depender de ningún Excel, a **todo** estudiante con `rol = ESTUDIANTE` y email terminado en `@estudiantes-lms.local` — ese dominio solo lo genera automáticamente la carga masiva (US29, `lib/auth/generar-email-interno.ts`); un estudiante creado a mano (US06) siempre tiene un email real escrito por el Tutor/Administrador. Mismo patrón de seguridad que el script anterior: dry run por defecto, separa a quien tenga inscripciones o vistas de contenido reales y no lo toca salvo `--forzar-todos`, y solo borra con `--confirmar` explícito (borra `CourseUsers`/`ContentViews`, la cuenta de Supabase Auth y por último la fila de `Users`).

El docente corrió el dry run: 110 estudiantes sin ninguna actividad (de un total con ese dominio de email un poco mayor, con 2 casos aparte que sí tienen inscripción real — los mismos que ya se habían identificado antes). Confirmó borrar solo esos 110, dejando intactos a los 2 con actividad real (sin `--forzar-todos`). Corrido con `--confirmar` en su máquina: **"Listo: 110 estudiantes borrados definitivamente (Users + Supabase Auth)."**

Con esto, el listado de estudiantes queda con las 2 cuentas de prueba manuales de siempre (Ana Perez, carlos andres gaviria) más los 2 estudiantes reales que sí llegaron a inscribirse — ya no quedan cuentas sueltas de la carga de prueba.

**Pendiente:** sigue sin explicarse la baja de 184 a 115 estudiantes documentada el 19/09 (69 registros que desaparecieron antes de que se ejecutara cualquier script de esta sesión) — con este borrado adicional de 110 ya no es posible reconstruir esa diferencia desde los datos actuales; si el docente recuerda haber hecho algo manual en esos días, conviene anotarlo aquí para cerrar el tema. Siguen abiertos también: qué no lo convenció de "agregar y quitar estudiantes" (US11) y si el formulario manual de crear estudiante (US06) debe validar duplicados por nombre/apellido igual que la carga masiva.


Actualización anterior — 2026-09-21 — **Se propone US33: personalización del perfil de Tutor (reseña, foto y colores).**

El docente pidió, como tarea a futuro, que cada Tutor pueda personalizar su rol: una reseña breve, una foto de perfil (en un formato común) y algunos colores que se reflejen en su página. Hoy `Users` no tiene ningún campo para esto (ni foto, ni reseña, ni color) — se agregó **US33** a `Backlog.md` ("Propuesto / por planificar"), sin construir todavía. Queda para retomar la conversación mañana.


Actualización anterior — 2026-09-20 — **Se precisa cómo se maneja hoy la creación de un estudiante por distintos docentes: la carga masiva sí detecta duplicados por nombre y apellido, el formulario manual no.**

El docente preguntó explícitamente qué pasa si un estudiante ya existe (creado por un Tutor) y otro Tutor distinto intenta crear "su" perfil de nuevo: si le avisa, si queda duplicado, o si cada curso necesita su propia carga de estudiantes. Se revisó el código real de las dos vías de creación:
- **Carga masiva (US29, `lib/actions/bulk-import-students.ts`):** antes de crear cada fila, busca en **toda la plataforma** (sin filtrar por espacio) un estudiante con el mismo nombre y apellido (sin distinguir mayúsculas); si existe, omite la fila (no crea cuenta nueva) y lo informa en el resumen ("Ya existe un estudiante con este nombre y apellido"). No inscribe automáticamente al estudiante ya existente en el curso nuevo — solo evita el duplicado.
- **Formulario manual "Crear estudiante" (US06, `lib/actions/create-student.ts`):** no verifica nombre ni apellido en absoluto. Lo único que impide un duplicado real es que el email es único en la base de datos (`Users.email @unique`); como el email de un estudiante cargado masivamente es uno interno autogenerado, un segundo Tutor que no lo conozca y use cualquier otro correo **sí crearía una cuenta duplicada del mismo alumno, sin ningún aviso**. Si por coincidencia usara el mismo email, Supabase Auth rechaza la creación pero el Tutor solo ve un error genérico ("No se pudo crear el estudiante. Intenta de nuevo."), sin que se le diga que es porque ya existe.
- **Para inscribir a un curso a un estudiante que ya existe (creado por otro docente):** no hace falta crearlo ni cargar ningún listado nuevo — como el estudiante es una cuenta única y global (US26), cualquier Tutor lo busca y lo asigna directamente desde "Asignar estudiantes" (US11), donde el selector muestra a todos los estudiantes de la plataforma.

**Pendiente:** el docente dijo que lo piensa y decide mañana si quiere que el formulario manual (US06) tenga la misma verificación de duplicado por nombre+apellido que ya tiene la carga masiva (mostrando el estudiante existente en vez de un error genérico) — no se creó ninguna historia nueva en `Backlog.md` todavía, queda solo documentado aquí para no perder el análisis.


Actualización anterior — 2026-09-19 — **Se descarta `listado_1.xls` como origen de los estudiantes cargados actualmente; se detecta una baja sin explicar de 184 a 115 estudiantes; se propone US32 (inventario de Grupos).**

El docente corrió `scripts/borrar-listado-1.ts` en modo simulación: de los 229 nombres de `listado_1.xls`, solo 2 coinciden con estudiantes reales en la plataforma, y ambos tienen inscripción real (no se borrarían sin `--forzar-todos`). Esto confirma la sospecha ya anotada: `listado_1.xls` nunca llegó a guardarse como carga masiva (por el encabezado con doble espacio que en su momento no se reconocía) — no es la fuente de los estudiantes de prueba que el docente quiere limpiar.

El docente volvió a correr `scripts/listar-estudiantes.ts` y el nuevo total es **115 estudiantes**, frente a los 184 documentados el 18/09 — una baja de 69 registros sin que se haya ejecutado ningún `--confirmar` desde ningún script de esta sesión. El grupo que ya no aparece es el que tenía una marca de tiempo distinta (creado entre las 10:57 y 11:09 del 16/09); el grupo que sí sigue (113 registros, creados entre las 03:06 y 03:10 del 16/09) se cruzó contra los nombres reales de ambos archivos usando la misma lógica de `dividirNombreApellido`/`normalizarTexto`, y resultó ser, casi en su totalidad (111 de 113, más 2 compartidos con `listado_1.xls`), del archivo **`listado_2.xls`** — no de `listado_1.xls`. Se le preguntó al docente qué pasó con los 69 registros que ya no están (si los borró él manualmente u otra causa) — sigue sin respuesta, pendiente de aclarar antes de tocar el grupo de 113 restantes.

**US32 (inventario de Grupos):** a partir de una captura de otro LMS que el docente compartió (pantalla de gestión de estudiantes con pestañas Estudiantes/Profesores/Grupos/Clases y carga manual/CSV/Excel/PDF), se conversó qué implicaría un inventario de Grupos propio en esta plataforma. Revisando el código real se confirmó que `grado` hoy es solo un campo de texto libre en `Users`, sin listado ni gestión propia, y que los 113 estudiantes actuales tienen `grado` vacío porque la persistencia de ese campo (`lib/actions/bulk-import-students.ts`) se agregó el 16/09/2026 después de esa carga — no es un error nuevo, solo un dato pendiente de completarse en una carga futura. El docente pidió dejarlo anotado: se agregó **US32** a `Backlog.md` (sección "Propuesto / por planificar"), sin construir todavía.

**Pendiente:**
- Confirmar con el docente qué pasó con los 69 estudiantes que ya no aparecen, antes de decidir qué hacer con los 113 restantes de `listado_2.xls`.
- Una vez aclarado eso, identificar con el docente cuáles de esos 113 son realmente "primer ejemplo" a borrar y con qué criterio (solo los de 0 actividad, o todos).
- US32 (inventario de Grupos) queda sin estimar ni priorizar, a la espera de que el docente decida si entra en un próximo sprint.
- Sigue pendiente correr `npx vitest run` completo (documentado el 17/09) y que el docente detalle qué no lo convenció de "agregar y quitar estudiantes" (documentado el 18/09).


Actualización anterior — 2026-09-18 — **Script listo para borrar definitivamente a los estudiantes del primer listado de prueba de carga masiva (`listado_1.xls`); pendiente que el docente lo corra.**

El docente subió `listado_1.xls` (archivo real del sistema SAE del colegio, 8 grupos, 229 estudiantes) para identificar cuáles quedaron en la plataforma desde su primera prueba de la carga masiva (US29) y ya no necesita, confirmando explícitamente: "bórralos todos, estos archivos los puedo reemplazar en cualquier momento" — sin importar que 71 de esos 229 nombres también aparezcan en un listado posterior (`listado_2.xls`, 182 estudiantes, con anotaciones de "ALERTA").

**Se creó `scripts/borrar-listado-1.ts`** (no se pudo consultar la base de datos real desde el puente a la máquina del docente por falta de salida de red — el motor de Prisma tampoco corre ahí por estar compilado para Windows — así que el cruce se hizo trayendo el Excel a esta sesión, parseándolo con la misma lógica de `dividirNombreApellido`/`normalizarTexto` de `lib/parse-student-file.ts`, y embebiendo los 229 nombres ya normalizados en el script para que el propio docente lo corra donde sí hay acceso real). El script:
- Por defecto solo simula (dry run): muestra cuántas coincidencias encontró y la lista completa, sin borrar nada.
- Separa aparte a cualquier coincidencia que tenga inscripciones o vistas de contenido reales (actividad real) y NO la borra salvo que se pase `--forzar-todos` — última red de seguridad ante un posible falso positivo en el cruce de nombres.
- Al confirmar con `--confirmar`, borra tanto la fila en `Users` como la cuenta correspondiente en Supabase Auth (`supabaseAdmin.auth.admin.deleteUser`), y de paso cualquier `CourseUsers`/`ContentViews` asociado (no debería haber, ya que se espera que sean cuentas sin uso).

**Pendiente:** el docente va a correr el script (primero sin `--confirmar` para revisar la lista, y compartirla antes de confirmar) — quedó para mañana, hoy se deja así. Sin cambios de código de producción en esta entrada, solo el script de limpieza puntual.


Actualización anterior — 2026-09-18 — **El docente marca "agregar y quitar estudiantes de un curso" para revisión posterior: no quedó conforme con el resultado actual.**

Sin más detalle todavía sobre qué específicamente no lo convence, el docente indicó explícitamente que este punto debe revisarse más adelante. Queda documentado para no perderlo. Las funciones ya construidas hasta ahora (asignar estudiantes por curso agrupado por grado, US11; quitar/desinscribir estudiantes de un curso con doble confirmación) siguen probadas y en pie por ahora — es un llamado a revisar la experiencia/resultado, no una falla puntual reportada.

**Pendiente:** que el docente detalle qué no lo satisface de "agregar y quitar estudiantes" (la interfaz, el flujo de confirmación, el agrupamiento por grado, algo del comportamiento, u otra cosa) para poder trabajarlo en una próxima sesión.


Actualización anterior — 2026-09-17 — **Se confirma que "Desactivar" (US20) ya cubre el caso de matrícula cancelada, y se corrige un vacío: los estudiantes desactivados seguían apareciendo como candidatos en "Asignar estudiantes".**

El docente preguntó cómo controlar qué estudiantes de una carga masiva (US29) terminan realmente creados y/o inscritos, ante el caso de subir un listado sin querer agregar a todos. Se le explicó, revisando el código real, que esto ya está cubierto **antes** de confirmar la carga: en el paso de revisión (`components/bulk-import-students-form.tsx`) cada fila tiene un checkbox `incluido` (y hay botones "Seleccionar todos"/"Deseleccionar todos" por grupo detectado), y `confirmarCarga()` solo envía al servidor las filas marcadas; además el selector de curso incluye la opción "Sin inscribir (crear solamente)" para crear estudiantes sin inscribirlos en ningún curso. No hace falta ningún cambio de código para ese caso.

De ahí surgió una necesidad real y distinta: **estudiantes que cancelan matrícula definitivamente**, para los que mantener un registro sin usar "no sería bueno". Se preguntó explícitamente al docente (1) qué debe pasar con la cuenta y (2) quién puede hacerlo, y eligió: **desactivar la cuenta** (no borrarla) y que siga siendo **solo el Administrador**, como ya es hoy. Revisando `lib/actions/toggle-user-status.ts` se confirmó que el mecanismo existente (US20/US23, `/admin/usuarios`) ya cumple exactamente eso: revoca el acceso (no puede iniciar sesión), conserva intacto el historial y las notas, es reversible, está restringido a `Rol.ADMINISTRADOR`, no permite que un Administrador se desactive a sí mismo, y respeta el alcance de espacio (US24). **No hizo falta construir nada nuevo para esta parte.**

**Vacío real encontrado y corregido:** un estudiante desactivado por esta vía seguía apareciendo como candidato para asignar a un curso nuevo en "Asignar estudiantes" — justo el tipo de registro innecesario que el docente quería evitar. Se corrigió en dos capas:
- `app/tutor/cursos/[courseId]/page.tsx`: la consulta que arma `estudiantesDisponibles` ahora exige `estado: "ACTIVO"` además de `rol: "ESTUDIANTE"`.
- `lib/actions/assign-students.ts`: la validación server-side `estudiantesValidos` ahora exige `estado: EstadoUsuario.ACTIVO` (se agregó `EstadoUsuario` al import de `@prisma/client`), como defensa adicional por si el ID llega directo a la Server Action sin pasar por el selector de la página.

En ningún caso se toca el historial del estudiante ni sus inscripciones ya existentes en otros cursos — solo deja de ofrecerse como candidato nuevo mientras esté desactivado. Se revisó además `app/tutor/estudiantes/page.tsx`: ya muestra un badge de `estado` por estudiante, así que el Tutor puede ver cuáles están inactivos sin cambios adicionales.

**Verificación en la máquina del docente:** `npx tsc --noEmit`: 0 errores (el docente confirmó que ya corrió `npx prisma migrate dev` para aplicar la migración `20260916190000_add_grado_a_estudiante` — coincide con que el error ya no aparece). `npx eslint` limpio en los dos archivos tocados. `npx vitest run lib/actions/assign-students.test.ts`: 6/6 pruebas existentes pasan sin ningún cambio (no había ninguna que fijara la forma exacta del `where` de `prisma.users.findMany`). La suite completa (`npx vitest run`) no llegó a terminar dentro del tiempo disponible en esta sesión por el tamaño ya alcanzado por el proyecto; dado que el cambio es acotado a estas dos consultas y su prueba directa pasa sin modificaciones, el riesgo de regresión es bajo, pero queda pendiente correrla completa cuando el docente pueda.

**Pendiente:**
- Correr `npx vitest run` completo cuando se pueda, para confirmar sin dudas que no hay regresiones en el resto del proyecto.
- Sigue sin hacerse commit ni push de este cambio — es trabajo nuevo, separado del commit `f94fdb2` ya subido a `main`.
- Sigue pendiente probar en navegador real "quitar estudiantes de un curso" (US11, entrada de abajo).


Actualización anterior — 2026-09-17 — **Commit y push a `main`: queda subido a GitHub todo el trabajo acumulado de estos días (US29, grado/color por grupo, y quitar estudiantes de un curso).**

El docente hizo el commit y push desde su propia terminal PowerShell (commit `f94fdb2`, 22 archivos, 2356 inserciones): carga masiva de estudiantes (US29) con sus correcciones, el campo `grado`/color por grupo en "Asignar estudiantes", la opción de quitar estudiantes de un curso (ver la entrada de abajo), y la reversión del filtro de espacio que rompía la asignación de estudiantes nuevos. Con esto, todo lo documentado en las entradas de abajo desde el 15/09/2026 queda reflejado en `main` en GitHub — ya no hay trabajo pendiente de subir de estos días.

**Pendiente:** sigue faltando que el docente corra `npx prisma migrate dev` en su propia terminal para aplicar la migración de `grado` a la base de datos real y regenerar el cliente de Prisma; y probar en navegador real la nueva opción de quitar estudiantes.

Actualización anterior — 2026-09-17 — **El Tutor ya puede quitar (desinscribir) uno o varios estudiantes de un curso, con doble confirmación explícita.**

El docente probó la asignación de estudiantes (ya rediseñada con grupos por grado y color) y confirmó que se agregan bien, pero notó dos vacíos seguidos en la misma sesión: (1) "si se agregó un estudiante y se quiere eliminar, no hay la opción de eliminarlo" — pidió agregar la opción, con doble confirmación para evitar errores ("que se pregunte dos veces") y soporte para borrado masivo; y, al revisar la sección "Estudiantes inscritos" de la página de detalle de un curso, confirmó que el vacío real estaba ahí específicamente: "una vez sean asignados a un curso también debería dejarse eliminar porque no tienen la opción" — esa lista era un `<ul>` plano, sin ninguna acción.

**Decisión de alcance, elegida explícitamente por el docente:** se le presentó la pregunta de qué tan lejos debía llegar "eliminar" un estudiante (¿solo quitarlo de este curso? ¿de todos los cursos de este espacio? ¿borrar la cuenta por completo?) y eligió la opción más segura: **"Solo quitarlo de mis cursos"**. Esto es intencional y coherente con el diseño ya existente de la épica Multi-docente (US26): un Estudiante es una cuenta compartida entre Tutores, así que "eliminar" nunca debe tocar la cuenta del estudiante ni su relación con otros cursos — solo la inscripción a este curso puntual.

**Cambios:**
- `lib/actions/unenroll-students.ts` (nuevo): Server Action `desinscribirEstudiantes` — valida sesión y rol Tutor, valida `courseId` y la lista de `estudianteIds` con Zod, verifica que el curso pertenezca al tutor autenticado (mismo chequeo que `asignarEstudiantes`, US11) y borra únicamente las filas de `CourseUsers` correspondientes (`deleteMany`). Nunca toca `Users` ni la cuenta de Supabase Auth del estudiante, ni su inscripción en ningún otro curso. El borrado va envuelto en un `try/catch` (mismo patrón ya usado en el resto de Server Actions del proyecto) para devolver un error controlado en vez de una excepción sin manejar si la base de datos falla.
- `components/unenroll-students-form.tsx` (nuevo): lista de estudiantes inscritos con checkbox (una línea por estudiante, con scroll propio) y un flujo de confirmación en dos pasos construido a mano (sin `confirm()` nativo del navegador, mismo lenguaje visual del resto del proyecto): seleccionar → botón "Quitar N estudiante(s) del curso" → panel de advertencia ("¿Seguro?") → un segundo panel más urgente ("Esta acción no se puede deshacer, ¿confirmas de nuevo?") con el formulario real, recién ahí montado. Cambiar la selección en cualquier momento cancela la confirmación en curso, para no terminar confirmando el borrado de una lista distinta a la que se ve en pantalla.
- `app/tutor/cursos/[courseId]/page.tsx`: la sección "Estudiantes inscritos" (antes una lista sin ninguna acción) ahora usa `UnenrollStudentsForm`.

**Verificación en la máquina del docente:** `npx vitest run lib/actions/unenroll-students.test.ts`: 6/6 pruebas nuevas pasan (rechaza sin sesión, rechaza si no es tutor, rechaza sin estudiantes seleccionados, rechaza si el curso no pertenece al tutor —confirmando además que nunca llega a intentar el borrado en ese caso—, quita solo las inscripciones seleccionadas, y devuelve un error controlado si la base de datos falla). `npx tsc --noEmit`: sin ningún error nuevo — el único que queda es el ya conocido y documentado de `lib/supabase/sync-user.ts` sobre el campo `grado` (pendiente de que el docente aplique la migración, ver la entrada de abajo). `npx eslint` limpio en los tres archivos tocados. `npx vitest run` (suite completa): sin regresiones nuevas causadas por este cambio — se detectó, aparte, una prueba que ya fallaba antes de este trabajo y no tiene relación con él (`lib/actions/mark-current-section.test.ts`, un caso de US30 sobre `marcarSeccionActual`); se confirmó que el archivo no se ha tocado desde el 12/09/2026 y que falla igual en aislamiento, así que es una falla preexistente, no introducida aquí — queda anotada para que el docente la revise cuando le convenga, sin tocarla en esta sesión por no ser parte de lo pedido.

**Pendiente:**
- La migración que agrega el campo `grado` a `Users` (ver la entrada de abajo) sigue sin aplicarse — el docente debe correr `npx prisma migrate dev` en su propia terminal PowerShell.
- Falla preexistente y no relacionada en `lib/actions/mark-current-section.test.ts` (ver arriba) — revisar cuando convenga, no es parte de este cambio.
- Probar en navegador real: seleccionar uno o varios estudiantes en "Estudiantes inscritos", confirmar los dos pasos y verificar que desaparecen de la lista sin afectar su cuenta ni sus otros cursos.
- Sigue sin hacerse commit ni push de nada de esta sesión (ni de la anterior, sobre `grado`/colores) — acción manual del docente desde su propia terminal PowerShell.

Actualización anterior — 2026-09-16 — **Se agrega el campo `grado` a `Users` y se rediseña "Asignar estudiantes": agrupado por grado, colores por grupo y sin el límite de ancho `max-w-md`. Pendiente una acción manual del docente: aplicar la migración.**

El docente probó la agrupación por grado de la vista previa de US29 (entrada de abajo) y pidió, sobre la marcha, dos cosas más en la misma sesión: (1) que "Asignar estudiantes" (captura de pantalla real, tras asignar 3 estudiantes con éxito) dejara de verse como una lista plana sin límite de alto — "ocupa mucho espacio de pantalla" — y (2) que se pudiera distinguir a qué grupo pertenece cada estudiante ahí mismo, con color, porque "el docente tiene un listado de alumnos pero no puede ver a qué grupo corresponde, y podría no ser útil verlos a todos así, ya que muchos docentes no conocen completamente sus grupos".

**El problema real:** el grado/grupo detectado en el Excel de US29 nunca se guardaba en la base de datos — decisión explícita del 15/09/2026, documentada más abajo, para no forzar ese dato si no hacía falta. Sin guardarlo, no había ninguna forma de saber a qué grupo pertenece un estudiante ya existente para colorearlo en "Asignar estudiantes". Se le presentó esto al docente como una pregunta explícita (agregar el campo a la base de datos vs. usar otra cosa que ya existe vs. dejarlo para después) y su respuesta confirmó la primera opción.

**Cambios:**
- `prisma/schema.prisma`: se agrega `grado String?` (opcional) a `Users`.
- Migración `prisma/migrations/20260916190000_add_grado_a_estudiante/migration.sql` — **escrita a mano en esta sesión, no generada con `prisma migrate dev`**, porque el puente hacia la máquina del docente no pudo descargar el motor de Prisma para Linux (`binaries.prisma.sh` devuelve 403 Forbidden en ese entorno) — ver el pendiente más abajo, es una acción manual real, no solo un paso de commit/push.
- `lib/supabase/sync-user.ts`: `createSyncedUser` acepta un `grado` opcional y lo guarda al crear el usuario.
- `lib/actions/bulk-import-students.ts`: `confirmarCargaEstudiantes` ahora pasa `fila.grupo` como `grado` al crear cada estudiante (antes se usaba solo para mostrarlo en la vista previa y para inscripción, sin persistirse).
- `lib/group-color.ts` (nuevo): utilidad compartida `colorDeGrupo(grupo)` — paleta fija de 8 colores (azul, violeta, cian, verde azulado, naranja, rosado, índigo, lima; se evitan a propósito verde/ámbar/rojo por su significado ya establecido en `components/ui/badge.tsx`), asignados por un hash simple del texto del grupo para que el mismo grupo tenga siempre el mismo color en cualquier pantalla, sin ciclar colores al azar.
- `components/assign-students-form.tsx`: se quita `max-w-md` (usa el mismo ancho que el resto de la página, "puedes usar la pantalla más ancha"); los estudiantes se agrupan por `grado` en bloques `<details>`/`<summary>` colapsables (mismo patrón que la vista previa de US29) con un borde de color por grupo (`colorDeGrupo`) y contador; cada fila trunca su texto a un renglón (`truncate`) con scroll propio (`max-h-96`) en vez de crecer sin límite. Los estudiantes sin grado guardado (todos los existentes antes de este cambio) caen en un grupo "Sin grado" al final — se mantiene comportamiento correcto y visible para ellos, no se pierden ni se ocultan.
- `components/bulk-import-students-form.tsx`: los grupos por grado de la vista previa (entrada de abajo) ahora también llevan el borde de color de `colorDeGrupo`, para que el color sea el mismo en las dos pantallas si el grado coincide.

**Verificación:** `npx eslint` limpio en los 6 archivos tocados. `npx vitest run` sobre las tres suites relacionadas: 46/46 pruebas pasan, sin regresiones (no había pruebas de componente para `assign-students-form.tsx` ni antes ni ahora). `npx tsc --noEmit` muestra **un solo error esperado**: `lib/supabase/sync-user.ts(57,9): 'grado' does not exist in type ...UsersCreateInput` — porque el cliente de Prisma instalado todavía no conoce el campo nuevo hasta que la migración se aplique de verdad y se regenere el cliente (ver pendiente).

**Pendiente — acción manual real del docente, no solo commit/push:** correr `npx prisma migrate dev` en su propia terminal PowerShell (ahí sí están los motores de Prisma para Windows ya instalados, a diferencia de este puente). Eso aplica la migración ya escrita a la base de datos real y regenera el cliente de Prisma — con eso, el único error de `tsc` de arriba desaparece solo, sin tocar más código. Después de eso: probar en navegador que "Asignar estudiantes" se ve agrupado y con color por grado (los estudiantes existentes aparecerán en "Sin grado" hasta que se vuelvan a cargar o se les asigne un grado a mano, porque el dato es nuevo desde hoy), y hacer commit y push de todo el trabajo acumulado de estos días — sigue sin subirse nada a GitHub.

Actualización anterior — 2026-09-16 — **Rediseño de la vista previa de US29: los estudiantes detectados ahora se agrupan por grado, con selección masiva por grupo.**

El docente pidió, para corregir en una sesión posterior de este mismo día, que la vista previa/revisión de la carga masiva (paso "revisar" de `components/bulk-import-students-form.tsx`) dejara de mostrarse como una sola tabla plana de ~190 filas — "muy fea" — y en su lugar se organizara por grado, con la posibilidad de elegir/seleccionar por grupo, siguiendo el mismo lenguaje visual ya usado en otras partes del proyecto.

**Cambio:** cada fila detectada ya traía el nombre de la hoja de origen del Excel en el campo `grupo` (una hoja = un grado, ej. "6A") — ese dato ya se extraía para inscripción pero antes solo se mostraba como una columna más de texto. Se agregó `agruparFilasPorGrupo` para agrupar las filas por ese valor sin inventar ningún dato nuevo, y se reemplazó la tabla única por un bloque `<details>`/`<summary>` colapsable por grado — el mismo patrón visual que ya usa `app/tutor/cursos/[courseId]/page.tsx` para las secciones de un curso — cada uno con su propia tabla (checkbox, nombre, apellido editables) y un botón "Seleccionar todos"/"Deseleccionar todos" para no tener que marcar de a una las filas de un grado completo. El conteo y el botón de confirmar siguen funcionando igual (cuentan la selección total across todos los grupos).

**Verificación:** `npx tsc --noEmit` sin errores nuevos; `npx eslint components/bulk-import-students-form.tsx` limpio. No existe un archivo de pruebas para este componente (no lo había antes tampoco) — la verificación es la misma que ya se venía usando para este archivo en esta sesión (tsc + eslint), y falta la prueba visual en navegador real por parte del docente.

**Pendiente:** el docente debe probar en navegador real que la vista previa de una carga (Excel o PDF) ahora se ve agrupada por grado y que "Seleccionar todos"/"Deseleccionar todos" funciona correctamente por grupo, antes de dar esto por cerrado.

Actualización anterior — 2026-09-16 — **Corrección de UX en US29 (indicador de progreso al confirmar una carga grande) + reversión de la "corrección de seguridad" de esta misma mañana, que en realidad rompió por completo la asignación de estudiantes a cursos.**

El docente probó US29 con un archivo real de su colegio (7 hojas, ~190 estudiantes) y reportó dos problemas seguidos, ambos corregidos en esta misma sesión:

**1. El encabezado real no se reconocía ("aparecio error al cargar el archivo").** El archivo trae el encabezado `"Apellidos,  Nombres"` (con coma, no con "y", y doble espacio) — no coincidía con ninguna entrada de `ENCABEZADOS_NOMBRE_COMPLETO` en `lib/parse-student-file.ts`, así que ninguna fila calzaba como encabezado y las 7 hojas se descartaban sin crear nada. Se agregó `"apellidos, nombres"`/`"nombres, apellidos"` a la lista reconocida, y `normalizarTexto` ahora también colapsa espacios repetidos. De paso, probando con los datos reales del archivo se confirmó que el heurístico de separación nombre/apellido sin coma (`dividirNombreApellido`) fallaba en el caso más común de este archivo (nombres de 4 palabras, ~60% de las filas: dos apellidos + dos nombres, la convención colombiana) — dejaba el primer nombre completamente afuera. Se corrigió para que, con 3 o más palabras, las primeras dos se traten como apellidos y el resto como nombre (con 2 palabras se mantiene 1+1, igual que antes). 2 pruebas nuevas en `lib/parse-student-file.test.ts` (26 pruebas en total, todas pasan) reproducen ambos casos con los datos reales del docente.

**2. La confirmación de una carga grande "se queda pegado en creando" (~2 minutos con ~190 estudiantes, sin ningún indicio de avance).** No era un cuelgue real: `confirmarCargaEstudiantes` crea cada estudiante en Supabase Auth de forma secuencial (nunca en paralelo, para respetar el criterio "todo o nada por fila"), así que 190 estudiantes son ~190 llamadas de red seguidas — pero el botón solo decía "Creando...", sin contador. Se corrigió `components/bulk-import-students-form.tsx` para partir la confirmación en lotes de 15 estudiantes, llamando a `confirmarCargaEstudiantes` una vez por lote directamente como función (las Server Actions de Next.js se pueden invocar así, no solo desde un `<form action={...}>`) y actualizando un contador ("Creando 45 de 190...") entre cada lote. La verificación de duplicados sigue siendo correcta lote a lote porque los lotes se esperan uno por uno, nunca en paralelo — cuando se revisa el lote 2, el lote 1 ya quedó guardado en la base de datos. Se exportó el tipo `ResultadoConfirmar` desde `lib/actions/bulk-import-students.ts` para que el componente lo reutilice en vez de duplicar la forma del resultado.

**3. Error grave, causado por mí mismo esta misma mañana: tras cargar estudiantes (individualmente o por US29), ninguno aparecía disponible para asignar a ningún curso — "esta funcion esta inservible".** La causa fue la "corrección de seguridad" documentada más abajo (entrada anterior, misma fecha): agregué el filtro `filtroUsuarioVisibleEnEspacio` de US24 al selector "Asignar estudiantes" de `/tutor/cursos/[courseId]` y a la Server Action `asignarEstudiantes`, pensando que era la misma fuga entre espacios ya corregida en `/tutor/estudiantes`. Era un error de análisis: ese filtro exige que el estudiante ya tenga **una inscripción previa** para considerarlo visible — así que ningún estudiante recién creado (por US06 o por la carga masiva de US29) podía verse ni asignarse **nunca**, en ningún espacio, porque un estudiante nuevo por definición no tiene ninguna inscripción todavía. Además, el diseño ya documentado de esta épica (`Backlog.md`, criterios de US26) dice explícitamente que un estudiante creado en un espacio debe poder ser asignado después por un Tutor de **otro** espacio distinto, sin duplicar su cuenta — un Estudiante es una cuenta global compartida a propósito, y ese selector es un buscador de ese universo global para inscribir, no un listado de "mis estudiantes" (que sí sigue correctamente filtrado por espacio en `/tutor/estudiantes`, sin cambios). Se revirtió por completo el filtro en los dos archivos, volviendo a la validación original (cualquier usuario con rol Estudiante es candidato válido). **Con esto, el hallazgo 1 de la revisión exhaustiva de ayer queda sin corregir de nuevo — la fuga real (mostrar nombre/correo de estudiantes sin relación con el curso) sigue existiendo, pero corregirla de forma que no rompa la asignación de estudiantes nuevos ni el criterio de US26 necesita una solución distinta, que no se ha diseñado todavía.**

**Verificación de las tres correcciones:** `npx tsc --noEmit` sin ningún error nuevo. `npx eslint` limpio en los 6 archivos tocados (`lib/parse-student-file.ts`, `lib/parse-student-file.test.ts`, `components/bulk-import-students-form.tsx`, `lib/actions/bulk-import-students.ts`, `app/tutor/cursos/[courseId]/page.tsx`, `lib/actions/assign-students.ts`). `npx vitest run`: 26/26 en `parse-student-file.test.ts`, 14/14 en `bulk-import-students.test.ts`, 6/6 en `assign-students.test.ts` — sin regresiones. `git diff` confirma que la consulta de `estudiantesDisponibles` y de `estudiantesValidos` quedaron exactamente iguales a como estaban antes de la corrección de seguridad de esta mañana (más el comentario explicando la reversión).

**De paso, otra corrección de UX reportada hoy:** el `<input type="file">` de la carga masiva se veía como texto plano sin ningún indicio de ser clicable ("no es claro y es enredado") — se le dieron estilos con las clases `file:*` de Tailwind para que la parte de "Seleccionar archivo" se vea como un botón real, mismos tokens que `components/ui/button.tsx`.

**Pendiente:** el docente debe volver a probar el flujo completo (cargar el archivo real de su colegio, confirmar la carga viendo el contador de progreso, y verificar que los estudiantes creados sí aparecen ahora en "Asignar estudiantes" de un curso); y hacer commit y push de todo el trabajo de estos dos días (US29, el fix de `section-assign-select.tsx`, y estas tres correcciones) desde su propia terminal PowerShell — nada de esto se ha subido a GitHub todavía. La fuga real del hallazgo 1 (mostrar estudiantes de otros espacios en el selector) queda pendiente de una solución que no rompa US26; no se ha vuelto a intentar en esta sesión.

**Feedback del docente sobre la vista previa de US29 ("muy fea", debería agruparse por grado) — ya implementado, ver la entrada más reciente arriba.**

Actualización anterior — 2026-09-16 — **Corrección de seguridad: fuga de datos entre espacios en la asignación de estudiantes a un curso (hallazgo más grave de la revisión exhaustiva de hoy).**

El docente pidió una revisión exhaustiva de todo el proyecto buscando bugs de lógica, problemas de seguridad/autorización y código duplicado (no la verificación automatizada de `tsc`/`eslint`/pruebas, ya hecha para US29 el día anterior). Para cubrir los 157 archivos del proyecto sin leerlos uno por uno desde el puente hacia la máquina del docente (lento, cada llamada limitada a ~45s), se empaquetó el código fuente relevante (`app/`, `lib/`, `components/`, `prisma/schema.prisma`, migraciones, `middleware.ts`, `package.json`) en un solo archivo comprimido, se trajo a esta sesión de nube, y se revisó con tres subagentes en paralelo (uno por dimensión: seguridad, lógica, duplicación) — cada hallazgo reportado se volvió a verificar personalmente leyendo el archivo real antes de darlo por válido. Se reportaron 4 hallazgos priorizados; el docente pidió corregir únicamente el primero (el más grave), dejando los otros tres documentados pero sin tocar (ver más abajo).

**El hallazgo (punto 1):** en `app/tutor/cursos/[courseId]/page.tsx`, el selector de \"Asignar estudiantes\" de la página de detalle de un curso consultaba `prisma.users.findMany({ where: { rol: \"ESTUDIANTE\", ... } })` sin ningún filtro de espacio — a diferencia de `/tutor/estudiantes`, que desde US24 sí usa `filtroUsuarioVisibleEnEspacio` (`lib/espacio-scope.ts`). Consecuencia real: cualquier Tutor veía en ese selector el nombre y correo de **todos** los estudiantes de la plataforma, incluidos los de espacios de otros docentes sin ninguna relación con su curso — una fuga de datos entre espacios, justo lo que la épica Multi-docente (US24-28) existe para evitar. Además, la Server Action `asignarEstudiantes` (`lib/actions/assign-students.ts`) tampoco validaba el espacio del lado del servidor: aunque la interfaz ya no ofreciera esos estudiantes como opción tras el fix de la página, un Tutor que conociera el ID de un estudiante de otro espacio (por ejemplo, inspeccionando el HTML del formulario) igual podía inscribirlo en su curso.

**Corrección (dos archivos, reutilizando el helper ya existente de US24, sin lógica nueva):**
- `app/tutor/cursos/[courseId]/page.tsx`: el `where` de `estudiantesDisponibles` ahora incluye `...filtroUsuarioVisibleEnEspacio(usuarioActual.espacioId ?? \"\", Rol.ESTUDIANTE)`, igual que ya hace `/tutor/estudiantes`.
- `lib/actions/assign-students.ts`: `estudiantesValidos` ahora filtra también por `...filtroUsuarioVisibleEnEspacio(usuarioActual.espacioId ?? \"\", Rol.ESTUDIANTE)` junto al `id: { in: estudianteIds }` ya existente — así un ID de estudiante ajeno nunca pasa a `idsValidos`, aunque llegue directamente en la petición sin pasar por la interfaz.

**Verificación en la máquina del docente:** `npx tsc --noEmit` sin ningún error nuevo. `npx eslint` limpio en los dos archivos. `npx vitest run lib/actions/assign-students.test.ts`: 6/6 pruebas existentes siguen pasando, sin regresiones. `git diff --stat` confirma un diff mínimo (solo las líneas de import y el filtro agregado en cada archivo).

**Hallazgos documentados pero NO corregidos en esta sesión, a la espera de que el docente los pida (alcance explícito: \"corrige el punto 1\"):**
- **Punto 2 (bug de lógica, US29):** en `lib/parse-student-file.ts`, `dividirNombreApellido` siempre asume que un campo separado por coma viene en orden \"Apellido, Nombre\" — pero `ENCABEZADOS_NOMBRE_COMPLETO` reconoce tanto \"nombres y apellidos\" como \"apellidos y nombres\" como el mismo tipo de columna, sin distinguir cuál de los dos encabezados fue el que realmente vino en el archivo. Con un colegio que use \"Nombres y apellidos\" y separe por coma, el resultado quedaría con nombre y apellido invertidos. La vista previa editable de US29 permite corregirlo a mano antes de confirmar la carga, así que no es un bloqueante, pero sigue siendo un error real del heurístico.
- **Punto 3 (ya corregido, ver arriba).**
- **Punto 4 (código duplicado, menor prioridad):** el patrón de verificación de sesión/rol repetido en ~30 archivos (ya documentado como decisión de arquitectura intencional desde la revisión del 05/09); la duplicación del bloque JSX de tarjeta de contenido entre las dos listas (agrupada por sección y \"Sin sección\") en `app/tutor/cursos/[courseId]/page.tsx`; y algunas piezas menores de duplicación entre Server Actions similares.

**Pendiente — acciones manuales del docente:** hacer commit y push de esta corrección junto con el trabajo de US29 y el fix de `section-assign-select.tsx` del día anterior (ninguno de los tres se ha subido a GitHub todavía) desde su propia terminal PowerShell; y confirmar en navegador real, con dos espacios de prueba distintos, que un Tutor ya no ve estudiantes de otro espacio en el selector de \"Asignar estudiantes\".

Actualización anterior — 2026-09-15 — **US29 (carga masiva de estudiantes) implementada y verificada: `tsc`, `eslint` y `vitest` limpios en la máquina del docente.**

Continuación de la misma sesión (ver la entrada de abajo para el bucket de OP04 y el fix de `section-assign-select.tsx`). Se construyó US29 completa, siguiendo el alcance ya cerrado en `Backlog.md`: carga masiva de estudiantes desde un Excel o PDF del colegio.

**Diseño:** tres capas separadas, mismo estilo del resto del proyecto. (1) `lib/parse-student-file.ts` — parseo puro, sin Prisma ni Server Actions: `parsearWorkbookExcel` (SheetJS/`xlsx`, detecta columnas por encabezado normalizado, no por posición, soporta varias hojas/grupos) y `parsearTextoPdf` (`pdf-parse` v2, heurística "número + resto de línea" con detección de encabezado institucional a ignorar), más `dividirNombreApellido` para el caso "Apellidos, Nombres" con tres niveles de respaldo. (2) `lib/actions/bulk-import-students.ts` — dos Server Actions: `previsualizarCargaEstudiantes` (valida sesión/rol Tutor o Administrador, parsea el archivo, no crea nada todavía) y `confirmarCargaEstudiantes` (recibe la lista ya revisada por el usuario, crea cada estudiante con `createSyncedUser` de US21 en un bucle "todo o nada por fila" — igual que US28 — omitiendo sin abortar el resto si un estudiante puntual falla; genera el email interno con `lib/auth/generar-email-interno.ts`, ya que ninguno de los dos formatos trae uno real; detecta duplicados por nombre+apellido; inscribe de una vez en un curso propio si lo sube un Tutor, nunca si lo sube un Administrador). (3) `components/bulk-import-students-form.tsx` — asistente cliente de 3 pasos (subir → revisar/editar en una tabla editable → resultado con credenciales), conectado en `/tutor/estudiantes` (con selector de curso) y `/admin/usuarios` (sin selector, sin inscripción).

**Verificación en la máquina del docente:** `npx tsc --noEmit` sin ningún error. `npx eslint` detectó dos problemas reales al primer intento, ambos corregidos: (1) el asistente ajustaba `paso`/`filas` con `setState` dentro de un `useEffect` reaccionando al resultado de `useActionState` — dispara el lint `react-hooks/set-state-in-effect` (cascading renders) — se cambió al patrón recomendado por React de ajustar el estado durante el render comparando con el valor anterior, sin `useEffect`; (2) un `_id` sin usar al despojar el `id` interno de la lista de creados antes de devolverla al cliente — se resolvió llevando los `id` en un arreglo aparte (`idsCreados`) en vez de destructurarlos y descartarlos. Con las dos correcciones, `eslint` queda limpio en los 10 archivos nuevos/modificados. `npx vitest run` sobre las tres suites nuevas: 40/40 pruebas pasan (14 en `bulk-import-students.test.ts`, 22 en `parse-student-file.test.ts`, 4 en `generar-email-interno.test.ts`) — se corrigió además una expectativa equivocada en una prueba propia (esperaba el sufijo de colisión de email insertado entre nombre y apellido; la implementación, más simple, lo agrega al final del correo completo — se ajustó el test, no el código).

**Decisión de diseño explícita:** el grado/grupo detectado en el archivo (ej. "6A") se extrae y se muestra en la vista previa para organizar la carga, pero **no se persiste** en `Users` — el esquema de Prisma actual no tiene ese campo, y no era un requisito explícito de los criterios de aceptación más allá de ayudar a organizar la importación.

**Pendiente — acciones manuales del docente:** hacer commit y push de los 7 archivos nuevos de US29 más el fix de `section-assign-select.tsx` (ver abajo) desde su propia terminal PowerShell — ninguno de los dos se ha subido a GitHub todavía; y probar el flujo completo en el navegador con un Excel o PDF real de su colegio (subir el archivo, revisar/corregir la vista previa, confirmar la carga, y verificar que las credenciales generadas permiten iniciar sesión).

Actualización anterior — 2026-09-15 — **Corrección preventiva en `section-assign-select.tsx` (mismo bug ya corregido en OP05) y verificación del bucket "imagenes-cursos" de OP04: sigue pendiente, acción manual del docente.**

El docente pidió cerrar tres frentes en esta sesión: el bucket de OP04, construir US29 completa, y revisar el posible bug de `section-assign-select.tsx` ya anotado desde la corrección de OP05 el 08/09/2026 ("usa el mismo patrón de `<select>` con `defaultValue` sin `key`, así que probablemente tenga el mismo problema visual").

**Corrección en `components/section-assign-select.tsx`:** se confirmó el mismo patrón exacto que en `course-status-select.tsx` (OP05) — el `<select>` de "mover a otra sección" no tenía `key`, así que tras mover un contenido con éxito y revalidar la página, el desplegable podía quedarse mostrando la sección anterior aunque el cambio sí se hubiera guardado en la base de datos. Se agregó `key={seccionIdActual ?? "sin-seccion"}`, misma corrección de una línea que en OP05, aplicada directamente en la máquina del docente. Verificado `npx tsc --noEmit` (sin ningún error, cliente de Prisma real ya generado) y `npx eslint components/section-assign-select.tsx` (limpio) en la máquina del docente. **Pendiente:** el docente debe hacer commit y push de este cambio (una sola línea más un comentario) en su propia terminal PowerShell; no se probó en navegador real por no ser un cambio visible salvo en el caso específico ya descrito.

**OP04 — intento de crear el bucket "imagenes-cursos" desde esta sesión, sigue sin poder completarse:** se intentó abrir el panel de Supabase desde el navegador integrado (con acceso a la máquina del docente) para crear el bucket directamente, pero la sesión de ese navegador no tiene una cuenta de Supabase iniciada — solo muestra la pantalla de inicio de sesión. Por política, ninguna sesión de Claude puede escribir contraseñas ni credenciales en nombre del docente, así que este paso **sigue siendo, como ya estaba documentado, una acción manual exclusiva del docente**: entrar a supabase.com con su propia sesión ya iniciada en su navegador normal, ir a Storage → New bucket → nombre exacto `imagenes-cursos` → marcar **Public**, y luego confirmar en navegador real que puede crear un curso subiendo una imagen desde su computador (y que pegar una URL sigue funcionando como alternativa).

**US29 (carga masiva de estudiantes):** queda como el trabajo pendiente más grande de esta sesión — ver la entrada de más abajo (o la próxima actualización) para su implementación completa.

Actualización anterior — 2026-09-12 — **US30 y OP06 quedan commiteados y pusheados a `main` (commit `9cbc94f`).**

Actualización anterior — 2026-09-12 — **OP06 implementada: el Tutor ya puede editar un contenido ya publicado (título, descripción y el video/texto/documento en sí).**

El docente reportó que no encontraba "por ningún lado" la opción de editar o modificar contenidos ya creados, "por ejemplo corregir errores o agregar información a la actividad". Revisando el código se confirmó que el vacío era real: solo existía crear, reordenar, ocultar/mostrar y asignar a sección — ninguna acción tocaba un contenido ya publicado. El docente eligió, vía `AskUserQuestion`, el alcance más completo: título, descripción y también el cuerpo (video, texto o reemplazar el documento), no solo título/descripción.

**Diseño:** el tipo de un contenido (VIDEO/TEXTO/DOCUMENTO) nunca cambia al editar — se toma del contenido existente en la base de datos, nunca de lo que mande el formulario, así que no hay forma de "convertir" un video en documento enviando el campo equivocado. Según ese tipo se exige un campo de cuerpo distinto: `url` (video, revalidada como enlace de YouTube igual que al crear), `contenido` (texto Markdown) o `archivo` (documento, opcional — si no se adjunta uno nuevo, se conserva el actual y solo cambian título/descripción).

**Cambios:**
- `lib/actions/edit-content.ts` (`editarContenido`, nuevo): valida sesión y rol Tutor, valida título/descripción con Zod, pide el contenido junto con su curso en una sola consulta con `include` (misma lección de rendimiento que la corrección de `moverSeccion` de más arriba) para verificar el dueño, y rama según `tipo`. Para documentos con archivo nuevo: sube el archivo a Storage antes de tocar la base de datos, actualiza `Contents` y el registro de `Documents` existente (o lo crea, si por alguna razón no había ninguno) en una transacción, y solo borra el archivo anterior de Storage **después** de que el cambio se guardó con éxito — si la transacción falla, borra el archivo recién subido (rollback) y deja el anterior intacto; si falla el borrado del archivo anterior (poco probable), no deshace nada, queda como un archivo huérfano sin referencia, no como un dato inconsistente.
- `components/edit-content-form.tsx` (nuevo): empieza cerrado (un botón "Editar") para no duplicar el peso visual de cada contenido con un formulario completo siempre a la vista, con los campos según el tipo (URL, textarea de Markdown, o input de archivo opcional). Los campos de texto son controlados, mismo patrón que `create-course-form.tsx` (08/09/2026) — si el guardado falla, no se pierde lo escrito. El campo de archivo es la única excepción posible (limitación del navegador, misma nota ya usada en OP04).
- `app/tutor/cursos/[courseId]/page.tsx`: se agregó `EditContentForm` junto a `SectionAssignSelect` en las dos listas de contenido (agrupado por sección y "Sin sección").

**Verificación:** `npx tsc --noEmit` en la máquina del docente (con el cliente real de Prisma ya generado, no el stub sin generar de sesiones anteriores) sale **sin ningún error** — la verificación de tipos más confiable que se ha podido hacer en todo este proyecto sobre código nuevo, porque por primera vez corre contra los tipos reales de `Secciones`/`Documents`, no contra un cliente sin generar. No fue posible correr `npx vitest`/`npx eslint` desde el puente hacia la máquina del docente — el entorno de Node ahí no logra resolver un binding nativo de una dependencia de Vitest (`@rolldown/binding-wasm32-wasi`, confirmado reproducible también con `reorder-section.test.ts`, que sí pasa en la terminal real del docente) y `eslint` se queda sin responder por lentitud del entorno — **limitación del puente en sí, no del código**, ya documentada arriba para la corrección de `moverSeccion`. Se escribieron 14 pruebas nuevas en `lib/actions/edit-content.test.ts` (sin sesión, rol incorrecto, contenido inexistente, curso ajeno, URL de video inválida, edición de video exitosa, texto demasiado corto, edición de texto exitosa, documento sin archivo nuevo, documento con tipo no permitido, documento que supera el tamaño, documento que reemplaza el archivo con éxito, documento que revierte la subida si falla la base de datos, y propagación de error genérico) — **pendiente que el docente las corra en su propia terminal para confirmar**, igual que ya hizo con las de `reorder-section.test.ts`.

Transferidos a la máquina del docente: `lib/actions/edit-content.ts` (nuevo), `lib/actions/edit-content.test.ts` (nuevo), `components/edit-content-form.tsx` (nuevo), `app/tutor/cursos/[courseId]/page.tsx`. Ninguno commiteado todavía — sigue junto con el resto de US30 pendiente de commit/push.

Actualización anterior — 2026-09-12 — **Corrección de rendimiento en US30: mover una sección se sentía lento.**

El docente probó mover secciones con las flechas ↑/↓ y reportó que "se demora mucho en hacerse el cambio" — al ser lento, llegó a hacer clic en la flecha de otra sección mientras la primera seguía en curso, y como cada sección tiene su propio control independiente (para no bloquear toda la página mientras se mueve una sola), las dos acciones corrieron a la vez y no notó ningún cambio con claridad.

**Causa real:** `moverSeccion` (`lib/actions/reorder-section.ts`) hacía dos consultas seguidas a la base de datos remota (Supabase, en EE.UU.) solo para llegar al punto de decidir si el usuario tenía permiso: primero la sección, y por separado su curso, únicamente para verificar el dueño. Cada consulta es un viaje de red completo — con la sección y el curso pidiéndose por separado, ese primer tramo por sí solo ya tomaba el doble de lo necesario antes de siquiera buscar el vecino o hacer el intercambio.

**Corrección:** se combinaron esas dos consultas en una sola, usando `include: { course: true }` (la relación entre sección y curso ya existe en el esquema de Prisma) — de tres consultas seguidas antes del intercambio (usuario, sección, curso) se pasa a dos (usuario, sección-con-curso). Es el mismo cambio de fondo que corrigió la demora, ninguna otra lógica se tocó: el orden en que se busca al vecino y se hace el intercambio sigue siendo exactamente el mismo. `lib/actions/reorder-content.ts` (US12, ya en producción) tiene el mismo patrón de dos consultas separadas y probablemente se beneficiaría del mismo ajuste, pero no se tocó por no ser lo que se reportó.

**Verificación:** se actualizaron las pruebas de `lib/actions/reorder-section.test.ts` para reflejar la consulta combinada (incluyendo una aserción nueva que fija la forma exacta de la llamada con `include`). No fue posible correr `npx vitest`/`npx eslint` desde el puente hacia la máquina del docente en esta sesión — el entorno de Node ahí no logra resolver un binding nativo de una dependencia de Vitest (error no relacionado con este cambio, de la instalación de node_modules) y `eslint` se quedó sin responder por lentitud del entorno — **pendiente que el docente corra `npx vitest run lib/actions/reorder-section.test.ts` en su propia terminal para confirmar que las 6 pruebas pasan** antes de dar esto por cerrado del todo. El cambio en sí se revisó a mano con cuidado (mismo patrón ya usado y confirmado en otras correcciones de esta sesión).

Transferidos a la máquina del docente: `lib/actions/reorder-section.ts`, `lib/actions/reorder-section.test.ts` (ninguno de los dos commiteado todavía — siguen junto con el resto de US30 pendiente de commit/push).

Actualización anterior — 2026-09-09 — **Segunda vuelta de rediseño visual: tarjetas de curso del Tutor, botones y tipografía, estilo Canvas LMS.**

El docente confirmó la primera vuelta (menú lateral oscuro, ver más abajo: "ya verifiqué el color oscuro en la parte izquierda es lo único que noto") y pidió continuar con la siguiente, ya acotada de antemano a "tarjetas de curso, botones y tipografía, estilo Canvas".

**Diagnóstico:** revisando el código se confirmó que las tarjetas de curso del panel del **Estudiante** (`components/course-card.tsx`) ya habían recibido un tratamiento visual completo en el pase de gamificación del 2026-09-04 (esquinas redondeadas, degradados, animaciones), mientras que las tarjetas del panel del **Tutor** (`app/tutor/cursos/page.tsx`) seguían siendo un `Card` genérico sin ningún acento — ahí es donde de verdad se sentía "básico" hoy. Por eso este pase se concentra en el lado del Tutor, sin tocar el estilo ya aprobado del Estudiante.

**Cambios:**
- `app/tutor/cursos/page.tsx`: la tarjeta de cada curso ahora tiene una franja de color de 6px debajo de la portada (verde=Publicado, ámbar=Borrador, gris=Archivado) — la misma señal visual que usa el "Card View Dashboard" de Canvas para distinguir cursos de un vistazo (ahí el color lo elige el usuario; acá se deriva del estado, que es el dato que ya existía). El título pasó de un `<p>` simple a `CardTitle` (mismo componente ya usado en las tarjetas del Estudiante) y la tarjeta gana una leve elevación al pasar el mouse o el foco (`-translate-y-0.5` + sombra), en vez de solo la sombra que tenía antes.
- `components/ui/button.tsx`: esquinas más cuadradas (`rounded-[6px]` fijo, en vez de heredar el radio general `--radius` de las tarjetas) en todas las variantes salvo el botón "chunky" del Estudiante (que define su propio radio y no se ve afectado) — los botones de los LMS institucionales tipo Canvas son planos y poco redondeados, a diferencia del resto de la plataforma. Se dejó el token `--radius` global intacto a propósito, para no encoger de paso las tarjetas ya aprobadas del Estudiante (rounded-3xl) ni el resto de la paleta de gamificación.
- `app/globals.css`: los encabezados (`h1`–`h4`) de toda la plataforma pasan a usar Geist Sans en vez de Inter (la misma tipografía del cuerpo) — Geist ya estaba cargada en `app/layout.tsx` desde el inicio del proyecto pero nunca se había conectado a nada (`--font-heading` apuntaba a `--font-sans`, es decir, a la misma fuente). Ahora hay una jerarquía tipográfica real entre título y párrafo, en vez de la misma fuente en negrita — regla agregada una sola vez en `@layer base`, así que se aplica en Admin, Tutor y Estudiante sin tocar cada página.

**Qué no se tocó, a propósito:** las tarjetas de curso del Estudiante, los badges y el botón "chunky" (gamificación Duolingo, pedida explícitamente por el docente el 2026-09-04) — el pedido de esta vuelta fue "estilo Canvas" para lo que faltaba, no reemplazar lo que ya está aprobado.

**Verificación:** `npx eslint` limpio en los 3 archivos tocados. `npx tsc --noEmit`: mismo número de líneas que antes de este cambio (el único error en `app/tutor/cursos/page.tsx` es el ya conocido `implicitly has an 'any' type` por el cliente de Prisma sin generar en este entorno, preexistente, no relacionado con este cambio). `npx vitest run`: mismo conteo de pruebas fallidas/pasando que antes de este cambio (272 pruebas, 138 pasan) — ningún archivo de prueba cubre estos tres componentes puramente visuales (mismo criterio ya aplicado a otros cambios de estilo de este proyecto), y no se rompió ninguna prueba existente.

**Fuentes consultadas** (para confirmar la señal visual de las tarjetas y el estilo de los botones de Canvas): [Instructure Community — Card View Dashboard](https://community.canvaslms.com/t5/Observer-Guide/How-do-I-view-my-favorite-courses-in-the-Card-View-Dashboard-as/ta-p/553), [Instructure Community — Using the Canvas Styleguide: Buttons](https://community.canvaslms.com/t5/Canvas-Instructional-Designer/Using-the-Canvas-Styleguide-Buttons/ba-p/244295), [Instructure UI (InstUI) — design system de Canvas](https://instructure.design/).

Transferidos a la máquina del docente: `app/globals.css`, `components/ui/button.tsx`, `app/tutor/cursos/page.tsx`.

**Confirmado por el docente el 11/09/2026** en navegador real (`/tutor/cursos`): franja de color según estado, elevación al pasar el mouse, esquinas de botones más cuadradas y la tipografía distinta de los títulos — "si se ve como indicas y funciona tal cual describes". Commiteado y pusheado por el docente el mismo día del cambio (`18d9a3e`).

Actualización anterior — 2026-09-08 — **Primera vuelta de rediseño visual: menú lateral oscuro, estilo Canvas LMS.**

El docente probó lo entregado hasta ahora y dijo, sin señalar un problema funcional puntual: "la parte visual no me agrada. aun no veo los cambios tipo canvas" — retomando la referencia de Canvas (LMS institucional de la Universidad del Valle) que ya había compartido el 05/09/2026 como nivel visual a igualar (ver esa fecha más abajo), esta vez pidiendo que se note en **toda la plataforma**, no solo en las secciones plegables de US30. Se le preguntó (`AskUserQuestion`) en qué pantalla, qué se aleja más de Canvas y si tenía las capturas a mano: respondió que es la plataforma en general, que "los colores y el look general se sienten básicos", y que buscara referencias de Canvas por mi cuenta en vez de volver a compartir capturas — se investigó el estilo visual real de Canvas LMS (`WebSearch`, ver fuentes abajo) antes de tocar código.

**Diagnóstico de por qué se sentía "básico":** el menú lateral (`components/app-shell.tsx`) tenía definidos desde el primer pase de diseño (31/08) un juego completo de tokens `--sidebar*` en `app/globals.css`, pero el componente nunca los usaba — seguía pintado con `bg-card`/`text-muted-foreground`, los mismos tokens que el resto de la página. Resultado: el menú era indistinguible del contenido, sin ninguna jerarquía visual — exactamente lo opuesto a Canvas, cuyo rasgo más reconocible es una franja de navegación siempre oscura, pegada al borde izquierdo, claramente separada del resto de la interfaz (que sigue clara).

**Cambios:**
- `app/globals.css`: los tokens `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-accent` y `--sidebar-border` (bajo `:root`, la app no tiene ningún selector de tema oscuro/claro activo) pasan de ser casi idénticos al fondo claro general a una paleta oscura (navy, mismo tono/familia que el indigo de marca pero mucho más oscuro) — el resto de la paleta (fondo, tarjetas, formularios) no se tocó.
- `components/app-shell.tsx`: el componente `Sidebar` ahora sí usa esos tokens (`bg-sidebar`, `text-sidebar-foreground`, `border-sidebar-border`, estado activo con `bg-sidebar-primary/15`, hover con `bg-sidebar-accent`) en vez de los genéricos de antes — aplica al logo/nombre de la plataforma, los enlaces de navegación, el avatar (con `bg-sidebar-primary/20` en vez del `bg-primary/10` por defecto, que sobre fondo oscuro casi no se distinguía) y el nombre del usuario. El botón de "Cerrar sesión" se dejó sin cambios (sigue con el estilo `outline` claro de siempre) — es un elemento puntual, no forma parte del tinte oscuro del riel. Se mantiene igual el comportamiento de colapsar a riel de solo íconos y el resto de la plataforma (contenido, formularios, tarjetas) sigue con la paleta clara de siempre.

**Verificación:** `npx eslint` limpio; `npx tsc --noEmit` sin ninguna línea nueva; `next build` compiló el código nuevo antes del bloqueo de red de fuentes ya conocido. No existe un archivo de pruebas para `app-shell.tsx` (mismo criterio ya aplicado a otros componentes de solo presentación del proyecto). No se pudo tomar una captura real desde esta sesión de nube (el menú solo se renderiza con sesión autenticada contra la base de datos real, que esta sesión no puede alcanzar), así que queda pendiente que el docente lo revise en su propio navegador.

**Esto es una primera vuelta, no el rediseño completo:** el docente pidió "toda la plataforma en general" y "colores y look general" — este cambio ataca la señal visual más grande y reconocible de Canvas (el riel oscuro), pero deliberadamente no tocó nada más (tarjetas de curso, botones, tipografía) para no adivinar de más sin verlo primero en el navegador. Sigue el mismo patrón ya usado en el proyecto para cambios visuales sin especificación exacta (ver US31 más abajo, que llevó 4 vueltas de ajuste con el docente probando cada una) — a la espera de su reacción para la siguiente vuelta.

Transferido a la máquina del docente: `app/globals.css`, `components/app-shell.tsx`.

Fuentes consultadas (Canvas LMS, estilo visual): [How do I use the Global Navigation Menu? – Instructure Community](https://community.instructure.com/en/kb/articles/662861-how-do-i-use-the-global-navigation-menu), [Viewing Canvas courses in the Dashboard – Instructure Community](https://community.instructure.com/en/kb/articles/662707-viewing-canvas-courses-in-the-dashboard), [Publish and Un-publish Modules – Canvas Resources](https://at.csudh.edu/canvas/knowledge-base/modules/publish-and-un-publish-modules/).

Actualización anterior — 2026-09-08 — **OP05, corrección adicional: el selector de estado guardaba el cambio en la base de datos pero se quedaba mostrando el estado anterior.**

El docente probó cambiar "scratch" de Borrador a Publicado (con captura de pantalla) y reportó: "la página piensa unos segundos y luego queda igual, no se toma el cambio a publicado". Causa real, confirmada revisando el código: el `<select>` no era un campo controlado (solo tenía `defaultValue`), y React reinicia ese tipo de campos a su `defaultValue` en cuanto se envía el formulario —antes incluso de que la Server Action responda— pero, al no ser un campo controlado, luego **no vuelve a aplicar un `defaultValue` distinto sobre un nodo que ya existe**. Es decir: el cambio sí se guardaba correctamente en la base de datos (la Server Action y sus pruebas nunca estuvieron mal), pero el desplegable se quedaba congelado mostrando el valor anterior — el mismo tipo de comportamiento de React 19 ya diagnosticado y corregido hoy mismo en el formulario de "Crear curso" (ver la entrada de abajo), aquí con otra consecuencia visual distinta por tratarse de un `<select>` en vez de campos de texto.

**Corrección en `components/course-status-select.tsx`:** se agregó `key={estadoActual}` al `<select>`. En cuanto el estado del curso cambia de verdad en la base de datos y la página se revalida, React reemplaza el nodo por uno nuevo con el valor correcto, en vez de reutilizar el nodo ya "atascado" en el valor anterior. Verificado `npx eslint` limpio y `npx tsc --noEmit` sin ninguna línea nueva.

**Nota para el backlog, sin corregir todavía por no ser lo que se pidió:** `components/section-assign-select.tsx` (US30, moverContenido a otra sección) usa el mismo patrón de `<select>` con `defaultValue` sin `key`, así que probablemente tenga el mismo problema visual — pendiente de que el docente lo confirme al probar US30 en el navegador; si lo confirma, es la misma corrección de una línea.

Transferido a la máquina del docente: `components/course-status-select.tsx`.

Actualización anterior — 2026-09-08 — **OP05 implementada: el Tutor ya puede cambiar el estado de un curso existente (Borrador/Publicado/Archivado) sin volver a ingresar título, descripción ni imagen.**

El docente probó cambiar un curso de Borrador a Publicado y reportó que "así como está esta función no es posible ya que al cambiar a estado publicado se está indicando ingresar datos como si de un curso nuevo se tratara" — el único lugar donde existía un selector de "Estado" era el formulario de creación (`CreateCourseForm`), y no había ninguna otra forma de tocar ese campo después. Esto ya estaba anotado como vacío pendiente desde el cierre de US14 ("hoy no existe forma de editar el estado de un curso después de creado... podría valer la pena una historia futura para eso").

**Diseño:** en vez de un formulario de "editar curso" completo (que expondría de nuevo título/descripción/imagen sin que se haya pedido tocarlos), se agregó un control independiente y mínimo — un selector de estado — en la página de detalle del curso (`/tutor/cursos/[courseId]`), mismo patrón ya usado en el proyecto para cambios de un solo campo (`SectionAssignSelect` de US30, `alternarEstadoUsuario`, etc.).

**Cambios:**
- `lib/actions/change-course-status.ts` (`cambiarEstadoCurso`, nuevo): valida sesión y rol Tutor, valida que `estado` sea uno de los tres valores del enum, verifica que el curso pertenezca al tutor autenticado y actualiza únicamente el campo `estado` — nunca toca título, descripción ni imagen. Revalida `/tutor/cursos`, `/tutor/cursos/[courseId]`, `/estudiante` y `/estudiante/cursos/[courseId]` (el Estudiante ve la etiqueta de estado de sus cursos inscritos desde US14).
- `components/course-status-select.tsx` (nuevo): `<select>` con los tres estados + botón "Cambiar estado", conectado a la Server Action con `useActionState`.
- `app/tutor/cursos/[courseId]/page.tsx`: se agregó el selector debajo del título y la descripción del curso.

**Verificación:** `npx eslint` limpio en los 4 archivos tocados. `npx tsc --noEmit`: 1 línea nueva (71 vs. 70), exactamente la misma categoría ya conocida (`Module '"@prisma/client"' has no exported member 'Rol'`, en el archivo nuevo). `npx vitest run` sobre `change-course-status.test.ts`: 7 pruebas nuevas (rechaza sin sesión, rechaza si no es tutor, rechaza un valor de estado no reconocido, rechaza si el curso no existe, rechaza si el curso no pertenece al tutor, cambia de Borrador a Publicado sin tocar el resto de los datos, propaga el error si la base de datos falla) — 6 fallan en este entorno de nube por el mismo límite ya conocido del enum `Rol` sin cliente de Prisma generado, 1 pasa (la que rechaza antes de llegar a esa comparación); **se verificó aparte, con el mismo archivo de prueba temporal que mockea `Rol` con sus valores reales (borrado antes de entregar), que las 5 pruebas que sí llegan a esa línea pasan correctamente con la lógica real activada**. No existe un archivo de pruebas dedicado a `course-status-select.tsx` (mismo criterio ya aplicado a otros formularios simples del proyecto).

Transferidos a la máquina del docente: `lib/actions/change-course-status.ts` (nuevo), `lib/actions/change-course-status.test.ts` (nuevo), `components/course-status-select.tsx` (nuevo), `app/tutor/cursos/[courseId]/page.tsx`.

Actualización anterior — 2026-09-08 — **OP04 implementada: el formulario "Crear curso" ya acepta subir la imagen de portada desde el computador, no solo pegar una URL.**

El docente compartió capturas del formulario "Crear curso" con una flecha señalando el campo "URL de la imagen" y pidió corregirlo porque "no me deja ingresar imagenes desde mi ordenador" — el vacío que ya quedaba anotado desde el cierre de US07 ("Campo 'imagen' es URL de texto por ahora, no subida de archivo real; eso quedaría como historia aparte si el docente lo requiere").

**Diseño:** se reutiliza el mismo patrón de subida de US09 (documentos), pero con una diferencia clave — `Courses.imagen` siempre se ha mostrado en toda la aplicación como una URL directa y permanente (`<img src={curso.imagen}>`, sin URLs firmadas, a diferencia de los documentos), así que el archivo subido va a un **bucket nuevo y público** de Supabase Storage (`imagenes-cursos`), en vez del bucket privado `documentos`. Así `imagen` sigue siendo una URL simple y no hace falta tocar ningún código de las pantallas que ya la muestran (`app/tutor/cursos/page.tsx`, `app/estudiante/page.tsx`).

**Cambios:**
- `lib/supabase/storage.ts`: nuevas utilidades para el bucket `imagenes-cursos` — `esTipoImagenPermitido` (JPG/PNG/WEBP), `MAX_TAMANO_IMAGEN_BYTES` (5 MB), `subirImagenCursoAStorage` (sube el archivo y devuelve su URL pública con `getPublicUrl`, a diferencia de `crearUrlDescarga` que usa URLs firmadas) y `eliminarImagenCursoDeStorage`.
- `lib/actions/create-course.ts`: el campo `imagen` del esquema de Zod se separó del resto (ya no es parte del `safeParse` de texto). Ahora el formulario manda `imagenArchivo` (opcional) e `imagenUrl` (opcional) — se acepta exactamente uno de los dos, con el archivo subido teniendo prioridad si llegan ambos; si no llega ninguno, se rechaza con un mensaje claro. Mismo patrón de compensación que US09: si la imagen ya se subió a Storage pero después falla la creación del curso en la base de datos, se borra el archivo para no dejarlo huérfano.
- `components/create-course-form.tsx`: el campo único de "URL de la imagen" (obligatorio) se reemplazó por un campo de archivo (`imagenArchivo`, con `accept` limitado a los tres tipos permitidos) más una nota de ayuda y, debajo, el campo de URL de siempre pero ahora opcional (`imagenUrl`) para quien prefiera seguir pegando un enlace.

**Verificación:** `npx eslint` limpio en los 4 archivos tocados (mismo único warning cosmético preexistente en `storage.test.ts`, sin relación con este cambio). `npx tsc --noEmit`: mismo número exacto de líneas antes y después (70), sin ninguna categoría nueva. `npx vitest run`: se agregaron 12 pruebas nuevas (7 en `lib/actions/create-course.test.ts` — sube archivo y usa la URL pública devuelta, prioriza el archivo sobre la URL si llegan ambos, rechaza tipo de imagen no permitido, rechaza archivo que supera el límite de tamaño, rechaza si no se sube ni un archivo ni una URL, propaga el error de Storage si la subida falla, borra la imagen de Storage si falla la creación del curso; más la prueba ya existente de \"imagen no es una URL\" renombrada a `imagenUrl`; 5 en `lib/supabase/storage.test.ts` — `esTipoImagenPermitido` acepta/rechaza, `subirImagenCursoAStorage` sube y devuelve URL pública / lanza error si Storage rechaza, `eliminarImagenCursoDeStorage` llama a `remove`); las 5 de `storage.test.ts` pasan limpio en este entorno (no dependen del enum `Rol`); las 12 de `create-course.test.ts` (incluidas las ya existentes) fallan aquí por el mismo límite ya conocido de este entorno de nube (`Cannot read properties of undefined (reading 'TUTOR')`, cliente de Prisma sin generar) — **se verificó aparte, con un archivo de prueba temporal que mockea `Rol` con sus valores reales (borrado antes de entregar, no forma parte del cambio), que las 8 pruebas de este archivo pasan correctamente con la lógica real de `Rol` activada**, confirmando que la implementación es correcta y que el fallo en este entorno es únicamente el límite ya documentado, no un error de lógica. `next build` compiló el código nuevo antes del bloqueo de red de fuentes ya conocido.

**Pendiente para cerrar del todo — acción manual del docente:** crear a mano el bucket público "imagenes-cursos" en Supabase Storage (Storage → New bucket → nombre "imagenes-cursos" → Public), igual que hizo con el bucket privado "documentos" en US09, y confirmar en navegador real que puede crear un curso subiendo una imagen desde su computador (y que también sigue funcionando si pega una URL en su lugar).

**Segunda vuelta, mismo día — corrección adicional: el formulario perdía todo lo escrito cuando había un error.** El docente probó el formulario y reportó dos cosas: la subida seguía sin funcionarle, y además "si el usuario tiene algún error en la escritura, no se debe volver a digitar todo como me sucedió en la prueba" — es decir, al fallar el envío (por ejemplo por un dato inválido) tenía que volver a escribir título y descripción desde cero. Investigando el código se confirmó una causa real, no relacionada con Supabase: React reinicia automáticamente los campos de un `<form action={...}>` en **cada** envío —éxito o error— antes incluso de que la Server Action responda (comportamiento documentado de React 19, confirmado revisando el código fuente de `react-dom` en este entorno). Como los campos de texto no tenían valor controlado, ese reinicio los dejaba vacíos apenas el docente hacía clic en "Crear curso", sin importar el resultado. **Corrección en `components/create-course-form.tsx`:** título, descripción, URL de imagen y estado pasan a ser campos controlados por estado propio del componente, que sí sobrevive a ese reinicio; el formulario solo se limpia de verdad cuando el curso se crea con éxito. El campo de archivo de imagen es la única excepción posible — ningún navegador permite reasignarle un archivo a un `<input type="file">` mediante código por seguridad, así que si hay un error habrá que volver a seleccionar la imagen, pero ya no el resto de los datos; se agregó una nota aclarándolo en el propio formulario. Se verificó `npx eslint` (limpio; el primer intento con `useEffect` disparó el lint `react-hooks/set-state-in-effect`, así que se cambió al patrón recomendado por React de ajustar el estado durante el render en vez de en un efecto) y `npx tsc --noEmit` (sin ninguna línea nueva). No existe un archivo de pruebas para este componente (mismo criterio ya aplicado a otros formularios del proyecto, que tampoco lo tienen, por no haber todavía una librería de testing de UI con DOM).

**Sobre por qué la subida seguía sin funcionarle:** revisando el código no se encontró ningún error — el mecanismo es exactamente el mismo ya usado (y confirmado funcionando en producción) para subir documentos en US09. Esta sesión de nube no tiene acceso a Supabase para probarlo en vivo, y al revisar la máquina del docente se confirmó que el código sí llegó bien a sus archivos, pero **todavía no se ha hecho commit/push**, y no hay forma de confirmar desde aquí si ya creó el bucket público "imagenes-cursos" en Supabase Storage (paso manual pendiente, ver arriba) — lo más probable es que sea una de esas dos cosas. Queda pendiente que el docente indique el mensaje de error exacto que ve (o si simplemente no pasa nada) para descartarlo con certeza.

Transferido a la máquina del docente: `components/create-course-form.tsx` (nueva versión, campos controlados).

Actualización anterior — 2026-09-08 — **US30 implementada: secciones plegables con estado (Disponible/No disponible/Semana actual) para el contenido de un curso.**

El docente eligió seguir con US30 (en vez de US29) para el Sprint 9 y resolvió, vía `AskUserQuestion`, las tres decisiones de diseño que esta historia tenía pendientes desde su definición el 05/09/2026 (ver `Backlog.md`):

1. **Modelo de datos:** nueva entidad `Secciones` (`courseId`, `título`, `orden`, `estado`, `esActual`), no agrupación solo visual — permite reordenar, ocultar y marcar la semana actual por sección de forma independiente del resto del curso.
2. **Quién fija el estado de una sección:** el Tutor, a mano (Disponible/No disponible) — mismo patrón que la visibilidad de contenido de US12, no se calcula por fecha, porque no todos los cursos siguen un calendario semanal real.
3. **Contenido de los cursos ya existentes:** queda sin sección (`Contents.seccionId` es opcional), sin forzar nada — se sigue mostrando exactamente igual que antes de esta historia (lista plana, siempre visible), hasta que un Tutor decida agrupar contenido en secciones.

**Cambios de esquema:** `prisma/schema.prisma` agrega el enum `EstadoSeccion` (`DISPONIBLE`/`NO_DISPONIBLE`), el modelo `Secciones` y `Contents.seccionId` (opcional, con su relación). **Esta sesión de nube no tiene acceso a `binaries.prisma.sh` ni a la base de datos real**, así que la migración se escribió a mano siguiendo el formato exacto que genera `prisma migrate dev` (mismo patrón ya usado en `20260901024659_add_espacios_multi_tenant`): `prisma/migrations/20260908120000_add_secciones/migration.sql`. **Acción pendiente crítica del docente:** aplicarla en su propia máquina con `npx prisma migrate deploy` (o `npx prisma migrate dev`, que la detectará como ya escrita y solo la aplicará) seguido de `npx prisma generate`, antes de que este código funcione contra la base de datos real.

**Server Actions nuevas (7, cada una con su archivo de pruebas, mismo patrón ya establecido — Zod + autorización server-side vía `curso.tutorId` + `revalidatePath` en ambas vistas):**
- `crearSeccion` (`lib/actions/create-section.ts`): crea una sección al final del orden actual del curso.
- `renombrarSeccion` (`lib/actions/rename-section.ts`).
- `eliminarSeccion` (`lib/actions/delete-section.ts`): en una transacción, desasigna (`seccionId: null`) el contenido de la sección antes de borrarla — nunca borra contenido publicado.
- `moverSeccion` (`lib/actions/reorder-section.ts`): intercambia `orden` con el vecino inmediato dentro del curso, mismo mecanismo que `moverContenido` (US12).
- `alternarEstadoSeccion` (`lib/actions/toggle-section-status.ts`): Disponible ↔ No disponible.
- `marcarSeccionActual` (`lib/actions/mark-current-section.ts`): exclusiva por curso — marcar una desmarca automáticamente cualquier otra (transacción); un segundo clic sobre la ya marcada la desmarca.
- `asignarContenidoASeccion` (`lib/actions/assign-content-section.ts`): mueve un contenido a una sección o lo deja "Sin sección"; valida que la sección elegida pertenezca al mismo curso que el contenido (evita asignación cruzada entre cursos).

**Migración aplicada y confirmada el 12/09/2026:** el docente corrió `npx prisma migrate deploy` seguido de `npx prisma generate` en su propia máquina — `npx prisma migrate status` confirma "5 migrations found in prisma/migrations" y "Database schema is up to date!", incluida `20260908120000_add_secciones`. El cliente de Prisma quedó regenerado con los tipos reales (`Secciones`, `EstadoSeccion`), reemplazando el stub sin generar de las sesiones anteriores. Queda pendiente solo la confirmación del flujo completo en navegador real (crear una sección, asignarle contenido, alternar Disponible/No disponible y semana actual, y verlo reflejado del lado del Estudiante) y el commit/push de los archivos de US30, todavía locales sin confirmar.

**Ajuste necesario a US12:** `moverContenido` (`lib/actions/reorder-content.ts`) buscaba su "vecino" de reordenamiento en todo el curso; con secciones, eso podía intercambiar la posición de un contenido con uno de otra sección sin que se reflejara ningún cambio visible dentro de su propio grupo. Se agregó `seccionId` al filtro de búsqueda del vecino — como todo el contenido de un curso que nunca usó secciones comparte `seccionId: null`, este ajuste **no cambia nada** para esos cursos; su comportamiento es idéntico al de antes de US30. Se actualizó `reorder-content.test.ts` (la aserción del `where` esperado, más un caso nuevo que confirma el aislamiento por sección) en vez de reescribirlo, conservando toda su cobertura previa.

**Función pura nueva:** `lib/group-content-by-section.ts` (`agruparContenidoPorSeccion`, `contenidoSinSeccion`) — agrupa un arreglo de contenidos por sección sin tocar Prisma, reutilizada igual en las dos páginas de detalle de curso; 6 pruebas en `lib/group-content-by-section.test.ts`.

**UI del Tutor** (`app/tutor/cursos/[courseId]/page.tsx`): cada sección es un bloque plegable (`<details>`) con su propio título editable (`RenameSectionForm`), controles de gestión (`SectionControls`: reordenar, alternar estado, marcar/desmarcar semana actual, eliminar) y su lista de contenido, cada uno con un desplegable (`SectionAssignSelect`) para moverlo a otra sección o dejarlo "Sin sección". El formulario de renombrar se puso deliberadamente **fuera** de la etiqueta `<summary>` — ponerlo dentro haría que un clic en "Guardar" también plegara/desplegara la sección, por cómo el navegador maneja el clic dentro de un `<summary>`. El contenido sin sección sigue en su lista plana de siempre, al final. Formulario nuevo `CreateSectionForm` para crear secciones.

**UI del Estudiante** (`app/estudiante/cursos/[courseId]/page.tsx`): cada sección es un bloque plegable con una insignia de estado ("Semana actual" / "No disponible") — solo la sección marcada como semana actual viene abierta por defecto, el resto empieza colapsado, para no obligar al Estudiante a desplazarse entre secciones que todavía no le tocan (el pedido original de la historia: "ubicar el material que necesito sin perderme entre espacios vacíos"). El contenido de una sección "No disponible" se excluye de `contenidosVisibles` — igual tratamiento que un contenido con `visible: false`: no aparece en la lista, no se consulta si ya fue visto, y no cuenta ni en el numerador ni en el denominador del progreso — hasta que el Tutor la marque Disponible. El contenido sin sección se sigue mostrando exactamente igual que siempre, sin agrupar. La numeración de cada contenido (tarjeta e índice de la barra lateral de US31) refleja su posición en la lista completa, no la posición dentro de su sección, para que ambos sigan coincidiendo se muestren agrupados o no.

**Nota técnica de esta sesión (TypeScript, no un bug):** al pasar `curso.secciones` (una relación incluida sobre un cliente de Prisma sin generar en este entorno, tipada `any`) directamente a una función genérica con un parámetro de tipo acotado (`S extends { id: string }`), TypeScript infiere el parámetro genérico como la cota (`{ id: string }`) en vez de `any`, marcando "Property 'titulo' does not exist" sobre algo que en producción sí existe. Se resolvió pasando una copia superficial (`[...curso.secciones]`) en las dos páginas — un arreglo real con elemento `any` sí infiere `any` correctamente. No tiene ningún efecto en tiempo de ejecución, y desaparece por completo en cuanto el docente genere el cliente real de Prisma.

**Verificación:** `npx eslint` limpio (mismo único warning cosmético preexistente en `storage.test.ts`). `npx tsc --noEmit` pasa de 61 a 70 líneas — las 9 nuevas son exactamente las dos categorías de ruido ya conocidas de este entorno (7 líneas `Module '"@prisma/client"' has no exported member 'Rol'`, una por cada Server Action nueva; 2 líneas `implicitly has an 'any' type` en los `.map()` nuevos sobre relaciones de Prisma), ninguna categoría nueva. `npx vitest run` pasa de 121 fallidas/132 pasando (253) a 162 fallidas/146 pasando (308): +55 pruebas nuevas (47 de las 7 Server Actions, 1 nueva en `reorder-content.test.ts`, 6 en `group-content-by-section.test.ts`, 1 nueva en `app/estudiante/cursos/[courseId]/page.test.ts`), de las cuales +41 fallan por el mismo límite ya conocido del enum `Rol` sin cliente de Prisma generado (40 de las Server Actions + 1 de `reorder-content.test.ts`) y +14 pasan sin depender de él — el conteo cuadra exactamente, cero regresiones reales. También se ajustó `app/estudiante/cursos/[courseId]/page.test.ts`: los mocks de `courses.findUnique` ahora incluyen `secciones: []` (o casos con secciones reales), y la aserción del `include` esperado se actualizó para reflejar la nueva relación — las 8 pruebas del archivo pasan, incluyendo el caso nuevo de US30 (contenido de una sección No disponible no cuenta como visible ni se consulta como visto). `next build` compiló todo el código nuevo antes del bloqueo de red de fuentes ya conocido.

Transferidos a la máquina del docente: `prisma/schema.prisma`, `prisma/migrations/20260908120000_add_secciones/migration.sql` (nueva), `lib/actions/create-section.ts` + `.test.ts` (nuevos), `lib/actions/rename-section.ts` + `.test.ts` (nuevos), `lib/actions/delete-section.ts` + `.test.ts` (nuevos), `lib/actions/reorder-section.ts` + `.test.ts` (nuevos), `lib/actions/toggle-section-status.ts` + `.test.ts` (nuevos), `lib/actions/mark-current-section.ts` + `.test.ts` (nuevos), `lib/actions/assign-content-section.ts` + `.test.ts` (nuevos), `lib/actions/reorder-content.ts` + `.test.ts`, `lib/group-content-by-section.ts` + `.test.ts` (nuevos), `components/create-section-form.tsx` (nuevo), `components/rename-section-form.tsx` (nuevo), `components/section-controls.tsx` (nuevo), `components/section-assign-select.tsx` (nuevo), `app/tutor/cursos/[courseId]/page.tsx`, `app/estudiante/cursos/[courseId]/page.tsx` + `.test.ts`.

**Pendiente para cerrar del todo — acciones manuales del docente, no se pueden hacer desde esta sesión de nube:** (1) aplicar la migración `20260908120000_add_secciones` contra la base de datos real y regenerar el cliente de Prisma; (2) confirmar en navegador real el flujo completo: crear una sección desde `/tutor/cursos/[courseId]`, asignarle contenido existente, alternar su estado (Disponible/No disponible) y la marca de semana actual, y verificar del lado del Estudiante que una sección No disponible oculta su contenido y que la semana actual aparece abierta por defecto con su insignia.

Actualización anterior — 2026-09-07 — **OP01 queda confirmada: el docente restableció en navegador real la contraseña de un Tutor y de un Estudiante como Administrador.**

Como parte del cierre de la revisión general del 05/09 (ver entrada de abajo), quedaba pendiente la
única validación manual del proyecto sin confirmación registrada: **OP01** (Administrador/Tutor
restablece la contraseña de un usuario que la olvidó). El docente probó en `/admin/usuarios` (entorno
local, `localhost:3000`) y confirmó: como Administrador, pudo restablecer la contraseña tanto de un
Tutor (Elver Saldarriaga) como de un Estudiante (Carlos Andrés Gaviria), viendo el botón "Restablecer
contraseña" disponible para ambos roles en la columna Acciones. La restricción del lado Tutor (solo
puede restablecer la de sus Estudiantes, nunca la de otro Tutor o Administrador) ya estaba confirmada
por revisión de código de `lib/actions/reset-user-password.ts` el mismo día, sin necesidad de prueba
manual adicional — la lógica de autorización es la misma función, ya cubierta por pruebas unitarias.

**Con esto, las 23 historias del MVP, las 5 de la épica Multi-docente y las 3 mejoras operativas
(OP01-03) quedan con confirmación explícita registrada — no queda ninguna validación manual abierta
en todo el proyecto.**

Actualización anterior — 2026-09-07 — **Sincronización de los 6 documentos ágiles restantes de la raíz
del repositorio** (`Descripcion_del_Proyecto.md`, `Sprint_Planning.md`, `Objetivos_SMART.md`,
`Checklist_Validacion_Manual.md`, `Diagrama_de_Arquitectura.md`, `Herramientas_y_Metodologia.md`), que
llevaban desactualizados desde fines de agosto tanto en el repo como en este Proyecto de Claude —
describían el proyecto solo hasta "Sprint 7 (planificado)", sin la épica Multi-docente cerrada, OP01-03,
el rediseño visual ni US29-31, y con Vercel marcado como "pendiente de conectar" pese a estar
desplegado desde el 31/08. Reescritos con el estado real: Sprints 7-8 pasan de "planificado" a
"cerrado" con evidencia de cierre; se agrega el rol Super Administrador a los diagramas C4; el modelo
de datos de `Espacios` pasa de "cambio previsto" a arquitectura actual; se documentan OP01-03 y el
rediseño visual como trabajo intersprint. Transferidos y confirmados en GitHub: commit `6403d13`, run
[CI #19](https://github.com/profefabio-dev/proyecto-lms/actions/runs/34075209469) en verde.

Actualización anterior — 2026-09-05 — **Revisión general del proyecto a pedido del docente: se corrigieron dos duplicados de código y se sincronizó esta documentación con el estado real (estaba desactualizada desde el 02/09).**

El docente pidió revisar el proyecto completo en busca de errores y código duplicado antes de seguir con nuevas historias. Hallazgos y acciones:

1. **`generarPasswordTemporal()` estaba copiada de forma idéntica en 6 archivos** (`create-tutor.ts`, `create-student.ts` la traía en línea sin nombre, `create-espacio.ts`, `reset-user-password.ts`, `reset-espacio-admin-password.ts` y `scripts/reset-admin-passwords.ts`). Se extrajo a un helper único, `lib/auth/generar-password-temporal.ts`, y los 6 archivos ahora lo importan en vez de redefinirlo.
2. **El mapa de ícono/color por tipo de contenido (`ICONO_POR_TIPO`) estaba duplicado** entre `components/course-content-item.tsx` y `components/course-content-outline.tsx` — ambos construidos el mismo día para US31. Se extrajo a `lib/content-type-icon.ts`, compartido por los dos.
3. **Este archivo y `Backlog.md`, en la raíz del repositorio, estaban desactualizados desde el commit `ad83f71` (~02/09/2026)** — no reflejaban nada de la épica Multi-docente (US24-28), OP01-03, el rediseño visual completo, ni US29-31. Se sincronizaron ambos con el contenido real y al día que sí se mantenía actualizado en el Proyecto de Claude. De paso se detectó que el propio `progress.md` de ese Proyecto había perdido, en algún momento, las entradas cronológicas del 01 al 03/09 (aunque `Backlog.md` sí conservaba el resumen completo de esas historias) — la entrada de más abajo fechada "01-03/09/2026 (reconstruida)" resume ese período a partir de los datos que sí sobrevivieron en `Backlog.md`, dejando explícito que es un resumen reconstruido y no el diario original sesión por sesión.
4. **Otros hallazgos de la revisión, de menor prioridad, sin corregir todavía:** el patrón de verificación de sesión/rol (`supabase.auth.getUser()` + `prisma.users.findUnique({ where: { authId } })` + chequeo de rol) está repetido en 29 archivos — es una decisión de arquitectura de Server Components ya documentada como intencional, no un bug, pero es candidato a un helper compartido a futuro; los `page.tsx` comparan el rol con string literal (`!== "TUTOR"`) mientras que casi todas las `lib/actions/*.ts` usan el enum `Rol.TUTOR` — funcionalmente equivalentes hoy, pero dos convenciones distintas para lo mismo; y un warning cosmético de eslint (`no-unused-vars`) sobre el parámetro `_bucket` del mock en `lib/supabase/storage.test.ts`, sin impacto en build ni pruebas.

**Verificación tras los dos cambios de código:** `eslint` limpio (mismo único warning cosmético preexistente); `tsc --noEmit` con el mismo patrón exacto de ruido conocido (61 líneas); `vitest run` con el resultado exacto de siempre (121 fallidas / 132 pasando); `next build` compiló todo el código antes del bloqueo de red de fuentes ya conocido. Cero regresiones — ningún archivo de lógica de negocio cambió de comportamiento, solo se movió código idéntico a un solo lugar.

Actualización anterior — 2026-09-05 — **Corrección de UX: se quitó la X duplicada del menú lateral en escritorio, a pedido del docente evaluador.**

El docente evaluador señaló que, en escritorio, con el menú lateral expandido, el botón de hamburguesa del header y la X dentro del panel hacían exactamente lo mismo (colapsar el menú) uno al lado del otro, sin que la X aportara una función clara. Diagnóstico: la X sí tiene un rol propio en pantallas angostas — ahí cierra el panel superpuesto, y el botón de hamburguesa del header queda tapado por el propio panel mientras está abierto, así que la X es el único control alcanzable en ese caso. En escritorio, en cambio, ambos controles están siempre visibles y hacen lo mismo.

**Cambio:** en `components/app-shell.tsx`, la X del panel pasa a estar oculta siempre en escritorio (`md:hidden` fijo, antes solo se ocultaba cuando el menú estaba colapsado). En escritorio el único control para colapsar/expandir queda siendo la hamburguesa del header; en móvil la X se mantiene sin cambios, con su función de cerrar el panel superpuesto.

**Verificación:** `eslint` sin errores; `tsc --noEmit` con el mismo patrón exacto de ruido conocido (61 líneas, sin categoría nueva); `vitest run` con el resultado exacto de siempre (121 fallidas / 132 pasando); `next build` compiló todo el código antes del bloqueo de red de fuentes ya conocido. No existe un archivo de pruebas dedicado a `app-shell.tsx`, así que no hay pruebas propias que revisar para este componente. Cambio puramente de una clase CSS condicional, sin tocar lógica ni estructura.

Transferido a la máquina del docente: `components/app-shell.tsx`.

Actualización anterior — 2026-09-05 — **US31 confirmada y cerrada por el docente: "ya lo revise, ahora si se ve mas grande. podemos dejarlo asi mientras tanto".**

Tras la cuarta vuelta de ajuste de tamaño (ver entrada de abajo), el docente revisó el resultado en su navegador y confirmó que ya se ve más grande y que se puede dejar así por ahora. Con esto, **US31 queda Hecha y confirmada**, sin más iteraciones de tamaño pendientes — ver `Backlog.md` para el detalle completo de las cuatro vueltas. No hubo cambios de código en este cierre, solo la confirmación del docente y la actualización de la documentación (`Backlog.md`, este archivo).

Actualización anterior — 2026-09-05 — **US31, cuarta vuelta: otro escalón de tamaño ("ok ya lo vi. si se ve mas grande pero podria ser mas grande aun").**

El docente confirmó que la tercera vuelta ya se veía más grande, pero pidió llevarlo todavía más lejos. Se subió otro escalón completo sobre cada medida de `components/course-content-item.tsx`: círculo de ícono (24→28), ícono (10→14), título (2xl/3xl→3xl/4xl), padding interno (8/10→10/12), espacio entre tarjetas en la página (8→10). Además, para que el resto no quedara fuera de proporción con tarjetas tan grandes: el botón "Marcar como visto" sube de tamaño `xs` a `sm` (`components/mark-content-viewed-button.tsx`); el texto en Markdown sube otro escalón en cada nivel (`components/markdown-content.tsx`); la previsualización de PDF pasa de 700px a 850px de alto (`components/document-content-list.tsx`).

**Verificación:** `eslint` sin errores en los 5 archivos tocados; `tsc --noEmit` con el mismo patrón exacto de ruido conocido (61 líneas, sin categoría nueva); `vitest run` con el resultado exacto de siempre (121 fallidas / 132 pasando); `next build` compiló todo el código nuevo antes del bloqueo de red de fuentes ya conocido. Cambio puramente de tamaños/clases CSS, ninguna consulta ni lógica tocada.

Transferidos a la máquina del docente: `components/course-content-item.tsx`, `components/mark-content-viewed-button.tsx`, `components/markdown-content.tsx`, `components/document-content-list.tsx`, `app/estudiante/cursos/[courseId]/page.tsx`.

Actualización anterior — 2026-09-05 — **US31, tercera vuelta: actividades agrandadas "al menos al doble", a pedido explícito del docente.**

Con el layout de dos columnas ya en su navegador, el docente insistió en que las actividades seguían viéndose pequeñas y pidió agrandarlas al menos al doble. Se duplicaron o casi las medidas clave de `components/course-content-item.tsx` (círculo de ícono, ícono, título, padding, espacio entre tarjetas) y se agrandó el contenido embebido: el video de YouTube dejó de estar encogido a 36rem fijos (ahora ocupa el ancho de su columna); el texto en Markdown y la previsualización de PDF (500px→700px) subieron un escalón.

**Verificación:** misma rutina de siempre, sin regresiones — ver detalle en la entrada de arriba (misma verificación se repitió en la cuarta vuelta).

Transferidos: `components/course-content-item.tsx`, `components/youtube-embed.tsx`, `components/markdown-content.tsx`, `components/document-content-list.tsx`, `app/estudiante/cursos/[courseId]/page.tsx`. `components/youtube-embed.tsx` y `components/document-content-list.tsx` son compartidos con `/tutor/cursos/[courseId]`, así que el mismo agrandado aplica también ahí.

Actualización anterior — 2026-09-05 — **US31, segunda vuelta: layout de dos columnas (contenido + barra lateral) para dejar de desaprovechar el ancho de pantalla.**

Primera vuelta: se creó `components/course-content-item.tsx` (Server Component) — cada contenido pasó de un `<li>` de texto pequeño a una tarjeta con ícono de color por tipo, numeración y título más grande, más un resumen de avance arriba de la lista. El docente confirmó que **seguía desaprovechando la pantalla**: "tiene algunos cambios pero la pantalla sigue desaprovechándose por el espacio tan pequeño. A los lados queda mucho espacio en blanco" — el problema real era el contenedor `max-w-5xl` centrado, que en monitores anchos deja franjas vacías enormes a los lados.

Segunda vuelta, mismo día: en vez de ensanchar las tarjetas (líneas de texto demasiado largas se leen peor), se rediseñó a un layout de dos columnas (`grid lg:grid-cols-[minmax(0,1fr)_320px]`, contenedor ampliado a `max-w-6xl`): contenido a la izquierda, barra lateral fija (`lg:sticky`) a la derecha con un componente nuevo, `components/course-content-outline.tsx` — resumen de avance + índice de navegación con enlaces internos (ancla `#contenido-<id>`) a cada contenido. En mobile la barra aparece primero; en desktop se mueve a la derecha, sticky. Usa el espacio lateral para algo funcional (como Canvas, la referencia que compartió el docente evaluador) sin tocar el modelo de datos de `Contenidos` (eso sigue siendo US30, pospuesta).

Transferidos: `components/course-content-item.tsx` (nuevo), `components/course-content-outline.tsx` (nuevo), `app/estudiante/cursos/[courseId]/page.tsx`.

Actualización anterior — 2026-09-05 — **Feedback del docente evaluador: dos historias nuevas definidas (US30, US31).**

El docente evaluador del proyecto revisó la plataforma y confirmó que la pantalla "Mis cursos" del Estudiante (rediseño v1/v2/v3 del 2026-09-04) **se puede dejar así por ahora**. Compartió capturas del LMS institucional de la Universidad del Valle (Canvas) como ejemplos de referencia de nivel visual para el resto de la plataforma, y señaló un problema concreto en la vista de contenidos de un curso del Estudiante. De esto se definieron:

- **US30** (Could): reorganizar el contenido de un curso en secciones plegables con indicador de estado, inspirado en Canvas — solo como referencia de nivel. Necesita antes una decisión de modelo de datos. Sigue `Por hacer`.
- **US31** (Should): la vista de detalle de curso del Estudiante debe aprovechar mejor el espacio y mostrar cada contenido con más peso visual — implementada en cuatro vueltas el mismo día y confirmada por el docente (ver entradas de arriba).

Actualización anterior — 2026-09-04 — **Verificación general + optimización de rendimiento del panel del Estudiante (v3 de la misma sesión).**

Con el rediseño visual v2 ya funcionando en el navegador del docente, pidió expresamente verificar que todo corriera bien, documentar si faltaba algo, y optimizar los tiempos de carga para que nada relentice la experiencia del LMS. Se hizo lo siguiente:

**Verificación:** `eslint` sin errores nuevos, `tsc --noEmit` sin ninguna categoría de error nueva frente al commit base (de paso, un intento de `next build` — que sigue sin poder completarse en este entorno de nube por no tener red hacia `fonts.googleapis.com`, limitación ya documentada — generó los tipos de rutas de Next.js que faltaban y eliminó un error de `LayoutProps` que venía arrastrándose de sesiones anteriores como ruido conocido), `vitest run` con el mismo resultado exacto que el commit base (121 fallidas / 132 pasando por el motivo ya conocido, cero regresiones). El intento de `next build` compiló con éxito **todo el código nuevo** (Tailwind v4, componentes, límites cliente/servidor) antes de toparse con el bloqueo de red de las fuentes — es una señal más fuerte que solo `tsc`/`eslint` de que no hay errores de bundling ocultos.

**Optimizaciones de rendimiento aplicadas (concretas, con motivo):**
1. **`components/course-card.tsx` volvió a ser un Server Component.** En la v2 era `"use client"` completo solo porque la insignia de "Completado" necesitaba disparar un confeti — eso obligaba a mandar el JavaScript de hidratación de la tarjeta entera (imagen, título, badge, barra de progreso) al navegador por cada curso, aunque nada de eso sea interactivo. Se extrajo esa única pieza interactiva a un componente nuevo y mínimo, `components/celebration-badge.tsx` (sí es `"use client"`, pero es lo único que lo necesita). El resto de la tarjeta —imagen/degradado, título, badge de estado, barra de progreso, animación de entrada, efecto hover del texto "Continuar"— quedó en HTML/CSS puro otra vez, sin JavaScript de hidratación por tarjeta.
2. **Carga diferida de imágenes de portada:** las primeras 3 tarjetas (las que casi siempre están sobre el pliegue) cargan de inmediato (`loading="eager"`); el resto usa `loading="lazy" decoding="async"` — menos peso de red en la carga inicial cuando un estudiante tiene muchos cursos.
3. **Dos consultas a la base de datos que no dependían una de la otra ahora corren en paralelo** (`Promise.all`): la de inscripciones/cursos y la de `ContentViews` (para la racha) — antes se esperaban en serie sin necesidad, pagando dos viajes de ida y vuelta a la base de datos uno detrás del otro en vez de uno solo.
4. El confeti (`canvas-confetti`) ya se importaba de forma diferida (`import()` dinámico) desde la v2, así que no pesa nada en la carga inicial de la página — se confirmó que sigue siendo así tras el refactor.

**Cosas que se revisaron y NO hacía falta tocar:** las animaciones CSS (`animate-flame-pulse`, entrada escalonada de las tarjetas, hover) son solo `transform`/`opacity`, económicas para el navegador, sin bucles de JavaScript. El menú lateral (`app-shell.tsx`) sigue siendo un componente de cliente por necesidad (tiene estado interactivo propio: colapsar/expandir) — no es algo nuevo de esta sesión ni específico del rediseño.

**Documentación de lo que falta (para que quede constancia):** el `next.config.ts` del proyecto sigue con la configuración por defecto, sin dominios de imágenes remotas configurados — por eso las portadas de curso siguen usando `<img>` normal en vez de `next/image` (que optimizaría formato/tamaño automáticamente); no se tocó en esta sesión por ser un cambio de alcance mayor y no pedido explícitamente. Si más adelante se quiere ese nivel de optimización de imágenes, hace falta decidir de qué dominio(s) vienen las imágenes que suben los tutores y agregarlos a `images.remotePatterns`.

Transferidos 3 archivos más al repositorio real vía el puente (`components/course-card.tsx`, `components/celebration-badge.tsx` nuevo, `app/estudiante/page.tsx`).

Actualización anterior — 2026-09-04 — **Rediseño visual v2: paleta y componentes "estilo Duolingo" en el panel del Estudiante — más vivo, animado y festivo.**

El docente revisó la primera versión del rediseño (ver entrada de abajo) y dio una devolución concreta: **"el diseño que hiciste es muy básico... quiero que sea mucho mejor que Chamilo, Chamilo es solo un ejemplo de LMS"**. Antes de rehacer nada se le preguntó qué se sentía básico específicamente (**el look visual**, no la cantidad de gamificación ni la densidad de información) y con qué referencia concreta comparar el nivel deseado (**Duolingo**). Se investigó la paleta y los patrones de UI reales de Duolingo (verde `#58CC02`, azul `#1CB0F6`, naranja `#FF9600`, dorado `#FFC800`; el botón 3D "presionable" con `box-shadow` de 4px que se hunde al hacer clic; la barra de progreso gruesa de 16px) antes de tocar código.

**Decisión de alcance:** el indigo de marca de toda la plataforma (Admin, Tutor, formularios) no cambia — solo se agregó una paleta nueva de acentos "de gamificación" (`--duo-green`, `--duo-orange`, `--duo-gold`, `--duo-blue`, cada uno con su tono oscuro para el borde 3D) usada puntualmente en el panel del Estudiante, para no desestabilizar zonas que todavía no se han rediseñado.

**Cambios concretos:**
- `app/globals.css`: paleta de acentos nueva (clara y oscura) registrada en `@theme inline` (genera automáticamente `bg-duo-green`, `from-duo-blue`, etc. como cualquier color de Tailwind), más dos animaciones a mano (`animate-flame-pulse` para el ícono de racha, `animate-pop-in` para las insignias) — `tw-animate-css` (ya instalado) no cubre pulsos continuos en reposo, solo entradas/salidas.
- `components/ui/button.tsx`: variante nueva `chunky` — el botón 3D presionable de Duolingo (borde inferior simulado con `box-shadow`, se hunde 4px al hacer clic).
- `components/ui/badge.tsx`: variante nueva `achievement` (dorada, con rebote de entrada) para la insignia de curso completado, en vez del verde plano anterior.
- `components/ui/progress.tsx`: nueva prop `size` (`default`/`lg`, 8px/16px de alto — la de 16px es la que ahora usan las tarjetas de curso).
- `components/course-card.tsx`: portada con degradado de color (rotando por la paleta nueva) en vez del gris con ícono de "sin imagen" cuando el curso no tiene portada propia, y un pequeño confeti (librería `canvas-confetti`, nueva dependencia, sin dependencias propias) la primera vez que este navegador ve un curso en 100% — una sola vez por navegador (marcado en `sessionStorage`), no en cada carga de página.
- `app/estudiante/page.tsx`: usa `CourseCard`; el saludo y la insignia de racha (fondo degradado naranja/dorado, llama animada) se ven notablemente más vivos que la v1.

**Nueva dependencia:** `canvas-confetti` (+ `@types/canvas-confetti`), instalada y agregada a `package.json`/`package-lock.json` — el docente corrió `npm install` y confirmó que quedó instalada correctamente.

*(La primera versión de este mismo rediseño, más abajo, describe la construcción original de la pantalla bandera del panel del Estudiante — colapso del menú lateral a íconos, migas de pan, racha calculada de `ContentViews.vistoEn`, y los componentes base `Progress`/`Avatar`/`Breadcrumbs` — que sigue vigente.)*

Actualización anterior — 2026-09-04 — **Rediseño visual, pantalla bandera: panel "Mis cursos" del Estudiante y menú lateral compartido, inspirados en Chamilo.**

El docente pidió una interfaz "moderna y muy intuitiva" para estudiantes de 10-20 años y tutores jóvenes de 25-40, usando el LMS Chamilo como referencia de estilo. Se acordaron tres decisiones antes de tocar código: (1) abordar primero **una sola pantalla bandera** — el panel del Estudiante; (2) gamificación **visible y motivadora**; (3) menú lateral que **colapsa a un riel de solo íconos** en vez de ocultarse del todo, más migas de pan.

**Componentes nuevos (reutilizables, para el resto de la plataforma en la siguiente fase):**
- `components/ui/progress.tsx`, `components/ui/avatar.tsx`, `components/breadcrumbs.tsx`, `lib/streak.ts` + `lib/streak.test.ts` (8 pruebas, racha de días activos calculada de `ContentViews.vistoEn`, sin migración nueva).

**Cambios en pantallas existentes:**
- `components/app-shell.tsx`: menú lateral colapsa a riel de íconos de 4rem en pantallas anchas en vez de ocultarse del todo; nuevo prop opcional `breadcrumbs`.
- `components/logout-button.tsx`: nuevo prop opcional `iconOnly`.
- `app/estudiante/page.tsx`: de lista vertical a grilla de tarjetas con tutor, progreso, insignia de completado, racha y migas de pan.

Actualización anterior — **01 al 03/09/2026 (reconstruida — ver nota arriba).** Las entradas originales sesión por sesión de este período no se conservaron en este archivo; este resumen se reconstruyó el 05/09/2026 a partir del detalle que sí sobrevivió en `Backlog.md`, así que documenta **qué se hizo y cuándo quedó validado**, sin el nivel de detalle de sesión de trabajo (comandos exactos, conteos de líneas de `tsc`) que sí tienen las entradas de arriba.

- **Épica Multi-docente completa (US24-US28), cerrada el 02/09/2026 y confirmada del todo el 03/09/2026.** Migración de `prisma/schema.prisma`: entidad `Espacios`, rol `SUPERADMIN`, `espacioId` en `Users` solo para Administrador/Tutor (Estudiante queda como cuenta global, sin `espacioId` — decisión de diseño tomada con el docente el 02/09 para que un mismo Estudiante pueda inscribirse en cursos de distintos docentes sin duplicar cuenta). **US24** (aislamiento de datos entre espacios): validada en navegador real — la sesión de Oscar Henao (Administrador del espacio de prueba "Castellano") en `/admin/usuarios` el 02/09 confirmó que solo ve su propia cuenta, ningún usuario de otros espacios. **US25** (Super Administrador crea espacios nuevos): validada el 02/09, el docente creó un espacio de prueba y confirmó que el nuevo Administrador queda acotado a su propio espacio. **US26** (compatibilidad del Administrador/Tutor existente, sin regresiones del MVP): confirmada del todo el 03/09/2026 con revisión de código de las 23 historias del MVP, `eslint`/`tsc`/suite completa de pruebas sin regresiones reales (se detectó y corrigió un error de tipos aislado en `storage.test.ts`, sin relación con esta épica — es el mismo archivo donde hoy, 05/09, queda un warning cosmético de `eslint` sobre un parámetro sin usar, residual de ese ajuste) y el run [CI #15](https://github.com/profefabio-dev/proyecto-lms/actions/runs/33696504610) en verde con cliente de Prisma real. **US27** (listado de espacios para el Super Administrador): validada el 02/09, listado completo con Administrador principal, Tutores, Estudiantes, Cursos y Estado funcionando con datos reales de los dos espacios del docente. **US28** (desactivar/reactivar un espacio completo): validada el 02/09 de punta a punta — el docente desactivó el espacio "Castellano" y confirmó que su Administrador no podía iniciar sesión, luego lo reactivó y confirmó que recuperó el acceso con la misma contraseña.
- **OP01** (Administrador/Tutor restablece la contraseña de un usuario que la olvidó): implementada en el Sprint 6.2, quedó anotada como pendiente de confirmación visual final del docente — no se encontró un registro posterior de esa confirmación explícita.
- **OP02** (script `scripts/reset-admin-passwords.ts`, restablece de una sola vez la contraseña de todos los Administradores): usado y confirmado por el docente el 02/09/2026, ante un incidente real de pérdida de contraseñas anotadas.
- **OP03** (Super Administrador restablece la contraseña del Administrador principal de cualquier espacio desde `/superadmin`): en GitHub desde el commit `bbea480`, confirmado en CI el 03/09/2026; usado con éxito por el docente el 02/09 para restablecer la contraseña de Oscar Henao y así terminar de probar US28 de punta a punta.

Actualización anterior — 2026-08-31 — **Las 23 historias del backlog quedan `Validado: Sí`.** El docente completó de punta a punta el recorrido de `Checklist_Validacion_Manual.md` (Admin → Tutor nuevo → Estudiante nuevo) y confirmó que no falló nada: US01, US02, US05, US06, US07, US09, US11, US12, US13, US18, US21 y US22 pasan de `No (pendiente revisión por pares/docente)` a `Validado: Sí`, cerrando la cola de validación manual que quedaba pendiente desde que se aceptó dejarla agrupada para el final en vez de bloquear el avance historia por historia (ver la entrada del 2026-08-31 sobre US20/US23 más abajo, donde se estableció ese acuerdo). Con esto, el backlog completo (23/23) queda tanto implementado como validado — ver "Cobertura de pruebas" al final de este documento. `Sprint_Planning.md` actualizado para reflejarlo.

Actualización anterior — 2026-08-31 — **Lista de chequeo única de validación manual, tal como pidió el docente.** Nuevo documento `Checklist_Validacion_Manual.md` (raíz del repositorio) que cubre las 12 historias que hoy están implementadas y con pruebas unitarias pasando pero sin `Validado: Sí` (US01, US02, US05, US06, US07, US09, US11, US12, US13, US18, US21, US22). En vez de una lista suelta historia por historia, está armada como **un solo recorrido continuo** (Admin → Tutor nuevo creado en el propio recorrido → Estudiante nuevo creado en el propio recorrido) para minimizar cuántas veces hay que iniciar/cerrar sesión — aprovecha que crear un Tutor (US02) y un Estudiante (US06) ya dispara la sincronización con Auth (US21), así que probar la creación también prueba el login de esa cuenta nueva unos pasos más adelante. Incluye instrucciones al final para volcar los resultados en `progress.md` fila por fila una vez completado. No aplica ninguna prueba unitaria (es un documento, no código) ni verificación de `eslint`/`tsc`.

Actualización anterior — 2026-08-31 — **Segundo pase de diseño visual: íconos, miniaturas de curso y estados vacíos más claros.** El docente pidió seguir con "más pulido visual" tras el primer pase (paleta, header, cards). Este pase se enfoca en detalles que ese primer pase no cubrió, sin tocar ninguna Server Action ni lógica de negocio — 13 archivos.

Cambios:
- **Íconos (`lucide-react`, ya era dependencia del proyecto pero no se usaba en ningún lado):** cada enlace de `components/site-header.tsx` ahora tiene su ícono (Panel, Tutores, Usuarios, Estudiantes, Mis cursos, Buscar); `components/logout-button.tsx` agrega el ícono de salir; las tarjetas de indicadores en `app/admin/page.tsx` y `app/tutor/page.tsx` ganan un ícono junto a cada etiqueta (Administradores, Tutores, Estudiantes, Cursos activos, Contenidos totales, Mis cursos, Estudiantes inscritos, Contenidos publicados).
- **Miniatura de imagen en cursos — un vacío real, no solo cosmético:** desde US07 los cursos tienen un campo `imagen` (URL) que el Tutor llena al crearlos, pero nunca se mostraba en ningún lado — se guardaba y ya. `app/tutor/cursos/page.tsx` pasa de tabla a grid de tarjetas con la miniatura del curso (o un ícono de marcador de posición si no tiene imagen); `app/estudiante/page.tsx` agrega la misma miniatura junto a cada curso inscrito (oculta en pantallas angostas para no romper el layout). Ninguna consulta a Prisma cambió — el campo `imagen` ya venía incluido.
- **Componente nuevo `components/empty-state.tsx`:** ícono + mensaje centrado en una caja de borde punteado, reemplaza el `<p className="text-muted-foreground">` suelto que tenían por separado 7 pantallas para su caso de "todavía no hay nada aquí" — mismo mensaje de texto en cada una, solo cambia la presentación. Aplicado en `app/estudiante/page.tsx`, `app/estudiante/cursos/[courseId]/page.tsx`, `app/admin/usuarios/page.tsx`, `app/admin/tutores/page.tsx`, `app/tutor/estudiantes/page.tsx` y `app/tutor/cursos/[courseId]/page.tsx` (dos casos en este último: estudiantes inscritos y contenido).
- **`components/assign-students-form.tsx`:** la lista de estudiantes para asignar a un curso pasó de labels sueltos sin estilo a filas con borde, separación y hover, con el checkbox nativo (`accent-primary`) en vez de sin estilo; el mensaje de "todos ya están inscritos" pasó de `text-gray-500` a `text-muted-foreground` (token, no color fijo).

**Verificación de este pase:** `npx eslint` sobre los 13 archivos tocados sale completamente limpio. Comparado con `git stash -u` sobre el mismo commit sin este cambio, `npx tsc --noEmit` pasa de 47 a 47 líneas — mismo número exacto, y el diff línea por línea confirma que cada una es el mismo error ya conocido (`implicitly has an 'any' type` por el cliente de Prisma sin generar) desplazado a un número de línea distinto por el código nuevo, ningún archivo ni patrón de error nuevo. **No se corrieron pruebas unitarias ni verificación manual en el navegador**, por la misma instrucción explícita del docente que ya aplicó al primer pase de diseño: es un cambio de presentación (íconos, imágenes, estructura JSX), ninguna Server Action ni consulta a Prisma cambió, y ninguno de los archivos de prueba de estas páginas inspecciona el DOM/markup renderizado (solo llamadas a Prisma/redirect) — mismo razonamiento ya documentado en la entrada del primer pase. Pendiente: confirmarlo visualmente cuando el docente agrupe la próxima ronda de pruebas.

Actualización anterior — 2026-08-31 — **Row Level Security (RLS) activado en las 6 tablas de Supabase, sin políticas.** Migración `prisma/migrations/20260831181412_enable_row_level_security/migration.sql` con `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` para `users`, `courses`, `course_users`, `contents`, `documents`, `content_views`.

**Por qué sin políticas, y qué problema resuelve realmente:** Prisma se conecta a Supabase con el rol `postgres`, dueño de las 6 tablas (las creó la migración inicial de Prisma). Postgres exime del RLS al dueño de una tabla por defecto —a menos que se use `FORCE ROW LEVEL SECURITY`, que esta migración deliberadamente NO usa—, así que activar RLS así **no cambia en nada el comportamiento de la aplicación**: las Server Actions y Server Components siguen leyendo y escribiendo exactamente igual que antes, cero riesgo de romper algo existente. Lo que sí cierra es un hueco real y hasta ahora no atendido: Supabase expone automáticamente una API REST pública (PostgREST) para cada tabla, usando los roles `anon`/`authenticated`; como ninguna de las 6 tablas tenía RLS activado nunca, esa API dejaba consultar cualquier tabla completa (`GET .../rest/v1/<tabla>?select=*`) sin pasar por la autorización de la app. Con RLS activado y sin políticas, esos dos roles quedan denegados por defecto en las 6 tablas, cerrando esa vía. No se escribieron políticas por usuario (del tipo `auth.uid() = ...`) porque no tienen forma de funcionar en esta arquitectura: `auth.uid()` se puebla a partir del JWT que PostgREST recibe en cada request, y la conexión de Prisma no propaga ningún JWT por consulta — es una conexión de servidor compartida, no una por usuario. Verificado con `grep -rn "\.from(" --include="*.ts" --include="*.tsx" app lib components` (excluyendo archivos de prueba) que la aplicación nunca usa el patrón `.from()` de consulta de tablas del cliente de Supabase en ningún punto — las únicas 3 coincidencias son referencias al bucket de Storage (`lib/supabase/storage.ts`), no a tablas — confirmando que este cambio no tiene ningún efecto funcional sobre la app.

**Cómo aplicarla (requiere conexión real a la base de datos, no se puede ejecutar desde este entorno de nube):**
```
npx prisma db execute --file prisma/migrations/20260831181412_enable_row_level_security/migration.sql --schema prisma/schema.prisma
npx prisma migrate resolve --applied 20260831181412_enable_row_level_security
npx prisma migrate status
```
El primer comando ejecuta el SQL directamente contra la base de datos real; el segundo le dice a Prisma que esa migración ya se aplicó (porque se aplicó por fuera de `prisma migrate dev`, con `db execute`, para no arriesgar un intento de recrear el esquema); el tercero confirma que el historial de migraciones queda sincronizado, sin nada pendiente.

No aplica ninguna prueba unitaria nueva (es una migración de base de datos, no código de la aplicación) ni cambia el resultado de `eslint`/`tsc --noEmit`. `Sprint_Planning.md` y `Objetivos_SMART.md` actualizados para reflejar la tarea como hecha.

Actualización anterior — 2026-08-31 — **Documentación ágil completa, requerida por las instrucciones del Proyecto Integrador 3.** Cinco documentos nuevos en la raíz del repositorio (y sincronizados a este Proyecto de Claude): `Descripcion_del_Proyecto.md` (contexto, visión y alcance, stakeholders, restricciones y riesgos), `Objetivos_SMART.md` (3-5 objetivos SMART por cada uno de los 5 sprints ya cerrados, documentados en retrospectiva con evidencia real de `progress.md`, más el Sprint 6 en curso), `Diagrama_de_Arquitectura.md` (Modelo C4 — Contexto, Contenedores y un nivel de Componentes principales — más dos diagramas de secuencia de flujo de datos y el stack tecnológico; todo en Mermaid embebido, verificado renderizando los 5 diagramas a SVG/PNG con `mermaid-cli` antes de darlos por buenos, ya que el tipo de diagrama `C4Context`/`C4Container` nativo de Mermaid no es confiable en GitHub — se usó `flowchart`/`sequenceDiagram` en su lugar), `Sprint_Planning.md` (Sprint Goal y Sprint Backlog por sprint, capacity planning con la velocidad real observada — ~20 puntos de historia por sprint sobre 101 SP totales — y la Definition of Done ya aplicada de facto en todo el proyecto, ahora formalizada por escrito), y `Herramientas_y_Metodologia.md` (qué herramientas de la lista sugerida por el docente se usaron realmente y por qué, más la metodología: Scrum adaptado a un equipo de una sola persona asistida por Claude). El Product Backlog Priorizado que también pide el enunciado ya existía como `Backlog.md` desde el inicio del proyecto — no se duplicó, los documentos nuevos lo referencian en vez de repetirlo. De paso se corrigió un comentario desactualizado en `prisma/schema.prisma` (el modelo `ContentViews` seguía describiendo el diseño automático de US19 que se reemplazó el 2026-08-31). No aplica ninguna prueba unitaria (son documentos, no código) ni verificación de `eslint`/`tsc`.

Actualización anterior — 2026-08-31 — **Primer pase de diseño visual de toda la plataforma.** El docente pidió avanzar rápido y priorizar ver progreso visual, dejando la ronda de pruebas manuales/automatizadas para cuando se puedan agrupar varias cosas a la vez — por eso esta entrada cubre 17 archivos en un solo pase en vez de historia por historia, y **no se corrió `npx vitest run` en esta sesión** (sí se corrió el diff de `tsc --noEmit` y `eslint`, ver abajo, porque son gratis y detectan errores reales sin depender del docente). Antes de este cambio la plataforma usaba el tema "neutral" por defecto de shadcn (gris/negro puro, sin ninguna identidad visual), el `<html lang="en">` estaba mal para una app en español, el título de pestaña seguía diciendo "Create Next App", y **no existía ningún header de navegación ni forma de cerrar sesión** — cada página vivía aislada, solo se podía navegar tecleando URLs o con los pocos enlaces sueltos de cada pantalla.

Cambios:
- **Paleta de marca** (`app/globals.css`): color primario indigo (`oklch(0.52 0.19 264)` en claro, más claro en oscuro), radius más suave (`0.75rem`), tokens `secondary`/`muted`/`accent`/`border` con el mismo tinte. Como `Button`, `Card`, `Input` ya usaban los tokens de shadcn (`bg-primary`, `text-muted-foreground`, etc.) en vez de colores fijos, este único cambio se propagó automáticamente a los 4 componentes de UI existentes sin tocarlos.
- **Metadata y `lang`** (`app/layout.tsx`): título/descripción reales de la plataforma, `lang="es"`.
- **3 componentes nuevos**: `components/ui/badge.tsx` (variantes default/secondary/outline/success/warning/destructive, mismo patrón `cva` que `Button`); `components/logout-button.tsx` (**no existía ninguna forma de cerrar sesión en la interfaz antes de esto** — vacío funcional real, no solo visual); `components/site-header.tsx` (barra de navegación por rol — enlaces distintos para Admin/Tutor/Estudiante, resalta la sección activa, muestra nombre+rol del usuario y el botón de cerrar sesión).
- **11 páginas** (`app/admin/page.tsx`, `app/admin/usuarios/page.tsx`, `app/admin/tutores/page.tsx`, `app/tutor/page.tsx`, `app/tutor/cursos/page.tsx`, `app/tutor/cursos/[courseId]/page.tsx`, `app/tutor/estudiantes/page.tsx`, `app/estudiante/page.tsx`, `app/estudiante/cursos/[courseId]/page.tsx`, `app/estudiante/buscar/page.tsx`, `app/login/page.tsx`): se agregó `<SiteHeader>` a todas las protegidas, contenedor consistente (`mx-auto max-w-5xl px-6 py-10`), los indicadores de Admin/Tutor pasaron de `<div>` sueltos a `<Card>`, las tablas ganaron encabezado con fondo `bg-muted/50` y hover por fila, los pills de estado pasaron a `<Badge>`, y todos los `text-gray-*`/`text-blue-600`/`bg-black` sueltos se reemplazaron por los tokens semánticos (`text-muted-foreground`, `text-primary`, `bg-primary`). También se restyled `components/content-order-controls.tsx` (US12) y `components/mark-content-viewed-button.tsx` (US19) para usar `Button`/`Badge` en vez de botones y spans con clases sueltas.
- **De paso, un vacío de seguridad real:** `app/admin/tutores/page.tsx` no tenía NINGUNA guarda de sesión/rol antes de este cambio (a diferencia de todas las demás páginas de Admin) — cualquier persona con sesión activa, sin importar su rol, podía entrar a `/admin/tutores` y crear tutores nuevos. Se agregó la misma guarda ya usada en el resto de páginas de Admin, porque hacía falta de todas formas para poder pasarle el usuario al header nuevo.
- **Qué NO se tocó a propósito:** `lib/course-status.ts` (el `className` de los badges de estado del Estudiante — "Activo"/"Finalizado"/"Borrador" — está verificado byte a byte en `lib/course-status.test.ts`; cambiarlo habría roto una prueba que hoy pasa, así que ese badge en particular se dejó con sus colores originales en vez de migrarlo a `<Badge>`); ninguna Server Action ni lógica de negocio.

**Verificación de este pase (agrupada, no historia por historia, como pidió el docente):** `npx eslint` sobre los 17 archivos tocados sale completamente limpio. Comparado con `git stash -u` sobre el mismo commit sin este cambio, `npx tsc --noEmit` pasa de 47 a 47 líneas — el mismo número exacto, y cada línea del diff es el mismo error ya conocido (`implicitly has an 'any' type` por el cliente de Prisma sin generar, y el `LayoutProps` global que tampoco existe en este entorno) desplazado a un número de línea distinto por el código nuevo — ningún archivo ni patrón de error nuevo. **No se corrieron las pruebas unitarias ni verificación manual en el navegador** — es un cambio puramente de `className`/estructura JSX (ningún archivo de lógica, Server Action, ni los que tienen pruebas con aserciones de `className` como `lib/course-status.ts`), así que el riesgo de regresión funcional es bajo, pero de todas formas queda pendiente confirmarlo cuando el docente agrupe la próxima ronda de pruebas. Pendiente entonces: correr `npm test` (no debería haber ningún cambio en el resultado, ya que ninguna prueba existente inspecciona el DOM/markup renderizado — se confirmó revisando que los archivos de prueba de estas páginas solo verifican llamadas a Prisma/redirect, no `className`); y ver visualmente en el navegador que el nuevo header, la paleta y las tarjetas se ven como se espera en cada rol.

Actualización anterior — 2026-08-31 — **Fase 5 (CI/CD) iniciada: workflow de GitHub Actions nuevo.** No es una historia del backlog (US01–US23, todas ya en `Hecho`), sino la fase de infraestructura descrita en `Guia_de_implementacion.md` que seguía sin empezar. Se agregó `.github/workflows/ci.yml`: corre en cada Pull Request hacia `main` y en cada push a `main`, con los pasos exactos que pide la guía (`npm run lint`, `npm run build`, `npm test`) más `npx prisma generate` antes (necesario porque el `postinstall` del proyecto no genera el cliente) y `npx tsc --noEmit` como paso extra, siguiendo el mismo Definition of Done ya usado historia por historia en este archivo. Usa variables de entorno de relleno (URLs/llaves con formato válido pero sin datos reales) definidas directamente en el workflow — **no son las credenciales reales del proyecto** y no deben serlo: ninguna ruta se conecta a la base de datos real durante `build` (las páginas con Prisma leen cookies de sesión, lo que las vuelve dinámicas y evita pre-renderizado) ni durante `test` (todo lo que toca Supabase está mockeado); solo hacen falta para que `lib/supabase/admin.ts`/`lib/supabase/client.ts` no truenen por variables indefinidas al cargarse. **Efecto secundario útil:** como GitHub Actions corre en un entorno con acceso de red completo, `prisma generate` ahí sí genera el cliente real (con los enums `Rol`/`EstadoUsuario`/etc.), así que las pruebas que hoy fallan en este entorno de nube por ese límite conocido (`toggle-user-status.test.ts`, 7/8 casos) deberían pasar ahí sin problema — y como las variables de entorno del job están disponibles directamente vía `process.env` (sin depender de que Vitest cargue `.env.local`), también debería resolverse ahí la falla de archivo completo de `create-student.test.ts`. Esto por fin da una confirmación automática de los 163 tests en un entorno limpio, en vez de depender solo de que el docente corra `npm test` a mano cada vez. **Pendiente — acciones manuales del docente, no se pueden hacer desde ninguna sesión de Claude:** (1) hacer push de este workflow a GitHub y revisar la pestaña "Actions" del repo para confirmar que el primer run pasa en verde — agregar aquí el enlace al run una vez exista; (2) conectar el repositorio a Vercel (Vercel → Add New → Project → importar desde GitHub) y configurar ahí las variables de entorno reales del proyecto (las mismas de `.env.local`: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, `DIRECT_URL`) — esto es una cuenta externa del docente, ninguna sesión de Claude tiene acceso a ella. Con eso, cada push a `main` desplegaría automáticamente y cada Pull Request generaría un preview, cerrando por completo la Fase 5.

Actualización anterior — 2026-08-31 — **Corrección cosmética: email y rol/estado pegados en las tablas de usuarios cuando el email es largo.** Detectado por el docente en `/admin/usuarios` (ver captura: "admin.prueba@proyecto-lms.testADMINISTRADOR" sin espacio entre columnas). La causa era que las celdas de esas tablas (`app/admin/usuarios/page.tsx` y, con el mismo problema de fondo, `app/tutor/estudiantes/page.tsx`) solo tenían relleno vertical (`py-2`) y ningún espacio horizontal entre columnas — un email largo simplemente llegaba hasta el borde de la siguiente celda. Se agregó `pr-4` a los encabezados y celdas de ambas tablas, y `break-all` a la celda de email para que uno muy largo corte de línea en vez de desbordar el layout. Cambio puramente de estilos (`className`), sin lógica nueva: no aplica ninguna prueba unitaria nueva (mismo criterio que el resto de componentes de solo-presentación del proyecto, como `YoutubeEmbed`); confirmado con `npx eslint` limpio y `npx tsc --noEmit` con exactamente el mismo número de líneas antes y después (comparado con `git stash -u`), es decir cero impacto en el resto del código. Pendiente: confirmar visualmente en el navegador que las columnas ya no se pegan.

Actualización anterior — 2026-08-31 — **US20/US23 verificadas manualmente en el navegador real: pasan a `Validado: Sí`.** Con la cuenta de Administrador se desactivó una cuenta de Estudiante de prueba desde `/admin/usuarios`; al intentar iniciar sesión con esa cuenta, el login falló con el mismo mensaje genérico "Credenciales incorrectas. Intenta de nuevo." (el comportamiento esperado, documentado en la entrada anterior a esta prueba: Supabase Auth rechaza el login por el "ban" sin distinguirlo de una contraseña incorrecta). Confirma que la revocación de acceso vía Supabase Auth (US23) es efectiva y no solo cosmética, y que el botón "Desactivar"/"Reactivar" del Administrador (US20) cumple su criterio de aceptación principal.

Actualización anterior — 2026-08-31 — **US19 (rediseño) verificada manualmente en el navegador real: pasa a `Validado: Sí`.** Con la cuenta de Estudiante y el curso "Introduccion a HTML" ya usados en pruebas anteriores, primero se limpiaron con Prisma Studio las 3 filas de `content_views` que habían quedado del diseño automático anterior — sin eso, el nuevo código correctamente seguía mostrando "✓ Visto" en los tres contenidos, ya que esas vistas sí habían sido registradas de verdad en su momento y el cambio no reescribe historial pasado, solo cómo se crean vistas nuevas. Con los registros limpios se confirmó el comportamiento esperado: el curso arrancó en 0% (0/3 contenidos), cada contenido mostró el botón "Marcar como visto" en vez de aparecer ya marcado, y al hacer clic en uno de ellos cambió a la insignia "✓ Visto" y el progreso subió correctamente en `/estudiante` (de 0% a 100% en este caso, consistente con haber marcado el contenido de prueba disponible). Cierra el criterio de aceptación de la historia con el diseño manual.

Actualización anterior — 2026-08-31 — **US19 rediseñada: de "marcar visto automáticamente al abrir la página" a un botón manual "Marcar como visto" por contenido.** Este cambio surgió de la verificación manual en el navegador real de la entrada anterior: al abrir `/estudiante/cursos/[courseId]` el progreso saltó de 0/3 a 100% sin haber reproducido el video ni abierto el PDF, solo por bajar la página con el scroll — la consecuencia exacta y fielmente implementada del diseño original ("se marca como visto en cuanto se abre la página", elegido explícitamente por el docente en su momento vía Planning Poker de diseño), pero que en la práctica no distingue "la página cargó" de "el estudiante realmente consumió el contenido". El docente confirmó el problema y aprobó este ajuste. **Diseño nuevo:** cada contenido visible dentro del detalle de un curso ahora muestra un botón "Marcar como visto" (o la insignia "✓ Visto" si ya se marcó); el progreso del curso en `/estudiante` solo cuenta los contenidos que el propio estudiante marcó explícitamente, no todos los que se mostraron en pantalla. Nueva Server Action `marcarContenidoVisto` (`lib/actions/mark-content-viewed.ts`): valida sesión, rol Estudiante, que el contenido exista y esté visible, y que el estudiante esté inscrito en el curso del contenido antes de registrar la vista — reutiliza `registrarContenidosVistos` de `lib/progress-tracking.ts` (sin cambios, ya soporta `skipDuplicates`) pero ahora recibe un solo `contentId` disparado por el usuario en vez de la lista completa de contenidos visibles disparada automáticamente. Nuevo componente cliente `components/mark-content-viewed-button.tsx` (`useActionState`, mismo patrón que `toggle-user-status-form.tsx`/`edit-email-form.tsx`). `app/estudiante/cursos/[courseId]/page.tsx` ya no llama a `registrarContenidosVistos` al cargar; en su lugar consulta con `prisma.contentViews.findMany` cuáles contenidos visibles ya fueron marcados por el estudiante, y renderiza el botón o la insignia según corresponda junto al título de cada contenido. **No hubo cambio de esquema ni migración nueva** — sigue usando el mismo modelo `ContentViews` de la entrada anterior, solo cambia qué acción dispara la escritura. 8 pruebas unitarias nuevas (7 en `lib/actions/mark-content-viewed.test.ts`, archivo nuevo — cubre sin sesión, rol incorrecto, `contentId` faltante, contenido inexistente, contenido oculto, estudiante no inscrito y el caso de éxito; +1 neto en `app/estudiante/cursos/[courseId]/page.test.ts`, que reemplaza la prueba anterior "registra como vistos automáticamente" por dos pruebas nuevas sobre la consulta de contenidos ya vistos) — las 18 pruebas de estos tres archivos combinados pasan en este entorno de nube, ya que ninguna depende del enum `Rol` (la Server Action nueva compara el rol como string plano, `usuarioActual.rol !== "ESTUDIANTE"`, igual que el resto de páginas de Estudiante). **Notas sobre esta sesión de trabajo:** comparado con `git stash -u` contra el mismo commit sin este cambio, `npx tsc --noEmit` pasa de 46 a 47 errores — el único nuevo es el mismo artefacto ya conocido (`Parameter 'visto' implicitly has an 'any' type` en el `.map()` sobre el resultado de `contentViews.findMany`), no un error de lógica nuevo. `npx eslint` sobre los archivos de código (sin las pruebas) sale limpio. Pendiente: revisión por pares/docente antes de marcarla como validada; falta re-verificar manualmente en el navegador con el nuevo diseño (confirmar que el botón aparece, que el progreso se queda en 0% hasta hacer clic, y que clicar lo marca y actualiza el porcentaje).

Actualización anterior — 2026-08-30 — **US17 verificada manualmente en el navegador real: pasa a `Validado: Sí`.** Con una cuenta de Estudiante, buscar "html" en `/estudiante/buscar` encontró correctamente el curso "Introduccion a HTML" y el contenido "que es html" (con la etiqueta "en Introduccion a HTML" indicando su curso). También se confirmó, aparte, que la migración de US19 (`content_views`) ya quedó aplicada en la base de datos real del docente y su archivo de migración subido a GitHub (`prisma/migrations/20260830203716_add_content_views`) — quedaba pendiente porque `npx prisma migrate dev` inicialmente falló por una causa no relacionada con el código: la CLI de Prisma no lee `.env.local` (solo `.env`), a diferencia de Next.js; se resolvió copiando `.env.local` a `.env` (ya está en `.gitignore`).

Actualización anterior — 2026-08-30: **US17 implementada y probada. Con esto, las 23 historias del backlog quedan implementadas** (falta revisión por pares/docente y verificación manual en la mayoría, ver "Cobertura de pruebas" abajo). El Estudiante ahora tiene una página de búsqueda nueva (`/estudiante/buscar`, enlazada desde `/estudiante` como "Buscar en mis cursos"): un cuadro de texto (formulario HTML normal, `method="get"`, sin JavaScript de por medio) que busca por palabra clave en el título y la descripción, tanto de cursos como de contenidos, cerrando el criterio de aceptación literal de la historia. **Decisión de diseño:** la búsqueda solo mira los cursos donde el Estudiante está inscrito y los contenidos visibles dentro de esos cursos — el mismo límite de acceso que ya aplica en el resto de `/estudiante` (verificación de inscripción desde US11, filtro de visibilidad desde US12) — para que la búsqueda no se convierta en una forma de "descubrir" cursos o contenido ajeno que de otra forma no se puede ver. `lib/search.ts` agrega `construirFiltroBusqueda(termino)`, función pura reutilizada para ambas consultas (cursos y contenidos) ya que el criterio de "título o descripción, sin distinguir mayúsculas" es idéntico en los dos casos; usa el filtro `contains` + `mode: "insensitive"` de Prisma sobre PostgreSQL. Sobre el requisito de "menos de 2 segundos": no se agregó ningún índice ni optimización especial — a esta escala de datos (decenas o cientos de cursos/contenidos por estudiante, no miles) una consulta `contains` simple ya responde muy por debajo de ese umbral; si el catálogo creciera mucho más adelante, ahí sí valdría la pena revisar índices de texto en Postgres. 8 pruebas unitarias nuevas (2 en `lib/search.test.ts` + 6 en `app/estudiante/buscar/page.test.ts`) — las 8 pasan en este entorno de nube, ya que ninguna depende del enum `Rol`. **Nota sobre esta sesión de trabajo:** al escribir la primera versión de `lib/search.test.ts` indexando directamente el arreglo `OR` (`filtro.OR[0].titulo...`), `npx tsc --noEmit` marcó un error real (`Object is possibly 'undefined'`, no el artefacto ya conocido del cliente de Prisma) — se corrigió reescribiendo esa prueba con `toEqual` sobre el objeto completo, igual que la primera. Comparado con `git stash -u` después de esa corrección, `npx tsc --noEmit` pasa de 44 a 46 errores — los 2 nuevos sí son el artefacto ya conocido (`Parameter 'curso'/'contenido' implicitly has an 'any' type` en `app/estudiante/buscar/page.tsx`, mismo patrón que en todas las historias anteriores que agregan un `.map()` después de un `findMany`). `npx eslint` sobre los archivos de código (sin las pruebas) sale limpio. Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador buscando un curso y un contenido reales.

Actualización anterior — 2026-08-30: **US20 y US23 implementadas y probadas juntas.** El Backlog ya marcaba a US20 como dependiente de US23 ("depende de US23 para que la revocación se refleje también en Supabase Auth"), así que se hicieron en el mismo cambio en vez de dejar US20 a medias con solo un campo cosmético. Un Administrador ahora puede desactivar o reactivar cualquier usuario (menos su propia cuenta, para no bloquearse a sí mismo por accidente) desde un botón nuevo en `/admin/usuarios`, junto al de editar email. `lib/supabase/sync-user.ts` agrega `setSyncedUserActiveState`, con el mismo patrón de compensación que `updateSyncedUserEmail` (US22): primero banea/desbanea en Supabase Auth (`ban_duration`, la única forma que ofrece la Admin API — no existe un "estado activo/inactivo" nativo), y si falla el guardado del campo `estado` en `Users` después, revierte el cambio en Auth. **Límite real de este enfoque, documentado explícitamente en el código:** la Admin API de Supabase puede bloquear inicios de sesión y refrescos de token nuevos de inmediato, pero no expone ninguna forma de invalidar por la fuerza un access token que ya se emitió antes de que expire por sí solo — así que, en teoría, alguien podría seguir con acceso hasta que su token expire (normalmente en el orden de una hora) incluso después de desactivarlo. Por eso `app/dashboard/page.tsx` (el único punto de despacho por el que pasa todo inicio de sesión, ya usado para US01/US05/US13) ahora también valida `estado === "ACTIVO"` y redirige a `/login?error=cuenta_desactivada` si no lo está — esta segunda capa no depende de que el token haya expirado. **No fue necesario ningún cambio de esquema:** el campo `Users.estado` (`ACTIVO`/`INACTIVO`) ya existía desde el diseño original de la base de datos, solo no se usaba en ningún lado todavía. 16 pruebas unitarias nuevas (5 en `lib/supabase/sync-user.test.ts` para `setSyncedUserActiveState` + 8 en `lib/actions/toggle-user-status.test.ts` + 1 en `app/dashboard/page.test.ts` para el nuevo redirect + `app/admin/usuarios/page.test.ts` sin casos nuevos, solo se amplió el mock de Supabase Auth que ya usaba desde US22). **Notas sobre esta sesión de trabajo:** `lib/actions/toggle-user-status.ts` sigue el patrón dominante del proyecto (`import { Rol } from "@prisma/client"` + `Rol.ADMINISTRADOR`, igual que `update-user-email.ts`/`assign-students.ts`), así que 7 de sus 8 pruebas **no corren con éxito en este entorno de nube** — fallan con `Cannot read properties of undefined (reading 'ADMINISTRADOR')` porque `Rol` no está definido sin el cliente de Prisma generado; se confirmó que no es una regresión ejecutando `lib/actions/update-user-email.test.ts` (ya en GitHub desde el Sprint 2), que falla exactamente igual (7/9) por la misma causa. Las 5 pruebas de `setSyncedUserActiveState` sí corren bien aquí porque no dependen de `Rol`. Comparado con `git stash -u`, `npx tsc --noEmit` pasa de 42 a 44 errores — los 2 nuevos son el mismo artefacto ya conocido, esta vez sobre `Rol` en el archivo nuevo y, por primera vez en el proyecto, sobre `EstadoUsuario` (import de tipo en `sync-user.ts`) — ninguno es un error de lógica. `npx eslint` sobre los archivos de código (sin las pruebas) sale limpio. Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador desactivando y reactivando un usuario real, y confirmando que no puede iniciar sesión mientras está desactivado.

Actualización anterior — 2026-08-29: **US19 implementada y probada.** El Estudiante ahora ve, junto a cada curso en `/estudiante`, una barra de progreso con el porcentaje de contenidos visibles ya vistos ("42% (5/12 contenidos)"), cerrando el criterio de aceptación de esta historia. **Decisión de diseño (elegida junto con el docente):** un contenido se marca como "visto" automáticamente la primera vez que el Estudiante abre la página de detalle del curso — no hay un botón manual de "marcar como completado" — consistente con que el resto de esa página ya muestra todo directamente (el video de US15 se reproduce embebido, el PDF de US16 se previsualiza embebido, el texto de US10 se renderiza directo) sin ningún clic adicional para "abrir" cada contenido. **Esto requirió el primer cambio de esquema de Prisma de todo el Sprint 4:** se agregó el modelo `ContentViews` (`contentId`, `userId`, `vistoEn`, con restricción única `@@unique([contentId, userId])` para que abrir la misma página varias veces no duplique registros ni falle) y sus relaciones en `Users` y `Contents`, en `prisma/schema.prisma`. **Acción pendiente crítica del docente, antes de poder probar esto de verdad:** este entorno de nube no tiene acceso de red a `binaries.prisma.sh` ni a `supabase.co`, así que no pudo generarse la migración ni el cliente de Prisma aquí — hace falta correr `npx prisma migrate dev --name add_content_views` (crea la tabla `content_views` en la base de datos real) y luego `npx prisma generate` (regenera el cliente con el modelo nuevo) en la máquina del docente antes de que la app funcione con este cambio. `lib/course-progress.ts` agrega `calcularProgreso(vistos, total)`, función pura que traduce esos dos conteos a un porcentaje entero (0 si el curso no tiene contenidos visibles, para evitar dividir entre cero). `lib/progress-tracking.ts` agrega `registrarContenidosVistos(userId, contentIds)`, que llama a `prisma.contentViews.createMany` con `skipDuplicates: true` — es una función simple llamada directo desde `app/estudiante/cursos/[courseId]/page.tsx`, no una Server Action con formulario, porque no hay ninguna acción del usuario que dispare el registro (se marca solo al cargar la página). `app/estudiante/page.tsx` amplía su consulta de inscripciones para traer los contenidos visibles de cada curso y los contenidos ya vistos del estudiante, y calcula el progreso por curso con `calcularProgreso`. 9 pruebas unitarias nuevas (4 en `lib/course-progress.test.ts`, 2 en `lib/progress-tracking.test.ts`, 1 nueva en `app/estudiante/cursos/[courseId]/page.test.ts`, 2 nuevas — una reescrita — en `app/estudiante/page.test.ts`) — las 9 pasan en este entorno de nube: a diferencia de las pruebas de US12 (que sí fallan aquí por depender del enum `Rol`), estas solo mockean `prisma.contentViews` como un objeto plano, así que no dependen del cliente de Prisma real para correr, aunque `tsc` sí marca el tipo como desconocido (ver nota abajo). **Notas sobre esta sesión de trabajo:** comparado con `git stash -u` contra el mismo commit sin este cambio, `npx tsc --noEmit` pasa de 37 a 42 errores — los 5 nuevos son el mismo artefacto ya conocido (`Parameter '...' implicitly has an 'any' type` en los `.map()`/`.filter()` que siguen a una consulta de Prisma), no errores de lógica nuevos; ninguno menciona `contentViews` directamente, lo que confirma que es el mismo límite de siempre (cliente sin regenerar) y no un problema del modelo nuevo en sí. `npx eslint` sobre los archivos de código (sin las pruebas) sale limpio. Pendiente: correr las migraciones en la máquina del docente (ver arriba) antes de cualquier otra verificación; revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador viendo el progreso avanzar al abrir contenidos reales.

Actualización anterior — 2026-08-29: **US18 implementada y probada.** Tanto el panel de Administrador (`app/admin/page.tsx`) como el de Tutor (`app/tutor/page.tsx`) ahora muestran indicadores clave sin necesidad de navegar a otras pantallas, cerrando el criterio de aceptación de esta historia. Del lado del Admin se agregó un quinto indicador, "Contenidos totales" (`prisma.contents.count()`, sin filtro — ya se habían agregado los cuatro anteriores en US04), ajustando la cuadrícula de tarjetas a `sm:grid-cols-3 lg:grid-cols-5`. Del lado del Tutor, la página **no tenía ningún indicador ni guarda de sesión/rol antes de esta historia** (solo dos enlaces); ahora muestra "Mis cursos" (`prisma.courses.count` sobre los cursos del tutor autenticado, vía `findMany({select:{id:true}})` y `.length`), "Estudiantes inscritos" (`prisma.courseUsers.findMany` con `distinct: ["userId"]` sobre todos los cursos del tutor, para no contar dos veces a un estudiante inscrito en varios de sus cursos) y "Contenidos publicados" (`prisma.contents.count` filtrado por esos mismos cursos). Igual que en US04, los indicadores se consultan en cada carga de página (Server Component sin caché) para reflejar siempre el estado actual de la base de datos. **De paso se corrigió otro vacío de seguridad, igual que en US04:** `app/tutor/page.tsx` no tenía guarda de sesión/rol — cualquier persona con sesión activa podía entrar directamente a `/tutor` sin ser Tutor. 3 pruebas unitarias nuevas en `app/tutor/page.test.ts` (archivo nuevo); `app/admin/page.test.ts` no gana un caso nuevo — su tercera prueba (ya existente desde US04) se amplió con una aserción más (`prisma.contents.count`). Las 3 nuevas pasan en este entorno de nube, ya que ninguno de los dos archivos usa el enum `Rol` de Prisma (comparan el rol como string plano, igual que US04/US14). **Notas sobre esta sesión de trabajo:** comparado con `git stash -u` contra el mismo commit sin este cambio, `npx tsc --noEmit` pasa de 36 a 37 errores — el único nuevo es el mismo artefacto ya conocido (`Parameter 'curso' implicitly has an 'any' type` en `app/tutor/page.tsx`, línea del `.map()` inmediatamente después de un `findMany`), causado por el cliente de Prisma sin generar en este entorno; se confirmó que no es una regresión comparando con el mismo patrón ya existente en `lib/actions/assign-students.ts` (líneas 59 y 66), en GitHub desde el Sprint 2, que produce exactamente el mismo tipo de error por la misma causa. `npx eslint` sobre los archivos de código (sin las pruebas) sale limpio; los archivos de prueba muestran los mismos avisos de `@typescript-eslint/no-explicit-any` por los `as any` de mockeo, ya documentados como convención preexistente del proyecto. **Confirmado con `npm test` en la máquina del docente: 124/124 pruebas pasan (121 previas + 3 nuevas), en 20 de 21 archivos — el único que falla es `create-student.test.ts`, la misma limitación conocida de Vitest (no carga `.env.local`), no relacionada con esta historia.** Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador con cuentas Admin y Tutor reales viendo sus indicadores.

Actualización anterior — 2026-08-29: **US12 implementada y probada.** El Tutor ahora puede reordenar y mostrar/ocultar los contenidos de un curso desde `app/tutor/cursos/[courseId]/page.tsx`. Se optó por dos botones "↑"/"↓" (campo de orden) en vez de arrastrar-soltar — el criterio de aceptación acepta cualquiera de las dos ("por arrastre o campo de orden"), y esta opción no necesita agregar una librería de drag&drop nueva al proyecto. `lib/actions/reorder-content.ts` (`moverContenido`) intercambia el valor de `orden` con el contenido vecino inmediato dentro del mismo curso (en una transacción de Prisma, para que nunca queden dos contenidos con el mismo `orden` a medio camino); si ya está en un extremo de la lista, no hace nada. `lib/actions/toggle-content-visibility.ts` (`alternarVisibilidadContenido`) invierte el campo `visible` existente. El componente `components/content-order-controls.tsx` (cliente, con `useActionState`) agrupa ambos controles por cada contenido, deshabilita "↑"/"↓" en los extremos de la lista, y muestra una insignia "Oculto" cuando corresponde. **Nota importante:** la restricción de que un Estudiante no vea contenido oculto ya existía desde US15/US16 (`app/estudiante/cursos/[courseId]/page.tsx` solo lista `contenidos.filter((contenido) => contenido.visible)`) — lo único que faltaba para US12 era darle al Tutor una forma de cambiar ese valor desde la interfaz, que es lo que agrega esta historia. 12 pruebas unitarias nuevas (6 en `lib/actions/reorder-content.test.ts`, 6 en `lib/actions/toggle-content-visibility.test.ts`). **Notas sobre esta sesión de trabajo:** a diferencia de US04/US14 (que usaban comparaciones de string plano para el rol), estos dos archivos siguen el patrón más común del proyecto (`import { Rol } from "@prisma/client"`, igual que `assign-students.ts`, `create-text-content.ts`, etc.), así que sus pruebas **no se pudieron correr con éxito en este entorno de nube** — fallan con `Cannot read properties of undefined (reading 'TUTOR')` porque `Rol` no está definido sin el cliente de Prisma generado. Se confirmó que esto no es una regresión nueva: el mismo `lib/actions/assign-students.test.ts`, ya en GitHub desde el Sprint 2, falla exactamente igual en este entorno por la misma causa. Comparado con `git stash -u`, `npx tsc --noEmit` pasa de 34 a 36 errores — los 2 nuevos son ese mismo artefacto (`Module '"@prisma/client"' has no exported member 'Rol'`) en los dos archivos nuevos. `npx eslint` sobre los archivos de código (sin las pruebas) sale limpio. Pendiente: confirmar las 12 pruebas nuevas con `npm test` en la máquina del docente (donde si corren, como el resto de pruebas que usan `Rol`); revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador reordenando y ocultando contenido real.

Actualización anterior — 2026-08-29: **US04 implementada y probada.** El panel de Administrador (`app/admin/page.tsx`) ahora muestra cuatro indicadores: cantidad de Administradores, Tutores y Estudiantes (por rol), y de cursos activos. `lib/admin-stats.ts` agrega `construirConteoPorRol()`, una función pura que normaliza el resultado de `prisma.users.groupBy({ by: ["rol"], _count: { _all: true } })` — Prisma solo devuelve una fila por cada rol que ya tiene al menos un usuario, así que esta función rellena en 0 los roles ausentes para que la UI no tenga que manejar ese caso aparte. "Cursos activos" cuenta los cursos con `estado: "PUBLICADO"` (el mismo mapeo "Activo" introducido en US14). Los indicadores se consultan en cada carga de la página (Server Component sin caché), así que siempre reflejan el estado actual de la base de datos — así se interpreta aquí el "actualizado en tiempo real" del criterio de aceptación, sin necesidad de WebSockets ni sondeo, consistente con cómo ya funciona el resto de la aplicación. **De paso se corrigió un vacío de seguridad:** `app/admin/page.tsx` no tenía ninguna guarda de sesión/rol antes de este cambio — cualquier persona con sesión activa (de cualquier rol) podía entrar directamente a `/admin` sin ser Administrador; ahora sigue el mismo patrón de guarda que el resto de páginas de Admin. 6 pruebas unitarias nuevas (3 en `lib/admin-stats.test.ts`, 3 en `app/admin/page.test.ts`, este último nuevo ya que la página no tenía pruebas antes) — las 6 pasan. **Notas sobre esta sesión de trabajo:** comparado con `git stash -u` contra el mismo commit sin este cambio, `npx tsc --noEmit` pasa de 33 a 34 errores — el único nuevo es el mismo artefacto ya conocido (`Module '"@prisma/client"' has no exported member 'Rol'` en `lib/admin-stats.ts`, por el cliente de Prisma sin generar en este entorno de nube), no un error de lógica nuevo. Además, al correr `npx eslint` sobre `app/admin/page.test.ts` aparecen 5 avisos de `@typescript-eslint/no-explicit-any` por los `as any` usados para mockear — **esto no es nuevo de US04**: es el mismo patrón de mockeo usado en absolutamente todos los demás archivos de prueba del proyecto desde el Sprint 2 (confirmado corriendo `eslint` sobre `create-course.test.ts`, ya en GitHub desde hace semanas, que tiene el mismo aviso); es una convención preexistente del proyecto, no algo que deba resolverse solo en esta historia. Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador con una cuenta Admin real viendo los cuatro indicadores.

Actualización anterior — 2026-08-29: **Sprint 4 iniciado: US14 implementada y probada.** El Estudiante ahora ve el estado de cada curso en el que está inscrito, no solo el título. `lib/course-status.ts` agrega `obtenerEstadoEstudiante()`, una función pura que traduce el estado interno del curso (`BORRADOR`/`PUBLICADO`/`ARCHIVADO`, pensado para el flujo de trabajo del Tutor) a lo que pide el criterio de aceptación de esta historia desde el punto de vista del Estudiante: `PUBLICADO` → "Activo", `ARCHIVADO` → "Finalizado" (y `BORRADOR` → "Borrador", caso de borde que en la práctica no debería verse, ya que un Tutor no debería asignar estudiantes a un curso sin publicar, pero el código no lo impide hoy). `app/estudiante/page.tsx` no necesitó cambiar su consulta a Prisma (`CourseUsers.findMany` ya traía el curso completo vía `include: { course: true }`), solo se agregó la insignia de estado junto a cada título de curso en el listado ("Mis cursos"). 3 pruebas unitarias nuevas en `lib/course-status.test.ts` cubren los tres estados — las 3 pasan, y las 3 pruebas existentes de `app/estudiante/page.test.ts` siguen pasando sin cambios (la consulta a Prisma no se tocó). **Nota sobre esta sesión de trabajo:** igual que en historias anteriores, este entorno en la nube no tiene acceso de red a `binaries.prisma.sh`, así que el cliente de Prisma no tiene los enums reales generados (incluido `EstadoCurso`); comparando con `git stash -u` contra el mismo commit sin este cambio, `npx tsc --noEmit` pasa de 31 a 33 errores — los 2 nuevos son exactamente ese mismo problema ya conocido (`Module '"@prisma/client"' has no exported member 'EstadoCurso'`, y el `switch` sin `default` que de ahí se desprende porque TypeScript no puede probar que cubre los tres casos sin el tipo real), no errores de lógica nuevos. Debe confirmarse limpio en un entorno con el cliente de Prisma generado (la máquina del docente). Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador con una cuenta de Estudiante real viendo las tres etiquetas.

Actualización anterior — 2026-08-29: **Segunda ronda de verificación manual en el navegador real: US03, US08, US10 y US15 pasan a `Validado: Sí`.** Con la cuenta de Administrador (tras el reinicio del computador que terminó de resolver la incidencia de red descrita abajo) se confirmó el listado de usuarios y el filtro por rol (`?rol=ESTUDIANTE`, `?rol=TUTOR`) de US03. Como Tutor se publicó un video de YouTube (US08) y un contenido de texto en Markdown con título, negrita y lista (US10), confirmando que el Markdown se renderiza como elementos reales (título grande, **negrita**, viñetas) y no como texto plano con los símbolos crudos. Como Estudiante inscrito se confirmó que ambos contenidos —video reproducible embebido y texto ya formateado— se ven correctamente en `/estudiante/cursos/[courseId]` (US15). Con esta ronda, **5 de 23 historias quedan formalmente `Validado: Sí`**: US03, US08, US10, US15 y US16.

Actualización anterior — 2026-08-29: **US16 verificada manualmente en el navegador real, en ambos roles.** Con el bucket de Storage y `.env.local` ya funcionando en la máquina del docente, se subió un PDF de prueba (`Horario.pdf`) como Tutor y se confirmó que se previsualiza embebido en el navegador (miniatura, zoom, controles de página/descarga) tanto en la vista del Tutor (`app/tutor/cursos/[courseId]/page.tsx`) como en la del Estudiante inscrito (`app/estudiante/cursos/[courseId]/page.tsx`), usando el componente compartido `components/document-content-list.tsx` y `esDocumentoPdf()` en `lib/supabase/storage.ts`. Esto cierra el criterio de aceptación de la historia — pasa a `Validado: Sí`. Aprovechando la sesión también se diagnosticó y resolvió un problema de lentitud extrema (peticiones de varios minutos) en el login y la carga de páginas en la máquina del docente: causado por Windows prefiriendo IPv6 en una red donde esa ruta está degradada, afectando tanto al middleware de Node.js (`proxy.ts`) como, de forma independiente, al motor de Prisma (proceso aparte en Rust que no hereda la configuración de red de Node) **y también a las llamadas de Supabase Auth hechas directamente desde el navegador** (el login en sí, que es 100% cliente). Se corrigió con `NODE_OPTIONS=--dns-result-order=ipv4first` para el lado de Node y, para el resto (Prisma y el navegador), con un ajuste a nivel de Windows (preferir IPv4 sobre IPv6 en el registro, `DisabledComponents=0x20`) — **este ajuste requiere reiniciar el computador por completo para tomar efecto**; el primer intento de login de Administrador después de aplicar el cambio en el registro pero sin reiniciar todavía se quedó pegado de nuevo (confirmando que el registro por sí solo no basta), y quedó resuelto por completo tras el reinicio. Tiempos de carga finales: ~2.2 segundos, normales. Detalle completo en `Estado_de_sesion.md`. Este era un problema del entorno de red del docente, no del código de la aplicación.

Actualización anterior — 2026-08-28: US10 implementada y probada: el Tutor ya puede publicar contenido de tipo texto en un curso, con formato enriquecido en Markdown (títulos con "#", listas con "-" y negrita con "**texto**"). Server Action `crearContenidoTexto` (`lib/actions/create-text-content.ts`) sigue exactamente el mismo patrón que US08/US09: valida sesión y rol Tutor, valida título/descripción/contenido con Zod, verifica que el curso pertenezca al tutor autenticado y crea el registro en `Contents` (`tipo: TEXTO`) al final del orden actual. Se agregó la dependencia `react-markdown` (10.1.0) para convertir el Markdown guardado en elementos React reales en vez de HTML crudo — evita abrir una vía de XSS con contenido escrito por un Tutor. Nuevo componente `components/markdown-content.tsx` (usado tanto en `app/tutor/cursos/[courseId]/page.tsx` como en `app/estudiante/cursos/[courseId]/page.tsx`, igual que se hizo con el video en US15 y el documento en US09) y formulario `components/create-text-content-form.tsx` con un textarea simple (sin editor WYSIWYG) y una nota de ayuda sobre la sintaxis admitida. 7 pruebas unitarias nuevas (`lib/actions/create-text-content.test.ts`) — las 7 pasan. Verificado con la suite completa (`npm test`, en varios lotes): 100/100 tests en 15 archivos, y con `npx eslint` y `npx tsc --noEmit` sin errores. Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador publicando contenido de texto real; no se agregó una prueba de renderizado dedicada para `MarkdownContent` porque el proyecto no tiene todavía una librería de testing de UI con DOM (mismo criterio ya aplicado a `YoutubeEmbed` en US08, que tampoco tiene prueba propia).

Actualización anterior — 2026-08-28: US09 implementada y probada: un Tutor ya puede subir documentos (PDF, Word) a un curso y tanto el Tutor como los Estudiantes inscritos pueden descargarlos. `lib/supabase/storage.ts` agrega las utilidades de Supabase Storage (bucket privado `documentos`): validación de tipo MIME permitido, límite de tamaño de 10 MB, subida (`subirDocumentoAStorage`), borrado (`eliminarDocumentoDeStorage`) y generación de URLs de descarga firmadas de corta duración (`crearUrlDescarga`) en vez de una URL pública fija, ya que el bucket es privado. Server Action `subirDocumento` (`lib/actions/create-document-content.ts`) valida sesión y rol Tutor, valida título/descripción con Zod, valida el archivo adjunto (tipo y tamaño), verifica que el curso pertenezca al tutor autenticado, sube el archivo a Storage y crea el registro anidado en `Contents`+`Documents`; sigue el mismo patrón de compensación de US21/US22 pero en sentido inverso (primero Storage, luego base de datos): si falla el guardado en Prisma después de subir el archivo, se borra el archivo de Storage para no dejarlo huérfano. Formulario `components/upload-document-form.tsx` conectado a `app/tutor/cursos/[courseId]/page.tsx`. Del lado del Estudiante, `app/estudiante/cursos/[courseId]/page.tsx` se extendió (igual que se hizo con el video en US15) para listar los documentos de cada contenido visible con un enlace de descarga generado en el servidor en cada carga de la página. 16 pruebas unitarias nuevas (7 en `lib/supabase/storage.test.ts`, 9 en `lib/actions/create-document-content.test.ts`) — las 16 pasan; se ajustó `app/estudiante/cursos/[courseId]/page.test.ts` (mockeando `@/lib/supabase/storage`) por el mismo motivo que en US22: la página ahora importa en cadena el cliente admin de Supabase. Verificado con la suite completa (`npm test`, en dos lotes): 93/93 tests en 14 archivos, y con `npx eslint` y `npx tsc --noEmit` sin errores. **Pendiente crítico — acción manual del docente:** el bucket privado `documentos` debe crearse a mano una sola vez en el panel de Supabase (Storage → New bucket → nombre `documentos` → Private) antes de que esta funcionalidad pueda usarse en producción; esta sesión de trabajo no tiene acceso de red a `supabase.co` (bloqueado por la lista blanca de salida del entorno) y no pudo crear ni verificar el bucket. Las pruebas unitarias no dependen del bucket real (mockean Supabase Storage por completo) así que pasan de todas formas. Pendiente además: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador subiendo y descargando un documento real una vez exista el bucket; US16 (previsualización de PDF en el navegador, como historia formal del Estudiante) queda para una iteración posterior — el enlace de descarga ya implementado cubre parte de su criterio de aceptación, pero no tiene pruebas dedicadas propias todavía. **(Nota: ya se creó el bucket "documentos" en Supabase el 2026-08-28, según confirmación del docente.)**

Actualización anterior — 2026-08-28: US15 implementada y probada: un Estudiante ya puede reproducir los videos de un curso donde está inscrito. Como todavía no existía ninguna pantalla para el Estudiante más allá del placeholder de `/estudiante`, se construyó el mínimo necesario: `app/estudiante/page.tsx` lista sus cursos inscritos (vía `CourseUsers`) — un adelanto mínimo de US14, sin las etiquetas de estado activo/finalizado que pide esa historia completa — y `app/estudiante/cursos/[courseId]/page.tsx` muestra el detalle del curso con su contenido, reutilizando `components/youtube-embed.tsx` de US08. La página verifica que el estudiante esté inscrito en el curso (`CourseUsers`) antes de mostrar el contenido — devuelve 404 si no — cerrando así la restricción de acceso que había quedado pendiente desde US11; además solo muestra los contenidos con `visible: true`. Pausar/retroceder/avanzar lo da gratis el reproductor embebido de YouTube, no requirió código propio. 8 pruebas unitarias nuevas (3 en `app/estudiante/page.test.ts`, 5 en `app/estudiante/cursos/[courseId]/page.test.ts`) — las 8 pasan. Verificado con la suite completa (`npm test`, en dos lotes): 77/77 tests en 12 archivos, y con `npx eslint` y `npx tsc --noEmit` sin errores. Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador con una cuenta de Estudiante real; US14 completa (estado activo/finalizado) queda para el Sprint 4 como estaba planeado.

Actualización anterior — 2026-08-28: US08 implementada y probada: contenido de tipo video para un curso. Utilidad `extraerYoutubeId`/`construirEmbedUrl`/`esUrlDeYoutubeValida` (`lib/youtube.ts`) reconoce los formatos comunes de enlace de YouTube (`watch?v=`, `youtu.be/`, `/embed/`, `/shorts/`). Server Action `crearContenidoVideo` (`lib/actions/create-video-content.ts`) valida sesión y rol Tutor, verifica que el curso pertenezca al tutor autenticado, valida la URL con Zod (`.url()` + refine con `esUrlDeYoutubeValida`) y crea el registro en `Contents` (`tipo: VIDEO`, agregado al final del orden actual). Página de detalle de curso (`app/tutor/cursos/[courseId]/page.tsx`) lista el contenido publicado y reproduce cada video embebido (`components/youtube-embed.tsx`) sin salir de la plataforma, y agrega el formulario de publicación (`components/create-video-content-form.tsx`). 20 pruebas unitarias nuevas (13 en `lib/youtube.test.ts`, 7 en `lib/actions/create-video-content.test.ts`) — las 20 pasan. Verificado con la suite completa (`npm test`, corrida en dos lotes por el tiempo de Dropbox): 69/69 tests en 10 archivos, y con `npx eslint` y `npx tsc --noEmit` sin errores. Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador publicando un video real; la vista del Estudiante para reproducir estos videos es US15 (Sprint 3, todavía por hacer).

Actualización anterior — 2026-08-28: US22 implementada y probada: `updateSyncedUserEmail` (`lib/supabase/sync-user.ts`) sincroniza el email entre Supabase Auth y `Users` siguiendo el mismo patrón de compensación de US21 — primero actualiza en Auth (si falla, nunca toca la base de datos) y, si el guardado en `Users` falla después, revierte el email en Auth para no dejar las dos fuentes desincronizadas. Server Action `actualizarEmailUsuario` (`lib/actions/update-user-email.ts`) valida sesión y autoriza: un Administrador puede editar el email de Tutores y Estudiantes, un Tutor solo el de Estudiantes. Formulario en línea (`components/edit-email-form.tsx`) conectado a `app/admin/usuarios/page.tsx` y a `app/tutor/estudiantes/page.tsx`. 14 pruebas unitarias nuevas (5 en `lib/supabase/sync-user.test.ts`, 9 en `lib/actions/update-user-email.test.ts`) — las 14 pasan; se ajustó también `app/admin/usuarios/page.test.ts` (mockeando `@/lib/supabase/sync-user`) porque la página ahora importa en cadena el cliente admin de Supabase. Verificado con la suite completa (`npm test`): 49/49 tests en 8 archivos, y con `npx eslint` y `npx tsc --noEmit` sin errores. Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador editando un email real.

Actualización anterior — 2026-08-28: US03 implementada y probada: página `app/admin/usuarios/page.tsx` (Server Component) protegida por sesión + rol Administrador (mismo patrón de guarda que las páginas de Tutor), que lista todos los usuarios del sistema (nombre, email, rol y estado) con filtro por rol vía query param (`?rol=ADMINISTRADOR|TUTOR|ESTUDIANTE`); un valor de rol inválido en la URL se ignora y muestra el listado completo. Enlace agregado desde `app/admin/page.tsx` ("Ver todos los usuarios"). 6 pruebas unitarias automatizadas (`app/admin/usuarios/page.test.ts`, mockeando sesión y Prisma) — las 6 pasan. Verificado con la suite completa (`npm test`): 35/35 tests en 7 archivos, y con `npx eslint` y `npx tsc --noEmit` sin errores. Pendiente: revisión por pares/docente antes de marcarla como validada; falta verificación manual en el navegador con una cuenta Admin real.

Actualización anterior — 2026-08-27: US11 implementada y probada: Server Action `asignarEstudiantes` (`lib/actions/assign-students.ts`) valida sesión y rol Tutor, verifica que el curso pertenezca al tutor autenticado (evita asignar a cursos ajenos), filtra estudiantes ya inscritos y crea los registros en `CourseUsers`. Página de detalle de curso (`app/tutor/cursos/[courseId]/page.tsx`) muestra estudiantes inscritos y formulario de asignación (`components/assign-students-form.tsx`); el listado de cursos (`app/tutor/cursos/page.tsx`) enlaza a cada detalle. 6 pruebas unitarias automatizadas (`lib/actions/assign-students.test.ts`, mockeando sesión y Prisma) — las 6 pasan. Verificado manualmente asignando un estudiante real a un curso real (se movió correctamente a "Estudiantes inscritos"). Pendiente: revisión por pares/docente antes de marcarla como validada; falta la restricción real de acceso al contenido para estudiantes no asignados (se resolverá junto con las historias de contenido del Sprint 3).

Actualización anterior — 2026-08-27: US07 implementada y probada: Server Action `crearCurso` (`lib/actions/create-course.ts`) valida sesión y rol Tutor, valida datos con Zod (título, descripción, URL de imagen obligatoria, estado Borrador/Publicado), y crea el registro en `Courses` asociado al tutor autenticado. Formulario (`components/create-course-form.tsx`) y listado (`app/tutor/cursos/page.tsx`) conectados al panel de Tutor. 5 pruebas unitarias automatizadas (`lib/actions/create-course.test.ts`, mockeando sesión y Prisma) — las 5 pasan. Verificado manualmente creando un curso real desde la interfaz (aparece en la tabla con su estado). Nota: el campo "imagen" por ahora es una URL de texto, no una subida de archivo real; eso quedaría como historia aparte si el docente lo requiere. Pendiente: revisión por pares/docente antes de marcarla como validada.

Actualización anterior — 2026-08-27: US06 implementada y probada: Server Action `crearEstudiante` (`lib/actions/create-student.ts`) valida sesión y rol Tutor, valida datos con Zod, genera contraseña temporal y llama a `createSyncedUser` (US21) para dar de alta al estudiante en Supabase Auth y en `Users` en la misma operación. Formulario (`components/create-student-form.tsx`) y listado (`app/tutor/estudiantes/page.tsx`) conectados al panel de Tutor. 5 pruebas unitarias automatizadas (`lib/actions/create-student.test.ts`, mockeando sesión, Prisma y `createSyncedUser`) — las 5 pasan. Verificado manualmente creando un estudiante real desde la interfaz e iniciando sesión con él (redirige correctamente a `/estudiante`). Pendiente: revisión por pares/docente antes de marcarla como validada.

Actualización anterior — 2026-08-26: US02 implementada y probada: Server Action `crearTutor` (`lib/actions/create-tutor.ts`) valida sesión y rol Administrador, valida datos con Zod, genera contraseña temporal y llama a `createSyncedUser` (US21) para dar de alta al tutor en Supabase Auth y en `Users` en la misma operación. Formulario (`components/create-tutor-form.tsx`) y listado (`app/admin/tutores/page.tsx`) conectados al panel de Admin. 5 pruebas unitarias automatizadas (`lib/actions/create-tutor.test.ts`, mockeando sesión, Prisma y `createSyncedUser`) — las 5 pasan. Verificado manualmente creando un tutor real desde la interfaz (login exitoso con la contraseña temporal generada). Pendiente: revisión por pares/docente antes de marcarla como validada.

Actualización anterior — 2026-08-26: US21 implementada y probada: `lib/supabase/sync-user.ts` crea el usuario en Supabase Auth y su registro vinculado en `Users` (por `authId`), con reversión automática (borra el usuario de Auth) si falla el guardado en la base de datos. Verificado manualmente con un script (`scripts/test-sync-user.ts`) contra Supabase real, y con 3 pruebas unitarias automatizadas (`lib/supabase/sync-user.test.ts`, mockeando Supabase Auth y Prisma) — las 3 pasan.

Leyenda:
- **Implementado:** No iniciado / En progreso / Sí
- **Pruebas unitarias:** No / Parcial / Sí (indicar archivo(s) de test)
- **Pruebas pasan:** N/A / No / Sí
- **Validado:** No / Sí (revisión por pares + criterios de aceptación verificados)

| ID | Sprint | Implementado | Pruebas unitarias | Pruebas pasan | Validado | Patrón/Práctica aplicada | Notas |
|----|--------|---------------|--------------------|-----------------|----------|---------------------------|-------|
| US01 | 1 | Sí | Sí (`app/dashboard/page.test.ts`) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Component + redirect() de Next.js | Login funcional, verificado manualmente (redirige correctamente según rol) |
| US02 | 2 | Sí | Sí (`lib/actions/create-tutor.test.ts`, 5 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Action + validación Zod + autorización server-side (rol Administrador) + patrón de compensación heredado de US21 | `crearTutor` en `lib/actions/create-tutor.ts`. Verificado manualmente creando un tutor real desde `app/admin/tutores/page.tsx` (login confirmado con contraseña temporal) |
| US03 | 2 | Sí | Sí (`app/admin/usuarios/page.test.ts`, 6 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-29: listado completo y filtro `?rol=` funcionando con cuenta Admin real) | Server Component + autorización server-side (rol Administrador) + filtro por query param (`?rol=`) | Listado en `app/admin/usuarios/page.tsx`; enlazado desde `app/admin/page.tsx` |
| US04 | 4 | Sí | Sí (`lib/admin-stats.test.ts`, 3 casos + `app/admin/page.test.ts`, 3 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-29: las cuatro tarjetas de indicadores se ven correctamente en `/admin` con cuenta Administrador real) | Server Component + función pura de normalización (`construirConteoPorRol`) + guarda de sesión/rol (agregada en esta historia, no existía antes) | `app/admin/page.tsx` muestra Administradores/Tutores/Estudiantes y Cursos activos (`estado: PUBLICADO`), consultados en cada carga de página. Corrige además un vacío de seguridad: la página no tenía guarda de rol antes de US04 |
| US05 | 1 | Sí | Sí (`app/dashboard/page.test.ts`) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Component + redirect() de Next.js | Login Tutor verificado manualmente end-to-end (login real → `/tutor`) |
| US06 | 2 | Sí | Sí (`lib/actions/create-student.test.ts`, 5 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Action + validación Zod + autorización server-side (rol Tutor) + patrón de compensación heredado de US21 | `crearEstudiante` en `lib/actions/create-student.ts`. Verificado manualmente creando un estudiante real desde `app/tutor/estudiantes/page.tsx` y confirmando su login (redirige a `/estudiante`) |
| US07 | 2 | Sí | Sí (`lib/actions/create-course.test.ts`, 5 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Action + validación Zod + autorización server-side (rol Tutor) | `crearCurso` en `lib/actions/create-course.ts`. Verificado manualmente creando un curso real desde `app/tutor/cursos/page.tsx`. **Actualizado el 2026-09-08 (OP04):** además de pegar una URL, ahora se puede subir la imagen desde el computador — ver `OP04` en `Backlog.md` |
| US08 | 3 | Sí | Sí (`lib/youtube.test.ts`, 13 casos + `lib/actions/create-video-content.test.ts`, 7 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-29: video de YouTube publicado y reproducido embebido) | Server Action + validación Zod (URL + refine) + autorización server-side (curso debe pertenecer al tutor) | `crearContenidoVideo` en `lib/actions/create-video-content.ts`; parseo de URL en `lib/youtube.ts`. UI en `app/tutor/cursos/[courseId]/page.tsx` (`components/create-video-content-form.tsx`, `components/youtube-embed.tsx`) |
| US09 | 3 | Sí | Sí (`lib/supabase/storage.test.ts`, 7 casos + `lib/actions/create-document-content.test.ts`, 9 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Action + validación Zod + autorización server-side (curso debe pertenecer al tutor) + patrón de compensación (Storage primero, borra el archivo si falla la base de datos) | `subirDocumento` en `lib/actions/create-document-content.ts`; utilidades de Supabase Storage en `lib/supabase/storage.ts`. UI en `components/upload-document-form.tsx` (Tutor) y en `app/tutor/cursos/[courseId]/page.tsx` / `app/estudiante/cursos/[courseId]/page.tsx` (listado + descarga con URL firmada). El bucket privado `documentos` ya fue creado en Supabase Storage; verificado manualmente subiendo y descargando `Horario.pdf` real (2026-08-29) |
| US10 | 3 | Sí | Sí (`lib/actions/create-text-content.test.ts`, 7 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-29: contenido con título, negrita y lista renderizado correctamente, visto también por el Estudiante) | Server Action + validación Zod + autorización server-side (curso debe pertenecer al tutor) + Markdown renderizado como elementos React (`react-markdown`, sin `dangerouslySetInnerHTML`) | `crearContenidoTexto` en `lib/actions/create-text-content.ts`. UI en `components/create-text-content-form.tsx` y `components/markdown-content.tsx`, conectada en `app/tutor/cursos/[courseId]/page.tsx` y `app/estudiante/cursos/[courseId]/page.tsx` |
| US11 | 2 | Sí | Sí (`lib/actions/assign-students.test.ts`, 6 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Action + validación Zod + autorización server-side (curso debe pertenecer al tutor) + filtrado de duplicados | `asignarEstudiantes` en `lib/actions/assign-students.ts`. Verificado manualmente asignando un estudiante real desde `app/tutor/cursos/[courseId]/page.tsx` |
| US12 | 4 | Sí | Sí (`lib/actions/reorder-content.test.ts`, 6 casos + `lib/actions/toggle-content-visibility.test.ts`, 6 casos) | Sí (confirmado con `npm test` en la máquina del docente el 2026-08-29: 121/121 pruebas pasan) | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Action + validación Zod + autorización server-side (contenido → curso → tutor) + transacción de Prisma para el intercambio de `orden` | `moverContenido` en `lib/actions/reorder-content.ts`, `alternarVisibilidadContenido` en `lib/actions/toggle-content-visibility.ts`. UI en `components/content-order-controls.tsx`, conectada en `app/tutor/cursos/[courseId]/page.tsx`. La restricción de visibilidad del lado del Estudiante ya existía desde US15/US16 |
| US13 | 1 | Sí | Sí (`app/dashboard/page.test.ts`) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Component + redirect() de Next.js | Login Estudiante cubierto por la misma lógica de despacho por rol |
| US14 | 4 | Sí | Sí (`lib/course-status.test.ts`, 3 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-29: el curso "Introduccion a HTML", que quedó en estado Borrador al crearse, se muestra correctamente con la etiqueta "Borrador" — confirma que el mapeo refleja el estado real del curso, no un valor fijo) | Server Component + función pura de mapeo de estado (`obtenerEstadoEstudiante`) | `app/estudiante/page.tsx` etiqueta cada curso inscrito como "Activo" (PUBLICADO), "Finalizado" (ARCHIVADO) o "Borrador" (caso de borde) usando `lib/course-status.ts`; no cambió la consulta a Prisma. **Nota para el backlog:** hoy no existe forma de editar el estado de un curso después de creado (solo se define al crearlo en `create-course-form.tsx`) — podría valer la pena una historia futura para eso |
| US15 | 3 | Sí | Sí (`app/estudiante/page.test.ts`, 3 casos + `app/estudiante/cursos/[courseId]/page.test.ts`, 5 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-29: Estudiante ve y reproduce el video, y ve el contenido de texto formateado) | Server Component + autorización server-side (rol Estudiante) + verificación de inscripción antes de mostrar contenido (cierra el pendiente de US11) | `app/estudiante/page.tsx` (listado mínimo de cursos inscritos, adelanto de US14) y `app/estudiante/cursos/[courseId]/page.tsx` (detalle + video embebido, reutiliza `components/youtube-embed.tsx`) |
| US16 | 3 | Sí | Sí (`lib/supabase/storage.test.ts`, +3 casos: `esDocumentoPdf`) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-29: Tutor y Estudiante, `Horario.pdf` previsualizado embebido en ambas vistas) | Componente compartido `DocumentContentList` (`components/document-content-list.tsx`) + detección de MIME `application/pdf` (`esDocumentoPdf` en `lib/supabase/storage.ts`) — reutiliza las URLs firmadas de US09 | Reemplaza el `<ul>` duplicado que había en las páginas de Tutor y Estudiante por un único componente; los documentos Word siguen solo con enlace de descarga (sin previsualización nativa en el navegador) |
| US17 | 5 | Sí | Sí (`lib/search.test.ts`, 2 casos + `app/estudiante/buscar/page.test.ts`, 6 casos) | Sí (en este entorno de nube; pendiente confirmar con `npm test` en la máquina del docente) | **Sí** (verificado manualmente en navegador real el 2026-08-30: buscar "html" encontró el curso "Introduccion a HTML" y el contenido "que es html", con la etiqueta de a qué curso pertenece) | Server Component + función pura de filtro reutilizada (`construirFiltroBusqueda`) + formulario HTML simple (`method="get"`, sin JS) + mismo límite de acceso que el resto de `/estudiante` (solo cursos inscritos, solo contenidos visibles) | `app/estudiante/buscar/page.tsx`, enlazada desde `app/estudiante/page.tsx`. Busca por título/descripción en cursos y contenidos con `contains` + `mode: "insensitive"` de Prisma |
| US18 | 4 | Sí | Sí (`app/admin/page.test.ts` +1 aserción sobre caso existente, `app/tutor/page.test.ts`, 3 casos nuevos) | Sí (confirmado con `npm test` en la máquina del docente: 124/124 pruebas pasan) | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Component + guarda de sesión/rol (agregada en esta historia para `/tutor`, no existía antes) + consulta en cada carga de página | `app/admin/page.tsx` agrega "Contenidos totales"; `app/tutor/page.tsx` agrega "Mis cursos", "Estudiantes inscritos" (`distinct: ["userId"]`) y "Contenidos publicados". Corrige además un vacío de seguridad: `/tutor` no tenía guarda de rol antes de US18 |
| US19 | 4 | Sí | Sí (`lib/course-progress.test.ts`, 4 casos + `lib/progress-tracking.test.ts`, 2 casos + `lib/actions/mark-content-viewed.test.ts`, 7 casos + `app/estudiante/cursos/[courseId]/page.test.ts` +2 casos + `app/estudiante/page.test.ts`, 2 casos) | Sí (en este entorno de nube; pendiente confirmar con `npm test` en la máquina del docente) | **Sí** (verificado manualmente en navegador real el 2026-08-31, con el diseño rediseñado: progreso en 0% hasta marcar contenido, botón "Marcar como visto" visible por contenido, clic actualiza a "✓ Visto" y sube el progreso correctamente) | Server Component + función pura de cálculo (`calcularProgreso`) + modelo `ContentViews` con restricción única + Server Action manual (`marcarContenidoVisto`) disparada por el estudiante, con autorización server-side (contenido visible + inscripción) | `app/estudiante/page.tsx` muestra una barra de progreso por curso; `app/estudiante/cursos/[courseId]/page.tsx` muestra un botón "Marcar como visto" por contenido (`components/mark-content-viewed-button.tsx`). **Rediseñada el 2026-08-31:** el diseño original marcaba todo como visto automáticamente al abrir la página del curso; se cambió a marcado manual porque la verificación en el navegador mostró que el progreso llegaba a 100% sin haber visto ni leído nada, solo por abrir la página — ver "Última actualización" |
| US20 | 5 | Sí | Sí (`lib/actions/toggle-user-status.test.ts`, 8 casos + `app/dashboard/page.test.ts` +1 caso) | Parcial (5/8 fallan en este entorno de nube por el límite conocido del enum `Rol`, igual que `update-user-email.test.ts`; pendiente confirmar con `npm test` en la máquina del docente) | **Sí** (verificado manualmente en navegador real el 2026-08-31: se desactivó una cuenta de Estudiante de prueba desde `/admin/usuarios` y quedó marcada "INACTIVO" con botón "Reactivar") | Server Action + validación Zod + autorización server-side (rol Administrador) + no se puede auto-desactivar | `alternarEstadoUsuario` en `lib/actions/toggle-user-status.ts`. UI en `components/toggle-user-status-form.tsx`, conectada en `app/admin/usuarios/page.tsx`. Implementada junto con US23 por la dependencia ya anotada en el Backlog |
| **US21** | 1 | Sí | Sí (`lib/supabase/sync-user.test.ts`, 3 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Patrón de compensación (saga): si falla el guardado en la base de datos, se revierte el alta en Supabase Auth | Función `createSyncedUser` en `lib/supabase/sync-user.ts`. Verificada manualmente contra Supabase real y con pruebas unitarias mockeadas. Falta conectarla a los formularios de US02/US06 |
| **US22** | 2 | Sí | Sí (`lib/supabase/sync-user.test.ts` +5, `lib/actions/update-user-email.test.ts`, 9 casos) | Sí | **Sí** (verificado manualmente en navegador real el 2026-08-31, recorrido completo de `Checklist_Validacion_Manual.md`: Admin → Tutor nuevo → Estudiante nuevo, sin fallos) | Server Action + validación Zod + autorización por rol (Admin: Tutores/Estudiantes; Tutor: solo Estudiantes) + patrón de compensación heredado de US21 | `updateSyncedUserEmail` en `lib/supabase/sync-user.ts`, `actualizarEmailUsuario` en `lib/actions/update-user-email.ts`. UI en `components/edit-email-form.tsx`, conectada en `app/admin/usuarios/page.tsx` y `app/tutor/estudiantes/page.tsx`. Falta verificación manual en navegador |
| **US23** | 5 | Sí | Sí (`lib/supabase/sync-user.test.ts` +5 casos) | Sí (en este entorno de nube — no depende del enum `Rol`) | **Sí** (verificado manualmente en navegador real el 2026-08-31: la cuenta desactivada no pudo iniciar sesión — Supabase Auth rechazó el login con "Credenciales incorrectas", el mismo mensaje genérico que un dato incorrecto) | Patrón de compensación (saga), igual que US21/US22: si falla el guardado en Users después de banear en Auth, se revierte el baneo | `setSyncedUserActiveState` en `lib/supabase/sync-user.ts`, usa `ban_duration` de la Admin API de Supabase. Ver nota en "Última actualización" sobre el límite real de esta API (no invalida tokens ya emitidos) y la segunda capa de defensa en `app/dashboard/page.tsx` |

## Cobertura de pruebas (resumen)

- Historias con pruebas implementadas: 23 / 23 (todas)
- Historias con pruebas pasando: 23 / 23 esperadas — 163 pruebas individuales en total (155 previas + 8 nuevas del rediseño de US19). En este entorno de nube corren 156/163: las 7 que fallan son todas el mismo límite ya conocido del enum `Rol` sin cliente de Prisma generado (7 de los 8 casos de `lib/actions/toggle-user-status.test.ts`), igual que ya pasa con `update-user-email.test.ts` — deberían pasar las 163 en la máquina del docente. Pendiente confirmar con `npm test` ahí. 1 archivo — `create-student.test.ts` — sigue fallando completo por un límite conocido de Vitest, no relacionado con el código: no carga `.env.local` automáticamente
- Historias validadas: **23 / 23 (todas).** US03, US04, US08, US10, US14, US15, US16 el 2026-08-29; US17 el 2026-08-30; US19, US20, US23 el 2026-08-31 (rondas anteriores); y US01, US02, US05, US06, US07, US09, US11, US12, US13, US18, US21, US22 el 2026-08-31 (recorrido completo de `Checklist_Validacion_Manual.md`, sin fallos). Con esto se cierra la cola de validación manual pendiente del Sprint 6.

## Próxima actualización

Este resumen se debe recalcular en cada actualización de fila. El workflow de CI/CD (`.github/workflows/ci.yml`) ya existe — falta que el docente haga push y agregue aquí el enlace al primer run de GitHub Actions, para que la columna "Pruebas pasan" refleje el resultado del último run automático en vez de una verificación manual.
