/*
  RETO DE 30 DÍAS · CEESE
  ───────────────────────
  Todo lo que se puede cambiar del reto está aquí.
  Guarda el archivo y la web se actualiza sola.
*/

function PRUEBA_VIDEO(){ return { t: "", lista: "UUths2sYQGs7flvqvYYskDKQ", dur: "9:30" }; }

// Repite cada historia de ejemplo n veces (solo mientras no haya historias reales)
function RELLENO(lista,n){ return lista.flatMap(h=>Array(n).fill(h)); }

function EJEMPLO_2(){ return {
  t: "The noisy neighbor",
  texto: [
    ["Anna lives in a small flat in the city.", "Anna vive en un piso pequeño en la ciudad."],
    ["Every night, her neighbor plays the drums.", "Todas las noches, su vecino toca la batería."],
    ["Anna can't sleep, and she is very tired at work.", "Anna no puede dormir y está muy cansada en el trabajo."],
    ["One evening, she knocks on his door.", "Una tarde, llama a su puerta."],
    ["A man opens the door. It's Jake!", "Un hombre abre la puerta. ¡Es Jake!"],
    ["\"Hi, I'm Anna. I live next door,\" she says.", "\"Hola, soy Anna. Vivo en la puerta de al lado\", dice."],
    ["\"Your music is great, but it's very loud at night.\"", "\"Tu música es genial, pero está muy alta por la noche.\""],
    ["Jake is surprised. \"Oh, I'm sorry! I didn't know.\"", "Jake se sorprende. \"¡Oh, lo siento! No lo sabía.\""],
    ["\"Can you play in the afternoon?\" Anna asks.", "\"¿Puedes tocar por la tarde?\", pregunta Anna."],
    ["\"Sure. From four to eight. Is that okay?\"", "\"Claro. De cuatro a ocho. ¿Te va bien?\""],
    ["Anna smiles. \"Perfect. Thank you, Jake.\"", "Anna sonríe. \"Perfecto. Gracias, Jake.\""],
    ["That night, Anna sleeps very well.", "Esa noche, Anna duerme muy bien."],
  ],
  glosario: { "flat": "piso", "drums": "batería", "knocks": "llama (a la puerta)", "evening": "tarde-noche", "loud": "alto (volumen)", "surprised": "sorprendido", "afternoon": "tarde", "perfect": "perfecto", "sure": "claro" },
};}

function EJEMPLO_3(){ return {
  t: "A job interview",
  texto: [
    ["Jake has a job interview on Monday, and he's really nervous.", "Jake tiene una entrevista de trabajo el lunes y está muy nervioso."],
    ["He has been looking for a new job for almost six months.", "Lleva casi seis meses buscando un trabajo nuevo."],
    ["On Sunday night, he can't stop thinking about it.", "El domingo por la noche, no puede dejar de pensar en ello."],
    ["Anna calls him to check how he's feeling.", "Anna le llama para ver cómo se siente."],
    ["\"Relax,\" she says. \"Just be yourself and tell them about your experience.\"", "\"Relájate\", dice. \"Sé tú mismo y háblales de tu experiencia.\""],
    ["\"What if they ask me something I don't know?\"", "\"¿Y si me preguntan algo que no sé?\""],
    ["\"Then be honest. Nobody expects you to know everything.\"", "\"Entonces sé sincero. Nadie espera que lo sepas todo.\""],
    ["The next morning, Jake arrives early and takes a deep breath.", "A la mañana siguiente, Jake llega temprano y respira hondo."],
    ["The interview goes better than he expected.", "La entrevista sale mejor de lo que esperaba."],
    ["Two days later, he gets an email: they want him for the job!", "Dos días después, le llega un correo: ¡le quieren para el puesto!"],
    ["He calls Anna immediately. \"I got it! Thank you for the advice.\"", "Llama a Anna inmediatamente. \"¡Me lo han dado! Gracias por el consejo.\""],
  ],
  glosario: { "interview": "entrevista", "honest": "sincero", "nobody": "nadie", "deep": "profundo", "breath": "respiración", "email": "correo electrónico", "yourself": "tú mismo", "six": "seis", "check": "comprobar" },
};}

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
    cero:    { nombre: "Desde cero", mazos: ["basico", "phrasal"],          nuevas: [20, 1], desdeHistoria: 0 },
    base:    { nombre: "Base",       mazos: ["basico:50", "phrasal"],       nuevas: [20, 1], desdeHistoria: 12 },
    soltura: { nombre: "Soltura",    mazos: ["phrasal", "intermedio"],      nuevas: [14, 1], desdeHistoria: 24 },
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

  // MINIHISTORIAS: UNA sola lista, ordenada de más fácil a más difícil. Se leen DENTRO de la web.
  // Cada nivel empieza en un punto distinto de la lista ("desdeHistoria" en las rutas):
  //   Desde cero → historia 1 el día 1 · Base → historia 13 el día 1 · Soltura → historia 25 el día 1.
  //   Así la historia del día 25 de "Desde cero" es la del día 1 de "Soltura" (se reciclan).
  // Formato: { t: "Título", texto: [ ["Frase en inglés.", "Su traducción."], ... ],
  //            glosario: { "palabra": "significado" } (opcional, para palabras que no estén en las tarjetas),
  //            audio: "" (opcional, .mp3), min: 4 (opcional; si no, se calcula solo) }
  // AHORA: 3 historias de ejemplo repetidas para ver la diferencia entre niveles. Cámbialas por las tuyas.
  historias: RELLENO([EJEMPLO(), EJEMPLO_2(), EJEMPLO_3()], 12),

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
