/*
  RETO DE 90 DÍAS · CEESE
  ───────────────────────
  Todo lo que se puede cambiar del reto está aquí.
  Guarda el archivo y la web se actualiza sola.
*/

window.RETO = {

  // Enlace a tu canal de YouTube (se usa si un día no tiene vídeo concreto)
  canal: "https://www.youtube.com/",

  // Tu blog: a donde llevan los enlaces "Dilo, Alex."
  blog: "https://alexceese.github.io/",

  // Las tres rutas. "minutos" = minutos de Anki al día en cada bloque de 30 días (días 1-30, 31-60, 61-90).
  rutas: {
    cero: {
      nombre: "Desde cero",
      minutos: [10, 12, 15],
      mazo: { nombre: "Mazo de vocabulario básico", url: "" },        // ← pendiente
    },
    base: {
      nombre: "Base",
      minutos: [10, 15, 20],
      mazo: { nombre: "Mazo de phrasal verbs", url: "" },             // ← enlace de descarga
    },
    soltura: {
      nombre: "Soltura",
      minutos: [10, 15, 20],
      mazo: { nombre: "Mazo de phrasal verbs (Refold)", url: "" },    // ← enlace de descarga
    },
  },

  // Vídeos de tu canal por ruta, en orden. El día 1 usa el primero, el 2 el segundo…
  // Si se acaban, vuelve a empezar. Si la lista está vacía, enlaza al canal.
  // Formato: { t: "Título", url: "https://youtu.be/..." }
  videos: {
    cero: [],
    base: [],
    soltura: [],
  },

  // Minihistorias para leer, igual que los vídeos.
  // Formato: { t: "Título", url: "https://..." }
  historias: {
    cero: [],
    base: [],
    soltura: [],
  },

  // Premios: al completar estos días se muestra un código para abrir una entrada de tu blog.
  // id = el id de la entrada en entradas.js ; codigo = su código de 4 caracteres
  premios: {
    30: { id: "", codigo: "" },
    60: { id: "", codigo: "" },
    90: { id: "", codigo: "" },
  },

  // La frase que se ve cada día. Los días especiales tienen la suya;
  // el resto va rotando por la lista "frases".
  especiales: {
    1:  "Hoy solo empiezas. Con eso basta.",
    2:  "Volver el segundo día es más difícil que empezar. Ya estás aquí.",
    7:  "Una semana. Ya no es casualidad.",
    14: "Dos semanas. Tu oído ya no es el mismo, aunque no lo notes.",
    30: "Treinta días. Esto ya es un hábito.",
    31: "Empieza el segundo bloque. Un poco más cada día.",
    45: "Mitad del camino. Mira cuánto has entendido hoy.",
    60: "Sesenta días. Muy poca gente llega hasta aquí.",
    61: "Último bloque. Ahora se trata de soltarse.",
    89: "Mañana es el último día.",
    90: "Noventa días. Lo has hecho.",
  },
  frases: [
    "No necesitas entenderlo todo. Necesitas volver mañana.",
    "Escucha aunque no entiendas. El oído aprende antes que tú.",
    "Diez minutos hoy valen más que dos horas el domingo.",
    "Equivocarse también es practicar.",
    "Si una palabra se te resiste, déjala. Volverá.",
    "Lo importante no es la velocidad. Es no parar.",
    "Hoy toca poco. Hazlo bien.",
    "Cada historia que entiendes es una victoria pequeña.",
    "El inglés no se estudia. Se escucha, se lee y se repite.",
    "Si hoy estás cansado, haz lo mínimo. Pero hazlo.",
    "Lee en voz alta una frase. Solo una.",
    "Repite en voz alta lo que oigas. Nadie te escucha.",
    "Cuanto más fácil, mejor. Así se aprende de verdad.",
    "Hoy fíjate en una palabra que ya conocías.",
    "Un día más es un día más. No hay atajos.",
  ],
};
