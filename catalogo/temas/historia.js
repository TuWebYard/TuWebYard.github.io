const TOPIC = {
      storageKey: "qm_historia",
      pageTitle: "QuizMaster - Historia Dominicana",
      appName: "QuizMaster",
      badge: "HD",
      subtitle: "Historia Dominicana",
      categories: [
        { key: "COLONIA", shortLabel: "Colonia", fullLabel: "Época colonial", emoji: "⛵", color: "chem-amber" },
        { key: "REPUBLICA", shortLabel: "República", fullLabel: "Primera y Segunda República", emoji: "🇩🇴", color: "neon-cyan" },
        { key: "MODERNA", shortLabel: "Moderna", fullLabel: "Siglo XX", emoji: "🏛️", color: "chem-crimson" }
      ],
      levels: [
        { level: 1, title: "Básico", stars: "★☆", color: "chem-emerald", desc: "Fechas y hechos clave" },
        { level: 2, title: "Avanzado", stars: "★★", color: "chem-amber", desc: "Personajes, lugares y contexto" }
      ],
      ui: {
        duelDescription: "Rondas cronometradas de 12s con comodines 50/50, tiempo extra y pista.",
        filterLabel: "Filtrar por época:",
        allLabel: "Todas",
        allEmoji: "📜",
        createTitle: "Creador de Preguntas de Historia",
        placeholderName: "Tema (Ej: Independencia)",
        placeholderTag: "Fecha o etiqueta (Ej: 1844)",
        placeholderExplanation: "Explicación detallada",
        statsTitle: "Historiador en formación",
        statsSubtitle: "Nivel 2",
        masteredLabel: "Temas dominados"
      },
      ranking: [
        { name: "Camila R.", group: "Sección 02", xp: 1980 },
        { name: "José M.", group: "Sección 01", xp: 1640 },
        { name: "Valeria P.", group: "Sección 02", xp: 1210 }
      ],
      selfGroup: "Tu sección",
      questions: [
        {
          id: "h_col_1", name: "Llegada de Colón", formula: "1492", type: "COLONIA", level: 1, xp: 25,
          question: "¿Qué nombre le dio Cristóbal Colón a la isla al llegar en diciembre de 1492?",
          options: ["La Española", "Quisqueya", "Borinquen", "Juana"],
          correct: 0,
          explanation: "Colón la bautizó como La Española (Isla Española). Quisqueya es uno de los nombres que le daban los taínos; Borinquen era Puerto Rico y Juana fue el nombre que Colón dio a Cuba.",
          fact: "Los taínos llamaban a la isla Haití, Quisqueya o Bohío."
        },
        {
          id: "h_rep_1", name: "Independencia", formula: "1844", type: "REPUBLICA", level: 1, xp: 25,
          question: "¿En qué fecha se proclamó la Independencia Nacional dominicana?",
          options: ["27 de febrero de 1844", "16 de agosto de 1863", "6 de noviembre de 1844", "30 de mayo de 1961"],
          correct: 0,
          explanation: "La noche del 27 de febrero de 1844 los trinitarios proclamaron la independencia frente a la dominación haitiana en la Puerta del Conde, Santo Domingo.",
          fact: "El 16 de agosto es el Día de la Restauración y el 6 de noviembre, el Día de la Constitución."
        },
        {
          id: "h_rep_2", name: "Restauración", formula: "1863", type: "REPUBLICA", level: 1, xp: 25,
          question: "¿Qué hecho dio inicio a la Guerra de la Restauración en 1863?",
          options: ["El Grito de Capotillo", "El trabucazo de la Puerta de la Misericordia", "La Batalla de Azua", "El Grito de Yara"],
          correct: 0,
          explanation: "El 16 de agosto de 1863 un grupo de patriotas izó la bandera en el cerro de Capotillo contra la anexión a España de 1861, iniciando la guerra que restauró la república en 1865.",
          fact: "El Grito de Yara (1868) inició la guerra de independencia de Cuba."
        },
        {
          id: "h_mod_1", name: "Fin de la dictadura", formula: "1961", type: "MODERNA", level: 1, xp: 25,
          question: "¿En qué año fue ajusticiado Rafael Leónidas Trujillo, tras unos 31 años en el poder?",
          options: ["1961", "1965", "1930", "1978"],
          correct: 0,
          explanation: "Trujillo fue ajusticiado el 30 de mayo de 1961. Había llegado al poder en 1930.",
          fact: "1930 es el año en que comenzó la llamada Era de Trujillo."
        },
        {
          id: "h_col_2", name: "Santo Domingo", formula: "s. XV", type: "COLONIA", level: 2, xp: 50,
          question: "¿Qué ciudad, fundada por Bartolomé Colón a finales del siglo XV, es la más antigua de América con poblamiento europeo continuo?",
          options: ["Santo Domingo", "La Habana", "San Juan", "Cartagena de Indias"],
          correct: 0,
          explanation: "Santo Domingo fue fundada en la ribera oriental del Ozama (1496–1498) y trasladada a la ribera occidental por Nicolás de Ovando en 1502.",
          fact: "Su Ciudad Colonial es Patrimonio de la Humanidad de la UNESCO desde 1990."
        },
        {
          id: "h_col_3", name: "Primera universidad", formula: "1538", type: "COLONIA", level: 2, xp: 50,
          question: "¿Qué institución, creada por bula papal en 1538, se considera la primera universidad de América?",
          options: ["Universidad Santo Tomás de Aquino", "Universidad de San Marcos", "Real Universidad de México", "Universidad de Salamanca"],
          correct: 0,
          explanation: "La bula In Apostolatus Culmine del papa Pablo III elevó el estudio dominico de Santo Domingo a universidad. La UASD se considera su heredera.",
          fact: "San Marcos (Lima) y la Real Universidad de México se fundaron en 1551."
        },
        {
          id: "h_rep_3", name: "Trabucazo", formula: "Mella", type: "REPUBLICA", level: 2, xp: 50,
          question: "¿Quién disparó el trabucazo en la Puerta de la Misericordia la noche del 27 de febrero de 1844?",
          options: ["Matías Ramón Mella", "Juan Pablo Duarte", "Francisco del Rosario Sánchez", "Pedro Santana"],
          correct: 0,
          explanation: "El disparo de Mella fue la señal para el levantamiento. Sánchez dirigió la acción en la Puerta del Conde.",
          fact: "Duarte estaba en el exilio esa noche y regresó al país en marzo de 1844."
        },
        {
          id: "h_rep_4", name: "Primera Constitución", formula: "1844", type: "REPUBLICA", level: 2, xp: 50,
          question: "¿En qué ciudad se proclamó la primera Constitución dominicana, el 6 de noviembre de 1844?",
          options: ["San Cristóbal", "Santiago de los Caballeros", "Santo Domingo", "Moca"],
          correct: 0,
          explanation: "La Asamblea Constituyente se reunió en San Cristóbal y aprobó la primera Constitución el 6 de noviembre de 1844.",
          fact: "Cada 6 de noviembre se celebra el Día de la Constitución."
        },
        {
          id: "h_mod_2", name: "Revolución de Abril", formula: "1965", type: "MODERNA", level: 2, xp: 50,
          question: "¿Quién encabezó el bando constitucionalista en la Revolución de Abril de 1965?",
          options: ["Francisco Alberto Caamaño Deñó", "Joaquín Balaguer", "Juan Bosch", "Antonio Imbert Barrera"],
          correct: 0,
          explanation: "Caamaño dirigió a los constitucionalistas, que buscaban restituir el gobierno de Juan Bosch, derrocado en 1963. Imbert Barrera encabezó el bando contrario.",
          fact: "La guerra terminó tras la intervención militar de Estados Unidos."
        }
      ]
    };
