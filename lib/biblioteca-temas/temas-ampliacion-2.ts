import type { TemaBiblioteca } from "./tipos";

/**
 * Segunda ampliación de la Biblioteca de Temas (30 -> 36 temas modulares, US73).
 *
 * Suma seis cápsulas escolares esenciales para educación básica y media:
 *   1. Diseño gráfico básico: jerarquía, contraste y composición (Artística)
 *   2. Ética digital, ciberseguridad y huella en internet (Tecnología)
 *   3. La célula: estructura, organelos y funciones vitales (Ciencias Naturales)
 *   4. Regiones naturales de Colombia: relieve, clima y biodiversidad (Sociales)
 *   5. Álgebra básica: expresiones algebraicas y ecuaciones lineales (Matemáticas)
 *   6. Comprensión lectora crítica: inferencias, argumentos y falacias (Lenguaje)
 */
export const TEMAS_AMPLIACION_2: readonly TemaBiblioteca[] = [
  {
    id: "diseno-grafico-composicion",
    titulo: "Diseño gráfico básico: jerarquía, contraste y composición",
    resumen:
      "Aprende a diseñar afiches, infografías y presentaciones claras aplicando jerarquía visual, contraste, alineación y espacio en blanco.",
    area: "Artística y Creatividad",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 45,
    colorBloque: "rosa",
    iconoBloque: "diseno",
    palabrasClave: [
      "diseno grafico",
      "afiche",
      "infografia",
      "contraste",
      "jerarquia visual",
      "tipografia",
      "composicion",
    ],
    lecciones: [
      {
        titulo: "Los cuatro principios que ordenan cualquier pieza visual",
        descripcion: "Contraste, repetición, alineación y proximidad explicados con ejemplos.",
        tipo: "TEXTO",
        contenido: `# Diseñar no es decorar: es comunicar con claridad

Un buen afiche o una buena diapositiva se entiende en **tres segundos**. Para lograrlo no necesitas programas costosos, sino aplicar cuatro principios básicos:

1. **Jerarquía visual:** el título principal debe destacar de inmediato sobre los subtítulos y el texto secundario.
2. **Contraste:** texto oscuro sobre fondo claro (o claro sobre oscuro). Si los colores se parecen demasiado, nadie lee el mensaje.
3. **Proximidad:** agrupa lo que pertenece junto (por ejemplo, título + fecha + lugar del evento) y sepáralo de otros bloques.
4. **Espacio en blanco:** dejar márgenes y aire alrededor de los elementos hace que el diseño respire y se vea profesional.

> Regla práctica: usa máximo **dos familias tipográficas** y **tres colores** (uno principal, uno neutro de fondo y un acento).

::: pregunta ¿Qué principio ayuda a que el ojo humano identifique primero el título y después los detalles?
- [x] Jerarquía visual
- [ ] Saturación extrema
- [ ] Relleno completo de la hoja
> La jerarquía visual usa tamaño, peso y contraste para guiar el recorrido de la mirada en orden de importancia.
:::

::: dato El mito del espacio vacío
En diseño gráfico, el espacio en blanco (aunque sea de color) no es espacio desperdiciado: es el descanso que permite destacar el mensaje central.
:::`,
      },
      {
        titulo: "Cómo elegir tipografía y paleta sin recargar tu afiche",
        descripcion: "Errores comunes en presentaciones escolares y cómo corregirlos al instante.",
        tipo: "TEXTO",
        contenido: `# Tipografía y color al servicio del mensaje

Antes de publicar una infografía o presentación, revisa esta lista rápida de control:

- **Legibilidad a distancia:** evita letras cursivas muy delgadas para párrafos largos; resérvalas solo para detalles cortos.
- **Alineación consistente:** elige alinear a la izquierda (más fácil de leer) en vez de centrar bloques grandes de texto.
- **Imágenes con intención:** una foto nítida comunica más que cinco íconos pegados sin relación.

::: intentalo Rediseña un aviso escolar
Imagina un cartel que dice: *"Feria de la Ciencia - Viernes 8:00 a. m. - Patio central - Trae tu proyecto"*. Anota qué iría más grande (nivel 1), qué iría mediano (nivel 2) y qué iría pequeño (nivel 3).
:::`,
      },
    ],
    actividad: {
      titulo: "Afiche informativo con jerarquía visual",
      descripcion: "Diseña una pieza gráfica clara para un evento cultural o académico del colegio.",
      instrucciones:
        "Crea un afiche (en papel, Canva, PowerPoint o LibreOffice) para anunciar una actividad escolar. Sube la imagen o describe tu boceto indicando: 1) paleta de máximo 3 colores, 2) qué elemento tiene mayor jerarquía y 3) cómo usaste la alineación y los márgenes.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Principios de diseño gráfico",
      descripcion: "Comprueba tu dominio de jerarquía, contraste y composición.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Por qué conviene limitar un afiche a máximo dos tipografías?",
          opciones: [
            { texto: "Mantiene coherencia visual y facilita la lectura", esCorrecta: true },
            { texto: "Porque las computadoras solo tienen dos fuentes", esCorrecta: false },
            { texto: "Para ocupar menos memoria RAM", esCorrecta: false },
          ],
        },
        {
          enunciado: "El espacio en blanco alrededor de los textos mejora la legibilidad.",
          opciones: [
            { texto: "Verdadero", esCorrecta: true },
            { texto: "Falso", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Jerarquía visual",
        definicion:
          "Organización de tamaños, pesos y colores que guía el orden en que el lector percibe la información.",
      },
      {
        termino: "Contraste",
        definicion:
          "Diferencia marcada entre elementos (como fondo y texto) que garantiza una lectura clara y destaca lo importante.",
      },
      {
        termino: "Espacio en blanco",
        definicion:
          "Área libre entre bloques de texto e imágenes que da orden, aire y enfoque a una composición.",
      },
    ],
  },
  {
    id: "etica-digital-ciberseguridad",
    titulo: "Ética digital, ciberseguridad y huella en internet",
    resumen:
      "Protege tu identidad en línea, reconoce fraudes como el phishing, crea contraseñas robustas y practica una ciudadanía digital responsable.",
    area: "Tecnología e Informática",
    grados: "Todos (6.° - 11.°)",
    duracionMinutos: 45,
    colorBloque: "violeta",
    iconoBloque: "web",
    palabrasClave: [
      "ciberseguridad",
      "etica digital",
      "huella digital",
      "phishing",
      "contrasenas",
      "privacidad",
      "ciudadania digital",
    ],
    lecciones: [
      {
        titulo: "Tu huella digital y por qué importa proteger tus datos",
        descripcion: "Qué rastro dejamos en redes y cómo configurar una privacidad saludable.",
        tipo: "TEXTO",
        contenido: `# Todo lo que publicas construye tu huella digital

Cada comentario, foto, búsqueda o registro en una aplicación deja un rastro llamado **huella digital**. Aunque borres una publicación, alguien pudo haber tomado una captura segundos antes.

## Hábitos esenciales de cuidado digital

- **Piensa antes de compartir:** nunca publiques tu dirección, horarios rutinarios, documento de identidad ni fotos de otras personas sin su permiso.
- **Contraseñas fuertes y únicas:** combina frases largas con números y símbolos, y evita repetir la misma clave en redes, correo y colegio.
- **Verificación en dos pasos (2FA):** añade una segunda barrera que impide entrar a tu cuenta incluso si alguien adivina tu contraseña.

::: pregunta ¿Cuál de estas contraseñas es más segura frente a un ataque automático?
- [ ] camilo2012
- [ ] 12345678
- [x] CafeConPan-74!Nube
> Las frases largas que combinan mayúsculas, minúsculas, números y símbolos sin datos personales obvios son mucho más difíciles de descifrar.
:::

::: dato Ciudadanía digital
El respeto en internet vale exactamente lo mismo que en el salón de clase: detrás de cada pantalla hay una persona real.
:::`,
      },
      {
        titulo: "Cómo detectar phishing y engaños en mensajes o enlaces",
        descripcion: "Señales de alerta para no caer en robos de cuentas ni noticias falsas.",
        tipo: "TEXTO",
        contenido: `# Detector rápido de phishing (suplantación)

El **phishing** ocurre cuando un atacante se hace pasar por un banco, juego, red social o colegio para robarte la contraseña o datos personales.

## Cuatro señales de alerta

1. **Urgencia exagerada:** *"¡Tu cuenta será borrada en 10 minutos! Haz clic aquí ya."*
2. **Dirección web sospechosa:** revisa con cuidado el dominio real (por ejemplo, \`mi-banco-seguro.xyz\` en lugar del sitio oficial).
3. **Premios imposibles:** regalos inesperados a cambio de escribir tu clave o reenviar un enlace a tus contactos.
4. **Archivos o permisos innecesarios:** aplicaciones sencillas que piden acceso a contactos, cámara y ubicación sin motivo.

::: intentalo Analiza un mensaje sospechoso
Escribe tres preguntas de verificación que te harías antes de abrir un enlace que promete recargas gratis de videojuegos enviado por un número desconocido.
:::`,
      },
    ],
    actividad: {
      titulo: "Decálogo de seguridad digital para tu salón",
      descripcion: "Construye una guía breve de autocuidado y respeto en línea.",
      instrucciones:
        "Redacta un decálogo (al menos 5 reglas claras y concretas) de ciberseguridad y convivencia digital pensado para estudiantes de tu edad. Incluye al menos una regla sobre contraseñas, una sobre phishing y una sobre respeto a la privacidad de los demás.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Ciberseguridad y ética digital",
      descripcion: "Pon a prueba tus reflejos para navegar seguro.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Qué es el phishing?",
          opciones: [
            {
              texto: "Un engaño que suplanta a una entidad confiable para robar claves o datos",
              esCorrecta: true,
            },
            { texto: "Un programa para editar fotografías", esCorrecta: false },
            { texto: "Una copia de seguridad automática en la nube", esCorrecta: false },
          ],
        },
        {
          enunciado: "Activar la verificación en dos pasos (2FA) protege la cuenta aunque alguien descubra la contraseña.",
          opciones: [
            { texto: "Verdadero", esCorrecta: true },
            { texto: "Falso", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Huella digital",
        definicion:
          "Conjunto de rastros, publicaciones y datos que una persona deja al navegar e interactuar en internet.",
      },
      {
        termino: "Phishing",
        definicion:
          "Técnica de engaño mediante correos, mensajes o sitios falsos diseñada para robar contraseñas o información sensible.",
      },
      {
        termino: "Verificación en dos pasos",
        definicion:
          "Mecanismo de seguridad que exige, además de la contraseña, un código temporal o confirmación adicional para iniciar sesión.",
      },
    ],
  },
  {
    id: "biologia-celular-organelos",
    titulo: "La célula: estructura, organelos y funciones vitales",
    resumen:
      "Comprende la célula como unidad básica de la vida, distingue células procariotas y eucariotas y relaciona cada organelo con su función.",
    area: "Ciencias Naturales",
    grados: "6.° - 9.°",
    duracionMinutos: 50,
    colorBloque: "verde",
    iconoBloque: "experimento",
    palabrasClave: [
      "celula",
      "biologia",
      "organelos",
      "mitocondria",
      "nucleo",
      "cloroplasto",
      "eucariota",
      "procariota",
    ],
    lecciones: [
      {
        titulo: "La célula como fábrica viva: procariotas y eucariotas",
        descripcion: "Teoría celular y diferencias entre bacterias, células animales y vegetales.",
        tipo: "TEXTO",
        contenido: `# La unidad fundamental de todos los seres vivos

Desde una bacteria microscópica hasta una ballena azul o un árbol de ceiba, todos los seres vivos están formados por **células**.

## Dos grandes tipos de células

- **Procariotas (como las bacterias):** son pequeñas y simples; su material genético (ADN) está libre en el citoplasma, sin un núcleo rodeado por membrana.
- **Eucariotas (animales, plantas, hongos y protistas):** son más complejas, tienen un **núcleo definido** que guarda el ADN y poseen compartimentos internos especializados llamados **organelos**.

> Las células vegetales se distinguen de las animales porque tienen **pared celular rígida**, una gran **vacuola central** y **cloroplastos** para realizar la fotosíntesis.

::: pregunta ¿Qué estructura permite a las células vegetales fabricar su propio alimento usando luz solar?
- [ ] Mitocondria
- [x] Cloroplasto
- [ ] Ribosoma
> Los cloroplastos contienen clorofila y llevan a cabo la fotosíntesis, transformando energía luminosa en energía química.
:::

::: dato Millones de millones en tu cuerpo
Un cuerpo humano adulto está formado por más de 30 billones de células que se coordinan formando tejidos y órganos.
:::`,
      },
      {
        titulo: "Mapa de organelos: ¿qué hace cada parte de la célula?",
        descripcion: "Analogía de la célula como una ciudad con central eléctrica, biblioteca y aduana.",
        tipo: "TEXTO",
        contenido: `# La célula comparada con una ciudad organizada

Para recordar las funciones de los organelos principales, imagina la célula como una ciudad en miniatura:

- **Membrana plasmática (la aduana):** rodea la célula y controla qué sustancias entran y salen.
- **Núcleo (la biblioteca y alcaldía):** guarda el ADN con las instrucciones de funcionamiento.
- **Mitocondria (la central eléctrica):** libera la energía de los nutrientes mediante la respiración celular.
- **Ribosomas (los talleres):** fabrican las proteínas necesarias para reparar y construir estructuras.
- **Aparato de Golgi (el centro de envíos):** empaqueta y distribuye sustancias hacia su destino.

::: intentalo Completa la analogía
Si una célula muscular de tus piernas necesita muchísima energía cuando corres, ¿qué organelo crees que tiene en mayor abundancia y por qué?
:::`,
      },
    ],
    actividad: {
      titulo: "Cuadro comparativo y modelo celular",
      descripcion: "Compara la célula animal y la célula vegetal explicando 5 organelos.",
      instrucciones:
        "Elabora un cuadro comparativo entre célula animal y célula vegetal indicando tres semejanzas y tres diferencias. Luego elige cinco organelos y explica su función con tus propias palabras (puedes adjuntar foto de un dibujo o maqueta rotulada).",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Estructura celular y organelos",
      descripcion: "Verifica si reconoces cada organelo y tipo celular.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Cuál es la función principal de la mitocondria?",
          opciones: [
            { texto: "Producir energía utilizable para la célula", esCorrecta: true },
            { texto: "Almacenar clorofila para la fotosíntesis", esCorrecta: false },
            { texto: "Dar rigidez externa a las plantas", esCorrecta: false },
          ],
        },
        {
          enunciado: "Las células procariotas carecen de un núcleo rodeado por membrana.",
          opciones: [
            { texto: "Verdadero", esCorrecta: true },
            { texto: "Falso", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Organelo",
        definicion:
          "Estructura especializada dentro de una célula eucariota que cumple una función concreta (como producir energía o fabricar proteínas).",
      },
      {
        termino: "Mitocondria",
        definicion:
          "Organelo encargado de realizar la respiración celular para obtener energía a partir de los nutrientes.",
      },
      {
        termino: "Cloroplasto",
        definicion:
          "Organelo presente en plantas y algas donde ocurre la fotosíntesis gracias a la clorofila.",
      },
    ],
  },
  {
    id: "geografia-regiones-colombia",
    titulo: "Regiones naturales de Colombia: relieve, clima y biodiversidad",
    resumen:
      "Recorre las seis regiones naturales de Colombia y comprende cómo los pisos térmicos, los ríos y la ubicación ecuatorial moldean su cultura y economía.",
    area: "Ciencias Sociales",
    grados: "6.° - 9.°",
    duracionMinutos: 45,
    colorBloque: "ambar",
    iconoBloque: "libro",
    palabrasClave: [
      "geografia",
      "colombia",
      "regiones naturales",
      "andina",
      "caribe",
      "pacifico",
      "orinoquia",
      "amazonia",
      "pisos termicos",
    ],
    lecciones: [
      {
        titulo: "Las seis regiones naturales y sus rasgos distintivos",
        descripcion: "Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular en un recorrido claro.",
        tipo: "TEXTO",
        contenido: `# Un país de montañas, selvas, llanuras y dos océanos

Por su ubicación en la zona ecuatorial y el paso de las tres cordilleras de los Andes, Colombia se organiza en **seis regiones naturales**:

1. **Andina:** atraviesa el centro del país con las cordilleras Occidental, Central y Oriental; concentra la mayor población y variedad de pisos térmicos.
2. **Caribe:** costas cálidas al norte, llanuras fértiles y la Sierra Nevada de Santa Marta, la montaña costera más alta del mundo.
3. **Pacífica:** una de las zonas más lluviosas y biodiversas del planeta, con selvas húmedas y profunda riqueza cultural afrocolombiana e indígena.
4. **Orinoquía:** extensas sabanas y llanuras orientales dedicadas a la ganadería, agricultura y ríos caudalosos.
5. **Amazonía:** pulmón selvático al sur del país, hogar de una biodiversidad inmensa y múltiples pueblos indígenas.
6. **Insular:** comprende islas continentales y oceánicas como el archipiélago de San Andrés, Providencia y Santa Catalina, y Gorgona.

::: pregunta ¿Qué factor explica que en Colombia existan climas cálidos, templados, fríos y nevados al mismo tiempo pese a estar cerca del ecuador?
- [x] La altitud sobre el nivel del mar (pisos térmicos)
- [ ] Las cuatro estaciones tradicionales del año
- [ ] La cercanía al polo sur
> Al subir por las cordilleras, la temperatura desciende aproximadamente 6 °C por cada 1.000 metros de altura, creando pisos térmicos.
:::

::: dato País megadiverso
Colombia ocupa el primer lugar mundial en diversidad de especies de aves y orquídeas, gracias a la variedad de ecosistemas de sus seis regiones.
:::`,
      },
      {
        titulo: "Pisos térmicos, economía y cuidado del territorio",
        descripcion: "Relación entre altura, cultivos típicos y retos ambientales actuales.",
        tipo: "TEXTO",
        contenido: `# De la costa a los páramos: pisos térmicos en acción

- **Cálido (0 a 1.000 m):** plátano, yuca, cacao, arroz y pesca costera.
- **Templado (1.000 a 2.000 m):** café, aguacate, cítricos y flores.
- **Frío (2.000 a 3.000 m):** papa, maíz de altura, hortalizas y ganadería lechera.
- **Páramo (más de 3.000 m):** ecosistema estratégico con frailejones que actúan como esponjas naturales y abastecen de agua potable a millones de colombianos.

::: intentalo Ubica tu propio municipio
Escribe en qué región natural y en qué piso térmico vives, menciona dos productos típicos de tu entorno y explica por qué es clave proteger las fuentes de agua de tu región.
:::`,
      },
    ],
    actividad: {
      titulo: "Ficha geográfica de una región de Colombia",
      descripcion: "Investiga y presenta el relieve, clima, gastronomía y reto ambiental de una región.",
      instrucciones:
        "Elige una de las seis regiones naturales de Colombia (distinta a la que habitas, si es posible) y redacta una ficha completa que incluya: ubicación, clima predominante, dos departamentos o ciudades principales, una expresión cultural o gastronómica y una acción concreta para cuidar sus ecosistemas.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Regiones naturales de Colombia",
      descripcion: "Comprueba lo aprendido sobre geografía y pisos térmicos.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Por qué son tan importantes los ecosistemas de páramo en Colombia?",
          opciones: [
            { texto: "Regulan y abastecen gran parte del agua dulce del país", esCorrecta: true },
            { texto: "Son la principal zona de cultivo de cacao y plátano", esCorrecta: false },
            { texto: "Se encuentran únicamente en las islas del Caribe", esCorrecta: false },
          ],
        },
        {
          enunciado: "La región Andina está formada por tres ramales de la cordillera de los Andes.",
          opciones: [
            { texto: "Verdadero", esCorrecta: true },
            { texto: "Falso", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Piso térmico",
        definicion:
          "Franja climática determinada por la altura sobre el nivel del mar que define la temperatura y la vegetación de un lugar.",
      },
      {
        termino: "Páramo",
        definicion:
          "Ecosistema de alta montaña tropical encargado de captar, almacenar y regular el agua que alimenta ríos y acueductos.",
      },
      {
        termino: "Biodiversidad",
        definicion:
          "Variedad de especies animales, vegetales, hongos, microorganismos y ecosistemas presentes en un territorio.",
      },
    ],
  },
  {
    id: "algebra-ecuaciones-lineales",
    titulo: "Álgebra básica: expresiones algebraicas y ecuaciones de primer grado",
    resumen:
      "Traduce situaciones cotidianas al lenguaje algebraico, reduce términos semejantes y resuelve ecuaciones lineales paso a paso comprobando el resultado.",
    area: "Matemáticas",
    grados: "8.° - 9.°",
    duracionMinutos: 50,
    colorBloque: "cian",
    iconoBloque: "datos",
    palabrasClave: [
      "algebra",
      "ecuaciones",
      "incognita",
      "variable",
      "terminos semejantes",
      "despejar x",
      "matematicas",
    ],
    lecciones: [
      {
        titulo: "Del lenguaje cotidiano al lenguaje algebraico",
        descripcion: "Variables, coeficientes y cómo traducir problemas reales a expresiones.",
        tipo: "TEXTO",
        contenido: `# Letras que representan cantidades desconocidas

En álgebra usamos letras como **$x$** o **$n$** para representar un valor que aún no conocemos o que puede cambiar.

| En palabras | En álgebra |
|---|---|
| Un número cualquiera | \`x\` |
| El doble de un número | \`2x\` |
| Un número aumentado en 5 | \`x + 5\` |
| El triple de un número menos 4 | \`3x - 4\` |

## Términos semejantes

Solo puedes sumar o restar términos que tengan **exactamente la misma parte literal**:
- \`4x + 3x = 7x\` (semejantes)
- \`5x + 2y\` (no se mezclan: son variables distintas)

::: pregunta ¿Cuál expresión representa "el doble de la edad de Ana más 3 años" si la edad de Ana es x?
- [ ] x + 2 + 3
- [x] 2x + 3
- [ ] x² + 3
> "El doble" multiplica la incógnita por 2 (2x) y "más 3" suma 3 unidades.
:::

::: dato La balanza equilibrada
Una ecuación funciona como una balanza de dos platillos: todo lo que sumes, restes, multipliques o dividas en un lado debes hacerlo también en el otro para mantener el equilibrio.
:::`,
      },
      {
        titulo: "Cómo resolver y comprobar una ecuación de primer grado",
        descripcion: "Método ordenado en tres pasos para despejar la incógnita sin errores de signo.",
        tipo: "TEXTO",
        contenido: `# Tres pasos para despejar cualquier ecuación lineal

Resolvamos juntos: **\`3x - 5 = 16\`**

1. **Aísla el término con \`x\`:** suma \`5\` en ambos lados → \`3x = 16 + 5\` → \`3x = 21\`.
2. **Despeja \`x\`:** divide ambos lados entre \`3\` → \`x = 21 / 3\` → **\`x = 7\`**.
3. **Comprueba en la ecuación original:** \`3(7) - 5 = 21 - 5 = 16\` ✓.

> Comprobar te toma cinco segundos y te garantiza al 100 % si tu respuesta es correcta antes de entregar.

::: intentalo Resuelve y verifica
Halla el valor de \`x\` en la ecuación \`4x + 6 = 30\` y escribe la comprobación sustituyendo el resultado en la ecuación inicial.
:::`,
      },
    ],
    actividad: {
      titulo: "Taller práctico: problemas cotidianos con ecuaciones",
      descripcion: "Plantea y resuelve tres situaciones reales usando ecuaciones lineales.",
      instrucciones:
        "Resuelve los siguientes problemas mostrando el planteamiento, el despeje paso a paso y la comprobación: 1) El doble de un número más 8 es igual a 26, ¿cuál es el número? 2) Tres entradas de cine más unas crispetas de $12.000 costaron $57.000, ¿cuánto costó cada entrada? 3) Inventa un problema propio que se resuelva con una ecuación de primer grado.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Expresiones y ecuaciones lineales",
      descripcion: "Verifica tu agilidad reduciendo términos y despejando x.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Cuál es la solución de la ecuación 2x + 4 = 18?",
          opciones: [
            { texto: "x = 7", esCorrecta: true },
            { texto: "x = 11", esCorrecta: false },
            { texto: "x = 6", esCorrecta: false },
          ],
        },
        {
          enunciado: "¿Cuál es el resultado de reducir 6x - 2x + 5?",
          opciones: [
            { texto: "4x + 5", esCorrecta: true },
            { texto: "9x", esCorrecta: false },
            { texto: "8x + 5", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Incógnita",
        definicion:
          "Valor desconocido dentro de una ecuación que se representa normalmente con una letra como x.",
      },
      {
        termino: "Términos semejantes",
        definicion:
          "Términos algebraicos que comparten las mismas variables elevadas a los mismos exponentes y pueden sumarse o restarse entre sí.",
      },
      {
        termino: "Ecuación lineal",
        definicion:
          "Igualdad algebraica en la que la incógnita aparece elevada únicamente a la potencia 1.",
      },
    ],
  },
  {
    id: "comprension-lectora-critica",
    titulo: "Comprensión lectora crítica: inferencias, argumentos y falacias",
    resumen:
      "Aprende a leer más allá de lo literal: distingue hechos de opiniones, identifica la tesis del autor y detecta argumentos débiles o engañosos.",
    area: "Lenguaje y Comunicación",
    grados: "8.° - 11.°",
    duracionMinutos: 45,
    colorBloque: "lima",
    iconoBloque: "idea",
    palabrasClave: [
      "comprension lectora",
      "lectura critica",
      "inferencia",
      "tesis",
      "argumentos",
      "falacias",
      "icfes",
    ],
    lecciones: [
      {
        titulo: "Tres niveles de lectura: literal, inferencial y crítica",
        descripcion: "Cómo pasar de repetir lo que dice el texto a evaluar su intención y validez.",
        tipo: "TEXTO",
        contenido: `# Leer bien es hacerle preguntas al texto

No toda lectura exige el mismo esfuerzo. En pruebas académicas y en la vida diaria combinamos tres niveles:

1. **Lectura literal:** identifica datos explícitos (*¿qué ocurrió?, ¿quién habla?, ¿cuándo?*).
2. **Lectura inferencial:** deduce información que no está escrita palabra por palabra, conectando pistas del contexto.
3. **Lectura crítica:** evalúa la intención del autor, la calidad de sus pruebas y distingue entre **hechos verificables** y **opiniones personales**.

> Una noticia confiable separa los datos comprobables de las interpretaciones y cita sus fuentes.

::: pregunta "El parque amaneció con charcos grandes y las hojas de los árboles goteando". Concluir que llovió durante la noche es un ejemplo de:
- [ ] Lectura literal
- [x] Inferencia
- [ ] Falacia
> El texto no dice explícitamente "llovió", pero las pistas (charcos y hojas goteando) permiten deducirlo de forma lógica.
:::

::: dato Clave para pruebas Saber
En preguntas de lectura crítica, desconfía de las opciones que exageran con palabras absolutas como *"siempre"*, *"nunca"* o *"todos"* si el texto no las respalda.
:::`,
      },
      {
        titulo: "Reconoce argumentos sólidos y falacias comunes",
        descripcion: "Tesis, evidencias y cómo detectar ataques personales o generalizaciones apresuradas.",
        tipo: "TEXTO",
        contenido: `# ¿Qué sostiene realmente una opinión?

Todo texto argumentativo defiende una **tesis** (postura principal) apoyada en **razones y evidencias** (datos, ejemplos o estudios). En cambio, una **falacia** parece convincente a primera vista pero falla en su lógica:

- **Ataque personal (ad hominem):** descalificar a quien habla en vez de responder a su argumento.
- **Generalización apresurada:** sacar una regla sobre todo un grupo a partir de uno o dos casos aislados.
- **Falsa causa:** asumir que porque un hecho ocurrió después de otro, el primero causó al segundo.

::: intentalo Detecta el fallo lógico
Lee esta frase: *"Mi primo probó ese curso dos días y no le gustó, así que estudiar programación no sirve para nadie"*. Identifica qué falacia comete y explica cómo plantearías un argumento serio.
:::`,
      },
    ],
    actividad: {
      titulo: "Análisis crítico de una columna o noticia actual",
      descripcion: "Identifica tesis, dos hechos verificables, una opinión y una inferencia.",
      instrucciones:
        "Elige una noticia breve o columna de opinión (de un periódico escolar o nacional) y responde: 1) ¿Cuál es la tesis o idea central del autor?, 2) copia dos hechos verificables y dos opiniones presentes en el texto, 3) escribe una inferencia que se desprenda del texto y 4) valora si las fuentes citadas son suficientes.",
      puntajeMaximo: 100,
    },
    quiz: {
      titulo: "Evaluación: Lectura crítica y argumentos",
      descripcion: "Comprueba tu habilidad para distinguir hechos, inferencias y falacias.",
      intentosMaximos: 2,
      preguntas: [
        {
          enunciado: "¿Cuál de las siguientes afirmaciones corresponde a un hecho verificable y no a una opinión?",
          opciones: [
            {
              texto: "La biblioteca del colegio abrió el lunes a las 7:00 a. m. y prestó 42 libros",
              esCorrecta: true,
            },
            { texto: "Las novelas de misterio son siempre más aburridas que los cómics", esCorrecta: false },
            { texto: "Este año el festival escolar será el mejor de la historia", esCorrecta: false },
          ],
        },
        {
          enunciado: "Responder a un debate insultando a la persona en vez de refutar sus razones es una falacia ad hominem.",
          opciones: [
            { texto: "Verdadero", esCorrecta: true },
            { texto: "Falso", esCorrecta: false },
          ],
        },
      ],
    },
    glosario: [
      {
        termino: "Inferencia",
        definicion:
          "Conclusión lógica que el lector deduce a partir de las pistas implícitas del texto y sus conocimientos previos.",
      },
      {
        termino: "Tesis",
        definicion:
          "Idea o postura central que un autor defiende y busca sustentar a lo largo de un texto argumentativo.",
      },
      {
        termino: "Falacia",
        definicion:
          "Razonamiento que parece válido o persuasivo a primera vista, pero contiene un error lógico que invalida la conclusión.",
      },
    ],
  },
];
