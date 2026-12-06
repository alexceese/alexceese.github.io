/*
  RETO DE 30 DÍAS · CEESE
  ───────────────────────
  Todo lo que se puede cambiar del reto está aquí.
  Guarda el archivo y la web se actualiza sola.
*/

function PRUEBA_VIDEO(){ return { t: "", lista: "UUths2sYQGs7flvqvYYskDKQ", dur: "9:30" }; }

function EJEMPLO(){ return {
  t: "Jake wants coffee",
  texto: [
    ["It is morning. Jake is very tired.", "Es por la mañana. Jake está muy cansado."],
    ["He wants a coffee.", "Quiere un café."],
    ["He sees a small shop near the house.", "Ve una tienda pequeña cerca de la casa."],
    ["Anna works there.", "Anna trabaja allí."],
    ["\"Hello, Jake! How are you?\"", "\"¡Hola, Jake! ¿Cómo estás?\""],
    ["\"I am very tired,\" Jake says.", "\"Estoy muy cansado\", dice Jake."],
    ["\"A coffee, please. A big coffee.\"", "\"Un café, por favor. Un café grande.\""],
    ["Anna makes a very big coffee.", "Anna prepara un café muy grande."],
    ["It is too big!", "¡Es demasiado grande!"],
    ["Jake drinks the coffee. Now he is happy.", "Jake se bebe el café. Ahora está contento."],
    ["\"Thank you, Anna!\"", "\"¡Gracias, Anna!\""],
    ["\"It is a good day,\" Anna says.", "\"Es un buen día\", dice Anna."],
  ],
  audio: "",
};}

window.RETO = {

  // Duración del reto en días. Para alargarlo (60, 90…), cambia el número y añade tramos abajo.
  dias: 30,

  // Tu canal de YouTube (se usa cuando un día no tiene vídeo concreto)
  canal: "https://www.youtube.com/@ceeseinput",

  // Tu blog (para el premio del último día)
  blog: "https://alexceese.github.io/",

  // TARJETAS: minutos al día. Cada tramo empieza en el día "desde".
  // "nota" sale ese primer día del tramo, debajo de las tareas.
  anki: [
    { desde: 1,  minutos: 10 },
    { desde: 16, minutos: 15 },
    // Si el reto se alarga, por ejemplo:
    // { desde: 31, minutos: 20 },
    // { desde: 61, minutos: 25, extra: "con phrasal verbs", nota: "Hoy empiezan los phrasal verbs: a partir de hoy, las tarjetas nuevas son phrasal verbs." },
  ],

  // Las tres rutas (el nivel que elige el alumno al empezar).
  // mazos = de dónde salen las tarjetas nuevas, en orden. "basico:50" = el básico desde la tarjeta 51.
  // nuevas = [primer día, último día]: las palabras nuevas bajan poco a poco (día 1: 20 … día 30: 1).
  //          El último día, si hay código de premio, la única palabra nueva es ese código.
  rutas: {
    cero:    { nombre: "Desde cero", mazos: ["basico", "phrasal"],          nuevas: [20, 1] },
    base:    { nombre: "Base",       mazos: ["basico:50", "phrasal"],       nuevas: [20, 1] },
    soltura: { nombre: "Soltura",    mazos: ["phrasal", "intermedio"],      nuevas: [14, 1] },
  },

  // VÍDEOS por ruta, en orden: el día 1 usa el primero, el 2 el segundo…
  // Si se acaban, vuelven a empezar. Si la lista está vacía, se enlaza al canal.
  // Se ven DENTRO de la web. Formato: { t: "Título", yt: "https://youtu.be/XXXXXXXXXXX", dur: "7:10" }
  // "dur" es lo que dura el vídeo: en la web sale redondeado hacia arriba a múltiplos de 2 (7:10 → 8 min).
  // El de prueba enseña la lista de subidas de tu canal: cámbialo por los tuyos.
  videos: {
    cero:    [PRUEBA_VIDEO()],
    base:    [PRUEBA_VIDEO()],
    soltura: [PRUEBA_VIDEO()],
  },

  // MINIHISTORIAS por ruta, igual que los vídeos. Se leen DENTRO de la web.
  // Formato: { t: "Título", texto: [ ["Frase en inglés.", "Su traducción."], ... ], audio: "" (opcional, .mp3) }
  // Cada línea es UNA frase: así se puede leer frase a frase y ver su traducción.
  // El tiempo de lectura se calcula solo (múltiplos de 2). Si quieres fijarlo, añade  min: 4
  // La de ejemplo es solo para ver cómo queda: cámbiala por las tuyas.
  historias: {
    cero:    [EJEMPLO()],
    base:    [EJEMPLO()],
    soltura: [EJEMPLO()],
  },

  // BUZÓN de quejas y sugerencias. Rellena UNA de las dos opciones:
  //  - formspree: el enlace de tu formulario de formspree.io (los mensajes te llegan al email sin mostrarlo)
  //  - email: tu dirección (se abre la app de correo del alumno con el mensaje escrito)
  buzon: { formspree: "https://formspree.io/f/mrpkgylw", email: "" },

  // Premio: el último día, la única palabra nueva de las tarjetas es el código (como una palabra más).
  // Al terminar el día, el inicio revela que esa palabra abre una entrada de tu blog.
  // id = el id de la entrada en entradas.js ; codigo = su código de 4 caracteres
  premios: {
    30: { id: "", codigo: "HOPE", es: "esperanza", ej: "There is always hope.", ejEs: "Siempre hay esperanza." },   // ← id: la entrada del blog que se abre con HOPE
  },

  // La frase que se ve cada día. Los días especiales tienen la suya;
  // el resto va rotando por la lista "frases".
  especiales: {
    1:  "Hoy solo empiezas.",
    2:  "Volver también cuenta.",
    7:  "Una semana.",
    14: "Dos semanas.",
    15: "Mitad del camino.",
    21: "Tres semanas.",
    29: "Mañana es el último día.",
    30: "Lo has hecho.",
  },
  frases: [
    "Basta con volver mañana.",
    "El oído aprende antes que tú.",
    "Poco, pero cada día.",
    "Equivocarse también es practicar.",
    "Sin prisa, sin parar.",
    "Hoy toca poco. Hazlo bien.",
    "Escucha aunque no lo entiendas todo.",
    "Si estás cansado, haz lo mínimo.",
    "Repite en voz alta.",
    "Cuanto más fácil, mejor.",
    "Un día más.",
  ],
};
