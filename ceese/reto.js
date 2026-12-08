/*
  RETO DE 30 DÍAS · CEESE
  ───────────────────────
  Todo lo que se puede cambiar del reto está aquí.
  Guarda el archivo y la web se actualiza sola.
*/

function PRUEBA_VIDEO(){ return { t: "", lista: "UUths2sYQGs7flvqvYYskDKQ", dur: "9:30" }; }

// Repite cada historia de ejemplo n veces (solo mientras no haya historias reales)
function RELLENO(lista,n){ return lista.flatMap(h=>Array(n).fill(h)); }

function EJEMPLO(){ return {
  t: "Jake wants coffee",
  texto: [
    ["It is morning. Jake is very tired.", "Es por la mañana. Jake está muy cansado.", {"it is morning": "es por la mañana", "is#2": "está", "very": "muy", "tired": "cansado"}],
    ["He wants a coffee.", "Quiere un café.", {"he": "él", "wants": "quiere", "a": "un", "coffee": "café"}],
    ["He sees a small shop near the house.", "Ve una tienda pequeña cerca de la casa.", {"he": "él", "sees": "ve", "a": "una", "small": "pequeña", "shop": "tienda", "near": "cerca de", "the": "la", "house": "casa"}],
    ["Anna works there.", "Anna trabaja allí.", {"works": "trabaja", "there": "allí"}],
    ["\"Hello, Jake! How are you?\"", "\"¡Hola, Jake! ¿Cómo estás?\"", {"hello": "hola", "how are you": "¿cómo estás?", "how": "cómo", "are": "estás", "you": "tú"}],
    ["\"I am very tired,\" Jake says.", "\"Estoy muy cansado\", dice Jake.", {"i am": "estoy", "i": "yo", "am": "estoy", "very": "muy", "tired": "cansado", "says": "dice"}],
    ["\"A coffee, please. A big coffee.\"", "\"Un café, por favor. Un café grande.\"", {"a": "un", "coffee": "café", "please": "por favor", "big": "grande"}],
    ["Anna makes a very big coffee.", "Anna prepara un café muy grande.", {"makes": "prepara", "a": "un", "very": "muy", "big": "grande", "coffee": "café"}],
    ["It is too big!", "¡Es demasiado grande!", {"it is": "es", "too": "demasiado", "big": "grande"}],
    ["Jake drinks the coffee. Now he is happy.", "Jake se bebe el café. Ahora está contento.", {"drinks": "se bebe", "the": "el", "coffee": "café", "now": "ahora", "he is": "está", "happy": "contento"}],
    ["\"Thank you, Anna!\"", "\"¡Gracias, Anna!\"", {"thank you": "gracias"}],
    ["\"It is a good day,\" Anna says.", "\"Es un buen día\", dice Anna.", {"it is": "es", "a": "un", "good": "buen", "day": "día", "says": "dice"}],
  ],
};}

function EJEMPLO_2(){ return {
  t: "The noisy neighbor",
  texto: [
    ["Anna lives in a small flat in the city.", "Anna vive en un piso pequeño en la ciudad.", {"lives": "vive", "in": "en", "a": "un", "small": "pequeño", "flat": "piso", "the": "la", "city": "ciudad"}],
    ["Every night, her neighbor plays the drums.", "Todas las noches, su vecino toca la batería.", {"every night": "todas las noches", "every": "cada / todas las", "night": "noche", "her": "su (de ella)", "neighbor": "vecino", "plays": "toca", "the drums": "la batería", "drums": "batería"}],
    ["Anna can't sleep, and she is very tired at work.", "Anna no puede dormir y está muy cansada en el trabajo.", {"can't": "no puede", "sleep": "dormir", "and": "y", "she": "ella", "is": "está", "very": "muy", "tired": "cansada", "at work": "en el trabajo", "at": "en", "work": "trabajo"}],
    ["One evening, she knocks on his door.", "Una tarde, llama a su puerta.", {"one evening": "una tarde", "one": "una", "evening": "tarde (al anochecer)", "she": "ella", "knocks on": "llama a", "knocks": "llama (golpea)", "on": "a / en", "his": "su (de él)", "door": "puerta"}],
    ["A man opens the door. It's Jake!", "Un hombre abre la puerta. ¡Es Jake!", {"a": "un", "man": "hombre", "opens": "abre", "the": "la", "door": "puerta", "it's": "es (it is)"}],
    ["\"Hi, I'm Anna. I live next door,\" she says.", "\"Hola, soy Anna. Vivo en la puerta de al lado\", dice.", {"hi": "hola", "i'm": "soy (I am)", "i": "yo", "live": "vivo", "next door": "en la puerta de al lado", "next": "de al lado", "door": "puerta", "she": "ella", "says": "dice"}],
    ["\"Your music is great, but it's very loud at night.\"", "\"Tu música es genial, pero está muy alta por la noche.\"", {"your": "tu", "music": "música", "is": "es", "great": "genial", "but": "pero", "it's": "está (it is)", "very": "muy", "loud": "alta (de volumen)", "at night": "por la noche"}],
    ["Jake is surprised. \"Oh, I'm sorry! I didn't know.\"", "Jake se sorprende. \"¡Oh, lo siento! No lo sabía.\"", {"is surprised": "se sorprende", "is": "está", "surprised": "sorprendido", "oh": "oh", "i'm sorry": "lo siento", "sorry": "lo siento", "i didn't know": "no lo sabía", "didn't know": "no sabía", "didn't": "no (pasado)", "know": "saber"}],
    ["\"Can you play in the afternoon?\" Anna asks.", "\"¿Puedes tocar por la tarde?\", pregunta Anna.", {"can you": "¿puedes?", "can": "poder", "you": "tú", "play": "tocar", "in the afternoon": "por la tarde", "afternoon": "tarde", "asks": "pregunta"}],
    ["\"Sure. From four to eight. Is that okay?\"", "\"Claro. De cuatro a ocho. ¿Te va bien?\"", {"sure": "claro", "from": "de / desde", "four": "cuatro", "to": "a / hasta", "eight": "ocho", "is that okay": "¿te va bien?", "that": "eso", "okay": "bien"}],
    ["Anna smiles. \"Perfect. Thank you, Jake.\"", "Anna sonríe. \"Perfecto. Gracias, Jake.\"", {"smiles": "sonríe", "perfect": "perfecto", "thank you": "gracias"}],
    ["That night, Anna sleeps very well.", "Esa noche, Anna duerme muy bien.", {"that night": "esa noche", "that": "esa", "night": "noche", "sleeps": "duerme", "very well": "muy bien", "very": "muy", "well": "bien"}],
  ],
};}

function EJEMPLO_3(){ return {
  t: "A job interview",
  texto: [
    ["Jake has a job interview on Monday, and he's really nervous.", "Jake tiene una entrevista de trabajo el lunes y está muy nervioso.", {"has": "tiene", "a": "una", "job interview": "entrevista de trabajo", "job": "trabajo", "interview": "entrevista", "on monday": "el lunes", "monday": "lunes", "and": "y", "he's": "está (he is)", "really": "muy / de verdad", "nervous": "nervioso"}],
    ["He has been looking for a new job for almost six months.", "Lleva casi seis meses buscando un trabajo nuevo.", {"has been looking for": "lleva buscando", "looking for": "buscando", "he": "él", "a": "un", "new": "nuevo", "job": "trabajo", "for#2": "durante (desde hace)", "almost": "casi", "six": "seis", "months": "meses"}],
    ["On Sunday night, he can't stop thinking about it.", "El domingo por la noche, no puede dejar de pensar en ello.", {"on sunday night": "el domingo por la noche", "sunday": "domingo", "night": "noche", "he": "él", "can't stop": "no puede dejar de", "can't": "no puede", "stop": "dejar de / parar", "thinking about": "pensar en", "thinking": "pensar", "about": "en / sobre", "it": "ello"}],
    ["Anna calls him to check how he's feeling.", "Anna le llama para ver cómo se siente.", {"calls": "llama", "him": "le (a él)", "to check": "para ver", "check": "ver / comprobar", "how": "cómo", "he's feeling": "se siente", "he's": "él está (he is)", "feeling": "sintiendo"}],
    ["\"Relax,\" she says. \"Just be yourself and tell them about your experience.\"", "\"Relájate\", dice. \"Sé tú mismo y háblales de tu experiencia.\"", {"relax": "relájate", "she": "ella", "says": "dice", "just": "simplemente", "be yourself": "sé tú mismo", "be": "sé (ser)", "yourself": "tú mismo", "and": "y", "tell them about": "háblales de", "tell": "decir / contar", "them": "les (a ellos)", "about": "de / sobre", "your": "tu", "experience": "experiencia"}],
    ["\"What if they ask me something I don't know?\"", "\"¿Y si me preguntan algo que no sé?\"", {"what if": "¿y si…?", "they": "ellos", "ask": "preguntan", "me": "me", "something": "algo", "i don't know": "no sé", "don't know": "no sé", "don't": "no", "know": "saber"}],
    ["\"Then be honest. Nobody expects you to know everything.\"", "\"Entonces sé sincero. Nadie espera que lo sepas todo.\"", {"then": "entonces", "be honest": "sé sincero", "be": "sé (ser)", "honest": "sincero", "nobody": "nadie", "expects": "espera", "you to know": "que (tú) sepas", "you": "tú", "know": "saber", "everything": "todo"}],
    ["The next morning, Jake arrives early and takes a deep breath.", "A la mañana siguiente, Jake llega temprano y respira hondo.", {"the next morning": "a la mañana siguiente", "next": "siguiente", "morning": "mañana", "arrives": "llega", "early": "temprano", "and": "y", "takes a deep breath": "respira hondo", "takes": "toma", "deep": "profunda / hondo", "breath": "respiración"}],
    ["The interview goes better than he expected.", "La entrevista sale mejor de lo que esperaba.", {"the": "la", "interview": "entrevista", "goes": "sale / va", "better than": "mejor de lo que", "better": "mejor", "he expected": "(él) esperaba", "expected": "esperaba"}],
    ["Two days later, he gets an email: they want him for the job!", "Dos días después, le llega un correo: ¡le quieren para el puesto!", {"two days later": "dos días después", "two": "dos", "days": "días", "later": "después", "he gets": "le llega (recibe)", "gets": "recibe", "an": "un", "email": "correo electrónico", "they want": "quieren", "they": "ellos", "want": "quieren", "him": "le (a él)", "for": "para", "the job": "el puesto", "job": "puesto / trabajo"}],
    ["He calls Anna immediately. \"I got it! Thank you for the advice.\"", "Llama a Anna inmediatamente. \"¡Me lo han dado! Gracias por el consejo.\"", {"he calls": "llama a", "calls": "llama", "immediately": "inmediatamente", "i got it": "¡lo conseguí! / ¡me lo han dado!", "got": "conseguí", "thank you": "gracias", "for": "por", "the": "el", "advice": "consejo"}],
  ],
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
    { desde: 1,  minutos: 5 },
    { desde: 6,  minutos: 10 },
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
  // Formato: { t: "Título", texto: [ ["Frase en inglés.", "Su traducción.", { "palabra": "significado en ESTA frase" }], ... ],
  //   El tercer elemento es el glosario de la frase: lo que sale al tocar una palabra, según el contexto.
  //   Admite expresiones ("job interview") y "palabra#2" para la segunda vez que aparece en la frase.
  //            glosario: { "palabra": "significado" } (opcional, para palabras que no estén en las tarjetas),
  //            audio: "" (opcional, .mp3), min: 4 (opcional; si no, se calcula solo) }
  // AHORA: 3 historias de ejemplo repetidas para ver la diferencia entre niveles. Cámbialas por las tuyas.
  historias: RELLENO([EJEMPLO(), EJEMPLO_2(), EJEMPLO_3()], 12),

  // BUZÓN de quejas y sugerencias. Rellena UNA de las dos opciones:
  //  - formspree: el enlace de tu formulario de formspree.io (los mensajes te llegan al email sin mostrarlo)
  //  - email: tu dirección (se abre la app de correo del alumno con el mensaje escrito)
  buzon: { formspree: "https://formspree.io/f/mrpkgylw", email: "" },

  // DONACIONES: tu página de Ko-fi. El botón sale en el inicio al completar estos días, y siempre en Ajustes.
  donar: "https://ko-fi.com/ceese",
  donarDias: [15, 30],

  // PRAKTIKA (afiliado): ventana que sale al completar estos días (y siempre disponible en Ajustes).
  // Pon en "texto" solo ofertas confirmadas por Praktika (descuentos, prueba gratis...).
  praktika: {
    url: "https://try.praktika.ai/?via=ceese-web",
    dias: [1, 14, 29],
    // Un mensaje distinto para cada día: t = título, p = texto
    mensajes: {
      1:  { t: "¿Te has quedado con ganas de más?",
            p: "Practica hablando con una IA que te corrige al momento. Es gratis, y si te suscribes con este enlace tienes un 50% de descuento." },
      14: { t: "Ya entiendes más. ¿Y si lo dices en voz alta?",
            p: "Habla 5 minutos al día con la IA de Praktika. Gratis, y con un 50% de descuento si te suscribes desde aquí." },
      29: { t: "Mañana terminas. ¿Y después qué?",
            p: "Sigue soltándote hablando con Praktika. Puedes usarla gratis, o suscribirte con un 50% de descuento con este enlace." },
    },
  },

  // Premio: el último día, la única palabra nueva de las tarjetas es el código (como una palabra más).
  // Al terminar el día, el inicio revela que esa palabra abre una entrada de tu blog.
  // id = el id de la entrada en entradas.js ; codigo = su código de 4 caracteres
  premios: {
    30: { id: "", codigo: "HOPE", es: "esperanza", ej: "There is always hope.", ejEs: "Siempre hay esperanza." },   // ← id: la entrada del blog que se abre con HOPE
  },

  // La frase que se ve cada día. Los días especiales tienen la suya;
  // el resto va rotando por la lista "frases".
  // ÁNIMO: la frase del inicio, encima de la cuadrícula. Una por cada día completado (0 = aún no ha empezado).
  animos: [
    "Hoy empieza todo.",                          // 0
    "Primer día hecho. Mañana, más.",             // 1
    "Dos de dos. Así se hace.",                   // 2
    "Tres días seguidos. Esto va en serio.",      // 3
    "Ya no es casualidad.",                       // 4
    "Cinco días. Ni tan mal, ¿eh?",               // 5
    "Mañana cumples una semana.",                 // 6
    "Una semana. Lo estás haciendo de puta madre.", // 7
    "Lo más difícil ya lo hiciste: empezar.",     // 8
    "Tu oído ya no es el mismo.",                 // 9
    "Diez días. Un tercio del reto.",             // 10
    "Si hoy cuesta, haz lo mínimo. Pero hazlo.",  // 11
    "Vas mejor de lo que crees.",                 // 12
    "Casi dos semanas. Qué crack.",               // 13
    "Dos semanas. Mañana llegas a la mitad.",     // 14
    "Ya solo te queda la mitad.",                 // 15
    "A partir de aquí, cuesta abajo.",            // 16
    "Mucha gente ya lo habría dejado. Tú no.",    // 17
    "Esto ya es costumbre.",                      // 18
    "Cada día entiendes un poco más.",            // 19
    "Veinte días. Te quedan diez.",               // 20
    "Tres semanas. Eres una máquina.",            // 21
    "Ocho días. Ya lo hueles.",                   // 22
    "Una semana y lo tienes.",                    // 23
    "Que no se te escape ahora.",                 // 24
    "Cinco días. Aprieta.",                       // 25
    "Cuatro. No aflojes.",                        // 26
    "Tres días. Ya casi.",                        // 27
    "Dos días. Esto está hecho.",                 // 28
    "Mañana es el último. A por ello.",           // 29
    "30 días. Enorme.",                           // 30
  ],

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
