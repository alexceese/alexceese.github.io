/*
  ENTRADAS DE "DILO, ALEX."
  ─────────────────────────
  Para publicar una entrada nueva, copia la plantilla de abajo, pégala
  justo después de "window.ENTRADAS = [" y rellénala. Guarda y listo:
  la web la ordena sola por fecha.

  Plantilla:

  {
    id: "titulo-corto-sin-espacios",      // único, solo minúsculas y guiones
    d: "2026-12-05",                       // fecha: año-mes-día
    t: "Título de la entrada",
    x: "Una frase corta que sale en la lista.",
    tags: { arquitectura: 3, ia: 1 },      // palabras sueltas y cuánto pesan (1 a 3)
    b: [
      "Primer párrafo.",
      "Segundo párrafo."
    ]
  },

  Entradas con código: en vez de "b" llevan "lock", que se genera con
  el archivo cifrar.html (ábrelo en tu ordenador, no hace falta subirlo).

  Ojo con las comillas: si dentro de un texto quieres usar comillas
  dobles, usa «estas» o “estas”.
*/

window.ENTRADAS = [

  {id:"carta-para-despues",d:"2026-11-28",t:"Una carta para cuando seas mayor",x:"Solo para quien tenga el código.",tags:{tiempo:2,escribir:1},
   lock:{s:"DM86gBpxqF+r9V3vAKfdvA==",i:"1Z/JZ/l5+rlA6YQi",d:"axa2fY9hCYAaNz1aWMGV8SmEpyzfOAh1ZRFPJqOiRi39KijqaUMDd1Hm1JoZeSbRuXt29QUT3XxvpphYehR4ioI0jY5PA7PjzJgUHcGIgO8baizUQK1lbv/IFX+Fd1EqOyG2TPQQfVNw5dZLJtjJgPI8jTJHdmT4zXnHtYanU+Zb+JBtD4P27PoyD4Sl/Jo+0jB1GzD3Xoef4HCWh+WAXKsrF9ZwkMpHYwNx2rT1MJq+ri3egrR658hMnfAMFuMoEgWQFDPEeU81g2qdmBGnkcrGa5fMqYMw+LLftBkVzn9VaMgBr9xgCJ1ZoqqHZagYNlwTBQtSkA8tDwdP7YZrrCon62C5bU6qI6NSQd3uEgrp46YdTLkb23ds+/IRuxmJaXwgBwlVoQ9oqsduTGsnuoGXiGyG+6Tt5fXJqGfwOhTQ2zBz8wU+9taYc6nZnVQgImYaQB2lps0mDjZ0dlgoOnv5fRs3i57edRNDhecXD+jDpdJ/O5goww7VzmTYwxn4XKo3Ux09MS8RTUHo",n:600000}},

  {id:"por-que-escribir",d:"2026-12-04",t:"Por qué quiero escribir esto",x:"Una idea que llevaba años dando vueltas.",tags:{escribir:3,tiempo:1},
   b:["Hace cuatro años dejé de escribir. No porque no tuviera nada que decir, sino porque cada idea me parecía incompleta antes de empezar.","Ahora creo que esa era justo la razón para escribirla. Este sitio es para eso: dejar constancia de cómo pienso hoy, aunque mañana piense otra cosa."]}

];
