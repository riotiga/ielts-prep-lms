// Complete IELTS Speaking Student Module (Chapters 1–5, omitting Preface & References)
window.IELTS_SPEAKING_MODULE = {
  id: "speaking",
  title: "IELTS Speaking Preparation",
  subtitle: "Academic & General Training • 5 Sequential Chapters + AI Voice Examiner Studio",
  status: "active",
  chapters: [
    {
      id: "sp1",
      number: 1,
      title: "Introduction to the IELTS Speaking Test",
      tagline: "Understand how the face-to-face and video call interview works, its three-part format, and how examiners build your score.",
      estimatedMinutes: 8,
      type: "lesson"
    },
    {
      id: "sp2",
      number: 2,
      title: "IELTS Speaking Assessment & Band Descriptors",
      tagline: "Discover how your Speaking score is calculated across Bands 0–9 and what examiners assess in Fluency, Vocabulary, Grammar, and Pronunciation.",
      estimatedMinutes: 15,
      type: "lesson"
    },
    {
      id: "sp3",
      number: 3,
      title: "Speaking Test Examples & Examiner Rating Notes",
      tagline: "Listen to three authentic IELTS Speaking recordings (Parts 1, 2, and 3), read the verbatim transcripts, and analyse real examiner rating notes.",
      estimatedMinutes: 20,
      type: "lesson"
    },
    {
      id: "sp4",
      number: 4,
      title: "Practical IELTS Speaking Tips & Strategies",
      tagline: "Apply proven, examiner-aligned strategies across all three parts of the interview to speak naturally, extend ideas, and avoid common score traps.",
      estimatedMinutes: 15,
      type: "lesson"
    },
    {
      id: "sp5",
      number: 5,
      title: "IELTS Speaking Practice Bank & AI Voice Examiner",
      tagline: "Record your spoken answers across 5 complete themed Part 1–2–3 exam sets and receive instant AI feedback aligned with the official Speaking Band Descriptors.",
      estimatedMinutes: 45,
      type: "practice"
    }
  ],

  overallBands: [
    { band: 9, level: "Expert user", desc: "Has fully operational command of the language: appropriate, accurate, and fluent with complete understanding." },
    { band: 8, level: "Very good user", desc: "Has fully operational command of the language with only occasional unsystematic inaccuracies and inappropriacies. Misunderstandings may occur in unfamiliar situations. Handles complex, detailed argumentation well." },
    { band: 7, level: "Good user", desc: "Has operational command of the language, although with occasional inaccuracies, inappropriacies, and misunderstandings in some situations. Generally handles complex language well and understands detailed reasoning." },
    { band: 6, level: "Competent user", desc: "Has generally effective command of the language despite some inaccuracies, inappropriacies, and misunderstandings. Can use and understand fairly complex language, particularly in familiar situations." },
    { band: 5, level: "Modest user", desc: "Has partial command of the language, coping with overall meaning in most situations, though is likely to make many mistakes. Should be able to handle basic communication in own field." },
    { band: 4, level: "Limited user", desc: "Basic competence is limited to familiar situations. Has frequent problems in understanding and expression. Is not able to use complex language." },
    { band: 3, level: "Extremely limited user", desc: "Conveys and understands only general meaning in very familiar situations. Frequent breakdowns in communication occur." },
    { band: 2, level: "Intermittent user", desc: "No real communication is possible except for the most basic information using isolated words or short formulae in familiar situations and to meet immediate needs." },
    { band: 1, level: "Non user", desc: "Essentially has no ability to use the language beyond possibly a few isolated words." },
    { band: 0, level: "Did not attempt the test", desc: "No assessable information provided." }
  ],

  bandDescriptors: [
    {
      band: 9,
      fc: "Fluent with only very occasional repetition or self-correction. Any hesitation that occurs is used only to prepare the content of the next utterance and not to find words or grammar. Speech is situationally appropriate and cohesive features are fully acceptable. Topic development is fully coherent and appropriately extended.",
      lr: "Total flexibility and precise use in all contexts. Sustained use of accurate and idiomatic language.",
      gra: "Structures are precise and accurate at all times, apart from 'mistakes' characteristic of native speaker speech.",
      pr: "Uses a full range of phonological features to convey precise and/or subtle meaning. Flexible use of features of connected speech is sustained throughout. Can be effortlessly understood throughout. Accent has no effect on intelligibility."
    },
    {
      band: 8,
      fc: "Fluent with only very occasional repetition or self-correction. Hesitation may occasionally be used to find words or grammar, but most will be content related. Topic development is coherent, appropriate, and relevant.",
      lr: "Wide resource, readily and flexibly used to discuss all topics and convey precise meaning. Skilful use of less common and idiomatic items despite occasional inaccuracies in word choice and collocation. Effective use of paraphrase as required.",
      gra: "Wide range of structures, flexibly used. The majority of sentences are error-free. Occasional inappropriacies and non-systematic errors occur. A few basic errors may persist.",
      pr: "Uses a wide range of phonological features to convey precise and/or subtle meaning. Can sustain appropriate rhythm. Flexible use of stress and intonation across long utterances, despite occasional lapses. Can be easily understood throughout. Accent has minimal effect on intelligibility."
    },
    {
      band: 7,
      fc: "Able to keep going and readily produce long turns without noticeable effort. Some hesitation, repetition, and/or self-correction may occur, often mid-sentence and indicating problems with accessing appropriate language. However, these will not affect coherence. Flexible use of spoken discourse markers, connectives, and cohesive features.",
      lr: "Resource flexibly used to discuss a variety of topics. Some ability to use less common and idiomatic items and an awareness of style and collocation is evident, though inappropriacies occur. Effective use of paraphrase as required.",
      gra: "A range of structures flexibly used. Error-free sentences are frequent. Both simple and complex sentences are used effectively despite some errors. A few basic errors persist.",
      pr: "Displays all the positive features of Band 6, and some, but not all, of the positive features of Band 8."
    },
    {
      band: 6,
      fc: "Able to keep going and demonstrates a willingness to produce long turns. Coherence may be lost at times as a result of hesitation, repetition, and/or self-correction. Uses a range of spoken discourse markers, connectives, and cohesive features though not always appropriately.",
      lr: "Resource sufficient to discuss topics at length. Vocabulary use may be inappropriate but meaning is clear. Generally able to paraphrase successfully.",
      gra: "Produces a mix of short and complex sentence forms and a variety of structures with limited flexibility. Though errors frequently occur in complex structures, these rarely impede communication.",
      pr: "Uses a range of phonological features, but control is variable. Chunking is generally appropriate, but rhythm may be affected by a lack of stress-timing and/or a rapid speech rate. Some effective use of intonation and stress, but this is not sustained. Individual words or phonemes may be mispronounced causing only occasional lack of clarity. Can generally be understood throughout without much effort."
    },
    {
      band: 5,
      fc: "Usually able to keep going, but relies on repetition and self-correction to do so and/or on slow speech. Hesitations are often associated with mid-sentence searches for fairly basic lexis and grammar. Overuse of certain discourse markers, connectives, and other cohesive features. More complex speech usually causes disfluency, but simpler language may be produced fluently.",
      lr: "Resource sufficient to discuss familiar and unfamiliar topics, but there is limited flexibility. Attempts paraphrase, but not always with success.",
      gra: "Basic sentence forms are fairly well controlled for accuracy. Complex structures are attempted, but these are limited in range, nearly always contain errors, and may lead to the need for reformulation.",
      pr: "Displays all the positive features of Band 4, and some, but not all, of the positive features of Band 6."
    },
    {
      band: 4,
      fc: "Unable to keep going without noticeable pauses. Speech may be slow with frequent repetition. Often self-corrects. Can link simple sentences, but often with repetitious use of connectives. Some breakdowns in coherence.",
      lr: "Resource sufficient for familiar topics, but only basic meaning can be conveyed on unfamiliar topics. Frequent inappropriacies and errors in word choice. Rarely attempts paraphrase.",
      gra: "Can produce basic sentence forms and some short utterances are error-free. Subordinate clauses are rare and, overall, turns are short, structures are repetitive, and errors are frequent.",
      pr: "Uses some acceptable phonological features, but the range is limited. Produces some acceptable chunking, but there are frequent lapses in overall rhythm. Attempts to use intonation and stress, but control is limited. Individual words or phonemes are frequently mispronounced, causing lack of clarity. Understanding requires some effort."
    },
    {
      band: 3,
      fc: "Frequent, sometimes long, pauses occur while candidate searches for words. Limited ability to link simple sentences and go beyond simple responses to questions. Frequently unable to convey basic message.",
      lr: "Resource limited to simple vocabulary used primarily to convey personal information. Vocabulary inadequate for unfamiliar topics.",
      gra: "Basic sentence forms are attempted, but grammatical errors are numerous except in apparently memorised utterances.",
      pr: "Displays some features of Band 2, and some, but not all, of the positive features of Band 4."
    },
    {
      band: 2,
      fc: "Lengthy pauses before nearly every word. Isolated words may be recognisable, but speech is of virtually no communicative significance.",
      lr: "Very limited resource. Utterances consist of isolated words or memorised utterances. Little communication possible without mime or gesture.",
      gra: "No evidence of basic sentence forms.",
      pr: "Uses few acceptable phonological features. Overall problems with delivery impair attempts at connected speech. Often unintelligible."
    },
    {
      band: 1,
      fc: "Essentially none. Speech is totally incoherent.",
      lr: "No resource bar a few isolated words. No communication possible.",
      gra: "No rateable language unless memorised.",
      pr: "Can produce occasional individual words and phonemes that are recognisable, but no overall meaning is conveyed. Unintelligible."
    }
  ],

  practiceSets: [
    {
      id: "sp-set1",
      number: 1,
      title: "Study, Work, and Career Goals",
      badge: "SET 1 • WORK & CAREER",
      part1Topic: "Work or Studies",
      part1Questions: [
        "Do you work or are you currently a student?",
        "Why did you choose your current field of study or line of work?",
        "Do you prefer working independently or as part of a team? Why?",
        "What new skills would you like to develop for your future career?"
      ],
      part2Cue: {
        prompt: "Describe a job or career that you would like to have in the future.",
        bullets: [
          "what the job is and what responsibilities it involves",
          "what qualifications or skills are needed to do it well",
          "why this career appeals to you"
        ],
        closing: "and explain what steps you would need to take to achieve it."
      },
      part3Questions: [
        "What factors do young people today consider most important when choosing a career?",
        "How has remote and hybrid working changed the way organisations manage employees?",
        "Do you think job satisfaction is more important than a high salary? Why or why not?",
        "How might automation and artificial intelligence reshape the job market over the next twenty years?"
      ],
      speakingFocus: "Use future and conditional structures ('I would love to…', 'If I had the opportunity…') and contrast career priorities across generations.",
      keywords: ["work", "job", "career", "study", "student", "team", "skill", "qualification", "salary", "satisfaction", "remote", "hybrid", "automation", "artificial intelligence", "future", "company", "manager", "experience"]
    },
    {
      id: "sp-set2",
      number: 2,
      title: "Travel, Cities, and Cultural Heritage",
      badge: "SET 2 • TRAVEL & HERITAGE",
      part1Topic: "Hometown & Tourism",
      part1Questions: [
        "What is the most interesting part of your hometown or city?",
        "Has your hometown changed much over the past ten years?",
        "Do many tourists visit your country? What attracts them most?",
        "When you travel, do you prefer historic cities or natural landscapes?"
      ],
      part2Cue: {
        prompt: "Describe a memorable place you have visited (or would like to visit).",
        bullets: [
          "where this place is located",
          "when you went there (or when you plan to go) and who you were with",
          "what you saw and did there"
        ],
        closing: "and explain why this place left such a lasting impression on you."
      },
      part3Questions: [
        "What are the main benefits and drawbacks of growing international tourism for local communities?",
        "Why is it important for governments to preserve historic buildings and traditional customs?",
        "How has the way people plan and experience holidays changed compared with thirty years ago?",
        "Do you think tourism helps people understand other cultures better, or can it create stereotypes?"
      ],
      speakingFocus: "Practise past-vs.-present comparisons ('Back then… whereas nowadays…') and balanced evaluation of tourism's advantages and drawbacks.",
      keywords: ["hometown", "city", "tourist", "tourism", "travel", "historic", "landscape", "culture", "heritage", "tradition", "preserve", "building", "holiday", "visit", "local", "community", "memorable", "impression"]
    },
    {
      id: "sp-set3",
      number: 3,
      title: "Technology, Media, and Entertainment",
      badge: "SET 3 • TECH & MEDIA",
      part1Topic: "Reading, Films & Digital Media",
      part1Questions: [
        "How do you usually spend your free time on weekday evenings?",
        "Do you prefer reading printed books or using e-books and audiobooks?",
        "What kind of films, videos, or electronic games do you enjoy most?",
        "How much time do you spend on your smartphone each day, and what do you use it for?"
      ],
      part2Cue: {
        prompt: "Describe a book, film, or game that had a strong impact on you.",
        bullets: [
          "what the book, film, or game is called and what it is about",
          "when and how you first discovered it",
          "what made it particularly memorable or engaging"
        ],
        closing: "and explain how it influenced your thoughts, feelings, or interests."
      },
      part3Questions: [
        "In what ways has streaming technology changed how people watch films or consume news?",
        "Do you think children today spend too much time playing electronic games? What are the effects?",
        "Why do some classic books remain popular across generations while others are quickly forgotten?",
        "How can people tell whether information they read on social media is reliable?"
      ],
      speakingFocus: "Include vivid storytelling details in Part 2 and use hedging & speculation in Part 3 ('It seems likely that…', 'One potential drawback is…').",
      keywords: ["book", "film", "movie", "game", "smartphone", "technology", "streaming", "media", "social media", "reliable", "news", "children", "entertainment", "reading", "screen", "impact", "story", "engaging"]
    },
    {
      id: "sp-set4",
      number: 4,
      title: "People, Milestones, and Celebrations",
      badge: "SET 4 • PEOPLE & MILESTONES",
      part1Topic: "Family, Friends & Special Occasions",
      part1Questions: [
        "Do you spend more of your free time with family members or close friends?",
        "What kind of special occasions do people in your family usually celebrate together?",
        "Do you enjoy attending large parties, or do you prefer small gatherings?",
        "How do people in your country normally celebrate birthdays or graduations?"
      ],
      part2Cue: {
        prompt: "Describe an inspiring person who has positively influenced your life.",
        bullets: [
          "who this person is and how you know them",
          "what qualities or achievements make them admirable",
          "what you have learned from them"
        ],
        closing: "and explain why they have had such a meaningful influence on you."
      },
      part3Questions: [
        "Why do milestone celebrations such as weddings and university graduations matter so much to families?",
        "Do you think people today spend too much money on luxury celebrations? Why or why not?",
        "How do attitudes toward traditional celebrations differ between older and younger generations?",
        "What qualities make someone a positive role model for young people in modern society?"
      ],
      speakingFocus: "Connect Part 3 directly with the Band 7–8 sample you studied in Chapter 3—pay close attention to accurate articles ('a/an/the') and word forms.",
      keywords: ["family", "friend", "celebration", "wedding", "graduation", "birthday", "party", "gathering", "inspiring", "person", "role model", "quality", "influence", "generation", "tradition", "luxury", "milestone"]
    },
    {
      id: "sp-set5",
      number: 5,
      title: "Health, Food, and the Environment",
      badge: "SET 5 • HEALTH & ENVIRONMENT",
      part1Topic: "Food, Cooking & Daily Habits",
      part1Questions: [
        "What is your favourite type of food, and how often do you eat it?",
        "Do you prefer cooking at home or eating out at restaurants? Why?",
        "Have your eating habits changed since you were a child?",
        "What do you usually do to stay active and manage daily stress?"
      ],
      part2Cue: {
        prompt: "Describe a healthy hobby or practical skill you enjoy (or would like to learn).",
        bullets: [
          "what the hobby or skill is",
          "how you learned it (or how you would learn it)",
          "how often you practise it and who you do it with"
        ],
        closing: "and explain why it benefits your health or everyday life."
      },
      part3Questions: [
        "Why are unhealthy diets and sedentary lifestyles becoming more common in many cities?",
        "Who should take greater responsibility for promoting public health: individuals or governments?",
        "How do everyday consumer habits—such as food choices and transport—affect the environment?",
        "What practical steps could schools and workplaces take to encourage healthier, greener routines?"
      ],
      speakingFocus: "Practise all eight Part 3 speech functions—especially explaining causes, suggesting practical solutions, and justifying opinions clearly.",
      keywords: ["food", "cooking", "restaurant", "diet", "healthy", "unhealthy", "hobby", "skill", "exercise", "active", "stress", "sedentary", "government", "public health", "environment", "transport", "green", "habit"]
    }
  ]
};
