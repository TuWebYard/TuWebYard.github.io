const TOPIC = {
      storageKey: "qm_biologia",
      pageTitle: "QuizMaster - Biología Celular",
      appName: "QuizMaster",
      badge: "BC",
      subtitle: "Biología Celular y Genética",
      categories: [
        { key: "CELULA", shortLabel: "Célula", fullLabel: "La célula", emoji: "🦠", color: "chem-emerald" },
        { key: "GENETICA", shortLabel: "Genética", fullLabel: "Genética y división celular", emoji: "🧬", color: "chem-violet" }
      ],
      levels: [
        { level: 1, title: "Básico", stars: "★☆☆", color: "chem-emerald", desc: "Orgánulos y bases del ADN" },
        { level: 2, title: "Intermedio", stars: "★★☆", color: "neon-cyan", desc: "Membrana, mitosis y transcripción" },
        { level: 3, title: "Avanzado", stars: "★★★", color: "chem-crimson", desc: "Meiosis y cruces mendelianos" }
      ],
      ui: {
        duelDescription: "Rondas cronometradas de 12s con comodines 50/50, tiempo extra y pista.",
        filterLabel: "Filtrar por tema:",
        allLabel: "Todos",
        allEmoji: "🔬",
        createTitle: "Creador de Preguntas de Biología",
        placeholderName: "Tema (Ej: Fotosíntesis)",
        placeholderTag: "Etiqueta corta (Ej: ATP)",
        placeholderExplanation: "Explicación detallada",
        statsTitle: "Biólogo en formación",
        statsSubtitle: "Nivel 2",
        masteredLabel: "Temas dominados"
      },
      ranking: [
        { name: "Andrea L.", group: "Grupo B", xp: 2210 },
        { name: "Luis F.", group: "Grupo A", xp: 1870 },
        { name: "María J.", group: "Grupo B", xp: 1305 }
      ],
      selfGroup: "Tu grupo",
      questions: [
        {
          id: "b_cel_1", name: "Mitocondria", formula: "ATP", type: "CELULA", level: 1, xp: 25,
          question: "¿Qué orgánulo produce la mayor parte del ATP de una célula eucariota?",
          options: ["Mitocondria", "Ribosoma", "Aparato de Golgi", "Lisosoma"],
          correct: 0,
          explanation: "El ciclo de Krebs y la cadena de transporte de electrones de la respiración aeróbica ocurren en la mitocondria.",
          fact: "Las mitocondrias tienen su propio ADN, que casi siempre se hereda por vía materna."
        },
        {
          id: "b_cel_2", name: "Ribosomas", formula: "Proteínas", type: "CELULA", level: 1, xp: 25,
          question: "¿En qué estructura se sintetizan las proteínas?",
          options: ["Ribosomas", "Núcleo", "Vacuola", "Centriolos"],
          correct: 0,
          explanation: "Los ribosomas traducen el ARN mensajero en cadenas de aminoácidos. Pueden estar libres en el citoplasma o unidos al retículo endoplasmático rugoso.",
          fact: "Las bacterias también tienen ribosomas, aunque más pequeños (70S frente a 80S)."
        },
        {
          id: "b_cel_3", name: "Célula vegetal", formula: "Celulosa", type: "CELULA", level: 1, xp: 25,
          question: "¿Qué estructura tienen las células vegetales pero no las animales?",
          options: ["Pared celular de celulosa", "Membrana plasmática", "Mitocondrias", "Ribosomas"],
          correct: 0,
          explanation: "La pared de celulosa da rigidez y forma a la célula vegetal. Membrana, mitocondrias y ribosomas están en ambos tipos de célula.",
          fact: "Los cloroplastos son otra estructura exclusiva de las células vegetales."
        },
        {
          id: "b_gen_1", name: "Bases del ADN", formula: "A–T", type: "GENETICA", level: 1, xp: 25,
          question: "¿Con qué base nitrogenada se empareja la adenina en el ADN?",
          options: ["Timina", "Guanina", "Citosina", "Uracilo"],
          correct: 0,
          explanation: "La adenina se une a la timina con dos puentes de hidrógeno; la guanina a la citosina con tres.",
          fact: "En el ARN, el uracilo reemplaza a la timina."
        },
        {
          id: "b_cel_4", name: "Membrana plasmática", formula: "1972", type: "CELULA", level: 2, xp: 50,
          question: "¿Qué modelo describe la membrana plasmática como una bicapa de fosfolípidos con proteínas que se desplazan en ella?",
          options: ["Mosaico fluido", "Unidad de membrana", "Llave y cerradura", "Endosimbiosis"],
          correct: 0,
          explanation: "El modelo de mosaico fluido, propuesto por Singer y Nicolson en 1972, describe una bicapa lipídica dinámica con proteínas integrales y periféricas.",
          fact: "El colesterol regula la fluidez de la membrana en las células animales."
        },
        {
          id: "b_gen_2", name: "Mitosis", formula: "Metafase", type: "GENETICA", level: 2, xp: 50,
          question: "¿En qué fase de la mitosis los cromosomas se alinean en el plano ecuatorial de la célula?",
          options: ["Metafase", "Profase", "Anafase", "Telofase"],
          correct: 0,
          explanation: "En la metafase, las fibras del huso unen cada cromosoma por su centrómero y los alinean en la placa ecuatorial.",
          fact: "En la anafase, las cromátidas hermanas se separan hacia polos opuestos."
        },
        {
          id: "b_gen_3", name: "Transcripción", formula: "ADN → ARN", type: "GENETICA", level: 2, xp: 50,
          question: "¿Cómo se llama el proceso de copiar un fragmento de ADN en ARN mensajero?",
          options: ["Transcripción", "Traducción", "Replicación", "Transducción"],
          correct: 0,
          explanation: "La ARN polimerasa lee una hebra de ADN y sintetiza el ARN mensajero complementario.",
          fact: "En las células eucariotas, la transcripción ocurre en el núcleo."
        },
        {
          id: "b_gen_4", name: "Meiosis", formula: "2n → n", type: "GENETICA", level: 3, xp: 100,
          question: "A partir de una célula diploide, ¿cuántas células haploides produce la meiosis?",
          options: ["4", "2", "1", "8"],
          correct: 0,
          explanation: "La meiosis tiene dos divisiones sucesivas: la primera separa los cromosomas homólogos y la segunda las cromátidas, dando cuatro células haploides.",
          fact: "El entrecruzamiento en la profase I aumenta la variabilidad genética."
        },
        {
          id: "b_gen_5", name: "Herencia mendeliana", formula: "Aa × Aa", type: "GENETICA", level: 3, xp: 100,
          question: "Al cruzar dos heterocigotos (Aa × Aa) con dominancia completa, ¿qué proporción fenotípica se espera?",
          options: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1"],
          correct: 0,
          explanation: "Los genotipos salen 1 AA : 2 Aa : 1 aa. AA y Aa muestran el fenotipo dominante, por eso la proporción fenotípica es 3 : 1.",
          fact: "1 : 2 : 1 es la proporción genotípica del mismo cruce."
        }
      ]
    };
