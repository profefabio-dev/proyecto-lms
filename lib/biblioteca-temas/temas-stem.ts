import type { TemaBiblioteca } from "./tipos";

/**
 * US68 — Temas curados de áreas STEM (Tecnología e Informática, Matemáticas y
 * Ciencias Naturales). Cada tema trae lecciones con bloques interactivos
 * US56-B listos para pantalla y guía PDF (US55), más quiz/actividad y glosario.
 */
export const TEMAS_STEM: TemaBiblioteca[] = [
  {
    id: "algoritmos-vida-diaria",
    titulo: "Algoritmos y pensamiento paso a paso",
    resumen:
      "Qué es un algoritmo, cómo descomponer un problema cotidiano en pasos claros y evitar ambigüedades.",
    area: "Tecnología e Informática",
    grados: "6.° - 7.°",
    duracionMinutos: 35,
    colorBloque: "cian",
    iconoBloque: "idea",
    palabrasClave: ["algoritmo", "logica", "secuencia", "programacion", "pasos"],
    lecciones: [
      {
        titulo: "¿Qué es un algoritmo y dónde los usamos?",
        descripcion: "Descubre cómo las instrucciones ordenadas resuelven problemas todos los días.",
        tipo: "TEXTO",
        contenido: `Un **algoritmo** es una secuencia finita y ordenada de pasos claros que permite resolver un problema o completar una tarea.

Aunque la palabra suena muy técnica, usas algoritmos todos los días: al preparar un sándwich, al llegar de tu casa al colegio o al seguir una receta.

## Las tres reglas de un buen algoritmo

1. **Orden claro:** cada paso depende del anterior. No puedes hornear una torta antes de mezclar los ingredientes.
2. **Sin ambigüedades:** cualquier persona (o computador) debe entender exactamente qué hacer en cada paso.
3. **Tiene inicio y fin:** en algún momento termina con un resultado concreto.

::: dato El origen de la palabra
La palabra *algoritmo* viene del matemático persa **Al-Juarismi** (siglo IX), quien escribió los primeros tratados sistemáticos para resolver ecuaciones paso a paso.
:::

::: pregunta ¿Cuál de estas instrucciones es MÁS precisa para un computador?
- [ ] "Echa un poquito de azúcar y revuelve un rato"
- [x] "Agrega 2 cucharadas de azúcar y mezcla durante 30 segundos"
- [ ] "Haz que quede dulce al gusto"
> Los computadores no adivinan: necesitan cantidades y condiciones exactas para no fallar.
:::`,
      },
      {
        titulo: "Descomponer un problema en pasos simples",
        descripcion: "Practica dividiendo una tarea grande en instrucciones pequeñas y verificables.",
        tipo: "TEXTO",
        contenido: `Cuando un problema parece demasiado grande, los programadores usan una técnica llamada **descomposición**: dividir el reto en partes pequeñas que se resuelven una por una.

## Ejemplo: cruzar una calle con semáforo

| Paso | Acción | Condición |
|---|---|---|
| 1 | Llegar a la esquina y detenerse | Siempre |
| 2 | Mirar el semáforo peatonal | Si está en rojo, esperar |
| 3 | Mirar a izquierda y derecha | Cuando esté en verde |
| 4 | Cruzar por la cebra | Si no vienen vehículos |

::: intentalo Escribe el algoritmo para cepillarte los dientes
Escribe entre 5 y 7 pasos ordenados que un robot podría seguir sin equivocarse. Incluye al menos una decisión (por ejemplo: ¿qué pasa si la crema dental está cerrada?).
---
1. Tomar el cepillo y la crema dental.
2. Si la crema está tapada, quitar la tapa.
3. Poner una porción pequeña de crema sobre las cerdas.
4. Mojar ligeramente el cepillo.
5. Cepillar los dientes superiores e inferiores durante 2 minutos.
6. Enjuagar la boca y el cepillo con agua.
7. Secar y guardar el cepillo.
:::`,
      },
    ],
    quiz: {
      titulo: "Comprobación rápida: Algoritmos",
      descripcion: "Verifica si ya identificas las propiedades de un buen algoritmo.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Qué característica es indispensable en todo algoritmo?",
          opciones: [
            { texto: "Debe tener pasos ordenados, claros y un final definido", esCorrecta: true },
            { texto: "Solo puede escribirse en inglés", esCorrecta: false },
            { texto: "Necesita siempre conexión a internet", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué significa descomponer un problema?",
          opciones: [
            { texto: "Borrar los datos que sobran", esCorrecta: false },
            { texto: "Dividir un problema grande en pasos pequeños más fáciles de resolver", esCorrecta: true },
            { texto: "Repetir el mismo error varias veces", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Algoritmo",
        definicion: "Secuencia ordenada y finita de pasos precisos para resolver un problema.",
      },
      {
        termino: "Descomposición",
        definicion: "Dividir un problema complejo en partes más pequeñas y manejables.",
      },
      {
        termino: "Condición",
        definicion: "Pregunta que solo puede responderse con verdadero o falso y decide qué camino seguir.",
      },
    ],
  },
  {
    id: "python-variables-condicionales",
    titulo: "Python desde cero: variables y condicionales",
    resumen:
      "Aprende a guardar datos en variables y a tomar decisiones con if, elif y else en Python.",
    area: "Tecnología e Informática",
    grados: "8.° - 9.°",
    duracionMinutos: 45,
    colorBloque: "violeta",
    iconoBloque: "codigo",
    palabrasClave: ["python", "variables", "condicionales", "if", "programacion"],
    lecciones: [
      {
        titulo: "Variables: cajas con nombre para guardar información",
        descripcion: "Tipos básicos (texto, entero, decimal y booleano) y reglas para nombrar variables.",
        tipo: "TEXTO",
        contenido: `En programación, una **variable** es un espacio con nombre donde el programa guarda un dato para usarlo o cambiarlo más adelante.

## Tipos de datos más usados en Python

| Tipo | Ejemplo | Para qué sirve |
|---|---|---|
| Texto (\`str\`) | \`"Camila"\` | Nombres, mensajes, respuestas |
| Entero (\`int\`) | \`14\` | Edades, puntajes, contadores |
| Decimal (\`float\`) | \`4.5\` | Notas, promedios, medidas |
| Booleano (\`bool\`) | \`True\` / \`False\` | Decisiones de sí o no |

> Usa nombres descriptivos en minúscula y separados por guion bajo, como \`nota_final\` en lugar de \`x\`. Así entenderás tu propio código una semana después.

::: pregunta ¿Qué tipo de dato guarda la variable \`promedio = 4.2\`?
- [ ] Texto (\`str\`)
- [ ] Entero (\`int\`)
- [x] Decimal (\`float\`)
> Los números con punto decimal en Python son de tipo \`float\`.
:::`,
      },
      {
        titulo: "Ejemplo comentado: calculadora de aprobación en Python",
        descripcion: "Observa cómo `if`, `elif` y `else` evalúan una nota escolar.",
        tipo: "CODIGO",
        contenido: `lenguaje:python
nombre = "Valeria"
nota = 4.3

if nota >= 4.5:
    print(nombre, "obtuvo desempeño Superior")
elif nota >= 3.0:
    print(nombre, "aprobó la materia")
else:
    print(nombre, "debe presentar plan de mejora")`,
      },
    ],
    actividad: {
      titulo: "Taller: clasificador de temperatura en Python",
      descripcion: "Escribe un pequeño programa con condicionales para recomendar ropa según el clima.",
      instrucciones:
        "## Consigna\n\nEscribe un programa en Python que tenga una variable `temperatura` y muestre:\n\n- **Menos de 15 °C:** *Lleva chaqueta*.\n- **Entre 15 y 25 °C:** *Clima agradable*.\n- **Más de 25 °C:** *Usa ropa fresca e hidrátate*.\n\n**Entrega:** pega tu código en la caja de texto o sube una foto clara del cuaderno.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Quiz: Variables y condicionales en Python",
      descripcion: "Comprueba tu dominio de tipos de datos y bloques if/elif/else.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Para qué sirve la palabra clave `elif` en Python?",
          opciones: [
            { texto: "Para evaluar una segunda condición si la primera no se cumplió", esCorrecta: true },
            { texto: "Para repetir un bloque diez veces", esCorrecta: false },
            { texto: "Para borrar una variable de memoria", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuál nombre de variable es válido y sigue buenas prácticas?",
          opciones: [
            { texto: "1nota", esCorrecta: false },
            { texto: "nota_final", esCorrecta: true },
            { texto: "nota final", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Variable",
        definicion: "Espacio identificado con un nombre que almacena un dato en memoria.",
      },
      {
        termino: "Condicional",
        definicion: "Estructura (`if`, `elif`, `else`) que ejecuta código solo si se cumple una condición.",
      },
      {
        termino: "Sangría",
        definicion: "Espacios al inicio de una línea que en Python indican qué instrucciones pertenecen a un bloque.",
      },
    ],
  },
  {
    id: "python-bucles-listas",
    titulo: "Bucles y listas en Python",
    resumen:
      "Automatiza tareas repetitivas recorriendo listas de datos con ciclos for y while.",
    area: "Tecnología e Informática",
    grados: "8.° - 11.°",
    duracionMinutos: 45,
    colorBloque: "violeta",
    iconoBloque: "codigo",
    palabrasClave: ["python", "bucles", "for", "while", "listas", "ciclos"],
    lecciones: [
      {
        titulo: "Listas y ciclos for: trabajar con muchos datos a la vez",
        descripcion: "Agrupa valores en una lista y recórrelos sin escribir código repetido.",
        tipo: "TEXTO",
        contenido: `Cuando necesitas guardar las notas de 30 estudiantes, crear 30 variables separadas no es práctico. Para eso existen las **listas** y los **bucles**.

Una lista guarda varios elementos ordenados entre corchetes: \`notas = [4.0, 3.5, 4.8]\`. Con un bucle \`for\`, Python recorre cada elemento automáticamente.

::: intentalo Predice la salida antes de ejecutar
Si tienes \`materias = ["Arte", "Física", "Robótica"]\` y escribes \`for m in materias: print("Hoy toca", m)\`, ¿cuántas líneas se imprimen?
---
Se imprimen 3 líneas, una por cada elemento de la lista:
- Hoy toca Arte
- Hoy toca Física
- Hoy toca Robótica
:::`,
      },
      {
        titulo: "Código: calcular el promedio de una lista de notas",
        descripcion: "Recorrido con acumulador usando `for` y `len()`.",
        tipo: "CODIGO",
        contenido: `lenguaje:python
notas = [4.2, 3.8, 4.5, 3.9]
suma = 0

for nota in notas:
    suma = suma + nota

promedio = suma / len(notas)
print("Promedio del grupo:", round(promedio, 2))`,
      },
    ],
    quiz: {
      titulo: "Evaluación: Listas y bucles",
      descripcion: "Verifica cómo recorres y mides listas en Python.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Qué devuelve `len([10, 20, 30, 40])` en Python?",
          opciones: [
            { texto: "40", esCorrecta: false },
            { texto: "4", esCorrecta: true },
            { texto: "100", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuál es el índice del primer elemento de una lista en Python?",
          opciones: [
            { texto: "0", esCorrecta: true },
            { texto: "1", esCorrecta: false },
            { texto: "-1", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Lista", definicion: "Colección ordenada de elementos que puede crecer o modificarse." },
      { termino: "Bucle", definicion: "Estructura que repite un bloque de instrucciones varias veces." },
      { termino: "Acumulador", definicion: "Variable que va sumando o reuniendo resultados en cada vuelta de un ciclo." },
    ],
  },
  {
    id: "ciudadania-digital-seguridad",
    titulo: "Ciudadanía digital y contraseñas seguras",
    resumen:
      "Protege tu identidad en línea, reconoce fraudes (phishing) y construye hábitos digitales responsables.",
    area: "Tecnología e Informática",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 35,
    colorBloque: "verde",
    iconoBloque: "web",
    palabrasClave: ["ciberseguridad", "phishing", "contrasenas", "internet", "ciudadania"],
    lecciones: [
      {
        titulo: "Huella digital, privacidad y contraseñas fuertes",
        descripcion: "Todo lo que publicas deja rastro: aprende a proteger tus cuentas desde hoy.",
        tipo: "TEXTO",
        contenido: `Cada foto, comentario o registro que haces en internet forma tu **huella digital**. Cuidar tu seguridad en línea es tan importante como cerrar la puerta de tu casa.

## Cómo crear una contraseña difícil de adivinar

- **Usa frases largas** en vez de palabras sueltas (mínimo 12 caracteres).
- **Combina** letras, números y símbolos, evitando tu fecha de nacimiento o tu nombre.
- **No repitas** la misma clave en redes sociales, juegos y correo escolar.

::: dato ¿Cuánto tarda un programa en adivinar una clave?
Una contraseña de 6 números como \`123456\` se descubre en **menos de un segundo**. Una frase de 14 caracteres con símbolos puede tomar cientos de años.
:::

::: pregunta Recibes un mensaje urgente que dice "Ganaste un celular, entra a este enlace y escribe tu contraseña del colegio". ¿Qué tipo de ataque es?
- [ ] Actualización de software
- [x] Phishing (suplantación para robar datos)
- [ ] Copia de seguridad automática
> El *phishing* usa urgencia o premios falsos para engañarte y robarte contraseñas.
:::`,
      },
    ],
    actividad: {
      titulo: "Decálogo de seguridad digital para tu salón",
      descripcion: "Crea 5 reglas prácticas que ayuden a tus compañeros a navegar seguros.",
      instrucciones:
        "## Qué debes entregar\n\nRedacta **5 recomendaciones concretas** de seguridad digital pensadas para estudiantes de tu edad (contraseñas, redes sociales, respeto en línea y enlaces sospechosos). Explica brevemente por qué cada regla importa.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Test de ciudadanía digital",
      descripcion: "Pon a prueba tus reflejos frente a riesgos reales en internet.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Cuál de estas contraseñas es la más segura?",
          opciones: [
            { texto: "fabio2012", esCorrecta: false },
            { texto: "MiGato#Salta!84", esCorrecta: true },
            { texto: "qwerty123", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué debes hacer si te llega un enlace sospechoso de un desconocido?",
          opciones: [
            { texto: "No abrirlo, no compartir claves y avisar a un adulto o docente", esCorrecta: true },
            { texto: "Reenviarlo al grupo del curso para preguntar", esCorrecta: false },
            { texto: "Ingresar tus datos para verificar si es real", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Phishing", definicion: "Engaño mediante mensajes o sitios falsos para robar contraseñas o datos personales." },
      { termino: "Huella digital", definicion: "Rastro de información que dejas al navegar, publicar o registrarte en internet." },
      { termino: "Verificación en dos pasos", definicion: "Capa extra de seguridad que pide un segundo código además de la contraseña." },
    ],
  },
  {
    id: "introduccion-inteligencia-artificial",
    titulo: "Cómo funciona la Inteligencia Artificial",
    resumen:
      "Comprende qué hace realmente una IA, qué son los datos de entrenamiento y cómo usarla con ética escolar.",
    area: "Tecnología e Informática",
    grados: "8.° - 11.°",
    duracionMinutos: 40,
    colorBloque: "cian",
    iconoBloque: "robot",
    palabrasClave: ["ia", "inteligencia artificial", "datos", "prompts", "etica"],
    lecciones: [
      {
        titulo: "Ni magia ni conciencia: patrones aprendidos de datos",
        descripcion: "Entiende cómo los modelos aprenden ejemplos y por qué pueden equivocarse.",
        tipo: "TEXTO",
        contenido: `La **Inteligencia Artificial (IA)** no "piensa" como una persona ni tiene emociones. Funciona encontrando **patrones matemáticos** en millones de ejemplos llamados **datos de entrenamiento**.

## Por qué una IA puede inventar datos (alucinaciones)

Un modelo de lenguaje predice cuál es la palabra más probable a continuación. Si le preguntas por un dato que no conoce bien, puede escribir una respuesta que *suena* muy segura pero es falsa.

> Regla de oro en el colegio: usa la IA como **tutor para entender, practicar o revisar**, nunca para copiar tareas sin leer ni verificar fuentes.

::: pregunta Si una IA te da una fecha histórica o una fórmula, ¿cuál es el paso más responsable?
- [ ] Copiarla de inmediato porque la IA nunca se equivoca
- [x] Verificarla con tus apuntes, libro o una fuente confiable
- [ ] Inventar otra fecha distinta
> Contrastar la información evita repetir errores o "alucinaciones" del modelo.
:::`,
      },
    ],
    actividad: {
      titulo: "Análisis crítico de una respuesta generada por IA",
      descripcion: "Aprende a diseñar buenas preguntas (prompts) y verificar respuestas.",
      instrucciones:
        "## Consigna\n\n1. Elige un tema que estés estudiando en clase.\n2. Redacta un **prompt claro** pidiéndole una explicación con ejemplos cotidianos (sin pedirle que te haga la tarea).\n3. Escribe **dos preguntas** que usarías para comprobar si la explicación es correcta.",
      puntajeMaximo: 100,
    },
    glosario: [
      { termino: "Inteligencia Artificial", definicion: "Sistemas informáticos capaces de reconocer patrones y generar predicciones a partir de datos." },
      { termino: "Prompt", definicion: "Instrucción o pregunta que se escribe para guiar la respuesta de una IA." },
      { termino: "Sesgo", definicion: "Inclinación o error sistemático que aparece cuando los datos de entrenamiento son incompletos o desbalanceados." },
    ],
  },
  {
    id: "diseno-web-html-css",
    titulo: "Tu primera página web con HTML y CSS",
    resumen:
      "Estructura contenido con etiquetas HTML y dale estilo visual limpio con selectores CSS.",
    area: "Tecnología e Informática",
    grados: "8.° - 11.°",
    duracionMinutos: 45,
    colorBloque: "rosa",
    iconoBloque: "diseno",
    palabrasClave: ["html", "css", "web", "etiquetas", "frontend", "diseño"],
    lecciones: [
      {
        titulo: "HTML es el esqueleto, CSS es el diseño",
        descripcion: "Distingue estructura y apariencia al construir una página web.",
        tipo: "TEXTO",
        contenido: `Toda página que abres en internet combina dos lenguajes base:

- **HTML** organiza las partes: títulos (\`<h1>\`), párrafos (\`<p>\`), imágenes (\`<img>\`) y enlaces (\`<a>\`).
- **CSS** decide cómo se ven esas partes: colores, tipografías, márgenes y distribución.

::: pregunta ¿Qué etiqueta HTML se usa para el título principal de una página?
- [x] \`<h1>\`
- [ ] \`<p>\`
- [ ] \`<img>\`
> \`<h1>\` representa el encabezado de mayor jerarquía en el documento.
:::`,
      },
      {
        titulo: "Plantilla mínima de una tarjeta personal en HTML + CSS",
        descripcion: "Ejemplo limpio listo para probar en cualquier navegador.",
        tipo: "CODIGO",
        contenido: `lenguaje:html
<section class="tarjeta">
  <h1>Club de Robótica Escolar</h1>
  <p>Construimos proyectos con sensores y código abierto.</p>
  <a href="https://scratch.mit.edu">Ver proyectos</a>
</section>

<style>
  .tarjeta {
    max-width: 420px;
    padding: 20px;
    border-radius: 14px;
    background: #f8fafc;
    font-family: system-ui, sans-serif;
  }
</style>`,
      },
    ],
    glosario: [
      { termino: "HTML", definicion: "Lenguaje de marcado que define la estructura y el significado del contenido web." },
      { termino: "CSS", definicion: "Hojas de estilo en cascada que controlan colores, fuentes y diseño visual de una web." },
      { termino: "Etiqueta", definicion: "Marca entre `< >` que le indica al navegador qué tipo de elemento está mostrando." },
    ],
  },
  {
    id: "electronica-basica-circuitos",
    titulo: "Electrónica básica: voltaje, corriente y circuitos",
    resumen:
      "Entiende cómo fluye la energía en un circuito cerrado y la relación entre voltaje, corriente y resistencia.",
    area: "Tecnología e Informática",
    grados: "6.° - 9.°",
    duracionMinutos: 40,
    colorBloque: "ambar",
    iconoBloque: "circuito",
    palabrasClave: ["electronica", "circuito", "ohm", "voltaje", "led", "resistencia"],
    lecciones: [
      {
        titulo: "La analogía del agua: voltaje, corriente y resistencia",
        descripcion: "Comprende la Ley de Ohm sin memorizar fórmulas vacías.",
        tipo: "TEXTO",
        contenido: `Imagina un circuito eléctrico como una tubería con agua:

| Magnitud | Unidad | Analogía del agua |
|---|---|---|
| **Voltaje (V)** | Voltios (V) | La presión que empuja el agua |
| **Corriente (I)** | Amperios (A) | La cantidad de agua que pasa por segundo |
| **Resistencia (R)** | Ohmios (Ω) | Un estrechamiento que frena el paso |

La **Ley de Ohm** conecta las tres: \`V = I × R\`.

::: intentalo ¿Por qué un LED necesita una resistencia?
Si conectas un LED pequeño directamente a una pila de 9 V sin resistencia, ¿qué crees que ocurre y por qué?
---
Pasa demasiada corriente por el LED y se quema al instante. La resistencia limita la corriente a un valor seguro para que encienda sin dañarse.
:::`,
      },
    ],
    quiz: {
      titulo: "Comprobación: Circuitos básicos",
      descripcion: "Aplica voltaje, corriente y resistencia en casos reales.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Qué componente protege un LED limitando el paso de corriente?",
          opciones: [
            { texto: "Una resistencia", esCorrecta: true },
            { texto: "Un cable más largo", esCorrecta: false },
            { texto: "Otra batería adicional", esCorrecta: false },
          ],
        },
        {
          enunciado: "Según la Ley de Ohm (`V = I × R`), si `I = 2 A` y `R = 3 Ω`, ¿cuál es el voltaje?",
          opciones: [
            { texto: "5 V", esCorrecta: false },
            { texto: "6 V", esCorrecta: true },
            { texto: "1.5 V", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Voltaje", definicion: "Fuerza eléctrica que impulsa a los electrones a moverse por un circuito." },
      { termino: "Resistencia", definicion: "Oposición al paso de la corriente eléctrica, medida en ohmios (Ω)." },
      { termino: "Circuito cerrado", definicion: "Camino continuo sin interrupciones por donde puede circular la corriente." },
    ],
  },
  {
    id: "fracciones-equivalentes-operaciones",
    titulo: "Fracciones equivalentes y operaciones básicas",
    resumen:
      "Visualiza fracciones equivalentes, simplifícalas y resuelve sumas y restas con seguridad.",
    area: "Matemáticas",
    grados: "6.° - 7.°",
    duracionMinutos: 40,
    colorBloque: "ambar",
    iconoBloque: "datos",
    palabrasClave: ["fracciones", "equivalentes", "numerador", "denominador", "aritmetica"],
    lecciones: [
      {
        titulo: "Dos fracciones distintas pueden valer exactamente lo mismo",
        descripcion: "Amplificar y simplificar fracciones con ejemplos cotidianos.",
        tipo: "TEXTO",
        contenido: `Si divides una pizza en **2 partes** y comes **1** (\`1/2\`), comes la misma cantidad que si la divides en **4 partes** y comes **2** (\`2/4\`). Eso significa que \`1/2\` y \`2/4\` son **fracciones equivalentes**.

## Cómo encontrar fracciones equivalentes

- **Amplificar:** multiplica numerador y denominador por el mismo número (\`2/3 × 2/2 = 4/6\`).
- **Simplificar:** divide numerador y denominador por un divisor común (\`6/8 ÷ 2/2 = 3/4\`).

::: pregunta ¿Cuál fracción es equivalente a \`3/5\`?
- [ ] \`6/8\`
- [x] \`9/15\`
- [ ] \`3/10\`
> Al multiplicar numerador y denominador de \`3/5\` por 3 obtienes \`9/15\`.
:::

::: intentalo Simplifica \`12/18\` hasta su fracción irreducible
Divide arriba y abajo por el divisor más grande que compartan 12 y 18.
---
El máximo común divisor de 12 y 18 es 6. Al dividir \`12 ÷ 6 = 2\` y \`18 ÷ 6 = 3\`, queda \`2/3\`.
:::`,
      },
    ],
    quiz: {
      titulo: "Quiz: Fracciones equivalentes",
      descripcion: "Comprueba si puedes identificar y simplificar fracciones.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Cuál es la forma simplificada de `8/12`?",
          opciones: [
            { texto: "2/3", esCorrecta: true },
            { texto: "4/8", esCorrecta: false },
            { texto: "3/4", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuánto da `1/4 + 2/4`?",
          opciones: [
            { texto: "3/8", esCorrecta: false },
            { texto: "3/4", esCorrecta: true },
            { texto: "2/4", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Numerador", definicion: "Número superior de una fracción; indica cuántas partes se toman." },
      { termino: "Denominador", definicion: "Número inferior de una fracción; indica en cuántas partes iguales se divide la unidad." },
      { termino: "Fracción equivalente", definicion: "Fracciones escritas con números distintos que representan la misma cantidad." },
    ],
  },
  {
    id: "estadistica-promedio-mediana-moda",
    titulo: "Estadística escolar: promedio, mediana y moda",
    resumen:
      "Interpreta conjuntos de datos reales eligiendo la medida de tendencia central que mejor los resume.",
    area: "Matemáticas",
    grados: "6.° - 9.°",
    duracionMinutos: 40,
    colorBloque: "cian",
    iconoBloque: "datos",
    palabrasClave: ["estadistica", "promedio", "media", "mediana", "moda", "datos"],
    lecciones: [
      {
        titulo: "Tres formas distintas de resumir un grupo de datos",
        descripcion: "Cuándo usar el promedio y cuándo un dato extremo te puede engañar.",
        tipo: "TEXTO",
        contenido: `Cuando recoges datos de una encuesta del salón, necesitas un solo número que resuma el comportamiento general. Las tres herramientas clásicas son:

- **Promedio (media):** sumas todos los datos y divides entre cuántos son.
- **Mediana:** ordenas los datos de menor a mayor y tomas el valor que queda justo en la mitad.
- **Moda:** el dato que más veces se repite.

::: dato Cuidado con los valores extremos
Si cuatro amigos tienen $5.000 cada uno y llega un quinto con $500.000, el **promedio** sube a $104.000 —pero la **mediana** sigue siendo $5.000, que refleja mucho mejor la realidad del grupo.
:::

::: intentalo Encuentra promedio, mediana y moda
Con las notas \`3.0, 4.0, 4.0, 4.5, 4.5\` (ya ordenadas), calcula la mediana y el promedio.
---
- **Mediana:** el tercer dato (el del medio) es **4.0**.
- **Promedio:** \`(3.0 + 4.0 + 4.0 + 4.5 + 4.5) / 5 = 20.0 / 5 = 4.0\`.
:::`,
      },
    ],
    quiz: {
      titulo: "Evaluación: Promedio, mediana y moda",
      descripcion: "Aplica medidas de tendencia central a situaciones cotidianas.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "En la lista ordenada `2, 4, 4, 7, 18`, ¿cuál es la mediana?",
          opciones: [
            { texto: "4", esCorrecta: true },
            { texto: "7", esCorrecta: false },
            { texto: "18", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuál es la moda de los colores elegidos: rojo, azul, azul, verde, azul?",
          opciones: [
            { texto: "Rojo", esCorrecta: false },
            { texto: "Azul", esCorrecta: true },
            { texto: "Verde", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Promedio", definicion: "Resultado de sumar todos los valores y dividir entre la cantidad total de datos." },
      { termino: "Mediana", definicion: "Valor central de un conjunto de datos ordenados de menor a mayor." },
      { termino: "Moda", definicion: "Dato que aparece con mayor frecuencia en una muestra." },
    ],
  },
  {
    id: "ecuaciones-lineales-paso-a-paso",
    titulo: "Ecuaciones lineales paso a paso",
    resumen:
      "Despeja incógnitas usando el principio de la balanza y comprueba siempre tu resultado.",
    area: "Matemáticas",
    grados: "8.° - 9.°",
    duracionMinutos: 40,
    colorBloque: "violeta",
    iconoBloque: "datos",
    palabrasClave: ["ecuaciones", "algebra", "incognita", "despejar", "lineales"],
    lecciones: [
      {
        titulo: "La ecuación como una balanza en equilibrio",
        descripcion: "Todo lo que haces a un lado del igual debes hacerlo al otro.",
        tipo: "TEXTO",
        contenido: `Una **ecuación lineal** es una igualdad con un valor desconocido llamado **incógnita** (casi siempre \`x\`).

Piensa en el signo \`=\` como el centro de una balanza: si restas 5 de un lado, debes restar 5 del otro para mantener el equilibrio.

## Ejemplo resuelto: \`3x + 5 = 20\`

1. Restamos 5 a ambos lados: \`3x = 15\`.
2. Dividimos ambos lados entre 3: \`x = 5\`.
3. **Comprobación:** \`3(5) + 5 = 15 + 5 = 20\` ✓.

::: intentalo Resuelve y comprueba \`2x - 4 = 10\`
Aplica operaciones inversas paso a paso y verifica al final.
---
1. Sumamos 4 a ambos lados: \`2x = 14\`.
2. Dividimos entre 2: \`x = 7\`.
3. Comprobación: \`2(7) - 4 = 14 - 4 = 10\`.
:::`,
      },
    ],
    quiz: {
      titulo: "Quiz: Ecuaciones de primer grado",
      descripcion: "Resuelve y valida ecuaciones lineales simples.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Cuál es el valor de `x` en `4x + 2 = 18`?",
          opciones: [
            { texto: "x = 4", esCorrecta: true },
            { texto: "x = 5", esCorrecta: false },
            { texto: "x = 3", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuál es la mejor manera de estar 100 % seguro de tu respuesta en una ecuación?",
          opciones: [
            { texto: "Reemplazar el valor hallado en la ecuación original y verificar la igualdad", esCorrecta: true },
            { texto: "Elegir siempre el número más grande", esCorrecta: false },
            { texto: "Ignorar los signos negativos", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Incógnita", definicion: "Letra que representa un número desconocido que se busca calcular." },
      { termino: "Ecuación lineal", definicion: "Igualdad algebraica donde la incógnita tiene exponente 1." },
    ],
  },
  {
    id: "la-celula-y-sus-organelos",
    titulo: "La célula y sus organelos",
    resumen:
      "Compara células animales y vegetales e identifica la función vital de cada organelo.",
    area: "Ciencias Naturales",
    grados: "6.° - 7.°",
    duracionMinutos: 40,
    colorBloque: "verde",
    iconoBloque: "experimento",
    palabrasClave: ["celula", "organelos", "biologia", "mitocondria", "cloroplasto"],
    lecciones: [
      {
        titulo: "La célula: una ciudad microscópica organizada",
        descripcion: "Relaciona cada organelo con una función fácil de recordar.",
        tipo: "TEXTO",
        contenido: `Todos los seres vivos están formados por **células**. Cada célula funciona como una pequeña ciudad donde cada estructura (**organelo**) cumple un oficio específico:

| Organelo | Función principal | Analogía |
|---|---|---|
| **Núcleo** | Guarda el ADN y coordina la célula | Alcaldía / centro de control |
| **Mitocondria** | Produce energía a partir de nutrientes | Central eléctrica |
| **Membrana celular** | Controla qué entra y qué sale | Frontera con portería |
| **Cloroplasto** *(solo vegetal)* | Realiza la fotosíntesis | Panel solar |

::: pregunta ¿Qué organelo está presente en las células vegetales y permite fabricar alimento con luz solar?
- [ ] Mitocondria
- [x] Cloroplasto
- [ ] Membrana celular
> Los cloroplastos contienen clorofila y convierten la energía luminosa en alimento mediante fotosíntesis.
:::`,
      },
    ],
    quiz: {
      titulo: "Evaluación: Estructura celular",
      descripcion: "Identifica organelos y diferencias entre célula animal y vegetal.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Cuál organelo se encarga principalmente de producir energía para la célula?",
          opciones: [
            { texto: "Mitocondria", esCorrecta: true },
            { texto: "Pared celular", esCorrecta: false },
            { texto: "Vacuola", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Qué estructura protege y da forma rígida a la célula vegetal?",
          opciones: [
            { texto: "Pared celular", esCorrecta: true },
            { texto: "Ribosoma", esCorrecta: false },
            { texto: "Núcleo", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      { termino: "Célula", definicion: "Unidad estructural y funcional básica de todos los seres vivos." },
      { termino: "Organelo", definicion: "Estructura especializada dentro de la célula que realiza una función vital." },
      { termino: "Fotosíntesis", definicion: "Proceso mediante el cual las plantas transforman luz, agua y CO₂ en alimento y oxígeno." },
    ],
  },
  {
    id: "leyes-de-newton-movimiento",
    titulo: "Leyes de Newton en el movimiento cotidiano",
    resumen:
      "Inercia, relación entre fuerza y aceleración, y acción-reacción explicadas con ejemplos reales.",
    area: "Ciencias Naturales",
    grados: "8.° - 11.°",
    duracionMinutos: 45,
    colorBloque: "lima",
    iconoBloque: "experimento",
    palabrasClave: ["fisica", "newton", "inercia", "fuerza", "aceleracion", "movimiento"],
    lecciones: [
      {
        titulo: "Las tres leyes que explican por qué se mueven las cosas",
        descripcion: "Del cinturón de seguridad al despegue de un cohete.",
        tipo: "TEXTO",
        contenido: `Isaac Newton resumió las reglas del movimiento en tres principios que observas a diario:

1. **Primera ley (Inercia):** un objeto en reposo tiende a quedarse quieto, y uno en movimiento tiende a seguir moviéndose igual, a menos que una fuerza externa lo cambie. Por eso cuando el bus frena de golpe, tu cuerpo se va hacia adelante.
2. **Segunda ley (\`F = m × a\`):** cuanto mayor es la masa de un objeto, más fuerza necesitas para acelerarlo. Empujar un carrito vacío cuesta mucho menos que uno lleno.
3. **Tercera ley (Acción y reacción):** a toda fuerza de acción corresponde una fuerza igual y en sentido contrario. Al patinar y empujar la pared hacia adelante, sales impulsado hacia atrás.

::: pregunta Un balón quieto sobre la cancha no se mueve hasta que alguien lo patea. ¿Qué ley de Newton explica esto?
- [x] Primera ley (Inercia)
- [ ] Tercera ley (Acción y reacción)
- [ ] Ley de la gravedad únicamente
> Sin una fuerza neta externa, un cuerpo en reposo conserva su estado de reposo.
:::`,
      },
    ],
    actividad: {
      titulo: "Cazador de leyes de Newton en casa",
      descripcion: "Describe un ejemplo real de cada una de las tres leyes en tu vida diaria.",
      instrucciones:
        "## Qué debes presentar\n\nElige **tres situaciones cotidianas** (deporte, transporte, bicicleta o juegos) —una por cada ley de Newton— y explica en 3 renglones por qué ocurre cada fenómeno.",
      puntajeMaximo: 100,
    },
    glosario: [
      { termino: "Inercia", definicion: "Tendencia de un cuerpo a mantener su estado de reposo o movimiento rectilíneo uniforme." },
      { termino: "Fuerza", definicion: "Interacción capaz de cambiar el movimiento o deformar un cuerpo; se mide en newtons (N)." },
      { termino: "Aceleración", definicion: "Cambio de velocidad de un objeto en un intervalo de tiempo." },
    ],
  },
];
