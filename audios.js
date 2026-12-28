// voseá — Audios: voice messages like the ones people send here (2026-12-26).
// You hear one without its text, answer a few questions, read it line by line,
// and answer it out loud if you want. Played by app.js's "Audios" section.
// Everything here is invented.
//
// window.VOSEA_AUDIOS = {
//   list: [{
//     id, level  the id is for good: it's in the practice history
//     who, sub   who sends it: the name, and who they are
//     voice      elena or tomas, until there's a better one
//     file, by   the message comes with its recording (2026-12-27):
//                audios/<id>.mp3, with all they say one thing after another
//                (the lines, the two answers, and otra and fin at the end).
//                file is where each one starts in it, in seconds, and at the
//                end where the last one stops: always in the middle of a
//                silence. by is whose voice it is. A new recording needs the
//                same text as here, and its own times
//     usted      true when they call you usted: they have their own otra and fin
//     premium    without a recording, the premium voice that suits who's
//                talking (2026-12-27): valeria (young, cheerful), mariana
//                (deep, clear, firm but sweet), agustin (natural, for a casual
//                chat) or diego (warm, for telling, explaining and selling).
//                The same gender as voice
//     mood       how it's read in either, in English: one or two words
//                (2026-12-27). It goes in front of every line, and after a
//                long one the voice says some words twice
//     tag        only in the first two: how they were read before the effects
//     place      what's heard behind, if anything (AUD_PLACES in app.js)
//     lines      what they say, a sentence or two each:
//       es, en     in Spanish, and what it means
//       v          the same words for the premium voice, with the effects in
//                  brackets ([laughs], [whispers]…), pauses (...) and capitals
//                  for emphasis. Without it, it reads es. One effect at most
//                  before the first word, for the same reason as the mood
//       keep       what's worth keeping, as in an import file (word or
//                  phrase, with its everyday definition first); show, when
//                  the article isn't el or la
//       gap        a longer pause after it, in seconds
//     q          the questions: q, ok (the right answer), no (the others),
//                at (the line that says it, from 0)
//     say        the reply: cue (in English, like the scenes) and to, what
//                you can say:
//       is         "no" or "yes" (the usual ways of saying them are in
//                  app.js), or two days, two ways of coming…
//       sure       only for "no": what can't be a yes here, checked first
//       has        more of them for this one. Both: the start of a word or
//                  more, separated by |, in lower case and without accents
//       did        what you said, for whoever has no microphone
//       ways       good ways to say it, the best one first
//       es, v, en  what they say back
//   }],
//   otra, fin    when they can't make out your reply, and the second time
//   usted        the same two, from whoever calls you usted
// }
// Texts are { es, en }, or one text when it's the same in both. Nothing is
// gender-marked toward the learner.
window.VOSEA_AUDIOS = {
  "list": [
    {
      "id": "caro-jardin", "level": "A2",
      "who": "Caro", "sub": { "es": "la mamá de Juli, del jardín", "en": "Juli's mom, from preschool" },
      "voice": "elena", "by": "Valeria", "file": [0.0, 4.32, 10.32, 15.84, 21.92, 27.76, 31.92, 35.44, 39.12, 43.12], "tag": "casual, friendly", "mood": "casual, warm",
      "lines": [
        { "es": "¡Hola! ¿Cómo andás? Che, te aviso por si no viste el grupo.",
          "v": "[cheerful] ¡Hola! ¿Cómo andás? Che, te aviso por si no viste el grupo.",
          "en": "Hi! How's it going? Hey, I'm letting you know in case you didn't see the group chat.",
          "keep": [{ "phrase": "por si", "definition": "in case", "function": "otro", "example": "Llevá un abrigo, por si refresca." }] },
        { "es": "Mañana en el jardín hay jornada, así que los chicos salen antes, a las doce y media.",
          "v": "Mañana en el jardín hay jornada, así que los chicos salen antes... a las doce y media.",
          "en": "Tomorrow there's a teacher training day at the preschool, so the kids get out early, at twelve thirty.",
          "keep": [{ "word": "jornada", "definition": "workday; teacher training day (at school)", "part_of_speech": "sustantivo", "gender": "femenino", "notes": "si hay jornada, los chicos no van o salen antes", "example": "Fue una jornada larga. / Mañana hay jornada y no hay clases." }] },
        { "es": "Ah, y la seño pidió que lleven una foto de la familia y algo rico para compartir.",
          "v": "[remembering] Ah, y la seño pidió que lleven una foto de la familia, y algo rico para compartir.",
          "en": "Oh, and the teacher asked them to bring a family photo and something tasty to share.",
          "keep": [{ "word": "seño", "definition": "teacher (what kids and parents call her)", "part_of_speech": "sustantivo", "gender": "femenino", "register": "coloquial", "notes": "de «señorita»; en el jardín y la primaria", "example": "La seño dice que hoy se portaron bien." }], "gap": 0.6 },
        { "es": "Yo a esa hora estoy en el laburo y no llego. ¿Vos podrías buscar a Juli también?",
          "v": "[sighs] Yo a esa hora estoy en el laburo y no llego. [hopeful] ¿Vos podrías buscar a Juli también?",
          "en": "I'm at work at that time and I won't make it. Could you pick Juli up too?",
          "keep": [{ "word": "laburo", "definition": "work, job (slang)", "part_of_speech": "sustantivo", "gender": "masculino", "register": "lunfardo", "notes": "Del italiano «lavoro». Laburar = trabajar.", "example": "Mañana tengo mucho laburo." },
            { "phrase": "No llego", "definition": "I won't make it (in time)", "function": "otro", "example": "Empiecen sin mí, que no llego." }] },
        { "es": "Si no podés, no pasa nada, le digo a mi vieja. Bueno, avisame, ¿dale? ¡Beso!",
          "v": "[reassuring] Si no podés, no pasa nada, le digo a mi vieja. [quickly] Bueno, avisame, ¿dale? [warmly] ¡Beso!",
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
            "es": "No pasa nada, le digo a mi vieja. ¡Gracias igual!", "v": "[warmly] No pasa nada, le digo a mi vieja. ¡Gracias igual!", "en": "No problem, I'll ask my mom. Thanks anyway!" },
          { "is": "yes", "has": "busc|paso\\b|recoj|recog|la llevo|la traigo|a los dos|por los dos", "did": { "es": "Que sí", "en": "Yes" },
            "ways": ["Dale, yo los busco a los dos.", "Sí, obvio. Yo busco a Juli también.", "Dale, no hay problema, los busco yo.", "Quedate tranquila, paso a buscar a los dos."],
            "es": "¡Mil gracias! Te debo una.", "v": "[relieved] ¡Mil gracias! [laughs] Te debo una.", "en": "Thank you so much! I owe you one." }
        ]
      }
    },
    {
      "id": "daniel-plomero", "level": "A2",
      "who": "Daniel", "sub": { "es": "el plomero", "en": "the plumber" },
      "voice": "tomas", "by": "Diego", "file": [0.0, 4.8, 9.76, 14.32, 19.84, 27.2, 30.48, 34.96, 38.32, 42.08, 45.76], "tag": "casual, friendly", "mood": "friendly, unhurried",
      "lines": [
        { "es": "Hola, ¿qué tal? Te habla Daniel, el plomero, por la canilla de la cocina.",
          "en": "Hi, how are you? This is Daniel, the plumber, about the kitchen faucet.",
          "keep": [{ "word": "canilla", "definition": "faucet, tap", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Cerrá bien la canilla." }] },
        { "es": "Mirá, hoy no llego: se me complicó un trabajo en Caballito.",
          "v": "[sighs] Mirá, hoy no llego: se me complicó un trabajo en Caballito.",
          "en": "Look, I won't make it today: a job in Caballito got complicated.",
          "keep": [{ "phrase": "Se me complicó", "definition": "something came up; it got complicated for me", "function": "otro", "example": "Perdón, se me complicó y no pude ir." }] },
        { "es": "¿Te queda bien mañana a la mañana? Paso entre las nueve y las once.",
          "v": "[apologetic] ¿Te queda bien mañana a la mañana? Paso entre las nueve y las once.",
          "en": "Does tomorrow morning work for you? I'll stop by between nine and eleven.",
          "keep": [{ "phrase": "¿Te queda bien?", "definition": "does that work for you?", "function": "pregunta", "example": "¿Te queda bien el martes a las seis?" }], "gap": 0.6 },
        { "es": "El repuesto lo compro yo. Con la mano de obra, te sale sesenta lucas.",
          "v": "El repuesto lo compro yo. Con la mano de obra, te sale... sesenta lucas.",
          "en": "I'll buy the part. With labor, it comes to sixty thousand pesos.",
          "keep": [{ "word": "repuesto", "definition": "spare part, replacement part", "part_of_speech": "sustantivo", "gender": "masculino", "example": "No consigo el repuesto del lavarropas." },
            { "word": "mano de obra", "definition": "labor (the work, as a cost)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "La mano de obra es lo más caro." },
            { "word": "luca", "definition": "a thousand pesos (slang)", "part_of_speech": "sustantivo", "gender": "femenino", "register": "lunfardo", "example": "La entrada sale diez lucas." }], "gap": 0.6 },
        { "es": "Una cosa: antes de las nueve, cerrá la llave de paso. Está abajo de la pileta, a la derecha.",
          "v": "[remembering] Una cosa: antes de las nueve, cerrá la llave de paso. [slowly, clearly] Está abajo de la pileta, a la derecha.",
          "en": "One thing: before nine, close the shutoff valve. It's under the sink, on the right.",
          "keep": [{ "word": "llave de paso", "definition": "shutoff valve (water or gas)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Si te vas de viaje, cerrá la llave de paso." },
            { "word": "pileta", "definition": "swimming pool (also the kitchen sink)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Los chicos están en la pileta. / Dejá los platos en la pileta." }] },
        { "es": "Cualquier cosa, avisame. ¡Un abrazo!",
          "v": "Cualquier cosa, avisame. [warmly] ¡Un abrazo!",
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
            "es": "Buenísimo, mañana estoy ahí. ¡Chau, chau!", "v": "[pleased] Buenísimo, mañana estoy ahí. ¡Chau, chau!", "en": "Great, I'll be there tomorrow. Bye!" }
        ]
      }
    },
    {
      "id": "lu-cena", "level": "A2",
      "who": "Lu", "sub": { "es": "una amiga", "en": "a friend" },
      "voice": "elena", "by": "Valeria", "file": [0.0, 7.12, 13.76, 20.56, 27.2, 35.2, 42.16, 49.44, 55.92, 61.52, 65.76, 70.8], "mood": "hoarse, tired",
      "lines": [
        { "es": "Hola, ¿cómo estás? Perdoná la voz, estoy re engripada.",
          "v": "[coughs] Hola, ¿cómo estás? [sniffles] Perdoná la voz, estoy RE engripada.",
          "en": "Hi, how are you? Sorry about my voice, I've got a really bad flu.",
          "keep": [{ "word": "engripado", "definition": "down with the flu", "part_of_speech": "adjetivo", "gender": "", "example": "Mi hermano está engripado y no fue a trabajar." }] },
        { "es": "Me empezó ayer a la tarde con dolor de garganta, y a la noche ya tenía fiebre.",
          "en": "It started yesterday afternoon with a sore throat, and by night I already had a fever.",
          "keep": [{ "word": "dolor de garganta", "definition": "sore throat", "part_of_speech": "sustantivo", "gender": "masculino", "example": "¿Tenés algo para el dolor de garganta?" }] },
        { "es": "Así que hoy no voy a poder ir a cenar. ¡Qué bronca! Con las ganas que tenía…",
          "v": "[sighs] Así que hoy no voy a poder ir a cenar. [frustrated] ¡Qué BRONCA! Con las ganas que tenía...",
          "en": "So I won't be able to go to dinner tonight. It makes me so mad! I was really looking forward to it…",
          "keep": [{ "phrase": "¡Qué bronca!", "definition": "how annoying!; that makes me so mad!", "function": "sorpresa", "register": "coloquial", "example": "Perdí el tren por un minuto. ¡Qué bronca!" }], "gap": 0.5 },
        { "es": "¿Qué te parece si lo dejamos para el sábado que viene? Ahí ya voy a estar bien, espero.",
          "v": "[hopeful] ¿Qué te parece si lo dejamos para el sábado que viene? Ahí ya voy a estar bien... [weak laugh] espero.",
          "en": "How about leaving it for next Saturday? I'll be fine by then, I hope.",
          "keep": [{ "phrase": "¿Qué te parece si…?", "definition": "how about if…?", "function": "pregunta", "example": "¿Qué te parece si vamos al cine?" }] },
        { "es": "Eso sí: hay que avisar en el restaurante antes de las seis. La reserva está a mi nombre, para las nueve.",
          "v": "Eso sí: hay que avisar en el restaurante antes de las SEIS. [sniffles] La reserva está a mi nombre, para las nueve.",
          "en": "One thing, though: we have to let the restaurant know before six. The reservation is under my name, for nine.",
          "keep": [{ "phrase": "Eso sí", "definition": "one thing, though; that said", "function": "muletilla", "example": "El depto es hermoso. Eso sí, es caro." },
            { "word": "reserva", "definition": "reservation, booking", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Tenemos una reserva para cuatro." }] },
        { "es": "¿Podrías llamar vos? Yo casi no puedo hablar. Ahora te paso el número.",
          "v": "¿Podrías llamar vos? [coughs] Yo casi no puedo hablar. Ahora te paso el número.",
          "en": "Could you call? I can hardly talk. I'll send you the number now.",
          "keep": [{ "phrase": "Te paso el número", "definition": "I'll send you the number", "function": "otro", "notes": "pasar = mandar: te paso la dirección, te paso la foto", "example": "Conozco un buen electricista. Te paso el número." }] },
        { "es": "Bueno, me vuelvo a la cama. ¡Perdón, y un beso enorme!",
          "v": "[yawns] Bueno, me vuelvo a la cama. [sniffles] ¡Perdón, y un beso enorme!",
          "en": "OK, I'm going back to bed. Sorry, and a big kiss!" }
      ],
      "q": [
        { "q": "¿Por qué Lu no puede ir a cenar?", "ok": "Porque tiene gripe", "no": ["Porque tiene que trabajar", "Porque no hay lugar"], "at": 0 },
        { "q": "¿Para cuándo quiere dejar la cena?", "ok": "Para el sábado que viene", "no": ["Para mañana a la noche", "Para el domingo que viene"], "at": 3 },
        { "q": "¿Qué hay que hacer antes de las seis?", "ok": "Llamar al restaurante", "no": ["Llamar a un médico", "Pasar a buscar a Lu"], "at": 4 }
      ],
      "say": {
        "cue": "Tell Lu if you can call the restaurant.",
        "to": [
          { "is": "no", "has": "bateria|escrib|les mandas|en una reunion", "did": { "es": "Que no puedo", "en": "That I can't" },
            "ways": ["Uy, ahora no puedo. ¿Les escribís vos?", "Estoy en una reunión, no puedo llamar.", "Perdoná, no tengo batería.", "Uy, se me complica. ¿Les mandás un mensaje?"],
            "es": "No te preocupes, les escribo yo. ¡Beso!", "v": "[sniffles] No te preocupes, les escribo yo. [coughs] ¡Beso!", "en": "Don't worry, I'll text them. Kisses!" },
          { "is": "yes", "has": "llamo|aviso yo|yo (?:les )?aviso|pasame el numero|me encargo|(?:cambio|cancelo) la reserva", "did": { "es": "Que llamo yo", "en": "That I'll call" },
            "ways": ["Dale, llamo yo. ¡Que te mejores!", "Sí, obvio, yo los llamo. Descansá.", "Quedate tranquila, llamo ahora mismo.", "Sí, pasame el número y llamo."],
            "es": "¡Ay, gracias! Sos lo más. Cuando esté mejor te llamo.", "v": "[relieved] ¡Ay, gracias! Sos lo MÁS. [coughs] Cuando esté mejor te llamo.", "en": "Aw, thanks! You're the best. I'll call you when I'm feeling better." }
        ]
      }
    },
    {
      "id": "lucas-pedido", "level": "A2",
      "who": "Lucas", "sub": { "es": "el repartidor", "en": "the delivery guy" },
      "voice": "tomas", "by": "Agustín", "file": [0.0, 5.92, 12.4, 18.48, 23.84, 28.24, 33.36, 37.52, 41.28, 45.2, 48.64, 51.92], "mood": "hurried, friendly",
      "place": "calle",
      "lines": [
        { "es": "Hola, ¿qué tal? Te traigo el pedido. Estoy abajo, en la puerta, pero no anda el timbre.",
          "v": "[panting] Hola, ¿qué tal? Te traigo el pedido. Estoy abajo, en la puerta... pero no anda el timbre.",
          "en": "Hi, how are you? I have your order. I'm downstairs, at the door, but the doorbell isn't working.",
          "keep": [{ "word": "timbre", "definition": "doorbell", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Tocaron el timbre. ¿Abrís vos?" },
            { "phrase": "No anda", "definition": "it doesn't work, it's not working", "function": "otro", "notes": "andar = funcionar", "example": "La heladera no anda." }] },
        { "es": "Toqué tres veces en el séptimo A, y nada. Te llamé también, pero me da ocupado.",
          "v": "Toqué TRES veces en el séptimo A, y nada. [sighs] Te llamé también, pero me da ocupado.",
          "en": "I rang apartment 7A three times, and nothing. I called you too, but the line's busy.",
          "keep": [{ "phrase": "Me da ocupado", "definition": "the line's busy", "function": "otro", "example": "Llamé dos veces y me da ocupado." }] },
        { "es": "No lo puedo dejar con el encargado porque no hay nadie, y encima se largó a llover.",
          "v": "No lo puedo dejar con el encargado porque no hay nadie, [thunder rumbling] y encima se largó a llover.",
          "en": "I can't leave it with the super because there's nobody there, and on top of that it's started to rain.",
          "keep": [{ "phrase": "Se largó a llover", "definition": "it started to rain (all of a sudden)", "function": "otro", "register": "coloquial", "example": "Salí sin paraguas y se largó a llover." }] },
        { "es": "Son dos bolsas y una bebida. Todo junto son veintitrés mil cuatrocientos.",
          "v": "Son dos bolsas y una bebida. Todo junto son... veintitrés mil cuatrocientos.",
          "en": "It's two bags and a drink. All together it's twenty-three thousand four hundred." },
        { "es": "Si pagás en efectivo, traé justo, por favor, que no tengo cambio.",
          "v": "[apologetic] Si pagás en efectivo, traé justo, por favor, que no tengo cambio.",
          "en": "If you're paying in cash, please bring the exact amount, because I don't have change.",
          "keep": [{ "phrase": "Traé justo", "definition": "bring the exact amount", "function": "otro", "example": "Traé justo, que no hay cambio." }] },
        { "es": "Tengo la moto en doble fila, así que te espero cinco minutos, ¿puede ser?",
          "v": "Tengo la moto en doble fila, [car horn honking] así que te espero cinco minutos, ¿puede ser?",
          "en": "My motorcycle's double-parked, so I'll wait five minutes, OK?",
          "keep": [{ "phrase": "en doble fila", "definition": "double-parked", "function": "otro", "example": "No podés dejar el auto en doble fila." }] },
        { "es": "Soy el de la campera roja. ¡Gracias, eh!",
          "v": "[laughs] Soy el de la campera roja. ¡Gracias, eh!",
          "en": "I'm the one in the red jacket. Thanks!",
          "keep": [{ "word": "campera", "definition": "jacket", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Llevate la campera, que a la noche refresca." }] }
      ],
      "q": [
        { "q": "¿Qué es lo que no funciona?", "ok": "El timbre", "no": ["El ascensor", "La moto"], "at": 0 },
        { "q": "¿Cuánto hay que pagar?", "ok": "$23.400", "no": ["$22.400", "$23.600"], "at": 3 },
        { "q": "¿Cuánto tiempo te espera?", "ok": "Cinco minutos", "no": ["Dos minutos", "Quince minutos"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Lucas if you're coming down.",
        "to": [
          { "is": "no", "has": "subir|subis|subi\\b|te abro", "did": { "es": "Que no puedo bajar", "en": "That I can't come down" },
            "ways": ["No puedo bajar. ¿Podés subir?", "Estoy con los chicos. ¿Subís vos, por favor?", "Uy, ahora no puedo. ¿Podrías subir?", "¿Podés subir? Te abro desde acá."],
            "es": "Dale, no hay drama. Abrime y subo.", "v": "[panting] Dale, no hay drama. Abrime y subo.", "en": "Sure, no problem. Buzz me in and I'll come up." },
          { "is": "yes", "has": "bajo|bajando|ahi voy|ya voy|voy\\b|(?:un|dos|tres|cinco) minutos?|esperame", "did": { "es": "Que ya bajo", "en": "That I'm coming down" },
            "ways": ["Sí, ya bajo.", "Dale, bajo en dos minutos.", "Ahí voy, gracias.", "Ya voy, esperame un minuto."],
            "es": "Buenísimo, acá te espero. Traé paraguas, ¿eh?", "v": "[pleased] Buenísimo, acá te espero. [chuckles] Traé paraguas, ¿eh?", "en": "Great, I'll wait here. Bring an umbrella, OK?" }
        ]
      }
    },
    {
      "id": "susana-vecina", "level": "A2",
      "who": "Susana", "sub": { "es": "la vecina del cuarto B", "en": "the neighbor in 4B" },
      "voice": "elena", "by": "Gladys", "file": [0.0, 4.88, 11.92, 22.0, 27.52, 33.2, 38.32, 45.52, 50.96, 54.64, 58.64, 62.64], "mood": "warm, chatty",
      "place": "casa",
      "lines": [
        { "es": "¡Hola! ¿Cómo te va? Soy Susana, la vecina del cuarto B.",
          "v": "[cheerful] ¡Hola! ¿Cómo te va? Soy Susana, la vecina del cuarto B.",
          "en": "Hi! How are you? It's Susana, your neighbor from 4B." },
        { "es": "Mirá, hoy a la mañana vino el cartero y no había nadie en tu casa, así que el paquete lo recibí yo.",
          "en": "Look, the mail carrier came this morning and there was nobody at your place, so I took the package.",
          "keep": [{ "word": "cartero", "definition": "mail carrier", "part_of_speech": "sustantivo", "gender": "masculino", "example": "El cartero pasa a la mañana." }] },
        { "es": "Es una caja grande, y pesa, ¿eh? La tengo acá, en el comedor. ¡Pancho, callate! Perdón, es el perro.",
          "v": "Es una caja GRANDE... y pesa, ¿eh? La tengo acá, en el comedor. [dog barking] [shouts] ¡Pancho, CALLATE! [laughs] Perdón, es el perro.",
          "en": "It's a big box, and it's heavy! I have it here, in the dining room. Pancho, be quiet! Sorry, that's the dog.",
          "keep": [{ "phrase": "¡Callate!", "definition": "be quiet!, shut up!", "function": "otro", "register": "coloquial", "example": "¡Callate un poco, que no escucho!" }] },
        { "es": "Pasá cuando quieras, pero antes de las siete, porque después me voy a lo de mi hermana.",
          "en": "Come by whenever you like, but before seven, because after that I'm going to my sister's.",
          "keep": [{ "phrase": "a lo de", "definition": "to (someone's) place", "function": "otro", "notes": "en lo de = at (someone's) place", "example": "El domingo vamos a lo de mis suegros." }] },
        { "es": "Si no, mañana estoy toda la mañana. A la tarde no, que tengo gimnasia.",
          "v": "Si no, mañana estoy toda la mañana. [proudly] A la tarde no, que tengo gimnasia.",
          "en": "Otherwise, tomorrow I'll be here all morning. Not in the afternoon, I have my exercise class.",
          "keep": [{ "word": "gimnasia", "definition": "exercise class; gym class (at school)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Los martes y jueves hago gimnasia." }] },
        { "es": "Ah, y tocá fuerte el timbre, que con la tele no escucho nada.",
          "v": "[laughs] Ah, y tocá FUERTE el timbre, que con la tele no escucho nada.",
          "en": "Oh, and ring the bell hard, because with the TV on I can't hear a thing." },
        { "es": "De paso te doy un pedazo de budín que hice ayer, que me salió riquísimo. ¡Besos a todos!",
          "v": "[delighted] De paso te doy un pedazo de budín que hice ayer, que me salió RIQUÍSIMO. [warmly] ¡Besos a todos!",
          "en": "And while you're here I'll give you a piece of the cake I made yesterday, it came out delicious. Kisses to everyone!",
          "keep": [{ "phrase": "de paso", "definition": "while you're at it; on the way", "function": "otro", "example": "Voy al súper y de paso compro pan." },
            { "word": "budín", "definition": "loaf cake, pound cake", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Hice un budín de limón para el mate." }] }
      ],
      "q": [
        { "q": "¿Qué tiene Susana en su casa?", "ok": "Un paquete tuyo", "no": ["Una carta tuya", "Las llaves de tu casa"], "at": 1 },
        { "q": "¿Hasta qué hora podés pasar hoy?", "ok": "Hasta las siete", "no": ["Hasta las seis", "Hasta las nueve"], "at": 3 },
        { "q": "¿Por qué hay que tocar fuerte el timbre?", "ok": "Porque está con la tele", "no": ["Porque está durmiendo", "Porque el timbre no anda"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Susana if you can stop by today.",
        "to": [
          { "is": "no", "sure": "manana|hoy no", "has": "vuelvo tarde|llego tarde", "did": { "es": "Que hoy no puedo", "en": "That I can't today" },
            "ways": ["Hoy no llego. ¿Puedo pasar mañana?", "Gracias, Susana, pero hoy no puedo. Paso mañana.", "Hoy vuelvo tarde. ¿Paso mañana a la mañana?", "Uy, hoy se me complica. Mañana paso sin falta."],
            "es": "Perfecto, mañana te espero. ¡Pero el budín no te lo prometo!", "v": "Perfecto, mañana te espero. [laughs] ¡Pero el budín no te lo prometo!", "en": "Perfect, I'll see you tomorrow. But I can't promise there'll be any cake left!" },
          { "is": "yes", "has": "paso|voy|bajo|subo|en un rato|ahora|antes de las siete|esta tarde|hoy a la tarde", "did": { "es": "Que paso hoy", "en": "That I'll stop by today" },
            "ways": ["Sí, paso en un rato. ¡Gracias!", "Dale, paso antes de las siete.", "¡Qué amable! Ahora voy.", "Sí, hoy a la tarde paso."],
            "es": "¡Dale! Entonces ya te corto el budín.", "v": "[delighted] ¡Dale! Entonces ya te corto el budín.", "en": "Great! Then I'll go cut you some cake." }
        ]
      }
    },
    {
      "id": "fede-futbol", "level": "A2",
      "who": "Fede", "sub": { "es": "un amigo", "en": "a friend" },
      "voice": "tomas", "by": "Agustín", "file": [0.0, 5.6, 10.88, 15.92, 21.12, 26.0, 30.24, 36.08, 40.32, 44.08, 47.84, 51.36], "mood": "energetic, friendly",
      "lines": [
        { "es": "¡Hola! ¿Todo bien? Che, ¿te prendés a un fútbol esta noche? Nos falta uno.",
          "v": "[excited] ¡Hola! ¿Todo bien? Che, ¿te prendés a un fútbol esta noche? [pleading] Nos falta UNO.",
          "en": "Hi! Everything OK? Hey, are you up for a soccer game tonight? We're one short.",
          "keep": [{ "phrase": "¿Te prendés?", "definition": "are you in?, do you want to join?", "function": "pregunta", "register": "coloquial", "example": "Vamos a comer una pizza. ¿Te prendés?" }] },
        { "es": "Es que se bajó Nacho. Se lastimó la rodilla, y quedamos nueve.",
          "v": "[sighs] Es que se bajó Nacho. Se lastimó la rodilla, y quedamos nueve.",
          "en": "It's because Nacho dropped out. He hurt his knee, and that leaves nine of us.",
          "keep": [{ "phrase": "Se bajó", "definition": "he/she dropped out, backed out", "function": "otro", "register": "coloquial", "notes": "también: he/she got off (the bus)", "example": "Éramos seis, pero Lu se bajó a último momento." },
            { "word": "rodilla", "definition": "knee", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Me duele la rodilla cuando corro." }] },
        { "es": "Jugamos a las nueve, en una canchita que está abajo de la autopista, en San Cristóbal.",
          "en": "We play at nine, at a little field under the freeway, in San Cristóbal.",
          "keep": [{ "word": "canchita", "definition": "small soccer field (you rent it by the hour)", "part_of_speech": "sustantivo", "gender": "femenino", "register": "coloquial", "notes": "de «cancha»", "example": "Alquilamos la canchita los jueves a la noche." },
            { "word": "autopista", "definition": "highway, freeway", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Por la autopista llegás en veinte minutos." }] },
        { "es": "Sale ocho lucas por cabeza, y después comemos unas pizzas en el bar de la esquina.",
          "v": "Sale ocho lucas por cabeza, [tempting] y después comemos unas PIZZAS en el bar de la esquina.",
          "en": "It's eight thousand pesos each, and afterwards we have some pizza at the bar on the corner.",
          "keep": [{ "phrase": "por cabeza", "definition": "each, per person", "function": "otro", "register": "coloquial", "example": "La cena salió veinte lucas por cabeza." }] },
        { "es": "No hace falta jugar bien, ¿eh? Nosotros somos malísimos.",
          "v": "[laughs] No hace falta jugar bien, ¿eh? Nosotros somos MALÍSIMOS.",
          "en": "You don't have to be any good, you know. We're terrible.",
          "keep": [{ "phrase": "No hace falta", "definition": "there's no need; you don't have to", "function": "otro", "example": "No hace falta traer nada." }] },
        { "es": "Traé una remera blanca y una negra, así armamos los equipos ahí.",
          "en": "Bring a white T-shirt and a black one, so we can make up the teams there.",
          "keep": [{ "word": "remera", "definition": "T-shirt", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Me compré una remera verde." }] },
        { "es": "Si querés, te paso a buscar a las ocho y media. Pero avisame rápido, que si no, busco a otro.",
          "v": "Si querés, te paso a buscar a las ocho y media. [urgently] Pero avisame RÁPIDO, que si no, busco a otro.",
          "en": "I can pick you up at eight thirty if you want. But let me know quickly, or I'll look for someone else.",
          "keep": [{ "phrase": "Te paso a buscar", "definition": "I'll pick you up", "function": "otro", "example": "Te paso a buscar por tu casa a las ocho." }] }
      ],
      "q": [
        { "q": "¿Por qué les falta uno?", "ok": "Porque Nacho se lastimó", "no": ["Porque Nacho está de viaje", "Porque Nacho trabaja"], "at": 1 },
        { "q": "¿Qué hay que llevar?", "ok": "Dos remeras, una blanca y una negra", "no": ["Dos remeras blancas", "Una remera blanca y una pelota"], "at": 5 },
        { "q": "¿A qué hora te pasa a buscar?", "ok": "A las ocho y media", "no": ["A las nueve", "A las nueve y media"], "at": 6 }
      ],
      "say": {
        "cue": "Tell Fede if you're in for tonight.",
        "to": [
          { "is": "no", "sure": "la proxima|no juego(?! bien)|no me (?:gusta|prendo|sumo)|me (?:duele|lastime)", "has": "una cena|salgo tarde|estoy (?:muert|cansad)", "did": { "es": "Que no puedo", "en": "That I can't" },
            "ways": ["Uy, hoy no puedo. ¡La próxima!", "Esta noche tengo una cena, perdón.", "No llego, salgo tarde del trabajo.", "Me encantaría, pero me duele la espalda."],
            "es": "Uh, qué lástima. La próxima no me fallás, ¿eh?", "v": "[disappointed] Uh, qué lástima. [playful] La próxima no me fallás, ¿eh?", "en": "Aw, too bad. Next time you're not getting out of it, OK?" },
          { "is": "yes", "has": "me prendo|me sumo|me anoto|voy|juego|me pasas a buscar|pasame a buscar|nos vemos|ahi estoy|cuenten conmigo", "did": { "es": "Que me prendo", "en": "That I'm in" },
            "ways": ["¡Dale, me prendo!", "Sí, voy. ¿Me pasás a buscar?", "De una, contá conmigo.", "Dale, nos vemos a las nueve."],
            "es": "¡Grande! A las ocho y media estoy en tu puerta.", "v": "[excited] ¡GRANDE! A las ocho y media estoy en tu puerta.", "en": "Awesome! I'll be at your door at eight thirty." }
        ]
      }
    },
    {
      "id": "vicky-cumple", "level": "A2",
      "who": "Vicky", "sub": { "es": "la mamá de Olivia", "en": "Olivia's mom" },
      "voice": "elena", "by": "Valeria", "file": [0.0, 5.2, 10.72, 15.36, 22.32, 27.12, 32.48, 38.0, 42.64, 47.6, 51.12, 54.56], "mood": "cheerful, busy",
      "lines": [
        { "es": "¡Hola! Soy Vicky, la mamá de Olivia. ¿Sabés que el sábado cumple cinco?",
          "v": "[excited] ¡Hola! Soy Vicky, la mamá de Olivia. ¿Sabés que el sábado cumple CINCO?",
          "en": "Hi! It's Vicky, Olivia's mom. Did you know she's turning five on Saturday?" },
        { "es": "Lo festejamos en un salón, en Villa Crespo, de cuatro a siete. Ahora te mando la dirección.",
          "en": "We're having the party at a party room in Villa Crespo, from four to seven. I'll send you the address now.",
          "keep": [{ "word": "salón", "definition": "hall, large room; party room", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Alquilamos un salón para el cumpleaños." }] },
        { "es": "Va a haber un mago y un pelotero, así que vengan con ropa cómoda.",
          "v": "Va a haber un MAGO, y un pelotero, así que vengan con ropa cómoda.",
          "en": "There's going to be a magician and a ball pit, so wear comfortable clothes.",
          "keep": [{ "word": "mago", "definition": "magician", "part_of_speech": "sustantivo", "gender": "masculino", "example": "El mago sacó una paloma del sombrero." },
            { "word": "pelotero", "definition": "ball pit; indoor playground (with a ball pit)", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Los chicos no querían salir del pelotero." }] },
        { "es": "Los grandes también se pueden quedar: hay café y empanadas. ¡Olivia, bajate de ahí! Perdón.",
          "v": "Los grandes también se pueden quedar: hay café y empanadas. [shouts] ¡OLIVIA, bajate de ahí! [laughs] Perdón.",
          "en": "The grown-ups can stay too: there's coffee and empanadas. Olivia, get down from there! Sorry.",
          "keep": [{ "phrase": "los grandes", "definition": "the grown-ups", "function": "otro", "notes": "para los chicos, los adultos", "example": "Los grandes comen adentro y los chicos en el patio." }] },
        { "es": "Avisame si alguno es celíaco o no puede comer algo, así lo tengo en cuenta.",
          "en": "Let me know if anyone is celiac or can't eat something, so I can keep it in mind.",
          "keep": [{ "word": "celíaco", "definition": "celiac (can't eat gluten)", "part_of_speech": "adjetivo", "gender": "", "example": "Mi hija es celíaca. ¿Tienen algo sin harina?" },
            { "phrase": "Lo tengo en cuenta", "definition": "I'll keep it in mind", "function": "otro", "example": "Gracias por el consejo, lo tengo en cuenta." }] },
        { "es": "Y por el regalo no te hagas drama, en serio. Ella solo quiere jugar con sus amigos.",
          "v": "[sincere] Y por el regalo no te hagas drama, en SERIO. Ella solo quiere jugar con sus amigos.",
          "en": "And don't worry about a present, seriously. She just wants to play with her friends.",
          "keep": [{ "phrase": "No te hagas drama", "definition": "don't worry about it", "function": "cortesía", "register": "coloquial", "example": "—Llego tarde, perdón. —No te hagas drama." }] },
        { "es": "Necesito saber cuántos somos antes del jueves. ¡Ojalá puedan! ¡Beso!",
          "v": "Necesito saber cuántos somos antes del jueves. [hopeful] ¡Ojalá puedan! [warmly] ¡Beso!",
          "en": "I need to know how many we are before Thursday. I hope you can come! Kisses!",
          "keep": [{ "phrase": "¡Ojalá puedan!", "definition": "I hope you (all) can!", "function": "cortesía", "notes": "ojalá + subjuntivo", "example": "Es el domingo a la tarde. ¡Ojalá puedan!" }] }
      ],
      "q": [
        { "q": "¿Dónde es el cumpleaños?", "ok": "En un salón", "no": ["En la casa de Olivia", "En una plaza"], "at": 1 },
        { "q": "¿Qué hay para los grandes?", "ok": "Café y empanadas", "no": ["Café y torta", "Cerveza y empanadas"], "at": 3 },
        { "q": "¿Para cuándo necesita la respuesta?", "ok": "Para antes del jueves", "no": ["Para antes del sábado", "Para el lunes"], "at": 6 }
      ],
      "say": {
        "cue": "Tell Vicky if you can all come on Saturday.",
        "to": [
          { "is": "no", "sure": "viajamos|nos vamos|otro cumple|un casamiento", "has": "tenemos (?:que|una?|otro)", "did": { "es": "Que no podemos", "en": "That we can't" },
            "ways": ["¡Qué lástima! El sábado no podemos.", "Uy, justo el sábado viajamos.", "Gracias, pero ya tenemos otro cumple.", "No podemos, pero ¡feliz cumple a Olivia!"],
            "es": "¡Uy, qué pena! Bueno, otro día vienen a jugar a casa.", "v": "[disappointed] ¡Uy, qué pena! [warmly] Bueno, otro día vienen a jugar a casa.", "en": "Oh, what a shame! Well, you'll come over and play some other day." },
          { "is": "yes", "has": "vamos|van\\b|somos|los llevo|ahi estamos|conta con|nos vemos|gracias por la invitacion|nos encanta|no nos lo perd", "did": { "es": "Que sí, vamos", "en": "Yes, we'll be there" },
            "ways": ["¡Sí, vamos! Gracias por la invitación.", "¡Obvio, ahí estamos!", "Dale, contá con nosotros.", "Sí, nos encanta la idea. ¿Qué le gusta a Olivia?"],
            "es": "¡Genial! Olivia se va a poner re contenta. ¡Nos vemos el sábado!", "v": "[delighted] ¡GENIAL! Olivia se va a poner re contenta. ¡Nos vemos el sábado!", "en": "Great! Olivia's going to be so happy. See you Saturday!" }
        ]
      }
    },
    {
      "id": "ramon-encargado", "level": "A2",
      "who": "Ramón", "sub": { "es": "el encargado del edificio", "en": "the building super" },
      "usted": true, "voice": "tomas", "by": "Diego", "file": [0.0, 6.08, 11.12, 17.92, 22.96, 29.44, 36.32, 40.96, 45.2, 49.28, 53.36, 57.28], "mood": "polite, matter-of-fact",
      "place": "vereda",
      "lines": [
        { "es": "Buenas, ¿cómo le va? Habla Ramón, el encargado. Le aviso un par de cosas.",
          "v": "[clears throat] Buenas, ¿cómo le va? Habla Ramón, el encargado. Le aviso un par de cosas.",
          "en": "Hello, how are you? This is Ramón, the super. I have a couple of things to tell you.",
          "keep": [{ "phrase": "un par de", "definition": "a couple of", "function": "otro", "example": "Tengo un par de preguntas." }] },
        { "es": "Mañana cortan el agua de nueve a dos, porque viene la gente que limpia el tanque.",
          "en": "Tomorrow they're shutting off the water from nine to two, because the people who clean the tank are coming.",
          "keep": [{ "phrase": "Cortan el agua", "definition": "they're shutting off the water", "function": "otro", "notes": "también: cortar la luz, cortar el gas", "example": "Mañana cortan el agua en toda la cuadra." }] },
        { "es": "Así que junte un poco de agua esta noche, en una olla o en un balde, y no ponga el lavarropas.",
          "v": "Así que junte un poco de agua esta noche, en una olla o en un balde, [firmly] y NO ponga el lavarropas.",
          "en": "So collect some water tonight, in a pot or a bucket, and don't run the washing machine.",
          "keep": [{ "word": "balde", "definition": "bucket", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Traé el balde y el trapo." },
            { "word": "lavarropas", "definition": "washing machine", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Puse el lavarropas a la mañana." }] },
        { "es": "Cuando vuelva, va a salir medio marrón. Déjela correr un rato y listo.",
          "v": "Cuando vuelva, va a salir medio marrón. [reassuring] Déjela correr un rato y listo.",
          "en": "When it comes back, it'll look kind of brown. Let it run for a while and that's it.",
          "keep": [{ "phrase": "y listo", "definition": "and that's it, and you're done", "function": "muletilla", "example": "Lo ponés diez minutos en el horno y listo." }] },
        { "es": "Lo otro: el ascensor grande no anda, y el técnico viene recién el lunes.",
          "v": "[sighs] Lo otro: el ascensor grande no anda, y el técnico viene RECIÉN el lunes.",
          "en": "The other thing: the big elevator isn't working, and the repairman isn't coming until Monday.",
          "keep": [{ "phrase": "recién el lunes", "definition": "not until Monday", "function": "otro", "notes": "recién + cuándo = not until: recién mañana, recién a las diez", "example": "El paquete llega recién el lunes." }] },
        { "es": "Y una pregunta: hay un cochecito abajo, en la entrada. ¿Es suyo? Porque ahí no se puede dejar.",
          "v": "[curious] Y una pregunta: hay un cochecito abajo, en la entrada. ¿Es suyo? [apologetic] Porque ahí no se puede dejar.",
          "en": "And one question: there's a stroller downstairs, in the entrance. Is it yours? Because it can't stay there.",
          "keep": [{ "word": "cochecito", "definition": "stroller", "part_of_speech": "sustantivo", "gender": "masculino", "example": "El cochecito no entra en el ascensor." }] },
        { "es": "Si es suyo, lo guardo en la baulera y después le doy la llave. Hasta luego.",
          "en": "If it's yours, I'll put it in the storage room and give you the key later. Goodbye.",
          "keep": [{ "word": "baulera", "definition": "storage unit (in an apartment building)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Las bicis están en la baulera." }] }
      ],
      "q": [
        { "q": "¿Cuándo no va a haber agua?", "ok": "Mañana, de nueve a dos", "no": ["Hoy, de nueve a dos", "Mañana, de dos a nueve"], "at": 1 },
        { "q": "¿Cuándo arreglan el ascensor grande?", "ok": "El lunes", "no": ["Mañana", "Esta noche"], "at": 4 },
        { "q": "¿Qué hay en la entrada?", "ok": "Un cochecito", "no": ["Una bicicleta", "Un balde"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Ramón if the stroller is yours.",
        "to": [
          { "is": "no", "sure": "no es (?:mio|nuestro|de nosotros)|mio no|no tenemos|no tengo|de la (?:vecina|senora|familia)|de los del|no se de quien", "did": { "es": "Que no es mío", "en": "That it isn't mine" },
            "ways": ["No, no es mío.", "No, debe ser de la vecina del segundo.", "No es nuestro, Ramón. Gracias por avisar.", "No, nosotros no tenemos cochecito."],
            "es": "Ah, entonces debe ser de los del segundo. Gracias igual.", "v": "[thoughtful] Ah, entonces debe ser de los del segundo. Gracias igual.", "en": "Oh, then it must belong to the family on the second floor. Thanks anyway." },
          { "is": "yes", "has": "es mio|es nuestro|es de mi|ahora (?:bajo|lo)|bajo a buscar|lo saco|lo deje|guardelo", "did": { "es": "Que es mío", "en": "That it's mine" },
            "ways": ["Sí, es mío. Ahora bajo a buscarlo.", "Sí, es nuestro. ¡Perdón!", "Sí. Guárdelo en la baulera, por favor.", "Es mío, ya lo saco."],
            "es": "No hay problema. Yo se lo guardo y le dejo la llave en el buzón.", "v": "[reassuring] No hay problema. Yo se lo guardo y le dejo la llave en el buzón.", "en": "No problem. I'll put it away and leave the key in your mailbox." }
        ]
      }
    },
    {
      "id": "flor-sala", "level": "A2",
      "who": "Flor", "sub": { "es": "la seño de Benja", "en": "Benja's preschool teacher" },
      "voice": "elena", "by": "Neidi", "file": [0, 6.8, 11.36, 16, 23.6, 30, 34.56, 40, 43.68, 48.96, 52.64, 56.56], "mood": "calm, caring",
      "lines": [
        { "es": "Hola, ¿cómo estás? Soy Flor, la seño de Benja. No te asustes, no es nada grave.",
          "v": "Hola, ¿cómo estás? Soy Flor, la seño de Benja. [reassuring] No te asustes, no es nada grave.",
          "en": "Hi, how are you? It's Flor, Benja's teacher. Don't worry, it's nothing serious.",
          "keep": [{ "phrase": "No te asustes", "definition": "don't be scared, don't worry", "function": "cortesía", "example": "No te asustes, es solo el viento." }] },
        { "es": "Te mando un audio y no te llamo porque están durmiendo la siesta.",
          "en": "I'm sending you a voice message instead of calling because they're taking their nap.",
          "keep": [{ "phrase": "Te mando un audio", "definition": "I'll send you a voice message", "function": "otro", "example": "Ahora no puedo hablar. Después te mando un audio." }] },
        { "es": "Te aviso que Benja casi no comió, y dice que le duele la panza.",
          "v": "[concerned] Te aviso que Benja casi no comió, y dice que le duele la panza.",
          "en": "I'm letting you know that Benja hardly ate, and he says his tummy hurts.",
          "keep": [{ "word": "panza", "definition": "belly, tummy", "part_of_speech": "sustantivo", "gender": "femenino", "register": "coloquial", "example": "Comí tanto que me duele la panza." }] },
        { "es": "Le tomé la temperatura y tiene treinta y siete y medio. No es mucho, pero está medio caído.",
          "v": "Le tomé la temperatura y tiene... treinta y siete y medio. No es mucho, pero está medio caído.",
          "en": "I took his temperature and it's thirty-seven and a half. It's not much, but he's a bit under the weather.",
          "keep": [{ "phrase": "Está medio caído", "definition": "he's a bit under the weather", "function": "otro", "register": "coloquial", "notes": "medio = un poco", "example": "El nene está medio caído, capaz tiene algo." }] },
        { "es": "¿Podés venir a buscarlo un rato antes? Salimos a las cuatro, pero si venís a las tres, mejor.",
          "v": "[kindly] ¿Podés venir a buscarlo un rato antes? Salimos a las cuatro, pero si venís a las TRES, mejor.",
          "en": "Can you come and get him a bit early? We finish at four, but if you come at three, even better." },
        { "es": "Y traeme una muda de ropa para la mochila, que ayer usamos la que tenía.",
          "en": "And bring me a change of clothes for his backpack, because we used the one he had yesterday.",
          "keep": [{ "word": "muda de ropa", "definition": "change of clothes", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Siempre llevo una muda de ropa para los chicos." },
            { "word": "mochila", "definition": "backpack", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Dejé el celular en la mochila." }] },
        { "es": "Cualquier cosa, llamame al jardín, que el celular lo dejo en silencio. ¡Gracias!",
          "v": "Cualquier cosa, llamame al jardín, que el celular lo dejo en silencio. [warmly] ¡Gracias!",
          "en": "If you need anything, call me at the preschool, because I keep my cell on silent. Thanks!" }
      ],
      "q": [
        { "q": "¿Qué le pasa a Benja?", "ok": "Le duele la panza", "no": ["Le duele la garganta", "Se golpeó la cabeza"], "at": 2 },
        { "q": "¿A qué hora es mejor ir a buscarlo?", "ok": "A las tres", "no": ["A las cuatro", "A las dos"], "at": 4 },
        { "q": "¿Qué hay que llevar?", "ok": "Ropa para cambiarlo", "no": ["Algo para comer", "Un remedio"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Flor if you can pick Benja up at three.",
        "to": [
          { "is": "no", "sure": "a las cuatro", "has": "mi suegra|la abuela|el abuelo|mi (?:marido|mujer|mama|papa)", "did": { "es": "Que no llego a las tres", "en": "That I can't make it at three" },
            "ways": ["A las tres no llego. ¿Puede ir la abuela?", "Estoy trabajando. Voy a las cuatro.", "Uy, no puedo salir antes.", "No llego, pero va mi suegra."],
            "es": "No te preocupes, se queda conmigo hasta que lleguen.", "v": "[reassuring] No te preocupes, se queda conmigo hasta que lleguen.", "en": "Don't worry, he'll stay with me until someone gets here." },
          { "is": "yes", "has": "a las tres|salgo|voy|paso a buscar|lo busco|estoy ahi", "did": { "es": "Que voy a las tres", "en": "That I'll be there at three" },
            "ways": ["Dale, a las tres estoy ahí.", "Sí, salgo para allá.", "Sí, ahora voy. ¡Gracias, Flor!", "Perfecto, lo paso a buscar a las tres."],
            "es": "Buenísimo. No toques el timbre, que se despiertan. Yo te abro.", "v": "[pleased] Buenísimo. No toques el timbre, que se despiertan. Yo te abro.", "en": "Great. Don't ring the bell, or they'll wake up. I'll let you in." }
        ]
      }
    },
    {
      "id": "santi-casa", "level": "A2",
      "who": "Santi", "sub": { "es": "un amigo que vive en Olivos", "en": "a friend who lives in Olivos" },
      "voice": "tomas", "by": "Agustín", "file": [0.0, 5.6, 11.84, 17.12, 22.88, 28.24, 35.52, 40.08, 43.92, 48.24, 52.08, 55.76], "mood": "cheerful, relaxed",
      "place": "casa",
      "lines": [
        { "es": "¡Hola! Te explico cómo llegar a casa, que el mapa te manda para cualquier lado.",
          "v": "[cheerful] ¡Hola! Te explico cómo llegar a casa, [chuckles] que el mapa te manda para cualquier lado.",
          "en": "Hi! I'll explain how to get to my place, because the map sends you all over the place.",
          "keep": [{ "phrase": "para cualquier lado", "definition": "the wrong way; all over the place", "function": "otro", "register": "coloquial", "example": "Me perdí: fui para cualquier lado." }] },
        { "es": "Tomate el tren en Retiro, el que va a Tigre, y bajate en Olivos. Son unos veinticinco minutos.",
          "v": "[clearly] Tomate el tren en Retiro, el que va a Tigre, y bajate en OLIVOS. Son unos veinticinco minutos.",
          "en": "Take the train at Retiro, the one that goes to Tigre, and get off at Olivos. It's about twenty-five minutes." },
        { "es": "Cuando salís de la estación, cruzás la plaza y doblás a la izquierda en la panadería.",
          "en": "When you come out of the station, you cross the square and turn left at the bakery.",
          "keep": [{ "phrase": "Doblás a la izquierda", "definition": "you turn left", "function": "otro", "example": "En el semáforo doblás a la izquierda." }] },
        { "es": "Seguís derecho tres cuadras. La casa es la del portón verde, al lado de un kiosco.",
          "en": "You keep going straight for three blocks. The house is the one with the green gate, next to a kiosk.",
          "keep": [{ "phrase": "Seguís derecho", "definition": "you keep going straight", "function": "otro", "example": "Seguís derecho hasta la avenida." },
            { "word": "portón", "definition": "gate, large door", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Cerrá el portón, que se escapa el perro." }] },
        { "es": "Mandame un mensaje cuando estés en la puerta y te abro, que desde el fondo no se escucha nada.",
          "en": "Text me when you're at the door and I'll let you in, because you can't hear a thing from the backyard.",
          "keep": [{ "word": "fondo", "definition": "bottom; back; background; backyard (of a house)", "part_of_speech": "sustantivo", "gender": "masculino", "example": "El baño está al fondo. / Los chicos juegan en el fondo." }] },
        { "es": "Traé malla, que la pileta está bárbara, y si podés, una bolsa de hielo. De la carne me encargo yo.",
          "v": "Traé malla, que la pileta está BÁRBARA, y si podés, una bolsa de hielo. [proudly] De la carne me encargo yo.",
          "en": "Bring a swimsuit, because the pool's great, and if you can, a bag of ice. I'll take care of the meat.",
          "keep": [{ "word": "malla", "definition": "swimsuit", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Me olvidé la malla y no me pude meter." },
            { "word": "hielo", "definition": "ice", "part_of_speech": "sustantivo", "gender": "masculino", "example": "¿Con hielo o sin hielo?" },
            { "phrase": "Me encargo yo", "definition": "I'll take care of it", "function": "otro", "example": "De la ensalada me encargo yo." }] },
        { "es": "Si venís en auto, te mando por dónde entrar. ¿En qué venís, al final?",
          "v": "Si venís en auto, te mando por dónde entrar. [curious] ¿En qué venís, al final?",
          "en": "If you're driving, I'll send you the way in. So how are you coming, in the end?",
          "keep": [{ "phrase": "al final", "definition": "in the end, after all", "function": "muletilla", "example": "Al final nos quedamos en casa." }] }
      ],
      "q": [
        { "q": "¿En qué estación hay que bajar?", "ok": "En Olivos", "no": ["En Tigre", "En Retiro"], "at": 1 },
        { "q": "¿Cómo es la casa?", "ok": "Tiene un portón verde", "no": ["Tiene una puerta roja", "Está al lado de la plaza"], "at": 3 },
        { "q": "¿Qué hay que llevar?", "ok": "Malla y hielo", "no": ["Malla y carne", "Hielo y pan"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Santi how you're coming: by train or by car.",
        "to": [
          { "is": "auto", "has": "auto|coche|maneja|taxi|remis|camioneta|(?:me|nos) lleva", "did": { "es": "Que en auto", "en": "By car" },
            "ways": ["Voy en auto. ¿Hay dónde estacionar?", "En auto, que llevo a los chicos.", "Vamos en auto. ¿Me pasás la dirección?", "Me lleva un amigo en auto."],
            "es": "Dale. Estacioná en la puerta, que no hay drama.", "v": "Dale. Estacioná en la puerta, [casually] que no hay drama.", "en": "OK. Park out front, it's no problem." },
          { "is": "tren", "has": "tren|colectivo|bondi|caminando|a pie", "did": { "es": "Que en tren", "en": "By train" },
            "ways": ["Voy en tren. ¡Gracias!", "En tren, así puedo tomar algo.", "Creo que en tren.", "Me tomo el tren de las once."],
            "es": "Buenísimo. Avisame cuando subas, así prendo el fuego.", "v": "[pleased] Buenísimo. Avisame cuando subas, así prendo el fuego.", "en": "Great. Let me know when you get on, so I can light the fire." }
        ]
      }
    },
    {
      "id": "meli-ninera", "level": "A2",
      "who": "Meli", "sub": { "es": "la chica que cuida a los chicos", "en": "the babysitter" },
      "voice": "elena", "by": "Valeria", "file": [0.0, 5.76, 10.88, 16.88, 21.6, 27.84, 32.48, 37.52, 42.24, 46.24, 50.0, 53.92], "mood": "breathless, apologetic",
      "place": "calle",
      "lines": [
        { "es": "Hola, soy Meli. Perdoná que te hable así, es que vengo corriendo.",
          "v": "[panting] Hola, soy Meli. Perdoná que te hable así... es que vengo corriendo.",
          "en": "Hi, it's Meli. Sorry for talking like this, I've been running." },
        { "es": "Hay paro de subte, y me enteré recién, cuando vi la estación cerrada.",
          "v": "Hay paro de SUBTE, [annoyed] y me enteré recién, cuando vi la estación cerrada.",
          "en": "There's a subway strike, and I only just found out, when I saw the station was closed.",
          "keep": [{ "word": "paro", "definition": "strike (people not working, as a protest)", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Mañana hay paro de trenes." },
            { "phrase": "Me enteré", "definition": "I found out", "function": "otro", "example": "Me enteré por el grupo del jardín." }] },
        { "es": "Ahora estoy esperando el colectivo, pero pasan todos llenos. ¡Un desastre!",
          "v": "Ahora estoy esperando el colectivo, pero pasan TODOS llenos. [sighs] ¡Un desastre!",
          "en": "Now I'm waiting for the bus, but they're all going by full. It's a mess!",
          "keep": [{ "word": "desastre", "definition": "disaster, mess", "part_of_speech": "sustantivo", "gender": "masculino", "example": "La cocina es un desastre." }] },
        { "es": "Calculo que voy a llegar a las nueve y cuarto, en vez de a las ocho y media.",
          "en": "I figure I'll get there at nine fifteen instead of eight thirty.",
          "keep": [{ "phrase": "en vez de", "definition": "instead of", "function": "otro", "example": "Tomé el tren en vez del colectivo." }] },
        { "es": "Si te tenés que ir antes, capaz los chicos se pueden quedar un ratito con la vecina, y yo los paso a buscar.",
          "v": "[hopeful] Si te tenés que ir antes, capaz los chicos se pueden quedar un ratito con la vecina, y yo los paso a buscar.",
          "en": "If you have to leave before that, maybe the kids can stay with the neighbor for a bit, and I'll pick them up.",
          "keep": [{ "word": "capaz", "definition": "able, capable; maybe", "part_of_speech": "adverbio", "gender": "", "notes": "como «quizás», muy usado acá", "example": "Capaz llueve a la tarde." }] },
        { "es": "Igual, hoy me puedo quedar hasta más tarde, así recupero la hora.",
          "en": "Anyway, I can stay later today, so I make up the hour.",
          "keep": [{ "phrase": "Recupero la hora", "definition": "I make up the hour", "function": "otro", "example": "El viernes me quedo y recupero la hora." }] },
        { "es": "¡Uy, ahí viene uno! Después te escribo. ¡Perdón, eh!",
          "v": "[gasps] ¡Uy, ahí viene uno! [bus braking] [rushed] Después te escribo. ¡Perdón, eh!",
          "en": "Oh, here comes one! I'll text you later. Sorry!" }
      ],
      "q": [
        { "q": "¿Por qué llega tarde?", "ok": "Porque hay paro de subte", "no": ["Porque se quedó dormida", "Porque perdió el tren"], "at": 1 },
        { "q": "¿A qué hora va a llegar?", "ok": "A las nueve y cuarto", "no": ["A las ocho y media", "A las nueve menos cuarto"], "at": 3 },
        { "q": "¿Qué puede hacer hoy?", "ok": "Quedarse hasta más tarde", "no": ["Llevar a los chicos al jardín", "Irse más temprano"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Meli if you can wait for her.",
        "to": [
          { "is": "no", "sure": "la vecina|me tengo que ir|tengo que salir", "has": "reunion|entro a las", "did": { "es": "Que no puedo esperar", "en": "That I can't wait" },
            "ways": ["No puedo, me tengo que ir. Los dejo con la vecina.", "Entro a las nueve. Los llevo a lo de la vecina.", "Uy, tengo una reunión. Se quedan con la vecina.", "No llego a esperarte, perdón."],
            "es": "Dale, no hay problema. Los busco ahí y vamos a la plaza.", "v": "[panting] Dale, no hay problema. Los busco ahí y vamos a la plaza.", "en": "OK, no problem. I'll pick them up there and we'll go to the park." },
          { "is": "yes", "has": "espero|trabajo en casa|con calma|entro mas tarde|me quedo", "did": { "es": "Que la espero", "en": "That I'll wait" },
            "ways": ["No te preocupes, te espero.", "Dale, tranquila, hoy trabajo en casa.", "Sí, te espero. Vení con calma.", "No hay drama, hoy entro más tarde."],
            "es": "¡Gracias! Ya estoy arriba del colectivo.", "v": "[relieved] ¡Gracias! [laughs] Ya estoy arriba del colectivo.", "en": "Thanks! I'm on the bus now." }
        ]
      }
    },
    {
      "id": "martin-bici", "level": "A2",
      "who": "Martín", "sub": { "es": "el que vende la bici", "en": "the guy selling the bike" },
      "voice": "tomas", "by": "Diego", "file": [0.0, 6.64, 12.8, 19.76, 25.84, 31.2, 36.24, 42.24, 47.68, 51.36, 55.44, 59.04], "mood": "easygoing, casual",
      "place": "casa",
      "lines": [
        { "es": "Hola, ¿qué tal? Soy Martín, el de la bici. Recién vi tu mensaje. Sí, todavía la tengo.",
          "en": "Hi, how are you? It's Martín, the one with the bike. I just saw your message. Yes, I still have it." },
        { "es": "Está impecable, casi no la usé. Tiene seis cambios, y te la doy con casco y cadena.",
          "v": "[proud] Está IMPECABLE, casi no la usé. Tiene seis cambios, y te la doy con casco y cadena.",
          "en": "It's like new, I hardly used it. It has six gears, and it comes with a helmet and a chain.",
          "keep": [{ "word": "impecable", "definition": "spotless, like new", "part_of_speech": "adjetivo", "gender": "", "example": "Lavé el auto y quedó impecable." },
            { "word": "casco", "definition": "helmet", "part_of_speech": "sustantivo", "gender": "masculino", "example": "En moto, siempre con casco." }] },
        { "es": "Lo único: la rueda de atrás está un poco desinflada, pero eso se arregla en dos minutos.",
          "v": "[hesitant] Lo único: la rueda de atrás está un poco desinflada, [reassuring] pero eso se arregla en dos minutos.",
          "en": "The only thing is the back tire's a little flat, but you can fix that in two minutes.",
          "keep": [{ "phrase": "Lo único", "definition": "the only thing (is)", "function": "muletilla", "example": "El hotel es lindo. Lo único: está lejos." },
            { "word": "desinflado", "definition": "flat, deflated", "part_of_speech": "adjetivo", "gender": "", "example": "La pelota está desinflada." }] },
        { "es": "Pido doscientos veinte mil, pero si la pasás a buscar hoy, te la dejo en doscientos.",
          "v": "Pido doscientos veinte mil... pero si la pasás a buscar HOY, te la dejo en doscientos.",
          "en": "I'm asking two hundred and twenty thousand, but if you pick it up today, I'll let you have it for two hundred.",
          "keep": [{ "phrase": "Te la dejo en…", "definition": "I'll let you have it for…", "function": "otro", "example": "Sale quince mil, pero te la dejo en doce." }] },
        { "es": "Estoy en Almagro, a dos cuadras del subte, y hoy me quedo en casa hasta las ocho.",
          "en": "I'm in Almagro, two blocks from the subway, and I'm staying home until eight today." },
        { "es": "Ojo, que hay otra persona que me preguntó, pero vos me escribiste primero.",
          "v": "[confiding] Ojo, que hay otra persona que me preguntó, pero vos me escribiste primero.",
          "en": "Mind you, someone else asked me about it, but you wrote to me first.",
          "keep": [{ "phrase": "¡Ojo!", "definition": "careful!, watch out!; mind you", "function": "otro", "register": "coloquial", "example": "Ojo, que el piso está mojado." }] },
        { "es": "¿Qué hacés, pasás hoy o mañana? Mañana puedo a partir de las cinco. ¡Abrazo!",
          "v": "[curious] ¿Qué hacés, pasás hoy o mañana? Mañana puedo a partir de las cinco. [warmly] ¡Abrazo!",
          "en": "So what do you think, will you stop by today or tomorrow? Tomorrow I'm free from five on. Take care!",
          "keep": [{ "phrase": "a partir de", "definition": "starting from, as of; based on", "function": "otro", "example": "Atendemos a partir de las nueve." }] }
      ],
      "q": [
        { "q": "¿Qué problema tiene la bici?", "ok": "Una rueda desinflada", "no": ["Un cambio roto", "Le falta la cadena"], "at": 2 },
        { "q": "¿Cuánto sale si la buscás hoy?", "ok": "$200.000", "no": ["$220.000", "$180.000"], "at": 3 },
        { "q": "¿Hasta qué hora está hoy en la casa?", "ok": "Hasta las ocho", "no": ["Hasta las cinco", "Hasta las seis"], "at": 4 }
      ],
      "say": {
        "cue": "Tell Martín when you'll stop by: today or tomorrow.",
        "to": [
          { "is": "mañana", "has": "manana|a las cinco|despues de las cinco", "did": { "es": "Que mañana", "en": "Tomorrow" },
            "ways": ["Hoy no puedo. Paso mañana a las cinco.", "Mejor mañana, a eso de las seis.", "¿Puedo pasar mañana?", "Mañana, después de las cinco."],
            "es": "Listo, te la guardo. ¡Pero ojo, que mañana sale doscientos veinte!", "v": "Listo, te la guardo. [laughs] ¡Pero ojo, que mañana sale doscientos VEINTE!", "en": "Deal, I'll hold it for you. But remember, tomorrow it's two hundred and twenty!" },
          { "is": "hoy", "has": "hoy|esta tarde|ahora|en un rato|antes de las ocho|a las (?:seis|siete)|salgo del trabajo", "did": { "es": "Que hoy", "en": "Today" },
            "ways": ["Paso hoy, a eso de las siete.", "Dale, paso hoy. ¿Me pasás la dirección?", "Hoy a la tarde paso.", "Salgo del trabajo y paso."],
            "es": "Dale, te espero. Ahora te mando la dirección.", "v": "[pleased] Dale, te espero. Ahora te mando la dirección.", "en": "Great, I'll be waiting. I'll send you the address now." }
        ]
      }
    },
    {
      "id": "paula-profe", "level": "A2",
      "who": "Paula", "sub": { "es": "la profe de castellano", "en": "the Spanish teacher" },
      "voice": "elena", "by": "Julieta", "file": [0.0, 6.4, 12.96, 17.84, 23.04, 28.0, 34.64, 38.72, 42.0, 46.48, 50.08, 53.84], "mood": "warm, encouraging",
      "lines": [
        { "es": "¡Hola! Soy Paula, la profe de castellano. ¡Te felicito! Hoy hablaste un montón.",
          "v": "[cheerful] ¡Hola! Soy Paula, la profe de castellano. [proud] ¡Te FELICITO! Hoy hablaste un MONTÓN.",
          "en": "Hi! It's Paula, your Spanish teacher. Well done! You talked a lot today.",
          "keep": [{ "phrase": "¡Te felicito!", "definition": "congratulations!, well done!", "function": "cortesía", "example": "¿Aprobaste? ¡Te felicito!" },
            { "phrase": "un montón", "definition": "a lot, loads", "function": "otro", "register": "coloquial", "example": "Me gustó un montón la película." }] },
        { "es": "Para el jueves te dejo dos cositas. Primero, leé el cuento que te mandé. Son dos páginas, nada más.",
          "v": "Para el jueves te dejo dos cositas. Primero, leé el cuento que te mandé. [reassuring] Son dos páginas, nada más.",
          "en": "For Thursday I have two little things for you. First, read the story I sent you. It's just two pages.",
          "keep": [{ "phrase": "nada más", "definition": "just, only; that's all", "function": "otro", "example": "Quiero un café, nada más." }] },
        { "es": "No busques todas las palabras, ¿eh? Tratá de entender la idea y seguí.",
          "v": "[playful] No busques TODAS las palabras, ¿eh? Tratá de entender la idea y seguí.",
          "en": "Don't look up every word, OK? Try to get the idea and keep going.",
          "keep": [{ "phrase": "Tratá de…", "definition": "try to…", "function": "otro", "example": "Tratá de dormir un poco." }] },
        { "es": "Segundo, grabame un audio de un minuto y contame qué hiciste el fin de semana.",
          "en": "Second, record me a one-minute voice message and tell me what you did on the weekend." },
        { "es": "Pero no lo escribas antes, hablá nomás. Si te equivocás, no importa.",
          "v": "Pero no lo escribas antes, hablá NOMÁS. [reassuring] Si te equivocás, no importa.",
          "en": "But don't write it first, just talk. If you make a mistake, it doesn't matter.",
          "keep": [{ "word": "nomás", "definition": "just, only; go ahead (after a command)", "part_of_speech": "adverbio", "gender": "", "register": "coloquial", "example": "Pasá nomás, está abierto." },
            { "phrase": "Si te equivocás", "definition": "if you make a mistake", "function": "otro", "example": "Si te equivocás, empezá de nuevo." }] },
        { "es": "Ah, y el jueves empezamos media hora más tarde, a las siete y media, porque tengo dentista.",
          "v": "[remembering] Ah, y el jueves empezamos media hora más tarde, a las siete y media, [groans] porque tengo dentista.",
          "en": "Oh, and on Thursday we start half an hour later, at seven thirty, because I have a dentist appointment." },
        { "es": "¿Te sirve igual ese horario? Avisame. ¡Que descanses!",
          "v": "[curious] ¿Te sirve igual ese horario? Avisame. [warmly] ¡Que descanses!",
          "en": "Does that time still work for you? Let me know. Sleep well!",
          "keep": [{ "phrase": "¿Te sirve?", "definition": "does that work for you?", "function": "pregunta", "example": "Puedo el martes a las diez. ¿Te sirve?" },
            { "phrase": "¡Que descanses!", "definition": "sleep well!, get some rest!", "function": "despedida", "example": "Me voy a dormir. ¡Que descanses!" }] }
      ],
      "q": [
        { "q": "¿Qué hay que leer para el jueves?", "ok": "Un cuento de dos páginas", "no": ["Dos cuentos", "Una página del libro"], "at": 1 },
        { "q": "¿Qué hay que contar en el audio?", "ok": "Qué hiciste el fin de semana", "no": ["Qué pasa en el cuento", "Qué vas a hacer el jueves"], "at": 3 },
        { "q": "¿A qué hora empieza la clase del jueves?", "ok": "A las siete y media", "no": ["A las siete", "A las seis y media"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Paula if seven thirty works for you.",
        "to": [
          { "is": "no", "sure": "mas tarde|(?:el|para el) (?:lunes|martes|miercoles|viernes|sabado)|otro dia", "did": { "es": "Que a esa hora no puedo", "en": "That I can't at that time" },
            "ways": ["A las siete y media no puedo. ¿Y más tarde?", "El jueves se me complica. ¿Puede ser el viernes?", "Uy, no me sirve. ¿Podemos el miércoles?", "A esa hora no llego. ¿Puede ser otro día?"],
            "es": "No hay problema, la pasamos al viernes a las siete.", "v": "[reassuring] No hay problema, la pasamos al viernes a las siete.", "en": "No problem, we'll move it to Friday at seven." },
          { "is": "yes", "has": "me sirve|siete y media|hasta el jueves|nos vemos|suerte", "did": { "es": "Que me sirve", "en": "That it works for me" },
            "ways": ["Sí, me sirve. ¡Gracias, Paula!", "Dale, a las siete y media está bien.", "Perfecto. ¡Suerte con el dentista!", "Sí, no hay problema. Hasta el jueves."],
            "es": "¡Buenísimo! Espero tu audio, entonces. ¡Chau, chau!", "v": "[delighted] ¡Buenísimo! Espero tu audio, entonces. ¡Chau, chau!", "en": "Great! I'll be waiting for your message, then. Bye!" }
        ]
      }
    },
    {
      "id": "guille-natacion", "level": "A2",
      "who": "Guille", "sub": { "es": "el profe de natación de los chicos", "en": "the kids' swimming teacher" },
      "voice": "tomas", "by": "Agustín", "file": [0.0, 4.8, 12.16, 16.24, 20.88, 27.76, 33.6, 38.56, 42.16, 46.72, 50.56, 53.92], "mood": "upbeat, friendly",
      "lines": [
        { "es": "¡Hola, familias! ¿Cómo están? Soy Guille, el profe de natación.",
          "v": "[cheerful] ¡Hola, familias! ¿Cómo están? Soy Guille, el profe de natación.",
          "en": "Hi, everyone! How are you? It's Guille, the swimming teacher.",
          "keep": [{ "word": "natación", "definition": "swimming (the sport)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Los chicos hacen natación los martes." }] },
        { "es": "Les aviso que hoy no hay clase: se rompió la caldera, y el agua está helada.",
          "v": "[sighs] Les aviso que hoy NO hay clase: se rompió la caldera, y el agua está... [shivering] helada.",
          "en": "I'm letting you know there's no class today: the boiler broke, and the water's freezing.",
          "keep": [{ "word": "caldera", "definition": "boiler (heating or hot water)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "No hay agua caliente: se rompió la caldera." },
            { "word": "helado", "definition": "freezing, icy; (noun) ice cream", "part_of_speech": "adjetivo", "gender": "", "example": "Tengo las manos heladas. / ¿Querés un helado?" }] },
        { "es": "La recuperamos el sábado a las diez de la mañana, si les parece bien.",
          "en": "We'll make it up on Saturday at ten in the morning, if that's OK with you.",
          "keep": [{ "phrase": "si les parece bien", "definition": "if that's OK with you (all)", "function": "cortesía", "example": "Nos vemos a las ocho, si les parece bien." }] },
        { "es": "La semana que viene seguimos como siempre, martes y jueves a las seis.",
          "en": "Next week we're back to normal, Tuesdays and Thursdays at six.",
          "keep": [{ "phrase": "como siempre", "definition": "as always, as usual", "function": "otro", "example": "Llegó tarde, como siempre." }] },
        { "es": "Y no se olviden: gorra, antiparras, ojotas y toalla. Sin gorra no se puede entrar.",
          "v": "Y no se olviden: gorra, antiparras, ojotas y toalla. [mock serious] Sin GORRA no se puede entrar.",
          "en": "And don't forget: cap, goggles, flip-flops and towel. You can't get in without a cap.",
          "keep": [{ "word": "gorra", "definition": "cap", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Ponete la gorra, que hay mucho sol." },
            { "word": "antiparras", "show": "las antiparras", "definition": "swimming goggles", "part_of_speech": "sustantivo", "gender": "femenino", "notes": "siempre en plural", "example": "Sin las antiparras no veo nada abajo del agua." },
            { "word": "ojota", "definition": "flip-flop", "part_of_speech": "sustantivo", "gender": "femenino", "example": "En la pileta usamos ojotas." }] },
        { "es": "Ah, la última vez quedaron acá dos toallas y unas antiparras rosas. ¿Son de alguien?",
          "v": "[amused] Ah, la última vez quedaron acá dos toallas y unas antiparras rosas. ¿Son de alguien?",
          "en": "Oh, last time two towels and some pink goggles got left here. Do they belong to anyone?",
          "keep": [{ "word": "toalla", "definition": "towel", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Las toallas limpias están en el baño." }] },
        { "es": "Bueno, díganme si vienen el sábado, así sé cuántos somos. ¡Abrazo!",
          "v": "Bueno, díganme si vienen el sábado, así sé cuántos somos. [warmly] ¡Abrazo!",
          "en": "Well, tell me if you're coming on Saturday, so I know how many we are. Take care!" }
      ],
      "q": [
        { "q": "¿Por qué hoy no hay clase?", "ok": "Porque el agua está fría", "no": ["Porque Guille está enfermo", "Porque hay tormenta"], "at": 1 },
        { "q": "¿Cuándo recuperan la clase?", "ok": "El sábado a las diez", "no": ["El jueves a las seis", "El sábado a las seis"], "at": 2 },
        { "q": "¿Qué se olvidaron la última vez?", "ok": "Dos toallas y unas antiparras", "no": ["Dos gorras y una toalla", "Unas ojotas rosas"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Guille if the kids are coming on Saturday.",
        "to": [
          { "is": "no", "sure": "nos vamos|viajamos|afuera|no (?:van|los puedo llevar)", "has": "tenemos un|un cumple", "did": { "es": "Que el sábado no", "en": "Not on Saturday" },
            "ways": ["El sábado no podemos, tenemos un cumple.", "Uy, el sábado nos vamos afuera.", "No, el sábado no llegamos.", "Este sábado no, perdón."],
            "es": "Dale, gracias por avisar. Nos vemos el martes.", "en": "OK, thanks for letting me know. See you on Tuesday." },
          { "is": "yes", "has": "vamos|van\\b|los llev|ahi estamos|conta con|a las diez|nos vemos el sabado", "did": { "es": "Que vamos el sábado", "en": "That we'll be there on Saturday" },
            "ways": ["Sí, el sábado vamos.", "¡Dale, ahí estamos!", "Sí, contá con nosotros.", "Perfecto, el sábado a las diez."],
            "es": "¡Genial! Los espero el sábado. ¡Y con gorra, eh!", "v": "[excited] ¡Genial! Los espero el sábado. [laughs] ¡Y con GORRA, eh!", "en": "Great! See you on Saturday. And don't forget the caps!" }
        ]
      }
    },
    {
      "id": "marisa-turno", "level": "A2",
      "who": "Marisa", "sub": { "es": "la secretaria de la pediatra", "en": "the pediatrician's receptionist" },
      "usted": true, "voice": "elena", "by": "Agustina", "file": [0.0, 5.6, 10.96, 15.6, 21.2, 26.88, 32.88, 37.68, 41.68, 46.8, 50.88, 54.96], "mood": "polite, professional",
      "place": "consultorio",
      "lines": [
        { "es": "Hola, buenas tardes. Le habla Marisa, del consultorio de la doctora Ferrari, la pediatra.",
          "en": "Hello, good afternoon. This is Marisa, from the office of Dr. Ferrari, the pediatrician.",
          "keep": [{ "word": "consultorio", "definition": "doctor's office", "part_of_speech": "sustantivo", "gender": "masculino", "example": "El consultorio queda en el segundo piso." }] },
        { "es": "Le aviso que el martes la doctora no atiende, porque tiene un congreso.",
          "v": "[clears throat] Le aviso que el martes la doctora no atiende, porque tiene un congreso.",
          "en": "I'm calling to let you know that the doctor isn't seeing patients on Tuesday, because she has a conference.",
          "keep": [{ "phrase": "No atiende", "definition": "he/she isn't seeing patients; he/she isn't picking up (the phone)", "function": "otro", "example": "Los sábados el dentista no atiende. / La llamé, pero no atiende." }] },
        { "es": "Entonces, le tengo que cambiar el turno de Simón, que era a las diez.",
          "v": "[apologetic] Entonces, le tengo que cambiar el turno de Simón, que era a las diez.",
          "en": "So I have to change Simón's appointment, which was at ten.",
          "keep": [{ "word": "turno", "definition": "appointment; shift; turn", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Saqué turno con la doctora para el viernes." }] },
        { "es": "Tengo lugar el jueves a las once y veinte. O si no, el lunes que viene, a primera hora.",
          "en": "I have an opening on Thursday at eleven twenty. Or otherwise next Monday, first thing in the morning.",
          "keep": [{ "phrase": "a primera hora", "definition": "first thing (in the morning)", "function": "otro", "example": "Te llamo mañana a primera hora." },
            { "phrase": "o si no", "definition": "or else, otherwise", "function": "otro", "example": "Vamos en tren. O si no, en colectivo." }] },
        { "es": "Le pido que llegue diez minutos antes, con la credencial de la obra social y la libreta de vacunas.",
          "en": "Please arrive ten minutes early, with your health insurance card and the vaccination record.",
          "keep": [{ "word": "obra social", "definition": "health insurance (through your job)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "¿Qué obra social tenés?" },
            { "word": "libreta de vacunas", "definition": "vaccination record (a booklet)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "En el jardín piden la libreta de vacunas." }] },
        { "es": "Y si ese día tiene fiebre o tos, me avisa antes, por favor, así no espera con los otros chicos.",
          "en": "And if he has a fever or a cough that day, please let me know beforehand, so he doesn't wait with the other kids." },
        { "es": "¿Me confirma qué día le conviene? Muchas gracias. Que tenga un buen día.",
          "v": "¿Me confirma qué día le conviene? Muchas gracias. [warmly] Que tenga un buen día.",
          "en": "Could you confirm which day suits you? Thank you very much. Have a nice day.",
          "keep": [{ "phrase": "¿Qué día le conviene?", "definition": "which day suits you? (formal)", "function": "pregunta", "notes": "con vos: ¿qué día te conviene?", "example": "Tengo el lunes y el miércoles. ¿Qué día le conviene?" }] }
      ],
      "q": [
        { "q": "¿Por qué le cambian el turno a Simón?", "ok": "Porque la doctora tiene un congreso", "no": ["Porque la doctora tiene fiebre", "Porque Simón tiene tos"], "at": 1 },
        { "q": "¿A qué hora es el turno del jueves?", "ok": "A las once y veinte", "no": ["A las diez", "A las doce y veinte"], "at": 3 },
        { "q": "¿Qué hay que llevar?", "ok": "La credencial y la libreta de vacunas", "no": ["La credencial y una foto carnet", "El documento y un análisis"], "at": 4 }
      ],
      "say": {
        "cue": "Tell Marisa which day you want: Thursday or Monday.",
        "to": [
          { "is": "lunes", "has": "lunes|primera hora|la semana que viene", "did": { "es": "Que el lunes", "en": "Monday" },
            "ways": ["Mejor el lunes a primera hora.", "El jueves no puedo. El lunes, por favor.", "El lunes está bien.", "Prefiero el lunes, gracias."],
            "es": "Muy bien, entonces el lunes a las ocho. Hasta luego.", "en": "Very good, Monday at eight, then. Goodbye." },
          { "is": "jueves", "has": "jueves|once y veinte|el primero", "did": { "es": "Que el jueves", "en": "Thursday" },
            "ways": ["El jueves está bien, gracias.", "El jueves a las once y veinte, por favor.", "Prefiero el jueves.", "Me conviene el jueves."],
            "es": "Perfecto, lo anoto: jueves, once y veinte. Hasta luego.", "v": "[pleased] Perfecto, lo anoto: jueves... once y veinte. Hasta luego.", "en": "Perfect, I'll write it down: Thursday, eleven twenty. Goodbye." }
        ]
      }
    },
    {
      "id": "ruben-taller", "level": "B1",
      "who": "Rubén", "sub": { "es": "el mecánico", "en": "the mechanic" },
      "voice": "tomas", "by": "Agustín", "file": [0.0, 9.12, 14.96, 20.72, 27.84, 33.36, 40.4, 44.88, 49.44, 53.52, 57.12, 60.56], "mood": "gruff, friendly",
      "lines": [
        { "es": "Hola, ¿qué tal? Rubén, del taller. Ya estuve mirando tu auto. ¡Pará un poco con eso, Cacho! Perdón.",
          "v": "Hola, ¿qué tal? Rubén, del taller. Ya estuve mirando tu auto. [hammering on metal] [shouts] ¡Pará un poco con eso, CACHO! [sighs] Perdón.",
          "en": "Hi, how are you? Rubén, from the garage. I've been looking at your car. Cut that out for a minute, Cacho! Sorry.",
          "keep": [{ "word": "taller", "definition": "repair shop, garage; workshop", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Llevé el auto al taller." },
            { "phrase": "¡Pará un poco!", "definition": "hang on!; cut it out!", "function": "otro", "register": "coloquial", "example": "¡Pará un poco! No puedo pensar con tanto ruido." }] },
        { "es": "La buena: el ruidito ese que hacía no era nada, un tornillo flojo. Ya está.",
          "v": "[cheerful] La buena: el ruidito ese que hacía no era nada, un tornillo flojo. Ya está.",
          "en": "The good news: that little noise it was making was nothing, just a loose screw. It's done.",
          "keep": [{ "word": "tornillo", "definition": "screw", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Falta un tornillo en la silla." },
            { "word": "flojo", "definition": "loose; weak; lazy", "part_of_speech": "adjetivo", "gender": "", "example": "Tengo un diente flojo." }] },
        { "es": "La mala: los frenos están gastados, y así no podés andar, es peligroso.",
          "v": "[serious] La mala: los frenos están GASTADOS, y así NO podés andar, es peligroso.",
          "en": "The bad news: the brakes are worn out, and you can't drive around like that, it's dangerous.",
          "keep": [{ "word": "freno", "definition": "brake", "part_of_speech": "sustantivo", "gender": "masculino", "example": "¡Pisá el freno!" },
            { "word": "gastado", "definition": "worn out", "part_of_speech": "adjetivo", "gender": "", "example": "Estas zapatillas están muy gastadas." }] },
        { "es": "Con los repuestos y la mano de obra, te sale ciento ochenta mil. En efectivo te hago el diez por ciento.",
          "v": "Con los repuestos y la mano de obra, te sale... ciento ochenta mil. [confiding] En efectivo te hago el diez por ciento.",
          "en": "With parts and labor, it comes to a hundred and eighty thousand. In cash I'll take ten percent off.",
          "keep": [{ "phrase": "Te hago el diez por ciento", "definition": "I'll give you ten percent off", "function": "otro", "register": "coloquial", "example": "Si llevás dos, te hago el diez por ciento." }] },
        { "es": "Si me decís que sí ahora, pido los repuestos y el jueves a la tarde ya lo tenés.",
          "en": "If you tell me yes now, I'll order the parts and you'll have it by Thursday afternoon." },
        { "es": "Y fijate que la batería está viejita. Todavía aguanta, pero en invierno te puede dejar a pata.",
          "v": "Y fijate que la batería está viejita. [chuckles] Todavía aguanta, pero en invierno te puede dejar a PATA.",
          "en": "And keep in mind the battery's getting old. It's still holding up, but in winter it could leave you stranded.",
          "keep": [{ "phrase": "dejar a pata", "definition": "to leave (someone) stranded, with no ride", "function": "otro", "register": "coloquial", "notes": "quedarse a pata = quedarse sin auto o sin transporte", "example": "El paro nos puede dejar a pata a todos." }] },
        { "es": "¿Qué hago, lo arreglo? Decime y arranco. ¡Abrazo!",
          "v": "¿Qué hago, lo arreglo? Decime y arranco. [warmly] ¡Abrazo!",
          "en": "So what do I do, shall I fix it? Say the word and I'll get started. Take care!",
          "keep": [{ "phrase": "Decime y arranco", "definition": "say the word and I'll get started", "function": "otro", "register": "coloquial", "notes": "arrancar: to start (an engine, a job)", "example": "Tengo todo listo para pintar. Decime y arranco." }] }
      ],
      "q": [
        { "q": "¿Qué hay que cambiarle al auto?", "ok": "Los frenos", "no": ["La batería", "Las ruedas"], "at": 2 },
        { "q": "¿Cuánto sale todo?", "ok": "$180.000", "no": ["$118.000", "$280.000"], "at": 3 },
        { "q": "¿Para cuándo puede estar listo?", "ok": "Para el jueves a la tarde", "no": ["Para mañana a la tarde", "Para el martes a la mañana"], "at": 4 }
      ],
      "say": {
        "cue": "Tell Rubén if he should fix it.",
        "to": [
          { "is": "no", "sure": "pensar|lo pienso|todavia|por ahora no|lo tengo que hablar|es much[oa]|car[oa]\\b|te aviso|no lo arregl|no tengo", "did": { "es": "Que lo tengo que pensar", "en": "That I have to think about it" },
            "ways": ["Dejame pensarlo y te aviso.", "Uy, es mucho. ¿Se puede pagar en cuotas?", "Todavía no, lo tengo que hablar en casa.", "Por ahora no, gracias."],
            "es": "Dale, pensalo y avisame. Pero así no salgas a la ruta, ¿eh?", "v": "Dale, pensalo y avisame. [serious] Pero así NO salgas a la ruta, ¿eh?", "en": "OK, think it over and let me know. But don't take it out on the highway like this." },
          { "is": "yes", "has": "arregl|hacelo|arranca|pago en efectivo|cambialos|metele|el jueves", "did": { "es": "Que lo arregle", "en": "To fix it" },
            "ways": ["Sí, dale, arreglalo.", "Dale, hacelo. Pago en efectivo.", "Sí, arrancá nomás.", "Bueno, dale. El jueves lo paso a buscar."],
            "es": "Listo, ya pido todo. El jueves te llamo. ¡Chau!", "v": "[pleased] Listo, ya pido todo. El jueves te llamo. ¡Chau!", "en": "Done, I'll order everything. I'll call you on Thursday. Bye!" }
        ]
      }
    },
    {
      "id": "sole-reunion", "level": "B1",
      "who": "Sole", "sub": { "es": "una compañera de trabajo", "en": "a coworker" },
      "voice": "elena", "by": "Valeria", "file": [0.0, 4.16, 10.96, 16.8, 22.56, 27.76, 32.72, 39.36, 44.32, 48.48, 52.16, 56.0], "mood": "discreet, amused",
      "lines": [
        { "es": "Che, te hablo bajito porque estoy en la reunión. ¿Dónde estás?",
          "v": "[clearly] Che, te hablo bajito porque estoy en la reunión. ¿Dónde ESTÁS?",
          "en": "Hey, I'm talking quietly because I'm in the meeting. Where are you?" },
        { "es": "Al final empezó a las tres, no a las tres y media. Recién entró el jefe y ya preguntó por vos.",
          "v": "Al final empezó a las TRES, no a las tres y media. [nervous] Recién entró el jefe y ya preguntó por vos.",
          "en": "It started at three in the end, not three thirty. The boss just walked in and he's already asked about you.",
          "keep": [{ "phrase": "Preguntó por vos", "definition": "he/she asked about you, asked for you", "function": "otro", "example": "Vino tu primo y preguntó por vos." }] },
        { "es": "Igual, por ahora está hablando Gastón, y ese no para más, así que tranqui.",
          "v": "Igual, por ahora está hablando Gastón, [stifling a laugh] y ese no para MÁS, así que tranqui.",
          "en": "Anyway, for now Gastón's talking, and he never stops, so take it easy.",
          "keep": [{ "word": "igual", "definition": "equal; the same; anyway", "part_of_speech": "adverbio", "gender": "", "example": "Llueve, pero igual salimos." },
            { "word": "tranqui", "definition": "relaxed, chill; take it easy (short for «tranquilo»)", "part_of_speech": "adjetivo", "gender": "", "register": "coloquial", "example": "Tranqui, llegamos bien." }] },
        { "es": "Después te toca a vos, con lo de las ventas. Andá mirando la presentación en el ascensor.",
          "v": "Después te toca a VOS, con lo de las ventas. Andá mirando la presentación en el ascensor.",
          "en": "Then it's your turn, with the sales thing. Start looking over the presentation in the elevator.",
          "keep": [{ "phrase": "Te toca a vos", "definition": "it's your turn", "function": "otro", "example": "Yo cociné ayer, hoy te toca a vos." }] },
        { "es": "Ojo, que no es en el diez, es en el once. En el diez están arreglando el aire.",
          "v": "[urgently] Ojo, que no es en el diez, es en el ONCE. En el diez están arreglando el aire.",
          "en": "Careful, it's not on ten, it's on eleven. They're fixing the AC on ten.",
          "keep": [{ "word": "aire", "definition": "air; (short for «aire acondicionado») air conditioning", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Abrí la ventana, que falta aire. / Prendé el aire, que hace calor." }] },
        { "es": "Entrá por la puerta de atrás, sentate al lado mío y hacé como si nada.",
          "v": "[playful] Entrá por la puerta de atrás, sentate al lado mío, y hacé como si nada.",
          "en": "Come in through the back door, sit next to me and act like nothing happened.",
          "keep": [{ "phrase": "como si nada", "definition": "as if nothing had happened", "function": "otro", "example": "Se cayó, se levantó y siguió como si nada." }] },
        { "es": "¿Llegás en diez minutos, o les digo que se te complicó? Uy, me están mirando. ¡Chau!",
          "v": "¿Llegás en diez minutos, o les digo que se te complicó? [gasps] Uy, me están mirando. [whispers quickly] ¡Chau!",
          "en": "Will you be here in ten minutes, or do I tell them something came up? Oops, they're looking at me. Bye!" }
      ],
      "q": [
        { "q": "¿A qué hora empezó la reunión?", "ok": "A las tres", "no": ["A las tres y media", "A las dos y media"], "at": 1 },
        { "q": "¿De qué tenés que hablar vos?", "ok": "De las ventas", "no": ["Del aire", "De los horarios"], "at": 3 },
        { "q": "¿En qué piso es?", "ok": "En el once", "no": ["En el diez", "En el doce"], "at": 4 }
      ],
      "say": {
        "cue": "Tell Sole if you'll be there in ten minutes.",
        "to": [
          { "is": "no", "sure": "media hora|una hora|veinte minutos|recien salgo|se me complico|me cubris|decile|enferm|me quede", "did": { "es": "Que no llego", "en": "That I won't make it" },
            "ways": ["No llego, estoy en el subte.", "Me falta media hora. ¿Me cubrís?", "Uy, recién salgo de casa.", "No, deciles que se me complicó."],
            "es": "Uh… Bueno, les digo algo. Vos vení igual.", "v": "[sighs] Uh... Bueno, les digo algo. Vos vení igual.", "en": "Ugh… OK, I'll tell them something. Come anyway." },
          { "is": "yes", "has": "en (?:diez|cinco|dos)|(?:diez|cinco|dos) minutos|llego|llegando|en el ascensor|en la (?:esquina|puerta|entrada)|abajo|subiendo|entrando|(?:ya|ahi) (?:subo|entro|estoy|voy)|guardame", "did": { "es": "Que ya llego", "en": "That I'm almost there" },
            "ways": ["Sí, en diez estoy ahí.", "Estoy en el ascensor.", "Ya llego, guardame un lugar.", "Sí, estoy en la esquina."],
            "es": "¡Buenísimo! Apurate, que Gastón ya está terminando.", "v": "[excited] ¡Buenísimo! Apurate, que Gastón ya está terminando.", "en": "Great! Hurry up, Gastón's almost done." }
        ]
      }
    },
    {
      "id": "pablo-depto", "level": "B1",
      "who": "Pablo", "sub": { "es": "el de la inmobiliaria", "en": "the real estate agent" },
      "voice": "tomas", "by": "Diego", "file": [0.0, 5.76, 13.6, 19.84, 26.16, 32.56, 37.36, 43.44, 47.04, 50.88, 54.48, 58.24], "mood": "smooth, upbeat",
      "place": "vereda",
      "lines": [
        { "es": "Hola, ¿cómo estás? Te habla Pablo, de la inmobiliaria, por el departamento de Villa Crespo.",
          "v": "[upbeat] Hola, ¿cómo estás? Te habla Pablo, de la inmobiliaria, por el departamento de Villa Crespo.",
          "en": "Hi, how are you? This is Pablo, from the real estate agency, about the apartment in Villa Crespo.",
          "keep": [{ "word": "inmobiliaria", "definition": "real estate agency", "part_of_speech": "sustantivo", "gender": "femenino", "example": "La inmobiliaria abre a las diez." }] },
        { "es": "Mirá, está buenísimo: tres ambientes, con balcón y mucha luz. Eso sí, es un segundo piso por escalera.",
          "v": "[enthusiastic] Mirá, está BUENÍSIMO: tres ambientes, con balcón y mucha luz. [quickly, under his breath] Eso sí, es un segundo piso por escalera.",
          "en": "Look, it's great: three rooms, with a balcony and lots of light. One thing, though: it's a second-floor walk-up.",
          "keep": [{ "word": "ambiente", "definition": "atmosphere; environment; room", "part_of_speech": "sustantivo", "gender": "masculino", "notes": "en los avisos, el living y los dormitorios: tres ambientes = living y dos dormitorios", "example": "Buscamos un departamento de tres ambientes." },
            { "phrase": "por escalera", "definition": "walk-up (with no elevator)", "function": "otro", "example": "Es un tercer piso por escalera." }] },
        { "es": "El alquiler es de novecientos mil, más las expensas, que son unas ciento veinte lucas.",
          "v": "El alquiler es de novecientos mil... más las expensas, que son unas ciento veinte lucas.",
          "en": "The rent is nine hundred thousand, plus the building fees, which are about a hundred and twenty thousand.",
          "keep": [{ "word": "expensas", "show": "las expensas", "definition": "building fees (monthly)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "¿Cuánto se paga de expensas?" }] },
        { "es": "Piden un mes de depósito y una garantía. Y sí, aceptan mascotas, que me habías preguntado.",
          "v": "Piden un mes de depósito y una garantía. [pleased] Y SÍ, aceptan mascotas, que me habías preguntado.",
          "en": "They ask for a month's deposit and a guarantor. And yes, they accept pets, since you'd asked me.",
          "keep": [{ "word": "garantía", "definition": "guarantee; guarantor (for a lease)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Para alquilar te piden una garantía." },
            { "word": "mascota", "definition": "pet", "part_of_speech": "sustantivo", "gender": "femenino", "example": "En este edificio aceptan mascotas." }] },
        { "es": "Te digo la verdad: se alquila rápido. Ayer lo vieron dos parejas, y una lo está pensando.",
          "v": "[confiding] Te digo la verdad: se alquila RÁPIDO. Ayer lo vieron dos parejas, y una lo está pensando.",
          "en": "I'll be honest with you: it won't last long. Two couples saw it yesterday, and one's thinking it over.",
          "keep": [{ "phrase": "Te digo la verdad", "definition": "I'll be honest with you", "function": "muletilla", "example": "Te digo la verdad: no me gustó la película." }] },
        { "es": "Te puedo ofrecer mañana a las seis, o el sábado a las once. ¿Qué te conviene?",
          "en": "I can offer you tomorrow at six, or Saturday at eleven. Which works better for you?" },
        { "es": "Y si te gusta, lo reservás ahí mismo con una seña. Avisame y lo anoto. ¡Saludos!",
          "v": "Y si te gusta, lo reservás ahí mismo, con una seña. Avisame y lo anoto. [warmly] ¡Saludos!",
          "en": "And if you like it, you can hold it right there with a deposit. Let me know and I'll put you down. All the best!",
          "keep": [{ "word": "seña", "definition": "deposit, down payment (to hold something); sign, gesture", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Dejé una seña para reservar la mesa. / Me hizo una seña con la mano." },
            { "phrase": "ahí mismo", "definition": "right there", "function": "otro", "example": "La parada está ahí mismo, en la esquina." }] }
      ],
      "q": [
        { "q": "¿Qué es lo malo del departamento?", "ok": "No tiene ascensor", "no": ["No tiene balcón", "No aceptan mascotas"], "at": 1 },
        { "q": "¿Cuánto son las expensas?", "ok": "$120.000", "no": ["$900.000", "$20.000"], "at": 2 },
        { "q": "¿Cuándo se puede ver?", "ok": "Mañana o el sábado", "no": ["Hoy o mañana", "Solo el sábado"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Pablo when you want to see it: tomorrow or Saturday.",
        "to": [
          { "is": "sábado", "has": "sabado|a las once|el fin de semana", "did": { "es": "Que el sábado", "en": "Saturday" },
            "ways": ["El sábado a las once está bien.", "Mañana no puedo. Mejor el sábado.", "Prefiero el sábado.", "¿Puede ser el sábado?"],
            "es": "Listo, el sábado a las once. Te espero en la puerta.", "v": "[pleased] Listo, el sábado a las once. Te espero en la puerta.", "en": "Done, Saturday at eleven. I'll wait for you at the door." },
          { "is": "mañana", "has": "manana|a las seis", "did": { "es": "Que mañana", "en": "Tomorrow" },
            "ways": ["Mañana a las seis me queda bien.", "Mejor mañana.", "Dale, mañana a las seis.", "Prefiero mañana, gracias."],
            "es": "Perfecto, mañana a las seis. Ahora te mando la dirección.", "v": "[pleased] Perfecto, mañana a las seis. Ahora te mando la dirección.", "en": "Perfect, tomorrow at six. I'll send you the address now." }
        ]
      }
    },
    {
      "id": "graciela-depto", "level": "B1",
      "who": "Graciela", "sub": { "es": "la dueña del departamento", "en": "the landlady" },
      "voice": "elena", "by": "Carolina", "file": [0.0, 6.24, 13.6, 20.64, 27.76, 36.88, 43.68, 48.8, 53.52, 58.48, 62.32, 66.72], "mood": "polite, embarrassed",
      "place": "casa",
      "lines": [
        { "es": "Hola, buen día. Habla Graciela, la dueña del departamento. ¿Cómo andan por ahí?",
          "v": "[warmly] Hola, buen día. Habla Graciela, la dueña del departamento. ¿Cómo andan por ahí?",
          "en": "Hello, good morning. It's Graciela, the landlady. How's everyone doing over there?" },
        { "es": "Te cuento dos cositas. Primero, por fin conseguí un pintor para la mancha de humedad del baño.",
          "v": "Te cuento dos cositas. Primero, [relieved] por FIN conseguí un pintor para la mancha de humedad del baño.",
          "en": "I have a couple of things to tell you. First, I finally found a painter for the damp stain in the bathroom.",
          "keep": [{ "word": "mancha", "definition": "stain, spot", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Tenés una mancha en la camisa." },
            { "word": "humedad", "definition": "humidity; damp (on a wall)", "part_of_speech": "sustantivo", "gender": "femenino", "example": "Hace calor y hay mucha humedad. / La pared tiene humedad." }] },
        { "es": "Puede ir el viernes, a eso de las diez, pero alguien tiene que estar, porque tarda unas tres horas.",
          "en": "He can go on Friday, at around ten, but someone has to be there, because it takes about three hours.",
          "keep": [{ "phrase": "a eso de", "definition": "around (a time)", "function": "otro", "example": "Llegamos a eso de las nueve." }] },
        { "es": "Después hay que dejar la ventana abierta y no usar la ducha hasta el otro día. Es un lío, ya sé.",
          "v": "Después hay que dejar la ventana abierta y NO usar la ducha hasta el otro día. [apologetic] Es un LÍO, ya sé.",
          "en": "Afterwards you have to leave the window open and not use the shower until the next day. It's a hassle, I know.",
          "keep": [{ "word": "lío", "definition": "mess, hassle; trouble", "part_of_speech": "sustantivo", "gender": "masculino", "example": "¡Qué lío hay en esta pieza!" }] },
        { "es": "Y lo otro: a partir del mes que viene sube el alquiler, por el índice. Queda en seiscientos ochenta mil.",
          "v": "Y lo otro: a partir del mes que viene sube el alquiler, por el índice. [sighs] Queda en... seiscientos ochenta mil.",
          "en": "And the other thing… starting next month the rent goes up, because of the index. It'll be six hundred and eighty thousand.",
          "keep": [{ "word": "alquiler", "definition": "rent", "part_of_speech": "sustantivo", "gender": "masculino", "example": "Pago el alquiler del uno al cinco." }] },
        { "es": "Las expensas siguen igual, por suerte. Si tenés alguna duda, me llamás y lo charlamos.",
          "v": "Las expensas siguen igual, por suerte. [kindly] Si tenés alguna duda, me llamás y lo charlamos.",
          "en": "The building fees stay the same, luckily. If you have any questions, call me and we'll talk it over.",
          "keep": [{ "phrase": "por suerte", "definition": "luckily", "function": "otro", "example": "Por suerte no llovió." }] },
        { "es": "Avisame por lo del viernes, así le confirmo al pintor. ¡Un cariño!",
          "v": "Avisame por lo del viernes, así le confirmo al pintor. [warmly] ¡Un cariño!",
          "en": "Let me know about Friday, so I can confirm with the painter. Take care!",
          "keep": [{ "phrase": "lo del viernes", "definition": "the Friday thing; what we said about Friday", "function": "otro", "notes": "lo de + tema: lo del auto, lo de tu hermano", "example": "¿Qué hacemos con lo del viernes?" }] }
      ],
      "q": [
        { "q": "¿Para qué va el pintor?", "ok": "Para arreglar una mancha", "no": ["Para pintar toda la casa", "Para arreglar la ducha"], "at": 1 },
        { "q": "¿Qué no se puede usar hasta el otro día?", "ok": "La ducha", "no": ["La cocina", "La ventana"], "at": 3 },
        { "q": "¿En cuánto queda el alquiler?", "ok": "$680.000", "no": ["$670.000", "$608.000"], "at": 4 }
      ],
      "say": {
        "cue": "Tell Graciela if someone will be home on Friday at ten.",
        "to": [
          { "is": "no", "sure": "no hay nadie|no va a haber nadie|el viernes no|viaj|(?:el|para el) (?:lunes|martes|miercoles|jueves|sabado)|otro dia|a la tarde", "did": { "es": "Que el viernes no", "en": "Not on Friday" },
            "ways": ["El viernes a esa hora no hay nadie.", "El viernes trabajo. ¿Puede ser el sábado?", "Uy, no. ¿Puede ir a la tarde?", "El viernes no puedo. ¿Y el lunes?"],
            "es": "No te preocupes, le pregunto si puede otro día y te digo.", "v": "[kindly] No te preocupes, le pregunto si puede otro día y te digo.", "en": "Don't worry, I'll ask him if he can come another day and let you know." },
          { "is": "yes", "has": "estoy|espero|va a estar|voy a estar|van a estar|el viernes a las diez|hay alguien|venga", "did": { "es": "Que sí, el viernes", "en": "Yes, on Friday" },
            "ways": ["Sí, el viernes estoy en casa.", "Sí, no hay problema, lo espero.", "Dale, el viernes a las diez está bien.", "Sí, va a estar mi suegra."],
            "es": "¡Qué bien! Ya le aviso. Se llama Oscar, es un amor.", "v": "[delighted] ¡Qué bien! Ya le aviso. Se llama Oscar, es un AMOR.", "en": "Wonderful! I'll let him know. His name's Oscar, he's a sweetheart." }
        ]
      }
    },
    {
      "id": "juanchi-celular", "level": "B1",
      "who": "Juanchi", "sub": { "es": "un amigo, con una anécdota", "en": "a friend, with a story to tell" },
      "voice": "tomas", "by": "Diego", "file": [0.0, 4.72, 12.08, 20.24, 27.44, 33.76, 40.48, 47.6, 51.44, 56.08, 60.16, 64.16], "mood": "amused, playful",
      "place": "bar",
      "lines": [
        { "es": "¡No sabés lo que me pasó! Escuchá, que te vas a reír.",
          "v": "[laughing] ¡No SABÉS lo que me pasó! [excited] Escuchá, que te vas a reír.",
          "en": "You won't believe what happened to me! Listen, this'll make you laugh.",
          "keep": [{ "phrase": "¡No sabés lo que me pasó!", "definition": "you won't believe what happened to me!", "function": "sorpresa", "register": "coloquial", "example": "¡No sabés lo que me pasó! Me encontré con mi ex en el subte." }] },
        { "es": "Esta mañana iba en el bondi, medio dormido, y cuando me bajé me di cuenta de que no tenía el celular.",
          "v": "Esta mañana iba en el bondi, medio dormido... y cuando me bajé, me di CUENTA de que no tenía el celular.",
          "en": "This morning I was on the bus, half asleep, and when I got off I realized I didn't have my phone.",
          "keep": [{ "word": "bondi", "definition": "bus (slang for colectivo)", "part_of_speech": "sustantivo", "gender": "masculino", "register": "lunfardo", "example": "Me tomo el bondi en la esquina." },
            { "phrase": "Me di cuenta", "definition": "I realized", "function": "otro", "example": "Me di cuenta tarde." }] },
        { "es": "Me quería morir. Volví corriendo a la parada, pregunté en el kiosco… y nada.",
          "v": "[groans] Me quería MORIR. Volví corriendo a la parada, pregunté en el kiosco... [sighs] y nada.",
          "en": "I wanted to die. I ran back to the stop, asked at the kiosk… and nothing.",
          "keep": [{ "phrase": "Me quería morir", "definition": "I wanted to die (so upset or embarrassed)", "function": "otro", "register": "coloquial", "example": "Mandé el mensaje al grupo equivocado. ¡Me quería morir!" }], "gap": 0.4 },
        { "es": "Entonces una señora me presta el teléfono, me llamo… ¡y empieza a sonar mi mochila!",
          "v": "Entonces una señora me presta el teléfono, me llamo... [pause] [bursts out laughing] ¡y empieza a sonar mi MOCHILA!",
          "en": "Then a lady lends me her phone, I call myself… and my backpack starts ringing!" },
        { "es": "¡Lo había guardado yo, abajo de la campera! Y toda la parada mirándome.",
          "v": "[laughing] ¡Lo había guardado YO, abajo de la campera! Y toda la parada mirándome.",
          "en": "I'd put it there myself, under my jacket! And everyone at the stop was looking at me." },
        { "es": "La señora se mataba de risa. Y encima me regaló un alfajor, para el susto.",
          "v": "[chuckles] La señora se mataba de risa. Y encima me regaló un ALFAJOR, para el susto.",
          "en": "The lady was cracking up. And on top of that she gave me an alfajor, to get over the scare.",
          "keep": [{ "phrase": "Se mataba de risa", "definition": "he/she was cracking up", "function": "otro", "register": "coloquial", "example": "Le conté el chiste y se mataba de risa." },
            { "word": "susto", "definition": "fright, scare", "part_of_speech": "sustantivo", "gender": "masculino", "example": "¡Qué susto me diste!" }] },
        { "es": "En fin, nada, eso. ¿A vos te pasó algo así alguna vez? Contame.",
          "v": "[exhales] En fin... nada, eso. [curious] ¿A vos te pasó algo así alguna vez? Contame.",
          "en": "Anyway, that's it. Has anything like that ever happened to you? Tell me.",
          "keep": [{ "phrase": "Nada, eso", "definition": "anyway, that's it (to wrap up)", "function": "muletilla", "register": "coloquial", "example": "Bueno, nada, eso. Hablamos mañana." }] }
      ],
      "q": [
        { "q": "¿Qué pensó que había perdido?", "ok": "El celular", "no": ["La mochila", "La campera"], "at": 1 },
        { "q": "¿Dónde estaba?", "ok": "En la mochila", "no": ["En el bondi", "En el kiosco"], "at": 3 },
        { "q": "¿Qué le regaló la señora?", "ok": "Un alfajor", "no": ["Un café", "Una campera"], "at": 5 }
      ],
      "say": {
        "cue": "Tell Juanchi if something like that has ever happened to you.",
        "to": [
          { "is": "no", "sure": "nunca|jamas|no me paso|todavia no|a mi no", "did": { "es": "Que nunca", "en": "Never" },
            "ways": ["No, a mí nunca me pasó.", "No, nunca. ¡Pero qué susto!", "Por suerte, no.", "Todavía no. ¡Toco madera!"],
            "es": "¡Qué suerte! Yo vivo así.", "v": "[laughs] ¡Qué suerte! Yo VIVO así.", "en": "Lucky you! That's my whole life." },
          { "is": "yes", "has": "mil veces|me paso|me pasa|una vez|siempre|todo el tiempo|con (?:las llaves|los anteojos|la billetera)|tambien|a mi", "did": { "es": "Que sí, a mí también", "en": "Yes, me too" },
            "ways": ["¡Sí, mil veces!", "Sí, me pasó con las llaves.", "Sí, una vez en el subte.", "¡Me pasa siempre!"],
            "es": "¿Viste? ¡Me tenés que contar! Te llamo a la noche.", "v": "[laughs] ¿Viste? ¡Me TENÉS que contar! Te llamo a la noche.", "en": "See? You have to tell me! I'll call you tonight." }
        ]
      }
    }
  ],
  "otra": { "es": "¿Cómo? Se escuchó cortado. ¿Me lo repetís?", "v": "[confused] ¿Cómo? Se escuchó cortado. ¿Me lo repetís?", "en": "What? It came through choppy. Can you say that again?" },
  "fin": { "es": "Bueno, dale, después hablamos. ¡Chau, chau!", "v": "Bueno, dale, después hablamos. [warmly] ¡Chau, chau!", "en": "OK, well, let's talk later. Bye!" },
  "usted": {
    "otra": { "es": "¿Perdón? Se escuchó cortado. ¿Me lo repite, por favor?", "v": "[confused] ¿Perdón? Se escuchó cortado. ¿Me lo repite, por favor?", "en": "Sorry? It came through choppy. Could you say that again, please?" },
    "fin": { "es": "Bueno, no hay problema, después hablamos. ¡Hasta luego!", "v": "Bueno, no hay problema, después hablamos. [warmly] ¡Hasta luego!", "en": "OK, no problem, we'll talk later. Goodbye!" }
  }
};
