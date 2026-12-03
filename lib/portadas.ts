/**
 * La biblioteca de portadas de curso (01/12/2026).
 *
 * **Generado por `scripts/generar-portadas.py`. No editar a mano:** ese
 * script dibuja los SVG de `public/portadas/` y escribe este archivo desde
 * la misma lista, para que no existan dos catálogos que se desincronicen.
 * Para agregar un tema se agrega su motivo y su fila allá, y se vuelve a
 * correr.
 *
 * **Por qué SVG propios y no fotos ni imágenes generadas.** El docente pidió
 * una biblioteca grande que cubriera todas las áreas del colegio, no solo
 * tecnología. Dibujadas comparten lienzo, luz y lenguaje, así que 60
 * portadas distintas se ven de la misma familia — que es justo lo que hace
 * que una plataforma parezca un producto y no una carpeta compartida. Pesan
 * 171 KB **las 60 juntas**, se sirven por el CDN sin pasar por Storage, y no
 * dependen de ninguna clave ni de ningún servicio externo. El 02/12/2026 se
 * pasó de 43 a 60 con los temas que faltaban para un colegio colombiano:
 * la media técnica, el bienestar escolar y las pruebas Saber.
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
  { id: "programacion", nombre: "Programación", area: "Tecnología e Informática", claves: ["programacion", "programar", "codigo", "python", "javascript", "algoritmo", "software", "scratch"] },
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
  { id: "ciencias-naturales", nombre: "Ciencias naturales", area: "Ciencias", claves: ["ciencias naturales", "naturales", "ecosistema", "ser vivo"] },
  { id: "biologia", nombre: "Biología", area: "Ciencias", claves: ["biologia", "celula", "genetica", "adn", "cuerpo humano", "anatomia"] },
  { id: "quimica", nombre: "Química", area: "Ciencias", claves: ["quimica", "elemento", "reaccion", "laboratorio", "tabla periodica"] },
  { id: "fisica", nombre: "Física", area: "Ciencias", claves: ["fisica", "movimiento", "energia", "fuerza", "atomo", "optica"] },
  { id: "astronomia", nombre: "Astronomía", area: "Ciencias", claves: ["astronomia", "universo", "planeta", "espacio", "sistema solar"] },
  { id: "medio-ambiente", nombre: "Medio ambiente", area: "Ciencias", claves: ["medio ambiente", "ambiental", "reciclaje", "sostenible", "clima", "ecologia"] },
  { id: "investigacion", nombre: "Investigación", area: "Ciencias", claves: ["investigacion", "metodo cientifico", "proyecto de investigacion", "indagacion"] },
  { id: "matematicas", nombre: "Matemáticas", area: "Matemáticas", claves: ["matematica", "matematicas", "aritmetica", "algebra", "numero", "calculo"] },
  { id: "geometria", nombre: "Geometría", area: "Matemáticas", claves: ["geometria", "trigonometria", "angulo", "figura", "triangulo"] },
  { id: "estadistica", nombre: "Estadística y probabilidad", area: "Matemáticas", claves: ["estadistica", "probabilidad", "muestra", "promedio", "grafica"] },
  { id: "electronica", nombre: "Electrónica y circuitos", area: "Técnica y Oficios", claves: ["electronica", "circuito", "arduino", "protoboard", "electricidad"] },
  { id: "mecanica", nombre: "Mecánica", area: "Técnica y Oficios", claves: ["mecanica", "motor", "automotriz", "taller mecanico"] },
  { id: "dibujo-tecnico", nombre: "Dibujo técnico", area: "Técnica y Oficios", claves: ["dibujo tecnico", "planos", "isometrico", "acotado", "escuadra"] },
  { id: "agropecuaria", nombre: "Agropecuaria", area: "Técnica y Oficios", claves: ["agropecuaria", "agricultura", "huerta", "cultivo", "granja", "agro"] },
  { id: "ciencias-sociales", nombre: "Ciencias sociales", area: "Sociales y Humanidades", claves: ["ciencias sociales", "sociales", "sociedad", "cultura", "poblacion"] },
  { id: "historia", nombre: "Historia", area: "Sociales y Humanidades", claves: ["historia", "historica", "epoca", "colonia", "independencia", "siglo"] },
  { id: "geografia", nombre: "Geografía", area: "Sociales y Humanidades", claves: ["geografia", "mapa", "relieve", "territorio", "region", "continente"] },
  { id: "ciencias-politicas", nombre: "Ciencias políticas", area: "Sociales y Humanidades", claves: ["politica", "politicas", "constitucion", "democracia", "estado", "civica"] },
  { id: "ciencias-economicas", nombre: "Ciencias económicas", area: "Sociales y Humanidades", claves: ["economia", "economicas", "finanzas", "mercado", "dinero", "contabilidad"] },
  { id: "emprendimiento", nombre: "Emprendimiento", area: "Sociales y Humanidades", claves: ["emprendimiento", "emprender", "negocio", "empresa", "proyecto productivo"] },
  { id: "catedra-afrocolombiana", nombre: "Cátedra afrocolombiana", area: "Sociales y Humanidades", claves: ["afrocolombiana", "estudios afrocolombianos", "afrocolombianidad", "etnoeducacion", "afro"] },
  { id: "filosofia", nombre: "Filosofía", area: "Ética, Filosofía y Religión", claves: ["filosofia", "pensamiento", "logica filosofica", "etica filosofica"] },
  { id: "etica-valores", nombre: "Ética y valores", area: "Ética, Filosofía y Religión", claves: ["etica", "valores", "convivencia", "moral", "ciudadania"] },
  { id: "religion", nombre: "Religión", area: "Ética, Filosofía y Religión", claves: ["religion", "religiosa", "espiritual", "fe", "biblia"] },
  { id: "catedra-de-paz", nombre: "Cátedra de la paz", area: "Ética, Filosofía y Religión", claves: ["catedra de la paz", "paz", "convivencia escolar", "derechos humanos", "conflicto"] },
  { id: "proyecto-de-vida", nombre: "Proyecto de vida", area: "Ética, Filosofía y Religión", claves: ["proyecto de vida", "metas", "vocacional"] },
  { id: "orientacion-escolar", nombre: "Orientación escolar", area: "Ética, Filosofía y Religión", claves: ["orientacion escolar", "psicoorientacion", "escuela de padres", "acompanamiento"] },
  { id: "castellano", nombre: "Castellano", area: "Lenguaje", claves: ["castellano", "espanol", "lengua", "gramatica", "ortografia", "escritura"] },
  { id: "literatura", nombre: "Literatura", area: "Lenguaje", claves: ["literatura", "novela", "poesia", "cuento", "autor"] },
  { id: "lectura", nombre: "Plan lector", area: "Lenguaje", claves: ["lectura", "plan lector", "comprension lectora", "leer", "libro"] },
  { id: "ingles", nombre: "Inglés", area: "Lenguaje", claves: ["ingles", "english", "idioma", "bilingue", "frances"] },
  { id: "comunicacion", nombre: "Comunicación y medios", area: "Lenguaje", claves: ["comunicacion", "medios", "periodico", "radio", "oratoria", "debate"] },
  { id: "artistica", nombre: "Educación artística", area: "Arte y Cuerpo", claves: ["artistica", "arte", "dibujo", "pintura", "plastica", "manualidad"] },
  { id: "musica", nombre: "Música", area: "Arte y Cuerpo", claves: ["musica", "instrumento", "canto", "ritmo", "banda"] },
  { id: "teatro", nombre: "Teatro", area: "Arte y Cuerpo", claves: ["teatro", "dramatico", "actuacion", "obra"] },
  { id: "danza", nombre: "Danza", area: "Arte y Cuerpo", claves: ["danza", "baile", "coreografia", "folclor"] },
  { id: "educacion-fisica", nombre: "Educación física", area: "Arte y Cuerpo", claves: ["educacion fisica", "fisica y deporte", "ejercicio", "cuerpo", "salud"] },
  { id: "deportes", nombre: "Deportes", area: "Arte y Cuerpo", claves: ["deporte", "deportes", "futbol", "baloncesto", "atletismo", "torneo"] },
  { id: "fotografia", nombre: "Fotografía", area: "Arte y Cuerpo", claves: ["fotografia", "camara", "fotografico", "retrato"] },
  { id: "cine", nombre: "Cine y audiovisual", area: "Arte y Cuerpo", claves: ["cine", "audiovisual", "cortometraje", "pelicula", "animacion"] },
  { id: "salud-nutricion", nombre: "Salud y nutrición", area: "Arte y Cuerpo", claves: ["nutricion", "alimentacion", "salud y nutricion", "habitos saludables"] },
  { id: "primeros-auxilios", nombre: "Primeros auxilios", area: "Arte y Cuerpo", claves: ["primeros auxilios", "botiquin", "emergencia", "rcp"] },
  { id: "proyecto", nombre: "Proyecto de aula", area: "General", claves: ["proyecto", "taller", "integrador"] },
  { id: "pruebas-saber", nombre: "Pruebas Saber", area: "General", claves: ["pruebas saber", "icfes", "saber 11", "simulacro", "preicfes"] },
  { id: "ajedrez", nombre: "Ajedrez", area: "General", claves: ["ajedrez", "estrategia"] },
  { id: "general", nombre: "General", area: "General", claves: [] },
];

export const AREAS_DE_PORTADA: readonly string[] = [
  "Tecnología e Informática",
  "Ciencias",
  "Matemáticas",
  "Técnica y Oficios",
  "Sociales y Humanidades",
  "Ética, Filosofía y Religión",
  "Lenguaje",
  "Arte y Cuerpo",
  "General",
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
 * Quita acentos y pasa a minúsculas para comparar.
 *
 * La **ñ** se convierte en **n**, igual que al comparar términos del
 * glosario (`terminoParaComparar` en `lib/glosario.ts`): las palabras clave
 * están escritas sin acentos, así que "Diseño" tiene que coincidir con
 * "diseno". La regla de la plataforma es que **buscar y comparar pliegan la
 * ñ; guardar y ordenar la respetan** — por eso la letra del índice del
 * glosario sí distingue la Ñ.
 */
function normalizar(texto: string): string {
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
  const texto = normalizar(`${titulo} ${descripcion}`);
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
