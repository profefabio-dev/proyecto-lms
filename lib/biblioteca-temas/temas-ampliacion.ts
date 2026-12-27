import type { TemaBiblioteca } from "./tipos";

/**
 * Ampliación de la Biblioteca de Temas (24 -> 30 temas modulares).
 *
 * Suma seis cápsulas escolares muy solicitadas en aulas colombianas:
 *   1. Robótica básica con sensores, actuadores y Arduino (Tecnología)
 *   2. Hojas de cálculo: fórmulas, funciones y gráficos (Tecnología)
 *   3. Estadística descriptiva: media, mediana, moda y gráficos (Matemáticas)
 *   4. Energías renovables y sostenibilidad en Colombia (Ciencias Naturales)
 *   5. Exposición oral y presentaciones efectivas (Lenguaje)
 *   6. Hábitos de estudio y gestión del tiempo escolar (Bienestar Escolar)
 */
export const TEMAS_AMPLIACION: readonly TemaBiblioteca[] = [
  {
    id: "robotica-sensores-arduino",
    titulo: "Robótica básica: sensores, actuadores y Arduino",
    resumen:
      "Comprende cómo un robot percibe su entorno, procesa decisiones en una placa Arduino y responde mediante actuadores.",
    area: "Tecnología e Informática",
    grados: "6.° - 9.°",
    duracionMinutos: 50,
    colorBloque: "cian",
    iconoBloque: "robot",
    palabrasClave: [
      "robotica",
      "arduino",
      "sensores",
      "actuadores",
      "led",
      "ultrasonico",
      "electronica",
    ],
    lecciones: [
      {
        titulo: "Los tres pilares de un robot: sentir, pensar y actuar",
        descripcion: "Diferencia entre sensores de entrada, controlador y actuadores de salida.",
        tipo: "TEXTO",
        contenido: `# Los tres pilares de un robot

Todo robot —desde un carrito seguidor de línea hasta un brazo industrial— repite un ciclo simple de tres pasos:

1. **Sentir (Sensores):** recogen información del mundo real (distancia, luz, temperatura o sonido).
2. **Pensar (Microcontrolador):** una placa como **Arduino** lee los datos y decide qué hacer según el programa.
3. **Actuar (Actuadores):** producen una respuesta física (encender un LED, girar un motor o activar un zumbador).

> Si quitas los sensores, la máquina sigue instrucciones a ciegas; cuando siente y responde al entorno, empieza la robótica.

::: pregunta ¿Cuál de estos componentes es un actuador (salida)?
- [ ] Sensor ultrasónico de distancia
- [x] Servomotor que gira una compuerta
- [ ] Fotorresistencia que mide la luz
> El servomotor transforma la señal eléctrica en movimiento físico; los otros dos recogen información del entorno.
:::

::: dato Robots en la vida cotidiana
Una puerta automática de centro comercial usa el mismo ciclo: sensor de movimiento (entrada) -> controlador (decisión) -> motor que abre la puerta (actuador).
:::`,
      },
      {
        titulo: "Código Arduino: alarma de distancia con LED",
        descripcion: "Ejemplo comentado de lectura digital y control de salida en Arduino.",
        tipo: "CODIGO",
        contenido: `lenguaje: cpp
const int PIN_SENSOR = 2;
const int PIN_LED = 13;

void setup() {
  pinMode(PIN_SENSOR, INPUT);
  pinMode(PIN_LED, OUTPUT);
}

void loop() {
  int obstaculo = digitalRead(PIN_SENSOR);

  if (obstaculo == HIGH) {
    digitalWrite(PIN_LED, HIGH); // Enciende alerta
  } else {
    digitalWrite(PIN_LED, LOW);  // Apaga alerta
  }
  delay(100);
}`,
      },
    ],
    actividad: {
      titulo: "Diseño de un robot escolar útil",
      descripcion: "Propón un prototipo que resuelva un problema real de tu colegio.",
      instrucciones:
        "Dibuja o describe un robot pensado para tu institución (por ejemplo, riego automático de la huerta o alerta de ruido). Indica claramente: 1) qué **sensor** usaría, 2) qué **regla lógica** aplicaría Arduino y 3) qué **actuador** respondería.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Sensores, actuadores y Arduino",
      descripcion: "Verifica los conceptos fundamentales de robótica educativa.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Qué bloque de un programa en Arduino se ejecuta repetidamente sin parar?",
          opciones: [
            { texto: "setup()", esCorrecta: false },
            { texto: "loop()", esCorrecta: true },
            { texto: "pinMode()", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Para qué sirve un sensor ultrasónico en un carrito robot?",
          opciones: [
            { texto: "Para medir la distancia hasta un obstáculo", esCorrecta: true },
            { texto: "Para recargar la batería", esCorrecta: false },
            { texto: "Para hacer girar las llantas", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Sensor",
        definicion:
          "Componente electrónico que mide una magnitud física (luz, distancia, temperatura) y la convierte en una señal para el controlador.",
      },
      {
        termino: "Actuador",
        definicion:
          "Dispositivo de salida que ejecuta una acción física (luz, sonido o movimiento) a partir de una orden del controlador.",
      },
      {
        termino: "Microcontrolador",
        definicion:
          "Pequeño computador en un chip (como el de Arduino) que ejecuta un programa para leer sensores y controlar actuadores.",
      },
    ],
  },
  {
    id: "hojas-calculo-formulas-graficos",
    titulo: "Hojas de cálculo: fórmulas, funciones y gráficos",
    resumen:
      "Organiza datos reales en tablas, automatiza cálculos con SUMA, PROMEDIO y SI, y comunica resultados con gráficos claros.",
    area: "Tecnología e Informática",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 45,
    colorBloque: "verde",
    iconoBloque: "datos",
    palabrasClave: [
      "excel",
      "sheets",
      "hoja de calculo",
      "formulas",
      "promedio",
      "graficos",
      "tablas",
    ],
    lecciones: [
      {
        titulo: "Celdas, rangos y fórmulas que se actualizan solas",
        descripcion: "Aprende la diferencia entre escribir un número fijo y usar referencias de celda.",
        tipo: "TEXTO",
        contenido: `# Hojas de cálculo sin repetir cuentas a mano

Una hoja de cálculo (Excel, LibreOffice Calc o Google Sheets) está formada por **filas** (números) y **columnas** (letras). Cada casilla es una **celda** con dirección única, como \`B3\`.

## Tres funciones esenciales para el colegio

| Función | Ejemplo | Qué calcula |
| :--- | :--- | :--- |
| **SUMA** | \`=SUMA(B2:B10)\` | Suma todos los valores desde B2 hasta B10 |
| **PROMEDIO** | \`=PROMEDIO(C2:C5)\` | Calcula la nota promedio de un rango |
| **SI** | \`=SI(D2>=3; "Aprobó"; "Reforzar")\` | Toma una decisión automática según una condición |

> Toda fórmula empieza siempre con el signo **\`=\`**. Si cambias una nota en la tabla, el promedio y el gráfico se actualizan solos.

::: intentalo Construye la fórmula mentalmente
Supón que las notas de 4 talleres están en las celdas \`B2\`, \`B3\`, \`B4\` y \`B5\`. ¿Qué fórmula escribirías en \`B6\` para sacar el promedio sin escribir los números a mano?
---
\`=PROMEDIO(B2:B5)\`. Si luego corriges el valor de \`B3\`, el resultado en \`B6\` se recalcula automáticamente.
:::`,
      },
      {
        titulo: "Cómo elegir el gráfico correcto para tus datos",
        descripcion: "Barras para comparar, líneas para ver cambios en el tiempo y circular para porcentajes.",
        tipo: "TEXTO",
        contenido: `# Un buen gráfico cuenta una historia en 3 segundos

Antes de insertar cualquier gráfico, pregúntate qué quieres mostrar:

- **Gráfico de barras o columnas:** ideal para **comparar categorías** (por ejemplo, libros leídos por cada grado).
- **Gráfico de líneas:** ideal para **ver evolución en el tiempo** (por ejemplo, temperatura mes a mes).
- **Gráfico circular (torta):** útil solo cuando las partes **suman el 100 %** y tienes pocas categorías (máximo 5).

::: pregunta Quieres mostrar cómo cambió la asistencia de tu salón de febrero a noviembre. ¿Qué gráfico es más claro?
- [ ] Gráfico circular
- [x] Gráfico de líneas
- [ ] Tabla sin encabezados
> El gráfico de líneas permite ver subidas, bajadas y tendencias a lo largo del tiempo de un solo vistazo.
:::`,
      },
    ],
    actividad: {
      titulo: "Presupuesto de una salida pedagógica en hoja de cálculo",
      descripcion: "Arma una tabla con costos, cantidades, subtotales y gráfico de gastos.",
      instrucciones:
        "Crea una tabla con al menos 5 rubros (transporte, refrigerio, entradas, materiales, imprevistos). Usa una fórmula de multiplicación para el subtotal de cada fila, \`=SUMA(...)\` para el total general y genera un gráfico de columnas con los gastos.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Fórmulas y gráficos en hojas de cálculo",
      descripcion: "Comprueba el uso correcto de referencias, funciones y gráficos.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Con qué símbolo debe empezar obligatoriamente una fórmula en Excel o Sheets?",
          opciones: [
            { texto: "#", esCorrecta: false },
            { texto: "=", esCorrecta: true },
            { texto: "@", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué representa la expresión B2:B8?",
          opciones: [
            { texto: "Un rango continuo desde la celda B2 hasta la celda B8", esCorrecta: true },
            { texto: "Una división entre B2 y B8", esCorrecta: false },
            { texto: "Solo las celdas B2 y B8 ignorando las demás", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Rango de celdas",
        definicion:
          "Conjunto rectangular de celdas seleccionadas, escrito con dos puntos entre la primera y la última (por ejemplo, A1:C5).",
      },
      {
        termino: "Referencia de celda",
        definicion:
          "Dirección de columna y fila (como B4) que permite usar el valor guardado en esa casilla dentro de una fórmula.",
      },
    ],
  },
  {
    id: "estadistica-graficos-medidas",
    titulo: "Estadística descriptiva: media, mediana, moda y gráficos",
    resumen:
      "Interpreta conjuntos de datos escolares con medidas de tendencia central y aprende cuándo el promedio puede engañar.",
    area: "Matemáticas",
    grados: "6.° - 9.°",
    duracionMinutos: 45,
    colorBloque: "violeta",
    iconoBloque: "datos",
    palabrasClave: [
      "estadistica",
      "media",
      "promedio",
      "mediana",
      "moda",
      "datos",
      "encuesta",
    ],
    lecciones: [
      {
        titulo: "Media, mediana y moda explicadas con ejemplos cotidianos",
        descripcion: "Qué mide cada una y por qué un valor extremo afecta la media pero no la mediana.",
        tipo: "TEXTO",
        contenido: `# Tres formas de resumir un grupo de datos

Imagina las edades de 5 amigos en un club escolar: \`12, 12, 13, 14, 14\`.

- **Media (promedio):** sumas todos los datos y divides por la cantidad. Aquí es \`65 / 5 = 13\`.
- **Mediana:** ordenas los datos de menor a mayor y tomas el valor **justo del centro**. Aquí es \`13\`.
- **Moda:** es el dato que **más se repite** (puede haber más de una).

## ¿Cuándo engaña el promedio?

Si al grupo entra un adulto de \`50\` años (\`12, 12, 13, 14, 14, 50\`), la media salta a \`19,1\` años aunque **cinco de seis personas son niños**. En cambio, la mediana sigue siendo \`13,5\`.

::: intentalo Encuentra las tres medidas
En una encuesta sobre horas de lectura a la semana se obtuvieron estos datos: \`2, 5, 3, 2, 8\`. Calcula la media, la mediana y la moda.
---
Ordenados: \`2, 2, 3, 5, 8\`. **Media:** \`(2+2+3+5+8)/5 = 4\`. **Mediana:** \`3\` (el dato central). **Moda:** \`2\` (se repite dos veces).
:::`,
      },
    ],
    actividad: {
      titulo: "Mini-encuesta en tu salón",
      descripcion: "Recolecta al menos 10 datos numéricos reales y analízalos.",
      instrucciones:
        "Pregunta a 10 compañeros cuántos minutos tardan en llegar al colegio (o cuántas horas duermen). Ordena los datos, calcula media, mediana y moda, y escribe 2 conclusiones breves sobre lo que encontraste.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Media, mediana y moda",
      descripcion: "Aplica las medidas de tendencia central a casos prácticos.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "En los datos ordenados 4, 6, 7, 9, 24, ¿cuál es la mediana?",
          opciones: [
            { texto: "7", esCorrecta: true },
            { texto: "10", esCorrecta: false },
            { texto: "9", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué medida se ve menos afectada por un valor extremo muy grande?",
          opciones: [
            { texto: "La media aritmética", esCorrecta: false },
            { texto: "La mediana", esCorrecta: true },
            { texto: "La suma total", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Mediana",
        definicion:
          "Valor que ocupa la posición central cuando todos los datos se ordenan de menor a mayor.",
      },
      {
        termino: "Moda",
        definicion: "Valor o categoría que aparece con mayor frecuencia en un conjunto de datos.",
      },
    ],
  },
  {
    id: "energias-renovables-sostenibilidad",
    titulo: "Energías renovables y sostenibilidad en Colombia",
    resumen:
      "Conoce las fuentes limpias de energía (solar, eólica, hidroeléctrica y biomasa) y su papel en el cuidado del planeta.",
    area: "Ciencias Naturales",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 45,
    colorBloque: "verde",
    iconoBloque: "experimento",
    palabrasClave: [
      "energia",
      "renovables",
      "solar",
      "eolica",
      "sostenibilidad",
      "medio ambiente",
      "colombia",
    ],
    lecciones: [
      {
        titulo: "¿Qué hace renovable a una fuente de energía?",
        descripcion: "Comparación entre fuentes renovables y combustibles fósiles con ejemplos de Colombia.",
        tipo: "TEXTO",
        contenido: `# Energías que se renuevan con la naturaleza

Una fuente de energía es **renovable** cuando la naturaleza la repone de forma continua en una escala de tiempo humana:

- **Hidroeléctrica:** aprovecha la fuerza del agua en movimiento (es la mayor fuente eléctrica de Colombia).
- **Solar:** paneles fotovoltaicos transforman la luz del sol en electricidad, con enorme potencial en el Caribe y los Llanos.
- **Eólica:** aerogeneradores convierten la fuerza del viento en energía (como en La Guajira).
- **Biomasa:** aprovecha residuos orgánicos y agrícolas para generar calor o electricidad.

::: dato Energía solar en escuelas rurales
En muchas veredas sin tendido eléctrico tradicional, los paneles solares permiten hoy tener computadores, iluminación e internet en el aula.
:::

::: pregunta ¿Por qué el petróleo y el carbón se consideran fuentes NO renovables?
- [ ] Porque no producen electricidad
- [x] Porque tardan millones de años en formarse y al usarlos se agotan y emiten gases de efecto invernadero
- [ ] Porque solo existen en zonas frías
> Los combustibles fósiles se formaron durante millones de años; los consumimos mucho más rápido de lo que la Tierra puede reponerlos.
:::`,
      },
    ],
    actividad: {
      titulo: "Auditoría de ahorro energético en casa o en el colegio",
      descripcion: "Identifica desperdicios de energía y propone 4 acciones concretas.",
      instrucciones:
        "Observa durante dos días cómo se usa la electricidad en tu casa o salón (luces encendidas, cargadores conectados, ventiladores). Elabora una lista con 4 hallazgos y 4 compromisos medibles para reducir el consumo.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Energías renovables",
      descripcion: "Comprueba la diferencia entre energías limpias y fósiles.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Qué región de Colombia destaca por su alto potencial de energía eólica?",
          opciones: [
            { texto: "La Guajira", esCorrecta: true },
            { texto: "La selva amazónica", esCorrecta: false },
            { texto: "El nevado del Ruiz", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuál de estas fuentes NO es renovable?",
          opciones: [
            { texto: "Energía solar", esCorrecta: false },
            { texto: "Carbón mineral", esCorrecta: true },
            { texto: "Energía hidroeléctrica", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Energía fotovoltaica",
        definicion:
          "Electricidad generada directamente a partir de la radiación solar mediante paneles solares.",
      },
      {
        termino: "Sostenibilidad",
        definicion:
          "Satisfacer las necesidades actuales sin agotar los recursos ni dañar el entorno de las futuras generaciones.",
      },
    ],
  },
  {
    id: "exposicion-oral-presentaciones",
    titulo: "Exposición oral y presentaciones efectivas",
    resumen:
      "Aprende a estructurar una charla clara, diseñar diapositivas limpias sin bloques de texto y hablar con seguridad frente al grupo.",
    area: "Lenguaje y Comunicación",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 40,
    colorBloque: "ambar",
    iconoBloque: "diseno",
    palabrasClave: [
      "exposicion",
      "oral",
      "presentaciones",
      "diapositivas",
      "hablar en publico",
      "comunicacion",
    ],
    lecciones: [
      {
        titulo: "Diapositivas que apoyan tu voz (y no un guion pegado)",
        descripcion: "Regla de una idea por diapositiva, jerarquía visual y estructura en 3 actos.",
        tipo: "TEXTO",
        contenido: `# Cómo hacer una exposición que todos quieran escuchar

El error más común al exponer es llenar la diapositiva de párrafos y darle la espalda al salón para leerlos. Tu presentación debe seguir tres reglas simples:

1. **Una idea central por diapositiva:** usa máximo 3 a 5 palabras clave y una imagen, diagrama o dato grande.
2. **Estructura en 3 momentos:**
   - **Apertura (15 %):** una pregunta o dato sorprendente que capture atención.
   - **Desarrollo (70 %):** 3 puntos claros explicados con tus propias palabras y ejemplos.
   - **Cierre (15 %):** la conclusión principal que quieres que el público recuerde.
3. **Mira al público y dosifica el ritmo:** haz pausas cortas entre ideas en lugar de hablar corriendo.

::: intentalo Mejora una diapositiva recargada
Imagina una diapositiva con un párrafo de 12 renglones sobre "Los beneficios del reciclaje". ¿Cómo la transformarías para que se vea limpia en el proyector?
---
Deja un título claro ("3 razones para reciclar hoy"), un ícono o foto representativa y solo 3 frases de máximo 5 palabras cada una; el resto lo explicas con tu voz.
:::`,
      },
    ],
    actividad: {
      titulo: "Guion de exposición de 2 minutos",
      descripcion: "Prepara la apertura, 3 ideas clave y cierre sobre un tema de tu elección.",
      instrucciones:
        "Elige un tema que te apasione y escribe: 1) una frase o pregunta de apertura, 2) el título de 3 diapositivas (máximo 6 palabras por viñeta) y 3) tu frase final de cierre.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Presentaciones efectivas",
      descripcion: "Repasa las buenas prácticas de comunicación oral y diseño visual.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Cuál es la función principal de una diapositiva durante una exposición?",
          opciones: [
            { texto: "Contener todo el discurso escrito palabra por palabra", esCorrecta: false },
            { texto: "Servir de apoyo visual breve mientras el expositor explica", esCorrecta: true },
            { texto: "Evitar que el expositor mire al público", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué recurso funciona mejor para iniciar una exposición?",
          opciones: [
            { texto: "Una pregunta o dato llamativo conectado con el tema", esCorrecta: true },
            { texto: "Leer rápidamente el índice completo sin pausas", esCorrecta: false },
            { texto: "Pedir disculpas por los nervios durante un minuto", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Jerarquía visual",
        definicion:
          "Orden de tamaño, contraste y espacio que guía la mirada del público hacia lo más importante primero.",
      },
      {
        termino: "Lenguaje no verbal",
        definicion:
          "Gestos, postura, mirada y tono de voz que refuerzan o contradicen lo que dices con palabras.",
      },
    ],
  },
  {
    id: "habitos-estudio-gestion-tiempo",
    titulo: "Hábitos de estudio y gestión del tiempo escolar",
    resumen:
      "Técnicas prácticas para concentrarte sin distracciones, estudiar en bloques cortos (Pomodoro) y preparar evaluaciones sin trasnochar.",
    area: "Bienestar Escolar",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 40,
    colorBloque: "rosa",
    iconoBloque: "idea",
    palabrasClave: [
      "habitos",
      "estudio",
      "tiempo",
      "pomodoro",
      "concentracion",
      "organizacion",
      "bienestar",
    ],
    lecciones: [
      {
        titulo: "Estudiar mejor en menos tiempo: foco activo y técnica Pomodoro",
        descripcion: "Por qué releer pasivamente no funciona y cómo aplicar bloques de 25 minutos.",
        tipo: "TEXTO",
        contenido: `# Estudiar más horas no siempre significa aprender más

Releer el cuaderno con el celular sonando al lado da la **ilusión** de estar estudiando, pero el cerebro retiene muy poco. Tres hábitos cambian todo:

1. **Bloques Pomodoro (25 + 5):** estudia 25 minutos con el celular en otra habitación o en modo avión, y descansa 5 minutos reales (estirarte, tomar agua).
2. **Recuerdo activo:** cierra el cuaderno y explica el tema en voz alta o escribe en una hoja en blanco lo que recuerdas antes de volver a mirar.
3. **Repaso espaciado:** es mucho más efectivo repasar 20 minutos durante 3 días distintos que estudiar 2 horas seguidas la noche anterior.

> Si puedes explicar un concepto con tus propias palabras a un compañero, de verdad lo entendiste.

::: pregunta ¿Qué hace que el «recuerdo activo» funcione mejor que solo releer subrayados?
- [ ] Que exige comprar resaltadores de colores
- [x] Que obliga al cerebro a recuperar la información por sí mismo y muestra al instante qué falta reforzar
- [ ] Que permite ver videos al mismo tiempo
> Al intentar recordar sin mirar el texto, fortaleces la memoria y detectas exactamente qué parte todavía no dominas.
:::`,
      },
    ],
    actividad: {
      titulo: "Mi plan semanal de estudio realista",
      descripcion: "Diseña una rutina de 3 bloques cortos de estudio para esta semana.",
      instrucciones:
        "Elige 3 materias de esta semana y asigna a cada una un bloque Pomodoro de 25 minutos en tu horario real (día y hora), indicando qué distractor vas a apartar y qué técnica activa usarás (resumen sin mirar, mapa mental o resolver ejercicios).",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Hábitos de estudio efectivos",
      descripcion: "Identifica estrategias de estudio que sí mejoran el aprendizaje.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿En qué consiste la técnica Pomodoro básica?",
          opciones: [
            { texto: "Estudiar 25 minutos concentrado y descansar 5 minutos", esCorrecta: true },
            { texto: "Estudiar 4 horas seguidas sin pausa", esCorrecta: false },
            { texto: "Cambiar de materia cada 3 minutos", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuál estrategia ayuda más a recordar un tema para una evaluación?",
          opciones: [
            { texto: "Releer el mismo párrafo cinco veces seguidas", esCorrecta: false },
            { texto: "Cerrar el cuaderno e intentar explicar las ideas principales con tus palabras", esCorrecta: true },
            { texto: "Dejar todo para la madrugada del examen", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Recuerdo activo",
        definicion:
          "Técnica de estudio que consiste en ponerse a prueba recuperando información de la memoria sin mirar los apuntes.",
      },
      {
        termino: "Repaso espaciado",
        definicion:
          "Distribuir sesiones cortas de repaso a lo largo de varios días en vez de concentrar todo en una sola jornada.",
      },
    ],
  },
];
