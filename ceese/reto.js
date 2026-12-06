/*
  RETO DE 90 DÍAS · CEESE
  ───────────────────────
  Todo lo que se puede cambiar del reto está aquí.
  Guarda el archivo y la web se actualiza sola.
*/

function PRUEBA_VIDEO(){ return { t: "Prueba · vídeos del canal", lista: "UUths2sYQGs7flvqvYYskDKQ" }; }

function EJEMPLO(){ return {
  t: "Ejemplo · Jake wants coffee",
  texto: [
    "It is Monday morning. Jake is tired. He wants a coffee.",
    "He goes to a small coffee shop. Anna works there.",
    "\"Hello! What do you want?\" Anna asks.",
    "\"A big coffee, please,\" Jake says. \"Very big.\"",
    "Anna smiles. She makes a very big coffee. It is too big! Jake needs two hands.",
    "\"Thank you,\" Jake says. Now he is happy. Now it is a good Monday.",
  ],
  audio: "",
};}

window.RETO = {

  // Tu canal de YouTube (se usa cuando un día no tiene vídeo concreto)
  canal: "https://www.youtube.com/@ceeseinput",

  // Tu blog (para los premios de los días 30, 60 y 90)
  blog: "https://alexceese.github.io/",

  // TARJETAS (el "Anki" de la web): palabras nuevas que entran cada día.
  nuevasDia: 10,

  // TARJETAS: minutos al día. Cada tramo empieza en el día "desde".
  // "nota" sale ese primer día del tramo, debajo de las tareas.
  anki: [
    { desde: 1,  minutos: 10 },
    { desde: 16, minutos: 15 },
    { desde: 31, minutos: 20 },
    { desde: 61, minutos: 25, extra: "con phrasal verbs",
      nota: "Hoy empiezan los phrasal verbs: a partir de hoy, las tarjetas nuevas son phrasal verbs." },
  ],

  // Las tres rutas (el nivel que elige el alumno al empezar).
  rutas: {
    cero:    { nombre: "Desde cero" },
    base:    { nombre: "Base" },
    soltura: { nombre: "Soltura" },
  },

  // VÍDEOS por ruta, en orden: el día 1 usa el primero, el 2 el segundo…
  // Si se acaban, vuelven a empezar. Si la lista está vacía, se enlaza al canal.
  // Se ven DENTRO de la web. Formato: { t: "Título", yt: "https://youtu.be/XXXXXXXXXXX" }
  // El de prueba enseña la lista de subidas de tu canal: cámbialo por los tuyos.
  videos: {
    cero:    [PRUEBA_VIDEO()],
    base:    [PRUEBA_VIDEO()],
    soltura: [PRUEBA_VIDEO()],
  },

  // MINIHISTORIAS por ruta, igual que los vídeos. Se leen DENTRO de la web.
  // Formato: { t: "Título", texto: ["Párrafo 1", "Párrafo 2"], audio: "" (opcional, enlace a un .mp3) }
  // La de ejemplo es solo para ver cómo queda: cámbiala por las tuyas.
  historias: {
    cero:    [EJEMPLO()],
    base:    [EJEMPLO()],
    soltura: [EJEMPLO()],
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
