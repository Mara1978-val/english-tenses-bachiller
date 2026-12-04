/* Defining and non-defining relative clauses · teoría detallada y ejercicios nuevos
   Incluye los 10 ejercicios de englishrevealed.co.uk y 10 ejercicios de escritura. */

const RC_THEORY = [
  {
    id: 'rc-intro',
    title: '¿Qué es una oración relativa?',
    text: 'Una oración de relativo añade información sobre un sustantivo que acaba de aparecer. Va justo después de ese sustantivo y se introduce con un pronombre relativo: who, whom, whose, which o that. En español suele traducirse con “que”, “quien” o “cuyo”.',
    examples: [
      ['The man who lives next door is a doctor.', 'El hombre que vive al lado es médico.'],
      ['The book which I bought is great.', 'El libro que compré es estupendo.']
    ]
  },
  {
    id: 'rc-defining',
    title: 'Defining relative clause (especificativa)',
    text: 'Da información ESENCIAL para identificar de qué persona o cosa hablamos. Sin esa oración no sabríamos cuál es. Por eso NO lleva comas. En este tipo se puede usar “that” en lugar de “who” o “which”, y el pronombre se puede omitir cuando funciona como complemento (objeto).',
    examples: [
      ['The dress which/that she bought in Cork is red.', 'El vestido que compró en Cork es rojo. → dice qué vestido.'],
      ['The woman whom/that we met yesterday is very honest.', 'La mujer que conocimos ayer es muy honesta.'],
      ['The book I bought yesterday is on the table.', 'El libro que compré ayer está en la mesa. → el pronombre se omite.']
    ]
  },
  {
    id: 'rc-nondef',
    title: 'Non-defining relative clause (explicativa)',
    text: 'Aporta información EXTRA, no necesaria para identificar el sustantivo. Suele aparecer con nombres propios o con sustantivos únicos (my mother, my only brother, London). Siempre va entre COMAS, nunca se usa “that” y el pronombre NUNCA se omite.',
    examples: [
      ['My dentist, who is very tall, lives in Oslo.', 'Mi dentista, que es muy alto, vive en Oslo. → dato extra.'],
      ['London, which is the capital of the UK, is enormous.', 'Londres, que es la capital del Reino Unido, es enorme.'],
      ['My sister, who lives in Madrid, is a nurse.', 'Mi hermana, que vive en Madrid, es enfermera.']
    ]
  },
  {
    id: 'rc-pronouns',
    title: 'Los pronombres relativos',
    text: 'who = persona que hace la acción (sujeto). whom = persona que recibe la acción (objeto, más formal). whose = posesión (“cuyo/a”). which = cosas o animales. that = personas o cosas SOLO en oraciones definitorias; nunca en no definitorias.',
    examples: [
      ['The teacher who explained the lesson is great.', 'El profesor que explicó la lección es genial.'],
      ['The man whom I trust is my uncle.', 'El hombre en quien confío es mi tío.'],
      ['Joanna, whose father is a doctor, is coming.', 'Joanna, cuyo padre es médico, viene.'],
      ['The car which/that we hired broke down.', 'El coche que alquilamos se averió.']
    ]
  },
  {
    id: 'rc-mistakes',
    title: 'Errores frecuentes y trucos',
    text: '1) No escribas “that” en una no definitoria: “My brother, that lives in Rome…” es incorrecto. 2) No quites las comas en una no definitoria. 3) No pongas comas en una definitoria. 4) “Whose” indica posesión; “who’s” es who is / who has. 5) Con “my only sister”, la información extra va entre comas porque ya sabemos de quién se habla.',
    examples: [
      ['My brother, who lives in Rome, is a lawyer.', 'Mi hermano, que vive en Roma, es abogado. ✓'],
      ['My brother who lives in Rome is a lawyer.', 'Mi hermano que vive en Roma es abogado. → implica que tengo varios hermanos.'],
      ['My only sister, who has beautiful eyes, cooked.', 'Mi única hermana, que tiene ojos bonitos, cocinó. ✓']
    ]
  }
];

/* Ejercicios de la página englishrevealed.co.uk: elegir A o B */
const RC_CHOICES = [
  { id:'rc-c1', a:'London, which has a population of eight million, is a wonderful city.', b:'London which has a population of eight million is a wonderful city.', correct:'a', type:'non-defining', explanation:'Información extra sobre London: necesita comas.', translation:'Londres, que tiene ocho millones de habitantes, es una ciudad maravillosa.' },
  { id:'rc-c2', a:'My only sister who has beautiful eyes prepared the meal.', b:'My only sister, who has beautiful eyes, prepared the meal.', correct:'b', type:'non-defining', explanation:'“My only sister” ya identifica a la persona; el resto es dato extra y va entre comas.', translation:'Mi única hermana, que tiene ojos bonitos, preparó la comida.' },
  { id:'rc-c3', a:'The package, which Jim posted a few days ago, only arrived today.', b:'The package which Jim posted a few days ago only arrived today.', correct:'a', type:'non-defining', explanation:'El paquete ya está identificado; la información sobre Jim es extra.', translation:'El paquete, que Jim envió hace unos días, llegó hoy.' },
  { id:'rc-c4', a:'My grandfather who is dead now came from South of Scotland.', b:'My grandfather, who is dead now, came from South of Scotland.', correct:'b', type:'non-defining', explanation:'Dato extra sobre el abuelo: comas.', translation:'Mi abuelo, que ya está muerto, venía del sur de Escocia.' },
  { id:'rc-c5', a:'The film which I am watching at the moment is boring.', b:'The film, which I am watching at the moment, is boring.', correct:'a', type:'defining', explanation:'Necesitamos la oración para saber de qué película hablamos: sin comas.', translation:'La película que estoy viendo ahora es aburrida.' },
  { id:'rc-c6', a:'This is the car, which we spoke about, the day before yesterday.', b:'This is the car which we spoke about the day before yesterday.', correct:'b', type:'defining', explanation:'Identifica el coche del que se habla: no lleva comas.', translation:'Este es el coche del que hablamos anteayer.' },
  { id:'rc-c7', a:'The building which is next to the swimming pool has been demolished.', b:'The building, which is next to the swimming pool, has been demolished.', correct:'a', type:'defining', explanation:'La ubicación identifica el edificio: definitoria sin comas.', translation:'El edificio que está junto a la piscina ha sido demolido.' },
  { id:'rc-c8', a:'Joanna, whose father is a doctor, is coming to the wedding reception.', b:'Joanna whose father is a doctor is coming to the wedding reception.', correct:'a', type:'non-defining', explanation:'Nombre propio + dato extra: comas y “whose”.', translation:'Joanna, cuyo padre es médico, viene a la boda.' },
  { id:'rc-c9', a:'Do you know the girl, who is talking to Mary?', b:'Do you know the girl who is talking to Mary?', correct:'b', type:'defining', explanation:'La oración identifica a qué chica: no comas.', translation:'¿Conoces a la chica que está hablando con Mary?' },
  { id:'rc-c10', a:'Angela, whom I trust very much, will make a perfect wife.', b:'Angela whom I trust very much will make a perfect wife.', correct:'a', type:'non-defining', explanation:'Dato extra sobre Angela: comas y “whom”.', translation:'Angela, en quien confío mucho, será una esposa perfecta.' }
];

/* Ejercicios nuevos de escritura: unir frases y corregir automáticamente */
const RC_WRITING = [
  { id:'rc-w1', prompt:'Une las dos frases usando who o that.', parts:['I met a man.','He is a famous writer.'], answer:'I met a man who is a famous writer.', required:['man','who','writer'], forbidden:[], commas:false, noThat:false, explanation:'“Who” hace de sujeto y introduce información esencial: sin comas.', translation:'Conocí a un hombre que es un escritor famoso.' },
  { id:'rc-w2', prompt:'Une las dos frases. Puedes omitir el pronombre.', parts:['The book is on the table.','I bought it yesterday.'], answer:'The book I bought yesterday is on the table.', required:['book','bought','yesterday','table'], forbidden:[], commas:false, noThat:false, explanation:'El pronombre es objeto y puede omitirse: “The book I bought…”. También valdría “that/which I bought”.', translation:'El libro que compré ayer está en la mesa.' },
  { id:'rc-w3', prompt:'Une con una oración no definitoria (usa who y comas).', parts:['My mother is a teacher.','She works in London.'], answer:'My mother, who works in London, is a teacher.', required:['mother','who','works','london','teacher'], forbidden:['that'], commas:true, noThat:true, explanation:'“My mother” ya está identificada; el trabajo en Londres es dato extra y lleva comas. Nunca “that”.', translation:'Mi madre, que trabaja en Londres, es profesora.' },
  { id:'rc-w4', prompt:'Une usando whose (posesión).', parts:['The girl won the prize.','Her father is a doctor.'], answer:'The girl whose father is a doctor won the prize.', required:['girl','whose','father','doctor','prize'], forbidden:['that'], commas:false, noThat:true, explanation:'“Whose” indica posesión y especifica de qué chica se habla.', translation:'La chica cuyo padre es médico ganó el premio.' },
  { id:'rc-w5', prompt:'Une con una no definitoria (which + comas).', parts:['London is a wonderful city.','It has a population of eight million.'], answer:'London, which has a population of eight million, is a wonderful city.', required:['london','which','population','million','city'], forbidden:['that'], commas:true, noThat:true, explanation:'Nombre propio + dato extra: dos comas y “which”, nunca “that”.', translation:'Londres, que tiene una población de ocho millones, es una ciudad maravillosa.' },
  { id:'rc-w6', prompt:'Une con una definitoria (which/that, sin comas).', parts:['The car is very old.','We spoke about it yesterday.'], answer:'The car which we spoke about yesterday is very old.', required:['car','spoke','yesterday','old'], forbidden:[], commas:false, noThat:false, explanation:'Necesitamos la oración para identificar el coche: no comas.', translation:'El coche del que hablamos ayer es muy viejo.' },
  { id:'rc-w7', prompt:'Une usando una no definitoria con who.', parts:['My only sister prepared the meal.','She has beautiful eyes.'], answer:'My only sister, who has beautiful eyes, prepared the meal.', required:['sister','who','eyes','prepared','meal'], forbidden:['that'], commas:true, noThat:true, explanation:'Aunque es “only sister”, los ojos son información extra: comas.', translation:'Mi única hermana, que tiene ojos bonitos, preparó la comida.' },
  { id:'rc-w8', prompt:'Une con una no definitoria (which + comas).', parts:['The package arrived today.','Jim posted it a few days ago.'], answer:'The package, which Jim posted a few days ago, arrived today.', required:['package','which','jim','posted','today'], forbidden:['that'], commas:true, noThat:true, explanation:'El paquete ya está identificado; quién lo envió es extra.', translation:'El paquete, que Jim envió hace unos días, llegó hoy.' },
  { id:'rc-w9', prompt:'Une con una definitoria (sin comas).', parts:['Do you know the girl?','She is talking to Mary.'], answer:'Do you know the girl who is talking to Mary?', required:['girl','who','talking','mary'], forbidden:[], commas:false, noThat:false, explanation:'La oración identifica a la chica: definitoria sin comas.', translation:'¿Conoces a la chica que está hablando con Mary?' },
  { id:'rc-w10', prompt:'Une con una no definitoria (whom + comas).', parts:['Angela will make a perfect wife.','I trust her very much.'], answer:'Angela, whom I trust very much, will make a perfect wife.', required:['angela','whom','trust','wife'], forbidden:['that'], commas:true, noThat:true, explanation:'“Whom” es objeto y va en la no definitoria entre comas.', translation:'Angela, en quien confío mucho, será una esposa perfecta.' }
];
