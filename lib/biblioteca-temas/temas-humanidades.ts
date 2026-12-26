import type { TemaBiblioteca } from "./tipos";

/**
 * US68 — Temas curados de Ciencias, Matemáticas aplicadas, Lenguaje,
 * Sociales, Inglés, Bienestar Escolar y Artística para cobertura integral de
 * un colegio colombiano.
 */
export const TEMAS_HUMANIDADES: TemaBiblioteca[] = [
  {
    id: "ecosistemas-colombia-cadenas-troficas",
    titulo: "Ecosistemas y cadenas tróficas de Colombia",
    resumen:
      "Productores, consumidores y descomponedores en páramos, selvas y humedales colombianos.",
    area: "Ciencias Naturales",
    grados: "6.° - 7.°",
    duracionMinutos: 35,
    colorBloque: "verde",
    iconoBloque: "experimento",
    palabrasClave: ["ecosistema", "cadena trofica", "paramo", "biodiversidad", "colombia"],
    lecciones: [
      {
        titulo: "¿Cómo fluye la energía en un ecosistema?",
        descripcion: "Comprende el papel de productores, consumidores y descomponedores.",
        tipo: "TEXTO",
        contenido: `Un **ecosistema** reúne a los seres vivos (**factores bióticos**) y al ambiente físico como agua, luz y suelo (**factores abióticos**).

En una **cadena trófica**, la energía pasa de un organismo a otro:

1. **Productores:** plantas y algas que fabrican su alimento con luz solar (ej. el frailejón en el páramo).
2. **Consumidores:** animales herbívoros y carnívoros que se alimentan de otros seres vivos.
3. **Descomponedores:** hongos y bacterias que devuelven nutrientes al suelo.

::: dato Colombia, potencia mundial de biodiversidad
Colombia alberga cerca del **50 % de los páramos del planeta**, ecosistemas clave que actúan como esponjas naturales de agua dulce.
:::

::: pregunta ¿Qué papel cumplen los hongos y bacterias al reciclar materia orgánica hacia el suelo?
- [ ] Productores
- [ ] Consumidores primarios
- [x] Descomponedores
> Sin descomponedores, los nutrientes quedarían atrapados y las plantas no podrían volver a usarlos.
:::`,
      },
    ],
    quiz: {
      titulo: "Quiz: Ecosistemas y cadenas tróficas",
      descripcion: "Identifica los niveles de una cadena alimentaria.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Cuál de los siguientes es un factor abiótico de un ecosistema?",
          opciones: [
            { texto: "La temperatura y el agua", esCorrecta: true },
            { texto: "Un árbol de roble", esCorrecta: false },
            { texto: "Una colonia de hormigas", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué nivel trófico inicia casi todas las cadenas alimentarias terrestres?",
          opciones: [
            { texto: "Productores (plantas)", esCorrecta: true },
            { texto: "Depredadores tope", esCorrecta: false },
            { texto: "Carroñeros", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Ecosistema", definicion: "Sistema formado por seres vivos y el entorno físico con el que interactúan." },
      { termino: "Cadena trófica", definicion: "Ruta que muestra cómo pasa la energía alimentaria de un organismo a otro." },
      { termino: "Páramo", definicion: "Ecosistema de alta montaña tropical esencial para regular y almacenar agua." },
    ],
  },
  {
    id: "tabla-periodica-enlaces-quimicos",
    titulo: "La tabla periódica y los enlaces químicos",
    resumen:
      "Cómo leer grupos y periodos en la tabla periódica y diferenciar enlaces iónicos de covalentes.",
    area: "Ciencias Naturales",
    grados: "8.° - 11.°",
    duracionMinutos: 40,
    colorBloque: "cian",
    iconoBloque: "experimento",
    palabrasClave: ["quimica", "tabla periodica", "atomo", "enlace", "ionico", "covalente"],
    lecciones: [
      {
        titulo: "Leer la tabla periódica sin memorizarla entera",
        descripcion: "Número atómico, grupos verticales y cómo se unen los átomos.",
        tipo: "TEXTO",
        contenido: `La **tabla periódica** ordena los elementos según su **número atómico** (cantidad de protones en el núcleo).

- Las columnas verticales (**grupos**) agrupan elementos con comportamiento químico parecido.
- Cuando dos átomos se unen para volverse estables forman un **enlace químico**:
  - **Enlace iónico:** un átomo cede electrones y otro los recibe (ejemplo: la sal de cocina, \`NaCl\`).
  - **Enlace covalente:** dos átomos comparten electrones (ejemplo: el agua, \`H₂O\`).

::: pregunta En la molécula de agua (\`H₂O\`), el oxígeno y el hidrógeno comparten electrones. ¿Qué tipo de enlace forman?
- [ ] Enlace iónico
- [x] Enlace covalente
- [ ] Mezcla mecánica
> Compartir pares de electrones entre no metales es la marca del enlace covalente.
:::`,
      },
    ],
    quiz: {
      titulo: "Comprobación: Tabla periódica y enlaces",
      descripcion: "Verifica conceptos clave de estructura atómica y enlaces.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Qué indica el número atómico de un elemento?",
          opciones: [
            { texto: "La cantidad de protones en su núcleo", esCorrecta: true },
            { texto: "El año en que fue descubierto", esCorrecta: false },
            { texto: "Su temperatura de ebullición", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué ocurre en un enlace iónico?",
          opciones: [
            { texto: "Un átomo transfiere electrones a otro", esCorrecta: true },
            { texto: "Los átomos no interactúan entre sí", esCorrecta: false },
            { texto: "Se dividen los núcleos atómicos", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Número atómico", definicion: "Cantidad de protones que tiene un átomo en su núcleo; identifica al elemento." },
      { termino: "Enlace covalente", definicion: "Unión química en la que dos átomos comparten electrones." },
      { termino: "Enlace iónico", definicion: "Unión química generada por la transferencia de electrones y atracción de cargas opuestas." },
    ],
  },
  {
    id: "teorema-pitagoras-triangulos",
    titulo: "Teorema de Pitágoras en problemas reales",
    resumen:
      "Calcula distancias y lados desconocidos en triángulos rectángulos paso a paso.",
    area: "Matemáticas",
    grados: "8.° - 9.°",
    duracionMinutos: 40,
    colorBloque: "ambar",
    iconoBloque: "datos",
    palabrasClave: ["pitagoras", "geometria", "triangulo", "hipotenusa", "catetos"],
    lecciones: [
      {
        titulo: "Catetos e hipotenusa: la fórmula \`a² + b² = c²\`",
        descripcion: "Cómo ubicar siempre la hipotenusa y resolver distancias en planos y rampas.",
        tipo: "TEXTO",
        contenido: `El **Teorema de Pitágoras** funciona **únicamente en triángulos rectángulos** (los que tienen un ángulo de 90°).

- Los dos lados que forman el ángulo recto se llaman **catetos** (\`a\` y \`b\`).
- El lado más largo, frente al ángulo de 90°, es la **hipotenusa** (\`c\`).

> Relación fundamental: **\`a² + b² = c²\`**.

::: intentalo Calcula la diagonal de una cancha pequeña
Un rectángulo mide 6 metros de ancho y 8 metros de largo. ¿Cuánto mide la diagonal que lo cruza de esquina a esquina?
---
\`c² = 6² + 8² = 36 + 64 = 100\`, por lo tanto \`c = √100 = 10 metros\`.
:::`,
      },
    ],
    quiz: {
      titulo: "Quiz: Teorema de Pitágoras",
      descripcion: "Aplica la relación entre catetos e hipotenusa.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "Si los catetos de un triángulo rectángulo miden 3 cm y 4 cm, ¿cuánto mide la hipotenusa?",
          opciones: [
            { texto: "5 cm", esCorrecta: true },
            { texto: "7 cm", esCorrecta: false },
            { texto: "12 cm", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿En qué tipo de triángulos se aplica el Teorema de Pitágoras?",
          opciones: [
            { texto: "Solo en triángulos rectángulos (con un ángulo de 90°)", esCorrecta: true },
            { texto: "En cualquier polígono de cuatro lados", esCorrecta: false },
            { texto: "Solo en triángulos equiláteros", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Hipotenusa", definicion: "Lado más largo de un triángulo rectángulo, ubicado frente al ángulo de 90°." },
      { termino: "Cateto", definicion: "Cada uno de los dos lados que forman el ángulo recto de un triángulo rectángulo." },
    ],
  },
  {
    id: "comprension-lectora-idea-principal",
    titulo: "Comprensión lectora: idea principal e inferencias",
    resumen:
      "Aprende a distinguir lo esencial de los detalles y a leer entre líneas cualquier texto.",
    area: "Lenguaje y Comunicación",
    grados: "6.° - 9.°",
    duracionMinutos: 35,
    colorBloque: "rosa",
    iconoBloque: "libro",
    palabrasClave: ["lectura", "comprension", "idea principal", "inferencia", "lenguaje"],
    lecciones: [
      {
        titulo: "Tres niveles de lectura: literal, inferencial y crítico",
        descripcion: "Estrategias concretas para no perderte en lecturas largas y pruebas Saber.",
        tipo: "TEXTO",
        contenido: `Leer bien no es solo pronunciar palabras: es construir sentido. Cuando te enfrentas a un texto académico o a una prueba, pregúntate tres cosas:

1. **Nivel literal:** ¿qué dice exactamente el texto?
2. **Nivel inferencial:** ¿qué puedo deducir a partir de las pistas aunque no esté escrito de forma directa?
3. **Nivel crítico:** ¿qué intención tiene el autor y qué opino con argumentos?

::: pregunta "Al entrar al salón, Sofía sacudió su paraguas empapado y dejó huellas mojadas en el piso". ¿Qué inferencia es válida?
- [x] Afuera estaba lloviendo cuando Sofía llegó
- [ ] Sofía no tiene paraguas
- [ ] El piso se rompió
> El texto nunca escribe la palabra "lluvia", pero el paraguas empapado permite inferirlo con certeza.
:::`,
      },
    ],
    quiz: {
      titulo: "Práctica de lectura comprensiva",
      descripcion: "Distingue ideas principales, detalles e inferencias.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Qué caracteriza a la idea principal de un párrafo?",
          opciones: [
            { texto: "Resume el mensaje central sin el cual el párrafo pierde sentido", esCorrecta: true },
            { texto: "Siempre es la última palabra del texto", esCorrecta: false },
            { texto: "Es siempre un ejemplo secundario o una fecha", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué es hacer una inferencia al leer?",
          opciones: [
            { texto: "Deducir información implícita apoyándose en pistas reales del texto", esCorrecta: true },
            { texto: "Inventar un final distinto sin leer el párrafo", esCorrecta: false },
            { texto: "Subrayar todas las palabras del texto", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Idea principal", definicion: "Enunciado que sintetiza el mensaje esencial de un párrafo o texto." },
      { termino: "Inferencia", definicion: "Conclusión lógica que se deduce de pistas presentes en el texto aunque no esté escrita literalmente." },
    ],
  },
  {
    id: "texto-argumentativo-estructura",
    titulo: "Cómo escribir un texto argumentativo",
    resumen:
      "Formula una tesis clara, respáldala con argumentos sólidos y redacta una conclusión convincente.",
    area: "Lenguaje y Comunicación",
    grados: "8.° - 11.°",
    duracionMinutos: 45,
    colorBloque: "rosa",
    iconoBloque: "libro",
    palabrasClave: ["argumentacion", "tesis", "ensayo", "escritura", "conectores"],
    lecciones: [
      {
        titulo: "Tesis, argumentos y conclusión: la arquitectura para convencer",
        descripcion: "Diferencia una opinión suelta de un argumento sustentado.",
        tipo: "TEXTO",
        contenido: `Un **texto argumentativo** busca defender una postura con razones verificables, no con gritos ni frases vacías.

## Las 3 piezas obligatorias

1. **Tesis:** la idea clara que vas a defender (una sola oración precisa).
2. **Cuerpo argumentativo:** 2 o 3 razones apoyadas en datos, ejemplos o autoridades.
3. **Conclusión:** retoma la tesis con otras palabras y cierra con una reflexión final.

> Conectores útiles: *en primer lugar, además, sin embargo, por consiguiente, en conclusión*.

::: intentalo Convierte una opinión vaga en una tesis defendible
Mejora esta frase débil: *"El reciclaje es bueno"*. Escribe una tesis concreta aplicada a tu colegio y dos argumentos que la respalden.
---
Ejemplo de tesis: *"Instalar puntos ecológicos señalizados en cada bloque del colegio reduce los residuos plásticos y fortalece hábitos ambientales."* Argumentos: (1) facilita separar en la fuente; (2) permite medir semanalmente el avance por salón.
:::`,
      },
    ],
    actividad: {
      titulo: "Mini-ensayo argumentativo (3 párrafos)",
      descripcion: "Redacta un texto argumentativo breve sobre un tema escolar o tecnológico.",
      instrucciones:
        "## Consigna\n\nElige uno de estos temas:\n- ¿Deberían permitirse los celulares en el aula con fines educativos?\n- ¿Es útil aprender programación en el colegio?\n\nEscribe **3 párrafos claros**: (1) introducción con tu **tesis**, (2) desarrollo con **dos argumentos** y conectores, y (3) **conclusión**.",
      puntajeMaximo: 100,
    },
    glosario: [
      { termino: "Tesis", definicion: "Postura u afirmación central que el autor defiende a lo largo de un texto argumentativo." },
      { termino: "Conector lógico", definicion: "Palabra o expresión que enlaza ideas indicando causa, contraste, adición o consecuencia." },
    ],
  },
  {
    id: "ortografia-acentuacion-practica",
    titulo: "Reglas prácticas de acentuación y puntuación",
    resumen:
      "Domina palabras agudas, graves y esdrújulas y evita los errores de coma más comunes.",
    area: "Lenguaje y Comunicación",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 30,
    colorBloque: "ambar",
    iconoBloque: "libro",
    palabrasClave: ["ortografia", "tildes", "agudas", "graves", "esdrujulas", "puntuacion"],
    lecciones: [
      {
        titulo: "El mapa rápido de las tildes en español",
        descripcion: "Una sola tabla para no dudar al escribir trabajos ni presentaciones.",
        tipo: "TEXTO",
        contenido: `En español, casi todas las tildes se resuelven identificando cuál es la **sílaba tónica** (la que suena más fuerte):

| Tipo | Sílaba fuerte | ¿Cuándo lleva tilde? | Ejemplos |
|---|---|---|---|
| **Aguda** | Última | Si termina en **n, s o vocal** | canción, compás, café |
| **Grave** | Penúltima | Si **NO** termina en n, s ni vocal | árbol, lápiz, fácil |
| **Esdrújula** | Antepenúltima | **Siempre** | matemática, brújula, código |

::: pregunta ¿Por qué la palabra \`código\` lleva tilde obligatoria?
- [ ] Porque termina en vocal
- [x] Porque es esdrújula y todas las esdrújulas llevan tilde
- [ ] Porque es aguda
> Al separar \`có-di-go\`, la fuerza cae en la antepenúltima sílaba: es esdrújula.
:::`,
      },
    ],
    quiz: {
      titulo: "Reto de acentuación",
      descripcion: "Aplica las reglas de palabras agudas, graves y esdrújulas.",
      intentosMaximos: 3,
      preguntas: [
        {
          enunciado: "¿Cuál de estas palabras está escrita correctamente?",
          opciones: [
            { texto: "árbol", esCorrecta: true },
            { texto: "arból", esCorrecta: false },
            { texto: "arbol", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuándo lleva tilde una palabra aguda?",
          opciones: [
            { texto: "Cuando termina en n, s o vocal", esCorrecta: true },
            { texto: "Solo cuando empieza por vocal", esCorrecta: false },
            { texto: "Nunca lleva tilde", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Sílaba tónica", definicion: "Sílaba que se pronuncia con mayor intensidad dentro de una palabra." },
      { termino: "Palabra esdrújula", definicion: "Palabra cuya sílaba tónica es la antepenúltima; siempre lleva tilde." },
    ],
  },
  {
    id: "constitucion-colombia-participacion",
    titulo: "Constitución de Colombia y participación ciudadana",
    resumen:
      "Derechos fundamentales, acción de tutela y mecanismos democráticos desde el gobierno escolar.",
    area: "Ciencias Sociales",
    grados: "8.° - 11.°",
    duracionMinutos: 40,
    colorBloque: "cian",
    iconoBloque: "web",
    palabrasClave: ["constitucion", "tutela", "democracia", "derechos", "ciudadania", "colombia"],
    lecciones: [
      {
        titulo: "Herramientas reales para participar y defender derechos",
        descripcion: "Qué hace la Constitución de 1991 y cómo funciona la participación en el colegio y el país.",
        tipo: "TEXTO",
        contenido: `La **Constitución Política de 1991** define a Colombia como un **Estado Social de Derecho** democrático y participativo. Eso significa que las personas no solo votan cada cuatro años: tienen mecanismos para opinar, vigilar y proteger sus derechos.

## Mecanismos clave que debes conocer

- **Acción de tutela:** herramienta rápida para proteger un derecho fundamental (como salud o educación) cuando está vulnerado o en peligro.
- **Derecho de petición:** solicitud respetuosa ante una entidad para pedir información o una respuesta oportuna.
- **Gobierno escolar:** consejo estudiantil y personero, tu primer espacio real de democracia.

::: pregunta ¿Qué mecanismo constitucional protege de manera rápida un derecho fundamental vulnerado?
- [ ] Referendo
- [x] Acción de tutela
- [ ] Plebiscito
> La tutela (artículo 86) obliga a un juez a resolver con prioridad la protección de un derecho fundamental.
:::`,
      },
    ],
    quiz: {
      titulo: "Quiz: Constitución y participación",
      descripcion: "Comprueba tu conocimiento de mecanismos constitucionales.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿En qué año fue promulgada la actual Constitución Política de Colombia?",
          opciones: [
            { texto: "1991", esCorrecta: true },
            { texto: "1886", esCorrecta: false },
            { texto: "2005", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuál figura del gobierno escolar promueve los derechos y deberes de los estudiantes?",
          opciones: [
            { texto: "El personero estudiantil", esCorrecta: true },
            { texto: "El registrador nacional", esCorrecta: false },
            { texto: "El contralor departamental", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Acción de tutela", definicion: "Mecanismo judicial rápido para proteger derechos fundamentales vulnerados o amenazados." },
      { termino: "Derecho de petición", definicion: "Facultad de presentar solicitudes respetuosas ante autoridades y obtener pronta respuesta." },
    ],
  },
  {
    id: "regiones-naturales-colombia",
    titulo: "Regiones naturales de Colombia",
    resumen:
      "Relieve, clima, cultura y riqueza geográfica de las seis regiones naturales del país.",
    area: "Ciencias Sociales",
    grados: "6.° - 7.°",
    duracionMinutos: 35,
    colorBloque: "lima",
    iconoBloque: "web",
    palabrasClave: ["geografia", "colombia", "regiones", "andina", "caribe", "pacifico"],
    lecciones: [
      {
        titulo: "Seis regiones en un solo país",
        descripcion: "Recorrido rápido por la diversidad geográfica y cultural colombiana.",
        tipo: "TEXTO",
        contenido: `Por sus tres cordilleras y sus dos océanos, Colombia se divide en **seis regiones naturales**:

| Región | Rasgo distintivo |
|---|---|
| **Andina** | Tres cordilleras, pisos térmicos variados y mayor población |
| **Caribe** | Costas cálidas, llanuras y Sierra Nevada de Santa Marta |
| **Pacífica** | Alta pluviosidad, selva húmeda y gran riqueza cultural afro e indígena |
| **Orinoquía** | Extensos llanos orientales, ríos caudalosos y ganadería |
| **Amazonía** | Selva tropical húmeda y reserva mundial de biodiversidad |
| **Insular** | Islas oceánicas y continentales como San Andrés, Providencia y Gorgona |

::: pregunta ¿Qué región natural de Colombia concentra las tres cordilleras de los Andes?
- [x] Región Andina
- [ ] Región Orinoquía
- [ ] Región Insular
> Las cordilleras Occidental, Central y Oriental atraviesan la Región Andina de sur a norte.
:::`,
      },
    ],
    actividad: {
      titulo: "Ficha turística y ambiental de una región",
      descripcion: "Investiga y presenta una región de Colombia con sus pisos térmicos y tradiciones.",
      instrucciones:
        "## Qué debes entregar\n\nElige una de las seis regiones naturales de Colombia y redacta una ficha breve con:\n1. Ubicación y clima predominante.\n2. Dos departamentos o ciudades representativas.\n3. Un plato típico o expresión cultural.\n4. Un reto ambiental que debamos cuidar en esa región.",
      puntajeMaximo: 100,
    },
    glosario: [
      { termino: "Piso térmico", definicion: "Franja climática determinada por la altura sobre el nivel del mar." },
      { termino: "Cordillera", definicion: "Cadena extensa de montañas enlazadas entre sí." },
    ],
  },
  {
    id: "ingles-present-simple-continuous",
    titulo: "Present Simple vs. Present Continuous",
    resumen:
      "Aprende cuándo hablar de rutinas diarias y cuándo describir acciones que ocurren ahora mismo.",
    area: "Inglés",
    grados: "6.° - 9.°",
    duracionMinutos: 35,
    colorBloque: "violeta",
    iconoBloque: "libro",
    palabrasClave: ["ingles", "english", "present simple", "present continuous", "grammar"],
    lecciones: [
      {
        titulo: "Rutinas (Present Simple) vs. Ahora mismo (Present Continuous)",
        descripcion: "Compara estructuras y palabras clave sin confundir ambos tiempos.",
        tipo: "TEXTO",
        contenido: `En inglés existen dos tiempos presentes con usos muy diferentes:

| Tiempo | Cuándo se usa | Palabras clave | Ejemplo |
|---|---|---|---|
| **Present Simple** | Rutinas, hechos y hábitos | *always, every day, usually* | *She **studies** every afternoon.* |
| **Present Continuous** | Acciones ocurriendo ahora | *now, right now, at the moment* | *She **is studying** right now.* |

> Recuerda agregar **-s / -es** al verbo en *Present Simple* cuando el sujeto es **he, she o it**.

::: pregunta Completa la oración: "Listen! The students ______ in the music room right now."
- [ ] sing
- [x] are singing
- [ ] sings
> La expresión *right now* indica una acción en progreso: requiere \`are + verbo-ing\`.
:::`,
      },
    ],
    quiz: {
      titulo: "Quick Check: Present Simple vs. Continuous",
      descripcion: "Elige el tiempo correcto según el contexto de cada frase.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "Complete: 'My brother ______ soccer every Saturday.'",
          opciones: [
            { texto: "plays", esCorrecta: true },
            { texto: "is playing", esCorrecta: false },
            { texto: "play", esCorrecta: false },
          ],
        },
        {
          enunciado: "Complete: 'We ______ a science project at the moment.'",
          opciones: [
            { texto: "are building", esCorrecta: true },
            { texto: "builds", esCorrecta: false },
            { texto: "build", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Present Simple", definicion: "Tiempo verbal usado para rutinas, hábitos y verdades generales." },
      { termino: "Present Continuous", definicion: "Tiempo verbal formado con `am/is/are + verbo-ing` para acciones en progreso." },
    ],
  },
  {
    id: "ingles-reading-connectors",
    titulo: "English Reading & Everyday Connectors",
    resumen:
      "Mejora tu comprensión de textos en inglés usando conectores de causa, contraste y secuencia.",
    area: "Inglés",
    grados: "8.° - 11.°",
    duracionMinutos: 35,
    colorBloque: "cian",
    iconoBloque: "libro",
    palabrasClave: ["ingles", "reading", "connectors", "because", "however", "although"],
    lecciones: [
      {
        titulo: "Connectors: las señales de tránsito de un párrafo en inglés",
        descripcion: "Reconoce causa (`because`), contraste (`however`, `but`) y resultado (`therefore`).",
        tipo: "TEXTO",
        contenido: `Cuando lees un texto en inglés —por ejemplo en las pruebas Saber 11— los **conectores** te avisan qué viene después:

- **Causa:** \`because\`, \`since\` (*I stayed home **because** it was raining.*)
- **Contraste:** \`but\`, \`however\`, \`although\` (*The project was hard; **however**, we finished on time.*)
- **Resultado:** \`so\`, \`therefore\` (*She practiced daily, **so** her pronunciation improved.*)

::: intentalo Une estas dos ideas con un conector de contraste
Idea A: *"Coding looked difficult at first."* Idea B: *"Now I enjoy building small games."*
---
Ejemplo: *"Coding looked difficult at first, **but** now I enjoy building small games."* (También sirve *However* tras punto o punto y coma).
:::`,
      },
    ],
    quiz: {
      titulo: "Quiz: English Connectors",
      descripcion: "Selecciona el conector lógico que da sentido a cada oración.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "Complete: 'We brought umbrellas ______ the sky was dark.'",
          opciones: [
            { texto: "because", esCorrecta: true },
            { texto: "however", esCorrecta: false },
            { texto: "although", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué conector expresa contraste entre dos ideas?",
          opciones: [
            { texto: "However", esCorrecta: true },
            { texto: "Therefore", esCorrecta: false },
            { texto: "Because", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Connector", definicion: "Palabra o frase que enlaza cláusulas mostrando causa, contraste o secuencia." },
      { termino: "Skimming", definicion: "Lectura rápida de un texto en inglés para captar la idea general antes de ver detalles." },
    ],
  },
  {
    id: "habitos-estudio-manejo-tiempo",
    titulo: "Hábitos de estudio y manejo del tiempo",
    resumen:
      "Técnica Pomodoro, estudio activo sin distracciones y cómo planear entregas sin trasnochar.",
    area: "Bienestar Escolar",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 30,
    colorBloque: "verde",
    iconoBloque: "idea",
    palabrasClave: ["estudio", "pomodoro", "tiempo", "habitos", "bienestar", "concentracion"],
    lecciones: [
      {
        titulo: "Estudiar mejor en menos tiempo (sin dejar todo para última hora)",
        descripcion: "Aplica bloques de enfoque de 25 minutos y recuerdo activo.",
        tipo: "TEXTO",
        contenido: `Leer el mismo cuaderno cinco veces mientras miras el celular da la sensación de estudiar, pero casi nada queda en memoria. El cerebro aprende mejor con **enfoque corto + práctica activa**.

## La técnica Pomodoro en 3 pasos

1. Elige **una sola tarea** y guarda notificaciones fuera de la vista.
2. Trabaja concentrado durante **25 minutos**.
3. Descansa **5 minutos** (estírate, toma agua) antes del siguiente bloque.

::: pregunta ¿Qué estrategia fija mejor un tema antes de un examen?
- [ ] Releer pasivamente 10 veces sin cerrar el cuaderno
- [x] Cerrar el cuaderno e intentar explicar el tema con tus propias palabras
- [ ] Estudiar con tres redes sociales abiertas
> Obligar al cerebro a recordar sin mirar (*recuerdo activo*) fortalece mucho más la memoria que releer.
:::`,
      },
    ],
    actividad: {
      titulo: "Mi plan semanal de estudio realista",
      descripcion: "Organiza tus bloques de estudio y descanso para la próxima semana.",
      instrucciones:
        "## Consigna\n\nCrea un plan breve con **3 bloques Pomodoro** (día, hora y materia) para la semana que viene y escribe cuál es tu mayor distracción al estudiar y cómo vas a reducirla.",
      puntajeMaximo: 100,
    },
    glosario: [
      { termino: "Técnica Pomodoro", definicion: "Método de enfoque que alterna bloques de 25 minutos de trabajo con 5 minutos de pausa." },
      { termino: "Recuerdo activo", definicion: "Estrategia de estudio que consiste en evocar información de memoria en vez de solo releerla." },
    ],
  },
  {
    id: "teoria-color-composicion-visual",
    titulo: "Teoría del color y composición visual",
    resumen:
      "Círculo cromático, contraste, colores cálidos y fríos, y regla de los tercios para afiches y presentaciones.",
    area: "Artística y Creatividad",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 35,
    colorBloque: "rosa",
    iconoBloque: "diseno",
    palabrasClave: ["arte", "color", "composicion", "diseno", "contraste", "tercios"],
    lecciones: [
      {
        titulo: "Color, contraste y jerarquía: que tus trabajos se vean profesionales",
        descripcion: "Principios visuales útiles tanto en dibujo como en diapositivas y carteleras.",
        tipo: "TEXTO",
        contenido: `Un diseño limpio no necesita diez colores distintos; necesita **intención y contraste**.

- **Colores cálidos** (rojo, naranja, amarillo) transmiten energía y cercanía.
- **Colores fríos** (azul, cian, verde, violeta) transmiten calma, enfoque y tecnología.
- **Regla 60-30-10:** 60 % color de fondo neutro, 30 % color de apoyo y 10 % color de acento para destacar lo más importante.

::: pregunta ¿Para qué sirve el contraste entre el color del texto y el fondo en una cartelera o presentación?
- [x] Para que el mensaje se lea fácil incluso desde lejos
- [ ] Para usar todos los colores del arcoíris a la vez
- [ ] Para llenar cada espacio en blanco
> Un buen contraste garantiza legibilidad inmediata y reduce la fatiga visual.
:::`,
      },
    ],
    actividad: {
      titulo: "Rediseña una portada escolar aplicando la regla 60-30-10",
      descripcion: "Diseña a mano o digital un afiche sobre un tema de tu materia favorita.",
      instrucciones:
        "## Qué debes entregar\n\nCrea el boceto de una portada o cartelera escolar (en cuaderno o digital) usando **máximo 3 colores** con la proporción 60-30-10. Indica cuál fue tu color de fondo, cuál el de apoyo y cuál el de acento.",
      puntajeMaximo: 100,
    },
    glosario: [
      { termino: "Contraste", definicion: "Diferencia visual marcada entre dos elementos (como texto y fondo) que facilita la lectura." },
      { termino: "Paleta cromática", definicion: "Conjunto limitado y armonioso de colores elegidos para una obra o diseño." },
    ],
  },
];
