<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Reglas del proyecto — LMS del docente Fabio Andrés Aguirre

> Escritas el 26/11/2026. El motivo es concreto: al revisar el rediseño de ese día aparecieron **dos
> errores que ya se habían cometido y documentado dos veces cada uno**, y no existía ningún archivo
> donde quien escribe código los pudiera leer antes de empezar. Estaban solo en `progress.md`, que
> tiene mil líneas. Esto es la versión corta.

## Lo que rompe el CI y ya pasó tres veces

1. **Un `Map` cuyo valor llega a JSX va tipado.** `new Map(x.map(c => [c.id, c.titulo]))` infiere
   `Map<any, unknown>` cuando `x` viene de un `Promise.all` con respaldo, y `unknown` no es un
   `ReactNode`: `tsc` lo rechaza. Escribir `new Map<string, string>(...)` y anotar el parámetro del
   `map`. (Pasó el 19/11, el 22/11 y el 25/11.)
2. **Nunca `setState` dentro de un `useEffect`.** `eslint` lo marca
   (`react-hooks/set-state-in-effect`) y rompe `npm run lint`. Si hace falta que algo pase una sola
   vez, la guarda va fuera de React (`sessionStorage`, una referencia), no en estado. (Pasó el
   15/09, el 19/11 y el 25/11.)

## Base de datos

3. **`npx prisma migrate dev` está roto** desde el 12/11 (la migración `20261112200000` activa RLS
   sobre `_prisma_migrations` y falla en la base sombra). Usar siempre
   **`npx prisma migrate deploy` + `npx prisma generate`**, o `npm run verificar`, que hace las dos y
   después tipos, lint y pruebas.
4. **Toda tabla nueva lleva `ENABLE ROW LEVEL SECURITY`** en la misma migración que la crea.
5. **Las columnas se escriben en camelCase** (`espacioId`, `createdAt`, `espacioOrigenId`); los
   modelos se mapean a tablas en snake_case con `@@map`.

## Seguridad, que acá no es teórica

6. **La plataforma es para menores de edad y el repositorio es público.** Nunca confirmar
   `estudiantes.txt`, `.codex/` ni `scripts/borrar-listado-1.ts` (este último lleva embebidos los
   nombres completos de 229 estudiantes). Están en `.gitignore`: dejarlos ahí.
7. **Nunca `git add -A` ni `git add -u`** — siempre rutas explícitas. El checkout de Windows está en
   CRLF sin `.gitattributes` y aparecen decenas de archivos como modificados sin haber cambiado.
8. **`OpcionesQuiz.esCorrecta` no viaja al navegador.** La calificación se hace en el servidor.
9. **Ocultar un control no es una restricción.** Toda regla de acceso se comprueba en la acción del
   servidor, aunque la interfaz ya no ofrezca la opción.
10. **El alcance por espacio se respeta** (`lib/espacio-scope.ts`): un Tutor solo ve e inscribe
    estudiantes de su propio espacio. La única pantalla que cruza espacios a propósito es el
    catálogo de cursos compartidos, y solo muestra lo que su autor marcó como compartible.

## Al tocar código que ya existe

11. **No borrar comentarios que expliquen un permiso, un alcance por espacio o una decisión de
    diseño.** Ya pasó en un rediseño anterior y hubo que reponerlos uno por uno.
12. **`app/estudiante/cursos/[courseId]/page.test.ts` fija la consulta exacta de esa página** y avisa
    cada vez que cambia (cinco veces hasta hoy). Si falla, lo que hay que revisar es si la consulta
    nueva sigue trayendo lo que la pantalla necesita — no silenciar la prueba.
13. **El diseño está decidido en `DESIGN.md`**, que es la decisión y no una descripción: cuando una
    pantalla no coincide con lo que dice ese archivo, lo que está mal es la pantalla. Si hace falta
    cambiar una regla, se cambia el archivo a propósito y se deja escrito por qué.

## Despliegue

17. **El build de Vercel corre `npm run vercel-build`**, que es `prisma generate && next build`. Sin
    ese `generate`, `next build` falla al revisar tipos y **el despliegue se cae**: Vercel instala
    las dependencias pero no genera el cliente de Prisma, y el `postinstall` del proyecto
    (`prisma skills sync`) tampoco lo hace. No quitar ese script.
18. **Los errores de `@prisma/client` en el clon de verificación NO son "ruido del entorno".**
    `has no exported member 'Rol'`, `Property 'quizzes' does not exist on type 'PrismaClient'` y
    familia aparecen cuando el cliente no está generado — y eso es exactamente lo que le pasaba al
    build de producción. Del 19/11 al 28/11 se dieron por ruido en cada sesión mientras Vercel
    fallaba **17 despliegues seguidos** y el sitio público servía una versión de once días atrás.
    Si aparecen, lo correcto es generar el cliente (`npx prisma generate`) y mirar qué queda, no
    filtrarlos.

## Fechas y horas

19. **La plataforma vive en la hora de Colombia.** Toda fecha pasa por `lib/zona-horaria.ts`:
    `fechaDesdeCampoLocal` para leer un `<input type="datetime-local">`, `valorParaCampoDeFecha`
    para llenarlo y `formatearFecha`/`formatearFechaHora` para mostrar. **Prohibido**
    `new Date(valorDelFormulario)`, `getHours()`/`getDate()` y `toLocaleDateString` sin
    `timeZone`: las tres usan la hora local del proceso, que es Colombia en el computador del
    docente y **UTC en Vercel**. Por eso las fechas de una actividad se corrían cinco horas cada
    vez que se abría y guardaba el editor (encontrado probando en producción, 01/12/2026).
20. **Una prueba de fechas fija instantes absolutos** (`new Date("...Z")`) y la hora que debe
    verse en Colombia. Si construye la fecha con la hora local y espera la hora local, se compara
    consigo misma: pasa en cualquier máquina y no comprueba nada. Eso era lo que había, y es la
    razón de que el defecto llegara a producción.

## Texto en español

21. **Buscar y comparar pliegan la ñ; guardar y ordenar la respetan** (01/12/2026). Al comparar
    dos textos escritos por el docente —`terminoParaComparar` del glosario, las palabras clave de
    `lib/portadas.ts`— la ñ cuenta como n, porque escribe "Diseno" cuando va de afán. Lo que se
    guarda conserva lo que escribió, y la letra del índice del glosario distingue la Ñ, que es una
    letra del abecedario y tiene grupo propio.

## Formularios

22. **Un error nunca borra lo escrito** (02/12/2026). React 19 vacia los campos no controlados en
    cuanto termina la accion, falle o no. Toda accion de formulario devuelve `valores` en cada
    salida de error (`loQueEscribio` de `lib/formulario.ts`) y el formulario usa
    `useFormularioRecordado`: `key={llave}` en el `<form>` y `defaultValue={previos?.campo ?? ...}`
    en cada campo. Un formulario nuevo nace asi. Lo unico que no vuelve es el archivo de un
    `<input type="file">` —ningun navegador deja asignarlo por codigo—, y donde haya archivo el
    formulario lo dice en vez de dejar que se descubra al enviar.
23. **Una prueba de accion usa `toMatchObject` y no `toEqual`** para un error: el resultado trae
    ademas `valores`, y `toEqual` exige la forma exacta.

## Lo construido tiene que ser alcanzable

24. **Un control que no se renderiza no es una funcion: es codigo muerto con pruebas** (03/12/2026).
    `EnrollGroupDialog` estaba importado en la pagina del curso y nunca puesto en pantalla, asi que
    "matricular un salon completo" no existia aunque la accion estuviera construida, autorizada y
    probada. Es la cuarta vez con la misma forma —los reportes que nadie leia, la ficha del catalogo
    sin sello, "Asignar estudiantes"—. Al terminar una historia, **abrir la pantalla y llegar al
    control desde el navegador**; que la prueba pase no dice que haya camino. Desde el 03/12/2026
    **`no-unused-vars` es error y no aviso**, asi que una importacion que sobra rompe el CI; para
    decir "no se usa a proposito" se antepone `_` al nombre.

25. **Lo que TypeScript no ve aqui, lo ve Vercel —y para entonces ya es tarde** (03/12/2026).
    `prisma generate` no corre en el contenedor, asi que `prisma` queda sin tipos y un
    `create` al que le falta una columna obligatoria **compila limpio aqui y rompe la
    compilacion en Vercel**. Paso con US51: `codigo` quedo `NOT NULL` en la base, tres
    scripts de siembra se fueron sin el, el despliegue fallo, produccion se quedo en el
    commit anterior y **crear un curso dejo de funcionar** durante una hora. Dos
    consecuencias: al agregar una columna obligatoria, **buscar en todo el repo cada sitio
    que crea esa tabla** —scripts de siembra incluidos, aunque no sean parte de la
    aplicacion—, y dejar una prueba que lea el texto del codigo fuente, no los tipos
    (`lib/codigo-en-cada-curso.test.ts` es el modelo). Y despues de cada push,
    **mirar que el despliegue haya quedado verde**: un build rojo con la migracion ya
    corrida deja produccion rota sin que nadie avise.

26. **Los nombres de personas pasan siempre por `lib/nombres.ts`** (22/12/2026). `normalizarNombre`
    para guardar y mostrar —capitalizado, nunca MAYÚSCULA SOSTENIDA, partículas en minúscula, **sin
    inventar tildes**— y `plegarNombre` para buscar y comparar. Los listados que alimentan la
    plataforma llegan en mayúscula desde otro sistema, así que sin una sola puerta cada camino de
    entrada guarda distinto. Subir a mayúscula es gratis; bajar es adivinar: si hace falta un
    listado oficial en mayúscula, se pasa al imprimir y no en la base.

## Dos agentes en el mismo repositorio

> Escritas el 26/12/2026, despues de perder una tarde de trabajo. En este
> proyecto trabajan **Claude** y **Antigravity**. Las cuatro reglas que
> siguen no son burocracia: cada una sale de algo que ya salio mal.

27. **Una carpeta por agente, con `git worktree`** (24/12/2026). Ese dia los
    dos estabamos escribiendo en `Desktop\proyecto-lms` a la vez y el trabajo
    de uno quedo encima del del otro **sin un solo aviso**. Git no protege de
    eso: no es un conflicto de ramas, son dos procesos escribiendo el mismo
    archivo. Las ramas `antigravity/*` y `claude/*` existen desde noviembre y
    no bastaron, porque compartir rama no era el problema — compartir carpeta
    si. Antes de empezar:
    `git worktree add ..\lms-<agente> -b <agente>/<historia>`.

28. **Una historia, un dueno, de punta a punta.** Nunca "uno hace la pantalla
    y el otro la accion": esa costura es donde quedan los huecos. US64 lo
    mostro — la columna `color` la escribio un lado y el formulario de crear
    bloque el otro, y entre los dos quedo un bloque que **nacia siempre
    cian**, con la paleta construida y sin usar.

29. **Las migraciones y `schema.prisma` tienen un solo dueno.** Dos agentes
    creando migraciones en paralelo generan carpetas con fecha que chocan y
    un historial que no corre en orden — y una migracion mal ordenada no se
    arregla con un commit, se arregla a mano sobre la base de produccion. Si
    una historia necesita una columna, se pide; no se escribe por fuera.

30. **El que no lo construyo, lo revisa antes de mezclar.** US65 estaba bien
    hecha y aun asi llevaba **dos dias sin commitear**, los SVG en disco
    estaban desfasados del generador y nadie habia comprobado que el
    generador fuera determinista — tres cosas que aparecieron solo porque las
    miro quien no las habia escrito. Al terminar una historia: commit
    siempre, el mismo dia, aunque falte pulir.

31. **Ningun agente corre `git stash`, `git checkout` ni nada que escriba en
    `.git/` en la maquina del docente** (26/12/2026). El terminal de Claude
    no puede borrar archivos, asi que git crea su `.git/index.lock`, hace el
    trabajo y **no puede borrarlo al terminar**. El lock se queda, y mientras
    exista **todo `git add` y todo `git commit` fallan**. Paso de verdad: un
    `git stash` del 24/12 a las 03:40 dejo el repositorio bloqueado **dos
    dias**, con 141 archivos de dos historias sin poder guardarse, y la causa
    parecia ser cualquier otra cosa. Leer el estado (`log`, `status`, `diff`)
    es libre; escribir, nunca. Si aparece *"Unable to create
    '.git/index.lock': File exists"*, se borra a mano: `del .git\index.lock`.

32. **`npm run tipos` no comprueba las fronteras cliente/servidor: eso solo
    lo ve `next build`** (26/12/2026). US67 convirtio el temario del Tutor en
    componente de cliente para poder arrastrar, y con eso todo el arbol que
    colgaba de el paso a ser codigo de navegador — arrastrando, por una
    funcion de una linea, hasta `lib/supabase/admin.ts`, el cliente con la
    clave de servicio. **`tsc`, `eslint` y 43 pruebas pasaron todas**; el
    build se cayo con `Can't resolve 'fs'`, y se cayo haciendo su trabajo.
    Asi que una historia que marca algo como `"use client"` **no esta
    comprobada hasta que hay un `next build`**, y lo barato es mirar que el
    despliegue quede verde antes de darla por buena (regla 25).

    La regla que deja, para el codigo: **una funcion pura no comparte archivo
    con un cliente privilegiado.** Lo que puede ejecutarse en el navegador
    vive donde no importe nada que no pueda — por eso existe
    `lib/documentos.ts`.

## Documentación

14. **`Backlog.md` y `progress.md` se sincronizan 1:1** y el estado de una historia se cambia **en el
    commit que la construye**, no después.
15. **Una historia = un commit**, con mensaje descriptivo. El docente hace `add`/`commit`/`push` él
    mismo.
16. **Responder siempre en español** (pedido del docente, 07/09/2026).

