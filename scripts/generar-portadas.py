#!/usr/bin/env python3
"""Genera la biblioteca de portadas «Pop Educativo» del LMS: 116 SVG + `lib/portadas.ts`.

**US65 — rediseño juvenil y ampliación de 60 a 116 portadas (23/12/2026).**
Reemplaza las 60 portadas oscuras geométricas por escenas ilustradas vibrantes,
luminosas y narrativas para estudiantes de 10 a 18 años, repartidas en 20
micro-paletas y 10 áreas escolares. Conserva intactos los 60 IDs previos para
que ningún curso existente pierda su portada, y agrega 56 temas nuevos.

Uso:
    python scripts/generar-portadas.py

Valida que no falte ningún motivo ni se repita ninguna palabra clave antes de
escribir `public/portadas/*.svg` y `lib/portadas.ts`.
"""
from __future__ import annotations

import pathlib
import sys

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from portadas_base import M, PALETAS, svg_completo  # noqa: E402
import portadas_motivos.tecnologia_ciencias  # noqa: E402, F401
import portadas_motivos.mate_tecnica_sociales  # noqa: E402, F401
import portadas_motivos.etica_lenguaje_arte_deporte_clubes  # noqa: E402, F401

RAIZ = SCRIPT_DIR.parent
SALIDA = RAIZ / "public" / "portadas"
CATALOGO_TS = RAIZ / "lib" / "portadas.ts"

# (id, nombre visible, área, paleta, escena de fondo, palabras clave)
CATALOGO: list[tuple[str, str, str, str, str, list[str]]] = [
    # =========================================================================
    # 1. TECNOLOGÍA E INFORMÁTICA (20: 14 rediseñadas + 6 nuevas)
    # =========================================================================
    ("programacion", "Programación", "Tecnología e Informática", "electrico", "ondas",
     ["programacion", "programar", "codigo", "javascript", "algoritmo", "software"]),
    ("pensamiento-computacional", "Pensamiento computacional", "Tecnología e Informática", "neon_indigo", "cuadricula",
     ["pensamiento computacional", "logica", "diagrama", "flujo", "problemas"]),
    ("robotica", "Robótica", "Tecnología e Informática", "ciber", "circuitos",
     ["robotica", "robot", "sensor", "motor paso a paso", "mbot"]),
    ("datos", "Datos y hojas de cálculo", "Tecnología e Informática", "turquesa_sol", "cuadricula",
     ["datos", "hojas de calculo", "hoja de calculo", "excel", "tabla", "grafico"]),
    ("inteligencia-artificial", "Inteligencia artificial", "Tecnología e Informática", "cosmos", "cosmos",
     ["inteligencia artificial", "ia", "machine learning", "chatbot", "modelo"]),
    ("redes", "Redes e internet", "Tecnología e Informática", "ciber", "ondas",
     ["redes", "internet", "red", "servidor", "wifi", "conectividad"]),
    ("ofimatica", "Ofimática", "Tecnología e Informática", "electrico", "organico",
     ["ofimatica", "word", "documento", "presentacion", "powerpoint", "office"]),
    ("hardware", "Hardware y mantenimiento", "Tecnología e Informática", "oro_turquesa", "circuitos",
     ["hardware", "mantenimiento", "computador", "partes", "ensamble"]),
    ("diseno-digital", "Diseño y creación digital", "Tecnología e Informática", "magenta_pop", "ondas",
     ["diseno", "creacion digital", "imagen", "video", "edicion", "multimedia", "foto"]),
    ("informatica-general", "Informática general", "Tecnología e Informática", "neon_indigo", "ondas",
     ["informatica", "tecnologia", "computacion", "tic"]),
    ("ciberseguridad", "Ciberseguridad", "Tecnología e Informática", "oro_turquesa", "circuitos",
     ["ciberseguridad", "seguridad en internet", "seguridad informatica", "seguridad digital",
      "hacker", "contrasena", "privacidad", "antivirus"]),
    ("bases-de-datos", "Bases de datos", "Tecnología e Informática", "violeta_pop", "circuitos",
     ["base de datos", "bases de datos", "sql", "mysql", "consultas sql"]),
    ("videojuegos", "Videojuegos", "Tecnología e Informática", "arcade", "cosmos",
     ["videojuego", "videojuegos", "gamificacion", "unity", "godot"]),
    ("modelado-3d", "Modelado e impresión 3D", "Tecnología e Informática", "violeta_pop", "cuadricula",
     ["modelado 3d", "impresion 3d", "modelado", "tinkercad", "blender", "3d"]),
    ("desarrollo-web", "Desarrollo web", "Tecnología e Informática", "neon_indigo", "ondas",
     ["desarrollo web", "pagina web", "paginas web", "html", "css", "react", "frontend"]),
    ("python", "Python", "Tecnología e Informática", "electrico", "circuitos",
     ["python", "django", "fastapi", "script python"]),
    ("scratch-bloques", "Scratch y bloques", "Tecnología e Informática", "comic_sol", "organico",
     ["scratch", "bloques", "makecode", "code.org", "programacion por bloques"]),
    ("apps-moviles", "Apps móviles", "Tecnología e Informática", "arcade", "ondas",
     ["apps moviles", "app movil", "aplicaciones moviles", "android", "flutter", "celular"]),
    ("iot", "Internet de las cosas (IoT)", "Tecnología e Informática", "ciber", "circuitos",
     ["iot", "internet de las cosas", "domotica", "esp32", "sensores inteligentes"]),
    ("ciudadania-digital", "Ciudadanía digital", "Tecnología e Informática", "turquesa_sol", "organico",
     ["ciudadania digital", "redes sociales", "huella digital", "netiqueta", "ciberconvivencia"]),

    # =========================================================================
    # 2. CIENCIAS (14: 7 rediseñadas + 7 nuevas)
    # =========================================================================
    ("ciencias-naturales", "Ciencias naturales", "Ciencias", "selva", "organico",
     ["ciencias naturales", "naturales", "ecosistema", "ser vivo"]),
    ("biologia", "Biología", "Ciencias", "esmeralda", "organico",
     ["biologia", "celula", "genetica", "adn"]),
    ("quimica", "Química", "Ciencias", "turquesa_sol", "organico",
     ["quimica", "elemento", "reaccion", "laboratorio", "tabla periodica"]),
    ("fisica", "Física", "Ciencias", "electrico", "cosmos",
     ["fisica", "movimiento", "energia", "fuerza", "atomo", "optica"]),
    ("astronomia", "Astronomía", "Ciencias", "cosmos", "cosmos",
     ["astronomia", "universo", "planeta", "espacio", "sistema solar"]),
    ("medio-ambiente", "Medio ambiente", "Ciencias", "selva", "ondas",
     ["medio ambiente", "ambiental", "reciclaje", "sostenible", "clima", "ecologia"]),
    ("investigacion", "Investigación científica", "Ciencias", "cielo_verde", "cuadricula",
     ["investigacion", "metodo cientifico", "proyecto de investigacion", "indagacion"]),
    ("cuerpo-humano", "Cuerpo humano y anatomía", "Ciencias", "coral_ritmo", "organico",
     ["cuerpo humano", "anatomia", "sistema digestivo", "sistema circulatorio", "organos"]),
    ("botanica", "Botánica y plantas", "Ciencias", "menta_oro", "organico",
     ["botanica", "plantas", "flora", "fotosintesis", "jardin botanico"]),
    ("zoologia", "Zoología y fauna", "Ciencias", "selva", "organico",
     ["zoologia", "fauna", "animales", "biodiversidad", "vida silvestre"]),
    ("geologia", "Geología y Tierra", "Ciencias", "terracota", "ondas",
     ["geologia", "volcan", "volcanes", "rocas", "minerales", "planeta tierra"]),
    ("oceanografia", "Oceanografía y agua", "Ciencias", "oceano", "ondas",
     ["oceanografia", "oceano", "mar", "vida marina", "agua", "hidrologia"]),
    ("energias-renovables", "Energías renovables", "Ciencias", "cielo_verde", "ondas",
     ["energias renovables", "energia solar", "energia eolica", "panel solar", "energia limpia"]),
    ("laboratorio-experimental", "Laboratorio experimental", "Ciencias", "esmeralda", "cuadricula",
     ["laboratorio experimental", "experimentos", "microscopio", "practicas de laboratorio"]),

    # =========================================================================
    # 3. MATEMÁTICAS (9: 3 rediseñadas + 6 nuevas)
    # =========================================================================
    ("matematicas", "Matemáticas", "Matemáticas", "violeta_pop", "cuadricula",
     ["matematica", "matematicas", "numero"]),
    ("geometria", "Geometría", "Matemáticas", "neon_indigo", "cuadricula",
     ["geometria", "angulo", "figura", "triangulo"]),
    ("estadistica", "Estadística y probabilidad", "Matemáticas", "arcade", "cuadricula",
     ["estadistica", "probabilidad", "muestra", "promedio", "grafica"]),
    ("aritmetica", "Aritmética y números", "Matemáticas", "ciber", "organico",
     ["aritmetica", "fracciones", "decimales", "operaciones basicas", "multiplicacion"]),
    ("algebra", "Álgebra", "Matemáticas", "electrico", "cuadricula",
     ["algebra", "ecuacion", "ecuaciones", "polinomio", "factorizacion"]),
    ("trigonometria", "Trigonometría", "Matemáticas", "cosmos", "cuadricula",
     ["trigonometria", "seno", "coseno", "razones trigonometricas"]),
    ("calculo", "Cálculo", "Matemáticas", "violeta_pop", "cuadricula",
     ["calculo", "derivada", "integral", "limites", "funciones"]),
    ("logica-acertijos", "Lógica y acertijos", "Matemáticas", "atardecer", "organico",
     ["acertijos", "acertijo", "razonamiento logico", "rompecabezas", "juegos mentales"]),
    ("olimpiadas-matematicas", "Olimpiadas matemáticas", "Matemáticas", "electrico", "comic",
     ["olimpiadas matematicas", "olimpiada matematica", "retos matematicos", "competencia matematica"]),

    # =========================================================================
    # 4. TÉCNICA Y OFICIOS (10: 4 rediseñadas + 6 nuevas)
    # =========================================================================
    ("electronica", "Electrónica y circuitos", "Técnica y Oficios", "oro_turquesa", "circuitos",
     ["electronica", "circuito", "arduino", "protoboard"]),
    ("mecanica", "Mecánica", "Técnica y Oficios", "ciber", "circuitos",
     ["mecanica", "motor", "automotriz", "taller mecanico"]),
    ("dibujo-tecnico", "Dibujo técnico", "Técnica y Oficios", "electrico", "cuadricula",
     ["dibujo tecnico", "planos", "isometrico", "acotado", "escuadra"]),
    ("agropecuaria", "Agropecuaria y huerta", "Técnica y Oficios", "selva", "ondas",
     ["agropecuaria", "agricultura", "huerta", "cultivo", "granja", "agro"]),
    ("electricidad", "Electricidad", "Técnica y Oficios", "comic_sol", "circuitos",
     ["electricidad", "instalaciones electricas", "voltaje", "corriente electrica"]),
    ("carpinteria-maker", "Carpintería y taller maker", "Técnica y Oficios", "terracota", "organico",
     ["carpinteria", "madera", "ebanisteria", "taller maker", "bricolaje"]),
    ("gastronomia", "Gastronomía y cocina", "Técnica y Oficios", "atardecer", "organico",
     ["gastronomia", "cocina", "culinaria", "reposteria", "panaderia"]),
    ("contabilidad", "Contabilidad", "Técnica y Oficios", "oro_turquesa", "cuadricula",
     ["contabilidad", "contable", "balance", "presupuesto", "impuestos"]),
    ("gestion-empresarial", "Gestión empresarial", "Técnica y Oficios", "neon_indigo", "ondas",
     ["gestion empresarial", "administracion", "mercadeo", "marketing", "logistica"]),
    ("diseno-industrial", "Diseño industrial y prototipos", "Técnica y Oficios", "ciber", "cuadricula",
     ["diseno industrial", "prototipos", "prototipado", "fabricacion digital", "cad"]),

    # =========================================================================
    # 5. SOCIALES Y HUMANIDADES (13: 7 rediseñadas + 6 nuevas)
    # =========================================================================
    ("ciencias-sociales", "Ciencias sociales", "Sociales y Humanidades", "atardecer", "organico",
     ["ciencias sociales", "sociales", "sociedad", "cultura", "poblacion"]),
    ("historia", "Historia universal", "Sociales y Humanidades", "terracota", "ondas",
     ["historia", "historica", "historia universal", "epoca", "siglo"]),
    ("geografia", "Geografía", "Sociales y Humanidades", "cielo_verde", "ondas",
     ["geografia", "mapa", "relieve", "territorio", "region", "continente"]),
    ("ciencias-politicas", "Ciencias políticas", "Sociales y Humanidades", "electrico", "organico",
     ["politica", "politicas", "constitucion", "democracia", "estado", "civica"]),
    ("ciencias-economicas", "Ciencias económicas", "Sociales y Humanidades", "esmeralda", "cuadricula",
     ["economia", "economicas", "mercado", "dinero"]),
    ("emprendimiento", "Emprendimiento", "Sociales y Humanidades", "atardecer", "cosmos",
     ["emprendimiento", "emprender", "negocio", "empresa", "proyecto productivo"]),
    ("catedra-afrocolombiana", "Cátedra afrocolombiana", "Sociales y Humanidades", "rubi_oro", "organico",
     ["afrocolombiana", "estudios afrocolombianos", "afrocolombianidad", "etnoeducacion", "afro"]),
    ("historia-colombia", "Historia de Colombia", "Sociales y Humanidades", "cielo_verde", "ondas",
     ["historia de colombia", "independencia", "colonia", "colombia", "patria"]),
    ("prehistoria-arqueologia", "Prehistoria y arqueología", "Sociales y Humanidades", "terracota", "organico",
     ["prehistoria", "arqueologia", "dinosaurios", "fosiles", "civilizaciones antiguas"]),
    ("culturas-indigenas", "Culturas indígenas y patrimonio", "Sociales y Humanidades", "comic_sol", "organico",
     ["indigenas", "culturas indigenas", "pueblos originarios", "patrimonio", "ancestral"]),
    ("derechos-humanos", "Derechos humanos", "Sociales y Humanidades", "neon_indigo", "ondas",
     ["derechos humanos", "derechos", "igualdad", "inclusion social", "justicia"]),
    ("finanzas-juveniles", "Finanzas personales", "Sociales y Humanidades", "menta_oro", "ondas",
     ["finanzas", "finanzas personales", "ahorro", "educacion financiera", "inversion"]),
    ("liderazgo-escolar", "Liderazgo y gobierno escolar", "Sociales y Humanidades", "violeta_pop", "comic",
     ["liderazgo", "gobierno escolar", "personeria", "consejo estudiantil", "representante"]),

    # =========================================================================
    # 6. ÉTICA, FILOSOFÍA Y BIENESTAR (10: 6 rediseñadas + 4 nuevas)
    # =========================================================================
    ("filosofia", "Filosofía", "Ética, Filosofía y Bienestar", "cosmos", "cosmos",
     ["filosofia", "pensamiento", "logica filosofica", "etica filosofica"]),
    ("etica-valores", "Ética y valores", "Ética, Filosofía y Bienestar", "oro_turquesa", "organico",
     ["etica", "valores", "moral", "ciudadania"]),
    ("religion", "Religión y espiritualidad", "Ética, Filosofía y Bienestar", "oro_turquesa", "cosmos",
     ["religion", "religiosa", "espiritual", "fe", "biblia"]),
    ("catedra-de-paz", "Cátedra de la paz", "Ética, Filosofía y Bienestar", "turquesa_sol", "ondas",
     ["catedra de la paz", "paz", "convivencia escolar", "conflicto"]),
    ("proyecto-de-vida", "Proyecto de vida", "Ética, Filosofía y Bienestar", "atardecer", "ondas",
     ["proyecto de vida", "metas", "vocacional"]),
    ("orientacion-escolar", "Orientación escolar", "Ética, Filosofía y Bienestar", "cielo_verde", "organico",
     ["orientacion escolar", "psicoorientacion", "acompanamiento"]),
    ("educacion-socioemocional", "Educación socioemocional", "Ética, Filosofía y Bienestar", "coral_ritmo", "organico",
     ["socioemocional", "emociones", "inteligencia emocional", "salud mental", "autoestima"]),
    ("convivencia-empatia", "Convivencia y empatía", "Ética, Filosofía y Bienestar", "berry", "organico",
     ["convivencia", "empatia", "respeto", "mediacion escolar", "antibullying"]),
    ("escuela-familias", "Escuela de familias", "Ética, Filosofía y Bienestar", "terracota", "ondas",
     ["escuela de padres", "escuela de familias", "familia", "familias", "crianza"]),
    ("habitos-estudio", "Hábitos y técnicas de estudio", "Ética, Filosofía y Bienestar", "electrico", "cuadricula",
     ["habitos de estudio", "tecnicas de estudio", "metodos de estudio", "organizacion escolar", "concentracion"]),

    # =========================================================================
    # 7. LENGUAJE (12: 5 rediseñadas + 7 nuevas)
    # =========================================================================
    ("castellano", "Castellano", "Lenguaje", "berry", "organico",
     ["castellano", "espanol", "lengua", "escritura"]),
    ("literatura", "Literatura", "Lenguaje", "cosmos", "cosmos",
     ["literatura", "novela", "poesia", "cuento", "autor"]),
    ("lectura", "Plan lector", "Lenguaje", "magenta_pop", "organico",
     ["lectura", "plan lector", "comprension lectora", "leer", "libro"]),
    ("ingles", "Inglés", "Lenguaje", "neon_indigo", "ondas",
     ["ingles", "english", "idioma", "bilingue"]),
    ("comunicacion", "Comunicación y medios", "Lenguaje", "coral_ritmo", "comic",
     ["comunicacion", "medios", "radio"]),
    ("escritura-creativa", "Escritura creativa", "Lenguaje", "berry", "ondas",
     ["escritura creativa", "taller de escritura", "relatos", "narrativa", "cuentos"]),
    ("comic-novela-grafica", "Cómic y novela gráfica", "Lenguaje", "comic_sol", "comic",
     ["comic", "novela grafica", "historieta", "manga", "vinetas"]),
    ("oratoria-debate", "Oratoria y debate", "Lenguaje", "rubi_oro", "organico",
     ["oratoria", "debate", "argumentacion", "hablar en publico", "discurso"]),
    ("periodismo-podcast", "Periodismo y podcast", "Lenguaje", "arcade", "ondas",
     ["periodismo", "periodico", "podcast", "emisora escolar", "locucion"]),
    ("frances-idiomas", "Francés y otros idiomas", "Lenguaje", "magenta_pop", "ondas",
     ["frances", "aleman", "portugues", "italiano", "idiomas"]),
    ("lengua-de-senas", "Lengua de señas", "Lenguaje", "turquesa_sol", "organico",
     ["lengua de senas", "senas", "lsc", "inclusion comunicativa"]),
    ("ortografia-gramatica", "Ortografía y gramática", "Lenguaje", "electrico", "cuadricula",
     ["ortografia", "gramatica", "redaccion", "puntuacion", "sintaxis"]),

    # =========================================================================
    # 8. ARTE Y EXPRESIÓN (11: 6 rediseñadas + 5 nuevas)
    # =========================================================================
    ("artistica", "Educación artística", "Arte y Expresión", "atardecer", "organico",
     ["educacion artistica", "artistica", "arte", "dibujo", "pintura", "plastica", "manualidad"]),
    ("musica", "Música", "Arte y Expresión", "coral_ritmo", "ondas",
     ["musica", "instrumento", "canto", "ritmo", "banda"]),
    ("teatro", "Teatro", "Arte y Expresión", "rubi_oro", "organico",
     ["teatro", "dramatico", "actuacion", "obra"]),
    ("danza", "Danza y folclor", "Arte y Expresión", "magenta_pop", "ondas",
     ["danza", "baile", "coreografia", "folclor"]),
    ("fotografia", "Fotografía", "Arte y Expresión", "ciber", "organico",
     ["fotografia", "camara", "fotografico", "retrato"]),
    ("cine", "Cine y audiovisual", "Arte y Expresión", "arcade", "cosmos",
     ["cine", "audiovisual", "cortometraje", "pelicula"]),
    ("dibujo-ilustracion", "Dibujo e ilustración", "Arte y Expresión", "comic_sol", "organico",
     ["ilustracion", "dibujo artistico", "boceto", "caricatura", "lapices"]),
    ("escultura-ceramica", "Escultura y cerámica", "Arte y Expresión", "terracota", "organico",
     ["escultura", "ceramica", "arcilla", "plastilina", "barro"]),
    ("produccion-musical", "Producción musical", "Arte y Expresión", "violeta_pop", "circuitos",
     ["produccion musical", "beats", "mezcla de audio", "sonido", "sintetizador"]),
    ("animacion", "Animación y stop-motion", "Arte y Expresión", "neon_indigo", "comic",
     ["animacion", "stop motion", "stop-motion", "dibujos animados", "motion graphics"]),
    ("origami-manualidades", "Origami y manualidades", "Arte y Expresión", "turquesa_sol", "organico",
     ["origami", "manualidades", "papiroflexia", "papeleria creativa", "artesanias"]),

    # =========================================================================
    # 9. DEPORTE Y SALUD (8: 4 rediseñadas + 4 nuevas)
    # =========================================================================
    ("educacion-fisica", "Educación física", "Deporte y Salud", "ciber", "comic",
     ["educacion fisica", "fisica y deporte", "ejercicio", "cuerpo", "salud"]),
    ("deportes", "Deportes", "Deporte y Salud", "electrico", "comic",
     ["deporte", "deportes", "torneo"]),
    ("salud-nutricion", "Salud y nutrición", "Deporte y Salud", "menta_oro", "organico",
     ["nutricion", "alimentacion", "salud y nutricion", "habitos saludables"]),
    ("primeros-auxilios", "Primeros auxilios", "Deporte y Salud", "rubi_oro", "organico",
     ["primeros auxilios", "botiquin", "emergencia", "rcp"]),
    ("futbol", "Fútbol", "Deporte y Salud", "selva", "ondas",
     ["futbol", "microfutbol", "futsal", "balompie"]),
    ("baloncesto-voleibol", "Baloncesto y voleibol", "Deporte y Salud", "atardecer", "ondas",
     ["baloncesto", "basquet", "voleibol", "voley"]),
    ("atletismo", "Atletismo y entrenamiento", "Deporte y Salud", "coral_ritmo", "ondas",
     ["atletismo", "carrera", "velocidad", "entrenamiento fisico", "maraton"]),
    ("yoga-movilidad", "Yoga y movilidad", "Deporte y Salud", "esmeralda", "organico",
     ["yoga", "estiramiento", "mindfulness", "relajacion", "movilidad"]),

    # =========================================================================
    # 10. CLUBES, RETOS Y GENERAL (9: 4 rediseñadas + 5 nuevas)
    # =========================================================================
    ("proyecto", "Proyecto de aula", "Clubes, Retos y General", "neon_indigo", "organico",
     ["proyecto", "taller", "integrador"]),
    ("pruebas-saber", "Pruebas Saber", "Clubes, Retos y General", "oro_turquesa", "cuadricula",
     ["pruebas saber", "icfes", "saber 11", "simulacro", "preicfes"]),
    ("ajedrez", "Ajedrez", "Clubes, Retos y General", "violeta_pop", "cuadricula",
     ["ajedrez", "estrategia"]),
    ("general", "General", "Clubes, Retos y General", "electrico", "ondas",
     []),
    ("retos-steam", "Retos STEAM", "Clubes, Retos y General", "arcade", "cosmos",
     ["steam", "stem", "retos steam", "feria de ciencia", "innovacion escolar"]),
    ("club-ciencias", "Club de ciencias", "Clubes, Retos y General", "esmeralda", "organico",
     ["club de ciencias", "semillero cientifico", "semillero de investigacion", "cientificos"]),
    ("club-lectura", "Club de lectura", "Clubes, Retos y General", "berry", "organico",
     ["club de lectura", "circulo de lectura", "tertulia literaria", "biblioteca escolar"]),
    ("robotica-competitiva", "Robótica competitiva", "Clubes, Retos y General", "ciber", "comic",
     ["robotica competitiva", "competencia robotica", "torneo robotica", "sumobot", "seguidor de linea"]),
    ("trabajo-en-equipo", "Trabajo en equipo", "Clubes, Retos y General", "menta_oro", "ondas",
     ["trabajo en equipo", "colaboracion", "aprendizaje colaborativo", "habilidades blandas"]),
]


def validar_catalogo() -> None:
    ids_vistos: set[str] = set()
    claves_vistas: dict[str, str] = {}

    for ident, _nombre, _area, paleta, _escena, claves in CATALOGO:
        if ident in ids_vistos:
            raise SystemExit(f"ID repetido en CATALOGO: {ident}")
        ids_vistos.add(ident)
        if ident not in M:
            raise SystemExit(f"Falta el motivo ilustrado para: {ident}")
        if paleta not in PALETAS:
            raise SystemExit(f"Paleta desconocida '{paleta}' en {ident}")
        for c in claves:
            if c in claves_vistas:
                raise SystemExit(f'Clave repetida "{c}" en {claves_vistas[c]} y {ident}')
            claves_vistas[c] = ident


def emitir_catalogo_ts(destino: pathlib.Path | None = None) -> None:
    destino = destino or CATALOGO_TS
    filas = []
    areas: list[str] = []
    for ident, nombre, area, _paleta, _escena, claves in CATALOGO:
        if area not in areas:
            areas.append(area)
        cl = ", ".join(f'"{c}"' for c in claves)
        filas.append(f'  {{ id: "{ident}", nombre: "{nombre}", area: "{area}", claves: [{cl}] }},')

    cabecera = '''/**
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
'''
    cola = '''
];

export const AREAS_DE_PORTADA: readonly string[] = [
%s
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
    .replace(/[\\u0300-\\u036f]/g, "");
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
''' % ("\n".join(f'  "{a}",' for a in areas))

    destino.write_text(cabecera + "\n".join(filas) + cola, encoding="utf-8")
    print(f"catalogo TS ({len(CATALOGO)} portadas, {len(areas)} areas) en {destino}")


def main() -> None:
    validar_catalogo()
    SALIDA.mkdir(parents=True, exist_ok=True)
    for ident, _nombre, _area, paleta, escena, _claves in CATALOGO:
        cuerpo = M[ident](PALETAS[paleta])
        (SALIDA / f"{ident}.svg").write_text(
            svg_completo(ident, paleta, escena, cuerpo),
            encoding="utf-8",
        )
    emitir_catalogo_ts()
    tam = sum((SALIDA / f"{i}.svg").stat().st_size for i, *_ in CATALOGO)
    print(f"{len(CATALOGO)} portadas generadas en {SALIDA}/ — peso total: {tam / 1024:.1f} KB")


if __name__ == "__main__":
    main()
