# Estado de sesión — dónde retomar

> Nota de continuidad para la próxima sesión de trabajo sobre el LMS. La fuente de verdad sobre el
> estado de cada historia es [`Backlog.md`](./Backlog.md) y [`progress.md`](./progress.md); este
> archivo solo dice **dónde quedamos y qué sigue**, y se reescribe al cerrar cada sesión.

## El build de `main` se cayó y se arregló el mismo día (26/12/2026)

> **Resuelto el mismo 26/12.** Se queda escrito porque el diagnóstico costó y la lección vale: es
> el segundo despliegue que se cae por algo que `tsc` no ve. De aquí sale la **regla 32** de
> `AGENTS.md`.

**Al cerrar el 26/12/2026, `main` estaba en `15f678e`** (US55 guía imprimible + US66 + US67 temario
reordenable + US68 biblioteca de temas, 48 archivos), **ya mezclado y empujado**, y **su build en
Vercel falla**.

**Qué significa, con precisión:**

- **Los estudiantes están bien.** Comprobado: el sitio responde y sigue sirviendo el build anterior.
  Vercel no tira un despliegue que funciona por uno que falló.
- **Pero producción quedó clavada en la versión previa.** Las tres historias nuevas no están, y
  **nada nuevo puede salir** hasta que el build pase. Es lo mismo que pasó con US51 el 03/12.
- **Y quien clone `main` clona un repositorio que no compila.**

**El error:** `Module not found: Can't resolve 'fs'`. Reproducido y confirmado corriendo
`next build` completo. La cadena:

```
app/tutor/cursos/[courseId]/page.tsx
  → tutor-temario-con-biblioteca.tsx
  → tutor-blocks-workshop.tsx      ← "use client" (el arrastrar de US67)
  → tutor-content-item.tsx         ← "use client"
  → content-body.tsx
  → document-content-list.tsx
  → lib/supabase/storage.ts
  → lib/supabase/admin.ts          ← el cliente con SUPABASE_SERVICE_ROLE_KEY
```

**Qué lo disparó:** US67 convirtió el temario en componente de cliente para poder arrastrar, y con
eso todo el árbol que cuelga de él pasó a ser código de navegador, incluido un camino que vivía en
el servidor y termina en el cliente privilegiado de Supabase. **La clave no se filtró** —sin
prefijo `NEXT_PUBLIC_` Next no la inyecta en el paquete del navegador—: lo que falló fue la
frontera, y falló haciendo su trabajo.

**El arreglo, aplicado y comprobado con un `next build` completo, fueron tres archivos:**

1. Sacar `esDocumentoPdf` —que es `mimeType === "application/pdf"`, una línea— de
   `lib/supabase/storage.ts` a un módulo propio **sin importaciones**, p. ej. `lib/documentos.ts`.
2. Actualizar los dos sitios que la usan: `components/document-content-list.tsx` y
   `lib/supabase/storage.test.ts`.
3. **Correr `next build` de verdad**, no solo `npm run tipos`.

Sin cambio de comportamiento. Con eso la cadena se corta y `main` vuelve a verde.

**La lección, pendiente de escribirse como regla en `AGENTS.md`:** `tsc`, `eslint` y las 43 pruebas
**pasaron todas** en esta rama. Esto **solo lo encuentra `next build`**. El `npm run tipos` que se
usa como red de seguridad **no ve las fronteras cliente/servidor**, así que una historia que
convierte algo en `"use client"` no está comprobada hasta que hay un build.

**El resto de la revisión del 26/12 salió bien**, y queda dicho para no repetirla: las dos acciones
de servidor nuevas tienen las guardas en el orden correcto (sesión → TUTOR → el curso es suyo → el
bloque pertenece a ese curso, y escrituras en transacción); respetan la regla de US64 —todo el
material nace con `seccionId`—; no tocan el esquema ni las migraciones; y el trabajo de US64 en la
página del tutor no se perdió: se movió a `tutor-blocks-workshop.tsx`.

**Residuo por borrar:** `_us55-revision.tgz` en la raíz, que dejó Claude para llevarse los archivos
a revisar. `del _us55-revision.tgz`.

## Revisión del 27/12/2026 — diecisiete commits del 26, revisados por riesgo

No línea por línea: Antigravity construyó de US66 a US81 en un día (125 archivos de código). Se
revisó **lo que puede hacer daño**, y el resultado es bueno.

**Lo que se comprobó y está bien:**

- **`OpcionesQuiz.esCorrecta` sigue sin llegar al navegador del estudiante.** Su página de
  evaluación seleciona solo `id` y `texto`, y los juegos nuevos salen del **glosario**, no de las
  opciones del quiz. Era el riesgo principal: una guía imprimible o un juego con las respuestas
  dentro habría sido una fuga seria.
- **La guía imprimible no lleva el nombre del estudiante.** Imprime el del docente y el del autor
  original. Es lo que el docente pidió expresamente, por tratarse de menores de edad.
- **Ninguna migración ni cambio de esquema en todo el día.** US75 se partió en dos fases a
  propósito para respetar la regla 29. La regla funcionó.
- Las 16 historias nuevas están en `Backlog.md` y en `progress.md`, y producción sirve el código
  del día (comprobado: el script de tema de US75 está en el HTML servido).

**Lo único que hay que corregir, y es texto, no código:** ver la nota del 27/12 en la fila de
**US75**. El ambiente y el color por curso viven en `localStorage` —por navegador—, pero la tarjeta
dice *"Personalizado"* y *"Hereda del espacio"*, que suenan a propiedad del curso. El docente va a
creer que sus estudiantes lo ven. Hasta la fase 2, la tarjeta debe decir que el cambio es solo para
esa pantalla y ese navegador.

## Quién está trabajando y dónde

> **Esta tabla se actualiza al empezar y al terminar, siempre.** Es el testigo entre Claude y
> Antigravity: si una fila dice que alguien está en una carpeta, el otro **no abre esa carpeta**.
> El porqué está en las reglas 27 a 30 de [`AGENTS.md`](./AGENTS.md), y sale de haber perdido una
> tarde entera el 24/12/2026 por tener los dos agentes escribiendo en el mismo sitio a la vez.

| Agente | Carpeta | Rama | Historia | Desde |
|---|---|---|---|---|
| Claude | `Desktop\proyecto-lms` | `main` | libre — revisando y cerrando | 26/12/2026 |
| Antigravity | `..\lms-antigravity` | `antigravity/us55` | **US55 + US66 + US67 + US68 — construidas, listas para revisión y commit** | 26/12/2026 |

**Para abrir la carpeta propia:** `git worktree add ..\lms-antigravity -b antigravity/us55`

### Estado de US55, US66, US67 y US68 (construidas por Antigravity el 26/12/2026)

Todas listas en `..\lms-antigravity` (`antigravity/us55`), **sin migraciones de Prisma** ni cambios en la consulta de `app/estudiante/cursos/[courseId]/page.tsx`:

- **US55 (guía imprimible PDF de una lección):** hoja única `app/guia-imprimible.css`, Maqueta B con margen, QR vectorial en servidor (`lib/qr-svg.ts`), glosario contextual (`lib/guia-imprimible.ts`), bloques US56-B en papel, privacidad garantizada (sin nombre del estudiante) y botón **Guía PDF** en el reproductor.
- **US66 (claridad visual instantánea):** evolución de la Regla 3 en `DESIGN.md`, tokens `--tipo-*` en `app/globals.css`, íconos + tintes sutiles en 3 familias (*Aprender / Entregar / Evaluar*), tiempo estimado de lectura y filtros rápidos (*Todo · Lecciones · Tareas y Exámenes · Pendientes*) en el temario del estudiante.
- **US67 (Taller del Tutor):** `/tutor/cursos/[courseId]` pasa a 4 pestañas (`TutorCourseTabs`), filas compactas con vista previa bajo demanda (`TutorContentItem`), tareas/exámenes dentro de cada bloque, creación contextual por bloque y Drag & Drop real con `@dnd-kit` (`TutorBlocksWorkshop` + `reordenar-temario.ts`).
- **US68 (Biblioteca de Temas Modulares):** 24 cápsulas curadas en 8 áreas (`lib/biblioteca-temas/`), panel lateral buscable con vista previa (`BibliotecaTemasPanel`), inserción con 1 clic o arrastrando al temario (`insertar-tema-biblioteca.ts`) creando bloque/lecciones/tarea/examen/glosario 100 % editables.
- **Pendiente:** validación visual del docente en navegador (`http://localhost:3015`), revisión de Claude (Regla 30) y commits/push por el docente.

Última sesión: **26 de diciembre de 2026 — US65 y US64 paso 3 subidas por fin, y el candado que
las tenía atascadas.**

Todo lo de tres sesiones estaba en el disco sin poder guardarse: un `git stash` que corrió Claude el
24/12 a las 03:40 dejó un **`.git/index.lock`** que ningún agente puede borrar desde su terminal, y
mientras existió **todo `git add` y todo `git commit` fallaban**. Dos días y 141 archivos. Se borró a
mano y entró el commit `6a6b121`. De ahí sale la **regla 31** de `AGENTS.md`. Las 116 portadas ya
están en producción —comprobado: `/portadas/python.svg` responde 200—.

También se revisó lo que hizo Antigravity (US65 y US64 paso 3) y se corrigieron dos cosas: **la
portada anterior ahora se borra de Storage** cuando el docente sube otra —antes cada cambio dejaba
el archivo viejo para siempre— con `pathDeImagenCursoSubida`, deliberadamente estricto para no
borrar jamás algo ajeno; y los tipos de `agruparBloquesDelCurso` pasaron a explícitos, con lo que
`tsc` quedó limpio también donde el cliente de Prisma no está generado.

Antes, el 23/12: **el bloque F y G cerrado, y US64 arrancada: el curso
partido en bloques que se entienden.**

Se cerraron los cuatro pasos que faltaban del recorrido (F.1, F.2, F.3 y F.8) **más el F.10
literal**, con lo que el bloque F y G queda **completo, trece de trece**. Y el docente pidió revisar
el diseño: *"cada curso debería estar mejor organizado por bloques o secciones, que representan las
diferentes temáticas, y que sean muy claras"*. De ahí salió **US64**, con los pasos 1 y 2
construidos y la vista del tutor terminada. **Falta el paso 3, la página del estudiante, que es la
que se ve.**

Y al final apareció el tema siguiente: **las portadas de los cursos**. El docente dijo que son
*"muy lamentables"*; se miraron las 60 juntas en una hoja de contacto y el diagnóstico está más
abajo. **Por ahí se arranca mañana.**

Lo de la sesión anterior, para no perderlo:

**Nueve de trece pasos pasaron**, y lo que más valió fue descubrir que **dos pasos estaban escritos
para una plataforma que ya no existe**: el checklist pide F.4 antes que G.2, pero desde el 28/11 el
catálogo muestra solo lo verificado, así que **G.1 y G.2 tienen que ir primero** o el catálogo sale
vacío; y el filtro *"Solo verificados"* de G.2 **ya no existe a propósito** —cuando todo lo listado
está verificado, el filtro no distingue nada—. Hay que reescribir ese addendum, no la plataforma.

Lo demás funcionó: la cola de revisión con sus dos controles, verificar y ver el sello en el
catálogo, buscar, adoptar con su confirmación previa, y **la copia llegando limpia** —en Borrador,
acreditada a Marcela Osorio, con sus 6 lecciones y sin un solo estudiante, entrega ni nota de la
autora, y la actividad sin fecha—. Al retirar el curso del catálogo, **no se borró nada**: la fila
del espacio de la autora siguió en 1 tutor, 1 estudiante, 2 cursos, y **la copia adoptada quedó
intacta**, que es lo que promete US47.

**F.10 se comprobó por el camino equivalente**, porque el literal necesita el id de un curso que
nunca se compartió y eso no se averigua sin la base: se usó el curso recién retirado, y un Tutor de
otro espacio que tiene el id —y hasta hizo una copia— recibe **404** al pedir su ficha. Mismo
guardián.

**Un hallazgo menor:** con la sesión de Super Administrador se abre la **ficha** de un curso del
catálogo, pero la **lista** redirige al login. Puede entrar a una y no a la otra.

**Y US61, que salió de la limpieza:** al ir a borrar la lección de prueba que quedó publicada en el
curso de Datos, resultó que **no se podía borrar una lección** — se puede crear, editar, reordenar,
ocultar y mover, nunca quitar; y en el código no había ninguna acción para ello, habiéndolas para
secciones, actividades, evaluaciones, anuncios y glosario. Construida el mismo día:
`lib/actions/delete-content.ts` con 8 pruebas, el formulario de doble confirmación y el control en
la fila de cada lección. Borra vistas, documentos y lección en una transacción y los archivos de
Storage después. La primera confirmación avisa cuántos estudiantes la tienen vista, porque borrarla
**mueve su porcentaje de avance**. **Vista en pantalla el mismo día**: la primera confirmación dijo
*"todavía no la ha visto ningún estudiante"*, la lección desapareció, y Seguimiento se recalculó solo
—de 7 lecciones a 6, y la fila de la estudiante de 0/7 a 0/6, con el promedio intacto en 96%—. Con
ella **quedó borrada la lección de prueba del 3 de diciembre**, que era el punto de partida de todo
esto.

**Y las maquetas de US55**, que era el primer paso que la propia historia pedía antes de escribir
código: la lección real «Qué es un promedio» en pantalla y **tres hojas carta** al lado — **A ·
Cuaderno** (serif, una columna, para leer), **B · Guía con margen** (columna lateral con el glosario,
QR del video y renglones de notas) y **C · Taller para llenar** (casilla de nombre a mano, el
*Inténtalo* con renglones de verdad, opciones con círculos). La diferencia de fondo no es estética:
**A y B son para leer, C es para trabajar.**

**El docente decidió dos cosas, y las dos mandan sobre la construcción:**

1. **El PDF no lleva impreso el nombre del estudiante**, por tratarse de menores de edad — un PDF con
   el nombre impreso es un documento con datos de un menor que circula por WhatsApp. De regalo: el
   PDF queda **idéntico para todos y se puede cachear**. La casilla de la maqueta C se queda, porque
   ahí lo escribe el estudiante a mano y no lo imprime la plataforma.
2. **Se sigue con el estilo de la guía (B), y se implementa más adelante**, buscando un formato
   *fresco, joven, bonito, organizado, práctico y llamativo*. Con dos condiciones que descartan
   caminos desde ya: **el formato se define en un solo lugar y vale para todos los cursos**, y **debe
   poder mejorarse después sin tocar curso por curso**. Eso deja fuera cualquier opción que duplique
   el diseño —una plantilla por curso, o estilos escritos a mano dentro del contenido— y empuja hacia
   una hoja de estilos única alimentada por los tokens de `DESIGN.md`, que es la misma idea de US58
   con las portadas: un contrato en un archivo, y las pantallas solo lo leen.

**Alcance supuesto a falta de decisión: una lección por descarga**, con el botón en el reproductor.
No compromete nada — la semana y el curso entero no cambian la hoja, solo la paginación.

**Sigue sin poder borrarse un curso.** El de prueba, "ZZ Prueba tecnica C4 (borrar)", quedó archivado
y vacío. Es el hueco de US61 un nivel más arriba, y con una decisión más gruesa detrás: qué pasa con
las notas de sus estudiantes. Sin anotar como historia todavía.

**Faltan F.1, F.2, F.3 y F.8**, que necesitan la cuenta de la autora
(`tutor.prueba@proyecto-lms.local`); si se perdió la contraseña, se regenera con
`npx tsx scripts/tutor-de-prueba.ts --crear --clave-nueva`.

---

Sesión anterior: **18 de diciembre de 2026.** Dos cosas.

**Era Supabase, y estaba pausado.** El proyecto "LMS TEACH" se pausó por inactividad —plan gratuito,
se pausa a la semana sin uso, y entre el 3 y el 16 de diciembre no entró nadie— y por eso la
plataforma devolvía **504** en todo: el middleware y las páginas se quedaban esperando a la base
hasta que Vercel cortaba la función a los 25 segundos. El despliegue estaba **Ready** todo el
tiempo, que es lo que despista: el build nunca fue el problema. Reanudado desde el panel de
Supabase, volvió entero en un par de minutos y **no se perdió ningún dato**.

Para la próxima: **el despliegue de Vercel + Supabase es el entorno de pruebas**, no la producción
real —esa irá a un host apropiado cuando llegue el momento, decisión del docente—, así que una pausa
por inactividad es molestia y no riesgo. Se reanuda y ya.

**Y los cinco arreglos del 16/12, vistos por fin en pantalla.** Cuatro confirmados: los botones
**Retirar** por fila con su línea explicativa (US60), los **tres promedios en 96%** coincidiendo con
"Mis notas", el botón de la ruta **recibiendo el clic de punta a punta a 782 px exactos** —el ancho
donde se rompía— y `Todos (7) = En Curso (5) + Completados (1) + Finalizados (1)` en el panel del
estudiante. **El quinto no se pudo reproducir y no es que falle:** el aviso "Curso agregado…" solo
sale cuando la ruta inscribe a alguien nuevo, y la estudiante de prueba ya está en todos los cursos
publicados. Se agregó y se quitó un curso de la ruta y no apareció ningún aviso, ni viejo ni nuevo,
que es lo correcto. Para verlo de verdad haría falta un segundo estudiante.

**Lo que sigue:** el **bloque F y G** del recorrido, que necesita las otras dos cuentas (el segundo
Tutor y el Super Administrador), y borrar lo que quedó de las pruebas — la lección "Prueba de
bloques (borrar después)" y el curso archivado "ZZ Prueba tecnica C4 (borrar)".

---

Sesión anterior: **16 de diciembre de 2026.** Se implementó **US60** y se cerraron los **4 hallazgos pendientes** del recorrido en producción:

- **US60 (sacar estudiantes de un curso):** cada fila de "Alumnos Matriculados" muestra ahora un botón visible **Retirar** (además de la selección múltiple); la confirmación aclara que **se conservan entregas, notas y avance**, advierte si el curso pertenece a rutas de aprendizaje, y `desinscribirEstudiantes` revalida también Seguimiento y las rutas del estudiante.
- **Un solo promedio en Seguimiento:** la tarjeta superior "Promedio del curso" y la tabla de resumen ahora toman el cálculo completo (actividades + evaluaciones) de `construirPlanilla` (`calcularPromedioDelCurso`), coincidiendo con la planilla y con "Mis notas".
- **Botón "Asociarme a esta ruta" en ~780 px:** rejillas pasadas a `lg:grid-cols-2` con `flex-wrap` en el pie de tarjeta para evitar que la tarjeta vecina tape el botón.
- **Aviso viejo al quitar curso de una ruta:** `RutaCursosFeedbackProvider` limpia el aviso verde anterior de "Curso agregado..." cuando se quita un curso o cambia la selección.
- **Cursos archivados en "Mis cursos":** dejan de contar en "En Curso" y de sugerirse en "Continuar donde lo dejaste", y pasan a pestaña propia **Finalizados** cuando hay archivados.

- **Dos pruebas que quedaron rojas desde US51, arregladas:** `lib/actions/join-course-by-code.test.ts`
  todavía exigía `where.id = { startsWith }` y que el código se volviera a comparar en memoria —
  las dos cosas que US51 quitó el 03/12 al pasar el código a columna con índice único. No eran
  "preexistentes del entorno": la suite estaba roja en la máquina del docente y en el CI. Ahora
  comprueban la igualdad contra `codigo`. También se corrigió el comentario de la acción, que
  seguía describiendo el filtro por prefijo del id.
- **Y una corrección de honestidad en el `Backlog.md`:** el hallazgo del 03/12 decía que la pantalla
  del curso *"no ofrecía ningún control para retirar"*. Sí lo ofrecía, desde el 16/09 — el botón
  aparecía solo al marcar un checkbox, y nadie lo anunciaba. El problema era que no se encontraba,
  no que faltara. La fila de US60 lo dice así ahora.

**Producción estuvo caída del 16 al 18/12/2026 — resuelto: el proyecto de Supabase estaba pausado y se reanudó.** Se deja el diagnóstico porque va a volver a pasar: `https://proyecto-lms-psi.vercel.app` responde
**504 MIDDLEWARE_INVOCATION_TIMEOUT** en la portada y en `/login`. El middleware es el que refresca
la sesión contra Supabase, y el proyecto lleva trece días sin uso: lo más probable con diferencia es
que **Supabase haya pausado el proyecto por inactividad** (plan gratuito, se pausa a la semana) y
haya que reanudarlo desde su panel. Hasta que el sitio vuelva, no se puede validar nada en navegador.

Las tres señales, para no volver a diagnosticarlo mañana desde cero:

1. El **despliegue de Vercel está en Ready** (`ac0d9ce`), así que **el build y el código no son el
   problema**. La miniatura que muestra Vercel es la captura del 03/12, de cuando compiló: no dice
   nada del estado de hoy, y es fácil leerla mal.
2. Los **Logs de Vercel** registran, de las pruebas de hoy:
   `/estudiante` y `/tutor/cursos` → *"Your function was stopped as it did not return an initial
   response within 25s"*. No fallan: **se quedan esperando**. Eso es una consulta a la base que se
   cuelga, no un error de la aplicación.
3. `https://hbairqsfdzrlxnoqmsru.supabase.co/auth/v1/health` —público, sin clave— **no carga ni
   directamente en el navegador del docente**.

Lo que falta es mirar el panel de Supabase, y eso lo tiene que hacer él: en su Chrome no hay sesión
iniciada en Supabase. Si dice *Paused*, se reanuda y vuelve todo; si se ve activo, el siguiente
sospechoso es la contraseña de la base, que justamente sigue pendiente de rotar.

**Sigue pendiente de validación manual en navegador:** bloques **F y G** de `Checklist_Validacion_Manual.md` (catálogo entre dos tutores y Super Administrador), revisar la lección "Prueba de bloques (borrar después)" y confirmar en pantalla estos 5 arreglos después de hacer `git add` / `commit` / `push`.

---

Sesión anterior: **3 de diciembre de 2026, cierre.** Dos cosas, y la primera es la que importa.

**El despliegue de US51 falló y crear un curso quedó roto en producción.** Se encontró probando, no
mirando: en el paso C.4 la plataforma respondió *"No se pudo crear el curso"*. La migración **sí**
había corrido —`codigo` quedó `NOT NULL`— pero la compilación de ese mismo commit falló en Vercel a
los 37 segundos, así que producción siguió sirviendo el commit anterior, que no manda `codigo`.
Cuatro errores de TypeScript, todos en **scripts de siembra** que crean cursos: se actualizó la
aplicación al hacer la columna obligatoria y no ellos. **Aquí compilaban limpios** porque
`prisma generate` no corre en el contenedor y `prisma` queda sin tipos. Arreglado y desplegado
(`269b5ec`), con `lib/codigo-en-cada-curso.test.ts`, que lee el **texto del código fuente** y falla
si aparece un `courses.create` sin envolver — comprobado: sin el arreglo señala los mismos cuatro
sitios que marcó Vercel. Quedó como **regla 25** de `AGENTS.md`, junto con la otra mitad: **después
de cada push, mirar que el despliegue haya quedado verde.** Una migración aplicada más un build en
rojo no dejan las cosas como estaban, las dejan rotas.

**Y el recorrido B.5–E.1 corrido entero en producción, con las dos sesiones a la vez.** Los nueve
pasos pasaron: entregar, responder la evaluación (5.0, y `esCorrecta` no viaja al navegador),
asociarse a la ruta, "Mis notas", calificar con nota y comentario, seguimiento, el estudiante dentro
de la ruta, y la inscripción automática al agregar un curso. **US51 quedó vista en producción**:
código `D7PC-R7RB` —aleatorio de verdad, no derivado del id— con su botón "Cambiar el código".
Cuatro hallazgos anotados en `Checklist_Validacion_Manual.md`, y uno es historia nueva: **US60 —
sacar a un estudiante de un curso**, que no existe aunque el aviso de US51 afirme que sí. Quedó
archivado el curso **"ZZ Prueba tecnica C4 (borrar)"**, vacío: desde la pantalla un curso no se
puede borrar, solo archivar.

---

Sesión anterior: **3 de diciembre de 2026.** Cuatro cosas.

**Los bloques de lección no funcionaban, y se vio al mirarlos.** Se publicó la primera lección de
prueba en el sitio desplegado y los `:::` salieron en crudo: un `<textarea>` manda los saltos como
`\r\n`, así que la línea de cierre llegaba como `":::\r"` y ningún bloque cerraba. Las 17 pruebas
pasaban porque usaban `\n` — **el texto de prueba nunca había pasado por un formulario**. Arreglado
(`bcfbfbc`) con tres pruebas que fallan con el código viejo. Quedó publicada en el curso de ensayo
la lección **"Prueba de bloques (borrar después)"**, sin sección.

**La revisión del barrido de roles**, que estaba sin confirmar al abrir la sesión: 41 archivos,
1028 líneas, casi todas de estilos. **Sin retrocesos** —`tsc` y `eslint` iguales a la línea base,
pruebas idénticas, un aviso menos— y un hallazgo que vale más que el barrido: **"matricular un salón
completo" no existía**, porque `EnrollGroupDialog` estaba importado y nunca renderizado. Cuarta vez
con la misma forma; quedó como **regla 24** de `AGENTS.md`. También se repuso en `progress.md` la
entrada de US56 capa B, que la pasada de documentación del 02/12 se había llevado.

**Y se cerró esa puerta:** se quitaron las 19 importaciones sin usar y **`no-unused-vars` pasó de
aviso a error**, con `^_` para lo que no se usa a propósito. Se comprobó que la regla muerde. De
ahora en adelante una importación que sobra rompe el CI.

**US51, la deuda de seguridad más vieja, cerrada.** El código de clase deja de derivarse del id del
curso —y por eso no se podía revocar— y pasa a ser **columna propia, aleatoria, única e indexada**,
con botón de restablecer. La migración rellena los cursos existentes con el código que ya tenían.
Buscar por código es ahora igualdad contra el índice en vez de recorrer todos los publicados, y
`esFormaDeCodigo` mira el alfabeto: *"robotica"* ya no se consulta como si fuera un código.
27 pruebas nuevas; **sin un solo fallo nuevo** comparando nombres de pruebas, no totales.

**Sin confirmar al cerrar:** los 18 archivos de US51, con su migración. La migración **va antes del
push** (`npx prisma migrate deploy` + `generate`): si sube el código primero, producción consulta
una columna que allá no existe.

---

Sesión anterior: **3 de diciembre de 2026, primera parte.** Dos cosas.

**Los bloques de lección no funcionaban, y se vio al mirarlos.** Se publicó la primera lección de
prueba en el sitio desplegado y los `:::` salieron en crudo: un `<textarea>` manda los saltos como
`\r\n`, así que la línea de cierre llegaba como `":::\r"` y ningún bloque cerraba. Las 17 pruebas
pasaban porque usaban `\n` — **el texto de prueba nunca había pasado por un formulario**. Arreglado
con tres pruebas que fallan con el código viejo (`bcfbfbc`). Quedó publicada en el curso de ensayo
la lección **"Prueba de bloques (borrar después)"**, sin sección, para revisarla cuando despliegue.

**Y la revisión del barrido de roles**, que estaba sin confirmar al abrir la sesión: 41 archivos,
1028 líneas. **Sin retrocesos** —`tsc` y `eslint` iguales a la línea base, pruebas idénticas
(324/430 en el clon), un aviso menos— y un hallazgo que vale más que el barrido: **"matricular un
salón completo" no existía**, porque `EnrollGroupDialog` estaba importado y nunca renderizado. Es la
cuarta vez con la misma forma, y quedó como **regla 24** de `AGENTS.md`. También se repuso en
`progress.md` la entrada de US56 capa B, que la pasada de documentación del 02/12 se había llevado.
**Lo que sigue sin hacerse es mirar el barrido en pantalla:** son 1028 líneas de estilos y lo medido
no dice cómo se ve.

---

Última sesión (tarde): **2 de diciembre de 2026 — Nivelación de diseño por roles.** Se ejecutó en cinco fases la mejora visual y ergonómica de **Super Administrador, Administrador, Tutor y Estudiante**, alineando toda la aplicación con `DESIGN.md` y OP07:

- **Transversal:** `breadcrumbs` en Superadmin y Admin, botones unificados al radio oficial de `6px`, eliminación de radios residuales (`xl`/`md`), separación de `10px` (`space-y-2.5`) en listas, retiro de sombras en tarjetas oscuras y tokens semánticos (`success`, `primary`).
- **Superadmin y Admin:** `/superadmin` incorpora 4 KPIs y modal `Dialog` en `CreateEspacioForm`; `/admin` iguala el relleno `p-6` y suma accesos rápidos; `/admin/tutores` y `/admin/usuarios` usan `AdminUsersTable` con buscador en vivo y `BulkImportStudentsForm` colapsado bajo botón.
- **Tutor:** `/tutor/cursos` estrena `TutorCoursesList` (tarjetas completas, pestañas por estado y buscador); `/tutor/estudiantes` pasa a `DataTable` con `TutorStudentsTable`, filtro por grupo (`?grupo=...`) y buscador; `/tutor/rutas` adopta tarjetas en 2 columnas; `/tutor/cursos/[courseId]` añade barra de navegación por anclas, extrae `TutorContentItem`, corrige el título del curso, conecta `EnrollGroupDialog` y pliega portada/catálogo.
- **Estudiante:** botón destacado de Glosario en el temario, tarjetas de notas en `p-6` y limpieza de sombras/radios.
- **Verificación en esta máquina:** `npx prisma generate`, `npx tsc --noEmit` (0 errores), `npm run lint` (0 errores) y `npx vitest run` (**90/90 archivos, 815/815 pruebas en verde**).

---

Sesión anterior: **2 de diciembre de 2026.** Cinco cosas, y todas salieron del mismo sitio: el día de
pruebas sobre el **sitio desplegado**, que es lo primero que se hizo contra un servidor de verdad y
no contra `localhost`.

**Los cinco defectos de la jornada, cerrados.** El grave corrompía datos en silencio: las fechas de
una actividad **se corrían cinco horas cada vez** que el docente abría y guardaba el editor, porque
en ningún sitio se declaraba la zona horaria y cada pieza usaba la del computador donde corría —
Colombia en el suyo, **UTC en Vercel**. Ahora toda fecha pasa por `lib/zona-horaria.ts`. Las pruebas
que había no lo atraparon porque **se comparaban consigo mismas**: construían la fecha con la hora
local y esperaban la hora local. Las nuevas fijan instantes absolutos. Reglas **19 y 20** de
`AGENTS.md`. Verificado en producción: la cabecera y el editor dicen lo mismo y guardar ya no mueve
nada.

**Y el que no era de un formulario sino de todos.** React 19 vacía los campos no controlados en
cuanto termina la acción, falle o no: eran **28 formularios**, y el peor no era del docente sino del
**estudiante**, que escribía la respuesta de una actividad y la perdía por un archivo de más de
10 MB. Se hizo un mecanismo único —`lib/formulario.ts` y `lib/use-formulario-recordado.ts`— aplicado
a nueve formularios. Reglas **22 y 23**. Verificado en producción con un error a propósito: el
título, las instrucciones completas y las dos fechas siguen ahí.

**US59, las portadas redibujadas, y la biblioteca a 60.** El docente pidió rehacerlas "mediante el
skill de creación de imágenes"; **en la sesión no había ninguna herramienta de generación de
imágenes** —ni integrada ni en el directorio de conectores— y se le dijo, con tres caminos. Eligió
redibujarlas a mano en ilustración plana. Lo que cambió es el sistema: una sola luz arriba a la
izquierda, sombra de contacto bajo cada objeto, fondo con halo y trama al 7%. **Doce motivos se
redibujaron** porque en la hoja de contacto no se leían. Después pidió llegar a 60, y los 17 nuevos
cubren la media técnica (área nueva **Técnica y Oficios**), el bienestar escolar, las **pruebas
Saber** y la **cátedra afrocolombiana**. Ahí apareció el riesgo real de una biblioteca grande: **dos
portadas peleándose una palabra clave** — "electronica" estaba en robótica y "base de datos" en la
de datos, y por ir antes en la lista las nuevas no se habrían usado nunca. Hay una prueba que falla
si vuelve a pasar.

**US56 capa B: la lección que se hace.** Tres bloques que el docente escribe dentro del mismo texto
—`::: pregunta`, `::: intentalo`, `::: dato`—, no un editor visual. Lo que se probó no es que un
bloque bien escrito funcione sino que **uno mal escrito no se coma la lección**. **Está sin mirar en
pantalla:** no se pudo compilar la app desde el entorno de nube porque el cliente de Prisma no se
puede generar ahí. **Es lo primero que hay que ver mañana**, pegando el ejemplo de la chuleta en una
lección de prueba.

**Lo que quedó pendiente y por qué.** El día de pruebas **no se terminó**: faltan los bloques
**B.5–B.8** y **E.1** (lado del estudiante), **C.1–C.4** (de vuelta como Tutor) y el **G** de Super
Administrador. Todos necesitan que el docente inicie sesión con esas cuentas, y las contraseñas las
escribe él. Se dejó abierto el **navegador interno de Claude** en la pantalla de ingreso, que es una
sesión aparte de su Chrome: así puede quedar el estudiante ahí y el Tutor en Chrome, sin cerrar
ninguna. Del lado del Tutor **no hay nada que preparar**, ya se verificó: la actividad está abierta
con 0 entregas, la evaluación publicada, y la ruta buena para probar B.7 es **"Crear con
tecnología"** (3 cursos, 0 estudiantes), porque la otra ya tiene un estudiante asociado.

**Y dos cosas de seguridad que siguen esperando al docente:** pasar las variables de Vercel a
*Secret*, y **rotar la contraseña de la base de datos**, que quedó visible en una captura.

Sesión anterior: **1 de diciembre de 2026.** Dos cosas, y la segunda no estaba planeada.

**La capa A de US56: la lección tratada como lectura.** El docente eligió el 28/11, ante la
contradicción entre la maqueta A (papel claro) y OP09 (plataforma oscura), que **lo decida el
estudiante**. Hay un interruptor de modo lectura junto al de modo enfoque; la lección pasa a hoja
clara sobre la plataforma oscura y la elección se recuerda en **cookie, no en `localStorage`**, para
que el servidor ya sepa el modo al pintar: sin parpadeo y sin `setState` dentro de un `useEffect`,
que es el error con el que este proyecto tropezó cuatro veces. La hoja es la misma paleta clara
declarada en `.hoja-clara` y envuelve **solo la tarjeta del contenido** —las clases `dark:` con
colores literales de los Badge se quedarían oscuras sobre papel blanco, y está anotado en
`app/globals.css`—. El cuerpo pasa a **Source Serif 4** con medida de 64 caracteres y entradilla, y
`MarkdownContent` gana una variante `"lectura"` que usa solo el reproductor, para no poner un
anuncio de dos líneas en cuerpo 19 con serif. 19 pruebas.

**Y el despliegue, que es lo que de verdad importa de esta sesión.** El docente preguntó si el
proyecto estaba en Vercel. **Sí lo estaba, desde el 31/08** —la documentación tenía razón—, pero lo
publicado era de **once días atrás**, y debajo había tres fallos encadenados:

1. **17 builds seguidos fallando** desde el 19/11, sin que nada avisara: Vercel no tumba el sitio
   cuando un build falla, deja vivo el último bueno. Era `3de215a`, del 17/11, anterior a OP09 — por
   eso el sitio público seguía claro mientras el repositorio ya era oscuro.
2. **La causa:** el build de Vercel nunca corría `prisma generate`. Se arregló con un script
   `vercel-build`, y el primer build verde publicó **43 commits de una sola vez**.
3. **Debajo, un tercero:** las seis variables de entorno apuntaban al **Supabase viejo**
   (`conpoafgqbmbjjelzedv`) en vez del actual (`hbairqsfdzrlxnoqmsru`). El sitio cargaba pero el
   ingreso se quedaba colgado sin mostrar error, esperando a una base que ya no existe. Se
   reemplazaron las seis y se redesplegó: **el ingreso funciona.**

**La URL para compartir es https://proyecto-lms-psi.vercel.app** — no los enlaces que muestra el
panel de Vercel (`-git-main-...` y los de código aleatorio), que están protegidos y piden cuenta de
Vercel.

**La lección que deja, y que quedó como regla 18 de `AGENTS.md`:** los errores de `@prisma/client`
que en cada sesión se filtraban como "ruido del entorno de verificación" **eran este build roto**.

**Y al final del día, la cara de la plataforma.** El docente dijo que seguía sin gustarle, que
*"todo es como muy junto"*. Al medirlo resultó que no era cuestión de gusto: **la escala de
`DESIGN.md` no se estaba aplicando** — el documento decía 40/24/10 desde el 21/11 y el código tenía
`space-y-10` **una sola vez en todo el proyecto**, `p-4` ganándole a `p-6` 62 a 40, y **seis anchos
de página distintos**, que es por lo que el marco se encogía al navegar del panel a un curso. El
pase de aire dejó **dos anchos** (`7xl` para trabajo, `4xl` para lectura), 24 pantallas en 40 px y
73 tarjetas en 24 px, en 36 archivos.

**Después, US58: la biblioteca de portadas.** El docente eligió, de tres opciones lado a lado, las
ilustraciones propias con la subida encima. **43 portadas dibujadas en SVG**, de las ocho áreas del
colegio y no solo de tecnología, 52 KB las 43 juntas, sin ninguna dependencia externa. Vienen
preseleccionadas por el título, y por eso **crear un curso ya no exige conseguir una imagen**.

**Dos hallazgos de esa historia que importan más que la historia:** los seis cursos sembrados
llevaban **fotos enlazadas a `images.unsplash.com`** —contenido de otro sitio, cargado por el
navegador de cada estudiante— y **el panel del docente no mostraba la portada** aunque el curso la
tuviera. Las dos cosas quedaron arregladas.

**Y lo que quedó anotado como US59:** el docente vio la biblioteca y dijo que los dibujos son
feos. Tiene razón; los hizo Claude a mano. Rehacerlos no toca nada más que los archivos de
`public/portadas/`, y en la fila de US59 están los cuatro caminos — entre ellos una librería
abierta tipo unDraw, y encargárselos a los estudiantes de Artística del colegio.

Sesión anterior: **28 de noviembre de 2026.** Se construyó **la cola de revisión del catálogo**
(US49), que era lo planeado, sin migración. El catálogo exige el sello, la bandeja de pendientes
vive en `/superadmin` con el más viejo primero, y el control de compartir del Tutor pasó de dos
estados a tres: *Solo tuyo · En revisión · Publicado en el catálogo*.

**Y después US57, la licencia al compartir**, que encajó justo donde quedó la revisión: compartir un
curso ahora pasa por una casilla con los términos a la vista, y se guarda **qué versión aceptó el
autor y cuándo** —dos columnas, porque la fecha sola no dice qué aceptó—. Lo compartido antes queda
en `NULL` a propósito: una migración no inventa un consentimiento, así que esos cursos salen en la
cola marcados *"sin licencia registrada"*. Y el texto **pide permiso en vez de pedir renuncia**,
porque los derechos morales del autor no se pueden ceder; hay hasta una prueba que falla si
aparecen las palabras "renuncia" o "cede".

**Lo que apareció al construirla y es lo que de verdad importa:** acotar la lista no acotaba nada.
La **ficha** del catálogo y la acción de **adoptar** seguían aceptando cualquier curso compartido,
con sello o sin él, así que bastaba conocer el id —o tener el enlace que el propio autor pasó— para
saltarse la revisión entera. Las dos exigen ahora el sello; la ficha deja pasar solo a su autor,
que tiene que poder ver su curso mientras espera. Van tres veces con la misma lección: **ocultar un
control no es una restricción.**

También se verificó lo que Antigravity dejó sin confirmar (la columna de grupo en la lista de
estudiantes y el enlace a `/tutor/grupos`): limpio, sin nada que corregir.

Sesión anterior: **27 de noviembre de 2026.** Dos cosas. **US54, el glosario del curso** (la última de
las cinco ideas de revisar la plataforma del colegio): tabla nueva con RLS, pantalla propia enlazada
desde el temario y desde el temario lateral de cada lección, orden alfabético con índice de letras, y
la regla de cuándo dos términos son el mismo en `lib/glosario.ts`, probada aparte — 30 pruebas
nuevas. Un error atrapado por su propia prueba: convertía la **ñ** en **n** al quitar acentos, así que
"Diseño" se comparaba como "diseno".

**Y el barrido de diseño**, con las dos decisiones que tomó el docente: la regla de "ningún
degradado" **se acota a las pantallas de trabajo** (la portada y el login lo conservan, el panel, el
quiz y las tarjetas no), y los **nueve emoji pasaron a iconos** salvo el 🎉 de celebración. Además se
unificaron los radios: **214 reemplazos en 77 archivos**, y quedan tres radios, los tres escritos en
`DESIGN.md`. Los `duo-*` quedaron en cuatro usos, todos permitidos por la regla 1.

**Tres decisiones de producto del 27/11**, todas documentadas y ninguna construida: la **dirección
de las lecciones** (las tres maquetas combinadas, en orden A editorial → B bloques → C lúdico, US56);
**la moderación pasa a aprobación previa** —el catálogo mostrará solo lo verificado, con cola de
revisión en `/superadmin`, lo que revierte en parte US49 y queda explicado ahí—; y **se pedirá
licencia expresa al compartir** (US57), porque los derechos morales del autor no se pueden quitar y
hoy nadie acepta nada al marcar un curso como compartible.

**Anotada US55 y sin construir:** la **plantilla común de curso** editable por secciones y la
**descarga en PDF** para el estudiante. Al empezarla se le muestran primero al docente dos o tres
maquetas —cómo se ve en el LMS y cómo se ve ya impresa— y él elige, como se hizo en OP09. Las cuatro
cosas por resolver (el tema oscuro no se imprime, cómo se genera el PDF, qué entra y qué no, y si
lleva el nombre del estudiante, que es dato de un menor) están en su fila del `Backlog.md`.

**Y después, la revisión de lo que trajo Antigravity:** US32 (grupos) y las dos piezas que le
faltaban a US49 (reportar un curso y el contador de impacto), más un commit que cerró OP07. De ahí
salieron cuatro cosas, todas corregidas:

- **Faltaban los dos modelos de Prisma.** Las migraciones creaban `grupos` y `reportes_curso`, pero
  `schema.prisma` no las declaraba: `prisma.grupos` no existía y **nada de eso compilaba**. **Regla:
  la migración y el modelo van juntos.**
- **`app/tutor/estudiantes/page.tsx` llamaba a `redirect()` sin importarlo** (error 500 en esa
  pantalla), y la de grupos usaba `estiloColor.fondo`/`.texto`, que `colorDeGrupo` no devuelve.
- **Una fuga de seguridad de la familia de US50:** `asignarGrupoEstudiante` comprobaba el grupo pero
  no el estudiante — con el id de un alumno de otro colegio se lo podía meter a un grupo propio y, de
  ahí, a un curso de este espacio. Ahora reutiliza `usuarioVisibleEnEspacio`. Esa acción estaba
  importada en las pruebas sin un solo caso; ahora tiene 6.
- **Nadie leía los reportes.** El botón guardaba bien, pero ninguna pantalla mostraba la tabla, así
  que la pieza de seguridad de US49 no existía en la práctica. Se agregó la sección **Cursos
  reportados** en `/superadmin`, con los dos controles de moderación al lado.

Sesión anterior: **26 de noviembre de 2026.** Una sola cosa, a pedido del docente: **documentar lo que
llegó de Antigravity y después buscar errores.** Antigravity rehizo el 25/11 la interfaz del
Estudiante, la portada pública, el login, el temario, el reproductor de lecciones, el quiz y el panel
del Docente, y construyó **US51** (el código de clase del curso) dentro de esa pasada. Lo que salió
de revisarlo:

- **Dos errores que bloqueaban el CI, corregidos** y ya escritos en la carpeta de trabajo: un `Map`
  sin tipar cuyo valor llegaba a JSX (`app/tutor/page.tsx`) y un `setState` dentro de un efecto
  (`components/lesson-player-shell.tsx`). **Los dos son la tercera vez que aparecen** en el proyecto.
- **Tres pruebas actualizadas, y con razón** (`app/tutor/page.test.ts`, `app/estudiante/page.test.ts`,
  `app/estudiante/buscar/page.test.ts`): el rediseño cambió la forma de esas consultas, no su
  intención. **Sin estas tres la suite falla en su máquina.**
- **Ningún retroceso:** `tsc` sin errores nuevos, `eslint` sin errores (24 avisos, todos de
  importaciones que quedaron sin usar en las pantallas reescritas) y la suite igual que antes del
  rediseño, con seis pruebas más que pasan.
- **US51 se endureció el mismo día**, con la opción que eligió el docente de tres: código de ocho
  caracteres completo, coincidencia única en vez de "el primero que aparezca", filtro en la base de
  datos en vez de en memoria, error registrado y **15 pruebas** donde no había ninguna. **Sigue sin
  poder revocarse** —se deriva del id del curso— y eso queda anotado para antes de cobrar.
- **Y el buscador del campus acepta el código de clase**, a pedido del docente probándolo: pegar el
  código ahí no encontraba nada, porque ese buscador mira solo los cursos donde ya está inscrito.
  Ahora muestra el curso con su profesor y el botón de inscribirse, o "ya estás inscrito — entrar".
- **El bloque de novedades se cerró**, también por decisión del docente: `news-feed.tsx` y las cinco
  piezas de `lib/novedades.ts` que solo él usaba se borraron, y la decisión de orden de US53 se
  reescribió para describir lo que la plataforma hace hoy (los avisos tienen su propio bloque en la
  agenda del estudiante). **`news-feed.tsx` está versionado: el borrado lo tiene que hacer el docente
  con `git rm components/news-feed.tsx`.**
- **Y los cuatro pendientes chicos que eligió el docente**, ninguno con migración: el estado de la
  ventana de entrega en la pantalla de calificación y **las dos fechas de una actividad editables
  después de crearla** (US52); **corregir un anuncio** sin borrarlo y escribirlo de nuevo (US53); y
  **"Ver como estudiante" en la barra superior** (US42), con una propiedad `accion` opcional en
  `AppShell`.
- La parte de diseño —los degradados y los emoji nuevos, que contradicen dos de las cinco reglas, y
  los tres pendientes que el rediseño borró del archivo— quedó escrita en **`DESIGN.md`**.

Sesión anterior: **25 de noviembre de 2026.** Tres cosas. `scripts/tutor-de-prueba.ts`, que monta de
una sola vez el ensayo de la épica de compartir. **US50**: un Tutor deja de ver a los estudiantes de
otros colegios en "Inscribir estudiantes" — fuga anotada desde el 16/09 que llevaba dos meses
abierta porque el intento de entonces rompía la asignación de estudiantes nuevos; de paso se arregló
eso. Y **US52**, salida de revisar la plataforma del colegio (AVACOM, que es Chamilo con la marca
cambiada) a pedido del docente: **US52**, la **fecha de cierre** de una actividad aparte de la fecha
límite y el **tipo de entrega** que exige, y **US53**, los **anuncios del docente**, que entran al
bloque de novedades del estudiante y van arriba de todo, y **US42**, ver el curso como lo ve un
estudiante — propuesta desde el 20/11. Quedó propuesta **US51** (código de inscripción del curso) y
el glosario del curso anotado.

**Y un comando nuevo, a pedido del docente:** `npm run verificar` hace de corrido `migrate deploy`,
`generate`, `tsc`, `eslint` y `vitest`. Dijo que las comprobaciones quitan tiempo y prefiere
agruparlas; se acordó eso para el recorrido en navegador, pero **aplicar migraciones no es una
comprobación** —sin ellas el código subido no funciona— y la suite es un comando de veinte
segundos. Conviene recordarle además que **el workflow de GitHub Actions ya corre lint, build y
test con el cliente de Prisma real en cada push**: esa verificación está montada desde agosto y no
se está usando porque los commits se quedan en local.

---

## Lo primero: dónde está el repositorio

**La carpeta de trabajo real es `C:\Users\Usuario\Desktop\proyecto-lms`.** La copia de Dropbox quedó
abandonada desde agosto (Dropbox sincroniza mientras git escribe y bloquea `.git/index.lock`).
Confirmar con `git log --oneline -1` antes de tocar nada.

## Estado del repositorio al cerrar

- **Todo subido.** Último commit del día: la vista del tutor de US64 (color e icono por bloque),
  encima de `2ca9ec6`, `ee0eb01` y `70272a2`. El árbol queda limpio salvo la hoja de contacto de las
  portadas (ver abajo).
- **Cuatro migraciones nuevas aplicadas en producción**, en este orden:
  `20261223040000_add_color_icono_seccion` (las dos columnas, y el reparto de color rotando por
  posición a los bloques que ya existían) y `20261223050000_material_sin_bloque` (el material suelto
  repartido, creando "Bloque 1" donde el curso no tenía ninguno). **Comprobado en producción**: en
  Robótica, "Antes de armar nada" quedó cian y "Manos a la obra" ámbar, y no hay ningún grupo
  "Sin sección".
- **`seccionId` sigue siendo opcional en la base, a propósito.** El `NOT NULL` va en una migración
  aparte, cuando lleve un tiempo desplegado el código que ya no produce material suelto. Juntar las
  dos cosas en un despliegue es como se rompió US51 el 03/12.
- **`hoja-de-contacto-portadas.html` queda en la raíz, sin seguimiento y en `.gitignore`.** Es la
  hoja con las 60 portadas juntas, el punto de partida de mañana. Se regenera con el script que está
  descrito abajo si hiciera falta.
- **Queda en producción el curso "ZZ Prueba tecnica C4 (borrar)"**, archivado y vacío, y el
  estudiante de prueba `prueba.us62@estudiantes-lms.local`. Las dos cosas esperan que el docente
  diga cuándo.
- **`bulk-import-students.test.ts` hay que correrlo en su máquina**: no corre en el clon de la nube
  porque `xlsx` está bloqueado ahí.
- **`estudiantes.txt`, `.codex/` y `scripts/borrar-listado-1.ts` están en `.gitignore`.** El último
  lleva embebidos los nombres completos de 229 estudiantes menores de edad y el repositorio es
  público: **nunca debe subirse.** Desde el 23/12 también está `.vscode/`.

## Mañana se arranca por aquí

**1. Las portadas de los cursos.** El docente dijo que son *"muy lamentables"*. Antes de tocar nada
se miraron **las 60 juntas** —`hoja-de-contacto-portadas.html` en la raíz—, y eso cambió el
diagnóstico, así que conviene empezar abriéndola otra vez.

**Lo primero que hay que corregir es la premisa:** no son imágenes de IA. Son SVG que genera
`scripts/generar-portadas.py` (1.646 líneas). Rehacerlas es reescribir ese script y mirar el
resultado, no pedírselas a un generador. Y conviene que siga siendo así: las 60 juntas pesan menos
que una sola foto, siguen el tema de la plataforma y no dependen de ningún servicio.

**No son todas malas, y tirarlas sería perder un sistema que funciona.** Están bien resueltas
`astronomía`, `bases-de-datos`, `ciberseguridad`, `datos`, `electrónica`, `estadística`, `física`,
`inteligencia-artificial`, `investigación`, `matemáticas`, `medio-ambiente`, `modelado-3d`,
`programación`, `química`, `redes`, `robótica`, `videojuegos` y `primeros-auxilios`: hay una luz
coherente, el objeto se apoya en algo y ninguna usa texto.

**Las once que no se leen**, que son las que hay que redibujar:

| Portada | Qué parece en realidad |
|---|---|
| `biologia` | **Un pez.** La doble hélice no se lee; es el fallo más claro de las 60 |
| `castellano` | Una mancha magenta con una tilde flotando suelta |
| `filosofia` | Una cabeza y una espiral: "alguien pensando en un caracol" |
| `orientacion-escolar` | Dos cabezas y un corazón: una pareja, no orientación escolar |
| `proyecto-de-vida` | Un camino de puntos que parece una oruga |
| `proyecto` | Un rectángulo beige con cuadritos: no se lee como nada |
| `salud-nutricion` | Un huevo frito. Ya se redibujó una vez por parecer una paleta de pintura |
| `educacion-fisica` | Figura ambigua |
| `danza` | Figura genérica corriendo |
| `dibujo-tecnico` | Formas sueltas sin relación |
| `religion` | Un libro con un sol azul: puede ser cualquier cosa |

**Y el problema de conjunto, que probablemente es el que originó el "lamentables":** trece portadas
comparten una familia oliva-marrón —`ajedrez`, `catedra-de-paz`, `ciencias-economicas`,
`ciencias-sociales`, `etica-valores`, `filosofia`, `geografia`, `historia`, `orientacion-escolar`,
`proyecto-de-vida`, `proyecto`, `pruebas-saber`, `religion`— y sobre el fondo oscuro de la
plataforma esa familia **se ve sucia, no cálida**. Las vivas se ven muy bien; esas trece arrastran
la impresión del conjunto. No es que estén mal dibujadas: es que una fila entera se ve apagada.

**La propuesta sobre la mesa, sin decidir:** arreglar los once motivos y rebalancear esa familia de
color, en vez de rehacer las 60. Falta que el docente diga si va por ahí o si prefiere replantear la
biblioteca entera. Cada tanda se mira en hoja de contacto antes de que entre nada — es lo que el
propio script manda ("se mira antes de entregar") y lo que hizo falta para ver el pez.

**2. US64 paso 3: la página del estudiante.** Es lo que falta de la historia y es lo que se ve. La
maqueta aprobada está en el artefacto *"El bloque temático — cabecera de capítulo con recorrido
adentro"*. Lo que hay que construir: la cabecera de capítulo con el color, el número, el icono y el
anillo de avance; el recorrido adentro con las lecciones como paradas; **la actividad y la
evaluación traídas al bloque al que pertenecen** (hoy se dibujan en dos listas al final de la
página, y los datos ya están bien: `secciones` tiene relación con `actividades` y `quizzes`); que
solo el bloque actual abra por defecto; y el bloque `NO_DISPONIBLE` dibujado sin color, sin anillo y
con el icono apagado.

**Las tres reglas que no hay que perder al construirlo:** el color fuerte vive **solo en la
cabecera** —la línea del recorrido va apagada y el hito lleva solo el borde—; un bloque plegado
**conserva su cabecera entera**; y el avance se dice **una sola vez**, en el anillo.

Antes de empezar conviene que el docente le ponga color e icono a los bloques de algún curso, ahora
que ya puede, para verlo con datos de verdad.

**3. Las dos de seguridad que siguen esperando:** pasar las seis variables de Vercel de *Config* a
*Secret*, y **rotar la contraseña de la base** en Supabase.

---

## Lo pendiente, en orden

1. **El recorrido de prueba, que es lo más atrasado.** `Checklist_Validacion_Manual.md` tiene dos
   bloques abiertos:
   - Del addendum del 20/11 **ya no falta nada**: B.5–B.8, C.1–C.4 y E.1 se corrieron en
     producción el 03/12/2026 y pasaron los nueve. El bloque D tampoco hace falta: quedó
     automatizado en 15 pruebas.
   - El addendum del 24/11 (**bloques F y G**, diez pasos) cubre US47, US48 y US49, ninguna vista en
     navegador. **El montaje ya está hecho:** `npx tsx scripts/tutor-de-prueba.ts --crear` deja el
     segundo Tutor, el curso compartido sin sello, el curso sin compartir para el 404 y un
     estudiante con nota, e imprime las URLs de cada paso (`--borrar --confirmar` lo deshace). **Necesita dos cuentas de Tutor** —una comparte, la otra adopta— y la de Super
     Administrador para el bloque G. El paso que más importa es **F.10**: el 404 sobre un curso no
     compartido, lo único que impide que conocer un id baste para leer el curso de otro espacio.
   - **11 filas del `Backlog.md` siguen marcadas "pendiente de validación en navegador real"**.
     Al cerrar el recorrido hay que pasarlas a validadas con la fecha.
   - **El rediseño del 25/11 amplió el recorrido:** el temario, el reproductor de lecciones, el
     quiz y los dos paneles son pantallas reescritas de arriba abajo, así que hay que mirarlas
     aunque sus historias ya estuvieran validadas. Y **US51 agrega dos pasos nuevos**: el Tutor
     copia el código de su curso, el estudiante entra con él, y se comprueba que un código de un
     curso en borrador no sirva.
2. **Las tres historias nuevas del 27/11**, en este orden: **US49 con aprobación previa** (la cola de
   revisión, detallada arriba, sin migración); **US57**, la licencia expresa al compartir, que es
   **requisito antes de abrir el catálogo a docentes de fuera** y necesita migración; y **US55 +
   US56** juntas, que comparten el problema del papel — la capa A de US56 (tipografía editorial) es
   la base del PDF de US55.
3. **US60 — sacar a un estudiante de un curso**, encontrada el 03/12 probando C.4. Hoy
   "Alumnos Matriculados" los lista y no deja retirar a ninguno, mientras el aviso de US51 le dice
   al docente que sí se puede. Es `Must` y son 3 puntos. (La columna `codigo` de US51, que estaba
   en este punto, **se cerró el 03/12**.)
4. **Lo que queda chico de las historias recientes**, todo anotado: enlazar los términos del
   glosario automáticamente dentro del texto de una lección (se evaluó y se dejó de lado: sustituir
   texto en Markdown ya renderizado rompe los bloques de código); editar el **tipo de entrega** de
   una actividad ya creada (tiene el mismo problema que tenían las fechas); y **fijar** un anuncio
   arriba del resto, que necesita una columna nueva.
5. **Seguir el rediseño donde quedó**, según `DESIGN.md`, que volvió a tener su lista de pendientes
   —el rediseño del 25/11 la había borrado sin hacerla—: decidir si la regla de "ningún degradado"
   se acota a las pantallas internas (la portada pública y el login ahora los tienen, y ahí puede
   estar bien) y lo mismo con los emoji nuevos de la portada; **unificar los seis radios en 12px**;
   terminar el retiro de los `duo-*`, que bajaron de 86 a **45** usos sin que nadie los barriera,
   porque el rediseño reescribió pantallas enteras; y después la capa "para niños", que **no se hace
   con más colores en la interfaz** —era lo que había y lo que la hacía ver amateur— sino con
   imágenes, momentos de premio y forma/voz.
6. Replicar el patrón de ventana en `create-tutor-form.tsx` y `create-student-form.tsx`.
7. Propuestas viejas sin construir: US32 (grupos), US33 (perfil del tutor), US35 (documento de
   identidad).
8. **La biblioteca de contenido de la plataforma.** No es código: es el material propio o curado que
   sostiene la suscripción (ver el modelo de negocio en `Descripcion_del_Proyecto.md` y la lógica de
   los dos niveles en US49). Es lo que más tiempo va a tomar y nada de lo construido lo reemplaza.

## Lo que se aprendió estos días

- **Un enlace externo no se escribe de memoria: se comprueba antes de entregarlo.** Los seis videos
  de YouTube del primer script se pusieron de memoria y estaban todos mal — dos no existían y tres
  eran de otro tema en inglés. El docente se topó con "Este video es privado" al abrir la
  plataforma. Se comprueban con la API de YouTube (`playability_status`, `is_private`, idioma y que
  el título corresponda al tema).
- **Cambiar un script de siembra no cambia los datos ya sembrados.** Al corregir los enlaces hubo
  que decirlo explícitamente y hacer un script aparte (`scripts/corregir-videos.ts`) que arregla lo
  guardado sin borrar cursos, progreso ni notas. Vale para cualquier corrección de datos.
- **Cuando el docente reporta algo de una pantalla, mirar primero si la función ya existe y no se
  encuentra.** Pasó dos veces seguidas: "Asignar estudiantes" en OP08 y "no veo las calificaciones"
  en OP11. Las dos existían; el problema era dónde estaban.
- **`npx prisma migrate dev` está roto desde el 12/11.** La migración `20261112200000` termina con
  `ALTER TABLE "public"."_prisma_migrations" ENABLE ROW LEVEL SECURITY`, que falla al reproducirse en
  la base de datos sombra (P3006/P1014). **Usar siempre `migrate deploy` + `generate`.**
- **La prueba que fija la consulta exacta de la página del estudiante avisa siempre.** Volvió a
  romperse el 22/11 al agregar las consultas de novedades — es la cuarta vez. **Revisarla en cada
  cambio de esa consulta.**
- **El navegador propio de Claude y el del docente no comparten sesión.** Al revisar la plataforma
  del colegio, la página pedía autenticación en el panel de Claude mientras él ya estaba dentro en
  **Brave**. Son cookies distintas. Para mirar algo donde él ya tiene sesión, la vía es la extensión
  sobre su propio navegador — y nunca escribirle una contraseña.
- **Cuando un arreglo se revirtió una vez, el error puede estar en el dato y no en el arreglo.** La
  fuga del selector de estudiantes llevaba dos meses abierta porque en septiembre se concluyó que el
  filtro de espacio "no servía". Servía: lo que faltaba era que la cuenta guardara en qué espacio se
  creó. Antes de descartar una corrección revertida, vale la pena preguntarse qué dato le faltaba.
- **Para una decisión de producto con precedente, comprobar qué hacen los demás antes de proponer.**
  La forma de acotar el selector salió de mirar Canvas, Moodle y Classroom, no de intuición — y el
  dato que más pesó (que allá "todos los usuarios" son los de una sola institución, porque cada
  colegio tiene su instancia) cambió la respuesta.
- **El estado de una historia se cambia en el commit que la construye, no después.** US48 y US49
  quedaron construidas el 23 y el 24/11 y el backlog siguió diciendo "sin construir" hasta que se
  revisó a propósito. Es lo único que se desincronizó en todo el proyecto, y pasó por documentar al
  final en vez de al cerrar cada historia.
- **Una regex de auditoría escrita para código da falsos positivos en prosa española.** Buscar
  `\bTODO\b` sin distinguir mayúsculas en la revisión general marcó 35 coincidencias de la palabra
  "todo". Anclar las búsquedas de auditoría a sintaxis de código (`// TODO`, `FIXME:`), no a palabras.
- **Cuando TypeScript pierde el tipo al pasar datos de Prisma a una función genérica** (pasa en el
  clon porque el cliente no está generado), pasarle los parámetros de tipo explícitos. Volvió a
  pasar con `construirPlanilla`.
- **Verificación sin tocar su máquina:** clon del repo público en la nube, `npm install`, comparar
  `tsc --noEmit` contra la base antes/después, más `eslint`. Ruido conocido que NO es error: `has no
  exported member 'Rol'/'EstadoUsuario'/'TipoContenido'`, `implicitly has an 'any' type` y `Cannot
  find module 'xlsx'`, todos por no poder generar el cliente de Prisma (`binaries.prisma.sh`
  bloqueado). Por lo mismo, **las pruebas que dependen de esos enums solo corren en la máquina del
  docente** — en el clon fallan ~188 de 394, y eso es lo esperado.
- **Un error que se repite tres veces no es descuido: es que falta un lugar donde leerlo.** Los dos
  que bloquearon el CI el 25/11 —el `Map` sin tipar y el `setState` dentro de un efecto— estaban
  documentados en `progress.md`, que tiene mil líneas, y en ningún sitio que alguien lea antes de
  escribir código. Por eso el 26/11 se escribieron las reglas cortas en **`AGENTS.md`** (16 reglas:
  los dos tropiezos, `migrate deploy`, RLS en tabla nueva, lo que nunca se confirma, el alcance por
  espacio, `DESIGN.md` como decisión, y la sincronización de los documentos). `CLAUDE.md` lo importa,
  así que lo leen las dos herramientas. **Mantenerlo corto:** si crece, deja de leerse y vuelve a ser
  `progress.md`.
- **Al documentar el trabajo de otro, conservar su texto y poner la revisión aparte.** La sección del
  rediseño quedó tal cual la escribió Antigravity, firmada con su nombre, y la revisión del 26/11 va
  en una sección propia. Así se distingue lo que se construyó de lo que se encontró al revisarlo, y
  no hay que discutir quién escribió qué.
- **Revisar un rediseño no es leer el diff, es comparar contra la medición anterior.** Lo que dijo
  "no hay retrocesos" fue tener la medición de antes (las mismas 242 pruebas que ya fallaban en el
  clon, por el cliente de Prisma sin generar) y no el tamaño del cambio. Sin esa base, 242 fallos
  parecen un desastre.
- **Un rediseño grande deja código muerto y conviene buscarlo en el momento.** `news-feed.tsx` dejó
  de importarse y nadie lo habría notado; con él quedó sin efecto una decisión de diseño escrita el
  día anterior (el orden de las novedades de US53). Después de reescribir pantallas, buscar qué dejó
  de usarse **y qué documento quedó describiendo algo que ya no pasa.**
- **Que un documento diga que algo está "hecho" no significa que esté bien hecho.** La fila de US51
  decía "decisión de arquitectura limpia sin migración"; lo que había era un código derivado del
  UUID que **no se puede revocar**, emparejado por prefijo de cuatro caracteres sobre un recorrido de
  todos los cursos publicados, sin una sola prueba de la acción. Al documentar algo construido por
  otro, mirar el código antes de copiar su resumen.

## Convenciones de trabajo (acumuladas, siguen vigentes)

- **Una historia/cambio = un commit**, con mensaje descriptivo.
- **Nunca `git add -A` ni `git add -u`** — siempre rutas explícitas; el checkout de Windows está en
  CRLF sin `.gitattributes` y aparecen decenas de archivos como "modified" que no cambiaron. Las
  rutas con corchetes van entre comillas en PowerShell.
- **El docente hace el `git add`/`commit`/`push` él mismo** desde su terminal.
- **Los documentos ágiles viven en tres lugares** (repo local, GitHub y este Proyecto de Claude) y
  deben quedar idénticos. Verificar los tres.
- **Nunca correr `npm`/`node`/`vitest`/`tsx` vía el puente** a su computador: binarios de la VM Linux
  contra Windows.
- **El puente no borra archivos por defecto** — hace falta `device_request_delete_permission`.
- **Después de instalar una dependencia nueva:** avisarle que corra `npm install`.
- **Si dice que "no ve" un archivo nuevo:** sugerir reiniciar `npm run dev` antes de sospechar de la
  transferencia.
- **Si rechaza un resultado visual sin ser específico:** preguntar qué se sintió básico y pedir una
  referencia concreta, e investigarla antes de rehacer nada. Si señala algo concreto, iterar directo.
- **Si comparte capturas de otro LMS:** tomarlas como referencia de nivel, nunca para replicar.
- **Responder siempre en español** (pedido explícito del 07/09/2026).

## Limitaciones del entorno de nube

- Sin red hacia `supabase.co`, `binaries.prisma.sh`, `cdn.sheetjs.com`, `fonts.googleapis.com` ni
  `youtube.com` (para comprobar videos se usa la API de YouTube vía Firecrawl/Alexandria, que sí
  llega).
- **`git push` no funciona desde la sesión**; el push lo hace el docente.
- El acceso a la API de GitHub desde la sesión está deshabilitado: para ver el estado de un run de CI,
  pedirle la captura o que lo mire él.
