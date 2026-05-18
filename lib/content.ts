
export const LANGUAGES = [
  { code: "es", name: "Spanish", flag: "🇪🇸", nativeName: "Español" },
  { code: "fr", name: "French", flag: "🇫🇷", nativeName: "Français" },
  { code: "de", name: "German", flag: "🇩🇪", nativeName: "Deutsch" },
  { code: "ja", name: "Japanese", flag: "🇯🇵", nativeName: "日本語" },
  { code: "zh", name: "Mandarin", flag: "🇨🇳", nativeName: "普通话" },
  { code: "ar", name: "Arabic", flag: "🇸🇦", nativeName: "العربية" },
  { code: "it", name: "Italian", flag: "🇮🇹", nativeName: "Italiano" },
  { code: "pt", name: "Portuguese", flag: "🇧🇷", nativeName: "Português" },
];

// ─── Lesson Categories ────────────────────────────────────────────────────────

export type LessonStep = {
  type: "phrase" | "grammar" | "example" | "tip";
  content: string;
  translation?: string;
  note?: string;
};

export type Lesson = {
  id: string;
  title: string;
  categoryId: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
  xpReward: number;
  steps: LessonStep[];
};

export type Category = {
  id: string;
  title: string;
  icon: string;
  color: string;
  lessons: Lesson[];
};

export const LESSON_CONTENT: Record<string, Category[]> = {
  es: [
    {
      id: "basics",
      title: "Basics",
      icon: "⭐",
      color: "#4F46E5",
      lessons: [
        {
          id: "es_basics_1",
          title: "Greetings",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 5,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Hola", translation: "Hello", note: "Used any time of day" },
            { type: "phrase", content: "Buenos días", translation: "Good morning", note: "Used until noon" },
            { type: "phrase", content: "Buenas tardes", translation: "Good afternoon", note: "Used noon to evening" },
            { type: "phrase", content: "Buenas noches", translation: "Good night", note: "Used in the evening" },
            { type: "grammar", content: "In Spanish, adjectives must agree in gender and number with the noun they describe.", note: "Buenos/Buenas changes based on context" },
            { type: "example", content: "¡Hola! ¿Cómo estás?", translation: "Hello! How are you?" },
            { type: "example", content: "Buenos días, señor.", translation: "Good morning, sir." },
            { type: "tip", content: "Spaniards often greet with a kiss on each cheek. In Latin America, a handshake is more common." },
          ],
        },
        {
          id: "es_basics_2",
          title: "Introductions",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 6,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Me llamo...", translation: "My name is...", note: "Literally: I call myself" },
            { type: "phrase", content: "¿Cómo te llamas?", translation: "What is your name?", note: "Informal" },
            { type: "phrase", content: "Mucho gusto", translation: "Nice to meet you" },
            { type: "phrase", content: "Soy de...", translation: "I am from...", note: "Used to state origin" },
            { type: "example", content: "Me llamo Ana. ¿Cómo te llamas?", translation: "My name is Ana. What is your name?" },
            { type: "example", content: "Soy de España. Mucho gusto.", translation: "I am from Spain. Nice to meet you." },
          ],
        },
      ],
    },
    {
      id: "food",
      title: "Food & Drink",
      icon: "🍽️",
      color: "#10B981",
      lessons: [
        {
          id: "es_food_1",
          title: "At the Restaurant",
          categoryId: "food",
          difficulty: "beginner",
          estimatedMinutes: 6,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Una mesa para dos, por favor", translation: "A table for two, please" },
            { type: "phrase", content: "¿Cuál es el plato del día?", translation: "What is the special of the day?" },
            { type: "phrase", content: "La cuenta, por favor", translation: "The bill, please" },
            { type: "example", content: "Quisiera un café y un pastel.", translation: "I would like a coffee and a pastry." },
          ],
        },
      ],
    },
    {
      id: "travel",
      title: "Travel",
      icon: "✈️",
      color: "#F59E0B",
      lessons: [
        {
          id: "es_travel_1",
          title: "Getting Around",
          categoryId: "travel",
          difficulty: "intermediate",
          estimatedMinutes: 7,
          xpReward: 75,
          steps: [
            { type: "phrase", content: "¿Dónde está la estación?", translation: "Where is the station?" },
            { type: "phrase", content: "Un billete a Madrid, por favor", translation: "A ticket to Madrid, please" },
            { type: "phrase", content: "¿Cuánto cuesta?", translation: "How much does it cost?" },
            { type: "example", content: "¿A qué hora sale el tren?", translation: "What time does the train leave?" },
          ],
        },
      ],
    },
    {
      id: "business",
      title: "Business",
      icon: "💼",
      color: "#8B5CF6",
      lessons: [
        {
          id: "es_business_1",
          title: "Professional Meetings",
          categoryId: "business",
          difficulty: "advanced",
          estimatedMinutes: 8,
          xpReward: 100,
          steps: [
            { type: "phrase", content: "Encantado de conocerle", translation: "Pleased to meet you (formal)" },
            { type: "phrase", content: "¿Cuál es su empresa?", translation: "What is your company?" },
            { type: "phrase", content: "Podemos agendar una reunión", translation: "We can schedule a meeting" },
            { type: "example", content: "Le presento a mi colega.", translation: "I introduce you to my colleague." },
          ],
        },
      ],
    },
  ],
  fr: [
    {
      id: "basics",
      title: "Basics",
      icon: "⭐",
      color: "#4F46E5",
      lessons: [
        {
          id: "fr_basics_1",
          title: "Greetings",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 5,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Bonjour", translation: "Hello / Good morning" },
            { type: "phrase", content: "Bonsoir", translation: "Good evening" },
            { type: "phrase", content: "Bonne nuit", translation: "Good night" },
            { type: "phrase", content: "Salut", translation: "Hi (informal)" },
            { type: "example", content: "Bonjour! Comment allez-vous?", translation: "Hello! How are you? (formal)" },
            { type: "tip", content: "In France, greet with 'la bise' (cheek kiss). The number of kisses varies by region." },
          ],
        },
        {
          id: "fr_basics_2",
          title: "Introductions",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 6,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Je m'appelle...", translation: "My name is..." },
            { type: "phrase", content: "Comment vous appelez-vous?", translation: "What is your name? (formal)" },
            { type: "phrase", content: "Enchanté(e)", translation: "Nice to meet you" },
            { type: "phrase", content: "Je suis de...", translation: "I am from..." },
            { type: "example", content: "Je m'appelle Marie. Enchanté!", translation: "My name is Marie. Nice to meet you!" },
          ],
        },
      ],
    },
    {
      id: "food",
      title: "Food & Drink",
      icon: "🍽️",
      color: "#10B981",
      lessons: [
        {
          id: "fr_food_1",
          title: "At the Café",
          categoryId: "food",
          difficulty: "beginner",
          estimatedMinutes: 6,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Un café, s'il vous plaît", translation: "A coffee, please" },
            { type: "phrase", content: "L'addition, s'il vous plaît", translation: "The bill, please" },
            { type: "phrase", content: "Je voudrais...", translation: "I would like..." },
            { type: "example", content: "Je voudrais un croissant et un café.", translation: "I would like a croissant and a coffee." },
          ],
        },
      ],
    },
  ],
  de: [
    {
      id: "basics",
      title: "Basics",
      icon: "⭐",
      color: "#4F46E5",
      lessons: [
        {
          id: "de_basics_1",
          title: "Greetings",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 5,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Hallo", translation: "Hello" },
            { type: "phrase", content: "Guten Morgen", translation: "Good morning" },
            { type: "phrase", content: "Guten Tag", translation: "Good day" },
            { type: "phrase", content: "Guten Abend", translation: "Good evening" },
            { type: "example", content: "Wie geht es dir?", translation: "How are you?" },
          ],
        },
      ],
    },
  ],
  ja: [
    {
      id: "basics",
      title: "Basics",
      icon: "⭐",
      color: "#4F46E5",
      lessons: [
        {
          id: "ja_basics_1",
          title: "Greetings",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 5,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Konnichiwa", translation: "Hello" },
            { type: "phrase", content: "Ohayou gozaimasu", translation: "Good morning (formal)" },
            { type: "phrase", content: "Konbanwa", translation: "Good evening" },
            { type: "example", content: "Genki desu ka?", translation: "How are you?" },
          ],
        },
      ],
    },
  ],
  zh: [
    {
      id: "basics",
      title: "Basics",
      icon: "⭐",
      color: "#4F46E5",
      lessons: [
        {
          id: "zh_basics_1",
          title: "Greetings",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 5,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Nǐ hǎo", translation: "Hello" },
            { type: "phrase", content: "Zǎo shang hǎo", translation: "Good morning" },
            { type: "phrase", content: "Wǎn shang hǎo", translation: "Good evening" },
            { type: "example", content: "Nǐ hǎo ma?", translation: "How are you?" },
          ],
        },
      ],
    },
  ],
  ar: [
    {
      id: "basics",
      title: "Basics",
      icon: "⭐",
      color: "#4F46E5",
      lessons: [
        {
          id: "ar_basics_1",
          title: "Greetings",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 5,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Marhaba", translation: "Hello" },
            { type: "phrase", content: "As-salamu alaykum", translation: "Peace be upon you" },
            { type: "phrase", content: "Sabah al-khayr", translation: "Good morning" },
            { type: "example", content: "Kaif halak?", translation: "How are you?" },
          ],
        },
      ],
    },
  ],
  it: [
    {
      id: "basics",
      title: "Basics",
      icon: "⭐",
      color: "#4F46E5",
      lessons: [
        {
          id: "it_basics_1",
          title: "Greetings",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 5,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Ciao", translation: "Hello/Goodbye" },
            { type: "phrase", content: "Buongiorno", translation: "Good morning" },
            { type: "phrase", content: "Buonasera", translation: "Good evening" },
            { type: "example", content: "Come stai?", translation: "How are you?" },
          ],
        },
      ],
    },
  ],
  pt: [
    {
      id: "basics",
      title: "Basics",
      icon: "⭐",
      color: "#4F46E5",
      lessons: [
        {
          id: "pt_basics_1",
          title: "Greetings",
          categoryId: "basics",
          difficulty: "beginner",
          estimatedMinutes: 5,
          xpReward: 50,
          steps: [
            { type: "phrase", content: "Olá", translation: "Hello" },
            { type: "phrase", content: "Bom dia", translation: "Good morning" },
            { type: "phrase", content: "Boa noite", translation: "Good evening" },
            { type: "example", content: "Como vai?", translation: "How are you?" },
          ],
        },
      ],
    },
  ],
};

// ─── Vocabulary ───────────────────────────────────────────────────────────────

export type VocabWord = {
  word: string;
  translation: string;
  pronunciation?: string;
  example?: string;
};

export const VOCAB_DATA: Record<string, VocabWord[]> = {
  es: [
    { word: "Hola", translation: "Hello", pronunciation: "OH-lah" },
    { word: "Gracias", translation: "Thank you", pronunciation: "GRAH-syahs" },
    { word: "Por favor", translation: "Please", pronunciation: "por fah-VOR" },
    { word: "Adiós", translation: "Goodbye", pronunciation: "ah-dee-OHS" },
    { word: "Agua", translation: "Water", pronunciation: "AH-gwah" },
    { word: "Comida", translation: "Food", pronunciation: "koh-MEE-dah" },
    { word: "Casa", translation: "House", pronunciation: "KAH-sah" },
    { word: "Libro", translation: "Book", pronunciation: "LEE-broh" },
    { word: "Gato", translation: "Cat", pronunciation: "GAH-toh" },
    { word: "Perro", translation: "Dog", pronunciation: "PEH-rroh" },
  ],
  fr: [
    { word: "Bonjour", translation: "Hello", pronunciation: "bohn-ZHOOR" },
    { word: "Merci", translation: "Thank you", pronunciation: "mehr-SEE" },
    { word: "S'il vous plaît", translation: "Please", pronunciation: "seel voo PLEH" },
    { word: "Au revoir", translation: "Goodbye", pronunciation: "oh ruh-VWAHR" },
    { word: "Eau", translation: "Water", pronunciation: "oh" },
    { word: "Nourriture", translation: "Food", pronunciation: "noo-ree-TUR" },
    { word: "Maison", translation: "House", pronunciation: "meh-ZON" },
    { word: "Livre", translation: "Book", pronunciation: "LEE-vruh" },
    { word: "Chat", translation: "Cat", pronunciation: "shah" },
    { word: "Chien", translation: "Dog", pronunciation: "shee-AHN" },
  ],
  de: [
    { word: "Hallo", translation: "Hello", pronunciation: "HAH-loh" },
    { word: "Danke", translation: "Thank you", pronunciation: "DAHN-kuh" },
    { word: "Bitte", translation: "Please", pronunciation: "BIT-uh" },
    { word: "Auf Wiedersehen", translation: "Goodbye", pronunciation: "owf VEE-der-zay-en" },
    { word: "Wasser", translation: "Water", pronunciation: "VAHS-ser" },
    { word: "Essen", translation: "Food", pronunciation: "EHS-sen" },
    { word: "Haus", translation: "House", pronunciation: "HOWS" },
    { word: "Buch", translation: "Book", pronunciation: "BOOKH" },
    { word: "Katze", translation: "Cat", pronunciation: "KAHT-suh" },
    { word: "Hund", translation: "Dog", pronunciation: "HOONT" },
  ],
  ja: [
    { word: "Konnichiwa", translation: "Hello", pronunciation: "kohn-nee-chee-WAH" },
    { word: "Arigatou", translation: "Thank you", pronunciation: "ah-ree-GAH-toh" },
    { word: "Onegaishimasu", translation: "Please", pronunciation: "oh-neh-GAH-ee-shee-MAHS" },
    { word: "Sayonara", translation: "Goodbye", pronunciation: "sah-yoh-NAH-rah" },
    { word: "Mizu", translation: "Water", pronunciation: "MEE-zoo" },
    { word: "Tabemono", translation: "Food", pronunciation: "tah-beh-MOH-noh" },
    { word: "Ie", translation: "House", pronunciation: "ee-EH" },
    { word: "Hon", translation: "Book", pronunciation: "HOHN" },
    { word: "Neko", translation: "Cat", pronunciation: "NEH-koh" },
    { word: "Inu", translation: "Dog", pronunciation: "EE-noo" },
  ],
  zh: [
    { word: "Nǐ hǎo", translation: "Hello", pronunciation: "nee how" },
    { word: "Xièxiè", translation: "Thank you", pronunciation: "shyeh-shyeh" },
    { word: "Qǐngwèn", translation: "Please", pronunciation: "ching-when" },
    { word: "Zàijiàn", translation: "Goodbye", pronunciation: "zai-jee-ahn" },
    { word: "Shuǐ", translation: "Water", pronunciation: "shway" },
    { word: "Shíwù", translation: "Food", pronunciation: "shir-woo" },
    { word: "Fángzi", translation: "House", pronunciation: "fahng-dzuh" },
    { word: "Shū", translation: "Book", pronunciation: "shoo" },
    { word: "Māo", translation: "Cat", pronunciation: "mow" },
    { word: "Gǒu", translation: "Dog", pronunciation: "go" },
  ],
  ar: [
    { word: "Marhaba", translation: "Hello", pronunciation: "mar-HAH-bah" },
    { word: "Shukran", translation: "Thank you", pronunciation: "SHOO-krahn" },
    { word: "Min fadlak", translation: "Please", pronunciation: "min FAHD-lahk" },
    { word: "Ma'a salama", translation: "Goodbye", pronunciation: "mah-ah sah-LAH-mah" },
    { word: "Maa", translation: "Water", pronunciation: "mah" },
    { word: "Akl", translation: "Food", pronunciation: "ahkl" },
    { word: "Bayt", translation: "House", pronunciation: "bayt" },
    { word: "Kitab", translation: "Book", pronunciation: "kee-TAHB" },
    { word: "Qitta", translation: "Cat", pronunciation: "KIT-tah" },
    { word: "Kalb", translation: "Dog", pronunciation: "kahlb" },
  ],
  it: [
    { word: "Ciao", translation: "Hello/Goodbye", pronunciation: "CHOW" },
    { word: "Grazie", translation: "Thank you", pronunciation: "GRAHT-see-eh" },
    { word: "Per favore", translation: "Please", pronunciation: "pair fah-VOR-eh" },
    { word: "Arrivederci", translation: "Goodbye", pronunciation: "ah-ree-vuh-DEHR-chee" },
    { word: "Acqua", translation: "Water", pronunciation: "AHK-kwah" },
    { word: "Cibo", translation: "Food", pronunciation: "CHEE-boh" },
    { word: "Casa", translation: "House", pronunciation: "KAH-sah" },
    { word: "Libro", translation: "Book", pronunciation: "LEE-broh" },
    { word: "Gatto", translation: "Cat", pronunciation: "GAHT-toh" },
    { word: "Cane", translation: "Dog", pronunciation: "KAH-neh" },
  ],
  pt: [
    { word: "Olá", translation: "Hello", pronunciation: "oh-LAH" },
    { word: "Obrigado", translation: "Thank you", pronunciation: "oh-bree-GAH-doh" },
    { word: "Por favor", translation: "Please", pronunciation: "por fah-VOR" },
    { word: "Adeus", translation: "Goodbye", pronunciation: "ah-DEH-oos" },
    { word: "Água", translation: "Water", pronunciation: "AH-gwah" },
    { word: "Comida", translation: "Food", pronunciation: "koh-MEE-dah" },
    { word: "Casa", translation: "House", pronunciation: "KAH-sah" },
    { word: "Livro", translation: "Book", pronunciation: "LEE-vroh" },
    { word: "Gato", translation: "Cat", pronunciation: "GAH-toh" },
    { word: "Cachorro", translation: "Dog", pronunciation: "kah-SHOR-roh" },
  ],
};

// ─── Quiz Questions ───────────────────────────────────────────────────────────

export type QuizQuestion = {
  id: string;
  type: "multiple_choice" | "fill_blank" | "translation";
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  difficulty: "easy" | "medium" | "hard" | "expert";
};

export const QUIZ_DATA: Record<string, QuizQuestion[]> = {
  es: [
    // Easy (10 questions)
    { id: "es_q1", type: "multiple_choice", question: "How do you say 'Hello' in Spanish?", options: ["Bonjour", "Hola", "Ciao", "Hallo"], answer: "Hola", explanation: "'Hola' is the standard Spanish greeting.", difficulty: "easy" },
    { id: "es_q2", type: "multiple_choice", question: "What does 'gracias' mean?", options: ["Please", "Hello", "Thank you", "Goodbye"], answer: "Thank you", explanation: "'Gracias' means 'thank you'.", difficulty: "easy" },
    { id: "es_q3", type: "multiple_choice", question: "How do you say 'Good morning'?", options: ["Buenas noches", "Buenas tardes", "Buenos días", "Buen día"], answer: "Buenos días", explanation: "'Buenos días' is used until noon.", difficulty: "easy" },
    { id: "es_q4", type: "multiple_choice", question: "What does 'agua' mean?", options: ["Food", "Fire", "Water", "Air"], answer: "Water", explanation: "'Agua' means 'water'.", difficulty: "easy" },
    { id: "es_q7", type: "multiple_choice", question: "What does 'Me llamo' mean?", options: ["I call you", "My name is", "I am called here", "You call me"], answer: "My name is", explanation: "'Me llamo' means 'My name is'.", difficulty: "easy" },
    { id: "es_q10", type: "multiple_choice", question: "How do you say 'twenty'?", options: ["diez", "doce", "quince", "veinte"], answer: "veinte", explanation: "'Veinte' is twenty.", difficulty: "easy" },
    { id: "es_q11", type: "multiple_choice", question: "What does 'sí' mean?", options: ["No", "Yes", "Maybe", "Perhaps"], answer: "Yes", explanation: "'Sí' means 'yes'.", difficulty: "easy" },
    { id: "es_q12", type: "multiple_choice", question: "How do you say 'Goodbye'?", options: ["Hola", "Adiós", "Hasta luego", "Buenas noches"], answer: "Adiós", explanation: "'Adiós' means 'goodbye'.", difficulty: "easy" },
    { id: "es_q13", type: "multiple_choice", question: "What does 'por favor' mean?", options: ["Thank you", "Please", "Excuse me", "Sorry"], answer: "Please", explanation: "'Por favor' means 'please'.", difficulty: "easy" },
    { id: "es_q14", type: "multiple_choice", question: "How do you say 'I'?", options: ["Yo", "Tú", "Él", "Nosotros"], answer: "Yo", explanation: "'Yo' means 'I'.", difficulty: "easy" },
    // Medium (5 questions)
    { id: "es_q5", type: "multiple_choice", question: "How do you say 'I am from Spain'?", options: ["Soy de España", "Estoy en España", "Voy a España", "Me gusta España"], answer: "Soy de España", explanation: "'Soy de...' expresses origin.", difficulty: "medium" },
    { id: "es_q6", type: "multiple_choice", question: "What is the formal 'you'?", options: ["tú", "vos", "usted", "él"], answer: "usted", explanation: "'Usted' is formal.", difficulty: "medium" },
    { id: "es_q8", type: "multiple_choice", question: "How do you say 'Where is the hotel?'", options: ["¿Cuándo está el hotel?", "¿Dónde está el hotel?", "¿Cómo está el hotel?", "¿Qué es el hotel?"], answer: "¿Dónde está el hotel?", explanation: "'¿Dónde está...?' means 'Where is...?'", difficulty: "medium" },
    { id: "es_q9", type: "multiple_choice", question: "What does 'todo recto' mean?", options: ["Turn right", "Turn left", "Straight ahead", "Go back"], answer: "Straight ahead", explanation: "'Todo recto' means 'straight ahead'.", difficulty: "medium" },
    { id: "es_q15", type: "multiple_choice", question: "How do you conjugate 'ser' for 'he/she'?", options: ["soy", "eres", "es", "somos"], answer: "es", explanation: "'Es' is third person singular.", difficulty: "medium" },
    // Hard (3 questions)
    { id: "es_q16", type: "multiple_choice", question: "What is the subjunctive of 'hablar' for 'I'?", options: ["hable", "hablo", "hablaría", "hablé"], answer: "hable", explanation: "'Hable' is subjunctive.", difficulty: "hard" },
    { id: "es_q17", type: "multiple_choice", question: "How do you say 'I would have spoken'?", options: ["Habría hablado", "Hablaría", "He hablado", "Hablé"], answer: "Habría hablado", explanation: "'Habría hablado' is conditional perfect.", difficulty: "hard" },
    { id: "es_q18", type: "multiple_choice", question: "What is the difference between 'ser' and 'estar'?", options: ["No difference", "Ser is permanent, estar is temporary", "Estar is permanent, ser is temporary", "Ser is formal, estar is informal"], answer: "Ser is permanent, estar is temporary", explanation: "'Ser' is permanent, 'estar' is temporary.", difficulty: "hard" },
    // Expert (2 questions)
    { id: "es_q19", type: "multiple_choice", question: "What is the pluperfect subjunctive of 'tener' for 'I had'?", options: ["hubiera tenido", "haya tenido", "habría tenido", "hubiese tenido"], answer: "hubiera tenido", explanation: "'Hubiera tenido' is pluperfect subjunctive.", difficulty: "expert" },
    { id: "es_q20", type: "multiple_choice", question: "How do you form the gerund of 'correr'?", options: ["corrido", "corriendo", "corro", "correría"], answer: "corriendo", explanation: "'Corriendo' is the gerund.", difficulty: "expert" },
  ],
  fr: [
    // Easy (10 questions)
    { id: "fr_q1", type: "multiple_choice", question: "How do you say 'Hello' in French?", options: ["Hola", "Bonjour", "Ciao", "Hallo"], answer: "Bonjour", explanation: "'Bonjour' means hello.", difficulty: "easy" },
    { id: "fr_q2", type: "multiple_choice", question: "What does 'merci' mean?", options: ["Please", "Hello", "Thank you", "Goodbye"], answer: "Thank you", explanation: "'Merci' means thank you.", difficulty: "easy" },
    { id: "fr_q3", type: "multiple_choice", question: "How do you say 'I would like'?", options: ["Je veux", "Je voudrais", "J'aime", "Je prends"], answer: "Je voudrais", explanation: "'Je voudrais' is polite.", difficulty: "easy" },
    { id: "fr_q4", type: "multiple_choice", question: "What does 'eau' mean?", options: ["Food", "Fire", "Water", "Air"], answer: "Water", explanation: "'Eau' means water.", difficulty: "easy" },
    { id: "fr_q5", type: "multiple_choice", question: "What does 'pain' mean?", options: ["Pain", "Bread", "Cake", "Butter"], answer: "Bread", explanation: "'Pain' means bread.", difficulty: "easy" },
    { id: "fr_q21", type: "multiple_choice", question: "How do you say 'Goodbye'?", options: ["Bonjour", "Au revoir", "Bonsoir", "Salut"], answer: "Au revoir", explanation: "'Au revoir' means goodbye.", difficulty: "easy" },
    { id: "fr_q22", type: "multiple_choice", question: "What does 'oui' mean?", options: ["No", "Yes", "Maybe", "Please"], answer: "Yes", explanation: "'Oui' means yes.", difficulty: "easy" },
    { id: "fr_q23", type: "multiple_choice", question: "How do you say 'Please'?", options: ["Merci", "S'il vous plaît", "Excusez-moi", "Pardon"], answer: "S'il vous plaît", explanation: "'S'il vous plaît' means please.", difficulty: "easy" },
    { id: "fr_q24", type: "multiple_choice", question: "What does 'chat' mean?", options: ["Dog", "Cat", "Bird", "Fish"], answer: "Cat", explanation: "'Chat' means cat.", difficulty: "easy" },
    { id: "fr_q25", type: "multiple_choice", question: "How do you say 'I'?", options: ["Je", "Tu", "Il", "Nous"], answer: "Je", explanation: "'Je' means I.", difficulty: "easy" },
    // Medium (5 questions)
    { id: "fr_q26", type: "multiple_choice", question: "How do you say 'I am from France'?", options: ["Je suis de France", "Je suis en France", "Je vais à France", "J'aime la France"], answer: "Je suis de France", explanation: "'Je suis de...' expresses origin.", difficulty: "medium" },
    { id: "fr_q27", type: "multiple_choice", question: "What is the formal 'you'?", options: ["tu", "vous", "il", "elle"], answer: "vous", explanation: "'Vous' is formal.", difficulty: "medium" },
    { id: "fr_q28", type: "multiple_choice", question: "How do you say 'Where is the hotel?'", options: ["Où est l'hôtel?", "Quand est l'hôtel?", "Comment est l'hôtel?", "Quel est l'hôtel?"], answer: "Où est l'hôtel?", explanation: "'Où est...?' means 'Where is...?'", difficulty: "medium" },
    { id: "fr_q29", type: "multiple_choice", question: "What does 'tout droit' mean?", options: ["Turn right", "Turn left", "Straight ahead", "Go back"], answer: "Straight ahead", explanation: "'Tout droit' means straight ahead.", difficulty: "medium" },
    { id: "fr_q30", type: "multiple_choice", question: "How do you conjugate 'être' for 'he/she'?", options: ["suis", "es", "est", "sommes"], answer: "est", explanation: "'Est' is third person singular.", difficulty: "medium" },
    // Hard (3 questions)
    { id: "fr_q31", type: "multiple_choice", question: "What is the subjunctive of 'parler' for 'I'?", options: ["parle", "parlez", "parlais", "parlé"], answer: "parle", explanation: "'Parle' is subjunctive.", difficulty: "hard" },
    { id: "fr_q32", type: "multiple_choice", question: "How do you say 'I would have spoken'?", options: ["J'aurais parlé", "Je parlerais", "J'ai parlé", "Je parlai"], answer: "J'aurais parlé", explanation: "'J'aurais parlé' is conditional perfect.", difficulty: "hard" },
    { id: "fr_q33", type: "multiple_choice", question: "What is the difference between 'être' and 'avoir'?", options: ["No difference", "Être is auxiliary, avoir is main", "Avoir is auxiliary, être is main", "Être is formal, avoir is informal"], answer: "Être is auxiliary, avoir is main", explanation: "Both are auxiliaries, but used differently.", difficulty: "hard" },
    // Expert (2 questions)
    { id: "fr_q34", type: "multiple_choice", question: "What is the pluperfect subjunctive of 'avoir' for 'I had'?", options: ["eusse eu", "aie eu", "aurais eu", "eût eu"], answer: "eusse eu", explanation: "'Eusse eu' is pluperfect subjunctive.", difficulty: "expert" },
    { id: "fr_q35", type: "multiple_choice", question: "How do you form the gerund of 'parler'?", options: ["parlé", "parlant", "parle", "parlerait"], answer: "parlant", explanation: "'Parlant' is the gerund.", difficulty: "expert" },
  ],
  de: [
    // Easy (10 questions)
    { id: "de_q1", type: "multiple_choice", question: "How do you say 'Hello'?", options: ["Bonjour", "Hola", "Hallo", "Ciao"], answer: "Hallo", explanation: "'Hallo' is informal greeting.", difficulty: "easy" },
    { id: "de_q2", type: "multiple_choice", question: "What does 'danke' mean?", options: ["Please", "Hello", "Thank you", "Goodbye"], answer: "Thank you", explanation: "'Danke' means thank you.", difficulty: "easy" },
    { id: "de_q3", type: "multiple_choice", question: "How do you say 'Good morning'?", options: ["Guten Abend", "Gute Nacht", "Guten Morgen", "Guten Tag"], answer: "Guten Morgen", explanation: "'Guten Morgen' is good morning.", difficulty: "easy" },
    { id: "de_q4", type: "multiple_choice", question: "What does 'Brot' mean?", options: ["Butter", "Bread", "Beer", "Broth"], answer: "Bread", explanation: "'Brot' means bread.", difficulty: "easy" },
    { id: "de_q5", type: "multiple_choice", question: "How do you say 'I come from Germany'?", options: ["Ich bin Deutschland", "Ich komme aus Deutschland", "Ich gehe nach Deutschland", "Ich lebe in Deutschland"], answer: "Ich komme aus Deutschland", explanation: "'Ich komme aus...' means I come from.", difficulty: "easy" },
    { id: "de_q36", type: "multiple_choice", question: "What does 'ja' mean?", options: ["No", "Yes", "Maybe", "Please"], answer: "Yes", explanation: "'Ja' means yes.", difficulty: "easy" },
    { id: "de_q37", type: "multiple_choice", question: "How do you say 'Goodbye'?", options: ["Hallo", "Auf Wiedersehen", "Guten Abend", "Gute Nacht"], answer: "Auf Wiedersehen", explanation: "'Auf Wiedersehen' means goodbye.", difficulty: "easy" },
    { id: "de_q38", type: "multiple_choice", question: "What does 'bitte' mean?", options: ["Thank you", "Please", "Excuse me", "Sorry"], answer: "Please", explanation: "'Bitte' means please.", difficulty: "easy" },
    { id: "de_q39", type: "multiple_choice", question: "What does 'Katze' mean?", options: ["Dog", "Cat", "Bird", "Fish"], answer: "Cat", explanation: "'Katze' means cat.", difficulty: "easy" },
    { id: "de_q40", type: "multiple_choice", question: "How do you say 'I'?", options: ["Ich", "Du", "Er", "Wir"], answer: "Ich", explanation: "'Ich' means I.", difficulty: "easy" },
    // Medium (5 questions)
    { id: "de_q41", type: "multiple_choice", question: "How do you say 'I am from Germany'?", options: ["Ich bin aus Deutschland", "Ich bin in Deutschland", "Ich gehe nach Deutschland", "Ich mag Deutschland"], answer: "Ich bin aus Deutschland", explanation: "'Ich bin aus...' expresses origin.", difficulty: "medium" },
    { id: "de_q42", type: "multiple_choice", question: "What is the formal 'you'?", options: ["du", "Sie", "er", "sie"], answer: "Sie", explanation: "'Sie' is formal.", difficulty: "medium" },
    { id: "de_q43", type: "multiple_choice", question: "How do you say 'Where is the hotel?'", options: ["Wann ist das Hotel?", "Wo ist das Hotel?", "Wie ist das Hotel?", "Was ist das Hotel?"], answer: "Wo ist das Hotel?", explanation: "'Wo ist...?' means 'Where is...?'", difficulty: "medium" },
    { id: "de_q44", type: "multiple_choice", question: "What does 'geradeaus' mean?", options: ["Turn right", "Turn left", "Straight ahead", "Go back"], answer: "Straight ahead", explanation: "'Geradeaus' means straight ahead.", difficulty: "medium" },
    { id: "de_q45", type: "multiple_choice", question: "How do you conjugate 'sein' for 'he/she'?", options: ["bin", "bist", "ist", "sind"], answer: "ist", explanation: "'Ist' is third person singular.", difficulty: "medium" },
    // Hard (3 questions)
    { id: "de_q46", type: "multiple_choice", question: "What is the subjunctive of 'sprechen' for 'I'?", options: ["spreche", "sprechst", "spricht", "spräche"], answer: "spräche", explanation: "'Spräche' is subjunctive.", difficulty: "hard" },
    { id: "de_q47", type: "multiple_choice", question: "How do you say 'I would have spoken'?", options: ["Ich hätte gesprochen", "Ich würde sprechen", "Ich habe gesprochen", "Ich sprach"], answer: "Ich hätte gesprochen", explanation: "'Ich hätte gesprochen' is conditional perfect.", difficulty: "hard" },
    { id: "de_q48", type: "multiple_choice", question: "What is the difference between 'sein' and 'haben'?", options: ["No difference", "Sein is auxiliary, haben is main", "Haben is auxiliary, sein is main", "Sein is formal, haben is informal"], answer: "Sein is auxiliary, haben is main", explanation: "Both are auxiliaries, used differently.", difficulty: "hard" },
    // Expert (2 questions)
    { id: "de_q49", type: "multiple_choice", question: "What is the pluperfect subjunctive of 'haben' for 'I had'?", options: ["hätte gehabt", "habe gehabt", "hätte gehabt", "hättest gehabt"], answer: "hätte gehabt", explanation: "'Hätte gehabt' is pluperfect subjunctive.", difficulty: "expert" },
    { id: "de_q50", type: "multiple_choice", question: "How do you form the gerund of 'sprechen'?", options: ["gesprochen", "sprechend", "spreche", "sprechte"], answer: "sprechend", explanation: "'Sprechend' is the gerund.", difficulty: "expert" },
  ],
  ja: [
    // Easy (10 questions)
    { id: "ja_q1", type: "multiple_choice", question: "How do you say 'Hello'?", options: ["Konbanwa", "Ohayou", "Konnichiwa", "Sayonara"], answer: "Konnichiwa", explanation: "'Konnichiwa' is hello.", difficulty: "easy" },
    { id: "ja_q2", type: "multiple_choice", question: "What does 'Arigatou' mean?", options: ["Please", "Hello", "Thank you", "Goodbye"], answer: "Thank you", explanation: "'Arigatou' means thank you.", difficulty: "easy" },
    { id: "ja_q3", type: "multiple_choice", question: "How do you say 'Good morning'?", options: ["Konbanwa", "Oyasumi", "Konnichiwa", "Ohayou gozaimasu"], answer: "Ohayou gozaimasu", explanation: "'Ohayou gozaimasu' is formal good morning.", difficulty: "easy" },
    { id: "ja_q51", type: "multiple_choice", question: "What does 'hai' mean?", options: ["No", "Yes", "Maybe", "Please"], answer: "Yes", explanation: "'Hai' means yes.", difficulty: "easy" },
    { id: "ja_q52", type: "multiple_choice", question: "How do you say 'Goodbye'?", options: ["Konnichiwa", "Arigatou", "Sayonara", "Ohayou"], answer: "Sayonara", explanation: "'Sayonara' means goodbye.", difficulty: "easy" },
    { id: "ja_q53", type: "multiple_choice", question: "What does 'onegaishimasu' mean?", options: ["Thank you", "Please", "Excuse me", "Sorry"], answer: "Please", explanation: "'Onegaishimasu' means please.", difficulty: "easy" },
    { id: "ja_q54", type: "multiple_choice", question: "What does 'neko' mean?", options: ["Dog", "Cat", "Bird", "Fish"], answer: "Cat", explanation: "'Neko' means cat.", difficulty: "easy" },
    { id: "ja_q55", type: "multiple_choice", question: "How do you say 'I'?", options: ["Watashi", "Anata", "Kare", "Kanojo"], answer: "Watashi", explanation: "'Watashi' means I.", difficulty: "easy" },
    { id: "ja_q56", type: "multiple_choice", question: "What does 'mizu' mean?", options: ["Fire", "Water", "Air", "Earth"], answer: "Water", explanation: "'Mizu' means water.", difficulty: "easy" },
    { id: "ja_q57", type: "multiple_choice", question: "How do you say 'Good evening'?", options: ["Ohayou", "Konnichiwa", "Konbanwa", "Oyasumi"], answer: "Konbanwa", explanation: "'Konbanwa' is good evening.", difficulty: "easy" },
    // Medium (5 questions)
    { id: "ja_q58", type: "multiple_choice", question: "How do you say 'I am from Japan'?", options: ["Watashi wa Nihon desu", "Watashi wa Nihon kara desu", "Watashi wa Nihon ni imasu", "Watashi wa Nihon ga suki desu"], answer: "Watashi wa Nihon kara desu", explanation: "'Kara' indicates origin.", difficulty: "medium" },
    { id: "ja_q59", type: "multiple_choice", question: "What is the polite form of 'you'?", options: ["Omae", "Kimi", "Anata", "Watashitachi"], answer: "Anata", explanation: "'Anata' is polite.", difficulty: "medium" },
    { id: "ja_q60", type: "multiple_choice", question: "How do you say 'Where is the hotel?'", options: ["Itsu hoteru desu ka?", "Doko hoteru desu ka?", "Nani hoteru desu ka?", "Dou hoteru desu ka?"], answer: "Doko hoteru desu ka?", explanation: "'Doko' means where.", difficulty: "medium" },
    { id: "ja_q61", type: "multiple_choice", question: "What does 'massugu' mean?", options: ["Turn right", "Turn left", "Straight ahead", "Go back"], answer: "Straight ahead", explanation: "'Massugu' means straight ahead.", difficulty: "medium" },
    { id: "ja_q62", type: "multiple_choice", question: "How do you conjugate 'iru' for 'he/she'?", options: ["imasu", "imashita", "imasu", "imasen"], answer: "imasu", explanation: "'Imasu' is present polite.", difficulty: "medium" },
    // Hard (3 questions)
    { id: "ja_q63", type: "multiple_choice", question: "What is the conditional of 'taberu' for 'I'?", options: ["tabereba", "tabetara", "tabemashou", "tabenai"], answer: "tabereba", explanation: "'Tabereba' is conditional.", difficulty: "hard" },
    { id: "ja_q64", type: "multiple_choice", question: "How do you say 'I would have eaten'?", options: ["Tabete ita", "Tabeta deshou", "Tabete ita", "Tabenakatta"], answer: "Tabete ita", explanation: "'Tabete ita' is past progressive.", difficulty: "hard" },
    { id: "ja_q65", type: "multiple_choice", question: "What is the difference between 'iru' and 'aru'?", options: ["No difference", "Iru is for people/animals, aru is for objects", "Aru is for people/animals, iru is for objects", "Iru is formal, aru is informal"], answer: "Iru is for people/animals, aru is for objects", explanation: "'Iru' is for animate, 'aru' is for inanimate.", difficulty: "hard" },
    // Expert (2 questions)
    { id: "ja_q66", type: "multiple_choice", question: "What is the potential form of 'nomu' for 'I can drink'?", options: ["nomeru", "nomaseru", "nomareta", "nomanakereba"], answer: "nomeru", explanation: "'Nomeru' is potential.", difficulty: "expert" },
    { id: "ja_q67", type: "multiple_choice", question: "How do you form the passive of 'taberu'?", options: ["tabe rareru", "taberareru", "tabesaseru", "tabemashou"], answer: "taberareru", explanation: "'Taberareru' is passive.", difficulty: "expert" },
  ],
  zh: [
    // Easy (10 questions)
    { id: "zh_q1", type: "multiple_choice", question: "How do you say 'Hello'?", options: ["Konnichiwa", "Bonjour", "Nǐ hǎo", "Hola"], answer: "Nǐ hǎo", explanation: "'Nǐ hǎo' is hello.", difficulty: "easy" },
    { id: "zh_q2", type: "multiple_choice", question: "What does 'Xièxiè' mean?", options: ["Please", "Hello", "Thank you", "Goodbye"], answer: "Thank you", explanation: "'Xièxiè' means thank you.", difficulty: "easy" },
    { id: "zh_q3", type: "multiple_choice", question: "How do you say 'Goodbye'?", options: ["Nǐ hǎo", "Xièxiè", "Zàijiàn", "Duìbuqǐ"], answer: "Zàijiàn", explanation: "'Zàijiàn' means goodbye.", difficulty: "easy" },
    { id: "zh_q68", type: "multiple_choice", question: "What does 'shì' mean?", options: ["No", "Yes", "Is", "Not"], answer: "Is", explanation: "'Shì' means is/to be.", difficulty: "easy" },
    { id: "zh_q69", type: "multiple_choice", question: "How do you say 'Please'?", options: ["Qǐngwèn", "Qǐng", "Xièxiè", "Duìbuqǐ"], answer: "Qǐng", explanation: "'Qǐng' means please.", difficulty: "easy" },
    { id: "zh_q70", type: "multiple_choice", question: "What does 'mao' mean?", options: ["Dog", "Cat", "Bird", "Fish"], answer: "Cat", explanation: "'Māo' means cat.", difficulty: "easy" },
    { id: "zh_q71", type: "multiple_choice", question: "How do you say 'I'?", options: ["Wǒ", "Nǐ", "Tā", "Wǒmen"], answer: "Wǒ", explanation: "'Wǒ' means I.", difficulty: "easy" },
    { id: "zh_q72", type: "multiple_choice", question: "What does 'shuǐ' mean?", options: ["Fire", "Water", "Air", "Earth"], answer: "Water", explanation: "'Shuǐ' means water.", difficulty: "easy" },
    { id: "zh_q73", type: "multiple_choice", question: "How do you say 'Good morning'?", options: ["Zǎo shang hǎo", "Wǎn shang hǎo", "晚上好", "Nǐ hǎo"], answer: "Zǎo shang hǎo", explanation: "'Zǎo shang hǎo' is good morning.", difficulty: "easy" },
    { id: "zh_q74", type: "multiple_choice", question: "What does 'duōshao qián' mean?", options: ["How are you", "How much", "What time", "Where"], answer: "How much", explanation: "'Duōshao qián' means how much.", difficulty: "easy" },
    // Medium (5 questions)
    { id: "zh_q75", type: "multiple_choice", question: "How do you say 'I am from China'?", options: ["Wǒ shì Zhōngguó", "Wǒ cóng Zhōngguó", "Wǒ zài Zhōngguó", "Wǒ xǐhuān Zhōngguó"], answer: "Wǒ cóng Zhōngguó", explanation: "'Cóng' indicates origin.", difficulty: "medium" },
    { id: "zh_q76", type: "multiple_choice", question: "What is the formal 'you'?", options: ["Nǐ", "Nín", "Tā", "Tāmen"], answer: "Nín", explanation: "'Nín' is formal.", difficulty: "medium" },
    { id: "zh_q77", type: "multiple_choice", question: "How do you say 'Where is the hotel?'", options: ["Shénme shíhou lǚguǎn?", "Nǎli lǚguǎn?", "Nǎge lǚguǎn?", "Zěnyàng lǚguǎn?"], answer: "Nǎli lǚguǎn?", explanation: "'Nǎli' means where.", difficulty: "medium" },
    { id: "zh_q78", type: "multiple_choice", question: "What does 'zhíjìn' mean?", options: ["Turn right", "Turn left", "Straight ahead", "Go back"], answer: "Straight ahead", explanation: "'Zhíjìn' means straight ahead.", difficulty: "medium" },
    { id: "zh_q79", type: "multiple_choice", question: "How do you conjugate 'yǒu' for 'he/she has'?", options: ["wǒ yǒu", "tā yǒu", "nǐ yǒu", "wǒmen yǒu"], answer: "tā yǒu", explanation: "'Tā yǒu' means he/she has.", difficulty: "medium" },
    // Hard (3 questions)
    { id: "zh_q80", type: "multiple_choice", question: "What is the conditional of 'chī' for 'I'?", options: ["chīle", "chīguo", "chīyao", "chībù"], answer: "chīle", explanation: "'Chīle' indicates completion.", difficulty: "hard" },
    { id: "zh_q81", type: "multiple_choice", question: "How do you say 'I would have eaten'?", options: ["Wǒ chīle", "Wǒ huì chī", "Wǒ yǐjīng chīle", "Wǒ xiǎng chī"], answer: "Wǒ yǐjīng chīle", explanation: "'Yǐjīng' means already.", difficulty: "hard" },
    { id: "zh_q82", type: "multiple_choice", question: "What is the difference between 'yǒu' and 'zài'?", options: ["No difference", "Yǒu is possession, zài is location", "Zài is possession, yǒu is location", "Yǒu is formal, zài is informal"], answer: "Yǒu is possession, zài is location", explanation: "'Yǒu' means have, 'zài' means at/in.", difficulty: "hard" },
    // Expert (2 questions)
    { id: "zh_q83", type: "multiple_choice", question: "What is the potential form of 'kàn' for 'I can see'?", options: ["kànde", "kàndejian", "kànbuqǐ", "kànguo"], answer: "kàndejian", explanation: "'Kàndejian' is potential.", difficulty: "expert" },
    { id: "zh_q84", type: "multiple_choice", question: "How do you form the passive of 'chī'?", options: ["bèi chī", "chībù", "chīle", "chīguo"], answer: "bèi chī", explanation: "'Bèi' marks passive voice.", difficulty: "expert" },
  ],
  ar: [
    // Easy (10 questions)
    { id: "ar_q1", type: "multiple_choice", question: "How do you say 'Hello'?", options: ["Bonjour", "Marhaba", "Hola", "Ciao"], answer: "Marhaba", explanation: "'Marhaba' is hello.", difficulty: "easy" },
    { id: "ar_q2", type: "multiple_choice", question: "What does 'Shukran' mean?", options: ["Please", "Hello", "Thank you", "Goodbye"], answer: "Thank you", explanation: "'Shukran' means thank you.", difficulty: "easy" },
    { id: "ar_q3", type: "multiple_choice", question: "What is the formal greeting?", options: ["Marhaba", "As-salamu alaykum", "Sabah al-khayr", "Masa al-khayr"], answer: "As-salamu alaykum", explanation: "'As-salamu alaykum' is formal.", difficulty: "easy" },
    { id: "ar_q85", type: "multiple_choice", question: "What does 'na'am' mean?", options: ["No", "Yes", "Maybe", "Please"], answer: "Yes", explanation: "'Na'am' means yes.", difficulty: "easy" },
    { id: "ar_q86", type: "multiple_choice", question: "How do you say 'Goodbye'?", options: ["Marhaba", "Ma'a salama", "Sabah al-khayr", "Wa alaikum assalam"], answer: "Ma'a salama", explanation: "'Ma'a salama' means goodbye.", difficulty: "easy" },
    { id: "ar_q87", type: "multiple_choice", question: "What does 'min fadlak' mean?", options: ["Thank you", "Please", "Excuse me", "Sorry"], answer: "Please", explanation: "'Min fadlak' means please.", difficulty: "easy" },
    { id: "ar_q88", type: "multiple_choice", question: "What does 'qitta' mean?", options: ["Dog", "Cat", "Bird", "Fish"], answer: "Cat", explanation: "'Qitta' means cat.", difficulty: "easy" },
    { id: "ar_q89", type: "multiple_choice", question: "How do you say 'I'?", options: ["Ana", "Anta", "Huwa", "Nahnu"], answer: "Ana", explanation: "'Ana' means I.", difficulty: "easy" },
    { id: "ar_q90", type: "multiple_choice", question: "What does 'maa' mean?", options: ["Fire", "Water", "Air", "Earth"], answer: "Water", explanation: "'Maa' means water.", difficulty: "easy" },
    { id: "ar_q91", type: "multiple_choice", question: "How do you say 'Good morning'?", options: ["Sabah al-khayr", "Masa al-khayr", "Tisbah ala khair", "Marhaba"], answer: "Sabah al-khayr", explanation: "'Sabah al-khayr' is good morning.", difficulty: "easy" },
    // Medium (5 questions)
    { id: "ar_q92", type: "multiple_choice", question: "How do you say 'I am from Saudi Arabia'?", options: ["Ana min Saudi Arabia", "Ana fi Saudi Arabia", "Ana ila Saudi Arabia", "Ana ahib Saudi Arabia"], answer: "Ana min Saudi Arabia", explanation: "'Min' indicates origin.", difficulty: "medium" },
    { id: "ar_q93", type: "multiple_choice", question: "What is the formal 'you'?", options: ["Anta", "Antum", "Huwa", "Hiya"], answer: "Antum", explanation: "'Antum' is formal plural.", difficulty: "medium" },
    { id: "ar_q94", type: "multiple_choice", question: "How do you say 'Where is the hotel?'", options: ["Mataa al-otel?", "Ayna al-otel?", "Kayfa al-otel?", "Matha al-otel?"], answer: "Ayna al-otel?", explanation: "'Ayna' means where.", difficulty: "medium" },
    { id: "ar_q95", type: "multiple_choice", question: "What does 'dugri' mean?", options: ["Turn right", "Turn left", "Straight ahead", "Go back"], answer: "Straight ahead", explanation: "'Dugri' means straight ahead.", difficulty: "medium" },
    { id: "ar_q96", type: "multiple_choice", question: "How do you conjugate 'akala' for 'he ate'?", options: ["akalt", "akala", "akalat", "akalu"], answer: "akala", explanation: "'Akala' is he ate.", difficulty: "medium" },
    // Hard (3 questions)
    { id: "ar_q97", type: "multiple_choice", question: "What is the conditional of 'akala' for 'I'?", options: ["akalt", "akaltu", "akaltum", "akalti"], answer: "akaltu", explanation: "'Akaltu' is I ate.", difficulty: "hard" },
    { id: "ar_q98", type: "multiple_choice", question: "How do you say 'I would have eaten'?", options: ["Kunt akalt", "Akalt", "Akaltu", "Saakul"], answer: "Kunt akalt", explanation: "'Kunt akalt' is I would have eaten.", difficulty: "hard" },
    { id: "ar_q99", type: "multiple_choice", question: "What is the difference between 'huwa' and 'hiya'?", options: ["No difference", "Huwa is he, hiya is she", "Hiya is he, huwa is she", "Huwa is formal, hiya is informal"], answer: "Huwa is he, hiya is she", explanation: "'Huwa' is he, 'hiya' is she.", difficulty: "hard" },
    // Expert (2 questions)
    { id: "ar_q100", type: "multiple_choice", question: "What is the subjunctive of 'akala' for 'I'?", options: ["aakul", "akul", "akala", "akalt"], answer: "akul", explanation: "'Akul' is subjunctive.", difficulty: "expert" },
    { id: "ar_q101", type: "multiple_choice", question: "How do you form the passive of 'akala'?", options: ["akila", "akalu", "akalat", "akil"], answer: "akila", explanation: "'Akila' is passive.", difficulty: "expert" },
  ],
};

// ─── Speech Practice Phrases ──────────────────────────────────────────────────

export const SPEECH_PHRASES: Record<string, Array<{ phrase: string; translation: string; phonetic?: string }>> = {
  es: [
    { phrase: "Hola, ¿cómo estás?", translation: "Hello, how are you?", phonetic: "OH-lah, KOH-moh ehs-TAHS" },
    { phrase: "Me llamo...", translation: "My name is...", phonetic: "meh YAH-moh" },
    { phrase: "Buenos días", translation: "Good morning", phonetic: "BWEH-nohs DEE-ahs" },
    { phrase: "Muchas gracias", translation: "Thank you very much", phonetic: "MOO-chahs GRAH-syahs" },
    { phrase: "Por favor", translation: "Please", phonetic: "por fah-VOR" },
    { phrase: "¿Dónde está el baño?", translation: "Where is the bathroom?", phonetic: "DON-deh ehs-TAH el BAH-nyoh" },
    { phrase: "No entiendo", translation: "I don't understand", phonetic: "noh en-TYEN-doh" },
    { phrase: "¿Puede repetir?", translation: "Can you repeat?", phonetic: "PWEH-deh reh-peh-TEER" },
  ],
  fr: [
    { phrase: "Bonjour, comment allez-vous?", translation: "Hello, how are you?", phonetic: "bohn-ZHOOR, koh-mahn tah-lay-VOO" },
    { phrase: "Je m'appelle...", translation: "My name is...", phonetic: "zhuh mah-PEL" },
    { phrase: "Merci beaucoup", translation: "Thank you very much", phonetic: "mehr-SEE boh-KOO" },
    { phrase: "S'il vous plaît", translation: "Please", phonetic: "seel voo PLEH" },
    { phrase: "Je ne comprends pas", translation: "I don't understand", phonetic: "zhuh nuh kohm-PRAHN pah" },
  ],
  de: [
    { phrase: "Guten Morgen!", translation: "Good morning!", phonetic: "GOO-ten MOR-gen" },
    { phrase: "Wie geht es dir?", translation: "How are you?", phonetic: "vee GAYT es deer" },
    { phrase: "Ich heiße...", translation: "My name is...", phonetic: "ikh HY-suh" },
    { phrase: "Vielen Dank", translation: "Thank you very much", phonetic: "FEE-len DAHNK" },
    { phrase: "Bitte schön", translation: "You're welcome", phonetic: "BIT-uh SHURN" },
  ],
  ja: [
    { phrase: "Konnichiwa, genki desu ka?", translation: "Hello, how are you?", phonetic: "kohn-nee-chee-WAH, GEN-kee des kah" },
    { phrase: "Watashi wa...", translation: "I am...", phonetic: "wah-TAH-shee wah" },
    { phrase: "Ohayou gozaimasu", translation: "Good morning", phonetic: "oh-HAH-yoh goh-ZY-mahs" },
    { phrase: "Arigatou gozaimasu", translation: "Thank you very much", phonetic: "ah-ree-GAH-toh goh-ZY-mahs" },
    { phrase: "Sumimasen", translation: "Excuse me", phonetic: "soo-mee-MAH-sen" },
  ],
  zh: [
    { phrase: "Nǐ hǎo, nǐ hǎo ma?", translation: "Hello, how are you?", phonetic: "nee how, nee how mah" },
    { phrase: "Wǒ jiào...", translation: "My name is...", phonetic: "woh jow" },
    { phrase: "Zǎo shang hǎo", translation: "Good morning", phonetic: "dzow shahng how" },
    { phrase: "Xièxiè nǐ", translation: "Thank you", phonetic: "shyeh-shyeh nee" },
    { phrase: "Duìbuqǐ", translation: "Sorry", phonetic: "dway-boo-chee" },
  ],
  ar: [
    { phrase: "Marhaba, kayf halak?", translation: "Hello, how are you?", phonetic: "mar-HAH-bah, kayf hah-LAHK" },
    { phrase: "Ana ismee...", translation: "My name is...", phonetic: "AH-nah IS-mee" },
    { phrase: "Sabah al-khayr", translation: "Good morning", phonetic: "sah-BAHH al-KHAIR" },
    { phrase: "Shukran jazilan", translation: "Thank you very much", phonetic: "SHOO-krahn jah-ZEE-lahn" },
    { phrase: "Afwan", translation: "You're welcome", phonetic: "AHF-wahn" },
  ],
  it: [
    { phrase: "Ciao, come stai?", translation: "Hello, how are you?", phonetic: "CHOW, KOH-meh STAH-ee" },
    { phrase: "Mi chiamo...", translation: "My name is...", phonetic: "mee kee-AH-moh" },
    { phrase: "Buongiorno", translation: "Good morning", phonetic: "bwohn-JOR-noh" },
    { phrase: "Grazie mille", translation: "Thank you very much", phonetic: "GRAHT-see-eh MEEL-leh" },
    { phrase: "Prego", translation: "You're welcome", phonetic: "PREH-goh" },
  ],
  pt: [
    { phrase: "Olá, como vai?", translation: "Hello, how are you?", phonetic: "oh-LAH, KOH-moh VAH-ee" },
    { phrase: "Meu nome é...", translation: "My name is...", phonetic: "MEH-oo NOH-meh eh" },
    { phrase: "Bom dia", translation: "Good morning", phonetic: "bohn DEE-ah" },
    { phrase: "Muito obrigado", translation: "Thank you very much", phonetic: "MOO-ee-toh oh-bree-GAH-doh" },
    { phrase: "De nada", translation: "You're welcome", phonetic: "deh NAH-dah" },
  ],
};
