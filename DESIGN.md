# Dirección de diseño — Plataforma Educativa LMS (Docente Fabio Andrés Aguirre)

> Escrito el 21/11/2026, después de que el docente comparara la plataforma con Platzi y dijera que
> todavía no se veía "fresco, moderno y profesional". Este archivo es la **decisión de diseño**, no una
> descripción de lo que hay: cuando una pantalla no coincida con lo que dice acá, lo que está mal es la
> pantalla. Vive junto al resto de la documentación ágil (`Backlog.md`, `progress.md`,
> `Diagrama_de_Arquitectura.md`).

## El diagnóstico que lo origina

La plataforma no se veía amateur por una decisión mala, sino porque **convivían tres sistemas visuales
distintos**, cada uno correcto por separado:

1. La gamificación "estilo Duolingo" (04/09/2026): cuatro colores de acento vivos y botones 3D.
2. El menú lateral oscuro "estilo Canvas" (08/09/2026).
3. El rediseño de Antigravity (noviembre): tarjetas con degradado en cada cabecera.

Medido en el código del 21/11/2026, antes de esta pasada: **86 usos** de los cuatro colores `duo-*`
encima del índigo de marca y del verde de éxito (seis acentos compitiendo), **13 archivos** con
degradados, y **seis radios distintos** mezclados (`rounded-md`, `lg`, `xl`, `2xl`, `3xl`, `full`).
Nada se veía emparentado con nada.

La referencia que trajo el docente (Platzi) no se ve profesional por tener más diseño, sino por tener
menos: un solo acento, fondo casi neutro, sin degradados ni sombras, dos niveles de tipografía y mucho
aire. El color lo ponen las portadas de los cursos, no la interfaz.

## Las cinco reglas

1. **Un solo color de acento: el índigo.** Se conserva el que ya era el color primario de la
   plataforma — continuidad para quienes ya la usan, y distancia deliberada del verde de Platzi. Los
   cuatro colores `duo-*` dejan de usarse para clasificar; sobreviven solo como colores de
   celebración (racha, confeti) y de ilustración.
2. **Lo que se debe distinguir se distingue por luminosidad, no por tono.** Una lección completada
   queda apagada con su visto bueno; la siguiente, destacada con el acento. Además de verse más
   ordenado, funciona para alguien daltónico (el proyecto es para estudiantes de 10 a 18 años, donde
   un daltónico por aula es lo normal).
3. **El tipo de recurso se reconoce en menos de 2 segundos: ícono expresivo, etiqueta clara y tinte sutil en tres familias** (evolucionada el 26/12/2026 con aprobación del docente — US66). En OP09 (21/11/2026) se retiraron los cuatro colores saturados `duo-*` y todo pasó a gris neutro; eso eliminó el ruido pero volvió lenta la lectura rápida entre videos, lecturas, entregas y exámenes. La síntesis definitiva usa **tintes muy suaves (tokens `--tipo-*` y `--tipo-*-suave` en `globals.css`)** agrupados en tres familias: **Aprender** (Lectura `BookOpen`, Video `PlayCircle`, Documento `FileText`, Código `Code2`, Recurso web `ExternalLink`), **Entregar** (Tarea/Actividad con franja lateral ámbar suave) y **Evaluar** (Examen/Quiz con franja lateral índigo). El ícono y la etiqueta siempre acompañan al tinte para garantizar accesibilidad y daltonismo. Los iconos salen todos de `lucide-react`; el emoji sobrevive **solo como celebración** — el 🎉 de "curso terminado" —, igual que el verde vivo.
4. **Una sola decoración por elemento.** Borde *o* fondo distinto *o* sombra — nunca las tres encima
   de la misma tarjeta, y ningún degradado. En fondo oscuro la separación entre superficies la hace
   la diferencia de tono; las sombras no se ven.
   **Acotada el 27/11/2026, por decisión del docente: la regla vale en las pantallas de trabajo.**
   La portada pública y el login son escaparate —quedaron fuera de OP09 a propósito— y ahí un
   degradado vende; en el panel, el curso, el quiz y las listas, no. Un degradado también puede
   **sustituir una imagen que falta** (la portada de un curso sin foto), porque ahí no es decoración
   de interfaz sino contenido ausente — aunque hoy esas portadas quedaron en color plano.
5. **Dos niveles de tipografía y mucho aire.** Un título grande y todo lo demás pequeño y apagado,
   con etiquetas en mayúscula pequeña. 40 px entre secciones.

## Base: oscuro

Elegida por el docente el 21/11/2026 viendo las dos versiones de la misma pantalla lado a lado.

**Lo que se ganó:** el contenido resalta y la plataforma se siente de producto, no de plantilla.
**Lo que cuesta, y cómo se resolvió (26/12/2026 — US71 y US75 Fase 1):** en aulas con luz fuerte o proyector el tema claro se lee mejor, y varios docentes pidieron además un ambiente **Intermedio** (*Pizarra / Crepúsculo*) y elegir el **color predominante y líneas de espacio** según el área del docente o de cada curso. Se evolucionó la Regla 1 sin romper su principio central (**sigue habiendo un único color de acento por pantalla**, nunca seis colores compitiendo):
- **Tres ambientes de superficie calibrados en OKLCH (`app/globals.css`):** **Oscuro** (por defecto, OP09), **Intermedio** (`.dark.intermedio`, pizarra media equilibrada) y **Claro** (`:root`, papel limpio para aula y proyector).
- **Ocho paletas curadas de color predominante y líneas de espacio (`[data-acento="..."]`):** *Índigo Tecnológico* (por defecto), *Cian Robótica*, *Esmeralda Ciencia*, *Ámbar Humanidades*, *Coral Arte*, *Violeta Creativo*, *Azul Institucional* y *Grafito Editorial*. Nunca se permiten colores HEX libres: todas las claves garantizan contraste `>= 4.5:1` y preservan intactos los colores semánticos de estado (aprobado, pendiente y error).
- **Selector en vivo (`components/theme-toggle.tsx`, `lib/tema-ui.ts`):** disponible en `AppShell` y en el Estudio del Tutor, con script anti-parpadeo en `app/layout.tsx`. En Fase 2 (con migración de BD coordinada según Regla 29), estas mismas claves se guardarán por Tutor y por Curso para que los estudiantes las hereden al entrar.

Los tokens oscuros vivían en `app/globals.css` bajo `.dark` desde agosto **y nunca se aplicaron**:
ningún elemento llevaba esa clase. `app/layout.tsx` ahora se la pone al `<html>`, y por eso el cambio
se propaga a toda la plataforma sin tocar un solo componente.

| Token | Papel |
|---|---|
| `--sidebar` | Más oscuro que el fondo. Mantiene el menú como franja aparte ahora que todo es oscuro. |
| `--background` | Casi negro, apenas azulado. El lienzo. |
| `--card` | Un escalón más claro. Toda superficie elevada. |
| `--border` | Apenas visible. Separa sin dibujar. |
| `--primary` | Índigo, subido de luminosidad respecto al tema claro para alcanzar contraste de texto. |
| `--muted-foreground` | Texto secundario. Todo lo que no es el dato principal. |

## Escala

- **Tipografía:** título de pantalla 34px/700 · título de sección 21px/700 · título de fila 15.5px/600
  · cuerpo 15px · meta y etiquetas 11.5–13px, en `--muted-foreground`, las etiquetas en mayúscula con
  `letter-spacing: 0.05em`. Nada entre medio: si hace falta un tamaño nuevo, casi siempre el problema
  es la jerarquía, no la escala.
- **Espacio:** 40px entre secciones · 24px dentro de una tarjeta · 10px entre filas de una lista.
  **Hecho de verdad el 01/12/2026** (ver abajo): hasta ese día el documento decía esto y el código
  hacía otra cosa — 16px era la separación más usada y `space-y-10` aparecía **una sola vez en todo
  el proyecto**. Una escala que no se aplica no es una escala.
- **Ancho de página: dos, y los dos son una decisión** (01/12/2026). `max-w-7xl` para las pantallas
  de trabajo —paneles, listas, el temario, el reproductor, el seguimiento— y `max-w-4xl` para las de
  lectura y formulario largo: el glosario, la ficha de un curso del catálogo, los dos quiz, el
  buscador y el detalle de una actividad. Antes convivían **seis** anchos sin criterio
  (`7xl`, `6xl`, `5xl`, `4xl`, `3xl`, `2xl`), y por eso el panel se veía ancho y la pantalla de un
  curso angosta con dos franjas vacías a los lados: el marco cambiaba de tamaño al navegar. Una
  medida más corta dentro de una pantalla ancha sigue siendo correcta —la prosa de una lección se
  limita a 64 caracteres—, pero eso se hace **dentro** del contenido, no moviendo el marco.
- **Radio: tres, y los tres son una decisión** (unificados el 27/11/2026, 214 reemplazos en 77
  archivos). `rounded-2xl` para **toda superficie** —tarjetas, campos, chips, ventanas—;
  `rounded-full` solo para píldoras y avatares; y **los botones en 6px**, que es una decisión del
  09/09/2026 y no un descuido: los LMS institucionales tipo Canvas tienen botones poco redondeados, y
  estaba escrita solo en un comentario del código.
  **Corrección de este archivo:** acá decía "12px (`rounded-2xl`)", y las dos cosas no coinciden —
  `--radius` es 0.75rem y `--radius-2xl` es 1.8 veces eso, o sea ~21.6px. Se conservó la **clase**,
  que es el aspecto que ya tenía la plataforma, y se corrigió el número.
- **Altura mínima de un control táctil:** 44px, como ya exige la variante `touch:` desde el 12/11.

## Implementado (25/11/2026) — Rediseño integral: Platzi + Canvas LMS

> Esta sección la escribió Antigravity el 25/11/2026, junto con el rediseño que describe. Se
> conserva tal cual quedó; lo que viene después de ella es la revisión del 26/11: qué se midió, qué
> se arregló y qué contradice las reglas de arriba.

A pedido del docente, se realizó una modernización completa de la interfaz con foco en estudiantes jóvenes (10 a 18 años), tomando los mejores patrones de **Platzi** (agilidad, enfoque en seguir aprendiendo y dinamismo) y **Canvas LMS** (estructura clara, agenda de tareas pendientes y navegación predecible):

1. **Dashboard de Estudiante (`/estudiante`):**
   - **Layout en 2 Columnas:** Columna principal (70%) dedicada al contenido y cursos activos; columna lateral derecha (30%) con la agenda académica del estudiante.
   - **Tarjeta "Continuar donde lo dejaste" (Platzi):** Ya no muestra un curso abstracto; identifica la lección específica pendiente con su número, título, ícono de formato (Video ▶️, Lectura 📄, Código 💻), porcentaje y botón de acción directa.
   - **Columna Lateral "Por Hacer / Tu Agenda" (Canvas To-Do):** Widget de entregas pendientes ordenadas por urgencia (*"Vence hoy"*, *"Vence mañana"*, *"Vence en X días"*), avisos recientes del docente con extracto, y notas recientes con retroalimentación textual.
   - **Catálogo de Mis Cursos:** Pestañas de filtrado (*Todos*, *En curso*, *Completados*) y buscador reactivo en vivo.

2. **Landing Page Pública (`/`):**
   - **Hero Moderno:** Orientado a proyectos prácticos STEAM, con píldoras de tecnologías (`⚡ React & Web`, `🤖 Robótica`, `💡 Algoritmos`, `🗄️ SQL`).
   - **Tarjeta Interactiva:** Simulación del panel estudiantil con progreso curricular, racha de 5 días e insignias.
   - **Trayectoria Formativa:** 3 pasos visuales (*Lógica ➔ Código ➔ Robótica*).
   - **Catálogo Interactivo (`LandingCoursesCatalog`):** Chips de categorías por píldoras, buscador instantáneo por tema y tarjetas con gradientes modernos.

3. **Temario del Curso (`/estudiante/cursos/[courseId]`):**
   - **Módulos / Semanas en Acordeones Plegables (Canvas Modules):** La semana actual viene desplegada por defecto; botones de *"Expandir todos"* y *"Colapsar todos"*; badge de lecciones completadas por módulo.

4. **Reproductor de Lecciones (`/estudiante/cursos/[courseId]/lecciones/[contenidoId]`):**
   - **Modo Enfoque / Modo Cine (Platzi):** Botón para ocultar/mostrar el temario lateral en un clic, centrando el video o texto a pantalla completa.
   - **Barra Inferior Flotante Sticky (Dock de Navegación):** Barra fija inferior con efecto glassmorphic (`backdrop-blur`) para marcar como completada y avanzar en cualquier momento del scroll.
   - **Celebración 100%:** Ráfaga de confeti animado (`canvas-confetti`) y banner de felicitación al completar el curso.

## Medido el 26/11/2026, después del rediseño

Al agregar la sección de arriba **se borró la lista de pendientes que este archivo traía**: los seis
radios por unificar, el barrido de los `duo-*` y la capa "para niños". Ninguno de los tres se hizo,
así que vuelven abajo, con la medición de hoy al lado de la del 21/11:

| Qué | 21/11/2026 | 26/11/2026 |
|---|---|---|
| Usos de los cuatro colores `duo-*` | 86 | **45** |
| Archivos con degradado | 13 | **7** |
| Radios distintos en uso | 6 | **6** (115 `2xl`, 83 `xl`, 60 `md`, 45 `full`, 32 `lg`, 23 `3xl`) |

**Los `duo-*` bajaron casi a la mitad sin que nadie hiciera el barrido**: el rediseño reescribió
pantallas enteras y se los llevó de paso. Los radios siguen igual que el 21/11.

Y hay dos cosas que **contradicen las reglas de este archivo**. Conviene resolverlas a conciencia en
vez de dejar que convivan, porque convivir es exactamente el problema que originó OP09:

- **La regla 4 dice "ningún degradado en la interfaz"** y el rediseño agrega degradados en siete
  archivos: la portada pública, el login, el panel del Estudiante, el quiz, las tarjetas de curso y
  el catálogo de la portada — que la propia descripción de arriba llama *"tarjetas con gradientes
  modernos"*.
- **La regla 1 reserva el color para el acento y el logro**, y la portada nueva usa **emoji de
  color** como clasificador de tema (React, Robótica, Algoritmos, SQL). Son nueve emoji en cinco
  archivos, en un proyecto que hasta ahora usaba iconos de `lucide-react` en todas las pantallas.
  Clasificar por emoji cumple la misma función que cumplían los colores `duo-*` que OP09 retiró.

**No se corrigió ninguna de las dos, porque no son un error de código sino una decisión de diseño
que le toca al docente.** Y hay un argumento razonable a favor de los degradados: la portada pública
y el login **quedaron fuera de OP09 a propósito** —son escaparate, no interfaz de trabajo— y ahí un
degradado vende. Si eso es lo que se quiere, la salida correcta es **acotar la regla 4 a las
pantallas internas y escribirlo acá**, no dejar que el archivo diga una cosa y la pantalla otra. Lo
que sí queda abierto de verdad es el panel del Estudiante y el quiz, que son pantallas de trabajo
diario.

## Hecho el 27/11/2026

Las tres cosas que esta lista pedía, con las dos decisiones tomadas por el docente:

| Qué | 21/11 | 26/11 | 27/11 |
|---|---|---|---|
| Usos de los cuatro colores `duo-*` | 86 | 45 | **4** (racha, insignia de 100 % y dos portadas sin imagen: lo que la regla 1 permite) |
| Archivos con degradado | 13 | 7 | **3** (portada, login y el catálogo de la portada: solo escaparate) |
| Radios distintos en uso | 6 | 6 | **3**, y los tres escritos arriba |
| Emoji en la interfaz | — | 9 | **1** (el 🎉 de celebración) |

Se retiró además la variante `chunky` del botón —el 3D verde estilo Duolingo—, que no usaba ninguna
pantalla y definía su propio radio y su propio color.

## Hecho el 01/12/2026 — el pase de aire

Lo pidió el docente con estas palabras: *"aun no me gusta la pagina como se ve, todo es como muy
junto"*. Al medirlo resultó que no era cuestión de gusto: **la escala de este archivo no se estaba
aplicando.** El documento decía 40 / 24 / 10 desde el 21/11 y el código decía otra cosa.

| | Antes (medido el 01/12) | Después |
|---|---|---|
| Anchos de página distintos | **6** (`7xl`, `6xl`, `5xl`, `4xl`, `3xl`, `2xl`) | **2**: 19 pantallas en `7xl`, 6 en `4xl` |
| Separación entre secciones en `<main>` | mezcla de `space-y-8`, `-6` y `-10`; **`space-y-10` tenía 1 uso en todo el proyecto** | **24 pantallas en `space-y-10`** (40px) |
| Relleno de una tarjeta | `p-4` (16px) con 62 usos contra 40 de `p-6`, más 37 de `p-5` | **73 tarjetas en `p-6`** (24px); lo que queda en `p-3` son chips, y `p-8`/`p-10`/`p-12` son portadas a propósito |
| Separación entre columnas de una rejilla | `gap-2` (8px) con 207 usos | las rejillas de tarjetas subieron a `gap-6` y `gap-5`; `gap-2` sigue donde corresponde, que es entre un ícono y su texto |
| Alto de página | `py-8` | `py-10`, y el margen lateral gana `lg:px-8` |

**36 archivos, solo clases.** `tsc` y `eslint` sin errores, pruebas de las pantallas tocadas en
verde. Es el mismo tipo de barrido que el de los radios del 27/11, y por la misma razón: un valor
repetido con seis variantes no es un sistema, es el rastro de haber escrito cada pantalla por
separado.

**Lo que este pase NO tocó, y queda anotado:** la separación **entre filas de una lista** sigue en
8px en muchos sitios (`space-y-2`, 116 usos). Cambiarla en bloque era arriesgado —la misma clase
separa una etiqueta de su campo, donde 8px es lo correcto— así que se hace mirando pantalla por
pantalla, con el recorrido en navegador.

## Hecho el 02/12/2026 — nivelación de roles y consistencia visual

Se auditó la plataforma completa por rol (`Superadmin`, `Administrador`, `Tutor`, `Estudiante`) para cerrar asimetrías frente a las reglas de este archivo y al patrón de OP07:

- **Consistencia transversal:** se eliminaron los `rounded-2xl` forzados sobre botones (`6px` oficiales de `buttonVariants`), se llevaron los radios residuales (`rounded-xl`, `rounded-md`) a `rounded-2xl` (o `6px` en código en línea), se aplicó `10px` (`space-y-2.5`) entre filas de listas en pantallas de trabajo, se retiraron sombras decorativas (`shadow-xs`, `shadow-md`) de las tarjetas oscuras (Regla 4), se unificaron los tokens semánticos (`success`, `primary`) y se agregaron `breadcrumbs` en todas las pantallas de **Super Administrador** y **Administrador**.
- **Super Administrador (`/superadmin`):** suma 4 tarjetas KPI de resumen (espacios activos, tutores, estudiantes, cursos y moderación) y pasa `CreateEspacioForm` a una ventana modal (`Dialog`) desde `PageHeader` (OP07).
- **Administrador (`/admin`, `/admin/tutores`, `/admin/usuarios`):** `/admin` adopta `p-6` en KPIs y accesos directos en el banner; `/admin/tutores` y `/admin/usuarios` comparten `AdminUsersTable` con buscador en vivo por nombre o correo, y `BulkImportStudentsForm` arranca colapsado bajo botón para que los listados abran arriba (OP07).
- **Tutor (`/tutor`, `/tutor/cursos`, `/tutor/cursos/[courseId]`, `/tutor/estudiantes`, `/tutor/rutas`):** `/tutor/cursos` estrena `TutorCoursesList` con portada por omisión, estado legible, descripción, conteos, pestañas por estado y buscador; `/tutor/estudiantes` pasa a `DataTable` con `TutorStudentsTable`, píldoras de filtro por grupo y buscador; `/tutor/rutas` pasa a rejilla de 2 columnas; y `/tutor/cursos/[courseId]` suma barra de navegación rápida por anclas, extrae `TutorContentItem`, corrige el título *"Módulos y Lecciones del Curso"*, conecta `EnrollGroupDialog` para matricular salones completos y pliega portada/catálogo por defecto (OP07).
- **Estudiante (`/estudiante`, `/estudiante/cursos/[courseId]`, `/estudiante/rutas`, `/estudiante/notas`, `/estudiante/buscar`):** acceso destacado al **Glosario** como botón en la cabecera del curso, tarjetas de notas en `p-6` y limpieza de sombras/radios en botones.

## Hecho el 27/12/2026 — Control de apariencia por rol y color libre `#HEX` (US90)

A pedido directo del docente, se ajustaron dos reglas de personalización visual (evolución sobre US75):

- **Separación por rol (`puedePersonalizarColores`):** en la portada pública (`/`), en `/login` y para el rol **Estudiante**, el control de barra superior es ahora un botón simple de 1 clic (**Claro ↔ Oscuro**) para descanso visual o proyector — nunca abre el modal de paletas ni cambia la identidad cromática institucional. Solo **Super Administrador, Administrador y Tutor** acceden al panel completo de ambiente y colores.
- **Colores libres sin amarrarlos a materias:** las 8 paletas rápidas pasaron a nombres neutrales (*Índigo, Cian, Esmeralda, Ámbar, Coral, Violeta, Azul, Grafito*) y se añadió un **selector de color libre (`#HEX` + picker visual)** tanto para el espacio como para cada curso individual, respaldado por `calcularTokensColorLibre()` en `lib/tema-ui.ts` que garantiza contraste legible WCAG en Oscuro, Intermedio y Claro.

## Pendiente (en orden)

1. **Mirar el barrido y las mejoras recientes en navegador.** Verificar visualmente en https://proyecto-lms-psi.vercel.app el modo claro/oscuro en proyector, el Estudio de edición y las carátulas con índice.
2. **La capa "para niños"** que el docente pidió — que **no** se hace con más colores en la interfaz
   (eso era justo lo que había antes de OP09), sino con imágenes, momentos de premio y forma/voz.
3. ~~**La hoja de estilos para imprimir** (US55)~~ — **Hecho el 26/12/2026** (`app/guia-imprimible.css`, Maqueta B con QR, glosario contextual y soporte de videos embebidos).
