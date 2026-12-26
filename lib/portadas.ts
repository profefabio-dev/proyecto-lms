/**
 * La biblioteca de portadas de curso (US58 -> US59 -> US65, 23/12/2026).
 *
 * **Generado por `scripts/generar-portadas.py`. No editar a mano:** ese
 * script dibuja los SVG de `public/portadas/` y escribe este archivo desde
 * la misma lista, para que no existan dos catálogos que se desincronicen.
 * Para agregar un tema se agrega su motivo y su fila allá, y se vuelve a
 * correr.
 *
 * **US65 (23/12/2026) — Rediseño juvenil «Pop Educativo» y ampliación a 116.**
 * Se reemplazaron las 60 portadas oscuras por escenas ilustradas luminosas
 * con 20 micro-paletas vibrantes pensadas para estudiantes de 10 a 18 años,
 * cumpliendo la regla de `DESIGN.md` ("el color lo ponen las portadas de los
 * cursos, no la interfaz") y ampliando la cobertura de 60 a 116 temas en 10
 * áreas escolares. Se conservan intactos los 60 IDs previos para mantener
 * compatibilidad total con los cursos existentes.
 *
 * El docente que no quede a gusto sigue teniendo la subida de su propia
 * imagen, que ya existía desde US07.
 */

export type Portada = {
  id: string;
  nombre: string;
  /** El área del colegio, para agrupar la galería. */
  area: string;
  /** Palabras del título que hacen que esta portada se preseleccione. */
  claves: readonly string[];
};

/** La carpeta pública donde viven los archivos. */
export const RUTA_PORTADAS = "/portadas";

/** La que se usa cuando ninguna palabra del título coincide con nada. */
export const PORTADA_POR_OMISION = "general";

export const PORTADAS: readonly Portada[] = [
  { id: "programacion", nombre: "Programación", area: "Tecnología e Informática", claves: ["programacion", "programar", "codigo", "javascript", "algoritmo", "software"] },
  { id: "pensamiento-computacional", nombre: "Pensamiento computacional", area: "Tecnología e Informática", claves: ["pensamiento computacional", "logica", "diagrama", "flujo", "problemas"] },
  { id: "robotica", nombre: "Robótica", area: "Tecnología e Informática", claves: ["robotica", "robot", "sensor", "motor paso a paso", "mbot"] },
  { id: "datos", nombre: "Datos y hojas de cálculo", area: "Tecnología e Informática", claves: ["datos", "hojas de calculo", "hoja de calculo", "excel", "tabla", "grafico"] },
  { id: "inteligencia-artificial", nombre: "Inteligencia artificial", area: "Tecnología e Informática", claves: ["inteligencia artificial", "ia", "machine learning", "chatbot", "modelo"] },
  { id: "redes", nombre: "Redes e internet", area: "Tecnología e Informática", claves: ["redes", "internet", "red", "servidor", "wifi", "conectividad"] },
  { id: "ofimatica", nombre: "Ofimática", area: "Tecnología e Informática", claves: ["ofimatica", "word", "documento", "presentacion", "powerpoint", "office"] },
  { id: "hardware", nombre: "Hardware y mantenimiento", area: "Tecnología e Informática", claves: ["hardware", "mantenimiento", "computador", "partes", "ensamble"] },
  { id: "diseno-digital", nombre: "Diseño y creación digital", area: "Tecnología e Informática", claves: ["diseno", "creacion digital", "imagen", "video", "edicion", "multimedia", "foto"] },
  { id: "informatica-general", nombre: "Informática general", area: "Tecnología e Informática", claves: ["informatica", "tecnologia", "computacion", "tic"] },
  { id: "ciberseguridad", nombre: "Ciberseguridad", area: "Tecnología e Informática", claves: ["ciberseguridad", "seguridad en internet", "seguridad informatica", "seguridad digital", "hacker", "contrasena", "privacidad", "antivirus"] },
  { id: "bases-de-datos", nombre: "Bases de datos", area: "Tecnología e Informática", claves: ["base de datos", "bases de datos", "sql", "mysql", "consultas sql"] },
  { id: "videojuegos", nombre: "Videojuegos", area: "Tecnología e Informática", claves: ["videojuego", "videojuegos", "gamificacion", "unity", "godot"] },
  { id: "modelado-3d", nombre: "Modelado e impresión 3D", area: "Tecnología e Informática", claves: ["modelado 3d", "impresion 3d", "modelado", "tinkercad", "blender", "3d"] },
  { id: "desarrollo-web", nombre: "Desarrollo web", area: "Tecnología e Informática", claves: ["desarrollo web", "pagina web", "paginas web", "html", "css", "react", "frontend"] },
  { id: "python", nombre: "Python", area: "Tecnología e Informática", claves: ["python", "django", "fastapi", "script python"] },
  { id: "scratch-bloques", nombre: "Scratch y bloques", area: "Tecnología e Informática", claves: ["scratch", "bloques", "makecode", "code.org", "programacion por bloques"] },
  { id: "apps-moviles", nombre: "Apps móviles", area: "Tecnología e Informática", claves: ["apps moviles", "app movil", "aplicaciones moviles", "android", "flutter", "celular"] },
  { id: "iot", nombre: "Internet de las cosas (IoT)", area: "Tecnología e Informática", claves: ["iot", "internet de las cosas", "domotica", "esp32", "sensores inteligentes"] },
  { id: "ciudadania-digital", nombre: "Ciudadanía digital", area: "Tecnología e Informática", claves: ["ciudadania digital", "redes sociales", "huella digital", "netiqueta", "ciberconvivencia"] },
  { id: "ciencias-naturales", nombre: "Ciencias naturales", area: "Ciencias", claves: ["ciencias naturales", "naturales", "ecosistema", "ser vivo"] },
  { id: "biologia", nombre: "Biología", area: "Ciencias", claves: ["biologia", "celula", "genetica", "adn"] },
  { id: "quimica", nombre: "Química", area: "Ciencias", claves: ["quimica", "elemento", "reaccion", "laboratorio", "tabla periodica"] },
  { id: "fisica", nombre: "Física", area: "Ciencias", claves: ["fisica", "movimiento", "energia", "fuerza", "atomo", "optica"] },
  { id: "astronomia", nombre: "Astronomía", area: "Ciencias", claves: ["astronomia", "universo", "planeta", "espacio", "sistema solar"] },
  { id: "medio-ambiente", nombre: "Medio ambiente", area: "Ciencias", claves: ["medio ambiente", "ambiental", "reciclaje", "sostenible", "clima", "ecologia"] },
  { id: "investigacion", nombre: "Investigación científica", area: "Ciencias", claves: ["investigacion", "metodo cientifico", "proyecto de investigacion", "indagacion"] },
  { id: "cuerpo-humano", nombre: "Cuerpo humano y anatomía", area: "Ciencias", claves: ["cuerpo humano", "anatomia", "sistema digestivo", "sistema circulatorio", "organos"] },
  { id: "botanica", nombre: "Botánica y plantas", area: "Ciencias", claves: ["botanica", "plantas", "flora", "fotosintesis", "jardin botanico"] },
  { id: "zoologia", nombre: "Zoología y fauna", area: "Ciencias", claves: ["zoologia", "fauna", "animales", "biodiversidad", "vida silvestre"] },
  { id: "geologia", nombre: "Geología y Tierra", area: "Ciencias", claves: ["geologia", "volcan", "volcanes", "rocas", "minerales", "planeta tierra"] },
  { id: "oceanografia", nombre: "Oceanografía y agua", area: "Ciencias", claves: ["oceanografia", "oceano", "mar", "vida marina", "agua", "hidrologia"] },
  { id: "energias-renovables", nombre: "Energías renovables", area: "Ciencias", claves: ["energias renovables", "energia solar", "energia eolica", "panel solar", "energia limpia"] },
  { id: "laboratorio-experimental", nombre: "Laboratorio experimental", area: "Ciencias", claves: ["laboratorio experimental", "experimentos", "microscopio", "practicas de laboratorio"] },
  { id: "matematicas", nombre: "Matemáticas", area: "Matemáticas", claves: ["matematica", "matematicas", "numero"] },
  { id: "geometria", nombre: "Geometría", area: "Matemáticas", claves: ["geometria", "angulo", "figura", "triangulo"] },
  { id: "estadistica", nombre: "Estadística y probabilidad", area: "Matemáticas", claves: ["estadistica", "probabilidad", "muestra", "promedio", "grafica"] },
  { id: "aritmetica", nombre: "Aritmética y números", area: "Matemáticas", claves: ["aritmetica", "fracciones", "decimales", "operaciones basicas", "multiplicacion"] },
  { id: "algebra", nombre: "Álgebra", area: "Matemáticas", claves: ["algebra", "ecuacion", "ecuaciones", "polinomio", "factorizacion"] },
  { id: "trigonometria", nombre: "Trigonometría", area: "Matemáticas", claves: ["trigonometria", "seno", "coseno", "razones trigonometricas"] },
  { id: "calculo", nombre: "Cálculo", area: "Matemáticas", claves: ["calculo", "derivada", "integral", "limites", "funciones"] },
  { id: "logica-acertijos", nombre: "Lógica y acertijos", area: "Matemáticas", claves: ["acertijos", "acertijo", "razonamiento logico", "rompecabezas", "juegos mentales"] },
  { id: "olimpiadas-matematicas", nombre: "Olimpiadas matemáticas", area: "Matemáticas", claves: ["olimpiadas matematicas", "olimpiada matematica", "retos matematicos", "competencia matematica"] },
  { id: "electronica", nombre: "Electrónica y circuitos", area: "Técnica y Oficios", claves: ["electronica", "circuito", "arduino", "protoboard"] },
  { id: "mecanica", nombre: "Mecánica", area: "Técnica y Oficios", claves: ["mecanica", "motor", "automotriz", "taller mecanico"] },
  { id: "dibujo-tecnico", nombre: "Dibujo técnico", area: "Técnica y Oficios", claves: ["dibujo tecnico", "planos", "isometrico", "acotado", "escuadra"] },
  { id: "agropecuaria", nombre: "Agropecuaria y huerta", area: "Técnica y Oficios", claves: ["agropecuaria", "agricultura", "huerta", "cultivo", "granja", "agro"] },
  { id: "electricidad", nombre: "Electricidad", area: "Técnica y Oficios", claves: ["electricidad", "instalaciones electricas", "voltaje", "corriente electrica"] },
  { id: "carpinteria-maker", nombre: "Carpintería y taller maker", area: "Técnica y Oficios", claves: ["carpinteria", "madera", "ebanisteria", "taller maker", "bricolaje"] },
  { id: "gastronomia", nombre: "Gastronomía y cocina", area: "Técnica y Oficios", claves: ["gastronomia", "cocina", "culinaria", "reposteria", "panaderia"] },
  { id: "contabilidad", nombre: "Contabilidad", area: "Técnica y Oficios", claves: ["contabilidad", "contable", "balance", "presupuesto", "impuestos"] },
  { id: "gestion-empresarial", nombre: "Gestión empresarial", area: "Técnica y Oficios", claves: ["gestion empresarial", "administracion", "mercadeo", "marketing", "logistica"] },
  { id: "diseno-industrial", nombre: "Diseño industrial y prototipos", area: "Técnica y Oficios", claves: ["diseno industrial", "prototipos", "prototipado", "fabricacion digital", "cad"] },
  { id: "ciencias-sociales", nombre: "Ciencias sociales", area: "Sociales y Humanidades", claves: ["ciencias sociales", "sociales", "sociedad", "cultura", "poblacion"] },
  { id: "historia", nombre: "Historia universal", area: "Sociales y Humanidades", claves: ["historia", "historica", "historia universal", "epoca", "siglo"] },
  { id: "geografia", nombre: "Geografía", area: "Sociales y Humanidades", claves: ["geografia", "mapa", "relieve", "territorio", "region", "continente"] },
  { id: "ciencias-politicas", nombre: "Ciencias políticas", area: "Sociales y Humanidades", claves: ["politica", "politicas", "constitucion", "democracia", "estado", "civica"] },
  { id: "ciencias-economicas", nombre: "Ciencias económicas", area: "Sociales y Humanidades", claves: ["economia", "economicas", "mercado", "dinero"] },
  { id: "emprendimiento", nombre: "Emprendimiento", area: "Sociales y Humanidades", claves: ["emprendimiento", "emprender", "negocio", "empresa", "proyecto productivo"] },
  { id: "catedra-afrocolombiana", nombre: "Cátedra afrocolombiana", area: "Sociales y Humanidades", claves: ["afrocolombiana", "estudios afrocolombianos", "afrocolombianidad", "etnoeducacion", "afro"] },
  { id: "historia-colombia", nombre: "Historia de Colombia", area: "Sociales y Humanidades", claves: ["historia de colombia", "independencia", "colonia", "colombia", "patria"] },
  { id: "prehistoria-arqueologia", nombre: "Prehistoria y arqueología", area: "Sociales y Humanidades", claves: ["prehistoria", "arqueologia", "dinosaurios", "fosiles", "civilizaciones antiguas"] },
  { id: "culturas-indigenas", nombre: "Culturas indígenas y patrimonio", area: "Sociales y Humanidades", claves: ["indigenas", "culturas indigenas", "pueblos originarios", "patrimonio", "ancestral"] },
  { id: "derechos-humanos", nombre: "Derechos humanos", area: "Sociales y Humanidades", claves: ["derechos humanos", "derechos", "igualdad", "inclusion social", "justicia"] },
  { id: "finanzas-juveniles", nombre: "Finanzas personales", area: "Sociales y Humanidades", claves: ["finanzas", "finanzas personales", "ahorro", "educacion financiera", "inversion"] },
  { id: "liderazgo-escolar", nombre: "Liderazgo y gobierno escolar", area: "Sociales y Humanidades", claves: ["liderazgo", "gobierno escolar", "personeria", "consejo estudiantil", "representante"] },
  { id: "filosofia", nombre: "Filosofía", area: "Ética, Filosofía y Bienestar", claves: ["filosofia", "pensamiento", "logica filosofica", "etica filosofica"] },
  { id: "etica-valores", nombre: "Ética y valores", area: "Ética, Filosofía y Bienestar", claves: ["etica", "valores", "moral", "ciudadania"] },
  { id: "religion", nombre: "Religión y espiritualidad", area: "Ética, Filosofía y Bienestar", claves: ["religion", "religiosa", "espiritual", "fe", "biblia"] },
  { id: "catedra-de-paz", nombre: "Cátedra de la paz", area: "Ética, Filosofía y Bienestar", claves: ["catedra de la paz", "paz", "convivencia escolar", "conflicto"] },
  { id: "proyecto-de-vida", nombre: "Proyecto de vida", area: "Ética, Filosofía y Bienestar", claves: ["proyecto de vida", "metas", "vocacional"] },
  { id: "orientacion-escolar", nombre: "Orientación escolar", area: "Ética, Filosofía y Bienestar", claves: ["orientacion escolar", "psicoorientacion", "acompanamiento"] },
  { id: "educacion-socioemocional", nombre: "Educación socioemocional", area: "Ética, Filosofía y Bienestar", claves: ["socioemocional", "emociones", "inteligencia emocional", "salud mental", "autoestima"] },
  { id: "convivencia-empatia", nombre: "Convivencia y empatía", area: "Ética, Filosofía y Bienestar", claves: ["convivencia", "empatia", "respeto", "mediacion escolar", "antibullying"] },
  { id: "escuela-familias", nombre: "Escuela de familias", area: "Ética, Filosofía y Bienestar", claves: ["escuela de padres", "escuela de familias", "familia", "familias", "crianza"] },
  { id: "habitos-estudio", nombre: "Hábitos y técnicas de estudio", area: "Ética, Filosofía y Bienestar", claves: ["habitos de estudio", "tecnicas de estudio", "metodos de estudio", "organizacion escolar", "concentracion"] },
  { id: "castellano", nombre: "Castellano", area: "Lenguaje", claves: ["castellano", "espanol", "lengua", "escritura"] },
  { id: "literatura", nombre: "Literatura", area: "Lenguaje", claves: ["literatura", "novela", "poesia", "cuento", "autor"] },
  { id: "lectura", nombre: "Plan lector", area: "Lenguaje", claves: ["lectura", "plan lector", "comprension lectora", "leer", "libro"] },
  { id: "ingles", nombre: "Inglés", area: "Lenguaje", claves: ["ingles", "english", "idioma", "bilingue"] },
  { id: "comunicacion", nombre: "Comunicación y medios", area: "Lenguaje", claves: ["comunicacion", "medios", "radio"] },
  { id: "escritura-creativa", nombre: "Escritura creativa", area: "Lenguaje", claves: ["escritura creativa", "taller de escritura", "relatos", "narrativa", "cuentos"] },
  { id: "comic-novela-grafica", nombre: "Cómic y novela gráfica", area: "Lenguaje", claves: ["comic", "novela grafica", "historieta", "manga", "vinetas"] },
  { id: "oratoria-debate", nombre: "Oratoria y debate", area: "Lenguaje", claves: ["oratoria", "debate", "argumentacion", "hablar en publico", "discurso"] },
  { id: "periodismo-podcast", nombre: "Periodismo y podcast", area: "Lenguaje", claves: ["periodismo", "periodico", "podcast", "emisora escolar", "locucion"] },
  { id: "frances-idiomas", nombre: "Francés y otros idiomas", area: "Lenguaje", claves: ["frances", "aleman", "portugues", "italiano", "idiomas"] },
  { id: "lengua-de-senas", nombre: "Lengua de señas", area: "Lenguaje", claves: ["lengua de senas", "senas", "lsc", "inclusion comunicativa"] },
  { id: "ortografia-gramatica", nombre: "Ortografía y gramática", area: "Lenguaje", claves: ["ortografia", "gramatica", "redaccion", "puntuacion", "sintaxis"] },
  { id: "artistica", nombre: "Educación artística", area: "Arte y Expresión", claves: ["educacion artistica", "artistica", "arte", "dibujo", "pintura", "plastica", "manualidad"] },
  { id: "musica", nombre: "Música", area: "Arte y Expresión", claves: ["musica", "instrumento", "canto", "ritmo", "banda"] },
  { id: "teatro", nombre: "Teatro", area: "Arte y Expresión", claves: ["teatro", "dramatico", "actuacion", "obra"] },
  { id: "danza", nombre: "Danza y folclor", area: "Arte y Expresión", claves: ["danza", "baile", "coreografia", "folclor"] },
  { id: "fotografia", nombre: "Fotografía", area: "Arte y Expresión", claves: ["fotografia", "camara", "fotografico", "retrato"] },
  { id: "cine", nombre: "Cine y audiovisual", area: "Arte y Expresión", claves: ["cine", "audiovisual", "cortometraje", "pelicula"] },
  { id: "dibujo-ilustracion", nombre: "Dibujo e ilustración", area: "Arte y Expresión", claves: ["ilustracion", "dibujo artistico", "boceto", "caricatura", "lapices"] },
  { id: "escultura-ceramica", nombre: "Escultura y cerámica", area: "Arte y Expresión", claves: ["escultura", "ceramica", "arcilla", "plastilina", "barro"] },
  { id: "produccion-musical", nombre: "Producción musical", area: "Arte y Expresión", claves: ["produccion musical", "beats", "mezcla de audio", "sonido", "sintetizador"] },
  { id: "animacion", nombre: "Animación y stop-motion", area: "Arte y Expresión", claves: ["animacion", "stop motion", "stop-motion", "dibujos animados", "motion graphics"] },
  { id: "origami-manualidades", nombre: "Origami y manualidades", area: "Arte y Expresión", claves: ["origami", "manualidades", "papiroflexia", "papeleria creativa", "artesanias"] },
  { id: "educacion-fisica", nombre: "Educación física", area: "Deporte y Salud", claves: ["educacion fisica", "fisica y deporte", "ejercicio", "cuerpo", "salud"] },
  { id: "deportes", nombre: "Deportes", area: "Deporte y Salud", claves: ["deporte", "deportes", "torneo"] },
  { id: "salud-nutricion", nombre: "Salud y nutrición", area: "Deporte y Salud", claves: ["nutricion", "alimentacion", "salud y nutricion", "habitos saludables"] },
  { id: "primeros-auxilios", nombre: "Primeros auxilios", area: "Deporte y Salud", claves: ["primeros auxilios", "botiquin", "emergencia", "rcp"] },
  { id: "futbol", nombre: "Fútbol", area: "Deporte y Salud", claves: ["futbol", "microfutbol", "futsal", "balompie"] },
  { id: "baloncesto-voleibol", nombre: "Baloncesto y voleibol", area: "Deporte y Salud", claves: ["baloncesto", "basquet", "voleibol", "voley"] },
  { id: "atletismo", nombre: "Atletismo y entrenamiento", area: "Deporte y Salud", claves: ["atletismo", "carrera", "velocidad", "entrenamiento fisico", "maraton"] },
  { id: "yoga-movilidad", nombre: "Yoga y movilidad", area: "Deporte y Salud", claves: ["yoga", "estiramiento", "mindfulness", "relajacion", "movilidad"] },
  { id: "proyecto", nombre: "Proyecto de aula", area: "Clubes, Retos y General", claves: ["proyecto", "taller", "integrador"] },
  { id: "pruebas-saber", nombre: "Pruebas Saber", area: "Clubes, Retos y General", claves: ["pruebas saber", "icfes", "saber 11", "simulacro", "preicfes"] },
  { id: "ajedrez", nombre: "Ajedrez", area: "Clubes, Retos y General", claves: ["ajedrez", "estrategia"] },
  { id: "general", nombre: "General", area: "Clubes, Retos y General", claves: [] },
  { id: "retos-steam", nombre: "Retos STEAM", area: "Clubes, Retos y General", claves: ["steam", "stem", "retos steam", "feria de ciencia", "innovacion escolar"] },
  { id: "club-ciencias", nombre: "Club de ciencias", area: "Clubes, Retos y General", claves: ["club de ciencias", "semillero cientifico", "semillero de investigacion", "cientificos"] },
  { id: "club-lectura", nombre: "Club de lectura", area: "Clubes, Retos y General", claves: ["club de lectura", "circulo de lectura", "tertulia literaria", "biblioteca escolar"] },
  { id: "robotica-competitiva", nombre: "Robótica competitiva", area: "Clubes, Retos y General", claves: ["robotica competitiva", "competencia robotica", "torneo robotica", "sumobot", "seguidor de linea"] },
  { id: "trabajo-en-equipo", nombre: "Trabajo en equipo", area: "Clubes, Retos y General", claves: ["trabajo en equipo", "colaboracion", "aprendizaje colaborativo", "habilidades blandas"] },
];

export const AREAS_DE_PORTADA: readonly string[] = [
  "Tecnología e Informática",
  "Ciencias",
  "Matemáticas",
  "Técnica y Oficios",
  "Sociales y Humanidades",
  "Ética, Filosofía y Bienestar",
  "Lenguaje",
  "Arte y Expresión",
  "Deporte y Salud",
  "Clubes, Retos y General",
];

export function rutaDePortada(id: string): string {
  return `${RUTA_PORTADAS}/${id}.svg`;
}

export function portadaPorId(id: string): Portada | undefined {
  return PORTADAS.find((p) => p.id === id);
}

/**
 * Si un valor guardado en `Courses.imagen` es una portada de la biblioteca.
 * Lo que sube el docente va a Storage y tiene una URL completa; lo de la
 * biblioteca es una ruta relativa dentro del sitio. Nunca se confunden.
 */
export function esPortadaDeBiblioteca(valor: string | null | undefined): boolean {
  if (typeof valor !== "string") return false;
  const id = valor.startsWith(`${RUTA_PORTADAS}/`) ? valor.slice(RUTA_PORTADAS.length + 1, -4) : valor;
  return PORTADAS.some((p) => p.id === id);
}

/**
 * Quita acentos y pasa a minúsculas para comparar y buscar.
 *
 * La **ñ** se convierte en **n**, igual que al comparar términos del
 * glosario (`terminoParaComparar` en `lib/glosario.ts`): las palabras clave
 * están escritas sin acentos, así que "Diseño" tiene que coincidir con
 * "diseno". La regla de la plataforma es que **buscar y comparar pliegan la
 * ñ; guardar y ordenar la respetan** — por eso la letra del índice del
 * glosario sí distingue la Ñ.
 */
export function normalizarTextoPortada(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * La portada que se propone para un título. Gana la palabra clave **más
 * larga** que aparezca: así "hoja de calculo" le gana a "calculo", y
 * "ciencias sociales" le gana a "ciencias". Si no coincide ninguna, se
 * devuelve la general — nunca `null`, porque un curso sin portada es
 * exactamente lo que esta historia vino a quitar.
 */
export function sugerirPortada(titulo: string, descripcion = ""): string {
  const texto = normalizarTextoPortada(`${titulo} ${descripcion}`);
  let mejor = PORTADA_POR_OMISION;
  let largo = 0;

  for (const portada of PORTADAS) {
    for (const clave of portada.claves) {
      if (clave.length > largo && texto.includes(clave)) {
        mejor = portada.id;
        largo = clave.length;
      }
    }
  }

  return mejor;
}
