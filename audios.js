// voseá — Audios: voice messages like the ones people send here (2026-12-26).
// You hear one without its text, answer two questions, read it line by line,
// and answer it out loud if you want. Played by app.js's "Audios" section.
// Everything here is invented.
//
// window.VOSEA_AUDIOS = {
//   list: [{
//     id, level
//     who, sub   who sends it: the name, and who they are
//     voice      elena or tomas (the premium voice of the same gender once
//                its lines are made); tag: the mood, for the premium one
//     lines      what they say, a sentence or two each:
//       es, en     in Spanish, and what it means
//       keep       what's worth keeping, as in an import file (word or
//                  phrase, with its everyday definition first)
//       gap        a longer pause after it, in seconds
//     q          the questions: q, ok (the right answer), no (the others),
//                at (the line that says it, from 0)
//     say        the reply: cue (in English, like the scenes) and to, what
//                you can say, in the order they're checked:
//       is         "no" or "yes": the usual ways of saying it are in app.js
//       has        more of them for this one: the start of a word or more,
//                  separated by |, in lower case and without accents
//       did        what you said, for whoever has no microphone
//       ways       good ways to say it, the best one first
//       es, en     what they say back
//   }],
//   otra, fin    when they can't make out your reply, and the second time
// }
// Texts are { es, en }, or one text when it's the same in both. Nothing is
// gender-marked toward the learner.
window.VOSEA_AUDIOS = {
  "list": [
    {
      "id": "caro-jardin", "level": "A2",
      "who": "Caro", "sub": { "es": "la mamá de Juli, del jardín", "en": "Juli's mom, from preschool" },
      "voice": "elena", "tag": "casual, friendly",
      "lines": [
        { "es": "¡Hola! ¿Cómo andás? Che, te aviso por si no viste el grupo.",
          "en": "Hi! How's it going? Hey, I'm letting you know in case you didn't see the group chat.",
          "keep": [{ "phrase": "por si", "definition": "in case", "function": "otro", "example": "Llevá un abrigo, por si refresca." }] },
        { "es": "Mañana en el jardín hay jornada, así que los chicos salen antes, a las doce y media.",
          "en": "Tomorrow there's a teacher training day at the preschool, so the kids get out early, at twelve thirty.",
          "keep": [{ "word": "jornada", "definition": "workday; teacher training day (at school)", "part_of_speech": "sustantivo", "gender": "femenino", "notes": "si hay jornada, los chicos no van o salen antes", "example": "Fue una jornada larga. / Mañana hay jornada y no hay clases." }] },
        { "es": "Ah, y la seño pidió que lleven una foto de la familia y algo rico para compartir.",
          "en": "Oh, and the teacher asked them to bring a family photo and something tasty to share.",
          "keep": [{ "word": "seño", "definition": "teacher (what kids and parents call her)", "part_of_speech": "sustantivo", "gender": "femenino", "register": "coloquial", "notes": "de «señorita»; en el jardín y la primaria", "example": "La seño dice que hoy se portaron bien." }], "gap": 0.6 },
        { "es": "Yo a esa hora estoy en el laburo y no llego. ¿Vos podrías buscar a Juli también?",
          "en": "I'm at work at that time and I won't make it. Could you pick Juli up too?",
          "keep": [{ "word": "laburo", "definition": "work, job (slang)", "part_of_speech": "sustantivo", "gender": "masculino", "register": "lunfardo", "notes": "Del italiano «lavoro». Laburar = trabajar.", "example": "Mañana tengo mucho laburo." },
            { "phrase": "No llego", "definition": "I won't make it (in time)", "function": "otro", "example": "Empiecen sin mí, que no llego." }] },
        { "es": "Si no podés, no pasa nada, le digo a mi vieja. Bueno, avisame, ¿dale? ¡Beso!",
          "en": "If you can't, no problem, I'll ask my mom. Well, let me know, OK? Kisses!",
          "keep": [{ "phrase": "No pasa nada", "definition": "no problem, don't worry about it", "function": "cortesía", "register": "coloquial", "example": "—Perdón por la hora. —No pasa nada." },
            { "word": "vieja", "definition": "mom (informal)", "part_of_speech": "sustantivo", "gender": "femenino", "register": "coloquial", "notes": "mi viejo = mi papá; con cariño", "example": "El domingo almorzamos en lo de mi vieja." }] }
      ],
      "q": [
        { "q": "¿A qué hora salen los chicos mañana?", "ok": "A las doce y media", "no": ["A las doce", "A las dos y media"], "at": 1 },
        { "q": "¿Qué tienen que llevar?", "ok": "Una foto de la familia y algo rico", "no": ["Una foto de la familia y un abrigo", "Un libro y algo rico"], "at": 2 }
      ],
      "say": {
        "cue": "Tell Caro if you can pick up Juli too.",
        "to": [
          { "is": "no", "did": { "es": "Que no puedo", "en": "That I can't" },
            "ways": ["Uy, mañana no puedo. ¡Perdón!", "No llego, yo también trabajo.", "Perdoná, justo mañana no puedo.", "Uy, no voy a poder."],
            "es": "No pasa nada, le digo a mi vieja. ¡Gracias igual!", "en": "No problem, I'll ask my mom. Thanks anyway!" },
          { "is": "yes", "has": "busc|paso\\b|recoj|recog|la llevo|la traigo|a los dos|por los dos", "did": { "es": "Que sí", "en": "Yes" },
            "ways": ["Dale, yo los busco a los dos.", "Sí, obvio. Yo busco a Juli también.", "Dale, no hay problema, los busco yo.", "Quedate tranquila, paso a buscar a los dos."],
            "es": "¡Mil gracias! Te debo una.", "en": "Thank you so much! I owe you one." }
        ]
      }
    },
    {
      "id": "daniel-plomero", "level": "A2",
      "who": "Daniel", "sub": { "es": "el plomero", "en": "the plumber" },
      "voice": "tomas", "tag": "casual, friendly",
      "lines": [
        { "es": "Hola, ¿qué tal? Te habla Daniel, el plomero, por la canilla de la cocina.",
          "en": "Hi, how are you? This is Daniel, the plumber, about the kitchen faucet.",
          "keep": [{ "word": "canilla", "definition": "faucet, tap", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Cerrá bien la canilla." }] },
        { "es": "Mirá, hoy no llego: se me complicó un trabajo en Caballito.",
          "en": "Look, I won't make it today: a job in Caballito got complicated.",
          "keep": [{ "phrase": "Se me complicó", "definition": "something came up; it got complicated for me", "function": "otro", "example": "Perdón, se me complicó y no pude ir." }] },
        { "es": "¿Te queda bien mañana a la mañana? Paso entre las nueve y las once.",
          "en": "Does tomorrow morning work for you? I'll stop by between nine and eleven.",
          "keep": [{ "phrase": "¿Te queda bien?", "definition": "does that work for you?", "function": "pregunta", "example": "¿Te queda bien el martes a las seis?" }], "gap": 0.6 },
        { "es": "El repuesto lo compro yo. Con la mano de obra, te sale sesenta lucas.",
          "en": "I'll buy the part. With labor, it comes to sixty thousand pesos.",
          "keep": [{ "word": "repuesto", "definition": "spare part, replacement part", "part_of_speech": "sustantivo", "gender": "masculino", "example": "No consigo el repuesto del lavarropas." },
            { "word": "mano de obra", "definition": "labor (the work, as a cost)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "La mano de obra es lo más caro." },
            { "word": "luca", "definition": "a thousand pesos (slang)", "part_of_speech": "sustantivo", "gender": "femenino", "register": "lunfardo", "example": "La entrada sale diez lucas." }], "gap": 0.6 },
        { "es": "Una cosa: antes de las nueve, cerrá la llave de paso. Está abajo de la pileta, a la derecha.",
          "en": "One thing: before nine, close the shutoff valve. It's under the sink, on the right.",
          "keep": [{ "word": "llave de paso", "definition": "shutoff valve (water or gas)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Si te vas de viaje, cerrá la llave de paso." },
            { "word": "pileta", "definition": "swimming pool; sink", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Los chicos están en la pileta. / Dejá los platos en la pileta." }] },
        { "es": "Cualquier cosa, avisame. ¡Un abrazo!",
          "en": "If anything comes up, let me know. Take care!",
          "keep": [{ "phrase": "Cualquier cosa, avisame", "definition": "if anything comes up, let me know", "function": "cortesía", "register": "coloquial", "example": "Estoy en casa toda la tarde. Cualquier cosa, avisame." }] }
      ],
      "q": [
        { "q": "¿Cuándo puede ir a tu casa?", "ok": "Mañana a la mañana", "no": ["Hoy a la mañana", "Mañana a la tarde"], "at": 2 },
        { "q": "¿Cuánto sale el arreglo?", "ok": "$60.000", "no": ["$6.000", "$70.000"], "at": 3 }
      ],
      "say": {
        "cue": "Tell Daniel if tomorrow morning works for you.",
        "to": [
          { "is": "no", "has": "a la tarde|a la noche|mas tarde|mas temprano|pasado|la semana que viene|el (?:lunes|martes|miercoles|jueves|viernes|sabado)", "did": { "es": "Que no puedo", "en": "That I can't" },
            "ways": ["Mañana no puedo. ¿Podés el jueves?", "Uy, a la mañana no estoy. ¿Y a la tarde?", "Mañana trabajo. ¿Puede ser otro día?", "Se me complica mañana. ¿Qué otro día podés?"],
            "es": "Dale, no hay drama. Decime qué día te queda bien y arreglamos.", "en": "Sure, no problem. Tell me what day works for you and we'll set it up." },
          { "is": "yes", "has": "espero|me (?:queda|viene|sirve)|nos vemos|hasta manana|veni(?:te)?\\b|a la manana estoy|estoy (?:en casa|todo el dia)|voy a estar", "did": { "es": "Que sí", "en": "Yes" },
            "ways": ["Dale, te espero mañana.", "Sí, me queda bien. Nos vemos mañana.", "Perfecto, a la mañana estoy.", "Buenísimo, te espero a partir de las nueve."],
            "es": "Buenísimo, mañana estoy ahí. ¡Chau, chau!", "en": "Great, I'll be there tomorrow. Bye!" }
        ]
      }
    }
  ],
  "otra": { "es": "¿Cómo? Se escuchó cortado. ¿Me lo repetís?", "en": "What? It came through choppy. Can you say that again?" },
  "fin": { "es": "Bueno, dale, después hablamos. ¡Chau, chau!", "en": "OK, well, let's talk later. Bye!" }
};
